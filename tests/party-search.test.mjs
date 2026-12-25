import test from 'node:test';
import assert from 'node:assert/strict';
import { partyIndex, searchIndex } from '../web/party-search.js';
import { colourCategories, colourCategory, partyFill } from '../web/party-colors.js';
import { normalizeMap } from '../web/state.js';

const seats = count => [{ chamber: 'Parliament', seats: count }];
const parties = [
  { id: 'small', nativeName: 'Labour Party', status: 'active' },
  { id: 'big', nativeName: 'Labour Party', status: 'active', parliamentaryRepresentation: seats(90) },
  { id: 'old', nativeName: 'Labour Party', status: 'defunct', parliamentaryRepresentation: seats(99) },
  { id: 'world', nativeName: 'Labour Party', status: 'active', country: 'INT' },
  { id: 'banned', nativeName: 'Labour Party', status: 'banned' },
  { id: 'abbr', nativeName: 'Something else', abbreviation: 'LP', status: 'active' },
  { id: 'accent', nativeName: 'Partido Comunista de España', aliases: ['PCE'], status: 'active' },
];
const search = text => searchIndex(partyIndex(parties), text).map(party => party.id);

test('global party search ranks exact names, activity and size', () => {
  assert.deepEqual(search('labour party'), ['big', 'small', 'banned', 'old', 'world']);
  assert.deepEqual(search('lp'), ['abbr']);
  assert.deepEqual(search('espana'), ['accent']);
  assert.deepEqual(search('pce'), ['accent']);
  assert.deepEqual(search('  '), []);
  assert.equal(searchIndex(partyIndex(parties), 'labour', 1).length, 1);
});

test('role and era colors use recorded values without inventing a status', () => {
  const role = governmentRole => colourCategory({ governmentRole }, 'role').key;
  assert.equal(role('extraparliamentary'), 'extra');
  assert.equal(role('junior-government'), 'government');
  assert.equal(role(undefined), 'unrecorded');
  const era = founded => colourCategory({ founded }, 'era').label;
  assert.equal(era('1917-04-01'), 'Before 1918');
  assert.equal(era('1918'), '1918–1944');
  assert.equal(era('2024-01-01'), '2010 or later');
  assert.equal(era(undefined), 'Date unknown');
  assert.equal(colourCategory({}, 'party'), null);
  for (const mode of ['ep', 'spectrum', 'role', 'era']) {
    const colors = colourCategories(mode).map(item => item.color);
    assert.equal(new Set(colors).size, colors.length, mode);
    for (const region of ['europe', 'world', 'africa', 'asia', 'oceania', 'mena', 'north-america', 'latin-america']) {
      const map = normalizeMap({ selections: {}, regionSchema: 6, settings: { colourMode: mode, region } });
      assert.equal(map.settings.colourMode, mode === 'ep' && region !== 'europe' ? 'party' : mode);
    }
    assert.ok(colors.includes(partyFill({}, { colourMode: mode })));
  }
});
