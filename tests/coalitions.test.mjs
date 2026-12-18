import test from 'node:test';
import assert from 'node:assert/strict';
import { partyCanBeSelected, partyIsAvailable, searchParty } from '../web/parties.js';
import { readFileSync } from 'node:fs';
import { transnationalRecords } from '../web/transnational.js';
import { mergeCatalog } from '../web/state.js';
import { coalitionCatalog, coalitionLabel } from '../web/coalitions.js';
const data = name => JSON.parse(readFileSync(new URL('../data/' + name + '.json', import.meta.url)));
const seed = data('parties');
const curated = ['territory-parties','north-america-parties','world-parties','curated-left'].flatMap(name => {
  const rows = data(name);
  return rows.parties ?? rows;
});
const changes = coalitionCatalog(seed, curated);
const catalog = mergeCatalog(seed, [...curated, ...transnationalRecords(data('transnational-parties'), [...seed, ...curated]), ...changes], {}, {}, data('logo-index'));
const coalitions = [...catalog.parties.values()].filter(party => party.coalition);

test('coalition links resolve to independently selectable organizations', () => {
  assert.equal(coalitions.length, changes.filter(row => row.coalition).length);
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
