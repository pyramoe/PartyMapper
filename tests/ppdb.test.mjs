import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { catalog } from '../scripts/catalog-coverage.mjs';
import { ppdbCandidate, enrichFromPpdb } from '../web/ppdb.js';
import { partyCanBeSelected, searchParty } from '../web/parties.js';

const read = name => JSON.parse(fs.readFileSync('data/' + name + '.json'));
const profiles = read('ppdb');

test('every live PPDB ID resolves once in the offline database', () => {
  const review = new Map(read('review').map(p => [p.id, p]));
  const ids = new Set();
  assert.equal(profiles.length, 2739);
  // Sorted, case-sensitive ID list from the live PPDB party-index.json.
  const idsJson = JSON.stringify(profiles.map(row => row.id).sort());
  assert.equal(createHash('sha256').update(idsJson).digest('hex'),
    '03f3b527e75a6cd0fe662432c371a637e5b795a2b2689b56bca940c17c997280');
  assert.equal(new Set(profiles.map(row => row.id)).size, profiles.length);
  for (const row of profiles) {
    const party = row.target ? catalog.parties.get(row.target) ?? review.get(row.target) : ppdbCandidate(row);
    assert.ok(party && !party.mergedInto, row.id);
    assert.equal(party.country, row.country, row.id);
    assert.ok(!ids.has(party.id), party.id);
    ids.add(party.id);
    const result = enrichFromPpdb(party, row);
    assert.ok(searchParty(result, row.id), row.id);
    assert.equal(result.status, party.status);
    if (!row.target) {
      assert.ok(!partyCanBeSelected(result));
      assert.ok(!catalog.lookup(result.id) && !review.has(result.id));
    }
    if (row.logo) {
      const digest = createHash('sha256').update(fs.readFileSync('.' + row.logo)).digest('hex');
      assert.equal(row.logo, '/data/logos/' + digest + '.webp');
      assert.ok(row.artUrl && row.originalHash);
    }
  }
});

test('PPDB supplements preserve corrections and explicit field removals', () => {
  const party = { id: 'existing', website: 'https://example.org/', logo: '/local.png', status: 'pending' };
  const enriched = enrichFromPpdb(party, { id: 'abc', website: 'https://example.com/', logo: '/another.png', acronym: 'ABC' }, { abbreviation: '' });
  assert.equal(enriched.website, party.website);
  assert.equal(enriched.logo, party.logo);
  assert.equal(enriched.abbreviation, undefined);
  assert.equal(enriched.status, party.status);
});
