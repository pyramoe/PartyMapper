import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readData, sha256 } from '../scripts/shared.mjs';
import { preferredLogo } from '../web/logo-style.js';
import { directory } from '../scripts/catalog-coverage.mjs';
import { registrations } from '../web/uk-register.js';

const current = registrations.filter(r => !r.ended);
const profile = id => directory.lookup(registrations.find(r => r.id === id).party);

test('UK register covers both registers and minor parties without dropping historical IDs', () => {
  assert.equal(new Set(registrations.map(r => r.id)).size, 1763);
  assert.equal(registrations.length, 1763);
  assert.equal(current.length, 388);
  for (const [register, total] of [['Great Britain', 349], ['Northern Ireland', 29], ['Minor party', 10]]) {
    assert.equal(current.filter(r => r.register === register).length, total);
  }
  for (const r of registrations) {
    assert.match(r.id, /^PPm?\d+$/);
    assert.match(r.approved, /^\d{4}-\d{2}-\d{2}$/);
    if (r.ended) assert.match(r.ended, /^\d{4}-\d{2}-\d{2}$/);
    if (r.ended && !r.party) continue;
    const p = directory.lookup(r.party);
    assert.equal(p?.country, 'GB', r.id);
    assert.ok(p.registrations.some(x => x.id === r.id && x.approved === r.approved), r.id);
    assert.ok(p.sources.some(s => s.url?.endsWith('/Registrations/' + r.id)), r.id);
  }
});

test('UK registration dates, organizational identity and map eligibility remain distinct', () => {
  assert.notEqual(profile('PP305').id, profile('PP63').id);
  assert.notEqual(profile('PP28').id, profile('PP12793').id);
  assert.equal(profile('PP1951').id, profile('PP4072').id);
  assert.equal(profile('PP17368').status, 'defunct');
  assert.equal(profile('PP14009').status, 'uncertain');
  assert.equal(profile('PP2037').id, directory.lookup('gb-omg').id);
  assert.deepEqual(profile('PP305').regions, ['GB-NIR']);
  assert.deepEqual(profile('PP38').regions, ['GB-NW','GB-NLN','GB-EM','GB-WM','GB-E','GB-LND','GB-SE','GB-GSW','GB-DS','GB-DEV']);
  assert.deepEqual(profile('PP356').regions, ['GB-YKS']);
  assert.deepEqual(profile('PP147').regions, ['GB-NE']);
  assert.deepEqual(profile('PP58').regions, ['GB-CON']);
  assert.equal(profile('PP74').founded, '1937');
  assert.notEqual(profile('PP74').registrations[0].approved.slice(0, 4), '1937');
  assert.equal(directory.lookup('ie-pirate-party-ireland').dissolved, '2011-03');
  assert.equal(directory.lookup('je-jersey').nativeName, 'Jersey 2020');
});

test('emblem references cover the Commission snapshot independently of local artwork', () => {
  assert.equal(registrations.flatMap(r => r.emblems).length, 1549);
  assert.equal(current.flatMap(r => r.emblems).length, 518);
  assert.equal(current.filter(r => r.emblems.length).length, 333);
  for (const [id] of registrations.flatMap(r => r.emblems)) assert.ok(Number.isInteger(id) && id > 0);
});

test('bundled UK ballot emblems match the party, registration and approval date', () => {
  const index = readData('logo-index');
  const seen = new Set();
  for (const [id, mark] of Object.entries(index)) {
    if (!mark.emblemId) continue;
    assert.equal(preferredLogo(directory.lookup(id)), mark.logo, id);
    for (const image of [mark, ...mark.logoVariants]) {
      const registration = current.find(r => r.id === image.registrationId);
      assert.equal(registration?.party, id, id);
      assert.ok(registration.emblems.some(([number, date]) =>
        number === image.emblemId && date === image.approved), id);
      assert.equal(image.logoSource, 'https://search.electoralcommission.org.uk/Api/Registrations/Emblems/' + image.emblemId);
      assert.equal(sha256(readFileSync('.' + (image.logo ?? image.src))), image.sha256, id);
      seen.add(image.emblemId);
    }
  }
  assert.ok(seen.size >= 316);
});

test('historic Northern Ireland returns account for party labels without assigning independents', async () => {
  const { rows } = await import('../scripts/catalog-coverage.mjs');
  const results = rows.filter(p => p.country === 'GB').flatMap(p => p.results ?? []);
  for (const [name, labels, seats, votes] of [
    ['1975 Northern Ireland Constitutional Convention election', 9, 76, 645969],
    ['1996 Northern Ireland Forum election', 19, 110, 749952],
    ['2019 Northern Ireland local elections', 17, 438, 634300],
  ]) {
    const rs = results.filter(r => r.election === name);
    assert.deepEqual([rs.length, rs.reduce((n, r) => n + r.seats, 0), rs.reduce((n, r) => n + r.votes, 0)], [labels, seats, votes]);
  }
});

test('Westminster parties with Northern Ireland branches retain national map coverage', () => {
  for (const id of ['gb-lab', 'gb-con', 'gb-ld']) {
    assert.deepEqual(directory.lookup(id).regions, []);
    assert.ok(directory.lookup(id).registrations.some(r => r.register === 'Great Britain'));
  }
  assert.equal(profile('PP51').id, 'epm-gb-nicon');
});
