import test from 'node:test';
import assert from 'node:assert/strict';
import { catalog } from '../scripts/catalog-coverage.mjs';
import {
  coversHalfOfBallots, affiliationOptions, coalitionPartners, foundedIn, isInParliament, mostMembers, onSide, outermostInParliament,
  pickRankedForTerritory, pickMainGovernment, smallestInParliament, withRole,
} from '../web/autofill.js';
import { foundingPeriods, positionScore } from '../web/party-colors.js';

import { applyInternationals } from '../web/internationals.js';
import { nestParties, partyCanBeAutofilled, partyCanBeSelected, partyIsAvailable, partyIsOperatingLocally } from '../web/parties.js';
import { visibleTerritories } from '../web/map.js';
import { normalizeMap } from '../web/state.js';
import { readData } from '../scripts/shared.mjs';

const geo = readData('geography');
const parties = [...new Set(catalog.parties.values())].filter(p => partyCanBeAutofilled(p) && (p.status === 'active' || p.mapSelectable));

test('government and largest cover every target in both map modes', () => {
  const territories = new Map(geo.countries.flatMap(c => [c,...c.regions].map(t => [t.id, {...t,country:c.id}])));
  const expected = {SY:'sy-transitional-government', SA:'sa-house-of-saud', AF:'af-taliban', SD:'sd-saf', HT:'ht-cabinet',
    'YE-N':'ye-houthis','YE-S':'ye-gpc','PS-GZZ':'ps-hamas','IQ-KR':'iq-kdp', KZ:'kz-adilet'};
  for (const mode of ['national','regional']) {
    const targets = visibleTerritories(geo, normalizeMap({mode,selections:{},settings:{region:'world',consolidate:false}}));
    for (const unit of targets.filter(u => !u.hideMarker)) {
      const t = territories.get(unit.selectionId);
      const list = parties.filter(p => partyIsAvailable(p,t) && (t.id !== t.country || !p.regions?.length ||
        coversHalfOfBallots(p.regions, t.regions.filter(r => !r.partyCountries))));
      const governments = { JE:'je-reform', IM:'im-labour', HK:'hk-dab', LB:'lb-lf', YE:'ye-gpc', IQ:'iq-puk', 'IQ-0':'iq-rdc' };
      const ballot = t.previousRegion ?? t.id;
      if (governments[ballot]) assert.equal(pickMainGovernment(list,t)?.id, governments[ballot], t.id);
      for (const pick of [pickMainGovernment(list,t),pickRankedForTerritory(list,t,0)]) {
        assert.ok(pick, mode+' '+t.id);
        if (expected[ballot]) assert.equal(pick.id, expected[ballot],t.id);
      }
    }
  }
});

test('roles and seat rankings are independent and require evidence', () => {
  const party = (id, governmentRole, seats, chamber = 'National Assembly') =>
    ({ id, governmentRole, parliamentaryRepresentation: [{ chamber, seats }] });
  const a = party('a', 'support', 5);
  const b = party('b', 'government', 5);
  const c = party('c', 'main-government', 100, 'Senate');
  assert.equal(pickMainGovernment([a,b]), b);
  assert.equal(pickMainGovernment([a,b,c]), c);
  assert.equal(pickRankedForTerritory([a,b,c], {}, 0), c);
  assert.equal(pickRankedForTerritory([a,c], {}, 0), a);
  const bloc = { ...party('ind', undefined, 60), englishName: 'Independents' };
  assert.equal(pickRankedForTerritory([a,bloc,c], {}, 0), c);
  assert.equal(pickRankedForTerritory([a,c], {}, 1), null);
  assert.equal(pickRankedForTerritory([c], {}, 0), c);
});

test('government follows officeholders before parliamentary strength inside cabinet', () => {
  const member = seats => ({ governmentRole:'government', parliamentaryRepresentation:[{ chamber:'Parliament', seats }] });
  const pm = { ...member(2), headOfGovernment:true };
  const president = { ...member(3), headOfState:true };
  const largest = member(50);
  const outsiders = [{ ...member(90), governmentRole:'support' }, { ...member(100), governmentRole:'opposition' }];
  const cabinet = { governmentRole:'main-government', governmentBasis:'nonparty-cabinet' };
  const list = [...outsiders, cabinet, member(30), largest];
  assert.equal(pickMainGovernment([...list, president, pm]), pm);
  assert.equal(pickMainGovernment([...list, president]), president);
  assert.equal(pickMainGovernment(list), largest);
  assert.equal(pickMainGovernment([...list, member(50)]), null);
  assert.equal(pickMainGovernment([...outsiders, cabinet]), cabinet);
  for (const id of ['lb-salam','hk-exco','im-council','je-council']) {
    const old = catalog.lookup(id);
    assert.ok(old);
    assert.equal(partyIsAvailable(old, { id:old.country, country:old.country }), false);
  }
});

test('parliament rules compare seated parties only and need a real contrast', () => {
  const land = { id: 'XX', country: 'XX' };
  const party = (id, seats, position, extra) =>
    ({ id, position, parliamentaryRepresentation: seats ? [{ chamber: 'Parliament', seats }] : [], ...extra });
  const left = party('left', 5, 'left'), centre = party('centre', 40, 'centre'), right = party('right', 5, 'centre-right to right');
  const outside = party('outside', 0, 'far-left'), tent = party('tent', 9, 'big tent');
  const bloc = party('bloc', 1, 'far-right', { englishName: 'Independents' });
  const list = [left, centre, right, outside, tent, bloc];
  assert.deepEqual(smallestInParliament(list, land), [left, right]);
  assert.deepEqual(smallestInParliament([centre, outside, bloc], land), []);
  assert.deepEqual(outermostInParliament(list, land, -1), [left]);
  assert.deepEqual(outermostInParliament(list, land, 1), [right]);
  for (const single of [[], [centre], [centre, party('other', 2, 'centre'), outside]]) {
    assert.deepEqual(outermostInParliament(single, land, 1), []);
  }
  assert.ok(isInParliament(left, land) && !isInParliament(outside, land));
  assert.deepEqual(onSide(list, 'left-side'), [left, outside]);
  assert.deepEqual(onSide(list, 'right-side'), [right, bloc]);
  assert.equal(positionScore('centre to centre-left'), -0.5);
  for (const value of ['centre-left to centre-right', 'syncretic', 'left to big tent', undefined]) assert.equal(positionScore(value), null, value);
});

test('coalition partners leave out the lead and its own alliance', () => {
  const land = { id: 'XX', country: 'XX' };
  const party = (id, governmentRole, seats, extra) =>
    ({ id, governmentRole, parliamentaryRepresentation: [{ chamber: 'Parliament', seats }], ...extra });
  const lead = party('lead', 'government', 50, { headOfGovernment: true, hosts: ['alliance'] });
  const alliance = party('alliance', 'government', 60), wing = party('wing', 'government', 4, { alliances: ['lead'] });
  const partner = party('partner', 'government', 20), outside = party('outside', 'support', 30), rival = party('rival', 'main-opposition', 45);
  const list = [lead, alliance, wing, partner, outside, rival];
  assert.deepEqual(coalitionPartners(list, land), [partner]);
  assert.deepEqual(coalitionPartners([rival], land), []);
  assert.deepEqual(withRole(list, land, 'opposition'), [rival]);
  assert.deepEqual(withRole([...list, { id: 'armed', territorialControl: true }], land, 'territory').map(p => p.id), ['armed']);
});

test('founding periods cover every year once and membership ignores missing figures', () => {
  assert.equal(foundingPeriods.length, 7);
  for (const year of [1740, 1917, 1918, 1944, 1945, 1989, 2009, 2010, 2026]) {
    assert.equal(foundingPeriods.filter(({ key }) => foundedIn([{ founded: String(year) }], key).length).length, 1, String(year));
  }
  assert.deepEqual(foundedIn([{ founded: null }], foundingPeriods[0].key), []);
  const big = { membership: { count: 900 } };
  assert.deepEqual(mostMembers([{}, { membership: { count: 20 } }, big]), [big]);
  assert.deepEqual(mostMembers([{}]), []);
});

test('affiliation options are unique, consistently named and sorted by party count', () => {
  applyInternationals(new Map(), readData('internationals'));
  const selectable = [...new Set(catalog.parties.values())].filter(p => !p.mergedInto && partyCanBeSelected(p));
  const { options, organizations } = affiliationOptions(selectable);
  assert.ok(options.length > 100);
  for (const [index, { name, count }] of options.entries()) {
    assert.equal(name.replace(/\(.*?\)/g, '').split(' / ').length, 2, name);
    assert.doesNotMatch(name, /undefined|’|·/);
    assert.ok(count > 0 && (!index || options[index - 1].count >= count), name);
  }
  for (const part of [0, 1]) {
    const names = options.map(({ name }) => name.split(' / ')[part].toLowerCase());
    assert.deepEqual(names.filter((name, i) => names.indexOf(name) !== i), []);
  }
  const ids = label => organizations.get(label).parties.map(p => p.id);
  assert.ok(ids('PLP / Progressive Labor Party').includes('mx-progressive-labor-party'));
  assert.ok(ids('ICT / Internationalist Communist Tendency').includes('gb-cwo'));
  assert.ok(ids('DiEM25 / Democracy in Europe Movement 2025').includes('epm-at-wandel'));
});

test('autofill leaves out worldwide and defunct parties but not banned ones', () => {
  const party = (status, extra) => ({ id: status, country: 'DE', status, mapSelectable: true, ...extra });
  for (const status of ['active', 'banned', 'banned/exiled', 'exiled', 'underground', 'uncertain']) {
    assert.ok(partyCanBeAutofilled(party(status)), status);
  }
  for (const status of ['defunct', 'dissolved', 'historical', 'inactive', 'merged']) {
    assert.ok(partyCanBeSelected(party(status)), status);
    assert.ok(!partyCanBeAutofilled(party(status)), status);
  }
  assert.ok(!partyCanBeAutofilled(party('active', { country: 'INT' })));
  assert.ok(!partyCanBeAutofilled(party('active', { worldwide: true })));
  const selectable = [...new Set(catalog.parties.values())].filter(p => !p.mergedInto && partyCanBeSelected(p));
  for (const { parties: members } of affiliationOptions(selectable).organizations.values()) {
    assert.deepEqual(members.filter(p => !partyIsOperatingLocally(p)).map(p => p.id), []);
  }
});

test('party families never mix active, banned, defunct and worldwide parties', () => {
  const party = (id, status, extra) => ({ id, nativeName: id, country: 'DE', status, ...extra });
  const ranked = [
    party('alliance', 'active'), party('small', 'active', { hosts: ['old'] }),
    party('banned', 'banned', { hosts: ['alliance'] }), party('banned-wing', 'banned', { hosts: ['banned'] }),
    party('old', 'defunct', { hosts: ['alliance'] }), party('old-wing', 'merged', { hosts: ['old'] }),
    party('world', 'active', { country: 'INT' }),
  ];
  for (const lift of [true, false]) {
    assert.deepEqual(nestParties(ranked, id => ranked.find(p => p.id === id), lift).map(({ party, depth }) => [party.id, depth]),
      [['alliance', 0], ['small', 1], ['banned', 0], ['banned-wing', 1], ['old', 0], ['old-wing', 1], ['world', 0]]);
  }
});
