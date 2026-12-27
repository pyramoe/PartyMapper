import { regionSplits } from '../web/region-splits.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { catalog } from '../scripts/catalog-coverage.mjs';
import { regionalFocus, regionalSignatures } from '../web/regional.js';
import { partyCanBeSelected, partyIsAvailable } from '../web/parties.js';
import { regionBoundaries } from '../web/region-boundaries.js';
import { normalizeMap } from '../web/state.js';
import { readData } from '../scripts/shared.mjs';

const geo = readData('geography');
const signatures = regionalSignatures(catalog.parties, partyCanBeSelected);

test('reviewed scopes match actual picker eligibility, including legacy parent fallback', () => {
  for (const [id, codes] of [
    ['epm-fr-ehbai','FR-64'], ['epm-fr-unser','FR-6AE'], ['fr-udb','FR-44 FR-BRE'],
    ['epm-gb-yorks','GB-YKS'], ['gb-mk','GB-CON'], ['gb-north-east-party','GB-NE'],
    ['gb-grn','GB-CON GB-DEV GB-DS GB-E GB-EM GB-GSW GB-LND GB-NE GB-NLN GB-NW GB-SE GB-WLS GB-WM GB-YKS'],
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
  for (const id of ['GB-DEV', 'GB-DS', 'GB-E', 'GB-EM', 'GB-GSW', 'GB-LND', 'GB-NLN', 'GB-NW', 'GB-SE', 'GB-WM']) {
    assert.ok(!signatures.get(id).includes('gb-mk'), id);
  }
});

const shared = (edges, a, b) => edges.some(e => e.owners.has(a) && e.owners.has(b));

test('political lines use shared edges, retain different picks and protect disputed boundaries', () => {
  const country = geo.countries.find(c => c.id === 'FR');

  const result = (lines, units = country.regions) => regionBoundaries(country, units, { signatures, lines });
  assert.ok(shared(result('political').joins, 'FR-88', 'FR-BFC'));
  assert.ok(shared(result('political').boundaries, 'FR-88', 'FR-6AE'));
  assert.ok(shared(result('picks').joins, 'FR-88', 'FR-6AE'));
  const picked = country.regions.map(r => ({ ...r, partyId: 'one' }));
  assert.ok(shared(result('all', picked).boundaries, 'FR-88', 'FR-6AE'));
  picked.find(r => r.id === 'FR-6AE').partyId = 'two';
  assert.ok(shared(result('picks', picked).boundaries, 'FR-88', 'FR-6AE'));
  picked.find(r => r.id === 'FR-BFC').disputed = true;
  assert.ok(shared(result('picks', picked).boundaries, 'FR-88', 'FR-BFC'));
});

test('successive Dutch province splits preserve picks, styles and scope', () => {
  const map = normalizeMap({ regionSchema: 5, nationalScopes: { NL: ['NL-0'] }, selections: { 'NL-0': 'nl-d66', 'NL-ZE': 'nl-pvz' }, styles: { 'NL-0': { color: '#112233' } } });
  assert.deepEqual([...map.nationalScopes.NL].sort(), ['NL-DR', 'NL-FL', 'NL-GE', 'NL-GR', 'NL-LI', 'NL-NB', 'NL-NH', 'NL-OV', 'NL-UT', 'NL-ZE', 'NL-ZH']);
  assert.equal(map.selections['NL-0'], undefined);
  assert.equal(map.styles['NL-0'], undefined);
  assert.equal(map.selections['NL-UT'], 'nl-d66');
  assert.equal(map.styles['NL-UT'].color, '#112233');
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
  assert.equal(map.selections['GB-DEV'], 'green');
  assert.equal(map.selections['GB-ENG'], undefined);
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
  for (const [id,count] of Object.entries({
    US:51, AU:8, DE:16, ES:19, FR:48, IT:21, CZ:14, AT:9, CH:26, DK:7, FI:19, GB:16, HR:21,
    LV:5, NL:12, NO:17, PL:16, RO:42, SE:21, CY:6, GE:13, MD:36, PT:20, MT:2,
  })) {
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

test('only previously divided countries have regions and every region has its own geometry', () => {
  const counts = {
    AT:9, BE:4, BA:3, HR:21, CY:6, CZ:14, DK:7, FI:19, FR:48, GE:13, DE:16, IT:21, LV:5, MT:2,
    MD:36, NL:12, NO:17, PL:16, PT:20, RO:42, RS:4, ES:19, SE:21, CH:26, GB:16, CA:13, US:51,
    MX:32, NI:17, AG:8, KN:14, TT:15, BQ:3, AU:8, JP:47, AR:24, BO:9, PG:22, ID:38, MU:11,
    ST:2, MY:16, PH:18, ZA:9, YE:22, PS:2, IQ:19, SY:14, IR:31, TJ:5, DZ:58, SD:18, CN:31,
    PK:7, BD:8, IN:36, SO:13, ET:14,
  };
  for (const { id, regions } of geo.countries) {
    assert.equal(regions.length, counts[id] ?? 0, id);
    assert.equal(new Set(regions.map(r => r.id)).size, regions.length, id);
    for (const r of regions) {
      assert.doesNotMatch(r.id, /-0$/);
      assert.doesNotMatch(r.name, /rest of |other departments|outside /i);
      assert.ok(r.paths.length && r.paths.every(p => p.length >= 6 && p.every(Number.isFinite)), r.id);
      assert.ok(!r.selectionId || r.selectionId === r.id, r.id);
    }
  }
});

test('schema 7 expands each saved ballot once and keeps explicit exceptions', () => {
  const valid = new Set(geo.countries.flatMap(c => c.regions.map(r => r.id)));
  for (const [parent, children] of Object.entries(regionSplits)) {
    const id = parent.slice(0, 2);
    const map = normalizeMap({ regionSchema: 6, selections: { [parent]: 'old' },
      nationalScopes: { [id]: [parent] }, styles: { [parent]: { color: '#123456' } } });
    assert.deepEqual(map.nationalScopes[id], children);
    assert.deepEqual(Object.keys(map.selections).sort(), [...children].sort());
    for (const key of children) {
      assert.ok(valid.has(key), key);
      assert.equal(map.styles[key].color, '#123456');
      assert.equal(map.selections[key], 'old');
    }
    delete map.selections[children[0]];
    assert.equal(normalizeMap(map).selections[children[0]], undefined);
  }
});
