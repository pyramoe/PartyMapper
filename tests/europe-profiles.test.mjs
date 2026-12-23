import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { rows } from '../scripts/catalog-coverage.mjs';
import { mergeCatalog } from '../web/state.js';
import { coalitionCatalog } from '../web/coalitions.js';
import { transnationalRecords } from '../web/transnational.js';
import { searchParty } from '../web/parties.js';

const read = name => JSON.parse(readFileSync('data/' + name + '.json', 'utf8'));
const profiles = read('europe-profiles');
const additions = [...transnationalRecords(read('transnational-parties'), rows), ...coalitionCatalog(rows, [])];
const roster = read('ruling-list');

test('European research covers the picker without changing selection scope or activity', () => {
  const europe = new Set(read('geography').countries.filter(c => (c.continent ?? 'EU') === 'EU').map(c => c.id));
  for (const code of ['FO', 'AX', 'PMR']) europe.add(code);
  const base = mergeCatalog(rows, additions, {}, {}, {}, roster);
  const enriched = mergeCatalog(rows, additions, {}, {}, {}, roster, profiles);
  assert.deepEqual(enriched.aliases, base.aliases);
  // Linked organizations carry their own evidence instead of a research profile.
  const european = [...base.parties.values()].filter(p => europe.has(p.country) && !p.partOf);
  assert.deepEqual(Object.keys(profiles).sort(), european.map(p => p.id).sort());
  for (const p of european) {
    const { fields, item, revision } = profiles[p.id];
    const party = enriched.lookup(p.id);
    for (const key of ['id', 'country', 'regions', 'status', 'verifiedAt', 'governmentRole']) {
      assert.deepEqual(party[key], p[key], p.id + ' ' + key);
    }
    assert.ok(Object.keys(fields).some(key => JSON.stringify(party[key]) !== JSON.stringify(p[key])), p.id);
    if (item) {
      assert.match(item, /^Q[1-9]\d*$/);
      assert.equal(party.qid || party.wikidataId, item, p.id);
      assert.ok(Number.isSafeInteger(revision) && revision > 0);
      assert.ok(party.sources.some(s => s.url === 'https://www.wikidata.org/wiki/' + item + '?oldid=' + revision));
    }
    if (fields.membership) {
      const { count, date } = fields.membership;
      assert.ok(Number.isSafeInteger(count) && count > 0);
      assert.match(date, /^\d{4}(-\d{2}(-\d{2})?)?$/);
      if (party.founded) assert.ok(!(parseInt(date) < parseInt(party.founded)), p.id);
    }
  }
  assert.equal(enriched.lookup('ch-ldp').website, 'https://ldp.ch/');
  assert.equal(enriched.lookup('md-pnm').position, 'centre-right');
  assert.equal(enriched.lookup('mk-kpm').qid, 'Q6509022');
  assert.notEqual(enriched.lookup('mk-skm').wikidataId, 'Q6509022');
  assert.ok(searchParty(enriched.lookup('it-fdi'), 'Giorgia Meloni'));
  assert.ok(searchParty(enriched.lookup('de-cdu'), 'Konrad-Adenauer-Haus'));
  assert.ok(searchParty(enriched.lookup('epm-fr-olf'), 'Oser la France'));
});

test('profile additions respect identity conflicts, recorded data and user edits', () => {
  const original = { id: 'fr-one', country: 'FR', nativeName: 'Un', founded: '2000', qid: 'Q123' };
  const enrich = (item, overrides = {}) => mergeCatalog([original], [], { 'fr-one': overrides }, {}, {}, null, {
    'fr-one': { item, revision: 1, fields: { founders: ['A'], founded: '2001', status: 'active', regions: ['FR-20'] } },
  }).lookup('fr-one');
  assert.equal(enrich('Q456').founders, undefined);
  const party = enrich('Q123', { founders: ['B'] });
  assert.deepEqual(party.founders, ['B']);
  assert.equal(party.founded, '2000');
  assert.equal(party.status, undefined);
  assert.equal(party.regions, undefined);
});
