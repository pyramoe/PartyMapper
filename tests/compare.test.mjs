import test from 'node:test';
import assert from 'node:assert/strict';
import { newMap, assignNationalParty, assignRegionalParty } from '../web/state.js';
import { compareMaps } from '../web/compare.js';

const countries = [
  { id: 'FR', name: 'France', regions: [] },
  { id: 'IE', name: 'Ireland', regions: [] },
  { id: 'ES', name: 'Spain', regions: [{ id: 'ES-CT', name: 'Catalonia' }, { id: 'ES-GA', name: 'Galicia' }] },
  { id: 'DK', name: 'Denmark', regions: [{ id: 'DK-0', name: 'Denmark', selectionId: 'DK' }, { id: 'DK-FO', name: 'Faroe Islands' }] },
];
const summary = result => result.rows.map(row => [row.id, row.status, row.current, row.other]);

test('comparison separates changed, missing, extra and matching picks', () => {
  const a = newMap(), b = newMap();
  a.selections = { FR: 'one', IE: 'only-here', DK: 'same' };
  b.selections = { FR: 'two', DK: 'same', 'DK-FO': 'faroe' };
  const result = compareMaps(a, b, countries);
  assert.deepEqual(summary(result), [
    ['FR', 'changed', 'one', 'two'], ['IE', 'extra', 'only-here', null], ['DK-FO', 'missing', null, 'faroe'],
  ]);
  assert.equal(result.same, 1);
  assert.equal(result.blank, 1);
});

test('regional overrides compare by region and uniform countries stay together', () => {
  const a = newMap(), b = newMap();
  assignNationalParty(a, 'ES', 'psoe');
  assignNationalParty(b, 'ES', 'psoe');
  assignRegionalParty(b, 'ES', ['ES-CT'], 'erc');
  assert.deepEqual(summary(compareMaps(a, b, countries)), [['ES-CT', 'changed', 'psoe', 'erc']]);
  assignRegionalParty(b, 'ES', ['ES-GA'], 'erc');
  assert.deepEqual(summary(compareMaps(a, b, countries)), [['ES', 'changed', 'psoe', 'erc']]);
});

test('map detail and party aliases do not create differences', () => {
  const a = newMap(), b = newMap();
  a.selections = { ES: 'psoe', FR: 'old-id' };
  b.selections = { ES: 'psoe', FR: 'new-id' };
  b.mode = 'regional';
  const resolve = id => id === 'old-id' ? 'new-id' : id;
  assert.deepEqual(compareMaps(a, b, countries, resolve).rows, []);
});
