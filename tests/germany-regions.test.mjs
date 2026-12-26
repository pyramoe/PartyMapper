import test from 'node:test';
import assert from 'node:assert/strict';
import { appCatalog } from './app-catalog.mjs';
import { latestResult, partyIsAvailable } from '../web/parties.js';

const { parties, lookup } = appCatalog();
const germany = [...new Set(parties.values())].filter(party => party.country === 'DE');

// Statewide party totals, including cumulative votes in Bavaria, Bremen and Hamburg.
// The final state reports resolve discrepancies in the federal summaries for RP, BW and BE.
const elections = [
  ['DE-SH', '2022-05-08', 16, 1_387_398, 69],
  ['DE-HH', '2025-03-02', 16, 4_371_246, 121],
  ['DE-NI', '2022-10-09', 14, 3_623_886, 146],
  ['DE-HB', '2023-05-14', 16, 1_263_908, 87],
  ['DE-NW', '2022-05-15', 29, 7_146_831, 195],
  ['DE-HE', '2023-10-08', 21, 2_813_313, 133],
  ['DE-RP', '2026-03-22', 12, 2_028_230, 105],
  ['DE-BW', '2026-03-08', 21, 5_375_109, 157],
  ['DE-BY', '2023-10-08', 15, 13_658_782, 203],
  ['DE-SL', '2022-03-27', 18, 452_411, 51],
  ['DE-BE', '2026-09-20', 17, 1_825_672, 153],
  ['DE-BB', '2024-09-22', 14, 1_501_619, 88],
  ['DE-MV', '2026-09-20', 19, 1_015_323, 71],
  ['DE-SN', '2024-09-01', 19, 2_347_973, 120],
  ['DE-ST', '2026-09-06', 15, 1_315_282, 83],
  ['DE-TH', '2024-09-01', 15, 1_207_883, 88],
];

test('German state lists reconcile to all 16 published vote and seat totals', () => {
  for (const [region, date, count, votes, seats] of elections) {
    const results = [];
    for (const party of germany) {
      const matches = (party.results ?? []).filter(r => r.region === region && r.date === date);
      assert.ok(matches.length <= 1, `${party.id} duplicate in ${region}`);
      if (!matches.length) continue;
      const [result] = matches;
      assert.equal(latestResult(party, { id: region, country: 'DE' }), result);
      assert.notEqual(latestResult(party, { id: 'DE', country: 'DE' })?.scope, 'regional');
      assert.equal(result.scope, 'regional');
      assert.equal(result.totalSeats, seats);
      assert.match(result.source, /^https:\/\//);
      assert.ok(Math.abs(result.voteShare - 100 * result.votes / votes) <= 0.05, `${party.id} share in ${region}`);
      assert.ok(!party.regions?.length || party.regions.includes(region), `${party.id} outside ${region}`);
      results.push(result);
    }
    assert.equal(results.length, count, region);
    assert.equal(results.reduce((sum, r) => sum + r.votes, 0), votes, region);
    assert.equal(results.reduce((sum, r) => sum + r.seats, 0), seats, region);
  }
});

test('German parties retain distinct state eligibility and identities', () => {
  for (const [id, home] of [
    ['de-gartenpartei', 'DE-ST'], ['de-gartenpartei-ffm', 'DE-HE'],
    ['de-bildet-berlin', 'DE-BE'], ['de-peto', 'DE-NW'], ['de-thp', 'DE-TH'],
    ['de-free-horizon', 'DE-MV'], ['de-wfg', 'DE-HH'], ['de-plus-bb', 'DE-BB'],
    ['de-bunt-saar', 'DE-SL'], ['de-klimaliste-he', 'DE-HE'],
  ]) {
    const party = lookup(id);
    assert.deepEqual(party.regions, [home], id);
    for (const [region] of elections) {
      assert.equal(partyIsAvailable(party, { id: region, country: 'DE' }), region === home, id + ' in ' + region);
    }
  }
  for (const id of ['de-saxon-people-s-party', 'de-wld', 'de-future']) {
    assert.equal(lookup(id).regions?.length ?? 0, 0, id);
  }
  assert.notEqual(lookup('de-npd'), lookup('epm-de-heimat'));
  assert.equal(lookup('de-npd').results.find(r => r.region === 'DE-HH').votes, 1680);
  assert.equal(lookup('epm-de-heimat').results.find(r => r.region === 'DE-BE').votes, 521);
});
