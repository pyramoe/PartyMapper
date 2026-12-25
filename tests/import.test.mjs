import assert from 'node:assert/strict';
import test from 'node:test';
import { copyFile, mkdtemp, mkdir, writeFile, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildImport, runImport } from '../scripts/import.mjs';
import { appCatalog } from './app-catalog.mjs';
import { readData } from '../scripts/shared.mjs';
import { partyCanBeSelected } from '../web/parties.js';

const active = { id: 'se-one', country: 'SE', nativeName: 'First Party', regions: [],
  status: 'active', verifiedAt: '2025-01-02', sources: [{ url: 'https://example.org/activity' }] };
const raw = { country: 'SE', nativeName: 'Unconfirmed Party', source: 'ppdb', sourceId: '42',
  sourceUrl: 'https://example.org/source', sourceStatus: 'active' };

test('snapshot membership cannot verify activity, and acronyms never establish identity', () => {
  const result = buildImport({ seed: [active, { ...active, id: 'undated', nativeName: 'Undated', verifiedAt: null }],
    snapshots: [raw, { ...raw, sourceId: '43', nativeName: 'Other Party', abbreviation: 'FP' }] });
  assert.deepEqual(result.parties, [active]);
  assert.equal(result.review.length, 3);
  assert.ok(result.review.every(row => row.status === 'pending'));
  assert.equal(result.review.find(row => row.nativeName === raw.nativeName).verifiedAt, null);
});

test('rebuild retains IDs, missing parties, manual decisions and contradictory evidence', () => {
  const prior = { ...active, nativeName: 'Corrected name', color: '#123456' };
  const result = buildImport({ seed: [active], previous: [prior, { ...active, id: 'missing', nativeName: 'Missing from source' }],
    snapshots: [{ ...raw, nativeName: prior.nativeName, dissolved: '2026' }] });
  assert.equal(result.parties.length, 2);
  const retained = result.parties.find(row => row.id === prior.id);
  assert.equal(retained.color, '#123456');
  assert.equal(retained.verifiedAt, active.verifiedAt);
  assert.equal(retained.sources.length, 2);
  assert.equal(result.warnings.length, 1);
  assert.equal(result.review.length, 0);
});

test('publication survives every activity decision, missing evidence and a replay of deleted fields', () => {
  const statuses = ['active', 'defunct', 'merged', 'banned', 'exiled', 'underground', 'inactive', 'unverified', 'uncertain'];
  const previous = statuses.map((status, i) => ({
    ...active, id: 'gb-' + (10 - i), country: 'GB', status, nativeName: 'Corrected ' + i,
    regions: ['GB-ENG'], aliasIds: ['old-' + i], aliases: ['Long name ' + i], formerNames: ['Before ' + i],
    manualSelectable: true, sources: [], verifiedAt: null, color: '#abc123', notes: 'Reviewed',
    results: [{ election: 'A', seats: 0 }], sourceRecords: [{ source: 'wikidata', sourceId: String(i) }],
  }));
  const seed = previous.map(({ id }) => ({ ...active, id, country: 'GB', qid: 'Q999', website: 'https://example.org/stale', representation: { seats: 9 } }));
  const state = structuredClone(previous);
  const result = buildImport({ previous, seed, snapshots: [{ ...raw, source: 'wikidata', sourceId: '0', country: 'GB', qid: 'Q999' }] });
  assert.deepEqual(result.parties, state);
  assert.deepEqual(previous, state);
  assert.deepEqual(result.review, []);
  assert.deepEqual(result.excluded, []);
  assert.ok(result.warnings.some(w => w.id === previous[0].id && /manual verification/.test(w.reason)));
  assert.equal(result.outcomes[1].outcome, 'retained-published');
});

test('stale queues, redirects and aliased seeds cannot replace a published identity', () => {
  const prior = { ...active, aliasIds: ['se-earlier'], aliases: ['Reviewed'], quality: 'curated' };
  const stale = { ...active, status: 'pending', nativeName: 'Original', verifiedAt: null, aliasIds: ['se-old'],
    sources: [{ url: active.sources[0].url, label: 'Older attribution', license: 'CC0' }] };
  const redirect = { ...active, id: 'se-branch', status: 'pending', mergedInto: active.id, reviewReason: 'Reviewed redirect' };
  const excluded = { ...redirect, id: 'se-excluded', status: 'merged' };
  const seed = ['se-old', 'se-earlier', 'se-branch', 'se-excluded'].map(id => ({ ...active, id }));
  const result = buildImport({ previous: [prior], review: [stale, redirect], excluded: [excluded], seed });
  assert.deepEqual(result.parties, [{ ...prior, aliases: ['Reviewed', 'Original'], aliasIds: ['se-earlier', 'se-old'],
    sources: [...prior.sources, ...stale.sources] }]);
  assert.deepEqual(result.review, [redirect]);
  assert.deepEqual(result.excluded, [excluded]);
  assert.equal(result.outcomes[0].canonicalId, active.id);
  assert.throws(() => buildImport({ previous: [prior, prior], seed: [] }), /duplicate stored party ID/);
  assert.throws(() => buildImport({ previous: [prior], review: [{ ...stale, country: 'FR' }], seed: [] }), /Conflicting stored identities/);
});

test('rosters follow old IDs without undoing status, eligibility, sources or corrected seats', () => {
  const url = 'https://example.org/house';
  const seat = { chamberId: 'SE-LC01', chamber: 'Riksdag', checkedAt: '2026-03-01', seats: 6, url };
  const previous = [{ ...active, aliasIds: ['se-old'], quality: 'curated', regions: ['SE-AB'],
    sources: [{ url, label: 'First observation' }, { url, label: 'Reviewed count' }],
    parliamentaryRepresentation: [seat, { chamber: 'Council', seats: 1 }] },
    { ...active, id: 'se-banned', status: 'banned', verifiedAt: null }];
  const roster = { ...seat, country: 'SE', checkedAt: '2026-02-01', parties: [
    { id: 'se-old', name: 'Former', seats: 9, regionalEligibility: { url, regions: [] } },
    { id: 'se-banned', name: 'Banned party', seats: 1 },
  ] };
  const run = snapshot => buildImport({ seed: [], previous, parliament: [snapshot] }).parties;
  assert.deepEqual(run(roster), previous);
  assert.deepEqual(run({ ...roster, parties: [] }), previous);
  assert.deepEqual(run({ ...roster, checkedAt: '2026-04-01' }), [
    { ...previous[0], parliamentaryRepresentation: [{ ...seat, checkedAt: '2026-04-01', seats: 9 }, previous[0].parliamentaryRepresentation[1]] },
    previous[1],
  ]);
});

test('a supplement and its party are one match, and retired seeds stay searchable without reappearing', () => {
  const party = { ...active, aliasIds: ['se-before'] };
  const result = buildImport({
    previous: [party], curated: [{ ...active, id: 'roster-entry', supplementOf: party.id }],
    seed: [{ ...active, id: 'se-before', nativeName: 'Earlier name' }],
    snapshots: [{ ...raw, nativeName: party.nativeName }, { ...raw, nativeName: 'Earlier name', sourceId: '44' }],
  });
  assert.deepEqual(result.parties, [party]);
  assert.deepEqual(result.review, []);
  assert.deepEqual(result.outcomes.filter(r => r.kind === 'snapshot').map(r => r.canonicalId), [party.id, party.id]);
});

test('ambiguous full names remain in review and excluded seed parties cannot reappear as active', () => {
  const result = buildImport({ seed: [active, { ...active, id: 'se-two' },
    { ...active, id: 'old', nativeName: 'Old Party', status: 'defunct' }],
    snapshots: [{ ...raw, nativeName: active.nativeName }, { ...raw, nativeName: 'Old Party' }] });
  assert.equal(result.review.length, 1);
  assert.match(result.review[0].reviewReason, /Ambiguous/);
  assert.equal(result.excluded[0].id, 'old');
});

test('conflicting QIDs cannot merge namesakes and exclusion decisions survive later rebuilds', () => {
  const first = buildImport({ seed: [{ ...active, qid: 'Q10' }],
    snapshots: [{ ...raw, nativeName: active.nativeName, qid: 'Q11' }] });
  assert.equal(first.parties[0].qid, 'Q10');
  assert.equal(first.review[0].qid, 'Q11');
  assert.match(first.warnings[0].reason, /conflicting/);
  const excluded = { ...first.review[0], status: 'defunct' };
  const second = buildImport({ seed: [], excluded: [excluded], snapshots: [raw] });
  assert.equal(second.excluded[0].id, excluded.id);
  assert.equal(second.review.length, 0);
});

test('parliament rosters promote linked parties, preserve historical evidence, and replace a refreshed chamber', () => {
  const pending = { id: 'gb-two', country: 'GB', nativeName: 'Second Party', status: 'pending', regions: ['GB-WLS'] };
  const commons = { country: 'GB', chamberId: 'GB-LC01', chamber: 'House of Commons',
    checkedAt: '2026-12-02', url: 'https://example.org/commons',
    parties: [{ id: pending.id, name: pending.nativeName, seats: 2 },
      { name: 'Independent', affiliation: 'Independent', seats: 1 }] };
  const lords = { ...commons, chamberId: 'GB-UC01', chamber: 'House of Lords', url: 'https://example.org/lords' };
  const result = buildImport({ seed: [], review: [{ ...pending, representation: { seats: 1 } }], parliament: [commons, lords] });
  assert.equal(result.review.length, 0);
  assert.equal(result.parties.length, 1);
  const [party] = result.parties;
  assert.equal(party.id, pending.id);
  assert.deepEqual(party.regions, pending.regions);
  assert.equal(party.verifiedAt, commons.checkedAt);
  assert.equal(party.representation.seats, 1);
  assert.deepEqual(party.parliamentaryRepresentation.map(entry => entry.chamberId), ['GB-LC01', 'GB-UC01']);
  const refreshed = buildImport({ seed: [], previous: [party], parliament: [{ ...commons, parties: commons.parties.slice(1) }] });
  assert.deepEqual(refreshed.parties[0].parliamentaryRepresentation.map(entry => entry.chamberId), ['GB-UC01']);
  assert.throws(() => buildImport({ seed: [], parliament: [commons] }), /Unresolved parliamentary identity/);
});

test('snapshot rebuild is repeatable and malformed input leaves generated files intact', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'partymapper-import-'));
  const data = name => join(directory, 'data', name);
  try {
    await mkdir(join(directory, 'data'));
    for (const [file, content] of Object.entries({
      'base-seed.jsonl': JSON.stringify(active), 'reference-snapshot.jsonl': JSON.stringify(raw),
      'picker-snapshot.jsonl': '', 'curated-left.json': '[]', 'territory-parties.json': '[]',
    })) await writeFile(data(file), content);
    const notes = Buffer.from('\uFEFF# Coverage\r\n\r\n## Research\r\nÅland and Sámi sources\r\n\r\n## Earlier import snapshot\nHand correction.  ');
    const coverage = join(directory, 'COVERAGE.md');
    await writeFile(coverage, notes);
    const preview = await runImport(directory, { dryRun: true });
    assert.deepEqual(preview.changes.added, [active.id]);
    for (const file of ['parties.json', 'review.json', 'import-report.json', 'IMPORT-COVERAGE.md']) {
      await assert.rejects(readFile(data(file)), { code: 'ENOENT' });
    }
    await runImport(directory);
    assert.match(await readFile(data('IMPORT-COVERAGE.md'), 'utf8'), /1 published records, including 1 marked active/);
    const first = await readFile(data('review.json'), 'utf8');
    await runImport(directory);
    assert.equal(await readFile(data('review.json'), 'utf8'), first);
    assert.equal(JSON.parse(await readFile(data('import-report.json'), 'utf8')).changes.updated.length, 0);
    await writeFile(data('ppdb-snapshot.jsonl'), JSON.stringify({ ...raw, sourceId: '43', nativeName: 'New source candidate' }));
    const refreshed = await runImport(directory);
    assert.equal(refreshed.inputs.reference, 1, 'The downloaded PPDB snapshot replaces the bundled PPDB sample.');
    const audit = JSON.parse(await readFile(data('source-audit.json'), 'utf8'));
    assert.deepEqual(audit.outcomes.filter(row => row.kind === 'snapshot').map(row => row.sourceId), ['43']);
    const retainedReview = JSON.parse(await readFile(data('review.json'), 'utf8'));
    assert.ok(retainedReview.some(row => row.nativeName === raw.nativeName), 'An absent source row must not erase a retained record.');
    assert.deepEqual(await readFile(coverage), notes);
    const preserved = await readFile(data('parties.json'), 'utf8');
    const savedQueue = await readFile(data('review.json'));
    await rm(data('review.json'));
    await assert.rejects(runImport(directory), /Missing stored catalog file: review.json/);
    await assert.rejects(readFile(data('review.json')), { code: 'ENOENT' });
    assert.equal(await readFile(data('parties.json'), 'utf8'), preserved);
    await writeFile(data('review.json'), savedQueue);
    // A new seed claims a saved alias that belongs to a supplemental record.
    const other = { ...active, id: 'se-other', nativeName: 'Another party', aliasIds: ['se-before'] };
    await writeFile(data('world-parties.json'), JSON.stringify([other]));
    await writeFile(data('base-seed.jsonl'), JSON.stringify({ ...active, id: 'se-before' }));
    assert.deepEqual((await runImport(directory)).changes.added, []);
    await writeFile(data('base-seed.jsonl'), JSON.stringify({ ...active, id: 'se-new', nativeName: other.nativeName }));
    await assert.rejects(runImport(directory), /Import would change saved ID/);
    assert.equal(await readFile(data('parties.json'), 'utf8'), preserved);
    await writeFile(data('reference-snapshot.jsonl'), '{broken');
    await assert.rejects(runImport(directory), SyntaxError);
    assert.equal(await readFile(data('parties.json'), 'utf8'), preserved);
    assert.deepEqual(await readFile(coverage), notes);
  } finally {
    // directory is the exact mkdtemp result, never a user-supplied path.
    await rm(directory, { recursive: true, force: true });
  }
});

test('a complete offline rebuild preserves every published profile, saved ID and alias target', async t => {
  const directory = await mkdtemp(join(tmpdir(), 'partymapper-replay-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const data = name => join(directory, 'data', name);
  await mkdir(join(directory, 'data'));
  const inputs = [
    'parties', 'review', 'excluded', 'curated-left', 'territory-parties', 'north-america-parties',
    'world-parties', 'listed-parties', 'affiliate-parties', 'transnational-parties', 'ruling-list',
    'parliament-rosters', 'logo-index', 'picker-snapshot-coverage', 'wikidata-report', 'references-report',
  ].map(name => name + '.json');
  for (const name of ['base-seed', 'reference-snapshot', 'picker-snapshot', 'wikidata-snapshot',
    'ppdb-snapshot', 'europe-vote-snapshot', 'europe-party-map-snapshot']) inputs.push(name + '.jsonl');
  await Promise.all(inputs.map(name => copyFile(new URL('../data/' + name, import.meta.url), data(name))));
  const read = async name => JSON.parse(await readFile(data(name + '.json'), 'utf8'));
  const before = readData('parties');
  const report = await runImport(directory);
  const after = await read('parties'), queue = await read('review');
  assert.deepEqual(report.changes.removed, []);
  assert.equal(report.published, after.length);
  assert.equal(report.active, after.filter(p => p.status === 'active').length);
  // An old queue record can supply additional evidence and aliases only.
  const additive = ['aliases', 'aliasIds', 'formerNames', 'sources', 'sourceRecords'];
  for (const [index, prior] of before.entries()) {
    const next = { ...after[index] };
    for (const key of additive) {
      assert.deepEqual((next[key] ?? []).slice(0, prior[key]?.length ?? 0), prior[key] ?? [], prior.id + ' ' + key);
      if (key in prior) next[key] = prior[key];
      else delete next[key];
    }
    assert.deepEqual(next, prior, prior.id);
  }
  const saved = new Map([...appCatalog().parties].map(([id, party]) => [id, [party.id, partyCanBeSelected(party)]]));
  assert.equal(report.preservedIds, saved.size);
  const rebuilt = appCatalog(after, queue);
  for (const [id, [target, selectable]] of saved) {
    const party = rebuilt.lookup(id);
    assert.equal(party?.id, target, id);
    assert.equal(partyCanBeSelected(party), selectable, id);
  }
  const second = await runImport(directory);
  assert.deepEqual(second.changes, { added: [], updated: [], removed: [] });
  assert.deepEqual(await read('review'), queue);
  assert.deepEqual(await read('excluded'), readData('excluded'));
});
