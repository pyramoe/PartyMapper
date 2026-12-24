import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { directory } from '../scripts/catalog-coverage.mjs';
import { applyRepresentation, currentChambers, createAffiliations, TYPES, majorityOf, orderGroups, seatPositions } from '../web/affiliations.js';

const json = file => JSON.parse(readFileSync(new URL('../data/' + file, import.meta.url), 'utf8'));
const chambers = json('parliaments.json'), organizations = json('affiliates.json'), legislators = json('legislators.json'), logos = json('logo-index.json');
const data = createAffiliations({ chambers, organizations, legislators, parties: directory.parties.values(), lookup: id => directory.lookup(id) });
const corrections = new Map(json('parliament-corrections.json').map(row => [row.id, row]));
const today = new Date().toISOString().slice(0, 10);

test('every chamber adds up, names its revision and uses known parties', () => {
  assert.equal(new Set(chambers.map(chamber => chamber.id)).size, chambers.length);
  for (const chamber of chambers) {
    assert.equal(chamber.groups.reduce((sum, group) => sum + group.seats, 0), chamber.seats, chamber.id);
    // A reviewed correction names its own source and says what it corrects.
    if (corrections.has(chamber.id)) assert.ok(/^https:\/\//.test(chamber.source) && chamber.sourceName && chamber.note, chamber.id);
    else assert.match(chamber.source, /^https:\/\/en\.wikipedia\.org\/w\/index\.php\?oldid=\d+$/);
    assert.ok(['single', 'lower', 'upper', 'regional'].includes(chamber.level), chamber.id);
    assert.ok(chamber.checkedAt <= today);
    for (const group of chamber.groups) {
      assert.ok(Number.isInteger(group.seats) && group.seats > 0, chamber.id + ' ' + group.name);
      if (group.party) assert.ok(directory.lookup(group.party), group.party);
    }
  }
  for (const fix of corrections.values()) assert.deepEqual(chambers.find(chamber => chamber.id === fix.id)?.groups.map(group => [group.name, group.seats, group.side]), fix.groups.map(group => group.slice(0, 3)), fix.id);
  // Colored section headings once left supporters and opposition groups on the wrong side.
  const side = (id, name) => chambers.find(chamber => chamber.id === id).groups.find(group => group.name === name)?.side;
  assert.deepEqual([side('id:people-s-representative-council', 'PDI-P'), side('dk:folketing', 'Red–Green Alliance'), side('dk:folketing', 'Venstre')], ['other', 'support', 'opposition']);
  // No chamber may list more seats than it has, or a seat nobody accounts for.
  assert.deepEqual(chambers.filter(chamber => chamber.statedSeats || chamber.groups.some(group => group.name === 'Not listed in the source')).map(chamber => chamber.id), []);
  for (const chamber of chambers) if (chamber.sits) assert.ok(chamber.incoming && /^\d{4}-\d\d-\d\d$/.test(chamber.sits), chamber.id);
  const seats = id => chambers.find(chamber => chamber.id === id)?.seats;
  assert.deepEqual(['us:house-of-representatives', 'us:senate', 'gb:house-of-commons', 'fr:national-assembly', 'de:bundestag', 'au:house-of-representatives'].map(seats), [435, 100, 650, 577, 630, 150]);
  // An abbreviation once matched the Senate's centrists to a Catalan regional party.
  assert.ok(!chambers.find(chamber => chamber.id === 'fr:senate').groups.some(group => group.party === 'fr-uc'));
});

test('every organization has evidence, a known kind and hosts that exist', () => {
  const ids = new Set(organizations.map(row => row.id));
  assert.equal(ids.size, organizations.length);
  for (const row of organizations) {
    assert.ok(row.name || directory.lookup(row.id), row.id);
    assert.ok(TYPES[row.kind], row.id + ' ' + row.kind);
    assert.ok(row.within.length || ['group', 'society', 'coalition'].includes(row.kind) && row.sources.length, row.id);
    for (const host of row.within) assert.ok(ids.has(host) || directory.lookup(host), `${row.id} in ${host}`);
    for (const source of row.sources) assert.match(source.url, /^https:\/\//);
    if (logos[row.id]?.acquiredAt && !directory.lookup(row.id)) assert.ok((logos[row.id].logoSource ?? logos[row.id].source) && logos[row.id].license, row.id + ' logo evidence');
  }
});

test('youth, student and women\'s wings of parties are left out', () => {
  assert.equal(TYPES.youth, undefined);
  for (const id of ['us-ydsa', 'de-jusos', 'de-linksjugend', 'za-ancyl', 'za-ancwl', 'no-rod-ungdom', 'fi-vasemmistonuoret', 'in-nsui', 'in-iyc', 'in-bjym', 'ru-mger', 'ca-ycl', 'kw-yakuwait', 'ua-eurasian-youth-union']) assert.equal(directory.lookup(id), undefined, id);
  for (const party of new Set(directory.parties.values())) assert.doesNotMatch(party.organizationType ?? '', /(youth|student|women's) wing/i, party.id);
});

test('legislators resolve and can hold several affiliations at once', () => {
  const houses = new Set(chambers.map(chamber => chamber.id));
  for (const person of data.people) {
    assert.ok(houses.has(person.chamber), person.chamber);
    for (const id of person.labels) assert.ok(data.describe(id), `${person.name}: ${id}`);
  }
  const member = name => data.people.find(person => person.name === name);
  for (const id of ['us-dem', 'us-cpc', 'us-dsa']) assert.ok(member('Alexandria Ocasio-Cortez').labels.includes(id), id);
  assert.ok(member('Jérôme Legavre').labels.includes(directory.lookup('epm-fr-poi').id));
  assert.notEqual(member('Jérôme Legavre').party, member('Jérôme Legavre').groupParty);
});

test('every caucus and faction is a complete party record, and member lists fit their chambers', () => {
  for (const row of organizations) {
    const party = directory.lookup(row.id);
    assert.ok(party, `${row.id} can be selected`);
    if (!party.partOf) continue;
    for (const field of ['nativeName', 'country', 'color', 'status']) assert.ok(party[field], `${row.id} ${field}`);
    assert.ok(party.sources.length && logos[row.id]?.logo, `${row.id} sources and logo`);
  }
  const sizes = Map.groupBy(data.people, person => person.chamber);
  assert.ok(Object.keys(legislators.rosters).length > 150);
  for (const [id, roster] of Object.entries(legislators.rosters)) {
    const chamber = data.chamber(id), size = sizes.get(id)?.length ?? 0;
    assert.ok(size > chamber.seats * 0.4 && size < chamber.seats * 1.35 + 5, `${id}: ${size} of ${chamber.seats}`);
    assert.match(roster.source, /^https:\/\//);
  }
  assert.deepEqual(data.people.filter(person => /\d|\[/.test(person.name)).map(person => person.name), []);
});

test('members keep both their party and their parliamentary group', () => {
  const senate = data.chamber('fr:senate');
  for (const id of ['fr-uc-group', 'fr-rdse-group', 'fr-unt-group']) assert.equal(data.members(id, senate.id).length, senate.groups.find(group => group.party === id).seats, id);
  assert.ok(data.people.filter(person => person.chamber === senate.id && person.labels.length > 1).length > 50);
});

test('links run both ways, and counts leave out delegates and members-elect', () => {
  assert.ok(data.hosts('us-dsa').includes('us-dem'));
  assert.ok(data.parts('us-dem').includes('us-dsa') && data.parts('us-dsa').length > 5);
  assert.equal(data.seatsIn('us-dsa').find(entry => entry.chamber.id === 'us:house-of-representatives').seats, 2);
  assert.ok(data.members('us-dsa').some(person => person.takesOffice > '2026'));
  const house = data.chamber('us:house-of-representatives');
  for (const party of ['us-gop', 'us-dem']) assert.equal(data.seatsIn(party).find(entry => entry.chamber === house).seats, house.groups.find(group => group.party === party).seats);
  for (const { id, count } of data.organizationsIn(house.id)) assert.equal(count, data.members(id, house.id).filter(person => !person.nonVoting).length);
  for (const { share } of data.overlaps('us-dsa')) assert.ok(share > 0 && share <= 1);
});

test('the half-circle has one separate place per seat, filled from left to right', () => {
  for (const total of [1, 2, 9, 15, 100, 435, 650, 2980]) {
    const { seats, radius } = seatPositions(total);
    assert.equal(seats.length, total);
    assert.ok(seats.every((seat, index) => !index || seat.angle <= seats[index - 1].angle + 1e-9));
    if (total > 700) continue;
    for (let a = 0; a < total; a++) for (let b = a + 1; b < total; b++) assert.ok(Math.hypot(seats[a].x - seats[b].x, seats[a].y - seats[b].y) > radius * 1.99, `${total}: ${a} and ${b} overlap`);
  }
  assert.deepEqual(seatPositions(0).seats, []);
  assert.deepEqual([99, 100, 435].map(majorityOf), [50, 51, 218]);
});

test('groups run from left to right with vacancies last', () => {
  const positions = { l: 'left', r: 'right', c: 'centre' };
  const groups = [{ name: 'V', seats: 2, side: 'vacant' }, { name: 'R', party: 'r', seats: 5, side: 'government' }, { name: '?', seats: 1 }, { name: 'L', party: 'l', seats: 3, side: 'opposition' }];
  const describe = id => ({ position: positions[id] });
  assert.deepEqual(orderGroups(groups, describe).map(group => group.name), ['L', '?', 'R', 'V']);
  assert.equal(orderGroups(groups, describe, 'side')[0].name, 'R');
});

test('held seats correct outdated activity and role labels, but not closed records or personal edits', () => {
  const parties = new Map([['a', 'uncertain'], ['b', 'dissolved'], ['c', 'uncertain'], ['d', 'active']].map(([id, status]) => [id, { id, status, governmentRole: id === 'd' ? 'extraparliamentary' : undefined }]));
  const house = { name: 'House', source: 'https://example.org', checkedAt: today, groups: ['a', 'b', 'c', 'd'].map(party => ({ name: party, party, seats: 1, side: 'opposition' })) };
  assert.deepEqual(applyRepresentation(parties, id => parties.get(id), [house, { ...house, lapsed: 'Old' }], { c: {} }), ['a', 'd']);
  assert.deepEqual([...parties.values()].map(party => party.status), ['active', 'dissolved', 'uncertain', 'active']);
  assert.equal(parties.get('d').governmentRole, 'opposition');
  assert.equal(parties.get('a').sources.length, 1);
});

// A hierarchy is a tree of party records: a second name, logo or type of its own would drift from the record.
test('every entry of a hierarchy is the party record itself, in every country', () => {
  for (const chamber of chambers) {
    for (const group of chamber.groups) if (group.party) assert.equal(data.describe(group.party), directory.lookup(group.party), group.party);
  }
  for (const row of organizations) {
    assert.ok(directory.lookup(row.id), `${row.id} has a party record`);
    assert.equal(data.describe(row.id), directory.lookup(row.id), row.id);
    for (const host of row.within) assert.ok(data.describe(host), `${row.id} in ${host}`);
  }
});

test('an organization carries its own logo, not that of an organization it belongs to', () => {
  const european = directory.lookup('epm-eu-pel') ?? [...directory.parties.values()].find(party => /European Left/.test(party.englishName) && party.country === 'EU');
  assert.match(logos['es-pce'].logoSource, /Pce_2014/);
  if (european && logos[european.id]) assert.notEqual(logos['es-pce'].sha256, logos[european.id].sha256);
});

test('Spanish organizations sit where their sources put them', () => {
  const row = id => organizations.find(item => item.id === id);
  assert.deepEqual(row('es-barcelona-en-comu').within, ['epm-es-comuns']);
  assert.deepEqual(row('es-eucat').within, ['es-iu', 'epm-es-comuns']);
  assert.equal(row('epm-es-pnc'), undefined, 'PNC left the Canarian Coalition in 2023');
  for (const [id, host] of [['epm-es-ahi', 'es-cc'], ['es-upn', 'es-pp'], ['es-podemos', 'es-erc'], ['es-euia', 'es-erc'], ['es-fv', 'es-fa']]) {
    assert.equal(row(id).relation, 'alongside', id);
    assert.ok(row(id).within.includes(host), id);
  }
  const balearic = chambers.find(chamber => chamber.region === 'ES-IB');
  assert.ok(balearic.groups.some(group => group.party === 'es-mes-mallorca'));
});

test('Spain shows the Cortes constituted on 23 December 2026', () => {
  assert.ok(!chambers.some(chamber => chamber.country === 'ES' && chamber.incoming));
  const congress = chambers.find(chamber => chamber.id === 'es:congress-of-deputies'), seats = id => congress.groups.find(group => group.party === id)?.seats;
  assert.deepEqual(['es-pp', 'es-psoe', 'es-vox', 'es-podemos'].map(seats), [133, 117, 52, 2]);
  const deputies = data.people.filter(person => person.chamber === congress.id);
  assert.equal(deputies.length, congress.seats);
  for (const group of congress.groups) assert.equal(deputies.filter(person => data.groupOf(person, congress) === group).length, group.seats, group.name);
  // Those who gave up the seat are out and their successors are in.
  const names = deputies.map(person => person.name).join('|');
  assert.ok(/Montávez/.test(names) && /García Berrio/.test(names) && !/Pedro Sánchez|Urtasun/.test(names));
});

test('a newly elected parliament stands in for the outgoing one', () => {
  const house = { id: 'xx:house', name: 'House', groups: [] }, elected = { ...house, id: 'xx:house:elected', incoming: true };
  assert.deepEqual(currentChambers([house, elected, { id: 'xx:old', lapsed: 'Old' }]), [elected]);
  assert.deepEqual(currentChambers([house]), [house]);
  assert.equal(data.chambersFor('US')[0].id, 'us:house-of-representatives:elected');
  assert.equal(data.chambersFor('US', 'US-AZ')[0].incoming, true);
  assert.equal(directory.lookup('nz-nat').parliamentaryRepresentation[0].seats, 40);
  // The Senate takes its first members from the election of 20 December 2026; the president appoints the rest.
  const senate = chambers.find(chamber => chamber.id === 'gn:senate:elected');
  assert.equal(senate.groups.reduce((sum, group) => sum + group.seats, 0), 81);
  for (const chamber of chambers.filter(chamber => chamber.region && chamber.incoming)) {
    const sitting = chambers.find(row => row.id + ':elected' === chamber.id);
    assert.equal(chamber.seats, sitting.seats, chamber.id);
  }
});

test('a government that is confirmed or extremely likely is the one shown', () => {
  const role = id => directory.lookup(id).governmentRole;
  assert.deepEqual(['es-pp', 'es-psoe', 'epm-rs-studlist', 'rs-sns', 'cy-nc-ctp', 'cy-nc-ubp'].map(role),
    ['main-government', 'main-opposition', 'main-government', 'main-opposition', 'main-government', 'main-opposition']);
  // New Zealand's coalition talks are open, so the government in office stays.
  assert.equal(role('nz-nat'), 'main-government');
});
