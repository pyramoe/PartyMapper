import { artworkGap } from '../scripts/artwork-gap.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
import { internationalDirectory } from '../web/internationals.js';
import { readData } from '../scripts/shared.mjs';
import { appCatalog } from './app-catalog.mjs';

const history = readData('international-history');
const catalog = appCatalog();
const registry = readData('internationals');
const { links, organizations, affiliates, register } = internationalDirectory(catalog.parties.values(), registry, history, readData('international-roster-review'));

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

test('the follow-up review preserves the original 869 cases and qualifies the evidence', () => {
  const review = readData('international-roster-review');
  const byKey = new Map(links.map(row => [row.internationalId + '/' + row.party, row]));
  let reviewed = 0, missing = 0;
  for (const { international, unresolved } of review.groups) {
    for (const group of unresolved) for (const party of group.parties) {
      const row = byKey.get(international + '/' + party);
      assert.ok(row, international + '/' + party);
      const [tie] = row.observations;
      if (tie.evidence === 'Unverified label') {
        missing++;
        assert.equal(tie.reason, group.reason);
        continue;
      }
      reviewed++;
      assert.equal(tie.earlierReview.reason, group.reason);
      assert.equal(tie.earlierReview.url, group.url);
      assert.ok(tie.url && tie.note && tie.sourceType && tie.role && tie.checkedAt);
      if (tie.relatedParty) {
        assert.equal(tie.evidence, 'Indirect');
        assert.ok(byKey.has(international + '/' + tie.relatedParty));
      }
      if (tie.role === 'Eligible to attend' || tie.role === 'Country map listing only') {
        assert.equal(tie.evidence, 'Uncertain');
        assert.equal(tie.relationship, 'uncertain');
      }
    }
  }
  assert.equal(reviewed + missing, 869);
  assert.ok(reviewed >= 682);
  assert.deepEqual(byKey.get('si/gp-ps').evidence, ['Indirect']);
  assert.deepEqual(byKey.get('icapp/af-jamiat').evidence, ['Uncertain']);
  assert.deepEqual(byKey.get('odca/pa-alianza').relationship, ['member']);
  assert.deepEqual(byKey.get('li/pa-national-liberal-party').period, ['historical']);
});

test('each international has a catalog connection and a date or documented date gap', () => {
  for (const org of organizations) {
    assert.ok(org.linkedParties > 0, org.id);
    assert.ok(org.founded || (org.foundingNote && org.sources.length), org.id);
  }
  const get = id => organizations.find(org => org.id === id);
  assert.equal(get('white-international').founded, '1920');
  assert.equal(get('sipdic').founded, '1925');
  assert.notEqual(get('white-international').qid, get('sipdic').qid);
  assert.ok(links.some(row => row.internationalId === 'sipdic' && row.party === 'cz-kdu-csl'));
  assert.ok(!links.some(row => row.internationalId === 'white-international' && row.party === 'cz-kdu-csl'));
  assert.deepEqual(links.find(row => row.internationalId === 'sipdic' && row.party === 'de-bvp').relationship, ['attendance']);
});

test('new sources qualify earlier labels without erasing the earlier evidence', () => {
  const tie = (org, id) => links.find(row => row.internationalId === org && row.party === id).observations[0];
  const revised = links.flatMap(row => row.observations.filter(item => item.previousObservation));
  assert.ok(revised.length >= 94);
  for (const item of revised) {
    const prior = item.previousObservation;
    assert.equal(prior.international, item.international.id);
    assert.equal(prior.relationship, 'uncertain');
    assert.ok(prior.url && prior.note && prior.checkedAt);
    assert.notEqual(prior.url, item.url);
  }
  const delegate = tie('icapp', 'tr-sp');
  assert.match(delegate.previousObservation.role, /Tentative/);
  assert.equal(delegate.relationship, 'attendance');
  assert.equal(delegate.period, 'historical');
  assert.equal(tie('icapp', 'lb-hezbollah').previousObservation.role, 'Eligible to attend');
  assert.equal(tie('esn', 'md-revival').relationship, 'signatory');
  assert.equal(tie('ialp', 'np-nlp').relationship, 'associate');
  assert.equal(tie('fpva', 'pe-pvp').relationship, 'non-member');
  assert.equal(tie('fpva', 'ca-qc-climat').relationship, 'observer');
  assert.equal(tie('gg', 'ca-pvq').relationship, 'alignment');
});

test('regional admissions, signatures and personal contacts retain their distinct scope', () => {
  const tie = (org, party) => links.find(row => row.internationalId === org && row.party === party).observations[0];
  for (const id of ['mw-mcp', 'gn-pedn', 'ke-wiper']) {
    const admission = tie('idc-africa', id);
    assert.equal(admission.relationship, 'member');
    assert.equal(admission.period, 'historical');
  }
  for (const id of ['bw-bnf', 'bw-bpf', 'bf-upr']) {
    const disputed = tie('idc-africa', id);
    assert.equal(disputed.relationship, 'uncertain');
    assert.ok(disputed.additionalSource && disputed.additionalSource !== disputed.url);
  }
  assert.equal(tie('idc-africa', 'mg-mmm').relationship, 'signatory');
  assert.equal(tie('ipa', 'mx-morena').relationship, 'individual');
  assert.equal(tie('aln', 'eg-fep').relationship, 'informal');
  assert.equal(tie('imcwp', 'ar-united-left').relatedParty, 'ar-pca');
  assert.equal(tie('wlfd', 'hr-hop').previousObservation.relationship, 'uncertain');
  assert.equal(tie('wlfd', 'hr-hop').period, 'historical');
});

test('network events, historical membership and negative findings retain distinct grades', () => {
  const pair = (org, id) => links.find(row => row.internationalId === org && row.party === id);
  for (const id of ['bo-free-bolivia-movement', 'ec-pre']) {
    const row = pair('copppal', id);
    assert.deepEqual(row.relationship, ['member']);
    assert.deepEqual(row.period, ['historical']);
  }
  assert.deepEqual(pair('ilps', 'ph-milf').relationship, ['attendance']);
  assert.deepEqual(pair('ilps', 'ps-pflp').relationship, ['individual']);
  assert.deepEqual(pair('hizb-ut-tahrir', 'fr-ht').relationship, ['non-member']);
  assert.deepEqual(pair('iem', 'ru-iem').relationship, ['identity']);
  assert.deepEqual(pair('wlfd', 'au-lp').relationship, ['individual']);
  assert.match(pair('wlfd', 'au-lp').observations[0].identitySource, /^https:/);
  const kenya = pair('pat', 'ke-cpmk');
  assert.equal(kenya.observations.length, 2);
  assert.deepEqual(new Set(kenya.relationship), new Set(['informal', 'signatory']));
  const speaker = pair('patriots-network', 'pl-pis').observations[0];
  assert.equal(speaker.previousObservation.relationship, 'uncertain');
  assert.equal(speaker.relationship, 'individual');
  assert.match(speaker.note, /does not confirm attendance/);
});

test('ICAPP separates the Moscow delegate roster from its eligibility appendix', () => {
  const rows = links.filter(row => row.internationalId === 'icapp');
  assert.ok(rows.length >= 374);
  const observations = rows.flatMap(row => row.observations);
  assert.ok(observations.every(tie => tie.evidence !== 'Unverified label'));
  const volume = observations.filter(tie => tie.url?.includes('15919265621.pdf'));
  assert.ok(volume.length >= 62);
  for (const tie of volume) {
    const page = Number(new URL(tie.url).hash.slice('#page='.length));
    if (page >= 281 && page <= 292) {
      assert.equal(tie.relationship, 'uncertain');
    } else {
      assert.ok(page >= 23 && page <= 34, tie.url);
      assert.ok(['attendance', 'individual', 'indirect'].includes(tie.relationship));
    }
  }
  const get = id => rows.find(row => row.party === id).observations[0];
  assert.match(get('au-np').additionalSource, /#page=281$/);
  assert.equal(get('sg-sdp').relationship, 'indirect');
  assert.equal(get('ge-gd').relationship, 'uncertain');
  assert.equal(get('rs-sns').relationship, 'attendance');
});

test('Global Greens distinguishes regional roles and worldwide membership', () => {
  const rows = links.filter(row => row.internationalId === 'gg');
  assert.ok(rows.length >= 173);
  assert.ok(rows.every(row => !row.evidence.includes('Unverified label')));
  const get = id => rows.find(row => row.party === id).observations[0];
  for (const id of ['ax-hallbart', 'epm-hu-parbeszed', 'ps-pgp', 'tw-trees', 'ni-pven']) {
    assert.equal(get(id).relationship, 'indirect', id);
  }
  assert.equal(get('tr-ysp').relationship, 'applicant');
  assert.equal(get('bj-verts').relationship, 'individual');
  assert.equal(get('ug-gfu').relationship, 'member');
  assert.equal(get('cz-pirati').relationship, 'uncertain');
});

test('dated preparatory events stay distinct from founding years', () => {
  for (const [id, year] of [['balkan-meeting', 1999], ['pan-african-left', 2023], ['win', 2009]]) {
    const org = registry.find(entry => entry.id === id);
    assert.ok(org.foundingNote.includes(String(year)));
    assert.ok(org.sources.length >= 2);
    assert.notEqual(org.founded, String(year));
  }
});

test('published youth directories include affiliate tiers without creating parent party memberships', () => {
  const keys = new Set();
  for (const row of affiliates) {
    const key = row.internationalId + '/' + row.id;
    assert.ok(!keys.has(key), key);
    keys.add(key);
    assert.ok(row.name && row.country && row.role && row.checkedAt, key);
    assert.match(row.url, /^https?:\/\//, key);
    assert.equal(catalog.lookup(row.id), undefined, key);
    for (const region of row.regions ?? []) {
      const area = catalog.geography.countries.find(c => c.id === row.country);
      assert.ok(area.regions.some(r => r.id === region), key);
    }
  }
  for (const [id, total] of [['lymec', 57], ['iflry', 115]]) {
    const parties = links.filter(row => row.internationalId === id);
    const others = affiliates.filter(row => row.internationalId === id);
    assert.equal(parties.length + others.length, total, id);
    assert.ok(parties.some(row => row.party === 'ru-vesna'), id);
  }
  const associates = affiliates.filter(row => row.internationalId === 'lymec' && row.relationship === 'associate');
  assert.deepEqual(associates.map(row => row.id).sort(), [
    'dk-youth-unge-moderater', 'gr-youth-neon', 'it-youth-nova', 'no-youth-nlsf', 'tr-youth-3h', 'xk-youth-rdk',
  ]);
  assert.deepEqual(affiliates.find(row => row.id === 'gb-youth-alliance-youth').regions, ['GB-NIR']);
  assert.deepEqual(catalog.lookup('ca-qc-alternative-socialiste').regions, ['CA-QC']);
  assert.notEqual(catalog.lookup('ca-qc-alternative-socialiste').id, catalog.lookup('ca-salt').id);
});

test('roster links distinguish observers, contact listings and historical affiliations', () => {
  for (const [international, party, relationship, period] of [
    ['iflry', 'tw-youth-dpp-youth', 'observer', 'current'],
    ['isl', 'pk-jknsf', 'listed', 'current'],
    ['iwl-fi', 'pa-lts', 'associate', 'current'],
    ['london-bureau', 'de-kpd-o', 'observer', 'historical'],
    ['london-bureau', 'pl-nspp', 'member', 'historical'],
    ['iwusp', 'pl-nspp', 'associate', 'historical'],
    ['lsi', 'pl-nspp', 'associate', 'historical'],
    ['kai', 'nl-kapn', 'associate', 'historical'],
    ['efa', 'epm-it-stf', 'member', 'historical'],
  ]) {
    const row = links.find(link => link.internationalId === international && link.party === party);
    const observations = row?.observations ?? affiliates.filter(a => a.internationalId === international && a.id === party);
    assert.ok(observations.some(tie => tie.relationship === relationship && tie.period === period && tie.url),
      international + '/' + party);
  }
});

test('all 79 audited directories account for every source row and named organization ID', () => {
  const groups = Map.groupBy(register, row => row.internationalId);
  assert.equal(groups.size, 79);
  assert.equal(register.length, 2925);
  assert.equal(new Set(register.map(row => row.reference)).size, register.length);
  assert.equal(register.filter(row => row.organization).length, 2846);
  assert.equal(new Set(register.filter(row => row.organization)
    .map(row => row.internationalId + '/' + row.organization)).size, 2543);
  assert.equal(register.filter(row => row.party).length, 1326);
  assert.equal(register.filter(row => row.affiliate).length, 1422);
  assert.equal(register.filter(row => row.reviewNote).length, 177);
  const parties = new Set(links.map(row => row.internationalId + '/' + row.party));
  const others = new Set(affiliates.map(row => row.internationalId + '/' + row.id));
  const countries = new Set(['INT', ...catalog.geography.countries.map(c => c.id)]);
  for (const [id, rows] of groups) {
    const org = organizations.find(item => item.id === id);
    const named = new Set(rows.map(row => row.organization).filter(Boolean));
    assert.equal(named.size, org.namedOrganizations, id);
    for (const row of rows) {
      const key = id + '/' + row.reference;
      assert.match(row.reference, /^AFF-\d{5}$/, key);
      assert.ok(row.name && row.role && row.relationship && row.period && row.sourceLine, key);
      assert.ok(countries.has(row.country), key + ' ' + row.country);
      assert.match(row.url, /^https?:\/\/\S+$/, key);
      assert.equal([row.party, row.affiliate, row.reviewNote].filter(Boolean).length, 1, key);
      if (row.party) assert.ok(parties.has(id + '/' + row.party), key + ' ' + row.party);
      if (row.affiliate) assert.ok(others.has(id + '/' + row.affiliate), key);
      if (org.status === 'dissolved' || org.status === 'historical') {
        assert.equal(row.period, 'historical', key);
      }
    }
  }
});

test('roster notes, namesakes and youth organizations keep their distinct identities', () => {
  const get = reference => register.find(row => row.reference === reference);
  assert.equal(get('AFF-03512').party, 'au-cpa-1920');
  assert.equal(get('AFF-03585').party, 'tm-cpt-1924');
  assert.equal(get('AFF-03617').relationship, 'observer');
  assert.ok(get('AFF-03610').reviewNote);
  assert.ok(get('AFF-03721').reviewNote);
  assert.ok(get('AFF-02461').affiliate);
  assert.equal(get('AFF-02042').country, 'CA');
  assert.equal(get('AFF-02042').period, 'historical');
  assert.ok(get('AFF-02042').affiliate);
  assert.equal(register.filter(row => row.internationalId === 'wpc' && row.relationship === 'member').length, 99);
  assert.equal(register.filter(row => row.internationalId === 'iadl' && row.relationship === 'member').length, 49);
  assert.equal(get('AFF-03017').relationship, 'partner');
  assert.equal(get('AFF-03018').relationship, 'partner');
  assert.equal(affiliates.filter(row => row.internationalId === 'widf').length, 128);
  assert.equal(affiliates.filter(row => row.internationalId === 'wfsw' && row.relationship === 'affiliate').length, 24);
});

test('directory profiles resolve to existing records and offline artwork with provenance', () => {
  const review = readData('international-roster-review');
  for (const id of Object.keys(review.partyProfiles)) {
    assert.ok(links.some(link => link.party === id), id);
    assert.ok(catalog.lookup(id).profileSource, id);
  }
  for (const [profiles, rows, key] of [
    [review.internationalProfiles, organizations, row => row.id],
    [review.affiliateProfiles, affiliates, row => row.internationalId + '/' + row.id],
  ]) {
    const byId = new Map(rows.map(row => [key(row), row]));
    for (const [id, profile] of Object.entries(profiles)) {
      const row = byId.get(id);
      assert.ok(row, id);
      if (!profile.logo) continue;
      assert.equal(row.logo, profile.logo, id);
      assert.match(row.logoSource, /^https?:\/\//, id);
      assert.equal(row.logo.split('/').pop().split('.')[0], row.sha256, id);
      assert.equal(artworkGap(row), undefined, id);
    }
  }
  assert.ok(organizations.find(row => row.id === 'imcwp').logo);
  assert.ok(affiliates.filter(row => row.internationalId === 'lymec').every(row => row.logo));
});

test('international research distinguishes namesakes, predecessors and dissolved parties', () => {
  const other = (internationalId, id) => affiliates.find(row => row.internationalId === internationalId && row.id === id);
  const jordan = other('widf', 'register-org-2542');
  assert.equal(new URL(jordan.website).hostname, 'awo.org.jo');
  assert.equal(jordan.founded, '1970');
  const university = other('ilps', 'register-org-1685');
  assert.equal(new URL(university.website).hostname, 'uasd.edu.do');
  assert.equal(university.founded, '1538');
  assert.notEqual(other('kim', 'register-org-2081').founded, '1962');
  assert.notEqual(catalog.lookup('br-org-894').qid, 'Q106543547');
  assert.equal(catalog.lookup('th-comm').status, 'defunct');
  for (const id of ['th-comm', 'ma-mgp', 'ar-org-1338']) assert.equal(artworkGap(catalog.lookup(id)), undefined, id);
});
