import test from 'node:test';
import assert from 'node:assert/strict';
import { createAffiliations, linkAlliances, linkOrganizations, roleFor } from '../web/affiliations.js';
import { nestParties, partyIsAvailable } from '../web/parties.js';

const chambers = [{ id: 'xx:house', name: 'House' }];
const link = (parties, organizations, keep) => {
  const map = new Map(parties.map(party => [party.id, party]));
  linkOrganizations(map, id => map.get(id), organizations, chambers, keep);
  return map;
};
const seats = [{ chamber: 'xx:house', seats: 3, source: 'https://example.org', asOf: '2026-12-23' }];
const host = { id: 'host', status: 'active', governmentRole: 'main-government' };

test('a cataloged organization gets its seats, role, type and parties', () => {
  const part = link([host, { id: 'part', status: 'extra-parliamentary', governmentRole: 'extraparliamentary' }], [{ id: 'part', kind: 'tendency', within: ['host'], seats }]).get('part');
  assert.deepEqual(part.hosts, ['host']);
  assert.deepEqual(part.factionOf, ['host']);
  assert.equal(part.status, 'active');
  assert.equal(part.governmentRole, 'government');
  assert.equal(part.organizationType, 'Internal tendency');
  assert.deepEqual(part.parliamentaryRepresentation.map(entry => [entry.chamber, entry.seats]), [['House', 3]]);
});

test('only members or dated evidence make an unverified organization active', () => {
  const rows = [{ id: 'part', kind: 'movement', within: ['host'] }], party = { id: 'part', status: 'unverified' };
  assert.equal(link([host, party], rows).get('part').status, 'unverified');
  const activity = { label: 'Active', url: 'https://example.org', checkedAt: '2026-12-23' };
  const shown = link([host, party], [{ ...rows[0], activity }]).get('part');
  assert.equal(shown.status, 'active');
  assert.equal(shown.verifiedAt, '2026-12-23');
  assert.deepEqual(shown.sources, [activity]);
  assert.equal(link([host, { id: 'part', status: 'dissolved' }], [{ ...rows[0], activity }]).get('part').status, 'dissolved');
});

test('a record edited by the user keeps its own status, seats and role', () => {
  const part = link([host, { id: 'part', status: 'unverified' }], [{ id: 'part', kind: 'faction', within: ['host'], seats }], { part: {} }).get('part');
  assert.equal(part.status, 'unverified');
  assert.equal(part.parliamentaryRepresentation, undefined);
});

test('the side recorded in the chamber comes before the role of the party', () => {
  assert.equal(roleFor({ within: ['host'], seats, side: 'opposition' }, () => host), 'opposition');
  assert.equal(roleFor({ within: ['host', 'other'], seats }, () => host), undefined);
  assert.equal(roleFor({ within: ['host'] }, () => host), undefined);
});

test('a joint list without seats holds those of its members, and an ally has no host', () => {
  const list = { id: 'list', status: 'active', coalition: { jointList: true } };
  const map = link([list, host, { id: 'a', status: 'active' }, { id: 'b', status: 'active' }, { id: 'ally', status: 'active' }], [
    { id: 'a', kind: 'party', within: ['list'], seats }, { id: 'b', kind: 'party', within: ['list'], seats: [{ ...seats[0], seats: 1 }] },
    { id: 'ally', kind: 'party', within: ['host'], relation: 'alongside' }]);
  assert.deepEqual(map.get('list').parliamentaryRepresentation.map(entry => entry.seats), [4]);
  assert.deepEqual(map.get('ally').hosts, []);
});

test('upper-house seats are kept apart, for parties and organizations alike', () => {
  const senate = [{ id: 'xx:senate', country: 'XX', name: 'Senate', level: 'upper', groups: [{ party: 'host', seats: 9 }] }, { id: 'xx:old', name: 'Old Senate', level: 'upper', lapsed: true, groups: [{ party: 'host', seats: 20 }] }];
  const map = new Map([['host', host], ['part', { id: 'part', status: 'active' }], ['own', { id: 'own', country: 'XX', parliamentaryRepresentation: [{ chamber: 'Senate', seats: 3 }, { chamber: 'Region Senate', seats: 5 }] }]]);
  linkOrganizations(map, id => map.get(id), [{ id: 'part', kind: 'group', within: ['host'], seats: [{ chamber: 'xx:senate', seats: 4 }] }], senate);
  assert.deepEqual(map.get('host').upperHouse, { chamber: 'Senate', seats: 9 });
  assert.deepEqual(map.get('own').upperHouse, { chamber: 'Senate', seats: 3 });
  assert.deepEqual(map.get('part').upperHouse, { chamber: 'Senate', seats: 4 });
});

test('the party list follows alliances, and all that the view lists can be picked', () => {
  const map = new Map([{ id: 'list', status: 'uncertain', coalition: { members: ['a', 'gone'] } }, { id: 'a', status: 'active' }, { id: 'gone', status: 'dissolved' }, { id: 'wing', status: 'unverified' }, { id: 'ally', status: 'active' }, { id: 'mine', status: 'uncertain' }]
    .map(party => [party.id, { country: 'XX', ...party }]));
  const rows = [{ id: 'wing', kind: 'faction', within: ['a'] }, { id: 'ally', kind: 'party', within: ['a'], relation: 'alongside' }, { id: 'mine', kind: 'faction', within: ['a'] }];
  const lookup = id => map.get(id);
  linkOrganizations(map, lookup, rows, chambers, { mine: {} });
  linkAlliances(map, lookup, rows, { mine: {} });
  assert.deepEqual(lookup('a').alliances, ['list']);
  assert.ok(!lookup('a').hosts?.length && !lookup('wing').alliances && !lookup('ally').alliances);
  assert.deepEqual(['list', 'wing', 'mine', 'gone'].map(id => partyIsAvailable(lookup(id), { id: 'XX', country: 'XX' })), [true, true, false, false]);
  assert.equal(lookup('wing').status, 'unverified');
  assert.ok(!lookup('wing').mapSelectable, 'auto-fill leaves it out');
  assert.deepEqual(createAffiliations({ organizations: rows, parties: [...map.values()], lookup }).parts('list'), ['a']);
  assert.deepEqual(nestParties([lookup('wing'), lookup('a'), lookup('list')], lookup).map(row => [row.party.id, row.depth]), [['list', 0], ['a', 1], ['wing', 2]]);
});
