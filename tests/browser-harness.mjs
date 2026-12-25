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
  let server = makeServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const { port: appPort } = server.address();
  const browser = spawn(chromium, [
    '--headless', '--disable-gpu', '--disable-dev-shm-usage', '--no-first-run', '--disable-background-networking',
    '--remote-debugging-port=0', '--window-size=1440,900', '--user-data-dir=' + profile,
    ...(process.env.PARTYMAPPER_TEST_NO_SANDBOX === '1' ? ['--no-sandbox'] : []), 'about:blank',
  ], { windowsHide: true, stdio: 'ignore' });

  const closed = once(browser, 'close');
  let socket, closeBrowser;
  try {
    // The port file can appear before the initial page is ready to attach.
    const endpoint = await Promise.race([
      eventually(async () => {
        const [port] = (await readFile(join(profile, 'DevToolsActivePort'), 'utf8')).split(/\r?\n/);
        const pages = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
        return pages.find(page => page.type === 'page')?.webSocketDebuggerUrl;
      }, 'Chromium debugging page'),
      closed.then(([code, signal]) => { throw new Error('Chromium exited during startup: ' + (signal ?? code)); }),
    ]);
    socket = new WebSocket(endpoint);
    await once(socket, 'open');
    let sequence = 0;
    const pending = new Map();
    const errors = [];
    socket.addEventListener('close', () => {
      for (const waiting of pending.values()) waiting.reject(new Error('Chromium disconnected'));
      pending.clear();
    });
    socket.addEventListener('message', event => {
      const message = JSON.parse(event.data);
      if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails.exception?.description);
      const waiting = pending.get(message.id);
      if (!waiting) return;
      pending.delete(message.id);
      if (message.error) waiting.reject(new Error(message.error.message));
      else waiting.resolve(message.result);
    });
    const call = (method, params = {}, timeout = 180000) => new Promise((resolve, reject) => {
      if (socket.readyState !== WebSocket.OPEN) return reject(new Error('Chromium disconnected during ' + method));
      const id = ++sequence;
      const timer = setTimeout(() => {
        pending.delete(id);
        reject(new Error('Chromium command timed out: ' + method));
      }, timeout);
      pending.set(id, {
        resolve(value) { clearTimeout(timer); resolve(value); },
        reject(error) { clearTimeout(timer); reject(error); },
      });
      socket.send(JSON.stringify({ id, method, params }));
    });
    closeBrowser = () => call('Browser.close', {}, 5000);
    async function run(fn, ...args) {
      const result = await call('Runtime.evaluate', {
        expression: `(${fn})(...${JSON.stringify(args)})`, awaitPromise: true, returnByValue: true,
      });
      if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text);
      return result.result.value;
    }
    const query = selector => run(selector => Boolean(document.querySelector(selector)), selector);
    const text = selector => run(selector => document.querySelector(selector)?.textContent, selector);
    const click = selector => run(selector => {
      const target = document.querySelector(selector);
      if (!target) throw new Error('Missing ' + selector);
      target.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    }, selector);
    const button = text => run(text => {
      const target = [...document.querySelectorAll('button')].find(item => item.offsetWidth && item.textContent.trim() === text);
      if (!target) throw new Error('Missing button ' + text);
      target.click();
    }, text);
    const change = (selector, value, event = 'change') => run((selector, value, event) => {
      const target = document.querySelector(selector);
      if (!target) throw new Error('Missing ' + selector);
      target.value = value;
      target.dispatchEvent(new Event(event, { bubbles: true }));
    }, selector, value, event);
    const persisted = (awaitFn = () => true) => eventually(async () => {
      const saved = await run(async () => {
        const { openWorkspace } = await import('/web/state.js');
        return (await openWorkspace()).state;
      });
      return awaitFn(saved) ? saved : false;
    }, 'workspace save');
    const current = saved => saved.maps.find(item => item.id === saved.activeId);
    // Page.reload can acknowledge the request while the old, ready document
    // is still visible. Require a new document and a fully rendered workspace.
    async function waitForApp(description, previous = null) {
      const result = await eventually(() => run(old => {
        if (performance.timeOrigin === old) return false;
        if (document.querySelector('.workspace[aria-busy=false]')) return true;
        const message = document.getElementById('party-panel')?.textContent;
        return message?.startsWith('PartyMapper could not open') && message;
      }, previous), description, 60000);
      if (result !== true) throw new Error(description + ': ' + result);
    }
    async function reload(description, options = {}) {
      const previous = await run(() => performance.timeOrigin);
      await call('Page.reload', options);
      await waitForApp(description, previous);
    }
    async function restartServer() {
      await new Promise(resolve => server.close(resolve));
      server = makeServer();
      server.listen(appPort, '127.0.0.1');
      await once(server, 'listening');
    }
    await call('Runtime.enable');
    await call('Network.enable');
    await call('Network.setBlockedURLs', { urls: ['https://*'] });
    await call('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    // The party list draws rows as they come near the screen. This scrolls through all of it.
    await call('Page.enable');
    await call('Page.addScriptToEvaluateOnNewDocument', { source: `window.drawWholeList = () => {
      for (let waiting; (waiting = document.querySelector('.pm-party-results > .is-waiting'));) {
        waiting.scrollIntoView();
        document.dispatchEvent(new Event('scroll'));
        if (waiting.isConnected) throw new Error('Party list did not draw the visible rows');
      }
      const list = document.querySelector('.pm-party-list');
      if (list) list.scrollTop = 0;
    }` });
    await call('Page.navigate', { url: 'http://127.0.0.1:' + appPort });
    await waitForApp('startup');
    await suite({ call, run, query, text, click, button, change, persisted, current, reload, restartServer, errors });
  } finally {
    // Let Chrome shut its renderers and unlock its profile before reusing a slot.
    if (closeBrowser) await closeBrowser().catch(() => {});
    socket?.close();
    server.close();
    if (browser.exitCode === null && browser.signalCode === null) {
      if (closeBrowser) await once(browser, 'close', { signal: AbortSignal.timeout(5000) }).catch(() => {});
      if (browser.exitCode === null && browser.signalCode === null) browser.kill();
    }
    await closed.catch(() => {});
    await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }).catch(() => {});
  }
}
