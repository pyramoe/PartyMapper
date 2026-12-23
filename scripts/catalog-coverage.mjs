import { readFileSync, writeFileSync } from 'node:fs';
import { mergeCatalog } from '../web/state.js';
import { coalitionCatalog } from '../web/coalitions.js';
import { transnationalRecords } from '../web/transnational.js';
import { enrichFromPpdb } from '../web/ppdb.js';
import { preferredLogo } from '../web/logo-style.js';
import { partyFiles } from './normalize-catalog.mjs';

const read = name => JSON.parse(readFileSync('data/' + name + '.json', 'utf8'));
export const datasets = new Map(partyFiles.map(name => [name,read(name)]));
export const rows = [...datasets.values()].flat();
const roster = read('ruling-list');
const europeanProfiles = read('europe-profiles');
const additions = transnationalRecords(read('transnational-parties'), rows);
// PPDB reconciliation operates on the base catalog before runtime coalition aliases.
export const catalog = mergeCatalog(rows, additions, {}, {}, {}, null, europeanProfiles);
const entries = [...catalog.parties.values()];
const active = entries.filter(p => p.status === 'active');
const missing = filter => active.filter(filter).map(p => p.id).sort();
// Measure the artwork actually displayed, including shared party logos and PPDB.
const artwork = mergeCatalog(rows, additions, {}, {}, read('logo-index'), null, europeanProfiles);
export const directory = mergeCatalog(rows, [...additions, ...coalitionCatalog(rows, [])], {}, {}, read('logo-index'), roster, europeanProfiles);
const profiles = new Map(read('ppdb').map(row => [row.target, row]));
const missingArtwork = entries.filter(p =>
  !preferredLogo(enrichFromPpdb(artwork.lookup(p.id), profiles.get(p.id))));
export const report = {
  inputRows: rows.length,
  rosterGaps: Object.fromEntries(['logo', 'wikipedia', 'website', 'qid', 'founded', 'ideologies', 'position'].map(field => [
    field, Object.keys(roster.profiles).filter(id => !directory.lookup(id)?.[field]?.length).sort(),
  ])),
  canonicalRecords: entries.length,
  missingArtwork: missingArtwork.map(p => p.id).sort(),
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
