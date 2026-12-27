import test from 'node:test';
import assert from 'node:assert/strict';
import { rows, catalog, report } from '../scripts/catalog-coverage.mjs';
import { partyCanBeSelected, partyIsAvailable, searchParty } from '../web/parties.js';
import { normalizeMap } from '../web/state.js';
import { normalizeProfile } from '../scripts/normalize-catalog.mjs';
import { readData } from '../scripts/shared.mjs';

test('bundled party and transnational profiles use consistent field formats', () => {
  const groups = readData('transnational-parties');
  for (const row of [...rows, ...groups]) {
    assert.deepEqual(normalizeProfile(row), row, row.id + ' needs npm run normalize:catalog');
    for (const source of row.sources) assert.match(source.url, /^https?:\/\//i, row.id);
    for (const url of row.wikipedia ?? []) assert.match(url, /^https?:\/\/[a-z\d-]+\.wikipedia\.org\/(wiki|w)\//i, row.id);
  }
});

test('Egyptian profiles have searchable local names, history and evidence', () => {
  const parties = [...catalog.parties.values()].filter(p => p.country === 'EG');
  assert.ok(parties.length >= 106);
  for (const p of parties) {
    assert.ok(p.transliteration && searchParty(p, p.transliteration), p.id);
    assert.ok(p.historicalEvents?.length && p.sources.some(s => s.url?.startsWith('https://')), p.id);
  }
  assert.equal(catalog.lookup('eg-esp').qid, 'Q7551669');
  assert.equal(catalog.lookup('eg-iraqi-baath').qid, 'Q56063002');
  assert.equal(catalog.lookup('eg-ndp').dissolved, '2011-04-16');
  for (const id of ['eg-ndp', 'eg-current', 'eg-dfp', 'eg-ecp', 'eg-easp', 'eg-aeup', 'eg-fscp']) {
    const party = catalog.lookup(id);
    assert.notEqual(party.status, 'active', id);
    assert.ok(partyIsAvailable(party, {id:'EG', country:'EG'}), id);
  }
});

test('Egyptian election results separate elected seats, appointments and independent candidates', () => {
  const egypt = [...catalog.parties.values()].filter(p => p.country === 'EG');
  const entries = egypt.flatMap(p => p.results ?? []);
  const seats = date => entries.filter(r => r.date === date).reduce((sum,r) => sum + r.seats, 0);
  assert.equal(seats('2026-01-10'), 568 - 105); // Excludes elected independents.
  assert.equal(seats('2025-08-28'), 200);
  const nfp = catalog.lookup('eg-nfp');
  assert.equal(nfp.results.find(r => r.date === '2026-01-10').seats, 227);
  assert.equal(nfp.parliamentaryRepresentation.find(r => r.chamber === 'House of Representatives').seats, 231);
  for (const id of ['eg-epm', 'eg-strong-egypt', 'eg-bread-freedom', 'eg-beginning']) {
    assert.ok(!catalog.lookup(id).results.some(r => r.election.includes('2012 Egyptian presidential')), id);
  }
  for (const result of entries.filter(r => r.date === '2023-12-18')) {
    assert.equal(result.voteShare, Math.round(result.votes * 10000 / 44288361) / 100);
  }
});

test('normalization preserves evidence, date precision and mixed positions', () => {
  const source = { url: 'https://example.org/list', label: 'Directory', checkedAt: '2026-01-02' };
  const en = 'https://en.wikipedia.org/wiki/Example';
  const fr = 'https://fr.wikipedia.org/wiki/Exemple';
  const p = normalizeProfile({
    founded: 1985, position: 'Centre-left to left-wing', status: 'unverified',
    wikipedia: { fr, en }, website: fr, sources: [source, en],
    ideologies: ['Marxism-Leninism', 'Marxism–Leninism'],
  });
  assert.deepEqual(p, {
    founded: '1985', position: 'centre-left to left', status: 'unverified',
    wikipedia: [en, fr], sources: [source, { url: en }], ideologies: ['Marxism–Leninism', 'Communism', 'Marxism', 'Socialism'],
  });
  assert.deepEqual(normalizeProfile({ wikipedia: source.url, sources: [source] }), { sources: [source] });
  assert.deepEqual(normalizeProfile({ website: 'https://example.org/file.pdf' }),
    { sources: [{ url: 'https://example.org/file.pdf' }] });
  assert.deepEqual(normalizeProfile({ status: 'dissolved', governmentRole: 'extra-parliamentary', verifiedAt: '2026-12-23T00:00:00.000Z' }),
    { status: 'defunct', verifiedAt: '2026-12-23' });
  assert.deepEqual(normalizeProfile({ status: 'extra-parliamentary', organizationType: 'Political party in Spain' }),
    { status: 'unverified', organizationType: 'political party', governmentRole: 'extraparliamentary' });
});

test('statuses, roles and check dates use one vocabulary', () => {
  const statuses = new Set(['active', 'banned', 'exiled', 'underground', 'inactive', 'defunct', 'merged', 'uncertain', 'unverified']);
  const roles = new Set([undefined, 'main-government', 'government', 'support', 'main-opposition', 'opposition', 'extraparliamentary']);
  for (const party of new Set(catalog.parties.values())) {
    assert.ok(statuses.has(party.status), party.id + ' ' + party.status);
    assert.ok(roles.has(party.governmentRole), party.id + ' ' + party.governmentRole);
    if (party.verifiedAt) assert.match(party.verifiedAt, /^\d{4}-\d{2}-\d{2}$/, party.id);
  }
});

test('all bundled IDs resolve and regional codes exist under the correct parent', () => {
  const geo = readData('geography');
  const countryRegions = new Map(geo.countries.map(c => [c.id, new Set([...(c.regions ?? []), ...(c.assemblies ?? [])].map(r => r.id))]));
  for (const row of rows) {
    assert.ok(row.nativeName?.trim(), row.id);
    assert.ok(catalog.lookup(row.id), row.id);
    assert.equal(row.ideology, undefined, row.id);
    for (const code of [...(row.regions ?? []), ...(row.assemblies ?? [])]) assert.ok(countryRegions.get(row.country)?.has(code), row.id + ' ' + code);
    if (row.supplementOf) assert.equal(catalog.lookup(row.id), catalog.lookup(row.supplementOf), row.id);
  }
  assert.deepEqual(report, readData('catalog-coverage'), 'Refresh with node scripts/catalog-coverage.mjs');
});

test('Sint Maarten August 2024 results reconcile with the final count', () => {
  const results = [...catalog.parties.values()].filter(p => p.country === 'SX')
    .flatMap(p => p.results ?? []).filter(r => r.date === '2024-08-19');
  assert.equal(results.length, 9);
  assert.equal(results.reduce((sum, r) => sum + r.votes, 0), 13696);
  assert.equal(results.reduce((sum, r) => sum + r.seats, 0), 15);
  for (const result of results) {
    assert.match(result.source, /^https:\/\/www\.sintmaartengov\.org\/Election\/Documents\/Final/);
    assert.equal(result.voteShare, Math.round(result.votes * 10000 / 13696) / 100);
  }
});

test('vote shares use the denominator for the relevant ballot, including unlisted parties', () => {
  for (const [country, date, valid, seats, filter] of [
    ['AW', '2024-12-06', 55487, 21],
    ['BM', '2025-02-18', 24779, 36],
    ['PH', '2025-05-12', 39611775, 64, /party-list/i],
    ['ZA', '2024-05-29', 16077342, 400],
    ['BQ', '2023-03-15', 10232, 9, /Bonaire/],
    ['BQ', '2023-03-15', 1040, 5, /Saba/],
    ['BQ', '2023-03-15', 1759, 5, /Sint Eustatius/],
  ]) {
    const results = [...catalog.parties.values()].filter(p => p.country === country)
      .flatMap(p => p.results ?? []).filter(r => r.date === date && (!filter || filter.test(r.election)));
    assert.equal(results.reduce((sum, r) => sum + (r.seats ?? 0), 0), seats, country);
    const votes = results.reduce((sum, r) => sum + r.votes, 0);
    assert.ok(votes <= valid, country);
    if (country === 'AW') assert.equal(votes, valid);
    for (const r of results) {
      assert.equal(r.voteShare, Math.round(10000 * r.votes / valid) / 100, r.election);
      assert.match(r.source, /^https:\/\//);
    }
  }
});

test('shared lists count once and district votes stay separate from list votes', () => {
  for (const [country, date, valid, represented, count] of [
    ['HN', '2025-11-30', 20226745, 20226745, 5],
    ['NI', '2021-11-07', 2750181, 2750181, 6],
    ['KR', '2024-04-10', 28344519, 28090437, 27],
    ['GY', '2020-03-02', 460352, 458399, 8],
    ['GY', '2025-09-01', 438467, 438467, 6],
    ['PS', '2006-01-25', 990873, 983464, 9],
    ['VE', '2025-05-25', 6014183, 5832257, 4],
  ]) {
    const lists = new Map();
    let seats = 0;
    for (const party of catalog.parties.values()) {
      if (party.country !== country) continue;
      const row = party.results?.find(r => r.date === date);
      if (!row) continue;
      seats += row.seats ?? 0;
      if (party.id === 've-lapiz') {
        assert.equal(row.voteShare, undefined);
        continue;
      }
      const district = { 'ni-yatama': 2762291, 'kr-pp': 29234129 }[party.id];
      assert.equal(row.voteShare, Math.round(10000 * row.votes / (district ?? valid)) / 100, party.id);
      if (district) {
        assert.match(row.election, /constituency/);
        continue;
      }
      const key = row.electoralList ?? party.id;
      if (lists.has(key)) assert.equal(row.votes, lists.get(key), party.id);
      lists.set(key, row.votes);
    }
    assert.equal(lists.size, count, country);
    assert.equal([...lists.values()].reduce((a,b) => a+b, 0), represented, country);
    if (country === 'HN') assert.equal(seats, 128);
    if (country === 'NI') assert.equal(seats, 90);
  }
});

test('the Nepal joint list does not confer Ujyaalo identity or artwork', () => {
  const party = catalog.lookup('np-rastriya-pariwartan-party');
  assert.equal(party.status, 'unverified');
  assert.equal(party.qid, undefined);
  assert.equal(party.website, undefined);
  assert.equal(catalog.lookup('np-ujyaalo-nepal-party').qid, 'Q137049435');
  const logos = readData('logo-index');
  assert.equal(logos[party.id].logo, null);
  assert.equal(logos[party.id].previousArtwork.logo, logos['np-ujyaalo-nepal-party'].logo);
});

test('supplements preserve scope, verification and distinct local identities', () => {
  const party = catalog.lookup;
  assert.equal(party('gb-gi-gsd'), party('gi-gsd'));
  assert.equal(party('ca-pcq'), party('ca-qc-pcq'));
  assert.deepEqual(party('ca-pcq').regions, ['CA-QC']);
  assert.ok(party('ca-pcq').sourceNotes.length);
  assert.equal(party('rs-ks').nativeName, 'Komunisti Srbije');
  assert.equal(party('cu-plc').abbreviation, 'PLC-JM');
  assert.equal(party('cu-partido-liberal-de-cuba').status, 'exiled');
  assert.equal(party('sd-ssu').status, 'defunct');
  assert.notEqual(party('sd-ssu'), party('sd-ssdu'));
  assert.notEqual(party('td-uec'), party('td-prct'));
  assert.equal(partyIsAvailable(party('ca-nt-consensus'), {country:'CA', id:'CA-NU'}), false);
  assert.equal(party('lv-kds').status, 'unverified');
  assert.ok(party('lv-kds').ideologies.includes('Christian democracy'));
  const manual = report.unverified.filter(id => partyCanBeSelected(party(id)));
  assert.deepEqual(manual.filter(id => party(id).country === 'EG'), ['eg-30-june', 'eg-apm', 'eg-ecwp', 'eg-nasr-baladi', 'eg-national-liberal', 'eg-nubian', 'eg-reform', 'eg-udep']);
  // km-cnpac is on the owner's list, but no independent source for it was found.
  assert.ok(manual.includes('km-cnpac'));
  assert.equal(party('gb-mk').status, 'active');
  assert.equal(party('us-nabpp').status, 'merged');
  assert.equal(party('us-rnr').status, 'active');
  assert.equal(manual.filter(id => party(id).country !== 'EG').length, 43);
});

test('Zug uses a separate ballot and inherits old regional picks only once', () => {
  const alg = catalog.lookup('ch-al-zug');
  assert.equal(partyIsAvailable(alg, {country:'CH', id:'CH-ZG'}), true);
  for (const region of readData('geography').countries.find(c => c.id === 'CH').regions) {
    assert.equal(partyIsAvailable(alg, { ...region, country: 'CH' }), region.id === 'CH-ZG', region.id);
  }
  const map = normalizeMap({regionSchema:1, selections:{'CH-0':'ch-sp','FR-NAQ':'fr-poc'},
    nationalScopes:{CH:['CH-0']}, styles:{'CH-0':{color:'#112233'}}});
  assert.equal(map.selections['CH-ZG'], 'ch-sp');
  assert.equal(map.selections['FR-64'], undefined);
  assert.equal(map.styles['CH-ZG'].color, '#112233');
  const expected = 'VD VS BE FR SO NE JU BS BL AG ZH GL SH AR AI SG GR TG LU UR SZ NW ZG'.split(' ').map(code => 'CH-' + code);
  assert.deepEqual([...map.nationalScopes.CH].sort(), expected.sort());
  for (const id of expected) {
    assert.equal(map.selections[id], 'ch-sp', id);
    assert.equal(map.styles[id].color, '#112233', id);
  }
  delete map.selections['CH-ZG'];
  assert.equal(normalizeMap(map).selections['CH-ZG'], undefined);
});

test('profile corrections keep evidence separate from activity and historical picks', () => {
  const review = readData('profile-review');
  for (const row of review.identityReview) {
    const party = catalog.lookup(row.id);
    assert.ok(party, row.id);
    assert.notEqual(party.qid, row.url.match(/wiki\/(Q\d+)/)[1], row.id);
  }
  assert.equal(catalog.lookup('us-gpus').qid,'Q849158');
  assert.equal(catalog.lookup('sy-hts').status, 'defunct');
  assert.ok(partyCanBeSelected(catalog.lookup('sy-hts')));
  const restored = {
    defunct: ['eg-fjp', 'gt-fcn', 'gt-pan'],
    inactive: ['gt-semilla', 'gt-mlp', 'gt-phg', 'gt-podemos'],
    unverified: ['epm-ua-azov', 'epm-ua-budanov', 'epm-ua-fedorov', 'epm-ua-goncharenko',
      'epm-ua-prytula', 'epm-ua-usyk', 'epm-ua-zaluzhnyi'],
  };
  for (const [status, ids] of Object.entries(restored)) {
    for (const id of ids) {
      const party = catalog.lookup(id);
      assert.equal(party.status, status, id);
      assert.ok(partyIsAvailable(party, { id: party.country, country: party.country }), id);
      assert.ok(!party.mapSelectable && !party.autofillMapCoverage, id);
      assert.ok(!partyCanBeSelected({ ...party, archived: true }), id);
    }
  }
  assert.ok(catalog.lookup('gt-semilla').results.length);
  const registered = rows.filter(p=>p.country==='GT' && p.status==='active' &&
    p.sources?.some(s=>s.url?.endsWith('/LPP14122026.pdf')));
  assert.equal(new Set(registered.map(p=>catalog.lookup(p.id).id)).size,29);
});

test('restored profiles separate poll scenarios, national lists and presidential rounds', () => {
  const restored = [...catalog.parties.values()].filter(p =>
    (p.manualSelectable && p.country === 'UA' && p.status === 'unverified') ||
    ['gt-semilla', 'gt-mlp', 'gt-phg', 'gt-fcn', 'gt-pan', 'gt-podemos', 'eg-fjp', 'sy-hts'].includes(p.id));
  assert.equal(restored.length, 15);
  for (const p of restored) {
    assert.ok(p.coverageNote && p.aliases.length && p.sources.length, p.id);
    if (p.country === 'UA') {
      assert.match(p.nativeName, /^Партія /);
      assert.ok(searchParty(p, p.aliases[0]));
      assert.ok(!p.results?.length && !p.qid, p.id);
    }
    if (p.country === 'GT') {
      const result = p.results.find(r => r.date === '2023-06-25');
      assert.equal(result.voteShare, Math.round(result.votes * 10000 / 4172070) / 100);
      assert.equal(result.seats, p.id === 'gt-semilla' ? 23 : 0);
    }
  }
  assert.ok(searchParty(catalog.lookup('eg-fjp'), 'Hizb al-Hurriya'));
  assert.deepEqual(catalog.lookup('eg-fjp').results.filter(r => r.date.startsWith('2012-0') && r.seats == null)
    .map(r => r.voteShare), [51.73, 24.78]);
});

test('Belgian communist directory IDs resolve to the two post-2018 organizations', () => {
  const pcb = catalog.lookup('be-pcb');
  const regional = catalog.lookup('be-pc-wb');
  assert.equal(catalog.lookup('be-pcb-kpb'), pcb);
  assert.equal(catalog.lookup('be-cwb'), regional);
  assert.equal(pcb.qid, 'Q1789010');
  assert.equal(regional.qid, undefined);
  assert.equal(pcb.website, 'https://www.pcb-cpb.com/');
  // The live domain is parked, so the profile links an archived copy.
  assert.equal(regional.website, 'https://web.archive.org/web/20231220164906/https://communisteswalloniebruxelles.org/');
  assert.deepEqual(pcb.europeanAffiliations, []);
  assert.ok(regional.europeanAffiliations.includes('PEL / Party of the European Left'));
  assert.deepEqual(regional.internationalAffiliations, []);
  assert.equal(pcb.results.find(r => r.date === '2019-05-26').votes, 1626);
  assert.deepEqual(regional.results, []);
  for (const id of ['BE-WAL', 'BE-BRU', 'BE-VLG', 'BE-DE']) {
    assert.ok(partyIsAvailable(pcb, { country: 'BE', id }));
    assert.equal(partyIsAvailable(regional, { country: 'BE', id }), ['BE-WAL', 'BE-BRU'].includes(id));
  }
  const ppdb = readData('ppdb');
  assert.equal(ppdb.find(row => row.id === 'bePCBCPB').target, pcb.id);
});

test('regional and Sámi assemblies keep their parties in scope and count each list once', () => {
  const seats = (id, chamber) => catalog.lookup(id).parliamentaryRepresentation.find(r => r.chamber === chamber)?.seats;
  const total = chamber => [...catalog.parties.values()].reduce((sum, p) =>
    sum + (p.parliamentaryRepresentation ?? []).filter(r => r.chamber === chamber).reduce((n, r) => n + r.seats, 0), 0);
  assert.equal(total('Sámi Parliament of Sweden'), 31);
  assert.equal(total('Regional Assembly of Príncipe'), 9);
  assert.equal(total('Rodrigues Regional Assembly'), 17);
  assert.equal(seats('md-psrm', "People's Assembly of Gagauzia"), 8);
  for (const id of ['st-umpp', 'st-mvdp']) {
    assert.ok(partyIsAvailable(catalog.lookup(id), { country: 'ST', id: 'ST-P' }), id);
    const districts = readData('geography').countries.find(c => c.id === 'ST').regions.filter(r => r.id !== 'ST-P');
    assert.ok(districts.length);
    for (const district of districts) {
      assert.ok(!partyIsAvailable(catalog.lookup(id), { ...district, country: 'ST' }), id + ' ' + district.id);
    }
  }
  // Both profiles describe the 2026 Preševo Valley list, so only one carries its seats.
  assert.ok(!catalog.lookup('rs-ak').parliamentaryRepresentation?.length);
  assert.equal(catalog.lookup('rs-albanian-coalition-of-presevo-valley').parliamentaryRepresentation[0].seats, 2);
});
