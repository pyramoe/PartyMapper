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
