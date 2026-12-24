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
    for (const art of [row, row.referenceArtwork, ...(row.pastArtwork ?? [])]) {
      if (!art?.logo) continue;
      const digest = createHash('sha256').update(fs.readFileSync('.' + art.logo)).digest('hex');
      assert.equal(art.logo, '/data/logos/' + digest + '.webp');
      assert.ok((art.url || row.artUrl) && art.originalHash);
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
  const former = enrichFromPpdb({ ...party, status: 'defunct', website: undefined },
    { id: 'old', wdWebsite: 'https://example.org/' });
  assert.equal(former.website, undefined);
  assert.equal(former.ppdb.wdWebsite, 'https://example.org/');
});

test('all populated cells in the 37 PPDB party columns have a source record', () => {
  const { columns } = JSON.parse(fs.readFileSync('docs/ppdb-fields.json'));
  const fields = {
    COUNTRY: p => p.territories[0], ID: p => p.id, NAME: p => p.name,
    NATIVE_NAME: p => p.native, LITERAL_NAME: p => p.literal, ACRONYM: p => p.acronym,
    LEGISLATURE: p => p.chambers?.some(c => c.field === 'legislature'),
    LOWER_HOUSE: p => p.chambers?.some(c => c.field === 'lowerHouse'),
    UPPER_HOUSE: p => p.chambers?.some(c => c.field === 'upperHouse'),
    MEP: p => p.chambers?.some(c => c.field === 'mep'),
    LOGO: p => p.artUrl, COLORCODE: p => !p.defaultColor && p.color,
    ESTABLISHMENT: p => p.established, REGISTERED: p => p.registered,
    DELEGALISED: p => p.delegalised, DISSOLUTION: p => p.dissolved || p.periods?.some(t => t.dissolved),
    LABELS: p => p.labels?.length, TYPE: p => !p.defaultType && p.types?.length,
    STATUS: p => p.status, RELATIONS: p => p.relations, DESCRIPTION: p => p.description,
    Ideology: p => p.ideology, LEADERSHIP: p => p.leadership,
    FORMER_LOGO: p => p.pastArtwork?.length, FORMER_NAMES: p => p.formerNames,
    WEBSITE: p => p.website || (p.archivedPrimary && p.archive),
    ARCHIVED_WEBSITE: p => p.archivedPrimary ? p.otherArchive : p.archive,
    FACEBOOK: p => p.socials?.facebook, YOUTUBE: p => p.socials?.youtube, XTWITTER: p => p.socials?.x,
    INSTAGRAM: p => p.socials?.instagram, TIKTOK: p => p.socials?.tiktok,
    TELEGRAM: p => p.socials?.telegram, VK: p => p.socials?.vk,
    ALLIANCES: p => p.alliances?.length, LAST_EDITED: p => p.lastEdited,
    SOURCES: p => p.references?.length || p.sourceNotes?.length,
  };
  assert.deepEqual(Object.keys(fields), Object.keys(columns));
  for (const [field, present] of Object.entries(fields)) {
    const ids = profiles.filter(present).map(p => p.id).sort();
    assert.equal(ids.length, columns[field].count, field);
    assert.equal(createHash('sha256').update(JSON.stringify(ids)).digest('hex'), columns[field].idsHash, field);
  }
  assert.equal(profiles.flatMap(p => p.pastArtwork ?? []).length, 1001);
  assert.equal(profiles.flatMap(p => p.chambers ?? []).length, 678);
  assert.equal(profiles.flatMap(p => p.redirects ?? []).length, 113);
});

test('PPDB source claims never override more current data or promote conflicting identities', () => {
  const current = { status: 'active', founded: 2005, color: '#123456', parliament: 10, qid: 'Q123' };
  const old = { id: 'old', status: 'Dissolved', established: '1985', color: '#abcdef', website: 'https://old.example/', logo: '/old.png' };
  const result = enrichFromPpdb(current, old);
  assert.deepEqual(result, { ...current, ppdb: old, sources: result.sources });
  const unrelated = enrichFromPpdb(current, { ...old, qid: 'Q456', name: 'Other group' });
  assert.equal(unrelated.englishName, undefined);
  assert.equal(unrelated.qid, 'Q123');
  assert.equal(profiles.find(p => p.id === 'ptCDU').references[0], 'https://en.wikipedia.org/wiki/Unitary_Democratic_Coalition');
});

test('reviewed PPDB dissolution conflicts are corrected or documented', () => {
  const doc = fs.readFileSync('docs/ppdb-dissolved-review.md', 'utf8');
  const [, corrected, open] = doc.split(/^## (?:Corrected records|Still active)$/m);
  const ids = text => [...text.matchAll(/^\| `([^`]+)`/gm)].map(m => m[1]);
  assert.equal(ids(corrected).length, 40);
  for (const id of ids(corrected)) {
    const party = catalog.lookup(id);
    assert.ok(['defunct', 'merged', 'inactive'].includes(party.status), id);
    assert.ok(partyCanBeSelected(party), id);
    assert.ok(!party.governmentRole && !party.parliamentaryRepresentation?.length, id);
    assert.ok(party.historicalEvents?.length, id);
    assert.ok(party.sources.some(s => /^2026-12-2[14]$/.test(s.checkedAt)), id);
  }
  const conflicts = profiles.filter(row => row.status === 'Dissolved' && row.target
    && catalog.lookup(row.target)?.status === 'active').map(row => row.target);
  assert.deepEqual(conflicts.sort(), ids(open).sort());
});
