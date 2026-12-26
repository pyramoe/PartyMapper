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
