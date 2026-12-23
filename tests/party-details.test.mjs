import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { mergeCatalog } from '../web/state.js';
import { readCity, readDetails, readLeader, readNames } from '../scripts/enrich-party-details.mjs';

const read = name => JSON.parse(readFileSync(new URL(`../data/${name}.json`, import.meta.url)));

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
  const chambers = read('parliaments');
  const regional = chambers.filter(chamber => chamber.region);
  assert.ok(regional.length > 200);
  for (const chamber of regional) assert.equal(chamber.level, 'regional', chamber.id);
  for (const { id, region } of read('parliament-corrections')) if (region) assert.equal(chambers.find(chamber => chamber.id === id).region, region, id);
  assert.equal(chambers.find(chamber => chamber.country === 'EU').seats, 720);
});
