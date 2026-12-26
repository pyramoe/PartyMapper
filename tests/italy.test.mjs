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
