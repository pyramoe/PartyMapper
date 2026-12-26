import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { rows } from '../scripts/catalog-coverage.mjs';
import { coalitionCatalog } from '../web/coalitions.js';
import { isStandInLogo, preferredLogo } from '../web/logo-style.js';
import { enrichFromPpdb, ppdbCandidate } from '../web/ppdb.js';
import { mergeCatalog } from '../web/state.js';
import { transnationalRecords } from '../web/transnational.js';
import { readData } from '../scripts/shared.mjs';


test('European picker records resolve to offline artwork, including coalition additions', () => {
  const europe = new Set(readData('geography').countries.filter(c => (c.continent ?? 'EU') === 'EU').map(c => c.id));
  // These regional catalogs use their own codes under Denmark, Finland and Moldova.
  for (const code of ['FO', 'AX', 'PMR']) europe.add(code);
  const additions = coalitionCatalog(rows, []);
  const aliases = new Map(additions.flatMap(p => (p.aliasIds ?? []).map(alias => [alias, p.id])));
  const profiles = new Map(readData('ppdb').map(row => [
    aliases.get(row.target || ppdbCandidate(row).id) || row.target, row,
  ]));
  const { parties } = mergeCatalog([...rows, ...readData('review').filter(p => p.mergedInto)],
    [...transnationalRecords(readData('transnational-parties'), rows), ...additions], {}, {}, readData('logo-index'), readData('ruling-list'), readData('europe-profiles'));
  const listed = new Set(readData('listed-parties').map(row => row.id));
  const missing = [];
  for (const p of parties.values()) {
    if (!europe.has(p.country)) continue;
    const party = enrichFromPpdb(p, profiles.get(p.id));
    assert.ok(party.sources?.some(source => /^https?:\/\//.test(source.url ?? source)), p.id);
    const displayed = preferredLogo(party);
    if (displayed) {
      assert.ok(displayed.startsWith('/data/logos/') && existsSync('.' + displayed), p.id);
    }
    const path = party.logo;
    // Historical and listed records can lack local artwork even when a source links to a mark.
    if (!path && (['defunct', 'merged', 'inactive'].includes(party.status) || listed.has(p.id))) {
      assert.equal(preferredLogo(party), null, p.id);
      continue;
    }
    if (!path?.startsWith('/data/logos/') || !existsSync('.' + path)) missing.push(p.id);
    // A drawn stand-in is kept on disk, but the party shows its initials.
    assert.equal(preferredLogo(party) === null, isStandInLogo(party), p.id);
    if (party.evidence === 'Unofficial wordmark by PartyMapper') {
      assert.equal(party.author, 'PartyMapper', p.id);
      assert.match(readFileSync('.' + path, 'utf8'), /<title>.*unofficial PartyMapper wordmark<\/title>/i, p.id);
    }
  }
  assert.deepEqual(missing, []);
});
