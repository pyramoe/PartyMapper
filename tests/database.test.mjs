import test from 'node:test';
import assert from 'node:assert/strict';
import { matches, queryRows, records, partyTable } from '../web/database-model.js';

test('database discovers sparse fields and combines list and numeric filters', () => {
  const { rows, columns } = records([
    { id: 'a', tags: ['Red','Grün'], results: [{ share: 0 }] },
    { id: 'b', tags: ['Green'], results: [{ share: 10.1 }, { share: 9.2 }] },
    { id: 'c', notes: 'review' },
  ]);
  assert.ok(columns.has('notes'));
  const opts = { query: '', filters: [{ key: 'tags', op: 'equals', value: 'grun' },
    { key: 'results.share', op: 'min', value: '10' }], sorts: [] };
  assert.equal(queryRows(rows, columns, opts).length, 0);
  assert.equal(queryRows(rows, columns, { ...opts, any: true }).length, 2);
  assert.equal(matches(0, 'blank'), false);
  assert.equal(matches([], 'blank'), true);
  assert.equal(matches(['Red','Green'], 'excludes', 'red'), false);
});

test('database sorts decimal shares, keeps missing last and breaks ties by name', () => {
  const { rows, columns } = partyTable([['A', 9.9], ['B', null], ['C', 9.12], ['D', 9.9], ['E', 0]]
    .map(([id, voteShare]) => ({ id, results: [{ voteShare }] })),
    { chambers: [], territories: new Map(), favorites: new Set() });
  const result = queryRows(rows, columns, { query: '', filters: [], sorts: [
    { key: '$vote', desc: true }, { key: '$name', desc: true },
  ] });
  assert.deepEqual(result.map(r => r.raw.id), ['D','A','C','E','B']);
});
