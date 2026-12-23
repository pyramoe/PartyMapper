import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { catalog } from '../scripts/catalog-coverage.mjs';
import { regionalFocus, regionalSignatures } from '../web/regional.js';
import { partyCanBeSelected, partyIsAvailable } from '../web/parties.js';
import { regionBoundaries } from '../web/region-boundaries.js';
import { normalizeMap } from '../web/state.js';

const geo = JSON.parse(readFileSync('data/geography.json'));
const signatures = regionalSignatures(catalog.parties, partyCanBeSelected);

test('reviewed scopes match actual picker eligibility, including legacy parent fallback', () => {
  for (const [id, codes] of [
    ['epm-fr-ehbai','FR-64'], ['epm-fr-unser','FR-6AE'], ['fr-udb','FR-44 FR-BRE'],
    ['epm-gb-yorks','GB-YKS'], ['gb-mk','GB-CON'], ['gb-north-east-party','GB-NE'],
    ['gb-grn','GB-CON GB-ENG GB-NE GB-WLS GB-YKS'],
    ['it-svp','IT-BZ IT-TN'], ['epm-it-stf','IT-BZ'], ['epm-it-patt','IT-TN'],
  ]) {
    const party = catalog.lookup(id);
    const country = geo.countries.find(c => c.id === party.country);
    assert.ok(partyIsAvailable(party, { ...country, country: country.id }), id);
    const actual = country.regions.filter(r => partyIsAvailable(party, { ...r, country: country.id }));
    assert.equal(actual.map(r => r.id).sort().join(' '), codes, id);
  }
});

test('regional focus includes lost national contests and non-electoral movements, excludes local results', () => {
  const regions = ['CA-QC'];
  const result = election => regionalFocus({ regions, results: [{ election, seats: 0 }] });
  assert.equal(result('2025 Canadian federal election'), 'National election');
  for (const election of ['Municipal general election', 'European Parliament election', 'Kurdistan Region parliamentary election']) {
    assert.equal(result(election), '');
  }
  assert.equal(regionalFocus({ regions, ideologies: ['Regionalism', 'Local autonomy'] }), '');
  assert.equal(regionalFocus({ regions, ideologies: ['Separatism'] }), 'Self-rule');
  assert.equal(regionalFocus({ regions: [], ideologies: ['Separatism'] }), '');
  assert.ok(signatures.get('CA-QC').includes('ca-bq'));
  assert.ok(signatures.get('GB-CON').includes('gb-mk'));
  assert.ok(!signatures.get('GB-ENG').includes('gb-mk'));
});

const shared = (edges, a, b) => edges.some(e => e.owners.has(a) && e.owners.has(b));

test('political lines use shared edges, retain different picks and protect disputed boundaries', () => {
  const country = geo.countries.find(c => c.id === 'FR');

  const result = (lines, units = country.regions) => regionBoundaries(country, units, { signatures, lines });
  assert.ok(shared(result('political').joins, 'FR-GES', 'FR-BFC'));
  assert.ok(shared(result('political').boundaries, 'FR-GES', 'FR-6AE'));
  assert.ok(shared(result('picks').joins, 'FR-GES', 'FR-6AE'));
  const picked = country.regions.map(r => ({ ...r, partyId: 'one' }));
  assert.ok(shared(result('all', picked).boundaries, 'FR-GES', 'FR-6AE'));
  picked.find(r => r.id === 'FR-6AE').partyId = 'two';
  assert.ok(shared(result('picks', picked).boundaries, 'FR-GES', 'FR-6AE'));
  picked.find(r => r.id === 'FR-BFC').disputed = true;
  assert.ok(shared(result('picks', picked).boundaries, 'FR-GES', 'FR-BFC'));
});

test('schema 6 keeps the pick, style and scope of the Dutch provinces that got their own region', () => {
  const map = normalizeMap({ regionSchema: 5, nationalScopes: { NL: ['NL-0'] }, selections: { 'NL-0': 'nl-d66', 'NL-ZE': 'nl-pvz' }, styles: { 'NL-0': { color: '#112233' } } });
  assert.deepEqual(map.nationalScopes.NL, ['NL-0', 'NL-GR', 'NL-DR', 'NL-ZE', 'NL-NB']);
  assert.equal(map.selections['NL-NB'], 'nl-d66');
  assert.equal(map.selections['NL-ZE'], 'nl-pvz');
  assert.equal(map.styles['NL-GR'].color, '#112233');
  delete map.selections['NL-NB'];
  assert.equal(normalizeMap(map).selections['NL-NB'], undefined);
});

test('schema 3 expands saved scopes once without replacing explicit styles or selections', () => {
  const map = normalizeMap({ regionSchema: 2, nationalScopes: { IT: ['IT-32'], GB: ['GB-ENG'] },
    selections: { 'IT-32':'old', 'IT-BZ':'new', 'GB-ENG':'green', 'FR-PDL':'breton' },
    styles: { 'IT-32':{ color:'#112233' }, 'IT-BZ':{ color:'#abcdef' } } });
  assert.deepEqual(map.nationalScopes.IT, ['IT-BZ','IT-TN']);
  assert.equal(map.selections['IT-32'], undefined);
  assert.equal(map.selections['IT-BZ'], 'new');
  assert.equal(map.selections['IT-TN'], 'old');
  assert.equal(map.styles['IT-BZ'].color, '#abcdef');
  assert.equal(map.styles['IT-TN'].color, '#112233');
  assert.equal(map.selections['GB-CON'], 'green');
  assert.equal(map.selections['FR-44'], 'breton');
  delete map.selections['GB-CON'];
  assert.equal(normalizeMap(map).selections['GB-CON'], undefined);
});

test('rebuilt subdivisions tile each national outline without missing or stray edges', () => {
  function outline(regions) {
    const { boundaries } = regionBoundaries({ regions }, regions);
    assert.ok(boundaries.every(edge => edge.owners.size <= 2));
    return new Set(boundaries.filter(edge => edge.owners.size === 1)
      .map(edge => [edge.from.join(','), edge.to.join(',')].sort().join('|')));
  }
  for (const id of ['FR', 'IT', 'GB', 'DE', 'CZ', 'ES']) {
    const country = geo.countries.find(c => c.id === id);
    assert.deepEqual(outline(country.regions), outline([country]), id);
  }
});

test('complete regions show shared lines and migrate grouped picks once', () => {
  const map = normalizeMap({ regionSchema: 3, settings: { regionalLines: 'political' },
    selections: { 'US-IANE': 'one', 'US-NE': 'two', 'US-0': 'three' },
    styles: { 'US-IANE': { color: '#113355' } }, nationalScopes: { US: ['US-IANE'] } });
  assert.equal(map.settings.regionalLines, 'all');
  assert.equal(map.selections['US-IA'], 'one');
  assert.equal(map.selections['US-NE'], 'two');
  assert.equal(map.selections['US-WY'], 'three');
  assert.equal(map.selections['US-0'], undefined);
  assert.deepEqual(map.nationalScopes.US, ['US-IA','US-NE']);
  assert.equal(map.styles['US-NE'].color, '#113355');
  for (const [id,count] of Object.entries({US:51,AU:8,DE:16,ES:19,FR:17,IT:21,CZ:14,AT:2})) {
    const country = geo.countries.find(c => c.id === id);
    assert.equal(new Set(country.regions.map(r => r.id)).size, count, id);
    assert.ok(country.regions.every(r => r.paths.length), id);
  }
  const us = geo.countries.find(c => c.id === 'US');
  const units = us.regions.map(r => ({ ...r, partyId: 'one' }));
  const { boundaries } = regionBoundaries(us, units, { lines: map.settings.regionalLines });
  assert.ok(shared(boundaries, 'US-IA', 'US-NE'));
  assert.ok(shared(boundaries, 'US-DC', 'US-MD'));
});
