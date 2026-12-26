import assert from 'node:assert/strict';
import test from 'node:test';
import { catalog } from '../scripts/catalog-coverage.mjs';
import { internationalIndex, withIdeologies, withInternationalProfile } from '../web/internationals.js';
import { searchParty } from '../web/parties.js';
import { canonicalIdeologies, completeIdeologies } from '../web/ideologies.js';
import { readData } from '../scripts/shared.mjs';
import { appCatalog } from './app-catalog.mjs';

const registry = readData('internationals');
const curated = readData('curated-left');
const evidence = readData('ideology-evidence');
const applied = appCatalog().parties;
const CATEGORIES = new Set(['Marxist–Leninist', 'Maoist', 'Anti-revisionist', 'Trotskyist', 'Left communist', 'Left socialist',
  'Revolutionary Marxist (multi-tendency)', 'Democratic socialist / broad left', 'Anti-imperialist front', 'Pan-Africanist socialist',
  'Anarchist', 'Mass / front organization',
  // Categories for the other bodies that catalog parties belong to.
  'Social democratic', 'Liberal', 'Conservative / Christian democratic', 'Green', 'Regionalist / minority', 'Pirate', 'Libertarian',
  'Far-right / nationalist', 'Regional party forum', 'European Parliament group', 'Transnational party / movement']);
const POSITIONS = new Set(['far-left', 'left', 'left to far-left', 'centre-left', 'centre', 'centre-right', 'right', 'far-right', null]);

test('every workbook international has a category, tendency and ideologies', () => {
  const workbook = registry.filter(entry => entry.workbookId);
  // 15 of the 129 workbook bodies are defunct and have no roster evidence.
  assert.equal(workbook.length, 114);
  assert.equal(new Set(registry.map(entry => entry.id)).size, registry.length);
  assert.equal(new Set(workbook.map(entry => entry.workbookId)).size, workbook.length);
  for (const entry of registry) {
    assert.ok(CATEGORIES.has(entry.category), entry.id);
    assert.ok(entry.tendency && entry.type && entry.name, entry.id);
    assert.ok(entry.ideologies.length && entry.ideologies.every(Boolean), entry.id);
    assert.ok(POSITIONS.has(entry.position), entry.id);
    assert.ok(['active', 'dissolved', 'historical'].includes(entry.status), entry.id);
    if (entry.dissolved) assert.notEqual(entry.status, 'active', entry.id);
    if (entry.qid) assert.match(entry.qid, /^Q[1-9]\d*$/);
    for (const url of [entry.website, entry.wikipedia].filter(Boolean)) assert.match(url, /^https:\/\//);
    assert.ok(entry.sources.length, entry.id);
    // Youth, labour, peace and other mass bodies never pass an ideology to parties.
    if (entry.category === 'Mass / front organization') assert.equal(entry.inheritance, 'none', entry.id);
    assert.ok(['strong', 'conditional', 'none'].includes(entry.inheritance), entry.id);
    assert.equal(entry.inheritance === 'none', !entry.inherits?.length, entry.id);
    assert.ok(['self-declared', 'independent', 'tentative'].includes(entry.ideologyReview.basis), entry.id);
    // What a member takes over is part of what the international itself stands for.
    for (const tag of entry.inherits ?? []) assert.ok(completeIdeologies(entry.ideologies).includes(tag), `${entry.id}: ${tag}`);
  }
});

test('every roster label resolves to exactly one international', () => {
  const index = internationalIndex(registry);
  const labels = new Set(curated.flatMap(row => (row.rosterLinks ?? []).map(link => link.international)));
  for (const label of labels) assert.ok(index.has(label), label);
  const all = registry.flatMap(entry => entry.rosterLabels);
  assert.equal(new Set(all).size, all.length);
});

const index = internationalIndex(registry);
const linked = (roles, rest = {}) => withInternationalProfile({ id: 'x', rosterLinks: roles.map(([international, role]) => ({ international, role })), ...rest }, index);
const basisOf = (party, tag) => (party.ideologyBasis ?? []).find(entry => entry.ideology === tag)?.sources;

test('members of a centralized international take over its doctrine and keep their own labels', () => {
  const section = linked([['RCI / Revolutionary Communist International', 'Section']], { ideologies: ['Republicanism'], position: 'left' });
  assert.equal(section.ideologies[0], 'Republicanism');
  for (const tag of ['Grantism', 'Trotskyism', 'Communism', 'Marxism']) assert.ok(section.ideologies.includes(tag), tag);
  assert.deepEqual(section.ownIdeologies, ['Republicanism']);
  assert.equal(section.position, 'left');
  const [source] = basisOf(section, 'Grantism');
  assert.equal(source.basis, 'inherited');
  assert.equal(source.international.id, 'rci');
  assert.equal(source.relationship, 'member');
  assert.equal(new Set(section.ideologies).size, section.ideologies.length);
});

test('broad alliances, meetings and informal ties pass nothing on', () => {
  for (const [label, role] of [
    ['IMCWP / International Meeting of Communist and Workers’ Parties', 'Attendance (2024)'], ['PI / Progressive International', 'Member'],
    ['IST / International Socialist Tendency', 'Observer'], ['RCI / Revolutionary Communist International', 'Reported presence; section status unconfirmed'],
  ]) {
    const party = linked([[label, role]], { ideologies: ['Democratic socialism'] });
    assert.deepEqual(party.ideologies, ['Democratic socialism'], label);
    assert.equal(party.ideologyBasis, undefined, label);
  }
});

test('a former member keeps the doctrine only as history, unless evidence shows it still holds it', () => {
  const label = 'IST / International Socialist Tendency';
  const former = linked([[label, 'Former / historical']], { ideologies: ['Socialism'] });
  assert.deepEqual(former.ideologies, ['Socialism']);
  assert.ok(former.historicalIdeologies.some(entry => entry.ideology === 'Cliffism'));
  const evidence = { claims: [{ ideologies: ['Cliffism'], basis: 'lineage', period: 'current', confidence: 'medium', url: 'https://example.org' }] };
  const still = withInternationalProfile({ id: 'x', ideologies: ['Socialism'], rosterLinks: [{ international: label, role: 'Former / historical' }] }, index, evidence);
  assert.ok(still.ideologies.includes('Cliffism'));
  assert.ok(!still.historicalIdeologies?.some(entry => entry.ideology === 'Cliffism'));
});

test('verified party information wins over an international', () => {
  const roster = [{ international: 'RCI / Revolutionary Communist International', role: 'Section' }];
  // A Marxist–Leninist party does not become Trotskyist through a mistaken or tactical link.
  assert.ok(!withInternationalProfile({ id: 'x', ideologies: ['Marxism–Leninism'], rosterLinks: roster }, index).ideologies.includes('Trotskyism'));
  const refused = withInternationalProfile({ id: 'x', ideologies: ['Trotskyism'], rosterLinks: roster }, index, { notInherited: [{ ideologies: ['Grantism'], international: 'rci', url: 'https://example.org' }] });
  assert.ok(!refused.ideologies.includes('Grantism'));
  const edited = withInternationalProfile({ id: 'x', ideologies: ['Liberalism'], rosterLinks: roster }, index, undefined, { ideologies: ['Liberalism'] });
  assert.deepEqual(edited.ideologies, ['Liberalism']);
});

test('changing an affiliation changes the inherited ideologies', () => {
  const party = { id: 'x', ideologies: ['Socialism'], internationalAffiliations: ['RCI / Revolutionary Communist International'], rosterLinks: [{ international: 'RCI / Revolutionary Communist International', role: 'Section' }] };
  assert.ok(withInternationalProfile(party, index).ideologies.includes('Grantism'));
  const moved = { ...party, internationalAffiliations: ['IST / International Socialist Tendency'] };
  const result = withInternationalProfile(moved, index, undefined, { internationalAffiliations: moved.internationalAffiliations });
  assert.ok(result.ideologies.includes('Cliffism') && !result.ideologies.includes('Grantism'));
  // The stored record never changes, so nothing goes stale.
  assert.deepEqual(party.ideologies, ['Socialism']);
});

test('directory observers do not inherit doctrine from a bare affiliation label', () => {
  const party = { id: 'x', ideologies: [], internationalAffiliations: ['IST / International Socialist Tendency'] };
  const listing = { international: 'ist', relationship: 'observer', role: 'Observer', period: 'current', sourceType: 'directory' };
  const result = withInternationalProfile(party, index, { relationships: [listing] });
  assert.equal(result.internationalTies[0].role, 'Observer');
  assert.ok(!result.ideologies.includes('Cliffism'));
  const member = { ...listing, relationship: 'member', role: 'Full member' };
  const joined = withInternationalProfile(party, index, { relationships: [member] });
  assert.ok(joined.ideologies.includes('Cliffism'));
});

test('shared doctrine without membership is shown as such', () => {
  const party = catalog.parties.get('de-revolinks');
  const result = withInternationalProfile(party, index, evidence['de-revolinks']);
  assert.ok(result.ideologies.includes('Cliffism') && result.ideologies.includes('Trotskyism'));
  assert.equal(result.internationalTies[0].international.id, 'ist');
  assert.equal(result.internationalTies[0].relationship, 'tradition');
  assert.ok(!(result.internationalAffiliations ?? []).some(label => label.startsWith('IST')));
  assert.ok(searchParty(result, 'Cliffite'));
  assert.ok(searchParty(result, 'International Socialist Tendency'));
});

test('ideology evidence names known parties, canonical labels, sources and confidence', () => {
  const ids = new Set(registry.map(entry => entry.id));
  for (const [id, record] of Object.entries(evidence)) {
    assert.equal(applied.get(id)?.id, id, id);
    assert.ok(record.claims?.length || record.relationships?.length || record.notInherited?.length, id);
    const current = [];
    for (const claim of record.claims ?? []) {
      assert.deepEqual(canonicalIdeologies(claim.ideologies), claim.ideologies, id);
      assert.ok(['self-declared', 'programme', 'independent', 'informal', 'alignment', 'lineage'].includes(claim.basis), id);
      assert.ok(['current', 'historical'].includes(claim.period), id);
      assert.ok(['high', 'medium', 'low'].includes(claim.confidence), id);
      if (claim.international) assert.ok(ids.has(claim.international), `${id}: ${claim.international}`);
      current.push(...claim.ideologies.map(tag => [tag, claim.period, claim.url].join('|')));
    }
    assert.equal(new Set(current).size, current.length, `${id} repeats a source for a label`);
    for (const tie of record.relationships ?? []) assert.ok(ids.has(tie.international) && tie.relationship && ['current', 'historical'].includes(tie.period), id);
    for (const row of [...record.claims ?? [], ...record.relationships ?? [], ...record.notInherited ?? []]) assert.match(row.url, /^https?:\/\//, id);
  }
});

test('the applied catalog has traceable, unique labels and no rival doctrines from an international', () => {
  const rivals = ['Trotskyism', 'Marxism–Leninism', 'Left communism', 'Anarchism'];
  for (const [id, party] of applied) {
    if (party.id !== id) continue;
    const tags = party.ideologies ?? [];
    assert.equal(new Set(tags).size, tags.length, id);
    assert.deepEqual(new Set(completeIdeologies(tags)), new Set(tags), id);
    const own = new Set(party.ownIdeologies ?? tags);
    const added = tags.filter(tag => !own.has(tag));
    const explained = new Set(completeIdeologies([...own, ...(party.ideologyBasis ?? []).map(entry => entry.ideology)]));
    for (const tag of added) assert.ok(explained.has(tag), `${id}: ${tag}`);
    for (const { ideology } of party.historicalIdeologies ?? []) assert.ok(!tags.includes(ideology), `${id}: ${ideology}`);
    if (added.length) assert.ok(rivals.filter(tag => tags.includes(tag)).length <= Math.max(1, rivals.filter(tag => own.has(tag)).length), `${id}: ${tags}`);
  }
});

test('members of tendency-specific internationals do not keep only a generic ideology', () => {
  const index = internationalIndex(registry);
  const generic = /^(socialism|communism|marxism|revolutionary socialism|revolutionary communism|internationalism)$/i;
  const member = /^(former|historical constituent|founding|constituent|section|member|supporting|sympathizer|directory listing)/i;
  const missing = [...catalog.parties].filter(([id, party]) => party.id === id && party.ideologies?.length
    && party.ideologies.every(name => generic.test(name))
    && (party.rosterLinks ?? []).some(link => member.test(link.role)
      && ['Trotskyist', 'Maoist', 'Left communist'].includes(index.get(link.international)?.category))).map(([id]) => id);
  assert.deepEqual(missing, []);
  const network = catalog.parties.get('se-org-2974');
  for (const name of ['Communism', 'Trotskyism', 'Marxism']) assert.ok(network.ideologies.includes(name), name);
  assert.equal(network.position, 'far-left');
});

test('a low-confidence claim shows only when the organization states it itself', () => {
  const claim = basis => ({ ideologies: ['Socialism'], basis, period: 'current', confidence: 'low', url: 'https://example.org' });
  const shown = basis => canonicalIdeologies(withIdeologies({ id: 'xx-test', name: 'Test' }, new Map(), { claims: [claim(basis)] }).ideologies ?? []);
  assert.deepEqual(shown('self-declared'), ['Socialism']);
  assert.deepEqual(shown('independent'), []);
});
