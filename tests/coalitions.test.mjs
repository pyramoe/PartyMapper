import test from 'node:test';
import assert from 'node:assert/strict';
import { partyCanBeSelected, partyIsAvailable, searchParty } from '../web/parties.js';
import { readFileSync } from 'node:fs';
import { transnationalRecords } from '../web/transnational.js';
import { mergeCatalog } from '../web/state.js';
import { alliances } from '../web/alliances.js';
import { coalitionCatalog, coalitionLabel } from '../web/coalitions.js';
import { readData } from '../scripts/shared.mjs';
const seed = readData('parties');
const curated = ['territory-parties','north-america-parties','world-parties','curated-left','listed-parties','affiliate-parties'].flatMap(name => {
  const rows = readData(name);
  return rows.parties ?? rows;
});
const changes = coalitionCatalog(seed, curated);
const catalog = mergeCatalog(seed, [...curated, ...transnationalRecords(readData('transnational-parties'), [...seed, ...curated]), ...changes], {}, {}, readData('logo-index'), readData('ruling-list'));
const coalitions = [...catalog.parties.values()].filter(party => party.coalition);

test('joint ballots link both ways and general alliances stay distinct', () => {
  for (const list of coalitions.filter(row => row.coalition.jointList)) {
    assert.equal(coalitionLabel(list), 'Joint election list');
    assert.ok(searchParty(list, 'joint election lists'));
    assert.ok(list.coalition.members.length >= 2, list.id);
    for (const id of list.coalition.members) {
      const member = catalog.lookup(id);
      assert.equal(member.jointLists.filter(link => link.id === list.id).length, 1, id);
      assert.ok(searchParty(member, list.nativeName), id);
    }
  }
  for (const id of ['in-nda', 'de-union', 'au-coalition']) {
    assert.equal(coalitionLabel(catalog.lookup(id)), 'Coalition');
  }
  assert.equal(catalog.lookup('bg-bsp-ol').coalition.members.length, 10);
  assert.equal(catalog.lookup('candidate-3bcd45335cc3cbbac5fe93cb').id, 'bg-dnn');
  assert.ok(searchParty(catalog.lookup('br-avante'), 'Renovação Solidária'));
  assert.ok(searchParty(catalog.lookup('se-solidaritet'), 'Enad Röst'));
  assert.ok(!partyIsAvailable(catalog.lookup('es-ara-mes'), { country: 'ES', id: 'ES-CT' }));
});

test('Israel uses the 2026 ballot including lists below the threshold', () => {
  const ballots = coalitions.filter(row => row.country === 'IL' && row.coalition.jointList);
  assert.equal(ballots.length, 6);
  for (const list of ballots) {
    assert.equal(list.coalition.year, 2026);
    assert.ok(partyCanBeSelected(list));
  }
  assert.deepEqual(catalog.lookup('il-jointlist').coalition.members, ['il-hadash', 'il-taal', 'il-balad']);
  assert.equal(catalog.lookup('il-raam').jointLists, undefined);
  assert.equal(catalog.lookup('ppdb-ilTogether').id, 'il-together');
  assert.equal(catalog.lookup('ppdb-ilMiluKal').id, 'il-reservists-nep');
  assert.deepEqual(catalog.lookup('il-hadash').coalition.members, ['il-maki']);
  assert.equal(catalog.lookup('il-hadash').results[0].voteShare, null);
});

test('coalition links resolve to independently selectable organizations', () => {
  const named = new Set([...curated.filter(row => row.coalition), ...changes.filter(row => row.coalition), ...alliances.map(([id]) => ({ id }))].map(row => catalog.lookup(row.id)?.id).filter(Boolean));
  assert.deepEqual(coalitions.map(party => party.id).sort(), [...named].sort());
  for (const party of coalitions) {
    const { members, url } = party.coalition;
    assert.ok(searchParty(party, 'coalition'));
    assert.ok(party.sources.some(source => source.url === url), party.id);
    assert.ok(members.length && new Set(members).size === members.length, party.id);
    for (const id of members) {
      const member = catalog.lookup(id);
      assert.ok(member && partyCanBeSelected(member), party.id + ' / ' + id);
      assert.notEqual(member.id, party.id);
      assert.equal(member.country, party.country);
    }
  }
});

test('labels reflect membership, preserve candidate IDs and keep defunct lists off the map', () => {
  assert.ok(searchParty(catalog.lookup('es-pnv'), 'Basque Nationalist Party'));
  assert.equal(catalog.lookup('ppdb-auCoalition').id, 'au-coalition');
  assert.equal(catalog.lookup('candidate-347e9f1ef3e2c1a904f98f78').id, 'es-alternatiba');
  assert.equal(partyCanBeSelected(catalog.lookup('cz-spolu')), false);
  for (const id of ['fi-kok', 'hu-dk', 'epm-fr-ren']) assert.ok(!catalog.lookup(id).coalition);
  for (const id of ['fr-epr', 'de-union', 'my-grs', 'in-nda', 'br-fe', 'ar-fit-u']) {
    const party = catalog.lookup(id);
    assert.ok(party.logo && party.license);
    assert.ok(readFileSync(new URL('..' + party.logo, import.meta.url)).length);
    for (const member of party.coalition.members) assert.notEqual(party.logo, catalog.lookup(member).logo);
  }
});

test('regional coalitions and members respect their own boundaries', () => {
  for (const [id, yes, no] of [
    ['my-grs', 'MY-12', 'MY-13'], ['my-phrs', 'MY-12', 'MY-13'], ['my-gps', 'MY-13', 'MY-12'],
    ['es-geroa-socialverdes', 'ES-NC', 'ES-VC'], ['in-ldf', 'IN-KL', 'IN-MH'],
    ['in-kcj', 'IN-KL', 'IN-MH'], ['in-rjd', 'IN-KL', 'IN-MH'], ['in-rjd', 'IN-BR', 'IN-MH'],
  ]) {
    const party = catalog.lookup(id);
    const available = code => partyIsAvailable(party, { id: code, country: code.slice(0, 2) });
    assert.ok(available(yes) && !available(no), id);
  }
});

test('directory-only coalitions remain searchable without changing eligibility', () => {
  const pending = { status: 'pending', ppdb: { types: ['Electoral bloc'] } };
  assert.ok(searchParty(pending, 'coalition'));
  assert.ok(!partyCanBeSelected(pending));
  assert.equal(coalitionLabel({ ppdb: { types: ['Party', 'Coalition'] } }), null);
});
