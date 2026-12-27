import test from 'node:test';
import assert from 'node:assert/strict';
import { newMap, effectiveParty, inheritedParty, subdivided, normalizeMap, mergeCatalog, regionalOverride, assignNationalParty, assignRegionalParty, removeRegionalOverride } from '../web/state.js';
import { transnationalPartyKey } from '../web/transnational.js';
import { searchParty, partyIsAvailable, isCommunistOrSocialist } from '../web/parties.js';
import { readData } from '../scripts/shared.mjs';

test('seminar history is searchable independently of current affiliations and map scope', () => {
  const curated = ['territory-parties', 'north-america-parties', 'world-parties', 'curated-left', 'listed-parties'].flatMap(readData);
  const catalog = mergeCatalog(readData('parties'), curated, {}, {}, readData('logo-index'));
  const event = 'International Communist Seminar';
  const roster = [...catalog.parties.values()].filter(p => p.historicalEvents?.some(e => e.includes(event)));
  assert.equal(roster.length, 55);
  const slf = roster.find(p => p.id === 'lt-slf');
  assert.equal(slf.status, 'defunct');
  assert.ok(searchParty(slf, "Lithuanian Socialist People's Front"));
  assert.ok(partyIsAvailable(slf, { country: 'LT', id: 'LT' }));
  for (const p of roster) {
    assert.ok(searchParty(p, event) && searchParty(p, 'ICS'), p.id);
    assert.ok(!p.internationalAffiliations?.some(name => name.includes(event)), p.id);
    assert.ok(p.wikipedia?.length && p.logo && p.sources.some(s => s.label?.includes(event)), p.id);
  }
  const geneva = catalog.lookup('ch-pcg');
  assert.ok(partyIsAvailable(geneva, { country: 'CH', id: 'CH-GE' }));
  assert.ok(!partyIsAvailable(geneva, { country: 'CH', id: 'CH-TI' }));
  assert.ok(searchParty(catalog.lookup('nl-ncpn'), 'Nieuwe Communistische Partij van Nederland'));
  assert.ok(searchParty(catalog.lookup('af-abadi'), 'حزب آبادی افغانستان'));
  assert.ok(searchParty(catalog.lookup('fr-pcrf'), 'URCF'));
});

test('bundled duplicate IDs resolve to the correct selectable parties', () => {
  const imported = [...readData('parties'), ...readData('review').filter(party => party.mergedInto)];
  const curated = ['territory-parties', 'north-america-parties', 'world-parties', 'curated-left', 'listed-parties'].flatMap(readData);
  const catalog = mergeCatalog(imported, curated, {}, {});
  const lfi = catalog.lookup('fr-lfi');
  assert.equal(catalog.lookup('fr-la-france-insoumise-new-popular-front'), lfi);
  assert.ok(lfi.aliases.includes('LFI-NFP'));
  const nfp = catalog.parties.get('fr-new-people-s-front');
  assert.equal(nfp.abbreviation, 'NFP');
  assert.equal(nfp.organizationType, 'Electoral alliance');
  for (const party of [...imported, ...curated].filter(party => party.mergedInto)) {
    assert.equal(catalog.lookup(party.id)?.id, party.mergedInto, party.id);
    assert.equal(catalog.parties.has(party.id), false, party.id);
  }

  const saved = normalizeMap({ selections: { NL: 'nl-pirate-party' } });
  const pirate = catalog.lookup(effectiveParty(saved, 'NL', 'NL'));
  assert.equal(pirate.id, 'nl-pirate-party-of-the-netherlands');
  assert.equal(pirate.website, 'https://piratenpartij.nl/');
  assert.equal(pirate.qid, 'Q1133908');

  for (const [country, nationalId] of Object.entries({
    DE: 'de-piraten', DK: 'dk-piratpartiet', GR: 'gr-pirate-party-of-greece', LU: 'lu-pplu',
    NO: 'no-pirate-party-of-norway', PL: 'pl-pirate-party-of-poland',
    RO: 'ro-romanian-pirate-party', SI: 'si-pir',
  })) {
    const oldId = country.toLowerCase() + '-pirate-party';
    const map = normalizeMap({ selections: { [country]: oldId } });
    const national = catalog.lookup(effectiveParty(map, country, country));
    assert.equal(national.id, nationalId);
    assert.equal(national.qid, imported.find(row => row.id === nationalId).qid);
    assert.ok(![...catalog.parties.values()].some(p => p.country === country && p.qid === 'Q3664326'));
  }
  assert.equal(catalog.lookup('dk-pirate-party').status, 'defunct');
  assert.equal(catalog.lookup('de-by-piraten').id, 'de-by-piraten');
  assert.equal(catalog.lookup('gb-pirate-party').id, 'gb-pirate-party');

  const ainar = catalog.lookup('epm-ge-ainar');
  assert.ok(partyIsAvailable(ainar, { id: 'GE-AB', country: 'GE', partyCountries: ['AB'] }));
  assert.equal(partyIsAvailable(ainar, { id: 'GE', country: 'GE' }), false);
  assert.notEqual(catalog.lookup('fr-npa-a'), catalog.lookup('fr-npa-r'));
});

test('regional overrides survive disabling subdivisions globally or per country', () => {
  const map = newMap();
  map.selections = { ES: 'es-pce', 'ES-CT': 'es-cup' };
  assert.equal(effectiveParty(map, 'ES-CT', 'ES'), 'es-pce');
  map.mode = 'regional';
  assert.equal(effectiveParty(map, 'ES-CT', 'ES'), 'es-cup');
  assert.equal(effectiveParty(map, 'ES-GA', 'ES'), 'es-pce');
  map.mode = 'custom';
  assert.equal(effectiveParty(map, 'ES-CT', 'ES'), 'es-pce');
  map.subdivisions.ES = true;
  assert.equal(subdivided(map, 'ES'), true);
  assert.equal(subdivided(map, 'FR'), false);
  assert.equal(effectiveParty(map, 'ES-CT', 'ES'), 'es-cup');
  delete map.selections['ES-CT'];
  assert.equal(inheritedParty(map, 'ES-CT', 'ES'), 'es-pce');
  assert.equal(effectiveParty(map, 'ES-CT', 'ES'), 'es-pce');
});

test('a direct regional pick preserves the national default and saved overrides', () => {
  const map = newMap();
  map.selections = { ES: 'es-pce', 'ES-GA': 'es-bng' };
  assignRegionalParty(map, 'ES', ['ES-CT'], 'es-cup');
  assert.equal(map.mode, 'national');
  assert.deepEqual(map.nationalScopes.ES, ['ES-CT']);
  assert.equal(effectiveParty(map, 'ES-GA', 'ES'), 'es-pce');
  assert.equal(regionalOverride(map, 'ES-GA', 'ES'), 'es-bng');
  assert.equal(effectiveParty(map, 'ES-CT', 'ES'), 'es-cup');
  assignNationalParty(map, 'ES', 'es-psoe');
  assert.equal(effectiveParty(map, 'ES-CT', 'ES'), 'es-cup');
  removeRegionalOverride(map, 'ES-CT', 'ES');
  assert.equal(effectiveParty(map, 'ES-CT', 'ES'), 'es-psoe');
  assert.deepEqual(map.nationalScopes, {});
});

test('editing older regional picks preserves the regions already covered', () => {
  const map = normalizeMap({ mode: 'regional', selections: { ES: 'es-cup' },
    nationalScopes: { ES: ['ES-CT', 'ES-VC'] } });
  assert.equal(regionalOverride(map, 'ES-CT', 'ES'), 'es-cup');
  assignRegionalParty(map, 'ES', ['ES-CT'], 'es-pce');
  assert.equal(effectiveParty(map, 'ES-VC', 'ES'), 'es-cup');
  assert.equal(effectiveParty(map, 'ES-GA', 'ES'), undefined);
  assignNationalParty(map, 'ES', 'es-psoe');
  removeRegionalOverride(map, 'ES-CT', 'ES');
  assert.equal(effectiveParty(map, 'ES-CT', 'ES'), 'es-psoe');
  assert.equal(effectiveParty(map, 'ES-VC', 'ES'), 'es-cup');
});

test('native text and party aliases are searchable across accents', () => {
  const party = { nativeName: 'Lëvizja Bashkë', aliases: ['Bashkë'], abbreviation: 'LB', ideologies: ['Democratic socialism'] };
  for (const name of ['levizja bashke', 'BASHKË', 'lb']) assert.equal(searchParty(party, name), true);
  assert.equal(searchParty(party, 'other'), false);
  assert.equal(isCommunistOrSocialist(party), true);
});

test('selectable parties match regional and verified activity constraints', () => {
  const p = { country: 'ES', regions: ['ES-CT'], status: 'active' };
  assert.equal(partyIsAvailable(p, { id: 'ES', country: 'ES' }), false);
  assert.equal(partyIsAvailable(p, { id: 'ES-CT', country: 'ES' }), true);
  assert.equal(partyIsAvailable(p, { id: 'ES-GA', country: 'ES' }), false);
  assert.equal(partyIsAvailable({ ...p, status: 'defunct' }, { id: 'ES-CT', country: 'ES' }), false);
});

test('updates preserve overrides, custom parties, and stable alias resolution', () => {
  const official = { id: 'se-dummy', qid: 'Q123', country: 'SE', nativeName: 'Example', color: '#ffffff', status: 'active' };
  const duplicate = { ...official, id: 'se-alias', nativeName: 'Example party' };
  const custom = { 'custom-id': { nativeName: 'Custom test', status: 'active' } };
  const overrides = { 'se-dummy': { color: '#222222' } };
  const before = mergeCatalog([official], [duplicate], overrides, custom);
  const after = mergeCatalog([{ ...official, status: 'defunct' }], [], overrides, custom);
  assert.equal(before.lookup('se-alias').id, official.id);
  assert.equal(after.lookup(official.id).status, 'defunct');
  assert.equal(after.lookup(official.id).color, '#222222');
  assert.equal(after.lookup('custom-id').nativeName, 'Custom test');
});

test('a bundled Labour branch merge keeps saved selections and national metadata', () => {
  const labour = { id: 'gb-lab', country: 'GB', nativeName: 'Labour', regions: [], status: 'active' };
  const source = { url: 'https://scottishlabour.org.uk/' };
  const branch = { ...labour, id: 'epm-gb-slab', nativeName: 'Scottish Labour', regions: ['GB-SCT'],
    mergedInto: labour.id, sources: [source] };
  const logo = '/data/logos/national.svg';
  const catalog = mergeCatalog([branch, labour], [], { [branch.id]: { nativeName: 'Local branch edit' } }, {}, {
    [labour.id]: { logo }, [branch.id]: { logo: '/data/logos/scottish.svg' },
  });
  const map = normalizeMap({ mode: 'regional', selections: { 'GB-SCT': branch.id } });
  const selected = catalog.lookup(effectiveParty(map, 'GB-SCT', 'GB'));
  assert.equal(catalog.parties.size, 1);
  assert.equal(selected, catalog.lookup(labour.id));
  assert.equal(selected.nativeName, 'Labour');
  assert.equal(selected.logo, logo);
  assert.deepEqual(selected.sources, [source]);
  assert.ok(partyIsAvailable(selected, { id: 'GB-WLS', country: 'GB' }));
  assert.ok(searchParty(selected, 'Scottish Labour'));
});

test('portable map validation preserves selections and clamps export dimensions', () => {
  const map = normalizeMap({ mode: 'custom', selections: { ES: 'es-pce', 'ES-CT': 'es-cup', bad: 6 }, styles: { ES: { color: 'x', label: 'Spain' } }, settings: { width: 9000, legendGroup: 'x' } });
  assert.deepEqual(map.selections, { ES: 'es-pce', 'ES-CT': 'es-cup' });
  assert.deepEqual(map.styles, { ES: { label: 'Spain' } });
  assert.equal(map.settings.width, 8192);
  assert.equal(map.settings.legendGroup, 'country');
  assert.equal(map.settings.declutter, true);
  assert.equal(normalizeMap({ selections: {}, settings: { declutter: false } }).settings.declutter, false);
  assert.equal(normalizeMap({ selections: {}, settings: { declutter: 'false' } }).settings.declutter, true);
});

test('separate-territory parties merge across parent-region and territory-code records', () => {
  const imported = [
    { id: 'dk-fo-f', country: 'DK', regions: ['DK-FO'], nativeName: 'Fólkaflokkurin', qid: 'Q932342', status: 'active' },
    { id: 'cy-nc-dp', country: 'CY', regions: ['CY-NC'], nativeName: 'Demokrat Parti', status: 'active' },
  ];
  const territory = [
    { id: 'fo-folkaflokkurin', country: 'FO', regions: [], nativeName: 'Fólkaflokkurin', qid: 'Q932342', status: 'active' },
    { id: 'nc-dp', country: 'NC', regions: [], nativeName: 'Demokrat Parti', status: 'active' },
  ];
  const merged = mergeCatalog(imported, territory, {}, {}, { 'fo-folkaflokkurin': { logo: '/data/logos/fo.svg' } });
  assert.equal(merged.parties.size, 2);
  assert.equal(merged.lookup('fo-folkaflokkurin').id, 'dk-fo-f');
  assert.equal(merged.lookup('dk-fo-f').logo, '/data/logos/fo.svg');
  assert.equal(merged.lookup('nc-dp').id, 'cy-nc-dp');
});

test('same-country namesake records never shrink regional availability when merged', () => {
  const merged = mergeCatalog([
    { id: 'be-ps', country: 'BE', regions: ['BE-WAL', 'BE-BRU'], nativeName: 'Parti Socialiste', status: 'active' },
    { id: 'be-ps-de', country: 'BE', regions: ['BE-DE'], nativeName: 'Parti Socialiste', status: 'active' },
    { id: 'be-x', country: 'BE', regions: [], nativeName: 'Nationwide', status: 'active' },
    { id: 'be-x2', country: 'BE', regions: ['BE-VLG'], nativeName: 'Nationwide', status: 'active' },
  ], [], {}, {});
  assert.deepEqual(merged.lookup('be-ps-de').regions, ['BE-WAL', 'BE-BRU', 'BE-DE']);
  assert.deepEqual(merged.lookup('be-x2').regions, []);
});

test('distinctOrganization keeps independent parties with shared names or Wikidata QIDs separate', () => {
  const merged = mergeCatalog([], [
    {
      id: 'it-icp-programma-comunista',
      country: 'IT',
      nativeName: 'Partito Comunista Internazionale',
      englishName: 'International Communist Party (Il Programma Comunista)',
      qid: 'Q180435',
      distinctOrganization: true,
      transnationalId: 'transnational:icp-programma-comunista',
      status: 'active',
    },
    {
      id: 'it-icp-il-comunista',
      country: 'IT',
      nativeName: 'Partito Comunista Internazionale',
      englishName: 'International Communist Party (Il Comunista)',
      qid: 'Q180435',
      distinctOrganization: true,
      transnationalId: 'transnational:icp-il-comunista',
      status: 'active',
    },
    {
      id: 'fr-icp-le-proletaire',
      country: 'FR',
      nativeName: 'Parti communiste international (Le Prolétaire)',
      englishName: 'International Communist Party (Le Prolétaire)',
      qid: 'Q180435',
      distinctOrganization: true,
      transnationalId: 'transnational:icp-il-comunista',
      status: 'active',
    },
  ], {}, {});
  assert.equal(merged.parties.size, 3);
  assert.equal(merged.lookup('it-icp-programma-comunista').id, 'it-icp-programma-comunista');
  assert.equal(merged.lookup('it-icp-il-comunista').id, 'it-icp-il-comunista');
  assert.notEqual(
    transnationalPartyKey(merged.lookup('it-icp-programma-comunista')),
    transnationalPartyKey(merged.lookup('it-icp-il-comunista')),
  );
  assert.equal(
    transnationalPartyKey(merged.lookup('it-icp-il-comunista')),
    transnationalPartyKey(merged.lookup('fr-icp-le-proletaire')),
  );
});

test('single-identity multinational parties resolve to contiguous transnational keys', () => {
  assert.equal(
    transnationalPartyKey({ id: 'de-volt', nativeName: 'Volt Deutschland' }),
    transnationalPartyKey({ id: 'nl-volt', nativeName: 'Volt Nederland' }),
  );
  assert.equal(
    transnationalPartyKey({ id: 'gr-m25', nativeName: 'ΜέΡΑ25' }),
    transnationalPartyKey({ id: 'nl-mera25', nativeName: 'MERA25 Nederland' }),
  );
  assert.equal(
    transnationalPartyKey({ id: 'fr-icc', englishName: 'International Communist Current (France)', internationalAffiliations: ['ICC / International Communist Current'] }),
    transnationalPartyKey({ id: 'int-icc', transnationalId: 'transnational:icc' }),
  );
  assert.equal(
    transnationalPartyKey({ id: 'fr-ede', englishName: 'Europe–Democracy–Esperanto (France)', europeanAffiliations: ['EDE / Europe–Democracy–Esperanto'] }),
    transnationalPartyKey({ id: 'de-ede', englishName: 'Europe–Democracy–Esperanto (Germany)', europeanAffiliations: ['EDE / Europe–Democracy–Esperanto'] }),
  );
  assert.equal(
    transnationalPartyKey({ id: 'us-aaprp', englishName: "All-African People's Revolutionary Party", internationalAffiliations: ["A-APRP / All-African People's Revolutionary Party"] }),
    transnationalPartyKey({ id: 'gh-aaprp', englishName: "All-African People's Revolutionary Party (Ghana)", internationalAffiliations: ["A-APRP / All-African People's Revolutionary Party"] }),
  );
});
