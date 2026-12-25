# Source reconciliation

Generated from local inputs by `npm run update:parties`. No live sources were queried by this rebuild.

10261 seed, curated and external snapshot rows have documented outcomes. The machine-readable [source audit](source-audit.json) contains every acquisition/curation outcome, its resolved record ID, country source totals, possible duplicates, and each record's observed and unobserved mandatory sources. Retained records absent from current inputs remain listed with no new source observation. Browser workspaces and corrections are outside this source audit.

## Input outcomes

| Outcome | Rows |
| --- | ---: |
| excluded-defunct | 107 |
| included | 1031 |
| merged-duplicate | 524 |
| outside-scope | 20 |
| pending-verification | 7954 |
| reserved-id | 621 |
| retained-published | 4 |

## Source observations

Counts describe local input rows, including historical records and duplicates. Zero can mean that acquisition is incomplete. A source's failure to appear here does not establish that it omits an organization. Base-seed inputs preserve earlier evidence and corrections separately from the mandatory source snapshots.

| Source | Input rows | Linked identities observed |
| --- | ---: | ---: |
| europe-party-map | 1297 | 1297 |
| political-party-picker | 727 | 727 |
| ppdb | 2628 | 1779 |
| europe-vote | 513 | 513 |
| wikidata | 1333 | 1333 |
| base-seed | 701 | 701 |
| curated-left | 2704 | 2390 |
| territory-records | 117 | 117 |
| parliament-roster | 241 | 195 |

## Interpretation

- Counts describe input rows. Several rows can point to the same party. See [import coverage](IMPORT-COVERAGE.md) for counts of profiles and review entries.
- `included` and `merged-duplicate` refer to an active record or an observation linked to it. A new link alone does not establish activity.
- `retained-published` keeps a published record with a different status, including historical or restricted parties.
- `reserved-id` identifies an existing editor ID outside the main import. The observation stays in the audit without creating another party.
- `pending-verification` covers unresolved observations, including missing names. A link to a pending record does not verify its activity.
- Excluded records retain identifiers and evidence. Unknown geography or missing names remain explicitly accounted for, with no silent discard.
- Possible duplicates share a full name, country and region scope. They are review suggestions and are never merged by this report.
- Ideology counts use existing explicit tags. Missing tags are reported separately and do not establish that a country lacks communist or socialist organizations.
- Recorded zero seats is a narrow metadata count, not proof of extra-parliamentary status across all legislatures. Unknown representation is reported separately.

Potential duplicate groups: 569. Rows without a linked identity: 846.

## Latest acquisition failures

These are failures recorded by the latest available Wikidata and GitHub reference acquisition reports. EuropePartyMap artwork results are recorded in the separate [EuropePartyMap report](europe-party-map-report.json). Party Picker still needs an acquisition adapter.

No failures recorded in the latest available acquisition reports. This does not establish full source coverage.
