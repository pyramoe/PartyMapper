import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { visibleTerritories } from '../web/map.js';
import { partyIsAvailable } from '../web/parties.js';
import { crossBorderBoundaries } from '../web/region-boundaries.js';
import { assignRegionalParty, mergeCatalog, normalizeMap } from '../web/state.js';
import { transnationalPartyKey, transnationalRecords } from '../web/transnational.js';

const load = async name => JSON.parse(await readFile(new URL(`../data/${name}.json`, import.meta.url)));
const [groups, geography, logos, imported, ...curated] = await Promise.all([
  'transnational-parties', 'geography', 'logo-index', 'parties', 'territory-parties',
  'north-america-parties', 'world-parties', 'curated-left',
].map(load));
const records = transnationalRecords(groups, [...imported, ...curated.flat()]);
const catalog = (overrides = {}) => mergeCatalog(imported, [...curated.flat(), ...records], overrides, {}, logos);
const { parties, lookup } = catalog();
const countries = new Map(geography.countries.map(country => [country.id, { ...country, country: country.id }]));

test('bundled transnational entries resolve to the intended selectable ballot and shared branding', () => {
  for (const group of groups) {
    const key = `transnational:${group.id}`;
    assert.ok(group.members.length && group.wikipedia && group.sources.length, key);
    if (group.logoId) assert.ok(logos[group.logoId]?.logo, group.logoId);
    for (const member of group.members) {
      const id = typeof member === 'string' ? member : member.id;
      const party = lookup(id);
      assert.ok(!['defunct', 'inactive'].includes(party.status), id);
      assert.equal(transnationalPartyKey(party), key, id);
      assert.equal(party.color, group.color, id);
      if (group.logoId) assert.equal(party.logo, logos[group.logoId].logo, id);
      const country = countries.get(party.country);
      if (country) {
        const scope = party.regions.length
          ? country.regions.find(region => party.regions.includes(region.id))
          : country;
        assert.ok(scope, id);
        assert.ok(partyIsAvailable(party, { ...scope, country: country.id }), id);
      }
    }
  }
  assert.notEqual(transnationalPartyKey(lookup('jo-jasbp')), transnationalPartyKey(lookup('jo-abpp')));
  assert.notEqual(transnationalPartyKey(lookup('at-fpo')), transnationalPartyKey(lookup('epm-it-freiheitl')));
  assert.equal(lookup('sy-baath').status, 'defunct');
  assert.ok(!partyIsAvailable(lookup('sy-baath'), countries.get('SY')));
  assert.ok(!partyIsAvailable(lookup('hn-prtc'), countries.get('HN')));
  for (const id of ['az-adalat-1917', 'md-aur', 'pmr-ldpr', 'mc-pcf-1944', 'cv-paigc']) assert.equal(lookup(id), undefined, id);
  assert.ok(!partyIsAvailable(lookup('fr-pnv'), { id: 'FR-NAQ', country: 'FR' }));
  assert.ok(!partyIsAvailable(lookup('epm-gb-aontu'), { id: 'GB-ENG', country: 'GB' }));
});

test('adjacent real catalog branches share a map area and branding overrides', () => {
  const config = normalizeMap({ selections: { US: 'us-acp', CA: 'ca-american-communist-party' } });
  assignRegionalParty(config, 'ES', ['ES-PV'], 'es-pnv', true);
  assignRegionalParty(config, 'FR', ['FR-64'], 'fr-pnv', true);
  const { joins, markerGroups } = crossBorderBoundaries(visibleTerritories(geography, config), {
    partyKey: id => transnationalPartyKey(lookup(id)),
    fillOf: unit => lookup(unit.partyId)?.color,
  });
  for (const [ids, color] of [[['CA', 'US'], '#9E1B32'], [['ES-PV', 'FR-64'], '#4AAE4A']]) {
    assert.ok(joins.some(join => join.fill === color));
    assert.ok([...markerGroups.values()].some(group => group.members.map(member => member.id).sort().join() === ids.join()));
  }
  const override = { color: '#123456', logo: null };
  const edited = catalog({ 'transnational:pnv': override }).lookup;
  for (const id of ['es-pnv', 'fr-pnv']) {
    assert.equal(edited(id).color, override.color);
    assert.equal(edited(id).logo, null);
    assert.equal(edited(id).country, parties.get(id).country);
  }
});

test('maps saved before the French departments split carry their regional choices and styles forward once', () => {
  const old = normalizeMap({
    selections: { 'FR-NAQ': 'fr-poc', 'FR-OCC': 'fr-uc' },
    nationalScopes: { FR: ['FR-NAQ', 'FR-OCC'] },
    styles: { 'FR-NAQ': { color: '#123456' } },
  });
  assert.deepEqual(old.nationalScopes.FR, ['FR-NAQ', 'FR-OCC', 'FR-64', 'FR-66']);
  assert.equal(old.selections['FR-64'], 'fr-poc');
  assert.equal(old.selections['FR-66'], 'fr-uc');
  assert.equal(old.styles['FR-64'].color, '#123456');
  delete old.selections['FR-64'];
  assert.equal(normalizeMap(old).selections['FR-64'], undefined);
});
