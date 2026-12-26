import test from 'node:test';
import assert from 'node:assert/strict';
import { appCatalog } from './app-catalog.mjs';

const { parties, lookup } = appCatalog();
const germany = [...new Set(parties.values())].filter(p => p.country === 'DE');

test('German party lists reconcile to official valid votes and seats after catalog merges', () => {
  for (const [date, count, valid, seats, constituencyOnly] of [
    ['1979-06-10', 9, 27_847_109, 81, 0],
    ['1984-06-17', 14, 24_851_371, 81, 0],
    ['1989-06-18', 22, 28_206_690, 81, 0],
    ['1994-06-12', 26, 35_411_414, 99, 0],
    ['1999-06-13', 23, 27_059_273, 99, 0],
    ['2004-06-13', 24, 25_783_678, 99, 0],
    ['2005-09-18', 25, 47_287_988, 614, 6],
    ['2009-06-07', 32, 26_333_444, 99, 0],
    ['2009-09-27', 27, 43_371_190, 622, 1],
    ['2013-09-22', 30, 43_726_856, 631, 4],
    ['2014-05-25', 25, 29_355_092, 96, 0],
    ['2017-09-24', 34, 46_515_492, 709, 8],
    ['2019-05-26', 41, 37_396_889, 96, 0],
    ['2021-09-26', 40, 46_298_387, 735, 7], // Includes the partial Berlin repeat.
    ['2024-06-09', 35, 39_810_489, 96, 0],
    ['2025-02-23', 29, 49_649_512, 630, 0]
  ]) {
    const results = germany.flatMap(p => {
      const rows = (p.results ?? []).filter(r => r.date === date && r.scope !== 'regional');
      assert.ok(rows.length <= 1, `${p.id} has conflicting results for ${date}`);
      return rows;
    });
    assert.equal(results.length, count + constituencyOnly, date);
    assert.equal(results.filter(r => r.votes > 0).length, count, date);
    assert.equal(results.reduce((sum, r) => sum + (r.votes ?? 0), 0), valid, date);
    assert.equal(results.reduce((sum, r) => sum + r.seats, 0), seats, date);
    for (const row of results) {
      assert.equal(row.totalSeats, seats);
      assert.equal(row.voteShare, row.votes ? Number((100 * row.votes / valid).toFixed(3)) : undefined);
      assert.equal(new URL(row.source).hostname.replace(/^www\./, ''), 'bundeswahlleiterin.de');
    }
  }
});

test('Bundestag election figures retain separate CDU and CSU lists and election-day seats', () => {
  for (const [id, votes, seats] of [
    ['de-cdu', 11_196_374, 164], ['de-csu', 2_964_028, 44], ['de-afd', 10_328_780, 152],
    ['de-spd', 8_149_124, 120], ['de-grune', 5_762_380, 85], ['de-linke', 4_356_532, 64],
    ['de-ssw', 76_138, 1], ['de-bsw', 2_472_947, 0]
  ]) {
    const row = lookup(id).results.find(r => r.date === '2025-02-23');
    assert.equal(row.votes, votes, id);
    assert.equal(row.seats, seats, id);
  }
});
