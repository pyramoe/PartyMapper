// Each worker owns at most one Chromium profile at a time. Start the long
// organization walk early so the other worker can run the shorter workflows.
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { once } from 'node:events';

const suites = [
  'browser-organizations.mjs', 'browser.mjs', 'browser-autofill-rules.mjs',
  'browser-autofill.mjs', 'browser-rendering.mjs', 'browser-tools.mjs',
  'browser-parliament.mjs', 'browser-assemblies.mjs', 'browser-games.mjs',
];
const workers = Number(process.env.PARTYMAPPER_BROWSER_WORKERS ?? 2);
if (![1, 2].includes(workers)) throw new Error('PARTYMAPPER_BROWSER_WORKERS must be 1 or 2.');

const pending = [...suites], failures = [];
async function worker() {
  while (pending.length) {
    const file = pending.shift();
    const start = Date.now();
    console.log('Starting', file);
    try {
      const child = spawn(process.execPath, [fileURLToPath(new URL(file, import.meta.url))],
        { stdio: 'inherit', windowsHide: true });
      const [code, signal] = await once(child, 'close');
      if (code !== 0) throw new Error(signal ?? 'exit code ' + code);
      console.log('Passed', file, Math.round((Date.now() - start) / 1000) + 's');
    } catch (error) {
      failures.push(file);
      console.error('Failed', file, error.message);
    }
  }
}
await Promise.all(Array.from({ length: workers }, worker));
console.log(`${suites.length - failures.length}/${suites.length} browser suites passed.`);
if (failures.length) {
  console.error('Failed suites:', failures.join(', '));
  process.exitCode = 1;
}
