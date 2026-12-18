import test from 'node:test';
import assert from 'node:assert/strict';
import { catalog, rows } from '../scripts/catalog-coverage.mjs';

test('Philippine party-list seats count replacements once', () => {
  const ids = ['ph-akbayan', 'ph-tingog', 'ph-actcis', 'ph-cibac', 'ph-act',
    'ph-gabriela', 'ph-kabataan', 'ph-4ps', 'ph-akobicol',
    ...rows.filter(p => p.id.startsWith('ph-list-')).map(p => p.id)];
  const parties = ids.map(id => catalog.lookup(id));
  assert.equal(new Set(parties).size, 57);
  const seats = parties.map(p => {
    assert.equal(p.status, 'active', p.id);
    return p.parliamentaryRepresentation.find(s => s.chamber === 'House of Representatives').seats;
  });
  assert.equal(seats.reduce((a, b) => a + b), 64);
});

test('distinct parliamentary parties survive shared abbreviations', () => {
  for (const [a, b] of [['mm-kayin-spp', 'mm-kspp'], ['ph-list-ppp', 'ph-ppp']]) {
    const first = catalog.lookup(a), second = catalog.lookup(b);
    assert.ok(first && second);
    assert.equal(first.abbreviation, second.abbreviation);
    assert.notEqual(first.id, second.id);
  }
});
