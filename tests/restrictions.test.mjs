import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { catalog } from '../scripts/catalog-coverage.mjs';
import { partyIsAvailable } from '../web/parties.js';
import { readData } from '../scripts/shared.mjs';

const logos = readData('logo-index');
const parties = [...catalog.parties.values()].filter(p => p.restriction);

test('restriction histories resolve offline with sources, artwork and manual selection', () => {
  assert.ok(parties.length >= 167);
  assert.ok(new Set(parties.map(p => p.country)).size >= 22);
  for (const p of parties) {
    const { date, detail, sources, kind } = p.restriction;
    assert.ok(date >= '2011-12-18' && date <= '2026-12-18' && detail && sources.length, p.id);
    for (const url of sources) assert.ok(p.sources.some(s => s.url === url), p.id);
    assert.ok(p.nativeName && p.englishName && p.ideologies.length && p.color, p.id);
    const wiki = typeof p.wikipedia === 'string' ? p.wikipedia : p.wikipedia?.en ?? p.wikipedia?.[0];
    // Maydan has no Wikipedia article.
    if (p.id !== 'eg-maydan') assert.match(wiki, /^https:\/\/[a-z]+\.wikipedia\.org\/wiki\//, p.id);
    const entry = logos[p.id];
    const bytes = readFileSync('.' + entry.logo);
    assert.ok(bytes.length, p.id);
    if (entry.sha256) assert.equal(createHash('sha256').update(bytes).digest('hex'), entry.sha256, p.id);
    assert.ok(partyIsAvailable(p, { country: p.country, id: p.regions?.[0] || p.country }), p.id);
    if (kind !== 'lifted') {
      // The TPLF lost its registration but still fights and holds towns.
      if (p.id !== 'et-tplf') assert.notEqual(p.status, 'active', p.id);
      assert.ok(!p.parliamentaryRepresentation?.length && !p.autofillMapCoverage, p.id);
    }
  }
});

test('historic party identities, regional limits and lifted restrictions remain distinct', () => {
  const { lookup } = catalog;
  assert.notEqual(lookup('kz-alga-historical'), lookup('kz-alga'));
  assert.notEqual(lookup('th-mfp'), lookup('th-pple'));
  assert.equal(lookup('th-mfp').results[0].seats, 151);
  assert.equal(lookup('th-ffp').results[0].seats, 81);
  assert.equal(lookup('by-fair-world'), lookup('by-just-world'));
  assert.equal(lookup('bd-jamaat').status, 'active');
  assert.equal(lookup('bd-jamaat').restriction.kind, 'lifted');
  assert.equal(lookup('hk-dp').restriction.kind, 'pressure');
  assert.equal(lookup('hk-hknp').restriction.kind, 'banned');
  assert.ok(!partyIsAvailable(lookup('ni-yatama'), { country: 'NI', id: 'NI' }));
  assert.ok(lookup('ni-yatama').formerRepresentation.length);
});
