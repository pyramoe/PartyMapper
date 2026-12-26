import test from 'node:test';
import assert from 'node:assert/strict';
import { appCatalog } from './app-catalog.mjs';
import { partyIsAvailable } from '../web/parties.js';
import { readData } from '../scripts/shared.mjs';

const { lookup } = appCatalog();
const results = id => lookup(id).results;
const seats = (id, date) => results(id).find(r => r.date === date)?.seats;

test('French election histories distinguish constituent assemblies, parties and joint lists', () => {
  for (const [id, june, november] of [['fr-mrp', 160, 158], ['fr-pcf', 146, 166], ['fr-sfio', 115, 90]]) {
    assert.equal(seats(id, '1946-06-02'), june);
    assert.equal(seats(id, '1946-11-10'), november);
  }
  assert.equal(seats('fr-pcf', '1979-06-10'), 19);
  assert.equal(seats('fr-fgds', '1967-03-05'), 118);
  assert.equal(results('fr-rn').filter(r => r.date === '2024-06-30').length, 1);
  assert.equal(seats('fr-pt', '2004-06-13'), 0);
  assert.equal(seats('fr-pt', '2024-06-09'), undefined);
  assert.equal(seats('epm-fr-pt', '2024-06-09'), 0);
  assert.equal(lookup('fr-udr-1967').status, 'defunct');
  assert.equal(lookup('fr-udr').status, 'active');
  assert.ok(lookup('fr-front-populaire-1936').coalition.members.includes('fr-sfio'));
  assert.notEqual(lookup('fr-front-populaire-1936'), lookup('fr-new-people-s-front'));
});

test('French local movements stay within their mapped territories', () => {
  for (const [id, region] of [['fr-uc', 'FR-66'], ['fr-oui-pays-catalan', 'FR-66'], ['fr-nazione', 'FR-COR'],
    ['fr-mossa-palatina', 'FR-COR'], ['fr-abertzaleen-batasuna', 'FR-64'], ['fr-sabaudia-mrs', 'FR-ARA']]) {
    const party = lookup(id);
    assert.ok(partyIsAvailable(party, { id: region, country: 'FR' }), id);
    assert.ok(!partyIsAvailable(party, { id: 'FR-OCC', country: 'FR' }), id);
  }
  assert.equal(lookup('epm-fr-corslib').status, 'merged');
  const council = readData('parliaments').find(c => c.id === 'yt:departmental-council');
  const group = council.groups.find(g => g.name === 'MRGS');
  assert.equal(group.seats, 2);
  assert.equal(lookup(group.party).country, 'YT');
});

test('French parliamentary group counts include attached members and exclude unaffiliated seats', () => {
  const groups = [...readData('listed-parties'), ...readData('affiliate-parties')].filter(p => p.country === 'FR');
  for (const [chamber, count, seats] of [['National Assembly', 11, 562], ['Senate', 9, 345]]) {
    const records = groups.flatMap(p => p.parliamentaryRepresentation ?? [])
      .filter(r => r.chamber === chamber && r.checkedAt === '2026-12-26');
    assert.equal(records.length, count);
    assert.equal(records.reduce((sum, r) => sum + r.seats, 0), seats);
  }
});
