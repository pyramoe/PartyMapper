import assert from 'node:assert/strict';
import test from 'node:test';
import { readData } from '../scripts/shared.mjs';
import { internationalIndex, withInternationalProfile } from '../web/internationals.js';

const registry = internationalIndex(readData('internationals'));
const evidence = readData('ideology-evidence');
const roster = 'https://www.europarl.europa.eu/meps/en/full-list/all';
const delegations = id => evidence[id]?.relationships?.filter(tie => tie.url === roster) ?? [];

test('the European Parliament directory distinguishes all eight groups from their European parties', () => {
  const groups = new Map([
    ['epp-group', 'de-cdu'], ['ecr-group', 'it-fdi'], ['pfe-group', 'fr-rn'], ['esn-group', 'de-afd'],
    ['renew', 'de-fdp'], ['greens-efa', 'se-mp'], ['sd-group', 'de-spd'], ['gue-ngl', 'fr-lfi'],
  ]);
  for (const [id, party] of groups) {
    const group = registry.get(id);
    assert.equal(group.category, 'European Parliament group', id);
    assert.equal(group.inheritance, 'none', id);
    assert.ok(group.sources.some(source => source.url === roster), id);
    assert.ok(delegations(party).some(tie => tie.international === id), party);
  }
  for (const [party, group] of [['epp', 'epp-group'], ['ecr-party', 'ecr-group'], ['patriots-eu', 'pfe-group'], ['esn', 'esn-group']]) {
    assert.notEqual(registry.get(party).qid, registry.get(group).qid);
  }
  for (const party of Object.keys(evidence)) {
    const ties = delegations(party);
    assert.equal(new Set(ties.map(tie => tie.international)).size, ties.length, party);
    for (const tie of ties) {
      assert.ok(groups.has(tie.international), party);
      assert.equal(tie.relationship, 'representation', party);
      assert.ok(tie.checkedAt && tie.role && tie.note, party);
    }
  }
});

test('split delegations and older alliance labels do not imply party membership', () => {
  const profile = withInternationalProfile({ id: 'nl-pro', ideologies: [] }, registry, { relationships: delegations('nl-pro') });
  assert.deepEqual(profile.internationalTies.map(tie => tie.international.id).sort(), ['greens-efa', 'sd-group']);
  assert.deepEqual(profile.ideologies, []);
  assert.equal(profile.europeanAffiliations, undefined);
  assert.equal(delegations('bg-pp-db')[0].period, 'historical');
});
