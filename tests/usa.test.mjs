import test from 'node:test';
import assert from 'node:assert/strict';
import { catalog } from '../scripts/catalog-coverage.mjs';
import { readData } from '../scripts/shared.mjs';
import ballots from '../web/us-ballots.js';
import { latestResult } from '../web/parties.js';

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
      if (r.scope === 'regional') {
        assert.ok(r.region && r.source && (r.votes > 0 || r.seats >= 0), r.election);
        continue;
      }
      if (r.election.includes('United States Senate') && r.date < '1940') {
        assert.ok(r.seats > 0 && r.source && r.votes == null && r.voteShare == null);
      } else {
        assert.ok(r.votes > 0 && r.voteShare > 0 && r.voteShare <= 100 && r.source);
      }
      if (Number(r.date.slice(0, 4)) < 1848) continue;
      assert.match(r.date, /^\d{4}-11-0[2-8]$/);
      assert.equal(new Date(r.date).getUTCDay(), 2, r.date);
    }
  }
});

test('Senate records count races won and state totals stay out of national ranking', () => {
  for (const id of ['dem', 'gop']) {
    const p = party(id);
    for (let year = 1914; year <= 2026; year += 2) {
      const senate = p.results.filter(r => r.election === year + ' United States Senate elections');
      assert.equal(senate.length, 1, id + ' ' + year);
      assert.ok(senate[0].seats > 0 && senate[0].seats < 40);
      if (year === 2024) assert.equal(senate[0].seats, id === 'dem' ? 17 : 15);
    }
    assert.match(latestResult(p, { id: 'US', country: 'US' }).election, /^2026 United States House/);
  }
  const states = new Set(readData('geography').countries.find(c => c.id === 'US').regions.map(r => r.id));
  const regional = [...catalog.parties.values()].filter(p => p.country === 'US')
    .flatMap(p => p.results ?? []).filter(r => r.region);
  assert.deepEqual(new Set(regional.map(r => r.region)), states);
  for (const r of regional) {
    assert.equal(r.scope, 'regional');
    assert.match(r.source, /^https?:\/\//);
    if (r.voteShare != null) assert.ok(r.voteShare >= 0 && r.voteShare <= 100);
    if (r.totalSeats != null && r.seats != null) assert.ok(r.seats >= 0 && r.seats <= r.totalSeats);
  }
});

test('offline US ballots separate rounds, fusion lines, special elections and unreported counts', () => {
  const election = name => ballots.find(item => item.name === name).areas;
  assert.equal(election('U.S. Senate 2026').length, 35);
  assert.equal(election('Governor 2026').length, 36);
  assert.equal(election('President 2024').length, 51);
  assert.equal(election('U.S. Senate 2024').filter(a => a.region === 'US-CA').length, 2);
  assert.equal(election('U.S. Senate 2022').filter(a => a.region === 'US-AK').length, 3);
  const ny = election('U.S. Senate 2024').find(a => a.region === 'US-NY');
  assert.deepEqual(ny.results.filter(([name]) => name.includes('Gillibrand')).map(row => row[1]), [4318903, 392395]);
  assert.equal(election('U.S. Senate 1976').find(a => a.region === 'US-WV').results[0][1], null);
  for (const { areas } of ballots) {
    assert.equal(new Set(areas.map(a => a.name)).size, areas.length);
    for (const a of areas) {
      assert.match(a.region, /^US-[A-Z]{2}$/);
      assert.match(a.source, /^https?:\/\//);
      assert.ok(Number.isFinite(Date.parse(a.date)) && a.results.length);
      for (const [label, votes] of a.results) {
        assert.ok(label && (votes === null ? a.results.length === 1 : Number.isSafeInteger(votes) && votes >= 0), a.name);
      }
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
