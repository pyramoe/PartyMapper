import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ASSEMBLIES, isAssembly } from '../web/assemblies.js';
import { compareMaps } from '../web/compare.js';
import { visibleTerritories } from '../web/map.js';
import { partyIsAvailable } from '../web/parties.js';
import { newMap, normalizeMap, isSeparateTerritory, effectiveParty, inheritedParty, mergeCatalog, visibleAssignments } from '../web/state.js';

const data = file => JSON.parse(readFileSync(new URL(`../data/${file}.json`, import.meta.url), 'utf8'));
const geography = data('geography');
const country = id => geography.countries.find(item => item.id === id);
const catalog = mergeCatalog(data('parties'), ['territory-parties', 'north-america-parties', 'world-parties', 'curated-left'].flatMap(data), {}, {}, {});
const parties = [...catalog.parties.values()];
const at = (id, unit) => partyIsAvailable(catalog.lookup(id), unit);

test('every overlapping parliament has a shape, seated parties and no effect on ordinary regions', () => {
  for (const { id, country: code } of ASSEMBLIES) {
    const home = country(code), layer = home.assemblies.find(item => item.id === id);
    assert.ok(layer.paths.length && layer.note && layer.source, id);
    assert.ok(isAssembly(id) && isSeparateTerritory(id) && isSeparateTerritory(layer));
    assert.ok(!home.regions.some(region => region.id === id), id);
    const seats = parties.flatMap(party => (party.parliamentaryRepresentation ?? []).filter(row => row.chamber === layer.name)
      .map(row => {
        assert.ok(at(party.id, { ...layer, country: code }), party.id);
        return row;
      }));
    assert.equal(seats.reduce((sum, row) => sum + row.seats, 0), seats[0].totalSeats, id);
  }
  assert.deepEqual(geography.countries.flatMap(item => (item.assemblies ?? []).map(layer => layer.id)).sort(), ASSEMBLIES.map(item => item.id).sort());
});

test('parties of an overlapping parliament are offered only there', () => {
  const se = { ...country('SE'), country: 'SE' }, sapmi = { ...se.assemblies[0], country: 'SE' };
  const no = { ...country('NO'), country: 'NO' }, sameting = { ...no.assemblies[0], country: 'NO' };
  assert.ok(at('se-samelandspartiet', sapmi) && !at('se-samelandspartiet', se));
  assert.ok(!at('se-s', sapmi) && at('se-s', se));
  for (const unit of [no, ...no.regions.map(region => ({ ...region, country: 'NO' }))]) assert.ok(!at('no-nsr', unit), unit.id);
  assert.ok(at('no-nsr', sameting) && !at('no-nsr', sapmi));
  // Nationwide parties that contest it stay nationwide too.
  assert.ok(at('no-ap', sameting) && at('no-ap', no));
  assert.ok(!at('no-sv', sameting));
  assert.ok(!parties.some(party => party.worldwide && partyIsAvailable(party, sapmi)));
});

test('the layer is off by default and keeps its pick apart from the national one', () => {
  const map = newMap();
  map.selections = { SE: 'se-s', 'SE-SAMI': 'se-samelandspartiet' };
  const ids = () => visibleTerritories(geography, map).filter(unit => unit.country.id === 'SE').map(unit => [unit.id, unit.partyId]);
  assert.deepEqual(ids(), [['SE', 'se-s']]);
  assert.ok(!visibleAssignments(map, geography).has('se-samelandspartiet'));
  map.settings.assemblies = true;
  assert.deepEqual(ids(), [['SE', 'se-s'], ['SE-SAMI', 'se-samelandspartiet']]);
  assert.ok(visibleAssignments(map, geography).has('se-samelandspartiet'));
  map.mode = 'regional';
  assert.deepEqual(ids(), [['SE', 'se-s'], ['SE-SAMI', 'se-samelandspartiet']]);
  delete map.selections['SE-SAMI'];
  assert.equal(effectiveParty(map, 'SE-SAMI', 'SE'), undefined);
  assert.equal(inheritedParty(map, 'SE-SAMI', 'SE'), undefined);
});

test('comparison counts the layer only where a map shows it', () => {
  const a = newMap(), b = newMap();
  a.selections = { 'SE-SAMI': 'one' };
  assert.equal(compareMaps(a, b, [country('SE')]).rows.length, 0);
  a.settings.assemblies = true;
  assert.deepEqual(compareMaps(a, b, [country('SE')]).rows.map(row => [row.id, row.status]), [['SE-SAMI', 'extra']]);
});

test('saved Sámi picks move to the layer without disturbing other picks', () => {
  const sweden = normalizeMap({ regionSchema: 4, selections: { SE: 'se-samelandspartiet', DK: 'dk-a' } });
  assert.deepEqual(sweden.selections, { DK: 'dk-a', 'SE-SAMI': 'se-samelandspartiet' });
  assert.equal(sweden.settings.assemblies, true);
  const norway = normalizeMap({ regionSchema: 4, selections: { NO: 'no-ap', 'NO-56': 'no-nsr' }, nationalScopes: { NO: ['NO-56'] } });
  assert.deepEqual(norway.selections, { NO: 'no-ap', 'NO-SAMI': 'no-nsr' });
  assert.deepEqual(norway.nationalScopes, {});
  const other = normalizeMap({ regionSchema: 4, selections: { SE: 'se-s', 'NO-56': 'no-pasientfokus' }, nationalScopes: { NO: ['NO-56'] } });
  assert.deepEqual(other.selections, { SE: 'se-s', 'NO-56': 'no-pasientfokus' });
  assert.equal(other.settings.assemblies, false);
  // Hiding the layer later must survive a reload.
  sweden.settings.assemblies = false;
  assert.equal(normalizeMap(JSON.parse(JSON.stringify(sweden))).settings.assemblies, false);
});
