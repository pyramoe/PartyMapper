import test from 'node:test';
import assert from 'node:assert/strict';
import { appCatalog } from './app-catalog.mjs';
import { partyIsAvailable } from '../web/parties.js';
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

test('Egyptian domestic records retain distinct identities and Arabic search names', () => {
  const rows = [...readData('world-parties'), ...readData('listed-parties'), ...readData('curated-left')]
    .filter(p => p.country === 'EG' && !p.supplementOf);
  assert.equal(new Set(rows.map(p => p.id)).size, rows.length);
  assert.ok(rows.length >= 209);
  for (const p of rows) {
    assert.equal(lookup(p.id)?.id, p.id);
    assert.match(lookup(p.id).nativeName, /\p{Script=Arabic}/u, p.id);
  }
  for (const id of ['eg-umma-1907', 'eg-young-egypt-1933', 'eg-ecp-1921', 'eg-ecp-1958', 'eg-ryc']) {
    assert.equal(lookup(id).status, 'defunct', id);
  }
});

test('Egyptian election lists retain their own membership and seat totals', () => {
  const list = lookup('eg-national-unified-list-for-egypt');
  assert.equal(list.coalition.year, 2025);
  assert.equal(list.coalition.jointList, true);
  assert.equal(list.coalition.members.length, 13);
  assert.ok(list.coalition.members.includes('eg-cpyp'));
  assert.ok(!list.coalition.members.includes('eg-nour'));
  assert.deepEqual(lookup('eg-egyptian-bloc').coalition.members, ['eg-fep', 'eg-esdp', 'eg-tagammu']);
  assert.deepEqual(lookup('eg-islamist-bloc').coalition.members, ['eg-nour', 'eg-authenticity', 'eg-bdp']);
  assert.equal(lookup('eg-wafd-party').results.find(r => r.date === '1924').seats, 179);
  assert.equal(lookup('eg-qawmiyyun-1938').results.find(r => r.date === '1938').seats, 105);
  const results = readData('world-parties').filter(p => p.country === 'EG').flatMap(p => p.results ?? []);
  const seats = date => results.filter(r => r.date === date).reduce((sum, r) => sum + r.seats, 0);
  assert.equal(seats('2010-06-08'), 88 - 4);
  assert.equal(seats('2012-02-22'), 180 - 4 - 8); // Independents and the unsplit Egyptian Bloc.
  assert.equal(seats('2020-09-16'), 200 - 6);
});

test('historical Egyptian profiles retain national eligibility without implying activity', () => {
  const nubian = lookup('eg-nubian');
  assert.equal(nubian.status, 'unverified');
  assert.deepEqual(nubian.regions, []);
  assert.ok(partyIsAvailable(nubian, { id: 'EG', country: 'EG' }));
  assert.equal(lookup('eg-popular-current').status, 'merged');
  assert.notEqual(lookup('eg-popular-current'), lookup('eg-karama'));
  assert.ok(partyIsAvailable(lookup('eg-popular-current'), { id: 'EG', country: 'EG' }));
  assert.equal(logos['eg-young-egypt-1933'].license, 'CC0 1.0');
  assert.notEqual(lookup('eg-young-egypt-1933'), lookup('eg-young-egypt'));
});

test('the two Reform parties shared a slate but only Egyptian Reform won a seat', () => {
  const members = lookup('eg-democratic-alliance-for-egypt').coalition.members;
  for (const [id, qid, seats] of [['eg-reform', 'Q406308', 1], ['eg-reform-renaissance', 'Q7307429', 0]]) {
    assert.ok(members.includes(id));
    const party = lookup(id);
    assert.equal(party.qid, qid);
    assert.equal(party.results.find(r => r.election.includes('2011')).seats, seats);
  }
  assert.equal(lookup('eg-rep').nativeName, 'حزب المصريين');
  assert.ok(lookup('eg-rep').formerNames.includes('حزب مصر الثورة'));
});
