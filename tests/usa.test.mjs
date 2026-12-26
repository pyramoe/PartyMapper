import test from 'node:test';
import assert from 'node:assert/strict';
import { catalog } from '../scripts/catalog-coverage.mjs';
import { readData } from '../scripts/shared.mjs';

const party = id => catalog.lookup('us-' + id);

test('US federal results separate popular votes from House seats across cycles', () => {
  for (const [id, first, votes, seats] of [
    ['dem', 1828, 75017613, 215], ['gop', 1856, 77302580, 220],
    ['lp', 2000, 650126, 0],
  ]) {
    const results = party(id).results;
    for (let year = first; year <= 2024; year += 4) {
      const entries = results.filter(r => r.election === year + ' United States presidential election');
      assert.equal(entries.length, 1, id + ' ' + year);
      assert.equal(entries[0].seats, undefined);
      if (year === 2024) assert.equal(entries[0].votes, votes);
    }
    for (let year = 1976; year <= 2024; year += 2) {
      const house = results.filter(r => r.election === year + ' United States House of Representatives elections');
      assert.equal(house.length, 1, id + ' ' + year);
      if (year === 2024) assert.equal(house[0].seats, seats);
    }
    for (const r of results) {
      assert.ok(r.votes > 0 && r.voteShare > 0 && r.voteShare <= 100 && r.source);
      if (Number(r.date.slice(0, 4)) < 1848) continue;
      assert.match(r.date, /^\d{4}-11-0[2-8]$/);
      assert.equal(new Date(r.date).getUTCDay(), 2, r.date);
    }
  }
});

test('US regional and territorial records preserve distinct organizations and geography', () => {
  const states = readData('geography').countries.find(c => c.id === 'US').regions;
  assert.equal(states.length, 51);
  for (const p of catalog.parties.values()) {
    if (p.country !== 'US') continue;
    for (const code of p.regions ?? []) assert.ok(states.some(r => r.id === code), p.id + ' ' + code);
  }
  for (const [id, region] of Object.entries({
    'mi-nlp': 'MI', 'de-con': 'DE', 'ma-pirate': 'MA', 'nm-lpnm': 'NM',
    'ma-lama': 'MA', 'connecticut-green-party': 'CT', 'united-kansas': 'KS',
  })) assert.deepEqual(party(id).regions, ['US-' + region], id);
  assert.notEqual(party('mi-nlp').id, party('nlp').id);
  assert.deepEqual(new Set(party('mi-wcp').regions), new Set(['US-MI', 'US-MD', 'US-IL']));
  assert.equal(party('cnmi').country, 'MP');
  assert.equal(party('prtp').country, 'PR');
});
