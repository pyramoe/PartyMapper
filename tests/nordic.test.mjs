import test from 'node:test';
import assert from 'node:assert/strict';
import { mergeCatalog } from '../web/state.js';
import { readData } from '../scripts/shared.mjs';

const supplements = ['territory-parties', 'north-america-parties', 'world-parties', 'curated-left', 'listed-parties'];
const catalog = mergeCatalog(readData('parties'), supplements.flatMap(readData), {}, {}, {}, null, readData('europe-profiles'));
const parties = [...catalog.parties.values()];

function checkSeats(country, year, expected, matches) {
  const rows = parties.filter(p => p.country === country).flatMap(p =>
    (p.results ?? []).filter(r => r.date.startsWith(String(year)) && matches(r)));
  const label = country + ' ' + year;
  assert.equal(rows.reduce((sum, r) => sum + r.seats, 0), expected, label);
  for (const result of rows.filter(r => r.seats > 0)) {
    assert.ok(result.votes > 0 && result.source, label);
  }
}

test('Nordic European Parliament results reconcile after merging party aliases', () => {
  // Denmark excludes the separate Greenland seat in 1979 and 1984.
  // The 2019 figures include the seats allocated on UK withdrawal.
  const seats = {
    DK: { 1979: 15, 1984: 15, 1989: 16, 1994: 16, 1999: 16, 2004: 14, 2009: 13, 2014: 13, 2019: 14, 2024: 15 },
    FI: { 1996: 16, 1999: 16, 2004: 14, 2009: 13, 2014: 13, 2019: 14, 2024: 15 },
    SE: { 1995: 22, 1999: 22, 2004: 19, 2009: 18, 2014: 20, 2019: 21, 2024: 21 },
  };
  for (const [country, elections] of Object.entries(seats)) {
    for (const [year, total] of Object.entries(elections)) {
      checkSeats(country, year, total, r => r.election.includes('European Parliament'));
    }
  }
});

test('island legislatures keep their own results and vote counts', () => {
  for (let year = 1979; year <= 2023; year += 4) checkSeats('AX', year, 30, () => true);
  checkSeats('IS', 2021, 63, r => r.seats != null);
  checkSeats('FO', 2026, 33, r => r.date === '2026-03-26');
  checkSeats('GL', 2025, 31, r => r.election === 'Inatsisartut election');
  for (const country of ['FO', 'GL']) {
    for (const year of [2022, 2026]) {
      checkSeats(country, year, 2, r => r.scope === 'regional' && r.election.includes('Danish general election'));
    }
  }
  assert.equal(catalog.lookup('ax-alandic-left').results.find(r => r.date.startsWith('1983')).votes, 244);
});

test('Árja belongs only to the Norwegian Sámi ballot', () => {
  const party = catalog.lookup('no-arja');
  assert.deepEqual(party.regions, ['NO-SAMI']);
  assert.ok(party.results.length && party.results.every(r => r.assembly === 'NO-SAMI'));
});
