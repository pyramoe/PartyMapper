import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { catalog } from '../scripts/catalog-coverage.mjs';
import { applyInternationals, internationalForLabel } from '../web/internationals.js';
import { searchParty } from '../web/parties.js';

const registry = JSON.parse(readFileSync('data/internationals.json', 'utf8'));
const REQUESTED = `imcwp rci icor wap fi-usfi isl cipoml ist iwl-fi cwi icc uit-ci ucp-cpsu ft-ci icl-maoist isa isp eca rcit icfi
  icl-fi uci cori-ci cpsu-2001 ict irl lfi corep cir crir cerci wsm iltt trci pathfinder fi-posadist ocrfi flti icfi-wrp ibt bt itc
  lcfi cofi nti-ci la-marx isa-r icp-programma icp-proletaire icp-el-comunista icp-partito icp-icp-org pel ela pi fsp ipa ilps ail
  ifa anarkismo`.split(/\s+/);
const affiliations = id => {
  const party = catalog.lookup(id);
  assert.ok(party, id);
  return [...(party.internationalAffiliations ?? []), ...(party.europeanAffiliations ?? [])];
};
const holds = (id, abbreviation) => affiliations(id).some(label => label === abbreviation || label.startsWith(abbreviation + ' / '));

test('requested internationals are registered with a link and at least one party', () => {
  assert.equal(REQUESTED.length, 61);
  const used = new Set([...catalog.parties.values()].flatMap(party =>
    [...(party.internationalAffiliations ?? []), ...(party.europeanAffiliations ?? [])]));
  for (const id of REQUESTED) {
    const entry = registry.find(item => item.id === id);
    assert.ok(entry, id);
    assert.ok(entry.website || entry.wikipedia, id);
    assert.ok(entry.rosterLabels.some(label => used.has(label)), id);
    for (const { url } of entry.sources) {
      assert.equal(url.split('(').length, url.split(')').length, url);
    }
  }
});

test('every affiliation label in the catalog has a registry record', () => {
  applyInternationals(new Map(), registry);
  // The Coalition for Revolution is a Nigerian coalition, not an international.
  const national = new Set(['CORE / Coalition for Revolution']);
  const missing = new Set([...catalog.parties.values()].flatMap(party =>
    [...(party.internationalAffiliations ?? []), ...(party.europeanAffiliations ?? [])])
    .filter(label => !national.has(label) && !internationalForLabel(label)));
  assert.deepEqual([...missing], []);
  for (const entry of registry.filter(item => !item.workbookId)) {
    assert.ok(entry.website || entry.wikipedia || entry.sources.length, entry.id);
    assert.equal(entry.inheritIdeologies, false, entry.id);
  }
});

test('member lists decide affiliation tags', () => {
  for (const [abbreviation, members, others] of [
    ['ECA', ['gr-kke', 'tr-tkp', 'de-kp'], ['epm-gr-kkeml', 'tr-socialist-liberation-party', 'de-dkp', 'ch-partito-comunista']],
    ['WAP', ['ca-partisan-qc', 'bh-wahdawi'], ['ca-qc-pq', 'gb-wpb', 'bh-nda']],
    ['ELA', ['pt-be'], ['gb-sf']],
    ['PI', ['si-l'], ['si-gs', 'si-sd', 'cz-levice']],
    ['FI', ['br-rs', 'mx-mspp', 'no-international-league'], ['pt-tu', 'lk-nssp']],
    ['IWL-FI', ['ru-poi', 'pk-mehnat-kash-tehreek'], ['us-socialist-core', 'hn-pst']],
    ['ICL-M', ['no-tf', 'tr-tkp-ml'], ['af-cmpa']],
    ['OCRFI', ['us-org-1083'], []],
    ['EPIL', ['epm-de-pdv', 'epm-nl-lp', 'es-libertarian-party'], []],
    ['NTP', ['fr-lfi', 'es-podemos', 'pt-be', 'se-v'], []],
    ['Second International (1889–1914)', ['de-spd', 'us-slp', 'epm-am-sdhp'], ['it-psi', 'lv-lsdsp', 'ca-spc']],
    ['LSI', ['de-spd', 'gb-lab', 'pl-jewish-labour-bund'], ['be-vooruit', 'ro-psd']],
    ['TSN', ['se-org-2974', 'cy-org-2975', 'pk-org-2976'], []],
    ['SAMAK', ['se-s', 'no-ap', 'dk-gl-s', 'ax-s'], []],
    ['SocDem AP', ['ph-akbayan', 'nz-lab'], []],
    ['WEP', ['de-odp'], ['al-pgj']],
  ]) {
    for (const id of members) assert.ok(holds(id, abbreviation), abbreviation + ' ' + id);
    for (const id of others) assert.ok(!holds(id, abbreviation), abbreviation + ' ' + id);
  }
});

test('affiliation labels resolve to registry links and alternative abbreviations', () => {
  applyInternationals(new Map(), registry);
  assert.equal(internationalForLabel('ECA / European Communist Action').website, 'https://www.eurcomact.org/');
  assert.equal(internationalForLabel('Unknown'), null);
  assert.ok(searchParty({ nativeName: 'X', internationalAffiliations: ['UIT-CI / International Workers\' Unity – Fourth International'] }, 'IWU-FI'));
});
