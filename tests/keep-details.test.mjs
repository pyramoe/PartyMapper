import test from 'node:test';
import assert from 'node:assert/strict';
import { keepDetails } from '../scripts/keep-details.mjs';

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
