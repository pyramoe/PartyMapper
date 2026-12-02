import assert from 'node:assert/strict';
import test from 'node:test';
import { mkdtemp, mkdir, writeFile, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildImport, runImport } from '../scripts/import.mjs';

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
    await runImport(directory);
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
    const preserved = await readFile(data('parties.json'), 'utf8');
    await writeFile(data('reference-snapshot.jsonl'), '{broken');
    await assert.rejects(runImport(directory), SyntaxError);
    assert.equal(await readFile(data('parties.json'), 'utf8'), preserved);
  } finally {
    // directory is the exact mkdtemp result, never a user-supplied path.
    await rm(directory, { recursive: true, force: true });
  }
});
