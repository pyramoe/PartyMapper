# Source reconciliation

Generated from local inputs by `npm run update:parties`. No live sources were queried by this rebuild.

7571 seed, curated and external snapshot rows have documented outcomes. The machine-readable [source audit](source-audit.json) contains every acquisition/curation outcome, its resolved record ID, country source totals, possible duplicates, and each record's observed and unobserved mandatory sources. Retained records absent from current inputs remain listed with no new source observation. Browser workspaces and corrections are outside this source audit.

## Input outcomes

| Outcome | Rows |
| --- | ---: |
| excluded-defunct | 13 |
| included | 723 |
| merged-duplicate | 510 |
| outside-scope | 20 |
| pending-verification | 6305 |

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
| curated-left | 88 | 88 |
| territory-records | 43 | 43 |
| parliament-roster | 241 | 195 |

## Interpretation

- An included record has a previously recorded active decision. Linking another source to it is a duplicate resolution, not fresh activity verification.
- Pending records remain outside ordinary contemporary selection. A link to an existing pending record does not verify its activity.
- Excluded records retain identifiers and evidence. Unknown geography or missing names remain explicitly accounted for, with no silent discard.
- Possible duplicates share a full name, country and region scope. They are review suggestions and are never merged by this report.
- Ideology counts use existing explicit tags. Missing tags are reported separately and do not establish that a country lacks communist or socialist organizations.
- Recorded zero seats is a narrow metadata count, not proof of extra-parliamentary status across all legislatures. Unknown representation is reported separately.

Potential duplicate groups: 518. Rows without a linked identity: 846.

## Latest acquisition failures

These are failures recorded by the latest available Wikidata and GitHub reference acquisition reports. EuropePartyMap artwork results are recorded in the separate [EuropePartyMap report](europe-party-map-report.json). Party Picker still needs an acquisition adapter.

No failures recorded in the latest available acquisition reports. This does not establish full source coverage.
