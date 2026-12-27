import assert from 'node:assert/strict';
import test from 'node:test';
import { catalog } from '../scripts/catalog-coverage.mjs';
import { logoLabel, preferredLogo } from '../web/logo-style.js';
import { readData } from '../scripts/shared.mjs';

test('Israeli ballot letters are searchable text with election evidence', () => {
  const parties = readData('listed-parties').filter(p => p.country === 'IL' && p.ballotLetters);
  assert.ok(parties.length >= 120);
  for (const p of parties) {
    const party = catalog.lookup(p.id);
    assert.ok(p.aliases.includes(p.ballotLetters), p.id);
    assert.ok(p.historicalEvents.some(event => event.includes('Knesset election') && event.includes(p.ballotLetters)), p.id);
    assert.equal(logoLabel(party), party.abbreviation || party.englishAbbreviation || p.ballotLetters, p.id);
  }
  const hope = catalog.lookup('il-the-hope');
  assert.equal(logoLabel(hope), 'יד');
  assert.equal(logoLabel({ ...hope, abbreviation: 'Custom' }), 'Custom');
  assert.equal(hope.results.find(r => r.date === '1992-06-23').votes, 2053);
});

test('Ya’ad lists and The Hope use only their own artwork', () => {
  const index = readData('logo-index');
  assert.match(index['il-ya-ad'].logoSource, /1981/);
  for (const id of ['il-ya-ad-civil-rights-movement', 'il-the-hope']) {
    assert.equal(preferredLogo(index[id]), null);
    assert.ok(index[id].previousArtwork.logoSource);
  }
});

test('active Israeli catalog entries have artwork or a documented ballot symbol', () => {
  const missing = new Set(readData('catalog-coverage').missingArtwork);
  const parties = [...readData('listed-parties'), ...readData('world-parties')];
  for (const p of parties.filter(p => p.country === 'IL' && p.status === 'active' && missing.has(p.id))) {
    assert.match(p.ballotLetters, /^[א-ת]+$/u, p.id);
    assert.ok(p.aliases.includes(p.ballotLetters), p.id);
    assert.ok(p.historicalEvents.some(event => event.includes(p.ballotLetters)), p.id);
  }
  assert.equal(logoLabel(catalog.lookup('il-brit-olam')), 'זץ');
  assert.equal(catalog.lookup('il-hakahal-party').results.find(r => r.date === '2026-10-27').votes, 580);
});
