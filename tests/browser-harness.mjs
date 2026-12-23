// Start the app and a Chromium page with remote requests blocked, then run one suite in it.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, readFile, realpath, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { once } from 'node:events';
import { setTimeout as sleep } from 'node:timers/promises';
import { makeServer } from '../server.mjs';

const chromium = [
  process.env.PARTYMAPPER_BROWSER,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/chromium', '/usr/bin/google-chrome',
].find(path => path && existsSync(path));
if (!chromium) throw new Error('Set PARTYMAPPER_BROWSER to a Chromium browser executable path.');

export async function eventually(check, description, timeout = 15000) {
  const deadline = Date.now() + timeout;
  let error;
  while (Date.now() < deadline) {
    try {
      const result = await check();
      if (result) return result;
    } catch (caught) { error = caught; }
    await sleep(50);
  }
  throw new Error('Timed out waiting for ' + description, { cause: error });
}

export async function withPage(suite) {
  const profile = await mkdtemp(join(await realpath(tmpdir()), 'partymapper-tools-'));
  const server = makeServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const browser = spawn(chromium, [
    '--headless', '--disable-gpu', '--disable-dev-shm-usage', '--no-first-run', '--disable-background-networking',
    '--remote-debugging-port=0', '--window-size=1440,900', '--user-data-dir=' + profile,
    ...(process.env.PARTYMAPPER_TEST_NO_SANDBOX === '1' ? ['--no-sandbox'] : []), 'about:blank',
  ], { windowsHide: true, stdio: 'ignore' });

  let socket;
  try {
    const port = await eventually(async () => (await readFile(join(profile, 'DevToolsActivePort'), 'utf8')).split(/\r?\n/)[0], 'Chromium');
    const pages = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
    socket = new WebSocket(pages.find(page => page.type === 'page').webSocketDebuggerUrl);
    await once(socket, 'open');
    let sequence = 0;
    const pending = new Map();
    const errors = [];
    socket.addEventListener('message', event => {
      const message = JSON.parse(event.data);
      if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails.exception?.description);
      const waiting = pending.get(message.id);
      if (!waiting) return;
      pending.delete(message.id);
      if (message.error) waiting.reject(new Error(message.error.message));
      else waiting.resolve(message.result);
    });
    const call = (method, params = {}) => new Promise((resolve, reject) => {
      pending.set(++sequence, { resolve, reject });
      socket.send(JSON.stringify({ id: sequence, method, params }));
    });
    async function run(fn, ...args) {
      const result = await call('Runtime.evaluate', {
        expression: `(${fn})(...${JSON.stringify(args)})`, awaitPromise: true, returnByValue: true,
      });
      if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text);
      return result.result.value;
    }
    const query = selector => run(selector => Boolean(document.querySelector(selector)), selector);
    await call('Runtime.enable');
    await call('Network.enable');
    await call('Network.setBlockedURLs', { urls: ['https://*'] });
    await call('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await call('Page.navigate', { url: 'http://127.0.0.1:' + server.address().port });
    await eventually(() => query('.workspace[aria-busy=false]'), 'startup');
    await suite({ call, run, query, errors });
  } finally {
    socket?.close();
    browser.kill();
    server.close();
    await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }).catch(() => {});
  }
}
