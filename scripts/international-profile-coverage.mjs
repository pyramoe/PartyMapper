import { appCatalog } from '../tests/app-catalog.mjs';
import { internationalDirectory } from '../web/internationals.js';
import { readData } from './shared.mjs';
import { artworkGap } from './artwork-gap.mjs';

const { parties } = appCatalog();
const { organizations, affiliates, links } = internationalDirectory(parties.values(), readData('internationals'),
  readData('international-history'), readData('international-roster-review'));
const linked = [...new Set(links.map(link => parties.get(link.party)))];

function audit(rows, fields, key = row => row.id) {
  const gaps = {}, totals = {}, missingArtwork = [];
  for (const row of rows) {
    const missing = fields.filter(field => !String(row[field] ?? '').trim());
    if (!row.url && !row.sources?.some(source => /^https?:\/\//i.test(source.url ?? source))) missing.push('sourceLink');
    const artwork = artworkGap(row);
    if (artwork) {
      missing.push(artwork);
      if (process.argv.includes('--artwork')) missingArtwork.push({
        id: key(row), name: row.englishName || row.name || row.nativeName, country: row.country,
        status: row.status, international: row.international, period: row.period, missing,
      });
    }
    if (missing.length) gaps[key(row)] = missing;
    for (const field of missing) totals[field] = (totals[field] ?? 0) + 1;
  }
  if (totals.brokenLogo || totals.unexpectedLogoPath) process.exitCode = 1;
  if (process.argv.includes('--artwork')) {
    // Prioritize active parties without losing former or unverified records.
    return missingArtwork.sort((a, b) => Number(b.status === 'active') - Number(a.status === 'active'));
  }
  return { records: rows.length, complete: rows.length - Object.keys(gaps).length, totals, gaps };
}

// A closed party may never have had a website. Missing fields are research leads.
console.log(JSON.stringify({
  parties: audit(linked, ['nativeName', 'country', 'color', 'verifiedAt', 'founded', 'website', 'ideologies', 'position']),
  internationals: audit(organizations, ['name', 'type', 'status', 'founded', 'website', 'ideologies']),
  affiliates: audit(affiliates, ['name', 'country', 'role', 'period', 'organizationType', 'website', 'founded'],
    row => row.internationalId + '/' + row.id),
}, null, 2));
