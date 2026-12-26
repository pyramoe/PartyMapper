import test from 'node:test';
import assert from 'node:assert/strict';
import { appCatalog } from './app-catalog.mjs';

const { lookup } = appCatalog();

test('similarly named communist parties keep separate profiles and histories', () => {
  for (const id of [
    'ar-pca', 'ar-pca-orientacion', 'eg-ecp-1921', 'eg-ecp-comm',
    'np-communist-party-of-nepal-united', 'np-communist-party-of-nepal-united-2',
    'np-cpn-united-2025', 'np-communist-party-of-nepal-1968', 'np-cpn-marxist-pushpalal',
  ]) assert.equal(lookup(id)?.id, id);
  assert.equal(lookup('eg-ecp-1921').status, 'defunct');
  assert.equal(lookup('eg-ecp-comm').founded, '1975');
  assert.equal(lookup('np-ncp').qid, 'Q136716194');
  assert.ok(!lookup('fr-pcr').results?.some(result => result.date === '2019-05-26'));
});

test('communist election results retain separate tickets and proportional vote totals', () => {
  for (const [id, date, votes, seats] of [
    ['ca-communist', '2025-04-28', 4685, 0],
    ['ca-mlpc', '2025-04-28', 4996, 0],
    ['np-cpn-united-2025', '2026-03-05', 4515, 0],
    ['np-cpn-marxist-pushpalal', '2026-03-05', 4835, 0],
    ['np-cpn-biplav', '2026-03-05', 23867, 0],
    ['jp-jcp', '2026-02-08', 2519807, 4],
  ]) {
    const result = lookup(id).results.find(row => row.date === date);
    assert.equal(result?.votes, votes, id);
    assert.equal(result.seats, seats, id);
    assert.match(result.source, /^https:\/\//);
  }
});
