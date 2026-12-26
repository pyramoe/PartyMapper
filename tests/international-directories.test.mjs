import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { readData } from '../scripts/shared.mjs';
import { internationalIndex, withInternationalProfile } from '../web/internationals.js';
import { appCatalog } from './app-catalog.mjs';

const { lookup } = appCatalog();

test('international directory evidence retains membership grades and historical qualifications', () => {
  for (const [party, org, role, relationship, period = 'current'] of [
    ['ec-creo', 'idu', 'Associate member', 'associate'],
    ['za-ifp', 'idu', 'Observer', 'observer'],
    ['ru-sps', 'idu', 'Associate member', 'former', 'historical'],
    ['gb-lab', 'si', 'Observer', 'observer'],
    ['tr-dem', 'si', 'Consultative member', 'member'],
    ['tr-chp', 'si', 'Suspended', 'suspended'],
    ['il-yeshatid', 'li', 'Observer', 'observer'],
    ['ml-urd', 'li', 'Observer', 'observer', 'historical'],
  ]) {
    const ties = lookup(party).internationalTies.filter(tie => tie.international.id === org);
    assert.deepEqual(ties.map(tie => [tie.role, tie.relationship, tie.period]), [[role, relationship, period]], party);
  }
  const evidence = Object.values(readData('ideology-evidence'));
  for (const [org, expected] of [['nordic-centre', 30], ['nordic-social-democrats', 8], ['nordic-conservatives', 7], ['nordic-freedom', 3]]) {
    const listings = evidence.filter(row => row.relationships?.some(tie =>
      tie.international === org && tie.sourceType === 'directory' && tie.relationship === 'member'));
    assert.equal(listings.length, expected, org);
  }
});

test('every pair in the December roster review has one documented outcome', () => {
  const review = JSON.parse(readFileSync(new URL('../docs/international-roster-review.json', import.meta.url), 'utf8'));
  const index = internationalIndex(readData('internationals'));
  const pairs = new Set();
  for (const { international, documented, unresolved } of review.groups) {
    assert.equal(index.get(international)?.id, international);
    const check = id => {
      const key = international + '/' + id;
      assert.ok(!pairs.has(key), key);
      pairs.add(key);
      assert.equal(lookup(id)?.id, id, key);
    };
    for (const id of documented) {
      check(id);
      const records = lookup(id).internationalTies?.filter(tie =>
        tie.international.id === international && tie.checkedAt === review.checkedAt);
      assert.equal(records?.length, 1, id + '/' + international);
      const [tie] = records;
      assert.ok(tie.role && tie.note && tie.sourceType, id);
      assert.match(tie.url, /^https?:\/\//);
      if (international === 'icapp') assert.ok(['attendance', 'uncertain'].includes(tie.relationship), id);
    }
    for (const group of unresolved) {
      assert.ok(group.reason && group.parties.length);
      assert.match(group.url, /^https?:\/\//);
      group.parties.forEach(check);
    }
  }
  assert.equal(pairs.size, 3060);
  assert.ok(!lookup('cl-fa').internationalAffiliations.includes('FSP / São Paulo Forum'));
  assert.ok(lookup('cl-fa').internationalTies.some(tie => tie.international.id === 'fsp' && tie.relationship === 'non-member'));
});

test('historical listings and informal contacts do not grant current doctrine', () => {
  const index = internationalIndex(readData('internationals'));
  const party = { ideologies: [], internationalAffiliations: [index.get('ist').rosterLabels[0]] };
  assert.ok(!withInternationalProfile(party, index).ideologies.includes('Cliffism'));
  for (const [relationship, period] of [['member', 'historical'], ['informal', 'current'], ['attendance', 'historical']]) {
    const tie = { international: 'ist', relationship, period, sourceType: 'independent' };
    const result = withInternationalProfile(party, index, { relationships: [tie] });
    assert.ok(!result.ideologies.includes('Cliffism'));
    assert.equal(Boolean(result.historicalIdeologies?.some(row => row.ideology === 'Cliffism')), relationship === 'member');
  }
});
