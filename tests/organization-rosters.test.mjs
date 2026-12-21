import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { catalog, rows } from '../scripts/catalog-coverage.mjs';
import { partyIsAvailable, searchParty } from '../web/parties.js';

const { lookup } = catalog;
const rosters = rows.filter(p => p.rosterLinks);
const logos = JSON.parse(readFileSync('data/logo-index.json', 'utf8'));

test('native sources resolve roster aliases, mergers and section status', () => {
  assert.equal(lookup('ir-org-191').id, 'ir-ranjbaran');
  assert.equal(lookup('mq-org-953').id, 'mq-co');
  assert.equal(logos['gp-co'].sha256, logos['mq-co'].sha256);
  assert.ok(searchParty(lookup('es-org-533'), 'Revolta Global'));
  assert.equal(lookup('tr-org-915').nativeName, 'Sosyalist Eşitlik Partisi');
  assert.notEqual(lookup('tr-org-915').id, lookup('tr-sep').id);
  assert.equal(lookup('br-org-2923').dissolved, '2019-05-28');
  for (const id of ['br-org-1024', 'br-org-1030', 'fr-org-347', 'fr-org-355']) {
    const party = lookup(id);
    assert.equal(party.status, 'dissolved');
    assert.ok(partyIsAvailable(party, { country: party.country }));
    assert.ok(!party.internationalAffiliations?.length);
  }
  assert.ok(lookup('cl-org-1036').internationalAffiliations.some(v => v.startsWith('CERCI / ')));
  assert.ok(!lookup('ir-org-874').internationalAffiliations?.length);
  assert.ok(lookup('ir-org-874').rosterLinks.some(r => r.role === 'Supporting group'));
});

test('roster links retain source IDs, qualifications and local artwork', () => {
  for (const row of rosters) {
    const party = lookup(row.id);
    assert.equal(party.id, row.supplementOf ?? row.id);
    for (const record of row.rosterLinks) {
      assert.match(record.reference, /^AFF-\d{5}$/);
      assert.ok(record.role && record.international);
      assert.ok(party.rosterLinks.some(r => r.reference === record.reference));
      assert.ok(party.sources.some(s => s.url === record.url), row.id);
    }
    if (row.supplementOf) continue;
    assert.ok(!party.dissolved || parseInt(party.dissolved) >= 2000, row.id);
    assert.ok(party.status !== 'active' || party.verifiedAt, row.id);
    const art = logos[row.id];
    assert.ok(art.author && art.license && art.logoSource, row.id);
    const bytes = readFileSync('.' + art.logo);
    assert.equal(createHash('sha256').update(bytes).digest('hex'), art.sha256);
  }
});

test('roster roles distinguish sections, signatures, inactivity and former names', () => {
  const section = lookup('ph-org-940');
  assert.ok(section.internationalAffiliations.some(s => s.startsWith('ICL-FI / ')));
  assert.ok(searchParty(section, 'ICL-FI'));
  assert.ok(searchParty(lookup('dk-org-81'), 'IMCWP'));
  assert.equal(lookup('dk-org-81').status, 'dissolved');
  assert.equal(lookup('br-org-830').status, 'uncertain');
  assert.ok(searchParty(lookup('br-org-830'), 'founding signatory'));
  assert.ok(!lookup('br-org-830').internationalAffiliations?.length);
  assert.ok(!lookup('gr-koe').internationalAffiliations.some(v => v.startsWith('ICOR / ')));
  assert.ok(lookup('gr-koe').internationalAffiliations.some(v => v.startsWith('ILPS / ')));
  assert.ok(lookup('us-sep').rosterLinks.some(r => r.international.startsWith('ICFI / ') && r.role === 'Section'));
  assert.ok(lookup('ar-pts').internationalAffiliations.some(s => s.startsWith('PR-CFI / ')));
  assert.ok(!lookup('ar-pts').internationalAffiliations.some(s => s.startsWith('FT-CI / ')));
  assert.ok(searchParty(lookup('ar-pts'), 'FT-CI'));
});

test('regional and historical organizations remain separate from successors', () => {
  const pcc = lookup('es-org-169');
  assert.ok(partyIsAvailable(pcc, { country: 'ES', id: 'ES-CT' }));
  assert.ok(!partyIsAvailable(pcc, { country: 'ES', id: 'ES-MD' }));
  assert.notEqual(pcc.id, lookup('es-communists-of-catalonia').id);
  assert.deepEqual(lookup('md-org-980').regions, ['MD-PMR']);
  assert.notEqual(lookup('mx-org-2670').id, lookup('mx-ocr').id);
  assert.equal(lookup('it-org-3009').dissolved, '2016-06-26');
  assert.ok(!lookup('it-org-3009').internationalAffiliations?.length);
});

test('roster corrections keep original IDs searchable and separate namesakes', () => {
  for (const [alias, id] of [
    ['jm-org-2766', 'jm-lands'], ['cn-org-196', 'cn-cpc-ml'],
    ['gr-org-1316', 'gr-ka'], ['gb-org-962', 'gb-org-959'],
  ]) assert.equal(lookup(alias).id, id);
  assert.equal(lookup('jm-lands').website, 'https://www.jalands.org/');
  assert.equal(logos['jm-lands'].sha256, logos['jm-org-2766'].sha256);
  const scotland = lookup('gb-isg-scotland');
  assert.deepEqual(scotland.regions, ['GB-SCT']);
  assert.ok(!scotland.internationalAffiliations?.length);
  assert.ok(!lookup('gb-org-670').regions?.length);
  assert.ok(parseInt(scotland.founded) > parseInt(lookup('gb-org-670').dissolved));
  for (const id of ['ar-org-1023', 'py-org-1026', 'us-org-1027', 'cl-mit']) {
    const party = lookup(id);
    assert.ok(party.internationalAffiliations.some(a => a.startsWith('CIRS / ')), id);
    assert.ok(!party.internationalAffiliations.some(a => a.startsWith('CIR / ')), id);
    assert.ok(party.rosterLinks.some(r => r.international.startsWith('CIR / ')), id);
  }
});
