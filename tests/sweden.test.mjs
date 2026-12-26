import test from 'node:test';
import assert from 'node:assert/strict';
import { catalog } from '../scripts/catalog-coverage.mjs';

const profiles = [...catalog.parties.values()].filter(p => p.country === 'SE');

test('Swedish election results keep national, European and local counts separate', () => {
  for (const [date, total, seats] of [
    ['2022-09-11', 6477970, 349],
    ['2024-06-09', 4198011, 21],
    ['2026-09-13', 6767429, 349],
  ]) {
    const results = profiles.flatMap(p => p.results ?? []).filter(r => r.date === date);
    assert.equal(results.reduce((sum, r) => sum + r.seats, 0), seats);
    assert.ok(results.reduce((sum, r) => sum + r.votes, 0) <= total);
    for (const r of results) {
      assert.equal(r.voteShare, Number((100 * r.votes / total).toFixed(6)));
      assert.equal(new URL(r.source).hostname, 'www.val.se');
    }
  }
  assert.equal(catalog.lookup('se-enad-rost').results.at(-1).votes, 1286);
  for (const id of ['epm-se-fi', 'se-solidaritet']) {
    assert.ok(!catalog.lookup(id).results?.some(r => r.date === '2026-09-13'));
  }
});

test('Swedish local returns reconcile to the elected seats for each chamber', () => {
  for (const party of profiles) {
    for (const group of party.localResults ?? []) {
      const { rows, chamber } = group;
      assert.equal(new Set(rows.map(r => r.area)).size, rows.length);
      assert.ok(rows.every(r => r.votes > 0 && r.votes <= r.validVotes && Number.isInteger(r.seats)));
      const seats = party.parliamentaryRepresentation?.find(r => r.chamber === chamber)?.seats ?? 0;
      assert.equal(rows.reduce((sum, r) => sum + r.seats, 0), seats, party.id);
    }
  }
  assert.deepEqual(catalog.lookup('se-malmolistan').localResults[0].rows, [
    { area: 'Malmö', votes: 8617, validVotes: 221075, seats: 2 },
  ]);
});

import ballots from '../web/sweden-results.js';
import { readData } from '../scripts/shared.mjs';

test('Valmyndigheten returns reconcile for every Swedish election and council', () => {
  const totals = [
    [1, 6767429, 349], [1, 4198011, 21], [1, 6477970, 349],
    [20, 6738499, 1720], [290, 6817865, 12536],
  ];
  assert.equal(ballots.length, totals.length);
  for (const [i, { areas, source, seatsSource }] of ballots.entries()) {
    for (const url of [source, seatsSource]) assert.equal(new URL(url).hostname, 'www.val.se');
    assert.equal(new Set(areas.map(a => a.name)).size, areas.length);
    let votes = 0, seats = 0;
    for (const { name, valid, results } of areas) {
      assert.equal(new Set(results.map(r => r[0])).size, results.length, name);
      assert.equal(results.reduce((sum, r) => sum + r[1], 0), valid, name);
      for (const [party, count, won] of results) {
        assert.ok(party && Number.isInteger(count) && count > 0 && Number.isInteger(won) && won >= 0);
        votes += count;
        seats += won;
      }
    }
    assert.deepEqual([areas.length, votes, seats], totals[i]);
  }
});

test('each regional council seat belongs to a profile with matching local returns', () => {
  const regions = readData('geography').countries.find(c => c.id === 'SE').regions;
  const ids = new Set(regions.map(r => r.id));
  assert.equal(ids.size, 12);
  for (const p of profiles) {
    for (const id of p.regions ?? []) assert.ok(id === 'SE-SAMI' || ids.has(id), p.id);
  }
  for (const area of ballots[3].areas) {
    const seats = profiles.flatMap(p => p.localResults ?? [])
      .filter(g => g.chamber === 'Regional councils')
      .flatMap(g => g.rows).filter(r => r.area === area.name)
      .reduce((n, r) => n + r.seats, 0);
    assert.equal(seats, area.results.reduce((n, r) => n + r[2], 0), area.name);
  }
  assert.deepEqual(catalog.lookup('se-vafp').regions, ['SE-D']);
  assert.deepEqual(catalog.lookup('se-malmolistan').regions, ['SE-M']);
  assert.deepEqual(catalog.lookup('epm-se-orebro').regions, []);
});

test('Swedish Sámi ballots cover every seat and valid vote in each election', () => {
  for (const [year, valid] of Object.entries({
    1993: 3798, 1997: 3659, 2001: 4146, 2005: 4510, 2009: 4617,
    2013: 4519, 2017: 5038, 2021: 5973, 2025: 5760,
  })) {
    const rows = profiles.flatMap(p => p.results ?? []).filter(r => r.assembly === 'SE-SAMI' && r.date.startsWith(year));
    assert.equal(rows.reduce((n, r) => n + r.seats, 0), 31, year);
    assert.equal(rows.reduce((n, r) => n + r.votes, 0), valid, year);
  }
});
