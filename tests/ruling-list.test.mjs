import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, existsSync } from 'node:fs';
import { mergeCatalog } from '../web/state.js';
import { coalitionCatalog } from '../web/coalitions.js';
import { transnationalRecords } from '../web/transnational.js';
import { currentRoster } from '../web/ruling-list.js';
import { partyIsAvailable, searchParty } from '../web/parties.js';
import { readData } from '../scripts/shared.mjs';

const roster = readData('ruling-list');
const seed = readData('parties');
const curated = ['territory-parties', 'north-america-parties', 'world-parties', 'curated-left', 'listed-parties'].flatMap(readData);
const rows = [...curated, ...transnationalRecords(readData('transnational-parties'), [...seed, ...curated]),
  ...coalitionCatalog(seed, curated)];
const logos = readData('logo-index');
const catalog = mergeCatalog(seed, rows, {}, {}, logos, roster);

test('historical organizations retain selectable identities, evidence and offline artwork', () => {
  const ids = `
    sy-baath eg-ndp tn-rcd eg-fjp th-trt np-ncp-2018 ua-pr il-kadima th-mfp th-ppp-1998
    sy-hts fj-fijifirst mv-ppm gn-rpg tr-fp sk-ls-hzds es-ciu hk-dp pe-peru-posible gt-frg
    gt-pp gt-pan gn-pup hu-mdf hu-szdsz th-ffp ua-opzzh ec-pre bo-mir-nm gt-fcn
    hk-cp in-ljp lv-tp ke-ldp-2002 gt-gana co-primero es-udc es-pdecat tr-dtp tr-hadep
    nl-lpf kr-upp pk-apml mv-drp es-batasuna ie-pd jp-minna us-slp gt-lider rs-urs
    lv-lpp-lc nz-alliance-1991 nz-united-future md-sor-party it-fli cz-vv cz-dawn es-upyd pl-tr dk-cd
    fi-blue-reform se-nyd ec-prian ec-udc ec-mpd cl-pro pe-fim th-trc nz-progressive au-cdp
    au-conservatives hk-lsd hk-demosisto hk-civic-passion hk-neo kz-cpk ru-parnas ru-rsd us-iso us-labor-1996
    gb-respect gb-change-uk be-volksunie be-pp at-team-stronach nl-ln se-jl sk-ano si-zares pl-rop
    za-nadeco jp-pnp jp-npn kr-ckp tw-taip nz-internet us-americans-elect mx-psd au-amep gt-encuentro
    hu-jesz fr-batasuna
  `.trim().split(/\s+/);
  for (const id of ids) {
    const p = catalog.lookup(id);
    assert.equal(p?.id, id);
    assert.equal(p.status, 'defunct', id);
    assert.ok(partyIsAvailable(p, { country: p.country, id: p.regions[0] || p.country }), id);
    assert.ok(!p.governmentRole && !p.autofillMapCoverage, id);
    assert.ok(p.qid && p.founded && p.position && p.ideologies.length && p.historicalEvents.length, id);
    assert.ok(p.sources.length && p.wikipedia.some(url => url.startsWith('https://en.wikipedia.org/wiki/')), id);
    if (id !== 'us-slp') assert.ok(p.founded <= p.dissolved, id);
    assert.ok(logos[id].license && logos[id].logoSource, id);
    assert.equal(createHash('sha256').update(readFileSync('.' + p.logo)).digest('hex'), logos[id].sha256, id);
  }
  for (const id of ['nz-alliance', 'np-ncp', 'th-ppp', 'pe-pp', 'ke-ldp']) assert.equal(catalog.lookup(id).status, 'active', id);
  assert.equal(catalog.lookup('us-slp').dissolved, undefined);
  assert.equal(catalog.lookup('fj-fijifirst').dissolved, '2025-10-16');
  assert.ok(searchParty(catalog.lookup('gt-gana'), 'Crecer'));
  assert.ok(searchParty(catalog.lookup('pl-tr'), 'Palikot'));
  assert.ok(!partyIsAvailable(catalog.lookup('es-ciu'), { country:'ES', id:'ES-MD' }));
  assert.ok(!partyIsAvailable(catalog.lookup('fr-batasuna'), { country:'FR', id:'FR-IDF' }));
});

test('the ruling list resolves to sourced profiles and valid geography', () => {
  const geo = new Map(readData('geography').countries.map(c => [c.id, c]));
  const seen = new Set();
  for (const { id, url } of readData('profile-review').identityReview) {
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
  assert.equal(catalog.lookup('fj-fijifirst').status, 'defunct');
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

test('an outdated national roster entry gives way to the recorded role', () => {
  const rulingList = ['Spain · ruling', 'Asturias · ruling'];
  assert.deepEqual(currentRoster({ country: 'ES', governmentRole: 'main-opposition', rulingList }), ['Asturias · ruling']);
  assert.deepEqual(currentRoster({ country: 'ES', governmentRole: 'government', rulingList }), rulingList);
  assert.deepEqual(currentRoster({ country: 'ES', rulingList }), rulingList);
  assert.deepEqual(currentRoster({ country: 'ES' }), []);
});
