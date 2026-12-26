# Maintaining party and map data

The editor reads versioned data from the repository. Network acquisition is an explicit maintenance step. Opening the editor locally, editing a map, and rebuilding the main party snapshot work offline.

For a correction visible only in your own browser, use [Manage parties](party-database.md#make-local-changes) and [back up the workspace](exports-and-backups.md#move-or-restore-a-workspace). The procedures below change project files. See [the developer guide](development.md#follow-a-record-from-disk-to-the-map) for the order in which the editor assembles those files.

## Files the editor uses

| Input | Purpose |
| --- | --- |
| [`data/geography.json`](../data/geography.json) | Selectable worldwide territory and subdivision IDs, geometry, and map context |
| [`data/parties.json`](../data/parties.json) | Main published catalog, including hand-reviewed profiles, former parties, restrictions and redirects. It is both an input and an output of the importer. |
| [`data/curated-left.json`](../data/curated-left.json) and [`data/territory-parties.json`](../data/territory-parties.json) | Curated left-wing and separate-territory records merged into the catalog at startup |
| [`data/north-america-parties.json`](../data/north-america-parties.json) | Supplemental catalog for North America, the Caribbean, and Central America |
| [`data/world-parties.json`](../data/world-parties.json) | Worldwide catalog covering Asia, Africa, South America, Oceania, Middle East, international organizations (`country: "INT"`, `worldwide: true`), and curated additions |
| [`data/listed-parties.json`](../data/listed-parties.json) | Parties from Wikipedia's country lists of political parties that no other file has, most of them ended |
| [`data/transnational-parties.json`](../data/transnational-parties.json) | Shared organization metadata, stable national branch IDs, evidence, and references to common artwork |
| [`data/review.json`](../data/review.json) | Candidates available for database review and reviewed redirects used to resolve old IDs |
| [`data/ruling-list.json`](../data/ruling-list.json), [`data/europe-profiles.json`](../data/europe-profiles.json) and [`data/ppdb.json`](../data/ppdb.json) | Roster observations, researched fields and directory profiles |
| [`data/internationals.json`](../data/internationals.json) and [`data/ideology-evidence.json`](../data/ideology-evidence.json) | International memberships, inheritance rules, dated claims and relationships |
| [`data/international-history.json`](../data/international-history.json) and [`data/international-roster-review.json`](../data/international-roster-review.json) | Database-only historical organizations and ties, plus the December review of label-only pairs. Run `node scripts/international-coverage.mjs` to recount links and inspect outstanding labels. |
| [`data/parliaments.json`](../data/parliaments.json), [`data/affiliates.json`](../data/affiliates.json), [`data/affiliate-parties.json`](../data/affiliate-parties.json) and [`data/legislators.json`](../data/legislators.json) | Seat charts, organizations, their party records and member lists |
| [`data/logo-index.json`](../data/logo-index.json) and `data/logos/` | Local artwork, variants, and source and license information |

The browser merges these inputs with local custom parties and overrides in [`web/state.js`](../web/state.js) (`mergeCatalog`). Records marked `distinctOrganization: true` are never collapsed by shared `nativeName` or Wikidata `qid` (used, for example, for the five organizationally independent Bordigist International Communist Parties). Borderless international organizations marked `worldwide: true` (or `country: "INT"`) are available for manual selection across ordinary territories subject to status and any `excludedCountries`. Assembly picks require explicit eligibility. Contiguous cross-border rendering for single-identity multinational parties is controlled by `transnationalId` and [`web/transnational.js`](../web/transnational.js). IndexedDB stores the user's workspace independently from the bundled data.

## Rebuild the main catalog

Use the repository root with Node.js 22 or later. Start with the checked-in catalogs, queues and snapshots. The original seed alone cannot reproduce later research or saved-map identities. If `parties.json`, `review.json` or `excluded.json` is missing, the command stops before writing. Recover the missing file from the same revision or backup as the others and reapply any saved local corrections.

1. Check `git status --short` and finish any edits to the data files being imported. Inspect the input changes and any acquisition failures.
2. Run `npm run update:parties -- --dry-run` or `update-parties.bat --dry-run`. This calculates the proposed catalog, validates identity resolution and prints a summary without writing files. The existing reports still describe the previous written run.
3. Run `npm run update:parties` or `update-parties.bat` to apply the rebuild. Review `git diff --stat`, the changed party and queue entries, and the warnings in the import report. A second preview with unchanged inputs should show zero published additions, updates and removals.
4. Record findings, remaining gaps and source or license decisions in [COVERAGE.md](../COVERAGE.md) and [WORK.md](../WORK.md). The importer leaves both documents untouched.
5. Run `npm test`, `npm run test:browser` and `npm run build:pages`. Commit the reviewed inputs, outputs and notes together and push to `origin/main`.

### What a rebuild reads and writes

The [importer](../scripts/import.mjs) reads the preserved base seed, Party Picker and reference snapshots, available PPDB, EuropeVote, EuropePartyMap and Wikidata snapshots, and any local parliamentary rosters. A nonempty downloaded PPDB or EuropeVote snapshot replaces that source's older sample for this run. The original snapshot stays on disk. Neither import mode accesses the network or opens a browser workspace.

| File in `data/` | How to use it |
| --- | --- |
| [parties.json](../data/parties.json) | Published profiles in merge order. The editor uses these IDs for selections, favorites and overrides. |
| [review.json](../data/review.json) | Unresolved candidates and explicit redirects. Keep redirects even after the duplicate stops appearing in a source. |
| [excluded.json](../data/excluded.json) | Earlier exclusions and their evidence. They stay separate from published historical profiles. |
| [IMPORT-CHANGELOG.md](../data/IMPORT-CHANGELOG.md) and [import-report.json](../data/import-report.json) | Latest run's changes, record counts, warnings, acquisition details and snapshot hashes. `published` counts all main records. `active` counts the subset marked active. |
| [IMPORT-COVERAGE.md](../data/IMPORT-COVERAGE.md) | Generated source, country, chamber and metadata tables. Edit [the renderer](../scripts/coverage.mjs) to change their format. Keep hand-written research in the root coverage document. |
| [SOURCE-RECONCILIATION.md](../data/SOURCE-RECONCILIATION.md) and [source-audit.json](../data/source-audit.json) | Input outcomes, observed sources, potential duplicate groups and acquisition failures. An observation can refer to an alias of a party outside the main import. |

The source audit covers the main file, curated left and territory records, and the listed snapshot inputs. The compatibility check also loads the Americas, world, listed and affiliate catalogs, coalitions, transnational branches and ruling-list records in editor order. Those supplemental files stay read-only. The worldwide totals in [catalog-coverage.json](../data/catalog-coverage.json) describe a different stage of merging. The [ideology review](ideology-review.md) counts the assembled editor catalog once per canonical ID.

### Identity and evidence rules

- **Published IDs stay published.** Keep the row even if it is missing from a snapshot, has ended, is restricted, or lacks a verification date or citation. Its status and selection flags control availability. The importer warns about incomplete active profiles. It never makes a missing date current.
- **Preserve the order and the corrections.** A seed row cannot restore a deliberately removed field, expand corrected regional eligibility or overwrite a profile. Existing citations keep their labels, dates and licensing details. New unambiguous source links can add evidence. Replaying a known source ID leaves withdrawn citations and QIDs out of the profile.
- **Distinguish names from IDs.** `aliases` and `formerNames` are searchable names. `aliasIds` preserve old saved IDs. A reviewed duplicate uses `mergedInto`, and an additional source record can use `supplementOf`. Use `successors` for a different organization that succeeds an earlier party. A status of `merged` by itself keeps the historical identity.
- **Resolve collisions before adding records.** Published records take precedence over exclusions, then review entries. A compatible stale queue row contributes names, aliases, source links and citations. Conflicting countries, incompatible known QIDs, conflicting redirects or repeated IDs within one stored file stop the import. Keep separate organizations with intentionally shared names or QIDs marked `distinctOrganization: true`.
- **Treat acquisitions as observations.** Within a country, prefer an existing source and source ID, then a QID, then a matching full name and region scope. Acronyms alone carry no identity decision. Matches that resolve through several aliases to one party count once. Unresolved or ambiguous candidates stay in review. New active records require dated evidence. A roster can promote a reviewed identity under the [parliamentary rules](parliament.md).

### Diagnosing a failed rebuild

An identity error names the old ID and its changed or missing target. Look up both IDs in all catalogs and check `aliasIds`, `mergedInto`, `supplementOf`, the country, QID and merge order. Correct the input that claimed the ID and preview again. Never remove a redirect just to satisfy the check. For invalid JSON, restore or repair the named input and retry. Parsing and compatibility checks precede any output writes. The final writes replace files individually, so inspect the diff after an interrupted write and rerun from consistent inputs.

For a focused test, run `node --test tests/import.test.mjs tests/audit.test.mjs`. The [import tests](../tests/import.test.mjs) rebuild the checked-in snapshots twice in a temporary directory, compare profiles and every editor ID and alias, check manual selection eligibility, and exercise bad inputs, stale rosters and note preservation. These checks cover bundled data. Personal maps and edits belong to the browser profile and can be backed up separately through **Export map**.

## Other data updates

To update one country in the supplemental Americas catalog, edit [its builder](../scripts/build-north-america.mjs) and run `node scripts/build-north-america.mjs --country=BZ`, substituting the appropriate territory ID. The builder keeps records maintained outside it and only takes a replacement with a newer verification date. Review the diff, including the source history and regional scope. See [Belize coverage and sources](belize.md).

Use optional online commands when a source needs refreshing. [Wikidata](wikidata.md) and [reference acquisition](references.md) explain snapshot and cache handling. The [logo guide](logos.md) covers artwork acquisition and derivatives. The EuropePartyMap acquisition runs the main importer itself. Inspect source reports and review proposed changes before committing.

Keep stable IDs, aliases, previous source observations, and documented manual corrections. When resolving identities, check the jurisdiction and full names alongside source identifiers. Treat a missing dissolution date or an entry in a source list as insufficient evidence of current activity. Record the date and source for an activity decision, and preserve uncertainty in review where needed.

The transnational supplement can refer to an existing party by ID or define a current branch with its own country, regions, and evidence. Use `logoId` to point every branch at one entry in the local logo index. Active branches are available in affiliation autofill. When an organization already has an affiliation label, use the existing label mapping in [the transnational module](../web/transnational.js). Update the supplement directly and verify every changed branch against the geography and licensing evidence.

[`web/ideologies.js`](../web/ideologies.js) holds the one set of ideology names, their synonyms and the hierarchy. Record an ideology only where a source states it, and leave the field empty otherwise. Put a left–right position in `position`, never in `ideologies`. When a source uses a new variant of an existing ideology, add it to `SYNONYMS` there. Code that filters, counts or groups by ideology reads `ideologiesOf(party)`, not `party.ideologies`. `tests/ideologies.test.mjs` fails when a stored profile uses a variant.

Every ideology shown has a basis, and the party details name it. There are four places to record one:

- `ideologies` in a party file holds the labels a party has in its own right.
- [`data/ideology-evidence.json`](../data/ideology-evidence.json) adds labels with their evidence, keyed by party ID. A claim has `ideologies`, `basis` (`self-declared`, `programme`, `independent`, `informal`, `alignment` or `lineage`), `period` (`current` or `historical`), `confidence`, `url`, `sourceType` and, where it applies, `international`, `relationship` and `note`. A historical claim is shown under "Former ideologies" and never counts as current. A claim with `low` confidence is recorded but not shown, unless its basis is `self-declared`, for example a doctrine stated in the name of the organization. `notInherited` lists labels of an international that a party rejects.
- `relationships` in the same entry records a tie to an international that is not a membership: `informal`, `sympathizer`, `cooperation`, `alignment`, `tradition` or `former`. It is shown under "Ties to internationals", never as an affiliation.
- `inherits` in [`data/internationals.json`](../data/internationals.json) lists what sections take from an international. `inheritance` is `strong` for centralized internationals, `conditional` where only some labels carry over, and `none` for forums, broad alliances, unions and youth networks. Attendance, invitations and signatures pass nothing. A former membership passes labels to "Former ideologies" only.

Inherited and broader labels are worked out when the catalog loads (`web/internationals.js`), so they follow any change of affiliation. Never copy them into a party file. Leave out labels that only opponents use, and labels that contradict what is recorded, and list them under `uncertain` in [`data/ideology-review.json`](../data/ideology-review.json). `unconfirmed` there lists recorded labels that no readable source of the record names: add a source as a claim, or remove the label and list it under `removed`, which [the list of removals](ideology-removals.md) is written from.

`node scripts/ideology-review.mjs` prints the progress of the review and rewrites [the list of organizations without an ideology](ideology-review.md). `--next 20 --country PH` lists what to research next.

Election results, chamber membership, and government roles can come from different dates and should retain their own evidence. Unknown seat counts and reported zero seats carry different meanings. [See the parliamentary guide](parliament.md).

## What is left out

Youth, student and women's wings of parties are not in the catalog. Do not add them to `data/affiliate-sources.json` or a party file. Parties with youth or women in their name, and youth movements that belong to no party, stay.

Strictly local parties, regional branches of a national party and earlier names or versions of a current party are also left out. A local party with a national following or national relevance can stay. Give it `regions: []`, as for Örebropartiet, so that it can be chosen nationally.

A result from a state, provincial or other regional election needs `scope: "regional"`. Without it, the party list takes that election for the newest national one.

## Document a correction

1. Locate the party by stable ID in the [database](party-database.md). Compare the assembled profile with the original input, supplementary records, redirects and any local edits. When a figure comes from the chamber data, follow the [reviewed parliamentary inputs](parliament.md#seat-charts-organizations-and-legislators).
2. Record the source URL and the date or revision supporting the specific claim. A retrieval date, election date and activity check can all be different. For a measurement such as membership, preserve the reporting period, units, estimates and any lower bounds. Keep a branch's figures separate from national totals.
3. Keep prior evidence and record what changed and why. Use the existing identity for a name change. For separate organizations that shared a name, check their histories and regional scope before considering a merge. Verify old IDs against representative saved maps, including regional picks.
4. Update the report for the affected data. The main importer covers a limited set of files. Run `node scripts/catalog-coverage.mjs` for combined catalog gaps. For changes to ideology evidence, also inspect the [ideology review](ideology-review.md) and its source records. Check generated diffs for unintended edits.
5. Add a dated note to [COVERAGE.md](../COVERAGE.md) with the affected group, evidence, remaining uncertainty and count definitions. Record implementation and checks in [WORK.md](../WORK.md). Preserve earlier findings so readers can trace how the evidence changed.

## Adding a territory or region

Before adding a country, check for parties that contest only part of it. If any exist, define the smallest useful set of subdivisions in [the geography builder](../scripts/build-geography.mjs). Merge areas with identical party availability where possible. Assign every strictly regional party its exact `regions` codes. An empty list means nationwide coverage.

Use the [assembly definitions](../web/assemblies.js) for parliaments that overlap ordinary territory. Keep their picks independent of the national and regional selections. See [geographic conventions](geography.md#overlapping-parliaments) for examples.

1. Choose stable ISO alpha-2 and ISO 3166-2 identifiers where available. Document any local convention and whether a separately elected territory can inherit a parent assignment. Follow [the regeneration steps](geography.md#sources-and-regeneration) to rebuild `data/geography.json` and review the boundaries in each relevant view.
2. Add party records with their jurisdiction and regional eligibility. Preserve native names, useful aliases, and party identities. Record sources and dates for activity, results, membership, and roles as applicable.
3. Add a local flag and verify the rendering at ordinary zoom. Where logo artwork is available, retain the source, attribution, and license evidence in the index. The editor uses an abbreviation fallback for missing artwork.
4. Check territory selection and the party picker in the relevant modes, including regional overrides, and run `npm test`, `npm run test:browser`, and `npm run build:pages`. Record additions and open gaps in [coverage](../COVERAGE.md) and the [work log](../WORK.md).

Worldwide coverage requires selectability, sourced parties, and maintenance over time. Track missing geography, party activity, metadata, and artwork at the level where the gap occurs.
