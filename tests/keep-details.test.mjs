import test from 'node:test';
import assert from 'node:assert/strict';
import { keepDetails } from '../scripts/keep-details.mjs';
import { buildNorthAmerica } from '../scripts/build-north-america.mjs';
import { readData } from '../scripts/shared.mjs';

const infobox = { label: 'Group · Wikipedia infobox', url: 'https://example.org/1' };
const previous = { id: 'a', leader: 'Old Name (chair)', leaderAsOf: '2026-01-01', founders: ['Someone'], website: 'https://old.example', sources: [{ label: 'Other', url: 'https://example.org/2' }, infobox] };

test('a rebuild keeps researched details with their infobox', () => {
  const record = keepDetails({ id: 'a', sources: [{ label: 'Article', url: 'https://example.org/1' }] }, previous);
  assert.equal(record.leader, 'Old Name (chair)');
  assert.equal(record.leaderAsOf, '2026-01-01');
  assert.deepEqual(record.founders, ['Someone']);
  assert.deepEqual(record.sources.map(source => source.label), ['Article', 'Group · Wikipedia infobox']);
  // Fields the builder makes itself are not brought back.
  assert.equal(record.website, undefined);
});

test('a leader named in the source row replaces the earlier one and its date', () => {
  const record = keepDetails({ id: 'a', leader: 'New Name (chair)', leaderAsOf: '2026-12-01', sources: [] }, previous);
  assert.equal(record.leader, 'New Name (chair)');
  assert.equal(record.leaderAsOf, '2026-12-01');
});

test('a record without an earlier version is unchanged', () => {
  const record = { id: 'b', sources: [] };
  assert.equal(keepDetails(record, undefined), record);
});

test('North American rebuilds preserve the reviewed catalog and parties added outside the builder', () => {
  const rows = readData('north-america-parties');
  for (const country of [undefined, 'CA']) {
    const rebuilt = buildNorthAmerica(rows, country);
    assert.deepEqual(rebuilt.map(row => row.id), rows.map(row => row.id));
    for (const [i, row] of rows.entries()) assert.deepEqual(rebuilt[i], row, row.id);
  }
});

test('a newer North American snapshot can add parties and keep earlier evidence without reactivating a party', () => {
  const row = {
    id: 'ca-pirate', country: 'CA', status: 'defunct', verifiedAt: '2020-01-01',
    leader: 'Earlier chair', sources: [infobox], results: [{ date: '2011-05-02', scope: 'national' }],
  };
  const rebuilt = buildNorthAmerica([row], 'CA');
  assert.ok(rebuilt.length > 1 && rebuilt.every(party => party.country === 'CA'));
  const updated = rebuilt.find(party => party.id === row.id);
  assert.ok(updated.verifiedAt > row.verifiedAt);
  assert.equal(updated.status, row.status);
  assert.equal(updated.leader, row.leader);
  assert.deepEqual(updated.results, row.results);
  assert.ok(updated.sources.some(source => source.url === infobox.url));
});
