import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { catalog } from '../scripts/catalog-coverage.mjs';
import { applyInternationals, internationalIndex, withInternationalProfile } from '../web/internationals.js';
import { searchParty } from '../web/parties.js';

const registry = JSON.parse(readFileSync('data/internationals.json', 'utf8'));
const curated = JSON.parse(readFileSync('data/curated-left.json', 'utf8'));
const CATEGORIES = new Set(['Marxist–Leninist', 'Maoist', 'Anti-revisionist', 'Trotskyist', 'Left communist', 'Left socialist',
  'Revolutionary Marxist (multi-tendency)', 'Democratic socialist / broad left', 'Anti-imperialist front', 'Pan-Africanist socialist',
  'Anarchist', 'Mass / front organization',
  // Categories for the other bodies that catalog parties belong to.
  'Social democratic', 'Liberal', 'Conservative / Christian democratic', 'Green', 'Regionalist / minority', 'Pirate', 'Libertarian',
  'Far-right / nationalist', 'Regional party forum', 'European Parliament group', 'Transnational party / movement']);
const POSITIONS = new Set(['far-left', 'left', 'left to far-left', 'centre-left', 'centre', 'centre-right', 'right', 'far-right', null]);

test('every workbook international has a category, tendency and ideologies', () => {
  const workbook = registry.filter(entry => entry.workbookId);
  // 15 of the 129 workbook bodies are defunct and have no roster evidence.
  assert.equal(workbook.length, 114);
  assert.equal(new Set(registry.map(entry => entry.id)).size, registry.length);
  assert.equal(new Set(workbook.map(entry => entry.workbookId)).size, workbook.length);
  for (const entry of registry) {
    assert.ok(CATEGORIES.has(entry.category), entry.id);
    assert.ok(entry.tendency && entry.type && entry.name, entry.id);
    assert.ok(entry.ideologies.length && entry.ideologies.every(Boolean), entry.id);
    assert.ok(POSITIONS.has(entry.position), entry.id);
    assert.ok(['active', 'dissolved', 'historical'].includes(entry.status), entry.id);
    if (entry.dissolved) assert.notEqual(entry.status, 'active', entry.id);
    if (entry.qid) assert.match(entry.qid, /^Q[1-9]\d*$/);
    for (const url of [entry.website, entry.wikipedia].filter(Boolean)) assert.match(url, /^https:\/\//);
    assert.ok(entry.sources.length, entry.id);
    // Youth, labour, peace and other mass bodies never pass an ideology to parties.
    if (entry.category === 'Mass / front organization') assert.equal(entry.inheritIdeologies, false, entry.id);
  }
});

test('every roster label resolves to exactly one international', () => {
  const index = internationalIndex(registry);
  const labels = new Set(curated.flatMap(row => (row.rosterLinks ?? []).map(link => link.international)));
  for (const label of labels) assert.ok(index.has(label), label);
  const all = registry.flatMap(entry => entry.rosterLabels);
  assert.equal(new Set(all).size, all.length);
});

test('sections without their own ideology inherit it from the most specific international', () => {
  const index = internationalIndex(registry);
  const own = withInternationalProfile({ id: 'x', ideologies: ['Socialism'], position: 'left', rosterLinks: [{ international: 'FI / Fourth International', role: 'Section' }] }, index);
  assert.deepEqual(own.ideologies, ['Socialism']);
  assert.equal(own.ideologiesInheritedFrom, undefined);
  assert.equal(own.internationalProfiles[0].category, 'Trotskyist');
  const mixed = withInternationalProfile({ id: 'y', rosterLinks: [
    { international: 'PI / Progressive International', role: 'Member' },
    { international: 'FI / Fourth International', role: 'Section' },
    { international: 'L5I / League for the Fifth International (1984–2025)', role: 'Former / historical' },
  ] }, index);
  assert.equal(mixed.ideologiesInheritedFrom.id, 'fi-usfi');
  assert.ok(mixed.ideologies.includes('Trotskyism'));
  assert.equal(mixed.position, 'far-left');
  assert.equal(mixed.positionInheritedFrom.id, 'fi-usfi');
  // Broad fronts can supply an ideology but not a single position.
  const broad = withInternationalProfile({ id: 'z', rosterLinks: [{ international: 'FSP / São Paulo Forum', role: 'Member' }] }, index);
  assert.equal(broad.ideologiesInheritedFrom.id, 'fsp');
  assert.equal(broad.position, undefined);
});

test('the merged catalog leaves no roster profile without an ideology', () => {
  const parties = new Map([...catalog.parties].filter(([id, party]) => party.id === id && party.rosterLinks?.length));
  const before = [...parties.values()].filter(party => !party.ideologies?.length).length;
  assert.ok(before > 0);
  applyInternationals(parties, registry);
  for (const party of parties.values()) {
    assert.ok(party.ideologies?.length, party.id);
    assert.ok(party.internationalProfiles?.length, party.id);
  }
  const inherited = [...parties.values()].filter(party => party.ideologiesInheritedFrom);
  assert.equal(inherited.length, before);
  const sample = inherited[0];
  assert.ok(searchParty(sample, sample.internationalProfiles[0].category));
});

test('members of tendency-specific internationals do not keep only a generic ideology', () => {
  const index = internationalIndex(registry);
  const generic = /^(socialism|communism|marxism|revolutionary socialism|revolutionary communism|internationalism)$/i;
  const member = /^(former|historical constituent|founding|constituent|section|member|supporting|sympathizer|directory listing)/i;
  const missing = [...catalog.parties].filter(([id, party]) => party.id === id && party.ideologies?.length
    && party.ideologies.every(name => generic.test(name))
    && (party.rosterLinks ?? []).some(link => member.test(link.role)
      && ['Trotskyist', 'Maoist', 'Left communist'].includes(index.get(link.international)?.category))).map(([id]) => id);
  assert.deepEqual(missing, []);
  const network = catalog.parties.get('se-org-2974');
  for (const name of ['Communism', 'Trotskyism', 'Marxism']) assert.ok(network.ideologies.includes(name), name);
  assert.equal(network.position, 'far-left');
});
