import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { directory } from '../scripts/catalog-coverage.mjs';
import { partySeats } from '../web/autofill.js';

const read = name => JSON.parse(readFileSync('data/' + name + '.json', 'utf8'));
const chamber = id => read('parliaments').find(row => row.id === id);

test('every party in the Papua New Guinea seat chart has a record with the same seats', () => {
  const { groups } = chamber('pg:national-parliament');
  assert.equal(groups.reduce((sum, group) => sum + group.seats, 0), 118);
  for (const group of groups) {
    if (['Independent', 'Vacant'].includes(group.name)) continue;
    const party = directory.lookup(group.party);
    assert.ok(party, group.name);
    assert.equal(party.parliamentaryRepresentation[0].seats, group.seats, party.id);
    assert.ok(party.leader, party.id);
  }
});

test('reviewed chambers link their groups to the right parties', () => {
  const party = (id, name) => chamber(id).groups.find(group => group.name === name)?.party;
  assert.equal(party('ma:house-of-representatives', 'PPS'), 'ma-pps');
  assert.equal(party('nl:house-of-representatives', 'Keijzer Group'), 'nl-vooruit-cvn');
  assert.equal(party('ar:chamber-of-deputies-of-the-nation', 'Argentina Federal'), 'ar-argentina-federal');
  // Two Burmese parties share the abbreviation KSPP.
  assert.equal(party('mm:amyotha-hluttaw', 'KSPP (Kachin)'), 'mm-kspp');
  assert.equal(party('mm:amyotha-hluttaw', 'KSPP (Kayin)'), 'mm-kayin-spp');
  const house = chamber('ph:house-of-representatives').groups;
  assert.equal(house.reduce((sum, group) => sum + group.seats, 0), 318);
  assert.deepEqual(house.filter(group => !group.party).map(group => group.name), ['Independent']);
});

test('American charts show sitting members and keep state seats out of Congress', () => {
  const seats = (id, party) => chamber(id).groups.filter(group => group.party === party).reduce((sum, group) => sum + group.seats, 0);
  const vermont = 'us:us-vt:vermont-house-of-representatives', alaska = 'us:us-ak:alaska-house-of-representatives';
  assert.equal(seats(vermont, 'us-vt-vpp'), 3);
  assert.equal(seats(vermont + ':elected', 'us-vt-vpp'), 7);
  assert.equal(chamber(vermont + ':elected').incoming, true);
  assert.equal(seats(alaska, 'us-gop'), 21);
  for (const id of [vermont, vermont + ':elected']) assert.equal(chamber(id).seats, 150);
  assert.equal(chamber(alaska).seats, 40);
  for (const id of ['us-gop', 'us-dem']) {
    assert.equal(directory.lookup(id).parliamentaryRepresentation[0].seats, seats('us:house-of-representatives', id), id);
    assert.equal(directory.lookup(id).results[0].seats, seats('us:house-of-representatives:elected', id), id);
  }
  assert.equal(partySeats(directory.lookup('us-vt-vpp')), 0);
});
