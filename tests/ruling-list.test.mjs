import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { mergeCatalog } from '../web/state.js';
import { coalitionCatalog } from '../web/coalitions.js';
import { transnationalRecords } from '../web/transnational.js';
import { partyIsAvailable, searchParty } from '../web/parties.js';

const data = name => JSON.parse(readFileSync(new URL('../data/' + name + '.json', import.meta.url)));
const roster = data('ruling-list');
const seed = data('parties');
const curated = ['territory-parties', 'north-america-parties', 'world-parties', 'curated-left'].flatMap(data);
const rows = [...curated, ...transnationalRecords(data('transnational-parties'), [...seed, ...curated]),
  ...coalitionCatalog(seed, curated)];
const logos = data('logo-index');
const catalog = mergeCatalog(seed, rows, {}, {}, logos, roster);

test('the ruling list resolves to sourced profiles and valid geography', () => {
  const geo = new Map(data('geography').countries.map(c => [c.id, c]));
  const seen = new Set();
  for (const { id, url } of data('profile-review').identityReview) {
    assert.notEqual(catalog.lookup(id)?.qid, url.match(/wiki\/(Q\d+)/)[1], id);
  }
  for (const [id, patch] of Object.entries(roster.profiles)) {
    const party = catalog.lookup(id);
    assert.equal(party?.id, id, id);
    assert.ok(party.sources.some(s => s.url === roster.source), id);
    assert.ok(party.rulingList.length > 0, id);
    assert.ok(!seen.has(party), id);
    seen.add(party);
    for (const url of patch.wikipedia ?? []) {
      assert.match(url, /^https:\/\/[\w-]+\.wikipedia\.org\/wiki\//, id);
      assert.doesNotMatch(url, /action=edit|redlink/, id);
    }
    if (!patch.country) continue;
    assert.ok(geo.has(patch.country), id);
    assert.ok(patch.nativeName && patch.englishName, id);
    if (patch.status === 'active') assert.ok(patch.verifiedAt && patch.sources?.length, id);
    for (const code of patch.regions) {
      assert.ok(geo.get(patch.country).regions.some(r => r.id === code && r.paths.length), id);
    }
    if (party.logo) {
      assert.ok(existsSync('.' + party.logo), id);
      assert.ok(party.license && party.logoSource, id);
    }
  }
  assert.equal(seen.size, 1804);
});

test('branches have national search targets and independent regional parties retain their scope', () => {
  const labor = catalog.lookup('au-alp');
  assert.ok(searchParty(labor, 'Tasmanian Labor Party'));
  assert.ok(labor.rulingList.includes('Tasmania · other'));
  assert.ok(catalog.lookup('au-coalition').coalition);
  assert.ok(catalog.lookup('es-psoe').rulingList.length > 10);
  assert.equal(catalog.lookup('es-mes').regions[0], 'ES-VC');
  const mes = catalog.lookup('es-mes-mallorca');
  assert.ok(partyIsAvailable(mes, { id: 'ES-IB', country: 'ES' }));
  assert.ok(!partyIsAvailable(mes, { id: 'ES-VC', country: 'ES' }));
  assert.equal(catalog.lookup('fj-fijifirst').status, 'dissolved');
  assert.equal(catalog.lookup('fj-fijifirst').governmentRole, undefined);
});

test('roster enrichment respects curated fields and local edits', () => {
  const seed = [{ id: 'test', country: 'ES', nativeName: 'First', website: 'https://example.org/', governmentRole: 'opposition' }];
  const example = { ...roster, profiles: { test: { listed: ['Spain · ruling'], website: 'https://example.net/', aliases: ['Second'] } } };
  const party = mergeCatalog(seed, [], { test: { nativeName: 'Edited' } }, {}, {}, example).lookup('test');
  assert.equal(party.nativeName, 'Edited');
  assert.equal(party.website, seed[0].website);
  assert.equal(party.governmentRole, 'opposition');
  assert.deepEqual(party.aliases, ['Second']);
  assert.ok(!seed[0].rulingList);
});
