import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { appCatalog } from '../tests/app-catalog.mjs';
import { preferredLogo } from '../web/logo-style.js';

// Use the editor's final records, including roster additions and shared artwork.
const files = new Map();
function artworkGap(party) {
  const src = preferredLogo(party);
  if (!src) return 'logo';
  const match = /^\/data\/logos\/([a-f0-9]{64})\.(svg|png|webp|jpe?g)$/i.exec(src);
  if (!match) return 'unexpectedLogoPath';
  if (!files.has(src)) {
    try {
      const bytes = readFileSync(new URL('..' + src, import.meta.url));
      files.set(src, bytes.length > 0 && createHash('sha256').update(bytes).digest('hex') === match[1]);
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
      files.set(src, false);
    }
  }
  if (!files.get(src)) return 'brokenLogo';
}

const active = [...appCatalog().parties].filter(([id, party]) =>
  party?.id === id && party.status === 'active');
const gaps = {};
const totals = {};
for (const [id, party] of active) {
  const missing = ['nativeName', 'country', 'color', 'verifiedAt', 'founded', 'website', 'ideologies', 'position']
    .filter(field => !String(party[field] ?? '').trim());
  if (!party.sources?.some(source => /^https?:\/\//i.test(source.url ?? source))) missing.push('sourceLink');
  const artwork = artworkGap(party);
  if (artwork) missing.push(artwork);
  if (missing.length) gaps[id] = missing;
  for (const field of missing) totals[field] = (totals[field] ?? 0) + 1;
}
const incomplete = Object.keys(gaps).length;
console.log(JSON.stringify({ active: active.length, incomplete, complete: active.length - incomplete,
  uniqueLogoFiles: files.size, totals, gaps }, null, 2));
if (totals.brokenLogo || totals.unexpectedLogoPath || (process.argv.includes('--strict') && incomplete)) {
  process.exitCode = 1;
}
