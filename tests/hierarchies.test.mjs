import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { directory } from '../scripts/catalog-coverage.mjs';
import { alliances, newAlliances } from '../web/alliances.js';
import { createAffiliations } from '../web/affiliations.js';

const read = name => JSON.parse(readFileSync(new URL('../data/' + name + '.json', import.meta.url)));
const parties = [...new Set(directory.parties.values())];
const links = createAffiliations({ chambers: read('parliaments'), organizations: read('affiliates'), legislators: read('legislators'), parties, lookup: id => directory.lookup(id) });
const ids = new Set([...parties.map(party => party.id), ...links.organizations.map(row => row.id)]);

test('a tree starts at the topmost alliance and keeps every level', () => {
  assert.deepEqual(links.paths('il-maki'), [['il-jointlist', 'il-hadash']]);
  assert.deepEqual(links.paths('il-hadash'), [['il-jointlist']]);
  assert.ok(links.roots('IL').includes('il-jointlist'));
  for (const id of ['il-hadash', 'il-maki', 'il-taal', 'il-balad']) assert.ok(!links.roots('IL').includes(id), id);
  assert.deepEqual(links.paths('it-sinistra-italiana'), [['it-centrosinistra', 'it-avs']]);
  assert.deepEqual(links.paths('lk-up-country-people-s-front'), [['lk-sjb', 'lk-tamil-progressive-alliance']]);
  assert.deepEqual(links.paths('ir-ise'), [['ir-iranian-principlists', 'ir-fflil']]);
});

test('known gaps in the alliances are filled and former members are gone', () => {
  assert.deepEqual(links.paths('iq-hikma'), [['iq-coordination-framework', 'iq-ansf']]);
  assert.deepEqual(links.paths('cl-ppd'), [['cl-socialismo-democratico']]);
  assert.ok(links.hosts('cl-udi').includes('cl-chile-vamos') && links.hosts('ba-hdz-bih').includes('ba-hns'));
  assert.ok(links.parts('cd-sacred-union-of-the-nation').length > 30);
  assert.deepEqual(directory.lookup('nl-pvz').regions, ['NL-ZE']);
  for (const [id, host] of [['es-galician-people-s-front', 'es-bng'], ['epm-es-cxg', 'es-bng'], ['epm-mk-pdsh', 'mk-european-front'], ['mk-dpt', 'mk-european-front'], ['lk-jathika-nidahas-peramuna', 'lk-sb']]) assert.ok(!links.hosts(id).includes(host), id);
});

test('no organization is inside itself, abroad or in an alliance that has ended', () => {
  for (const id of ids) {
    const own = links.describe(id);
    for (const path of links.paths(id)) assert.equal(new Set([...path, own.id]).size, path.length + 1, id);
    for (const host of links.hosts(id)) {
      const above = links.describe(host);
      assert.ok(above, `${id} in ${host}`);
      assert.equal(above.country, own.country, `${id} in ${host}`);
      assert.ok(!/^(dissolved|defunct|merged|historical)$/.test(above.status), `${id} in ${host}`);
      assert.ok(links.parts(host).includes(own.id), `${host} lists ${id}`);
    }
  }
  assert.ok(!links.hosts('bg-pp').includes('bg-pp-db') && !links.hosts('cz-ods').includes('cz-spolu'));
});

test('the remaining gaps in the alliances are filled', () => {
  assert.deepEqual(links.paths('sd-gslf'), [['sd-tasis', 'sd-srf']]);
  assert.deepEqual(links.paths('iq-muntasirun'), [['iq-coordination-framework', 'iq-sol']]);
  assert.ok(links.hosts('iq-huqooq').includes('iq-coordination-framework') && links.hosts('ba-hum').includes('ba-hns'));
  for (const id of ['cd-atdc', 'cd-aac', 'cd-arr', 'cd-acc', 'cd-afcf', 'cd-ard', 'cd-cdr']) assert.ok(links.hosts(id).includes('cd-sacred-union-of-the-nation'), id);
  // 2A/TDC and AABG are two groupings; the seat chart means the first.
  assert.equal(directory.lookup('cd-atdc').abbreviation, '2A/TDC');
  assert.equal(directory.lookup('cd-2atdc').abbreviation, 'AABG');
  assert.equal(directory.lookup('ve-great-patriotic-pole').id, 've-gpp');
  assert.ok(directory.lookup('ve-ldc').formerNames.includes('Lucha de Clases') && directory.lookup('ar-protectora').formerNames.includes('Protectora Fuerza Política'));
});

test('every linked organization is reachable from a root of its country', () => {
  for (const country of new Set([...ids].map(id => links.describe(id).country))) {
    const reached = new Set();
    const visit = id => { if (!reached.has(id)) { reached.add(id); links.parts(id).forEach(visit); } };
    links.roots(country).forEach(visit);
    assert.deepEqual(links.linked(country).filter(id => !reached.has(id)), [], country);
  }
});

test('an ally is told apart from a part, for each host on its own', () => {
  assert.ok(links.isAlly('tr-dbp', 'tr-dem') && !links.isAlly('tr-dbp', 'tr-lfa'));
  assert.ok(links.isAlly('it-psd-az', 'it-lega') && !links.isAlly('it-lega-lombarda', 'it-lega'));
  // What belongs to an ally does not belong to the party beside it.
  assert.deepEqual(links.paths('us-dsa-groundwork'), [['us-dsa']]);
});

test('reviewed alliances resolve, cite a page and hold all their members', () => {
  assert.equal(new Set(newAlliances.map(row => row[0])).size, newAlliances.length);
  for (const [id, members, url] of [...alliances, ...newAlliances.map(row => [row[0], row[7], row[6]])]) {
    const party = directory.lookup(id);
    assert.ok(party?.coalition, id);
    assert.match(url, /^https:\/\/(en\.wikipedia\.org\/wiki\/|www\.wikidata\.org\/wiki\/Q\d+$)/, id);
    assert.ok(party.sources.some(source => source.url === url), id);
    for (const member of members.split(' ')) assert.ok(party.coalition.members.includes(member) && directory.lookup(member), `${id} / ${member}`);
  }
});
