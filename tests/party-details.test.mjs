import test from 'node:test';
import assert from 'node:assert/strict';
import { mergeCatalog } from '../web/state.js';
import { readCity, readDetails, readLeader, readNames } from '../scripts/enrich-party-details.mjs';
import { readData } from '../scripts/shared.mjs';


test('infobox leaders keep their office and leave out past holders', () => {
  assert.equal(readLeader({ leader: '[[Ana Silva]]' }), 'Ana Silva');
  assert.equal(readLeader({ leader1_title: '[[Party chair|Chairperson]]', leader1_name: '{{ubl|[[Ana Silva]]|[[Jo Berg (politician)|Jo Berg]]}}' }), 'Ana Silva, Jo Berg (chairperson)');
  assert.equal(readLeader({ leader: "''[[Collective leadership]]''" }), null);
  assert.equal(readLeader({ leader1_title: 'Honorary president', leader1_name: 'Ana Silva' }), null);
  assert.deepEqual(readNames('Ana Silva <small>(2021–2022)</small><br>Jo Berg {{small|(acting)}}', 4), ['Jo Berg (acting)']);
});

test('headquarters give a city, not a street, region or country', () => {
  assert.equal(readCity('[[Docklands, Victoria|Docklands]], [[Melbourne]], [[Australia]]'), 'Melbourne');
  assert.equal(readCity('40, rue Monceau <br /> F-75008 Lyon'), 'Lyon');
  assert.equal(readCity('[[Kenya]]'), null);
});

test('an article about an ended party is reported as ended', () => {
  const page = { timestamp: '2026-12-01T00:00:00Z', text: '{{Infobox political party\n| leader = Ana Silva\n| membership = 1,250\n| membership_year = 2024\n| dissolved = 3 May 2021\n}}' };
  assert.equal(readDetails(page).ended, '3 May 2021');
  assert.deepEqual(readDetails(page).details.membership, { count: 1250, date: '2024' });
});

test('membership requires a reporting year after 2020, independent of article revision', () => {
  const voters = { timestamp: '2026-12-01', text: '{{Infobox political party\n| membership = 3,028<ref>Voter Registration Statistics</ref>\n| membership_year = 2026\n}}' };
  assert.equal(readDetails(voters).details.membership, null);
  for (const year of ['', '2020', '2021', '2027']) {
    const page = { timestamp: '2026-12-01', text: '{{Infobox political party\n| membership = 1,250\n| membership_year = ' + year + '\n}}' };
    assert.deepEqual(readDetails(page).details.membership, year === '2021' ? { count: 1250, date: year } : null);
  }
});

test('catalog membership has one recent dated count per organization', async () => {
  const { rows, catalog } = await import('../scripts/catalog-coverage.mjs');
  const ids = new Set();
  for (const { id, membership } of [...rows, ...Object.entries(readData('europe-profiles')).map(([id, p]) => ({ id, ...p.fields }))]) {
    if (!membership) continue;
    assert.ok(Number.isSafeInteger(membership.count) && membership.count > 0, id);
    assert.match(membership.date, /^20(?:2[1-9]|[3-9]\d)(?:-\d\d(?:-\d\d)?)?$/, id);
    const party = catalog.lookup(id);
    assert.ok(!ids.has(party.id), id);
    ids.add(party.id);
    assert.deepEqual(party.membership, membership, id);
  }
});

test('a later duplicate row does not erase seats or results', () => {
  const row = { country: 'XX', qid: 'Q1', nativeName: 'A' };
  const { parties } = mergeCatalog([], [
    { ...row, id: 'xx-a', results: [{ date: '2026-03-05', scope: 'national', seats: 17 }], parliamentaryRepresentation: [{ chamber: 'House', seats: 17 }] },
    { ...row, id: 'xx-b', nativeName: 'B', results: [{ date: '2022-01-01', scope: 'national', seats: 3 }], parliamentaryRepresentation: [] },
  ], {}, {});
  const party = parties.get('xx-a');
  assert.deepEqual(party.results.map(result => result.date).sort(), ['2022-01-01', '2026-03-05']);
  assert.equal(party.parliamentaryRepresentation[0].seats, 17);
});

test('regional legislatures and the European Parliament have seat charts', () => {
  const chambers = readData('parliaments');
  const regional = chambers.filter(chamber => chamber.region);
  assert.ok(regional.length > 200);
  for (const chamber of regional) assert.equal(chamber.level, 'regional', chamber.id);
  for (const { id, region } of readData('parliament-corrections')) if (region) assert.equal(chambers.find(chamber => chamber.id === id).region, region, id);
  assert.equal(chambers.find(chamber => chamber.country === 'EU').seats, 720);
});
