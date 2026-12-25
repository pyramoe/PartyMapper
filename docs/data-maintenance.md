# Maintaining party and map data

The editor reads versioned data from the repository. Network acquisition is an explicit maintenance step. Opening the editor locally, editing a map, and rebuilding the main party snapshot work offline.

## Files the editor uses

| Input | Purpose |
| --- | --- |
| [`data/geography.json`](../data/geography.json) | Selectable worldwide territory and subdivision IDs, geometry, and map context |
| [`data/parties.json`](../data/parties.json) | Main imported European party catalog generated from local snapshots and existing decisions |
| [`data/curated-left.json`](../data/curated-left.json) and [`data/territory-parties.json`](../data/territory-parties.json) | Curated left-wing and separate-territory records merged into the catalog at startup |
| [`data/north-america-parties.json`](../data/north-america-parties.json) | Supplemental catalog for North America, the Caribbean, and Central America |
| [`data/world-parties.json`](../data/world-parties.json) | Worldwide catalog covering Asia, Africa, South America, Oceania, Middle East, international organizations (`country: "INT"`, `worldwide: true`), and curated additions |
| [`data/listed-parties.json`](../data/listed-parties.json) | Parties from Wikipedia's country lists of political parties that no other file has, most of them ended |
| [`data/transnational-parties.json`](../data/transnational-parties.json) | Shared organization metadata, stable national branch IDs, evidence, and references to common artwork |
| [`data/review.json`](../data/review.json) | Pending candidates available for database review |
| [`data/logo-index.json`](../data/logo-index.json) and `data/logos/` | Local artwork, variants, and source and license information |

The browser merges these inputs with local custom parties and overrides in [`web/state.js`](../web/state.js) (`mergeCatalog`). Records marked `distinctOrganization: true` are never collapsed by shared `nativeName` or Wikidata `qid` (used, for example, for the five organizationally independent Bordigist International Communist Parties). Borderless international organizations marked `worldwide: true` (or `country: "INT"`) are selectable in any territory worldwide. Contiguous cross-border rendering for single-identity multinational parties is controlled by `transnationalId` and [`web/transnational.js`](../web/transnational.js). IndexedDB stores the user's workspace independently from the bundled data.

## Rebuild or refresh

1. For an offline rebuild, run `npm run update:parties`. It reconciles the main imported catalog and writes the review and exclusion datasets, [the import report](../data/import-report.json), [coverage](../COVERAGE.md), and [source reconciliation](../data/SOURCE-RECONCILIATION.md).
2. To update one country in the supplemental Americas catalog, edit [its builder](../scripts/build-north-america.mjs) and run `node scripts/build-north-america.mjs --country=BZ`, substituting the appropriate territory ID. This updates generated IDs for that country and retains other records in the snapshot. A full rebuild can replace hand-maintained data, so inspect its diff before using it. The editor and Pages build both load the supplemental file. The main importer does not read or regenerate it. [Belize coverage and sources](belize.md)
3. Use optional online commands when a source needs refreshing. [Wikidata](wikidata.md) and [reference acquisition](references.md) explain snapshot and cache handling. The [logo guide](logos.md) covers artwork acquisition and derivatives. Inspect source reports and review proposed changes before committing.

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

## Adding a territory or region

1. Choose stable ISO alpha-2 and ISO 3166-2 identifiers where available. Document any local convention and whether a separately elected territory can inherit a parent assignment. Update the [geography builder](../scripts/build-geography.mjs) and review the generated boundaries in the relevant views.
2. Add party records with their jurisdiction and regional eligibility. Preserve native names, useful aliases, and party identities. Record sources and dates for activity, results, membership, and roles as applicable.
3. Add a local flag and verify the rendering at ordinary zoom. Where logo artwork is available, retain the source, attribution, and license evidence in the index. The editor uses an abbreviation fallback for missing artwork.
4. Check territory selection and the party picker in the relevant modes, including regional overrides, and run `npm test`, `npm run test:browser`, and `npm run build:pages`. Record additions and open gaps in [coverage](../COVERAGE.md) and the [work log](../WORK.md).

Worldwide coverage requires selectability, sourced parties, and maintenance over time. Track missing geography, party activity, metadata, and artwork at the level where the gap occurs.
