import { countryNames } from './import-parse.mjs';
import { fold } from './shared.mjs';
import { isCommunistOrSocialist } from '../web/parties.js';

const mandatorySources = ['europe-party-map', 'political-party-picker', 'ppdb', 'europe-vote', 'wikidata'];
const countBy = (rows, key) => rows.reduce((counts, row) => {
  const value = row[key] ?? 'unknown';
  counts[value] = (counts[value] ?? 0) + 1;
  return counts;
}, Object.create(null));
const communist = row => isCommunistOrSocialist(row) && (row.ideologies ?? []).some(value => /communism|communist|marxism|marxist|trotsky|maoism|maoist/i.test(value)
  && !/anti[- ]?communis|anti[- ]?marxis/i.test(value));
const left = row => isCommunistOrSocialist(row) || (row.ideologies ?? []).some(value => /social democracy|social democratic|left[- ]wing|radical left/i.test(value));
const sourceMissing = row => !row.sources?.some(value => typeof value === 'string' ? /^https?:\/\//i.test(value) : /^https?:\/\//i.test(value?.url ?? ''));

export function buildAudit({ catalog, result, aliases = new Map(), acquisitionReport = null, referenceReport = null }) {
  const failures = [...(acquisitionReport?.failures ?? []), ...(referenceReport?.failures ?? [])];
  const outcomes = result.outcomes.map(row => aliases.has(row.canonicalId)
    ? { ...row, ingestionId: row.canonicalId, canonicalId: aliases.get(row.canonicalId) } : row);
  const records = new Map([...catalog, ...result.review, ...result.excluded].map(row => [row.id, row]));
  const observations = new Map();
  for (const row of outcomes) {
    if (!row.canonicalId) continue;
    if (!observations.has(row.canonicalId)) observations.set(row.canonicalId, new Set());
    observations.get(row.canonicalId).add(row.source);
  }
  const reconciliation = [...new Set([...records.keys(), ...observations.keys()])].map(id => {
    const sources = observations.get(id) ?? new Set();
    return {
    id, country: records.get(id)?.country ?? outcomes.find(row => row.canonicalId === id)?.country,
    name: records.get(id)?.nativeName ?? outcomes.find(row => row.canonicalId === id)?.name,
    observedSources: [...sources].sort(), notObservedIn: mandatorySources.filter(source => !sources.has(source)),
    };
  }).sort((a, b) => a.id.localeCompare(b.id, 'en'));
  const names = new Map();
  for (const row of records.values()) {
    const key = `${row.country}:${[...(row.regions ?? [])].sort().join(',')}:${fold(row.nativeName)}`;
    if (!names.has(key)) names.set(key, []);
    names.get(key).push(row);
  }
  const potentialDuplicates = [...names.values()].filter(rows => rows.length > 1).map(rows => ({
    country: rows[0].country, name: rows[0].nativeName, ids: rows.map(row => row.id).sort(),
    reason: 'Shared normalized full name and region scope; identity has not been established.',
  }));
  const countries = Object.entries(countryNames).map(([id, name]) => {
    const active = catalog.filter(row => row.country === id && row.status === 'active');
    const verified = active.map(row => row.verifiedAt).filter(value => /^\d{4}-\d{2}-\d{2}$/.test(value ?? '')).sort();
    return { id, name, sourceRows: { ...Object.fromEntries(mandatorySources.map(source => [source, 0])),
      ...countBy(outcomes.filter(row => row.country === id), 'source') },
      active: active.length, communist: active.filter(communist).length,
      otherSocialistOrLeft: active.filter(row => !communist(row) && left(row)).length,
      ideologyUnknown: active.filter(row => !row.ideologies?.length).length,
      zeroRecordedSeats: active.filter(row => !row.parliamentaryRepresentation?.length && row.representation?.seats === 0).length,
      representationUnknown: active.filter(row => !row.parliamentaryRepresentation?.length && row.representation?.seats == null).length,
      excludedDefunct: result.excluded.filter(row => row.country === id && ['defunct', 'dissolved', 'merged'].includes(row.status)).length,
      review: result.review.filter(row => row.country === id).length,
      missingLogos: active.filter(row => !row.logo).length, missingSources: active.filter(sourceMissing).length,
      potentialDuplicateGroups: potentialDuplicates.filter(row => row.country === id).length,
      lastRecordedVerification: verified.at(-1) ?? null,
      retrievalFailures: failures.filter(row => row.country === id),
    };
  });
  return {
    scope: 'Local input observations only; non-observation does not establish absence from a live source.',
    summary: { inputRows: outcomes.length, outcomes: countBy(outcomes, 'outcome'), sources: countBy(outcomes, 'source'),
      unlinkedRows: outcomes.filter(row => !row.canonicalId).length, potentialDuplicateGroups: potentialDuplicates.length },
    countries, outcomes, reconciliation, potentialDuplicates,
    retrievalFailures: failures,
  };
}

export function renderReconciliation(audit) {
  return `# Source reconciliation

Generated from local inputs by \`npm run update:parties\`. No live sources were queried by this rebuild.

${audit.summary.inputRows} seed, curated and external snapshot rows have documented outcomes. The machine-readable [source audit](source-audit.json) contains every acquisition/curation outcome, its resolved record ID, country source totals, possible duplicates, and each record's observed and unobserved mandatory sources. Retained records absent from current inputs remain listed with no new source observation. Browser workspaces and corrections are outside this source audit.

## Input outcomes

| Outcome | Rows |
| --- | ---: |
${Object.entries(audit.summary.outcomes).sort().map(([outcome, count]) => `| ${outcome} | ${count} |`).join('\n')}

## Source observations

Counts describe local input rows, including historical records and duplicates. Zero can mean that acquisition is incomplete. A source's failure to appear here does not establish that it omits an organization. Base-seed inputs preserve earlier evidence and corrections separately from the mandatory source snapshots.

| Source | Input rows | Linked identities observed |
| --- | ---: | ---: |
${[...new Set([...mandatorySources, ...Object.keys(audit.summary.sources)])].map(source => `| ${source} | ${audit.summary.sources[source] ?? 0} | ${audit.reconciliation.filter(row => row.observedSources.includes(source)).length} |`).join('\n')}

## Interpretation

- Counts describe input rows. Several rows can point to the same party. See [import coverage](IMPORT-COVERAGE.md) for counts of profiles and review entries.
- \`included\` and \`merged-duplicate\` refer to an active record or an observation linked to it. A new link alone does not establish activity.
- \`retained-published\` keeps a published record with a different status, including historical or restricted parties.
- \`reserved-id\` identifies an existing editor ID outside the main import. The observation stays in the audit without creating another party.
- \`pending-verification\` covers unresolved observations, including missing names. A link to a pending record does not verify its activity.
- Excluded records retain identifiers and evidence. Unknown geography or missing names remain explicitly accounted for, with no silent discard.
- Possible duplicates share a full name, country and region scope. They are review suggestions and are never merged by this report.
- Ideology counts use existing explicit tags. Missing tags are reported separately and do not establish that a country lacks communist or socialist organizations.
- Recorded zero seats is a narrow metadata count, not proof of extra-parliamentary status across all legislatures. Unknown representation is reported separately.

Potential duplicate groups: ${audit.summary.potentialDuplicateGroups}. Rows without a linked identity: ${audit.summary.unlinkedRows}.

## Latest acquisition failures

These are failures recorded by the latest available Wikidata and GitHub reference acquisition reports. EuropePartyMap artwork results are recorded in the separate [EuropePartyMap report](europe-party-map-report.json). Party Picker still needs an acquisition adapter.

${audit.retrievalFailures.length ? audit.retrievalFailures.map(row => `- ${row.country ?? row.source}: ${row.httpStatus ? 'HTTP ' + row.httpStatus : 'acquisition failed'}${row.retryAt ? '; retry after ' + row.retryAt : ''}.`).join('\n') : 'No failures recorded in the latest available acquisition reports. This does not establish full source coverage.'}
`;
}
