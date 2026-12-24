import test from 'node:test';
import assert from 'node:assert/strict';
import { appCatalog, listedOrganizations } from './app-catalog.mjs';
import { nestParties, partyIsAvailable, partyTier } from '../web/parties.js';

const { links, lookup, geography } = appCatalog(), listed = listedOrganizations(links);

test('everything on the Organizations tab can be picked in its country', () => {
  assert.ok(listed.length > 1500);
  const places = Object.fromEntries(geography.countries.map(country => [country.id, [{ ...country, country: country.id }, ...(country.regions ?? []).map(region => ({ ...region, country: country.id }))]]));
  assert.deepEqual(listed.filter(id => !lookup(id) || !places[lookup(id).country]?.some(place => partyIsAvailable(lookup(id), place))), []);
});

test('the party list puts each of them under one of the hosts that the tab shows', () => {
  const rows = nestParties([...new Set(listed.map(lookup))], lookup), wrong = [], path = [];
  for (const { party, depth } of rows) {
    path[depth] = party.id;
    // A defunct part of an active party stands among the defunct parties.
    const hosts = links.hosts(party.id).filter(host => !links.isAlly(party.id, host) && partyTier(lookup(host)) === partyTier(party)
      // A group that holds territory leaves an alliance that does not, to follow the government.
      && (!party.territorialControl || lookup(host).territorialControl));
    if (depth ? !hosts.includes(path[depth - 1]) : hosts.length) wrong.push(`${party.id} under ${depth ? path[depth - 1] : 'nothing'}, not ${hosts}`);
  }
  assert.equal(rows.length, listed.length);
  assert.deepEqual(wrong, []);
});
