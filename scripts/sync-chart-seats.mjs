// Set each party's current seats in a national parliament to the figure in the
// seat chart (data/parliaments.json), which is newer than most party records. Run it
// after the charts change. A chart group that is wider than the party it links to,
// such as a parliamentary group with independents, is left alone and reported.
import { readFileSync, writeFileSync } from 'node:fs';
import { fold, readData } from './shared.mjs';
const file = path => new URL('../' + path, import.meta.url);
import { directory } from './catalog-coverage.mjs';
import { currentChambers } from '../web/affiliations.js';
import { partySeats, isNationalChamber } from '../web/autofill.js';

const FILES = ['parties', 'territory-parties', 'north-america-parties', 'world-parties', 'listed-parties'];
const UPPER = /senat|senad|sénat|seanad|house of councillors|rajya|house of lords|federation council|amyotha|house of federation/i;
const ENDED = new Set(['inactive', 'defunct', 'merged']);
// Groups that are the party itself although their name or article differs.
const CONFIRMED = new Set(['ar-independence', 'ar-production-and-labour', 'co-cren', 'co-lfp', 'in-aip', 'in-ss', 'jo-labor',
  'jo-namaa', 'jp-cra', 'lt-lvzs', 'mp-gop', 'mr-hope-mauritania', 'ncl-national-union-for-independence', 'pk-pmln', 'py-hagamos', 'ss-splm-fd']);
const dry = process.argv.includes('--dry-run');
const title = url => { try { return decodeURIComponent(new URL(url).pathname.split('/wiki/')[1] ?? '').replaceAll('_', ' ').toLowerCase(); } catch { return ''; } };
const wider = /&|\binds?\b\.?|\ballies\b|\bgroup\b/i;

export function sameParty(group, party) {
  if (wider.test(group.name)) return false;
  if (group.wikipedia) return [].concat(party.wikipedia ?? []).some(url => title(url) === title(group.wikipedia));
  return [party.nativeName, party.englishName, party.abbreviation, party.englishAbbreviation, ...(party.aliases ?? [])]
    .some(name => name && fold(name) === fold(group.name));
}

const records = new Map(), data = {};
for (const name of FILES) {
  data[name] = readData(name);
  for (const row of data[name]) if (!row.supplementOf && !records.has(row.id)) records.set(row.id, row);
}
const roster = readData('ruling-list');
for (const [id, row] of Object.entries(roster.profiles)) if (row.nativeName && !records.has(id)) records.set(id, row);
const counts = { changed: 0, added: 0 }, skipped = [];
for (const chart of currentChambers(readData('parliaments'))) {
  if (chart.region || chart.level === 'regional') continue;
  const upper = chart.level === 'upper';
  const totals = new Map();
  for (const group of chart.groups) {
    const party = group.party && directory.lookup(group.party);
    if (!party) continue;
    const entry = totals.get(party.id) ?? totals.set(party.id, { party, seats: 0, same: true }).get(party.id);
    entry.seats += group.seats;
    entry.same &&= chart.country !== 'FR' && (CONFIRMED.has(party.id) || sameParty(group, party));
    entry.name = group.name;
  }
  for (const [id, { party, seats, same, name }] of totals) {
    const row = records.get(id);
    const list = row?.parliamentaryRepresentation ?? [];
    // The same chamber can be recorded with its country's name: "Congress of New Caledonia".
    const named = list.filter(entry => entry.chamber === chart.name || entry.chamber?.startsWith(`${chart.name} of `));
    const known = named.length ? named : list.filter(entry => upper ? UPPER.test(entry.chamber) : isNationalChamber(entry));
    if (known.length === 1 ? known[0].seats === seats : !upper && partySeats(party) === seats) continue;
    if (!row || !same || ENDED.has(row.status) || known.length > 1 || (upper && !known.length)) {
      if (row || !upper) skipped.push(`${chart.id} ${name}: ${id} chart ${seats}, record ${known.map(entry => entry.seats).join('/') || (upper ? 'none' : partySeats(party))}`);
      continue;
    }
    const seat = { chamber: known[0]?.chamber ?? chart.name, seats, checkedAt: chart.checkedAt, url: chart.source };
    row.parliamentaryRepresentation = known.length ? list.map(entry => entry === known[0] ? seat : entry) : [...list, seat];
    counts[known.length ? 'changed' : 'added']++;
  }
}
data['ruling-list'] = roster;
if (!dry) for (const [name, value] of Object.entries(data)) {
  const path = file(`data/${name}.json`), text = JSON.stringify(value, null, 2) + '\n';
  if (text !== readFileSync(path, 'utf8')) writeFileSync(path, text);
}
console.log(counts, `${skipped.length} left alone`);
for (const line of skipped) console.log('  ' + line);
