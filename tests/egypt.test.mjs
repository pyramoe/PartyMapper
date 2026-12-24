import test from 'node:test';
import assert from 'node:assert/strict';
import { appCatalog } from './app-catalog.mjs';
import { ideologiesOf } from '../web/ideologies.js';
import { readData } from '../scripts/shared.mjs';

const { lookup } = appCatalog();
const logos = readData('logo-index');
const opposition = ('eg-hope-current eg-karama eg-spap eg-bread-freedom eg-dostour eg-ecp-comm eg-rs eg-esp eg-ncp eg-democratic-front eg-src '
  + 'eg-mb eg-strong-egypt eg-april-6 eg-wasat eg-genz002 eg-erc eg-maydan eg-ghad-thawra eg-amal-misr eg-technocrats eg-cdm eg-popular-front '
  + 'eg-peoples-right eg-mb-london eg-mb-istanbul eg-mb-change').split(' ');

test('Egyptian opposition groups have names, sources, ideologies, a color and artwork', () => {
  for (const id of opposition) {
    const party = lookup(id);
    assert.equal(party?.id, id);
    assert.equal(party.country, 'EG', id);
    assert.match(party.nativeName, /\p{Script=Arabic}/u, id);
    assert.ok(party.englishName && party.color && party.sources.length && ideologiesOf(party).length, id);
    assert.ok(logos[id]?.logo, id);
  }
});

test('the three Brotherhood fronts are factions of the banned organization', () => {
  for (const id of ['eg-mb-london', 'eg-mb-istanbul', 'eg-mb-change']) {
    const front = lookup(id);
    assert.deepEqual(front.factionOf, ['eg-mb'], id);
    assert.equal(front.organizationType, 'Faction', id);
    assert.equal(front.status, 'banned', id);
  }
});

test('Egyptian opposition coalitions list their members', () => {
  const members = id => [...lookup(id).coalition.members].sort();
  assert.deepEqual(members('eg-cdm'), ['eg-bread-freedom', 'eg-democratic-front', 'eg-dostour', 'eg-ecp-comm', 'eg-esp', 'eg-karama', 'eg-ncp', 'eg-spap']);
  assert.deepEqual(members('eg-popular-front'), ['eg-adnp', 'eg-bread-freedom', 'eg-ecp-comm', 'eg-esp', 'eg-karama', 'eg-ncp', 'eg-spap']);
  assert.deepEqual(members('eg-peoples-right'), ['eg-democratic-front', 'eg-hope-current', 'eg-popular-front', 'eg-rs']);
});
