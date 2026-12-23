// Run the independent browser suites side by side and fail if any fails.
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const codes = await Promise.all(['browser.mjs', 'browser-autofill.mjs', 'browser-rendering.mjs', 'browser-tools.mjs', 'browser-parliament.mjs', 'browser-assemblies.mjs'].map(file => new Promise(resolve => {
  spawn(process.execPath, [fileURLToPath(new URL(file, import.meta.url))], { stdio: 'inherit' })
    .on('exit', code => resolve(code ?? 1)).on('error', () => resolve(1));
})));
process.exitCode = codes.some(Boolean) ? 1 : 0;
