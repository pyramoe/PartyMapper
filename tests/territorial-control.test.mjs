import test from 'node:test';
import assert from 'node:assert/strict';
import { colourCategory } from '../web/party-colors.js';
import { controlRank, partyIsDefunct, partyIsWorldwide, partyTier } from '../web/parties.js';
import { readData } from '../scripts/shared.mjs';
import { appCatalog } from './app-catalog.mjs';

test('groups that hold territory are operating and each has a dated source', () => {
  const holders = [...new Set(appCatalog().parties.values())].filter(party => party.territorialControl);
  const ids = new Set(holders.map(party => party.id));
  for (const id of ['sd-rsf', 'ly-lna', 'ye-houthis', 'so-al-shabaab', 'cd-m23']) assert.ok(ids.has(id), id);
  const countries = new Set(readData('geography').countries.map(country => country.id));
  for (const party of holders) {
    const { area, label, url, checkedAt } = party.territorialControl;
    assert.ok(area && label, party.id);
    assert.match(url, /^https:\/\//, party.id);
    assert.match(checkedAt, /^\d{4}-\d{2}-\d{2}$/, party.id);
    assert.ok(countries.has(party.country) && !partyIsDefunct(party) && !partyIsWorldwide(party), party.id);
    assert.notEqual(party.governmentRole, 'main-government', party.id);
  }
});

test('groups that hold territory rank right after the government, banned ones included', () => {
  const territorialControl = { area: 'North' };
  const ranked = [
    { id: 'main', governmentRole: 'main-government' }, { id: 'rival', governmentRole: 'main-opposition', territorialControl },
    { id: 'holder', territorialControl }, { id: 'opposition', governmentRole: 'opposition' },
  ];
  assert.deepEqual([...ranked].reverse().sort((a, b) => controlRank(a) - controlRank(b)), ranked);
  assert.ok(controlRank({ governmentRole: 'government' }) < controlRank({ governmentRole: 'government', territorialControl }));
  assert.equal(partyTier({ status: 'banned', territorialControl }), 0);
  assert.equal(partyTier({ status: 'banned' }), 1);
  assert.equal(partyTier({ status: 'defunct', territorialControl }), 2);
  assert.equal(colourCategory(ranked[1], 'role').label, 'Holds territory');
  assert.equal(colourCategory({ governmentRole: 'government', territorialControl }, 'role').label, 'In government');
});
