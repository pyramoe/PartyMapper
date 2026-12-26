import test from 'node:test';
import assert from 'node:assert/strict';
import { appCatalog } from './app-catalog.mjs';
import { partyIsAvailable } from '../web/parties.js';
import { readData } from '../scripts/shared.mjs';

const { parties, lookup } = appCatalog();
const italy = [...new Set(parties.values())].filter(p => p?.country === 'IT');

test('Italy accounts for each European delegation at the election, excluding constituent-party seat notes', () => {
  const allocations = [81, 81, 81, 87, 87, 78, 72, 73, 73, 76];
  for (const [i, total] of allocations.entries()) {
    const year = 1979 + i * 5;
    const rows = italy.flatMap(p => p.results ?? []).filter(r =>
      r.election === year + ' European Parliament election in Italy' && r.voteShare != null);
    assert.ok(rows.every(r => r.totalSeats === total && r.source), String(year));
    assert.equal(rows.reduce((sum, r) => sum + r.seats, 0), total, String(year));
  }
  const seats = (id, date) => lookup(id).results?.find(r => r.date === date)?.seats;
  assert.equal(seats('it-forza-italia', '1994-06-12'), 27);
  assert.equal(seats('it-fi', '2014-05-25'), 13);
  assert.equal(seats('it-fi-nm', '2024-06-09'), 8);
  assert.equal(seats('it-fi', '2024-06-09'), undefined);
  assert.equal(seats('it-org-94', '1999-06-13'), 2);
  assert.equal(seats('it-pdci', '1999-06-13'), undefined);
});

test('Italian regional chambers link to eligible parties in all 21 mapped areas', () => {
  const chambers = readData('parliaments').filter(c => c.country === 'IT' && c.region);
  assert.equal(new Set(chambers.map(c => c.region)).size, 21);
  for (const { region, groups, seats } of chambers) {
    assert.equal(groups.reduce((sum, g) => sum + g.seats, 0), seats, region);
    for (const { party } of groups) {
      if (party) assert.ok(partyIsAvailable(lookup(party), { country: 'IT', id: region }), region + ' ' + party);
    }
  }
  assert.equal(chambers.find(c => c.region === 'IT-TN').seats, 35);
  for (const [id, region] of [['epm-it-civicast', 'IT-BZ'], ['epm-it-civicatn', 'IT-TN'],
    ['it-liga-veneta', 'IT-34'], ['it-lega-lombarda', 'IT-25'], ['it-list-for-trieste', 'IT-36']]) {
    assert.deepEqual(lookup(id).regions, [region], id);
    assert.ok(!partyIsAvailable(lookup(id), { country: 'IT', id: 'IT-62' }), id);
  }
});

test('Italian Chamber histories count tickets once and distinguish the Constituent Assembly', () => {
  const results = italy.flatMap(p => p.results ?? []);
  const early = [1897, 1900, 1904, 1909, 1913, 1919, 1921, 1924, 1929, 1934,
    1946, 1948, 1953, 1958, 1963, 1968, 1972, 1976, 1979, 1983, 1987, 1992];
  const sizes = [508, 508, 508, 508, 508, 508, 535, 535, 400, 400, 556, 574, 590, 596];
  for (const [index, year] of early.entries()) {
    const name = year + (year === 1946 ? ' Italian Constituent Assembly election'
      : [1929, 1934].includes(year) ? ' Italian single-list plebiscite' : ' Italian general election');
    const lists = results.filter(r => r.election === name);
    assert.equal(lists.reduce((n, r) => n + (r.seats ?? 0), 0), sizes[index] ?? 630, String(year));
  }
  for (const year of [1994, 1996, 2001, 2006, 2008, 2013, 2018, 2022]) {
    const lists = results.filter(r => r.election.startsWith(year + ' Italian Chamber of Deputies ·'));
    assert.equal(lists.reduce((n, r) => n + (r.seats ?? 0), 0), year === 2022 ? 400 : 630, String(year));
  }
  assert.equal(lookup('it-historical-left').results.find(r => r.date.startsWith('1861')).seats, 62);
  assert.equal(lookup('it-listone').results[0].seats, 355);
  assert.equal(lookup('it-listone-bis').results[0].seats, 19);
});

test('Italian local ballot tables preserve list votes separately from candidate and bonus seats', async () => {
  const { default: regions } = await import('../web/italy-results.js');
  const ballots = regions.flatMap(r => r.areas);
  assert.equal(new Set(regions.map(r => r.region)).size, 21);
  assert.equal(ballots.length, 281);
  assert.equal(ballots.flatMap(b => b.results).length, 3826);
  for (const { region, areas } of regions) {
    assert.equal(new Set(areas.map(b => b.name)).size, areas.length);
    for (const { name, valid, results, listSeats, source } of areas) {
      assert.match(source, /^https:\/\//);
      assert.ok(results.every(([label, votes, seats]) => label && Number.isInteger(votes) && votes > 0 &&
        Number.isInteger(seats) && seats >= 0));
      const key = region + '-' + name;
      const discrepancy = key === 'IT-36-2003' ? 32 : 0;
      assert.equal(results.reduce((n, row) => n + row[1], 0) + discrepancy, valid, key);
      assert.equal(results.reduce((n, row) => n + row[2], 0), listSeats, key);
    }
  }
  const veneto = regions.find(r => r.region === 'IT-34').areas[0];
  assert.equal(veneto.valid, 1672796);
  assert.equal(veneto.listSeats, 49);
  const local = lookup('it-rv').results.find(r => r.region === 'IT-34');
  assert.equal(local.votes, 82976);
  assert.equal(local.scope, 'regional');
});
