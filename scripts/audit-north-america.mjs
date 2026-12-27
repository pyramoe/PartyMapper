// Run from the repository root. --details lists artwork and citation gaps.
// --profiles adds a field inventory for every organization, including ended ones.
import { existsSync } from 'node:fs';
import { directory } from './catalog-coverage.mjs';
import { readData } from './shared.mjs';
import { preferredLogo } from '../web/logo-style.js';
import { enrichFromPpdb } from '../web/ppdb.js';

const profiles = new Map(readData('ppdb').map(row => [row.target, row]));
const countries = readData('geography').countries.filter(c => c.continent === 'NA');
const totals = Object.fromEntries(countries.map(c => [c.id, {
  records: 0, missingSource: 0, missingArtwork: 0, missingBoth: 0,
}]));
const gaps = [];
const inventory = [];
const fields = ['abbreviation', 'founded', 'website', 'leader', 'ideologies', 'position', 'results'];
for (const record of directory.parties.values()) {
  const counts = totals[record.country];
  if (!counts) continue;
  const party = enrichFromPpdb(record, profiles.get(record.id));
  const logo = preferredLogo(party);
  const missingArtwork = !logo?.startsWith('/data/logos/') || !existsSync('.' + logo);
  const missingSource = !party.sources?.some(s => /^https?:\/\//i.test(s.url ?? s));
  if (process.argv.includes('--profiles')) {
    inventory.push({
      country: party.country, id: party.id, name: party.nativeName || party.englishName,
      status: party.status, missingArtwork, missingSource,
      absent: fields.filter(field => !party[field]?.length),
    });
  }
  counts.records++;
  if (missingSource) counts.missingSource++;
  if (missingArtwork) counts.missingArtwork++;
  if (missingSource && missingArtwork) counts.missingBoth++;
  if (missingSource || missingArtwork) {
    gaps.push({ id: party.id, status: party.status, missingSource, missingArtwork });
  }
}
const all = Object.values(totals);
totals.total = Object.fromEntries(Object.keys(all[0]).map(field =>
  [field, all.reduce((sum, row) => sum + row[field], 0)]));
const report = inventory.length ? { totals, inventory }
  : process.argv.includes('--details') ? { totals, gaps } : totals;
console.log(JSON.stringify(report, null, 2));
