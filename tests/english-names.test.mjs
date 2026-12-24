import test from 'node:test';
import assert from 'node:assert/strict';
import { appCatalog } from './app-catalog.mjs';

const { parties, lookup } = appCatalog();
const key = value => (value ?? '').normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
// Names in capitals that are words, plus acronyms with no published full name.
const known = new Set(['mt-abba', 'za-good', 'sr-strei', 'co-unios', 'ar-tbt']);

test('an English name writes out the abbreviation instead of repeating it', () => {
  const repeated = [...parties.values()].filter(party => !known.has(party.id)
    && /\p{Lu}{2}/u.test(party.englishName ?? '') && !/\p{Ll}/u.test(party.englishName)
    && key(party.englishName) === key(party.abbreviation));
  assert.deepEqual(repeated.map(party => party.id), []);
});

test('groups known by an acronym have their full English name', () => {
  assert.equal(lookup('sd-splmn-hilu').englishName, "Sudan People's Liberation Movement–North (al-Hilu)");
  assert.equal(lookup('na-swapo').englishName, "South West Africa People's Organisation");
  assert.ok(lookup('na-swapo').abbreviation);
});
