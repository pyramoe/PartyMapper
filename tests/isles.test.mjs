import test from 'node:test';
import assert from 'node:assert/strict';
import { readData } from '../scripts/shared.mjs';

const rows = ['parties', 'curated-left', 'listed-parties', 'world-parties', 'territory-parties'].flatMap(name => readData(name));
const party = id => rows.find(p => p.id === id);
const results = (country, date, name, omit = []) => rows
  .filter(p => p.country === country && !omit.includes(p.id))
  .flatMap(p => p.results ?? [])
  .filter(r => r.date === date && r.election.includes(name));
const sum = (rs, key) => rs.reduce((total, r) => total + r[key], 0);

test('British regional returns account for elected seats independently of subsequent changes', () => {
  for (const [name, seats] of [['Scottish Parliament', 129], ['Senedd', 96]]) {
    assert.equal(sum(results('GB', '2026-05-07', name), 'seats'), seats);
  }
  assert.equal(party('gb-pc').results.find(r => r.date === '2026-05-07').seats, 43);
  assert.equal(party('epm-gb-yorks').results.find(r => r.date === '2024-07-04').votes, 17236);
  assert.equal(party('gb-mk').status, 'active');
  for (const id of ['gb-scottish-common', 'gb-scottish-rural', 'epm-gb-solidarity']) {
    assert.deepEqual(party(id).regions, ['GB-SCT']);
  }
  assert.deepEqual(party('gb-nir-resume').regions, ['GB-NIR']);
  assert.equal(party('gb-nir-resume').status, 'uncertain');
});

test('Northern Ireland first preferences and seats exclude independents', () => {
  for (const [date, count, votes, seats] of [
    ['2022-05-05', 17, 837385, 88],
    ['2023-05-18', 15, 711119, 443],
  ]) {
    const rs = results('GB', date, 'Northern Ireland');
    assert.deepEqual([rs.length, sum(rs, 'votes'), sum(rs, 'seats')], [count, votes, seats]);
  }
});

test('Irish register profiles and 2024 first preferences count each electoral label once', () => {
  const registered = rows.filter(p => p.country === 'IE' && p.sources?.some(s => s.label?.includes('PPR 0')));
  assert.equal(new Set(registered.map(p => p.id)).size, 30);
  assert.ok(registered.some(p => p.id === 'ie-irb-home-affairs'));
  // Solidarity and PBP are also profiled separately from their joint label.
  const rs = results('IE', '2024-11-29', '', ['ie-sol', 'epm-ie-pbp']);
  assert.equal(sum(rs, 'votes') + 290748, 2202453);
});

test('Crown Dependency returns separate dissolved parties and later affiliations', () => {
  assert.equal(sum(results('JE', '2022-06-22', 'Jersey'), 'seats'), 14);
  assert.equal(sum(results('GG', '2020-10-07', 'Guernsey'), 'seats'), 16);
  for (const id of ['gg-gpi', 'epm-gg-gp', 'epm-gg-apg', 'je-ja']) assert.equal(party(id).status, 'defunct');
  assert.equal(party('gg-forward').results.find(r => r.date === '2025-06-18').seats, 3);
  assert.equal(sum(results('IM', '2021-09-23', 'Manx'), 'votes'), 8108);
});

test('Westminster, devolved and local elections stay separate in the picker', async () => {
  const { latestResult } = await import('../web/parties.js');
  const reform = party('gb-ref');
  const result = (p, id) => latestResult(p, { id, country: 'GB' }, Date.parse('2024-07-04'));
  assert.equal(result(reform, 'GB').date, '2024-07-04');
  assert.equal(result(reform, 'GB-WLS').seats, 34);
  assert.equal(result(reform, 'GB-SCT').seats, 17);
  assert.equal(result(party('gb-pc'), 'GB').date, '2024-07-04');
  const ni = rows.find(p => p.country === 'GB' && p.results?.some(r => r.date === '2023-05-18' && r.election.includes('Northern Ireland')));
  assert.equal(latestResult(ni, { id: 'GB-NIR' }).date, '2022-05-05');
  assert.notEqual(result(ni, 'GB')?.date, '2023-05-18');
});
