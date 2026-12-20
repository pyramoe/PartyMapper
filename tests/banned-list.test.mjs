import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { rows } from '../scripts/catalog-coverage.mjs';
import { mergeCatalog } from '../web/state.js';
import { transnationalRecords } from '../web/transnational.js';
import { coalitionCatalog } from '../web/coalitions.js';
import { hasBanHistory, partyCanBeSelected } from '../web/parties.js';

const read = name => JSON.parse(readFileSync('data/' + name + '.json', 'utf8'));
const additions = transnationalRecords(read('transnational-parties'), rows);
const directory = mergeCatalog(rows, [...additions, ...coalitionCatalog(rows, [])],
  {}, {}, read('logo-index'), read('ruling-list'), read('europe-profiles'));

test('listed organizations retain offline artwork, attribution and picker access after merging', () => {
  const listed = [...directory.parties.values()].filter(p =>
    p.restrictionHistory?.source.endsWith('oldid=1391829092'));
  assert.equal(listed.length, 150);
  assert.equal(listed.filter(hasBanHistory).length, 149);
  for (const p of listed) {
    const { jurisdiction, period, type, source } = p.restrictionHistory;
    assert.equal(jurisdiction, p.country, p.id);
    assert.ok(period && type && p.historicalEvents.length, p.id);
    assert.ok(p.sources.some(s => s.url === source), p.id);
    assert.ok(partyCanBeSelected(p), p.id);
    assert.ok(p.wikipedia.length && p.logo && p.license && p.logoSource, p.id);
    assert.ok(readFileSync('.' + p.logo).length, p.id);
    if (p.wikipediaContext) assert.ok(p.wikipedia.includes(p.wikipediaContext), p.id);
  }
});

test('historical bans, proposals, separate identities and aliases stay distinguishable', () => {
  const { lookup } = directory;
  assert.ok(!hasBanHistory(lookup('jp-jcp')));
  assert.ok(hasBanHistory(lookup('de-spd')));
  assert.equal(lookup('de-spd').status, 'active');
  assert.equal(lookup('pt-christian-democratic-party').dissolved, '2004-08-20');
  assert.equal(lookup('ph-cpp').restrictionHistory.period, '1968 and 2020');
  assert.equal(lookup('bt-bhutan-tiger-force'), lookup('bt-cpb-mlm'));
  assert.equal(lookup('bt-cpb-mlm').status, 'underground');
  assert.notEqual(lookup('md-victorie-party'), lookup('md-victory'));
  assert.notEqual(lookup('tr-dp-1992'), lookup('tr-dp'));
  assert.notEqual(lookup('ru-fbk'), lookup('epm-ru-navalny'));
  assert.equal(lookup('th-mfp').restriction.date, '2024-08-07');
});
