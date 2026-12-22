import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { catalog } from '../scripts/catalog-coverage.mjs';
import { applyInternationals, internationalForLabel } from '../web/internationals.js';
import { searchParty } from '../web/parties.js';

const registry = JSON.parse(readFileSync('data/internationals.json', 'utf8'));
const rulingList = JSON.parse(readFileSync('data/ruling-list.json', 'utf8'));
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
    ['SAMAK', ['se-s', 'no-ap', 'dk-gl-s', 'ax-s'], []],
    ['SocDem AP', ['ph-akbayan', 'nz-lab'], []],
    ['WEP', ['de-odp', 'rs-zelena', 'dk-gronne-demokrater', 'al-lgj'], ['al-pgj']],
    ['SI', ['es-psoe', 'gb-lab', 'gp-ps'], ['de-spd', 'no-ap', 'be-vooruit', 'us-dsa']],
    ['PES', ['epm-es-psc', 're-ps'], ['sk-smer', 'tr-hdp']],
    ['LI', ['ro-usr', 'ni-cxl'], ['il-likud', 'ch-glp', 'al-pal']],
    ['ALDE', ['nl-d66', 'ee-ref'], ['cz-ano', 'ee-kesk']],
    ['IDU', ['gb-con', 'me-pes', 'fj-sodelpa'], ['epm-hu-fidesz', 'cr-prsc', 'in-bjp']],
    ['CDI', ['ec-creo', 'td-rndt', 'gp-lr', 'nl-cda', 'epm-bg-sds', 'cl-dem', 'lb-cdu'], ['ee-isamaa', 'pt-cds-pp']],
    ['EPP', ['de-cdu', 'pl-ko', 'yt-lr'], ['epm-hu-fidesz', 'tr-ak-parti']],
    ['ECR', ['it-fdi', 'cz-ods'], ['gb-con', 'es-vox', 'tr-ak-parti']],
    ['PfE', ['fr-rn', 'gp-rn'], ['cz-spd', 'epm-hu-kdnp']],
    ['ESN', ['de-afd', 'ro-dsf'], ['ro-sos']],
    ['ELA', ['ee-vl', 'pl-razem'], []],
    ['APF', ['be-vli'], []],
    ['EGP', ['re-eelv', 'tr-ysp'], ['nl-pvdd', 'ru-za']],
    ['IST', ['at-left-turn', 'no-is'], ['fr-quefaire', 'se-is']],
    ['UIT-CI', ['it-mlmr'], ['it-pcl']],
    ['FI', ['br-centelhas', 'br-ecossocialistas', 'pk-jkawp'], ['pk-awp']],
    ['FI', ['tn-lgo'], ['in-rcpi', 'gb-socialist-action']],
    ['FSP', ['ec-pce-2012'], []],
    ['ECA', [], ['br-pcbr', 'ru-rkp-i']],
    ['WAP', ['es-pcrg'], ['es-pcpg', 'it-rete-dei-comunisti']],
    ['SocDem AP', ['mm-snld', 'mm-dpns', 'th-mfp'], []],
    ['UPLA', ['ve-conv', 'do-pqdc', 'cu-arc'], ['fr-lr', 'uy-pc', 've-copei', 'gt-valor']],
    ['ODCA', ['ve-copei', 'gt-todos', 'pa-alianza', 'cl-pdc', 'ni-vhsc'], ['ar-pro', 'co-cd', 'ec-creo', 'tt-unc']],
    ['RELIAL', ['cl-evopoli', 'br-novo', 'pe-lp'], ['sr-vhp', 'uy-pc', 'mx-panal']],
    ['COPPPAL', ['ma-usfp', 'km-orange', 've-cambiemos'], ['ve-psuv', 'ni-fsln', 'bo-mas', 'ec-rc']],
    ['APGF', ['pk-greens', 'jo-jdnp'], ['fj-gpf', 'lk-slga', 'ir-green-exile']],
    ['GG', ['pg-greens', 'tn-pvp', 'pt-l'], ['gr-kosmos', 'tr-yesiller', 'lv-lzp']],
    ['DiEM25', ['epm-de-mera', 'epm-at-wandel'], ['pl-razem', 'pt-l']],
    ['SOVINTERN', ['ar-mpa', 'np-sscp', 'lr-dna'], []],
    ['UNPO', ['bd-pcjss', 'cn-wuc', 'dz-mak', 'ir-bpp', 'ir-dspa', 'ir-sadp', 'pk-gilgit-baltistan-united-movement'], ['pk-bap']],
    ['ICOR', ['gr-koe', 'tr-tikb', 'pa-pcml'], ['bd-cpb', 'tn-watad', 'cl-pcap', 'rs-partija-rada']],
    ['ICAPP', ['am-kp', 'np-rsp', 'sg-psp', 'kr-pp', 'uz-epu', 'iq-hikma', 'il-kadima', 'id-perindo', 'kr-uri', 'jp-dpj', 'cy-famagusta', 'jp-dpfp', 'kg-sdpk'], ['np-rjm', 'mn-mprp', 'kr-saenuri', 'kr-dlp']],
    ['FSP', ['pe-org-1606', 'do-miu', 'dm-dlp', 'do-ptd', 'gt-convergencia'], ['us-gpus', 'br-psb', 'ec-mover']],
    ['ARF', ['am-arf', 'lb-arf'], []],
    ['ADAFP', ['za-bosa', 'ug-nup', 'et-ezema', 'na-asoli', 'lr-cmc', 'cg-car', 'sn-nel', 'gn-pjdg', 'ss-plp', 'td-upt'], ['tg-car', 'sn-rewmi']],
    ['CSL', ['ar-ps', 'bo-mas', 'br-psb', 'br-pt', 'cl-ps', 'co-ch', 'ec-pse', 'mx-prd', 'pa-prd', 'pe-ps', 'py-prf', 'uy-ps'], ['br-pdt', 've-mas', 'pe-np']],
    ['KCK', ['ir-pjak', 'sy-pyd'], ['ir-pdki', 'iq-puk']],
    ['Paladins', ['be-nation', 'es-dn', 'es-fe-jons', 'it-new-force', 'epm-fr-nat'], ['de-afd', 'gr-golden-dawn']],
    ['FUEN', ['hu-mnoo', 'it-svp', 'it-ssk', 'ro-udmr', 'gr-rainbow', 'epm-be-prodg', 'sk-ma'], ['epm-fr-pb', 'de-ssw', 'ua-party-of-hungarians-of-ukraine-kmksz']],
    ['CAPP', ['zw-mdct', 'mz-renamo', 'ao-unita', 'mg-monima', 'ly-jcp', 'bj-fcbe', 'gn-ufdg', 'ci-rdr', 'ke-tna', 'lr-congress-for-democratic-change'], ['ke-jubilee', 'ci-rhdp', 'lr-cdc', 'ml-adema', 'tg-ufc']],
    ['ALF', ['eg-freedom-egypt', 'eg-congress', 'sd-liberal'], ['eg-free-egypt']],
    ['AHLN', ['jo-num', 'tn-afek', 'lb-fm', 'ma-mp', 'ma-uc', 'sy-ahrar-lib', 'lb-nb'], ['eg-fep']],
    ['FLMSA', ['za-anc', 'bw-bdp', 'tz-ccm', 'mz-frelimo', 'ao-mpla', 'na-swapo', 'zw-zanupf'], []],
    ['CEEGLA', ['epm-cz-budoucnost', 'epm-hu-szikra', 'epm-lt-kartu', 'pl-razem', 'epm-ro-demos', 'ua-sotsialnyi-rukh'], []],
    ['LIBSEEN', ['ro-usr', 'si-gs', 'xk-pdk', 'rs-gp'], []],
    ['FPP', ['epm-nl-nida', 'epm-se-nyans'], []],
    ['PPI', ['de-piraten', 'es-partido-pirata', 'dk-piratpartiet'], ['gr-pirate-party-of-greece', 'epm-fr-pirate', 'is-p', 'mx-pirate']],
    ['PPEU', ['ro-romanian-pirate-party', 'hu-mkkp', 'epm-fr-pirate'], ['gr-pirate-party-of-greece', 'no-pirate-party-of-norway', 'gb-pirate-party']],
    ['IALP', ['es-libertarian-party', 'epm-fr-plib', 'ao-pl-ialp', 'us-lp'], ['ar-lla', 'epm-be-volksliga']],
    ['MB', ['kw-icm'], []],
    ['WAI', ['il-agudat'], []],
    ['Resistance Axis', ['lb-hezbollah', 'ps-hamas', 'iq-badr'], []],
  ]) {
    for (const id of members) assert.ok(holds(id, abbreviation), abbreviation + ' ' + id);
    for (const id of others) assert.ok(!holds(id, abbreviation), abbreviation + ' ' + id);
  }
});

test('each organization has one label in the form abbreviation / name', () => {
  const form = /^\S.* \/ \S/;
  for (const entry of registry) {
    assert.ok((entry.rosterLabels ?? []).length <= 1, entry.id);
    for (const label of entry.rosterLabels ?? []) assert.match(label, form);
  }
  const known = new Set(registry.flatMap(entry => entry.rosterLabels ?? []));
  const used = new Set([...catalog.parties.values(), ...Object.values(rulingList.profiles)].flatMap(party =>
    [...(party.internationalAffiliations ?? []), ...(party.europeanAffiliations ?? [])]));
  // A national coalition, not an international.
  used.delete('CORE / Coalition for Revolution');
  assert.deepEqual([...used].filter(label => !known.has(label)), []);
});

test('affiliation labels resolve to registry links and alternative abbreviations', () => {
  applyInternationals(new Map(), registry);
  assert.equal(internationalForLabel('ECA / European Communist Action').website, 'https://www.eurcomact.org/');
  assert.equal(internationalForLabel('Unknown'), null);
  assert.ok(searchParty({ nativeName: 'X', internationalAffiliations: ['UIT-CI / International Workers\' Unity – Fourth International'] }, 'IWU-FI'));
});

test('the Solomon Islands green party is one entry', () => {
  assert.equal(catalog.lookup('sb-sigp').id, 'sb-greens');
  assert.ok(catalog.lookup('sb-greens').aliases.includes('Solomon Islands Green Party'));
});

test('European Parliament groups follow the 2026 changes', () => {
  for (const [id, groups] of [['nl-bbb', ['ECR']], ['bg-dps', ['ECR']], ['de-pdf', ['Renew']], ['bg-aps', ['Renew']],
    ['fr-rec', ['ESN']], ['sk-republika', ['ESN']], ['es-junts', ['NI']], ['it-avs', ['The Left', 'Greens/EFA']]]) {
    const party = catalog.lookup(id);
    assert.deepEqual(party.epGroups?.length ? party.epGroups : [party.epGroup], groups, id);
  }
});

test('the Salvadoran BRP is one entry with both of its memberships', () => {
  const party = catalog.lookup('sv-brp');
  assert.equal(party.id, 'sv-org-2757');
  for (const name of ['IPA / ', 'ALBA / ']) assert.ok(party.internationalAffiliations.some(label => label.startsWith(name)), name);
});

test('labels of dissolved bodies show that the affiliation has ended', () => {
  for (const id of ['l5i', 'ito', 'rim', 'crfi', 'eci', 'eacl', 'wirfi']) {
    assert.match(registry.find(entry => entry.id === id).rosterLabels[0], /\((\d{4}–\d{4}|until \d{4}|from \d{4}, defunct)\)$/, id);
  }
});

test('defunct internationals are not affiliations', () => {
  // Ba'ath is split into national factions that are still parties.
  const defunct = registry.filter(entry => entry.status !== 'active' && entry.id !== 'baath');
  const labels = new Set(defunct.flatMap(entry => entry.rosterLabels));
  const tagged = [...catalog.parties.values(), ...Object.values(rulingList.profiles)].filter(party =>
    [...(party.internationalAffiliations ?? []), ...(party.europeanAffiliations ?? [])].some(label => labels.has(label)));
  assert.deepEqual(tagged.map(party => party.id), []);
  // The registry keeps a defunct body only to describe dated roster evidence.
  const roster = new Set([...catalog.parties.values()].flatMap(party => (party.rosterLinks ?? []).map(link => link.international)));
  for (const entry of defunct) assert.ok(entry.rosterLabels.some(label => roster.has(label)), entry.id);
  for (const id of ['first-international', 'second-international', 'comintern', 'lsi']) assert.ok(!registry.some(entry => entry.id === id), id);
});
