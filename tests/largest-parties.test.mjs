import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { directory } from '../scripts/catalog-coverage.mjs';
import { preferredLogo } from '../web/logo-style.js';

test('largest-party list resolves to 230 distinct sourced profiles after merging', () => {
  const rows = [...directory.parties.values()].filter(p => p.listedMembership);
  assert.equal(rows.length, 230);
  assert.equal(new Set(rows.map(p => p.listedMembership.article)).size, 230);
  for (const p of rows) {
    const { article, figure, measure } = p.listedMembership;
    assert.ok(article && measure && /\d/.test(figure), p.id);
    assert.ok(p.wikipedia?.length && p.qid && p.founded && p.ideologies?.length, p.id);
    assert.ok(p.sources.some(s => s.url === 'https://en.wikipedia.org/w/index.php?oldid=1392520625'), p.id);
    if (p.status === 'active') {
      const logo = preferredLogo(p);
      assert.ok(logo?.startsWith('/data/logos/') && existsSync('.' + logo), p.id);
    }
  }
});

test('registration, historical estimates and alliance seats stay separate from current membership', () => {
  const party = id => directory.lookup(id);
  assert.equal(party('us-dem').listedMembership.measure, 'Registered voters');
  assert.ok(!party('us-dem').membership);
  assert.equal(party('in-aap').listedMembership.figure, '10.05 million (2014)');
  assert.notEqual(party('in-aap').membership?.date, '2014');
  assert.equal(party('jp-constitutional-democratic-party').listedMembership.figure, '2–3 million');
  assert.equal(party('cd-mpr').listedMembership.measure, 'Automatic membership');
  assert.equal(party('kz-amanat').status, 'merged');
  assert.equal(party('in-dmk').membership.count, 25000000);
  assert.equal(party('in-dmk').parliamentaryRepresentation.find(r => r.chamber === 'Rajya Sabha').seats, 8);
  assert.equal(party('et-eprdf').results.find(r => r.date.startsWith('2010')).seats, 499);
  for (const id of ['de-nsdap', 'de-rlb', 'cz-ns-1939']) assert.equal(party(id).status, 'defunct');
});
