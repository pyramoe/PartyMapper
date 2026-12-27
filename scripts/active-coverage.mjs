import { appCatalog } from '../tests/app-catalog.mjs';
import { artworkGap, files } from './artwork-gap.mjs';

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
