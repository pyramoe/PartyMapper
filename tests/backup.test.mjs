import test from 'node:test';
import assert from 'node:assert/strict';
import { freshWorkspace, newMap } from '../web/state.js';
import { createBackup, restoreBackup } from '../web/backup.js';

function workspace() {
  const state = freshWorkspace();
  Object.assign(state.maps[0], { name: 'Mine', selections: { FR: 'fr-ps' } });
  state.favorites = ['fr-ps'];
  state.custom = { 'custom-1': { id: 'custom-1', nativeName: 'Test', country: 'FR', historicalEvents: ['kept'] } };
  state.overrides = { 'fr-ps': { color: '#ff0000', status: 'banned', headquarters: ['Paris'] } };
  return state;
}
const portable = value => JSON.parse(JSON.stringify(value));

test('a backup restores maps, favorites, custom parties and edits to an empty workspace', () => {
  const source = workspace();
  const target = freshWorkspace();
  const added = restoreBackup(target, portable(createBackup(source)));
  assert.deepEqual(added, { maps: 1, skipped: 0, parties: 1, edits: 1 });
  assert.deepEqual(target.maps[1].selections, { FR: 'fr-ps' });
  assert.deepEqual(target.favorites, ['fr-ps']);
  assert.deepEqual(target.custom['custom-1'].historicalEvents, ['kept']);
  assert.deepEqual(target.overrides, source.overrides);
});

test('restoring twice adds nothing and never replaces local edits', () => {
  const state = workspace();
  const backup = portable(createBackup(state));
  state.overrides['fr-ps'].color = '#00ff00';
  assert.deepEqual(restoreBackup(state, backup), { maps: 0, skipped: 1, parties: 0, edits: 0 });
  assert.equal(state.maps.length, 1);
  assert.equal(state.overrides['fr-ps'].color, '#00ff00');
});

test('damaged backups change nothing and unsafe values are dropped', () => {
  const state = workspace();
  const before = portable(state);
  const backup = portable(createBackup({ ...workspace(), maps: [newMap('Good')] }));
  backup.custom['custom-2'] = { nativeName: 'New', country: 'FR' };
  assert.throws(() => restoreBackup(state, { ...backup, maps: [...backup.maps, { name: 'Broken' }] }), /no selections/);
  assert.throws(() => restoreBackup(state, { ...backup, version: 2 }), /unsupported/);
  assert.deepEqual(portable(state), before);

  backup.custom = JSON.parse('{"__proto__":{"nativeName":"x","country":"FR"},"custom-3":{"nativeName":"Remote","country":"FR","logo":"https://example.test/x.svg","constructor":1}}');
  restoreBackup(state, backup);
  assert.equal(state.custom['custom-3'].logo, null);
  assert.ok(!Object.hasOwn(state.custom['custom-3'], 'constructor'));
  assert.ok(!Object.hasOwn(state.custom, '__proto__'));
});
