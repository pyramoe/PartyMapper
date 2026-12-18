import { readFileSync, writeFileSync } from 'node:fs';
import { mergeCatalog } from '../web/state.js';
import { enrichFromPpdb, ppdbCandidate } from '../web/ppdb.js';
import { rows } from './catalog-coverage.mjs';
import { transnationalRecords } from '../web/transnational.js';
import { coalitionCatalog } from '../web/coalitions.js';

const read = name => JSON.parse(readFileSync('data/' + name + '.json'));
const logos = read('logo-index');
const review = read('review');
const coalitions = coalitionCatalog(rows, []);
const catalog = mergeCatalog([...rows, ...review.filter(p => p.mergedInto)],
  [...transnationalRecords(read('transnational-parties'), rows), ...coalitions], {}, {}, logos);
const candidates = new Map(review.map(p => [p.id, p]));
const profiles = read('ppdb');
const records = profiles.map(row => {
  const prior = catalog.lookup(row.target || ppdbCandidate(row).id);
  const base = prior ?? { ...(row.target ? candidates.get(row.target) : ppdbCandidate(row)), ...logos[row.target] };
  if (!base.id) throw Error('Missing target for ' + row.id);
  const party = enrichFromPpdb(base, row);
  const website = party.website && !party.website.includes('web.archive.org/');
  return {
    id: row.id, party: party.id, linked: Boolean(prior || row.target),
    artwork: Boolean(party.logo && !/initial|generated|monogram/i.test([party.evidence, party.author].join(' '))),
    website: Boolean(website),
    websiteOrArchive: Boolean(party.website || row.archive),
    wikipedia: Boolean(party.wikipedia && Object.keys(party.wikipedia).length),
    wikidata: Boolean(party.qid),
    founded: Boolean(party.founded),
    labels: Boolean(party.ideologies?.length),
    statusConflict: party.status === 'active' && row.status === 'Dissolved',
  };
});
if (new Set(records.map(r => r.party)).size !== profiles.length) throw Error('Overlapping PPDB targets');
const keys = Object.keys(records[0]).slice(2);
const totals = Object.fromEntries(keys.map(k => [k, records.filter(r => r[k]).length]));
console.log(records.length, totals);
if (process.argv.includes('--write')) {
  const lines = records.map(r => [r.id, r.party, ...keys.map(k => Number(r[k]))].join(','));
  writeFileSync('docs/ppdb-coverage.csv', [Object.keys(records[0]).join(','), ...lines, ''].join('\n'));
}
