// Run the independent browser suites side by side and fail if any fails.
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const run = files => Promise.all(files.map(file => new Promise(resolve => {
  spawn(process.execPath, [fileURLToPath(new URL(file, import.meta.url))], { stdio: 'inherit' })
    .on('exit', code => resolve(code ?? 1)).on('error', () => resolve(1));
})));
const codes = await run(['browser.mjs', 'browser-autofill.mjs', 'browser-autofill-rules.mjs', 'browser-rendering.mjs', 'browser-tools.mjs', 'browser-parliament.mjs', 'browser-assemblies.mjs', 'browser-games.mjs']);
// This one opens three browsers itself, so it waits for the others.
codes.push(...await run(['browser-organizations.mjs']));
process.exitCode = codes.some(Boolean) ? 1 : 0;
