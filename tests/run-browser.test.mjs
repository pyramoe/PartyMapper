import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

// Exercise the real queue and exit handling with tiny child programs. The
// Chromium suites themselves only run as part of npm run test:browser.
test('the browser runner bounds concurrency, visits every suite once and reports failures', t => {
  const cwd = mkdtempSync(join(tmpdir(), 'partymapper-runner-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  copyFileSync(new URL('./run-browser.mjs', import.meta.url), join(cwd, 'run-browser.mjs'));
  const files = readdirSync(new URL('.', import.meta.url)).filter(file =>
    /^browser(?:-[\w-]+)?\.mjs$/.test(file) && file !== 'browser-harness.mjs').sort();
  assert.equal(files.length, 9);
  for (const file of files) writeFileSync(join(cwd, file), `console.log('Finished ${file}');`);

  for (const limit of [2, 1]) {
    const env = { ...process.env };
    delete env.PARTYMAPPER_BROWSER_WORKERS;
    if (limit === 1) {
      env.PARTYMAPPER_BROWSER_WORKERS = '1';
      writeFileSync(join(cwd, 'browser-organizations.mjs'), "console.log('Finished browser-organizations.mjs'); process.exitCode = 7;");
    }
    const { stdout, stderr, status } = spawnSync(process.execPath, ['run-browser.mjs'], { cwd, env, encoding: 'utf8' });
    const finished = [];
    let active = 0, peak = 0;
    for (const line of stdout.split(/\r?\n/)) {
      if (line.startsWith('Starting ')) peak = Math.max(peak, ++active);
      if (line.startsWith('Finished ')) {
        finished.push(line.slice('Finished '.length));
        active--;
      }
    }
    assert.deepEqual(finished.sort(), files, stderr);
    assert.equal(active, 0);
    assert.equal(peak, limit);
    assert.equal(status, limit === 2 ? 0 : 1, stderr);
    if (limit === 1) assert.match(stderr, /Failed browser-organizations\.mjs exit code 7/);
  }
});
