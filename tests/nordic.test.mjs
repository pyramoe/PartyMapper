import test from 'node:test';
import assert from 'node:assert/strict';
import { mergeCatalog, normalizeMap } from '../web/state.js';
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

import ballots from '../web/nordic-results.js';

test('Nordic ballot tables reconcile to valid votes and identify their sources', () => {
  for (const [country, elections] of Object.entries(ballots)) {
    assert.equal(new Set(elections.map(e => e.name)).size, elections.length, country);
    for (const { name, areas, source, seatsSource } of elections) {
      assert.match(source, /^https?:\/\//);
      assert.match(seatsSource, /^https?:\/\//);
      assert.equal(new Set(areas.map(a => a.name)).size, areas.length, name);
      for (const area of areas) {
        const label = name + ' ' + area.name;
        assert.ok(area.valid > 0, label);
        assert.equal(new Set(area.results.map(r => r[0])).size, area.results.length, label);
        assert.equal(area.results.reduce((n, r) => n + r[1], 0), area.valid, label);
        for (const [list, votes, seats] of area.results) {
          assert.ok(list && Number.isInteger(votes) && votes >= 0, label);
          assert.ok(Number.isInteger(seats) && seats >= 0, label);
        }
      }
    }
  }
});

test('Local council tables cover the expected jurisdictions and seats', () => {
  for (const [country, name, count, seats, aggregate] of [
    ['FI', 'Municipal councils 2025', 292, 8586, true],
    ['FI', 'Wellbeing services counties 2025', 21, 1379, true],
    ['DK', 'Municipal councils 2025 · Denmark', 98, 2432],
    ['DK', 'Regional councils 2025 · Denmark', 4, 134],
    ['GL', 'Municipal councils 2025 · Greenland', 5, 81],
  ]) {
    const { areas } = ballots[country].find(e => e.name === name);
    const councils = aggregate ? areas.slice(1) : areas;
    assert.equal(councils.length, count);
    assert.equal(councils.flatMap(a => a.results).reduce((n, r) => n + r[2], 0), seats);
    if (aggregate) assert.equal(councils.reduce((n, a) => n + a.valid, 0), areas[0].valid);
  }
});

test('Norwegian county ballots inherit the previous map region independently of the Sámi layer', () => {
  const { regions } = readData('geography').countries.find(c => c.id === 'NO');
  const map = normalizeMap({ regionSchema: 6, selections: {
    'NO-0': 'national', 'NO-03': 'no-redd-ulleval', 'NO-15': 'no-nordmorslista', 'NO-SAMI': 'no-nsr',
  } });
  assert.equal(map.selections['NO-SAMI'], 'no-nsr');
  assert.equal(map.selections['NO-0'], undefined);
  assert.equal(map.selections['NO-56'], undefined);
  for (const { id } of regions) {
    if (!['NO-03', 'NO-15', 'NO-56'].includes(id)) assert.equal(map.selections[id], 'national', id);
  }
  for (const [id, region] of [['no-redd-ulleval', 'NO-03'], ['no-nordmorslista', 'NO-15']]) {
    assert.deepEqual(catalog.lookup(id).regions, [region]);
    assert.equal(map.selections[region], id);
    assert.equal(regions.find(r => r.id === region).previousRegion, 'NO-0');
  }
});
