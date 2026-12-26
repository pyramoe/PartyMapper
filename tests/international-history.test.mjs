import assert from 'node:assert/strict';
import test from 'node:test';
import { internationalDirectory } from '../web/internationals.js';
import { readData } from '../scripts/shared.mjs';
import { appCatalog } from './app-catalog.mjs';

const history = readData('international-history');
const catalog = appCatalog();
const registry = readData('internationals');
const { links, organizations } = internationalDirectory(catalog.parties.values(), registry, history, readData('international-roster-review'));

test('the archive has sourced records and no current tags or inheritance', () => {
  const ids = new Set(organizations.map(org => org.id));
  assert.equal(ids.size, organizations.length);
  for (const org of history.organizations) {
    assert.ok(['historical', 'dissolved'].includes(org.status), org.id);
    assert.ok(org.sources.length && org.name && org.type, org.id);
    assert.equal(org.inheritance, 'none');
  }
  for (const tie of history.relationships) {
    assert.equal(catalog.lookup(tie.party)?.id, tie.party);
    assert.ok(history.organizations.some(org => org.id === tie.international));
    assert.ok(tie.role && tie.checkedAt);
    assert.match(tie.url, /^https?:\/\//);
  }
  const bureau = links.filter(row => row.internationalId === 'cominform');
  assert.equal(bureau.length, 9);
  for (const row of bureau) assert.deepEqual(row.period, ['historical']);
  assert.ok(links.some(row => row.internationalId === 'comintern' && row.party === 'de-communist-party-of-germany'));
  assert.ok(!links.some(row => row.internationalId === 'comintern' && row.party === 'de-kpd'));
});

test('one pair keeps all observations and makes unsupported labels countable', () => {
  for (const row of links.filter(row => row.evidence.includes('Unverified label'))) {
    const [review] = row.observations;
    assert.ok(review.reason && review.url && review.checkedAt, row.party + '/' + row.internationalId);
  }
  const keys = new Set(links.map(row => row.internationalId + '/' + row.party));
  assert.equal(keys.size, links.length);
  assert.equal(links.find(row => row.internationalId === 'first-international' && row.party === 'de-sdap').observations.length, 2);
  for (const org of organizations) {
    const rows = links.filter(row => row.internationalId === org.id);
    assert.equal(org.linkedParties, rows.length);
    assert.equal(org.labelsOnly, rows.filter(row => row.evidence.includes('Unverified label')).length);
  }
  assert.ok(links.find(row => row.party === 'af-isisk' && row.internationalId === 'islamic-state').aliases.includes('Daesh'));
  assert.ok(links.find(row => row.party === 'de-cdu' && row.internationalId === 'epp').aliases.includes('Europäische Volkspartei'));
});

test('the follow-up review preserves the original 869 cases and qualifies the evidence', () => {
  const review = readData('international-roster-review');
  const byKey = new Map(links.map(row => [row.internationalId + '/' + row.party, row]));
  let reviewed = 0, missing = 0;
  for (const { international, unresolved } of review.groups) {
    for (const group of unresolved) for (const party of group.parties) {
      const row = byKey.get(international + '/' + party);
      assert.ok(row, international + '/' + party);
      const [tie] = row.observations;
      if (tie.evidence === 'Unverified label') {
        missing++;
        assert.equal(tie.reason, group.reason);
        continue;
      }
      reviewed++;
      assert.equal(tie.earlierReview.reason, group.reason);
      assert.equal(tie.earlierReview.url, group.url);
      assert.ok(tie.url && tie.note && tie.sourceType && tie.role && tie.checkedAt);
      if (tie.relatedParty) {
        assert.equal(tie.evidence, 'Indirect');
        assert.ok(byKey.has(international + '/' + tie.relatedParty));
      }
      if (tie.role === 'Eligible to attend' || tie.role === 'Country map listing only') {
        assert.equal(tie.evidence, 'Uncertain');
        assert.equal(tie.relationship, 'uncertain');
      }
    }
  }
  assert.equal(reviewed + missing, 869);
  assert.ok(reviewed >= 468);
  assert.deepEqual(byKey.get('si/gp-ps').evidence, ['Indirect']);
  assert.deepEqual(byKey.get('icapp/af-jamiat').evidence, ['Uncertain']);
  assert.deepEqual(byKey.get('odca/pa-alianza').relationship, ['member']);
  assert.deepEqual(byKey.get('li/pa-national-liberal-party').period, ['historical']);
});

test('each international has a catalog connection and a date or documented date gap', () => {
  for (const org of organizations) {
    assert.ok(org.linkedParties > 0, org.id);
    assert.ok(org.founded || (org.foundingNote && org.sources.length), org.id);
  }
  const get = id => organizations.find(org => org.id === id);
  assert.equal(get('white-international').founded, '1920');
  assert.equal(get('sipdic').founded, '1925');
  assert.notEqual(get('white-international').qid, get('sipdic').qid);
  assert.ok(links.some(row => row.internationalId === 'sipdic' && row.party === 'cz-kdu-csl'));
  assert.ok(!links.some(row => row.internationalId === 'white-international' && row.party === 'cz-kdu-csl'));
  assert.deepEqual(links.find(row => row.internationalId === 'sipdic' && row.party === 'de-bvp').relationship, ['attendance']);
});
