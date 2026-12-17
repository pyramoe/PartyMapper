import { readFileSync, writeFileSync } from 'node:fs';
import { mergeCatalog } from '../web/state.js';
import { transnationalRecords } from '../web/transnational.js';

const read = name => JSON.parse(readFileSync('data/' + name + '.json', 'utf8'));
export const datasets = new Map(['parties', 'territory-parties', 'north-america-parties', 'world-parties', 'curated-left'].map(name => [name,read(name)]));
export const rows = [...datasets.values()].flat();
export const catalog = mergeCatalog(rows, transnationalRecords(read('transnational-parties'), rows), {}, {});
const entries = [...catalog.parties.values()];
const active = entries.filter(p => p.status === 'active');
const missing = filter => active.filter(filter).map(p => p.id).sort();
export const report = {
  inputRows: rows.length,
  canonicalRecords: entries.length,
  statuses: Object.fromEntries(Object.entries(Object.groupBy(entries, p => p.status)).map(([key, group]) => [key, group.length])),
  unverified: entries.filter(p => p.status === 'unverified').map(p => p.id).sort(),
  activeGaps: {
    verificationDate: missing(p => !p.verifiedAt),
    sourceLink: missing(p => !p.sources?.some(s => /^https?:\/\//i.test(s.url ?? s))),
    founded: missing(p => !p.founded),
    website: missing(p => !p.website),
    ideologies: missing(p => !p.ideologies?.length),
    position: missing(p => !p.position),
  },
};
if (import.meta.main) {
  writeFileSync('data/catalog-coverage.json', JSON.stringify(report, null, 2) + '\n');
  console.log(report.statuses);
  for (const [field, ids] of Object.entries(report.activeGaps)) console.log(field, ids.length);
}
