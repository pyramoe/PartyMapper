import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { preferredLogo } from '../web/logo-style.js';
import { visibleTerritories } from '../web/map.js';
import { partyCanBeAutofilled, partyIsAvailable, searchParty } from '../web/parties.js';
import { crossBorderBoundaries } from '../web/region-boundaries.js';
import { assignRegionalParty, mergeCatalog, normalizeMap } from '../web/state.js';
import { transnationalPartyKey, transnationalRecords } from '../web/transnational.js';

const load = async name => JSON.parse(await readFile(new URL(`../data/${name}.json`, import.meta.url)));
const [groups, geography, logos, imported, ...curated] = await Promise.all([
  'transnational-parties', 'geography', 'logo-index', 'parties', 'territory-parties',
  'north-america-parties', 'world-parties', 'curated-left', 'listed-parties',
].map(load));
const records = transnationalRecords(groups, [...imported, ...curated.flat()]);
const catalog = (overrides = {}) => mergeCatalog(imported, [...curated.flat(), ...records], overrides, {}, logos);
const { parties, lookup } = catalog();
const countries = new Map(geography.countries.map(country => [country.id, { ...country, country: country.id }]));
const territories = new Map([...countries, ...geography.countries.flatMap(country =>
  country.regions.map(region => [region.id, { ...region, country: country.id }]))]);

test('CWI directory resolves to distinct current sections and the listed Russian supporters', () => {
  const expected = [
    'at-socialist-offensive', 'dz-eyet', 'cl-sr', 'gb-socialist-party-england-and-wales',
    'fi-cwi', 'fr-gr', 'de-sol', 'in-nsa', 'ie-militant-left', 'gb-nir-militant-left',
    'jp-cwi', 'my-sa', 'ng-dsm', 'ro-labour-militants', 'ru-cwi', 'gb-sps', 'za-mwp',
    'lk-usp', 'us-isg',
  ];
  const current = [...parties.values()].filter(p => p.status === 'active' &&
    p.internationalAffiliations?.includes("CWI / Committee for a Workers' International"));
  assert.deepEqual(current.map(p => p.id).sort(), expected.sort());
  for (const p of current) {
    assert.ok(p.sources.some(s => s.url === 'https://www.socialistworld.net/sections-of-cwi/'), p.id);
    if (p.id !== 'fi-cwi') assert.match(p.website, /^https:\/\//, p.id);
    if (!['dz-eyet', 'fi-cwi', 'jp-cwi', 'ru-cwi'].includes(p.id)) {
      assert.match(p.logo, /^\/data\/logos\//, p.id);
      assert.ok(logos[p.id].license && logos[p.id].logoSource, p.id);
    }
  }
  assert.equal(new URL(lookup('lk-usp').website).hostname, 'www.lankasocialist.net');
  assert.equal(new URL(lookup('za-mwp').website).hostname, 'marxistworkersparty.net');
  for (const [region, id] of Object.entries({
    'GB-SCT': 'gb-sps', 'GB-NIR': 'gb-nir-militant-left',
    ...Object.fromEntries(['GB-DEV', 'GB-DS', 'GB-E', 'GB-EM', 'GB-GSW', 'GB-LND', 'GB-NLN', 'GB-NW', 'GB-SE', 'GB-WM', 'GB-WLS']
      .map(code => [code, 'gb-socialist-party-england-and-wales'])),
  })) {
    assert.deepEqual(current.filter(p => p.country === 'GB' && partyIsAvailable(p, territories.get(region)))
      .map(p => p.id), [id]);
  }
});

test('Socialist Movement Pakistan retains its own identity within the historical CWI', () => {
  const smp = lookup('pk-smp');
  assert.equal(smp.country, 'PK');
  assert.equal(smp.founded, '2004');
  assert.deepEqual(smp.internationalAffiliations, ["CWI / Committee for a Workers' International"]);
  assert.notEqual(smp.qid, 'Q158073');
  assert.notEqual(smp.logo, logos['cl-sr'].logo);
  assert.ok(!smp.wikipedia?.includes('https://en.wikipedia.org/wiki/Socialist_Movement_Pakistan'));
  assert.doesNotMatch(smp.website ?? '', /socialistworld\.net/);
});

test('bundled transnational entries resolve to the intended selectable ballot and shared branding', () => {
  assert.ok(groups.every(group => !group.id.startsWith('eu-')));
  for (const group of groups) {
    const key = `transnational:${group.id}`;
    assert.ok(group.members.length && group.sources.length, key);
    if (['prm', 'aap'].includes(group.id)) {
      // Neither has a dedicated Wikipedia article. Check the historical source directly.
      assert.ok(group.sources.some(s => s.url.startsWith('https://www.vob.org/wp-content/uploads/BOOKS/book_127.pdf#page=')), key);
    } else assert.ok(group.wikipedia, key);
    if (group.logoId) assert.ok(logos[group.logoId]?.logo, group.logoId);
    for (const member of group.members) {
      const id = typeof member === 'string' ? member : member.id;
      const party = lookup(id);
      if (group.id === 'ndfloag') assert.equal(party.status, 'merged', id);
      else if (group.transnationalScope === 'Historical footprint' || id === 'sy-syrian-baath') assert.equal(party.status, 'defunct', id);
      else assert.notEqual(party.status, 'defunct', id);
      assert.equal(transnationalPartyKey(party), key, id);
      assert.equal(party.color, group.color, id);
      if (group.logoId) assert.equal(party.logo, logos[group.logoId].logo, id);
      const country = countries.get(party.country);
      if (country) {
        const scope = party.regions.length
          ? country.regions.find(region => party.regions.includes(region.id))
          : country;
        assert.ok(scope, id);
        assert.ok(partyIsAvailable(party, { ...scope, country: country.id }), id);
      }
    }
  }
  assert.notEqual(transnationalPartyKey(lookup('jo-jasbp')), transnationalPartyKey(lookup('jo-abpp')));
  assert.notEqual(transnationalPartyKey(lookup('at-fpo')), transnationalPartyKey(lookup('epm-it-freiheitl')));
  for (const id of ['sy-baath', 'hn-prtc', 'az-adalat-1917', 'mc-pcf-1944', 'cv-paigc',
    'pk-smp', 'pk-lpp', 'pk-wpp', 'pk-nwp', 'pk-psp', 'pk-cmkp']) {
    const party = lookup(id);
    assert.equal(party.status, 'defunct', id);
    assert.ok(partyIsAvailable(party, countries.get(party.country)), id);
    assert.ok(!party.autofillMapCoverage, id);
  }
  assert.ok(!partyIsAvailable(lookup('fr-cdc-66'), territories.get('FR-64')));
  for (const id of ['md-aur', 'pmr-ldpr', 'me-sda', 'hr-serbian-radical-party', 'ba-serbian-radical-party', 'mk-serbian-radical-party']) {
    assert.equal(lookup(id).status, 'inactive', id);
    assert.ok(!lookup(id).autofillMapCoverage, id);
  }
  assert.ok(!partyIsAvailable(lookup('fr-pnv'), { id: 'FR-NAQ', country: 'FR' }));
  for (const id of ['GB-DEV', 'GB-DS', 'GB-E', 'GB-EM', 'GB-GSW', 'GB-LND', 'GB-NLN', 'GB-NW', 'GB-SE', 'GB-WM']) {
    assert.ok(!partyIsAvailable(lookup('epm-gb-aontu'), territories.get(id)), id);
  }
});

test('Gulf movements have one historical choice per documented country and share names and art', () => {
  for (const [slug, scope, query] of [
    ['pfloag', 'AE BH KW OM QA', 'الجبهة الشعبية لتحرير عمان والخليج العربي'],
    ['prm', 'AE BH KW OM QA', 'Popular Revolutionary Movement in Oman and the Arab Gulf'],
    ['ndfloag', 'AE BH KW OM QA', 'National Democratic Front for the Liberation of Oman and the Arab Gulf'],
    ['pflo', 'AE OM', 'الجبهة الشعبية الديمقراطية العمانية'],
    ['aap', 'AE OM', 'ALPO'],
  ]) {
    const home = lookup('om-' + slug);
    const members = [...parties.values()].filter(p => transnationalPartyKey(p) === 'transnational:' + slug);
    assert.deepEqual(members.map(p => p.country).sort(), scope.split(' '), slug);
    for (const [code, territory] of countries) {
      const expected = scope.split(' ').includes(code) ? [code.toLowerCase() + '-' + slug] : [];
      assert.deepEqual(members.filter(p => partyIsAvailable(p, territory)).map(p => p.id), expected, slug + ' in ' + code);
    }
    for (const p of members) {
      assert.deepEqual(p.relatedTerritories.slice().sort(), scope.split(' ').filter(code => code !== p.country));
      assert.ok(!partyCanBeAutofilled(p) && p.manualSelectable, p.id);
      assert.ok(searchParty(p, query) && searchParty(p, p.transliteration), p.id);
      assert.ok(p.founded && p.leader && p.historicalEvents.length && p.sources.length, p.id);
      assert.ok(p.ideologies.includes('Marxism–Leninism'), p.id);
      if (slug !== 'prm') {
        assert.match(preferredLogo(p), /^\/data\/logos\//);
        assert.equal(preferredLogo(p), logos[home.id].logo);
        assert.deepEqual(p.logoVariants, home.logoVariants);
      }
    }
  }
  assert.equal(lookup('om-pfloag').format, 'svg');
  assert.equal(lookup('om-pflo').format, 'png');
  const bahrain = lookup('bh-nlfb');
  assert.notEqual(preferredLogo(bahrain), bahrain.previousArtwork.logo);
  assert.ok(!bahrain.logoVariants.some(v => v.src === bahrain.previousArtwork.logo));
  for (const id of ['om-fld', 'bh-popular-front-for-the-liberation-of-bahrain', 'kw-pup', 'sa-cpsa']) {
    const p = lookup(id);
    assert.ok(preferredLogo(p) && p.logoSource && p.license, id);
    assert.deepEqual([...countries].filter(([, t]) => partyIsAvailable(p, t)).map(([code]) => code), [p.country]);
  }
});

test('the Wikipedia country and area list is selectable for each covered organization', () => {
  // Current section of oldid 1381656283. Related independent parties have their own IDs.
  const rows = [
    ['aur aur-moldova', 'RO MD'],
    ['american-communist-party', 'US CA'],
    ['arf', 'AM LB IR'],
    ['baath-iraqi', 'DZ BH EG IQ JO KW LB LY MR PS EH SD SY TN YE'],
    ['baath-syrian', 'BH IQ JO LB PS EH SD SY TN YE'],
    ['pnv', 'ES-PV FR-64'],
    ['hdz', 'HR BA-BIH'],
    ['eff namibia-eff eswatini-eff lesotho-eff', 'ZA NA SZ LS'],
    ['endavant', 'ES-CT FR-66'],
    ['mera25', 'GR DE IT SE NL'],
    ['eusko-alkartasuna', 'ES-PV FR-64'],
    ['forum-for-democracy', 'NL BE-VLG'],
    ['fpo die-freiheitlichen', 'AT IT-BZ'],
    ['jamaat-pakistan jamaat-india jamaat-bangladesh', 'PK IN BD'],
    ['ldpr ldpb', 'RU BY MD-PMR'],
    ['sda', 'BA RS-W XK MK ME'],
    ['ramgavar', 'AM LB'],
    ['erc', 'ES-CT FR-66'],
    ['serbian-progressive', 'RS MK BA-SRP'],
    ['serbian-radical', 'RS ME HR BA-SRP MK'],
    ['hunchak', 'AM LB'],
    ['sortu', 'ES-PV FR-64'],
    ['ssnp', 'SY LB'],
    ['vetevendosje', 'XK MK'],
    ['volt', 'AL AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE CH UA GB'],
    ...'aontu cpi irsp irish-militant-left people-before-profit rnu saoradh sinn-fein irish-swn workers-party-ireland'
      .split(' ').map(id => [id, 'IE GB-NIR']),
  ];
  const getBranches = ids => records.filter(party => ids.split(' ').some(id => party.transnationalId === `transnational:${id}`)).map(party => lookup(party.id));
  for (const [ids, areas] of rows) {
    const branches = getBranches(ids);
    for (const area of areas.split(' ')) {
      assert.ok(territories.has(area), area);
      assert.ok(branches.some(party => partyIsAvailable(party, territories.get(area))), `${ids} in ${area}`);
    }
    if (ids.startsWith('baath-')) {
      for (const party of branches) {
        assert.equal(party.autofillMapCoverage, party.id !== 'sy-syrian-baath', party.id);
      }
      assert.deepEqual(branches.map(party => party.country).sort(), areas.split(' ').sort(), ids);
    }
  }
  for (const id of ['hizb-ut-tahrir', 'progressive-labor-party']) {
    const branches = getBranches(id);
    for (const [area, territory] of territories) {
      assert.ok(branches.some(party => partyIsAvailable(party, territory)), `${id} in ${area}`);
    }
  }
  assert.notEqual(lookup('eh-iraqi-baath').logo, lookup('eh-syrian-baath').logo);
  assert.notEqual(lookup('eh-iraqi-baath').color, lookup('eh-syrian-baath').color);
});

test('adjacent real catalog branches share a map area and branding overrides', () => {
  const config = normalizeMap({ selections: { US: 'us-acp', CA: 'ca-american-communist-party' } });
  assignRegionalParty(config, 'ES', ['ES-PV'], 'es-pnv', true);
  assignRegionalParty(config, 'FR', ['FR-64'], 'fr-pnv', true);
  const { joins, markerGroups } = crossBorderBoundaries(visibleTerritories(geography, config), {
    partyKey: id => transnationalPartyKey(lookup(id)),
    fillOf: unit => lookup(unit.partyId)?.color,
  });
  for (const [ids, color] of [[['CA', 'US'], '#9E1B32'], [['ES-PV', 'FR-64'], '#4AAE4A']]) {
    assert.ok(joins.some(join => join.fill === color));
    assert.ok([...markerGroups.values()].some(group => group.members.map(member => member.id).sort().join() === ids.join()));
  }
  const override = { color: '#123456', logo: null };
  const edited = catalog({ 'transnational:pnv': override }).lookup;
  for (const id of ['es-pnv', 'fr-pnv']) {
    assert.equal(edited(id).color, override.color);
    assert.equal(edited(id).logo, null);
    assert.equal(edited(id).country, parties.get(id).country);
  }
});

test('maps saved before the French departments split carry their regional choices and styles forward once', () => {
  const old = normalizeMap({
    selections: { 'FR-NAQ': 'fr-poc', 'FR-OCC': 'fr-uc' },
    nationalScopes: { FR: ['FR-NAQ', 'FR-OCC'] },
    styles: { 'FR-NAQ': { color: '#123456' } },
  });
  assert.deepEqual(new Set(old.nationalScopes.FR), new Set([
    '24','33','40','47','19','23','87','16','17','79','86','09','11','12','30','31','32','34','48','46','65','81','82','64','66',
  ].map(code => 'FR-' + code)));
  assert.equal(old.selections['FR-64'], 'fr-poc');
  assert.equal(old.selections['FR-66'], 'fr-uc');
  assert.equal(old.styles['FR-64'].color, '#123456');
  delete old.selections['FR-64'];
  assert.equal(normalizeMap(old).selections['FR-64'], undefined);
});
