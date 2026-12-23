import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ASSEMBLIES, assemblySeats, isAssembly, roleIn } from '../web/assemblies.js';
import { partySeats, pickMainGovernment, pickRankedForTerritory } from '../web/autofill.js';
import { compareMaps } from '../web/compare.js';
import { interiorLogoPlacement, shareLogoSpace } from '../web/logo-placement.js';
import { visibleTerritories } from '../web/map.js';
import { partyIsAvailable, searchParty } from '../web/parties.js';
import { regionalFocus } from '../web/regional.js';
import { newMap, normalizeMap, isSeparateTerritory, effectiveParty, inheritedParty, mergeCatalog, visibleAssignments } from '../web/state.js';

const data = file => JSON.parse(readFileSync(new URL(`../data/${file}.json`, import.meta.url), 'utf8'));
const geography = data('geography');
const country = id => geography.countries.find(item => item.id === id);
const catalog = mergeCatalog(data('parties'), ['territory-parties', 'north-america-parties', 'world-parties', 'curated-left'].flatMap(data), {}, {}, {});
const parties = [...catalog.parties.values()];
const at = (id, unit) => partyIsAvailable(catalog.lookup(id), unit);

// Seats held by independents, or filled by another assembly, so in no party profile.
const NO_PARTY = {
  'FI-SWE': 7, 'BE-VGC': 2, 'IN-DHAC': 3, 'IN-RHAC': 2, 'IN-DEORI': 1, 'IN-TKAC': 1,
  'IN-KHADC': 2, 'IN-JHADC': 2, 'IN-GHADC': 3, 'IN-LADC': 1, 'IN-MADC': 3,
};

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
    assert.ok(seats.length, id);
    assert.equal(new Set(seats.map(row => row.totalSeats)).size, 1, id);
    assert.equal(seats.reduce((sum, row) => sum + row.seats, 0) + (NO_PARTY[id] ?? 0), seats[0].totalSeats, id);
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

test('parliaments that share land list each other and appear once picked', () => {
  for (const { id: code, assemblies = [] } of geography.countries) for (const layer of assemblies) {
    for (const id of layer.overlaps ?? []) {
      const other = assemblies.find(item => item.id === id);
      assert.ok(other?.overlaps?.includes(layer.id), `${code} ${layer.id} ${id}`);
    }
  }
  assert.ok(!country('SE').assemblies[0].overlaps && !country('NO').assemblies[0].overlaps);
  const map = newMap();
  map.settings.assemblies = true;
  const ids = code => visibleTerritories(geography, map).filter(unit => unit.country.id === code).map(unit => unit.id);
  const shared = country('RS').assemblies.filter(layer => layer.overlaps).map(layer => layer.id);
  assert.ok(shared.length > 1 && !ids('RS').some(id => shared.includes(id)));
  map.selections = { 'RS-HUN': 'rs-magyar-osszefogas', 'RS-CRO': 'rs-hrvatska-nacionalna-vizija' };
  assert.deepEqual(ids('RS').filter(id => shared.includes(id)).sort(), ['RS-CRO', 'RS-HUN']);
});

test('national and regional parties keep their own scope beside the layer', () => {
  const unit = (code, id) => ({ ...country(code).assemblies.find(item => item.id === id), country: code });
  const rs = { ...country('RS'), country: 'RS' }, vojvodina = { ...rs.regions.find(item => item.id === 'RS-VO'), country: 'RS' };
  assert.ok(at('rs-savez-backih-bunjevaca', unit('RS', 'RS-BUN')) && at('rs-savez-backih-bunjevaca', vojvodina));
  assert.ok(!at('rs-savez-backih-bunjevaca', unit('RS', 'RS-HUN')));
  assert.ok(at('rs-magyar-osszefogas', unit('RS', 'RS-HUN')) && !at('rs-magyar-osszefogas', rs) && !at('rs-magyar-osszefogas', vojvodina));
  assert.ok(at('in-bjp', unit('IN', 'IN-BTC')) && at('in-bpf', unit('IN', 'IN-BTC')) && !at('in-vpp', unit('IN', 'IN-BTC')));
});

test('logos on shared land keep apart and stay inside their shapes', () => {
  const square = (x, y, size) => [[[x, y], [x + size, y], [x + size, y + size], [x, y + size]]];
  const units = [
    { id: 'country', rings: square(0, 0, 100), label: [50, 50], size: 141 },
    { id: 'a', rings: square(20, 20, 60), label: [50, 50], size: 85, layer: true },
    { id: 'b', rings: square(20, 20, 60), label: [50, 50], size: 85, layer: true },
  ];
  const places = shareLogoSpace(units), a = places.get('a'), b = places.get('b');
  assert.ok(Math.hypot(a.x - b.x, a.y - b.y) > 10);
  for (const place of [a, b]) assert.ok(place.x > 20 && place.x < 80 && place.y > 20 && place.y < 80);
  const spot = (unit, place) => interiorLogoPlacement(unit.rings, [place.x, place.y], place.holes);
  const first = spot(units[1], a), second = spot(units[2], b);
  assert.ok(Math.hypot(first.x - second.x, first.y - second.y) >= (first.radius + second.radius) * 0.99);
});

test('layer seats and results never stand in for national strength', () => {
  const bjp = catalog.lookup('in-bjp');
  assert.equal(partySeats(bjp), 240);
  assert.equal(partySeats(catalog.lookup('rs-lpd')), 0);
  assert.equal(assemblySeats(bjp, 'IN-TTADC'), 4);
  assert.ok(parties.flatMap(party => party.results ?? []).filter(row => row.assembly).every(row => isAssembly(row.assembly)));
  const unit = id => ({ ...country('RS').assemblies.find(item => item.id === id), country: 'RS' });
  const list = parties.filter(party => partyIsAvailable(party, unit('RS-ALB')));
  assert.equal(pickRankedForTerritory(list, unit('RS-ALB'), 0).id, 'rs-pdd');
  assert.equal(pickRankedForTerritory(list, unit('RS-ALB'), 1).id, 'rs-lpd');
});

test('a Sámi Parliament is led by its own council, not the national government', () => {
  const layer = code => ({ ...country(code).assemblies.find(item => item.id === `${code}-SAMI`), country: code });
  const leader = unit => pickMainGovernment(parties.filter(party => partyIsAvailable(party, unit)), unit)?.id;
  assert.equal(leader(layer('NO')), 'no-nsr');
  assert.equal(leader(layer('SE')), 'se-samelandspartiet');
  const labour = catalog.lookup('no-ap');
  assert.equal(roleIn(labour, layer('NO')), undefined);
  assert.equal(regionalFocus(catalog.lookup('no-nsr')), '');
  assert.equal(roleIn(labour, { ...country('NO'), country: 'NO' }), 'main-government');
});

test('Sámi election records add up to their published chamber sizes', () => {
  const seats = (layer, year) => parties.flatMap(party => party.results ?? [])
    .filter(row => row.assembly === layer && row.date.startsWith(year)).reduce((sum, row) => sum + (row.seats ?? 0), 0);
  assert.equal(seats('NO-SAMI', '2025'), 39);
  assert.equal(seats('SE-SAMI', '2025'), 31);
  assert.equal(seats('SE-SAMI', '2021'), 31);
});

test('parties in overlapping parliaments name a leader and credit whoever filed the list', () => {
  const names = new Set(ASSEMBLIES.map(item => item.name));
  const seated = parties.filter(p => p.parliamentaryRepresentation?.some(seat => names.has(seat.chamber)));
  const unknown = seated.filter(p => !p.leader && !p.listLeader).map(p => p.id).sort();
  assert.deepEqual(unknown, []);
  const list = catalog.lookup('rs-ceska-lista');
  assert.equal(list.submittedBy, 'Češka beseda Kruščica');
  assert.ok(searchParty(list, 'Bogosavljevic'));
  // An association's founding date is not the founding date of its ballot list.
  assert.equal(list.founded, undefined);
});
