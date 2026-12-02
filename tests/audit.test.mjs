import assert from 'node:assert/strict';
import test from 'node:test';
import { buildImport } from '../scripts/import.mjs';
import { buildAudit, renderReconciliation } from '../scripts/audit.mjs';

const active = { id: 'se-one', country: 'SE', nativeName: 'First Party', regions: [],
  status: 'active', verifiedAt: '2026-01-02', sources: [{ url: 'https://example.org/activity' }] };
const raw = { source: 'wikidata', country: 'SE', nativeName: 'Candidate', sourceId: 'SE:Q10', sourceUrl: 'https://www.wikidata.org/wiki/Q10' };

test('every seed and snapshot row has an outcome, including malformed and outside-scope records', () => {
  const seed = [active, { ...active, id: 'old', nativeName: 'Old Party', status: 'defunct' }];
  const snapshots = [raw, { ...raw, sourceId: 'same', nativeName: active.nativeName },
    { ...raw, sourceId: 'old', nativeName: 'Old Party' }, { ...raw, country: 'US' },
    { ...raw, country: null }, { ...raw, nativeName: null }];
  const result = buildImport({ seed, snapshots });
  assert.equal(result.outcomes.length, seed.length + snapshots.length);
  assert.deepEqual(result.outcomes.filter(row => row.kind === 'snapshot').map(row => row.outcome),
    ['pending-verification', 'merged-duplicate', 'excluded-defunct', 'outside-scope', 'pending-verification', 'pending-verification']);
  assert.equal(result.outcomes.find(row => row.sourceId === 'same').canonicalId, active.id);
  assert.equal(result.outcomes.find(row => row.country === 'US').canonicalId, null);
  const audit = buildAudit({ catalog: result.parties, result });
  assert.equal(Object.values(audit.summary.outcomes).reduce((sum, count) => sum + count, 0), 8);
  assert.equal(audit.summary.unlinkedRows, 3);
});

test('audit reconciles observed sources without treating missing tags or seat counts as zero', () => {
  const seed = [
    { ...active, ideologies: ['Communism'], representation: { seats: 0 } },
    { ...active, id: 'socialist', nativeName: 'Socialist Party', ideologies: ['Democratic socialism'], representation: null },
    { ...active, id: 'unknown', nativeName: 'Unknown Party' },
    { ...active, id: 'anti', nativeName: 'Anti Party', ideologies: ['Anti-communism'] },
  ];
  const result = buildImport({ seed, snapshots: [{ ...raw, nativeName: active.nativeName }] });
  const audit = buildAudit({ catalog: result.parties, result,
    acquisitionReport: { failures: [{ country: 'DK', error: 'Wikidata HTTP 429', httpStatus: 429 }] } });
  const sweden = audit.countries.find(row => row.id === 'SE');
  assert.equal(sweden.active, 4);
  assert.equal(sweden.communist, 1);
  assert.equal(sweden.otherSocialistOrLeft, 1);
  assert.equal(sweden.ideologyUnknown, 1);
  assert.equal(sweden.zeroRecordedSeats, 1);
  assert.equal(sweden.representationUnknown, 3);
  assert.equal(sweden.sourceRows.wikidata, 1);
  assert.equal(sweden.sourceRows['europe-party-map'], 0);
  assert.equal(sweden.lastRecordedVerification, '2026-01-02');
  const identity = audit.reconciliation.find(row => row.id === active.id);
  assert.deepEqual(identity.observedSources, ['base-seed', 'wikidata']);
  assert.ok(identity.notObservedIn.includes('ppdb'));
  assert.equal(audit.countries.find(row => row.id === 'DK').retrievalFailures.length, 1);
  assert.match(renderReconciliation(audit), /DK: HTTP 429/);
});

test('possible duplicates are reported without merging conflicting identities', () => {
  const seed = [{ ...active, qid: 'Q10' }, { ...active, id: 'se-other', qid: 'Q11' }];
  const result = buildImport({ seed, snapshots: [] });
  const audit = buildAudit({ catalog: result.parties, result });
  assert.equal(audit.summary.potentialDuplicateGroups, 1);
  assert.equal(result.parties.length, 2);
  assert.deepEqual(audit.potentialDuplicates[0].ids, ['se-one', 'se-other']);
});

test('curated source observations follow runtime aliases to one identity', () => {
  const curated = { ...active, id: 'curated-one' };
  const result = buildImport({ seed: [active], curated: [curated] });
  const audit = buildAudit({ catalog: [active], result, aliases: new Map([[curated.id, active.id]]) });
  assert.equal(audit.summary.inputRows, 2);
  assert.equal(audit.reconciliation.length, 1);
  assert.deepEqual(audit.reconciliation[0].observedSources, ['base-seed', 'curated-left']);
  assert.equal(audit.outcomes.find(row => row.source === 'curated-left').ingestionId, curated.id);
});
