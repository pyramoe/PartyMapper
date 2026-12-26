import test from 'node:test';
import assert from 'node:assert/strict';
import { latestResult } from '../web/parties.js';
import { partySeats } from '../web/autofill.js';
import { partyFiles } from '../scripts/normalize-catalog.mjs';
import { readData } from '../scripts/shared.mjs';

const rows = partyFiles.flatMap(name => readData(name));
const ukraine = { id: 'UA', country: 'UA' };
const cycle = Date.parse('2019-07-21');

test('local votes and seat-only results cannot displace national returns', () => {
  const local = rows.find(p => p.id === 'ua-party-of-hungarians-of-ukraine-kmksz');
  assert.equal(local.results[0].voteShare, 11.6);
  assert.equal(partySeats(local), 0);
  assert.equal(latestResult(local, ukraine, cycle), null);
  const national = { election: 'Parliament', date: '2019-07-21', voteShare: 4 };
  const party = { ...local, results: [...local.results, national, { election: '2020 Local councils', date: '2020-12-01', seats: 208 }] };
  assert.equal(latestResult(party, ukraine, cycle), national);
  assert.equal(latestResult(party), national);
  assert.equal(latestResult(party, ukraine, Date.parse('2023-01-01')), null);
});

test('regional returns never stand in for country results without a national cycle', () => {
  for (const party of rows) {
    const result = latestResult(party, { id: party.country, country: party.country });
    if (result?.scope === 'regional') assert.ok(['PF', 'HK', 'NCL', 'PMR'].includes(party.country), party.id);
    assert.ok(!result?.assembly, party.id);
    assert.doesNotMatch(result?.election ?? '', /territorial parliamentary election|local councils/i, party.id);
  }
});

test('local chambers do not count as national seats and matching regions retain their ballots', () => {
  for (const id of ['es-cha', 'id-pa', 'ph-bfp', 'dk-gl-a']) {
    const party = rows.find(p => p.id === id);
    assert.equal(partySeats(party), 0, id);
    assert.equal(latestResult(party, { id: party.regions[0], country: party.country })?.scope, 'regional', id);
  }
  assert.ok(partySeats(rows.find(p => p.id === 'dk-ia')) > 0);
  assert.match(latestResult(rows.find(p => p.id === 'pf-amuitahiraa')).election, /French Polynesian/);
});
