import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { rows, catalog, report } from '../scripts/catalog-coverage.mjs';
import { partyCanBeSelected, partyIsAvailable } from '../web/parties.js';

test('all bundled IDs resolve and regional codes exist under the correct parent', () => {
  const geo = JSON.parse(readFileSync('data/geography.json', 'utf8'));
  const countryRegions = new Map(geo.countries.map(c => [c.id, new Set(c.regions?.map(r => r.id))]));
  for (const row of rows) {
    assert.ok(row.nativeName?.trim(), row.id);
    assert.ok(catalog.lookup(row.id), row.id);
    assert.equal(row.ideology, undefined, row.id);
    for (const code of row.regions ?? []) assert.ok(countryRegions.get(row.country)?.has(code), row.id + ' ' + code);
    if (row.supplementOf) assert.equal(catalog.lookup(row.id), catalog.lookup(row.supplementOf), row.id);
  }
  assert.deepEqual(report, JSON.parse(readFileSync('data/catalog-coverage.json', 'utf8')), 'Refresh with node scripts/catalog-coverage.mjs');
});

test('supplements preserve scope, verification and distinct local identities', () => {
  const party = catalog.lookup;
  assert.equal(party('gb-gi-gsd'), party('gi-gsd'));
  assert.equal(party('ca-pcq'), party('ca-qc-pcq'));
  assert.deepEqual(party('ca-pcq').regions, ['CA-QC']);
  assert.ok(party('ca-pcq').sourceNotes.length);
  assert.equal(party('rs-ks').nativeName, 'Komunisti Srbije');
  assert.equal(party('cu-plc').abbreviation, 'PLC-JM');
  assert.equal(party('cu-partido-liberal-de-cuba').status, 'exiled');
  assert.equal(party('sd-ssu').status, 'dissolved');
  assert.notEqual(party('sd-ssu'), party('sd-ssdu'));
  assert.notEqual(party('td-uec'), party('td-prct'));
  assert.equal(partyIsAvailable(party('ca-nt-consensus'), {country:'CA', id:'CA-NU'}), false);
  assert.equal(party('lv-kds').status, 'unverified');
  assert.ok(party('lv-kds').ideologies.includes('Christian democracy'));
  for (const id of report.unverified) assert.equal(partyCanBeSelected(party(id)), false, id);
});
