import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { rows } from '../scripts/catalog-coverage.mjs';
import { coalitionCatalog } from '../web/coalitions.js';
import { preferredLogo } from '../web/logo-style.js';
import { enrichFromPpdb, ppdbCandidate } from '../web/ppdb.js';
import { mergeCatalog } from '../web/state.js';
import { transnationalRecords } from '../web/transnational.js';

const read = name => JSON.parse(readFileSync('data/' + name + '.json', 'utf8'));

test('European picker records resolve to offline artwork, including coalition additions', () => {
  const europe = new Set(read('geography').countries.filter(c => (c.continent ?? 'EU') === 'EU').map(c => c.id));
  // These regional catalogs use their own codes under Denmark, Finland and Moldova.
  for (const code of ['FO', 'AX', 'PMR']) europe.add(code);
  const additions = coalitionCatalog(rows, []);
  const aliases = new Map(additions.flatMap(p => (p.aliasIds ?? []).map(alias => [alias, p.id])));
  const profiles = new Map(read('ppdb').map(row => [
    aliases.get(row.target || ppdbCandidate(row).id) || row.target, row,
  ]));
  const { parties } = mergeCatalog([...rows, ...read('review').filter(p => p.mergedInto)],
    [...transnationalRecords(read('transnational-parties'), rows), ...additions], {}, {}, read('logo-index'), read('ruling-list'));
  const missing = [];
  for (const p of parties.values()) {
    if (!europe.has(p.country)) continue;
    const party = enrichFromPpdb(p, profiles.get(p.id));
    const path = preferredLogo(party);
    if (!path?.startsWith('/data/logos/') || !existsSync('.' + path)) missing.push(p.id);
    if (party.evidence === 'Unofficial wordmark by PartyMapper') {
      assert.equal(party.author, 'PartyMapper', p.id);
      assert.match(readFileSync('.' + path, 'utf8'), /<title>.*unofficial PartyMapper wordmark<\/title>/i, p.id);
    }
  }
  assert.deepEqual(missing, []);
});
