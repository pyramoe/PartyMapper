export function renderCoverage({ report, reference, picker, wikidata, pickerCoverage, audit }) {
  const acquired = Object.entries(Object.groupBy(wikidata, row => row.country));
  const rosters = report.parliamentRosters ?? [];
  const checked = new Set(rosters.map(row => row.country));
  const missingRoster = report.countries.map(row => row.id).filter(id => !checked.has(id) && !['AX', 'FO', 'GL', 'GI', 'GG', 'JE', 'IM', 'NC', 'PMR', 'VA'].includes(id));
  return `# Party import coverage

Generated offline by \`npm run update:parties\`. The [maintained coverage notes](../COVERAGE.md) contain worldwide research, licensing evidence and historical counts. See the [import guide](../docs/data-maintenance.md) and [change summary](IMPORT-CHANGELOG.md).

## Scope

- Main file, before merging — ${report.published} published records, including ${report.active} marked active.
- Separate queues — ${report.review} in review and ${report.excluded} excluded.
- Main file plus the territory and curated left catalogs — ${report.catalogActive} active identities after merging. The country tables below cover the importer’s supported jurisdictions.
- Worldwide compatibility check — ${report.preservedIds} pre-existing runtime IDs and aliases checked against their previous targets. The other catalogs participate in this check only.

A stored status is an earlier decision. This rebuild performs no live verification. See [warnings and changes](import-report.json) for missing evidence, conflicts and individual IDs.

## Local source rows

| Input | Rows |
| --- | ---: |
| Base seed | ${report.inputs.seed} |
| EuropeVote | ${reference.filter(row => row.source === 'europe-vote').length} |
| PPDB | ${reference.filter(row => row.source === 'ppdb').length} |
| EuropePartyMap | ${reference.filter(row => row.source === 'europe-party-map').length} |
| Political Party Picker | ${picker.length} |
| Wikidata | ${wikidata.length} |
| Curated left | ${report.inputs.curated} |
| Territory records | ${report.inputs.territories} |

${rosters.length ? `## Imported parliamentary rosters

${rosters.length} chamber snapshots across ${checked.size} countries. Party details show source-linked chamber counts and the date checked. Sources can report affiliations, groups and independent seats. The roster notes identify cases that still need member-by-member reconciliation. See [parliamentary evidence and update procedure](../docs/parliament.md).

| ID | Chamber | Catalog entries | Seats recorded | Seats without a party link | Checked |
| --- | --- | ---: | ---: | ---: | --- |
${rosters.map(row => `| ${row.country} | [${row.chamber}](${row.url}) | ${row.catalogEntries} | ${row.seatsRecorded} | ${row.seatsWithoutPartyLink} | ${row.checkedAt} |`).join('\n')}

Jurisdictions without an imported roster in this set — ${missingRoster.join(', ')}. Upper-house and coalition coverage can be incomplete even where a chamber appears above.

` : ''}## Acquired Wikidata snapshots

Counts include historical and unverified organizations. Retrieval dates describe when a response was obtained. They do not verify activity. See the acquisition report for empty results and failures.

| ID | Records |
| --- | ---: |
${acquired.sort(([a], [b]) => a.localeCompare(b, 'en')).map(([id, rows]) => `| ${id} | ${rows.length} |`).join('\n')}

## Country and territory counts

Dependency records can appear under their parent country in national mode. Zero counts indicate gaps, except that no-party systems may legitimately have no entries. Counts include regional parties.

| ID | Territory | Active | Review | Local logos |
| --- | --- | ---: | ---: | ---: |
${report.countries.map(row => `| ${row.id} | ${row.name} | ${row.active} | ${row.review} | ${row.logos} |`).join('\n')}

## Source reconciliation and metadata gaps

[Source reconciliation](SOURCE-RECONCILIATION.md) summarizes all ${audit.summary.inputRows} input outcomes. The [machine-readable audit](source-audit.json) records every row, linked identity, per-country source count, potential duplicate and source non-observation. Zero means no row was observed in the available local input. A live source may have other records.

| ID | EPM | Picker | PPDB | EuropeVote | Wikidata | Base seed |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
${audit.countries.map(row => `| ${row.id} | ${row.sourceRows['europe-party-map']} | ${row.sourceRows['political-party-picker']} | ${row.sourceRows.ppdb} | ${row.sourceRows['europe-vote']} | ${row.sourceRows.wikidata} | ${row.sourceRows['base-seed'] ?? 0} |`).join('\n')}

Ideology counts use existing explicit tags and need country-by-country research. Recorded zero seats is a narrow metadata count and does not establish extra-parliamentary status across all legislatures. Unknowns are reported separately. Verification dates below are existing record dates, not checks performed by this rebuild.

| ID | Communist tags | Other socialist/left tags | Unknown ideology | Recorded zero seats | Unknown seats | Missing logos | Missing sources | Excluded defunct | Duplicate groups | Latest recorded verification |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
${audit.countries.map(row => `| ${row.id} | ${row.communist} | ${row.otherSocialistOrLeft} | ${row.ideologyUnknown} | ${row.zeroRecordedSeats} | ${row.representationUnknown} | ${row.missingLogos} | ${row.missingSources} | ${row.excludedDefunct} | ${row.potentialDuplicateGroups} | ${row.lastRecordedVerification ?? 'unknown'} |`).join('\n')}

Latest available acquisition failures — ${audit.retrievalFailures.length ? audit.retrievalFailures.map(row => `${row.country ?? row.source} (${row.httpStatus ? 'HTTP ' + row.httpStatus : row.error})`).join(', ') : 'none recorded'}. See acquisition reports for errors, retained snapshots and retry times. This is not a live audit of every mandatory source.

## Picker snapshot discrepancies

Counts compare the advertised list size with the retrieved rows.

| ID | Advertised | Retrieved | Snapshot status |
| --- | ---: | ---: | --- |
${Object.entries(pickerCoverage).filter(([, row]) => row.advertised !== row.retrieved).map(([id, row]) => `| ${id} | ${row.advertised ?? 'unknown'} | ${row.retrieved} | ${row.status} |`).join('\n')}
`;
}
