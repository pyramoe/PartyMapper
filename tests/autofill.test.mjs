import test from 'node:test';
import assert from 'node:assert/strict';
import { catalog } from '../scripts/catalog-coverage.mjs';
import { pickRankedForTerritory, pickMainGovernment } from '../web/autofill.js';

const active = [...catalog.parties.values()].filter(p => p.status === 'active');
const parties = country => active.filter(p => p.country === country);

test('Syria has no party winner, including in the northeast', () => {
  const list = parties('SY');
  assert.ok(list.some(p => p.id === 'sy-sta'));
  for (const id of ['SY', 'SY-NE']) {
    assert.equal(pickMainGovernment(list, { id }), null);
    assert.equal(pickRankedForTerritory(list, { id }, 0), null);
  }
});

test('expired or suspended chambers do not supply current winners', () => {
  for (const id of ['HT','PS','ML','NE','GW','KW','BF']) {
    assert.equal(pickRankedForTerritory(parties(id), { id }, 0), null, id);
  }
});

test('roles and seat rankings are independent and require evidence', () => {
  const party = (id, governmentRole, seats, chamber = 'National Assembly') =>
    ({ id, governmentRole, parliamentaryRepresentation: [{ chamber, seats }] });
  const a = party('a', 'support', 5);
  const b = party('b', 'government', 5);
  const c = party('c', 'main-government', 100, 'Senate');
  assert.equal(pickMainGovernment([a,b]), null);
  assert.equal(pickMainGovernment([a,b,c]), c);
  assert.equal(pickRankedForTerritory([a,b,c], {}, 0), null);
  assert.equal(pickRankedForTerritory([a,c], {}, 0), a);
  assert.equal(pickRankedForTerritory([a,c], {}, 1), null);
  assert.equal(pickRankedForTerritory([c], {}, 0), null);
});
