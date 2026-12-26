import assert from 'node:assert/strict';
import test from 'node:test';
import { readData } from '../scripts/shared.mjs';
import { appCatalog } from './app-catalog.mjs';
import { searchParty } from '../web/parties.js';

const { lookup } = appCatalog();
const ties = (party, id) => party.internationalTies.filter(tie => tie.international.id === id);
const is = 'IS / Islamic State', aq = 'AQ / Al-Qaeda';

test('branch evidence identifies the right network across countries and similar names', () => {
  for (const [label, other, network, alias, ids] of [
    [is, aq, 'islamic-state', 'Daesh', ['af-isisk', 'cd-adf', 'ml-issp', 'ne-issp', 'mz-ismp', 'ng-iswap', 'so-iss']],
    [aq, is, 'al-qaeda', 'Al-Qaida', ['bf-jnim', 'ml-jnim', 'ne-jnim', 'so-al-shabaab', 'ye-aqap']],
  ]) {
    for (const id of ids) {
      const party = lookup(id);
      assert.ok(party.internationalAffiliations.includes(label), id);
      assert.ok(!party.internationalAffiliations.includes(other), id);
      assert.ok(searchParty(party, alias), id);
      const current = ties(party, network).filter(tie => tie.period === 'current');
      assert.equal(current.length, 1, id);
      assert.equal(current[0].relationship, 'affiliate', id);
      assert.ok(current[0].role && current[0].note && current[0].url, id);
    }
  }
  assert.ok(searchParty(lookup('cd-adf'), 'ISIL'));
  assert.ok(searchParty(lookup('ml-issp'), 'ISGS'));
});

test('historical ties and public support stay separate from current affiliation', () => {
  for (const [id, network, relationship, period] of [
    ['ng-bokoharam', 'islamic-state', 'former', 'historical'],
    ['ng-bokoharam', 'al-qaeda', 'informal', 'historical'],
    ['uz-islamic-movement-of-uzbekistan', 'islamic-state', 'cooperation', 'historical'],
    ['uz-islamic-movement-of-uzbekistan', 'al-qaeda', 'listed', 'historical'],
    ['sy-hts', 'al-qaeda', 'lineage', 'historical'],
    ['af-taliban', 'al-qaeda', 'informal', 'current'],
  ]) {
    const party = lookup(id);
    assert.deepEqual(ties(party, network).map(tie => [tie.relationship, tie.period]), [[relationship, period]], id);
    assert.ok(!party.internationalAffiliations?.some(label => [is, aq].includes(label)), id);
  }
});

test('network profiles qualify and source branches beyond the map catalog', () => {
  const registry = readData('internationals');
  for (const id of ['islamic-state', 'al-qaeda']) {
    const { externalBranches, inheritance, website } = registry.find(org => org.id === id);
    assert.equal(inheritance, 'none');
    assert.equal(website, null);
    assert.ok(externalBranches.length);
    for (const branch of externalBranches) {
      assert.ok(branch.name && branch.region && branch.note && branch.checkedAt);
      assert.ok(['active', 'uncertain', 'historical'].includes(branch.status));
      assert.ok(branch.sources.length);
      for (const source of branch.sources) assert.match(source.url, /^https:\/\//);
    }
  }
});
