# PartyMapper

[Open PartyMapper](https://partymapper.pyramoe.com) · [Run locally](#run-locally) · [Editor guide](docs/editor.md) · [Export and restore](docs/exports-and-backups.md) · [Party database](docs/party-database.md) · [Development](docs/development.md)

PartyMapper is a single-user editor for political party maps. Start with a blank map, fill it from the bundled evidence, or build a scenario by hand. You can give a country a default party, make exceptions for individual regions, compare two scenarios, and export the result as an image, a table, or an editable map.

**Your work lives in the browser profile and site address you use.** The hosted editor needs no account. A local installation runs offline after setup. If you plan to switch browsers, move between the hosted and local editors, or clear site data, use **Export map → Back up all maps** first.

## Make your first map

Try a national choice with one regional exception. This example illustrates how the editor handles selections. It makes no claim about an election result.

1. Open [the editor](https://partymapper.pyramoe.com) and choose **Europe** under **Map region**. Use **+** beside **Saved maps** to start a new map if you already have one.
2. Select **Germany**. Choose **National** in the selection panel and search for `SPD`. Pick *Sozialdemokratische Partei Deutschlands*.
3. Choose **Bavaria** in the region menu or use **Pick a region on the map**. Pick `CSU`, *Christlich-Soziale Union in Bayern*.
4. Switch **Map detail** to **Regional**. Bavaria has its own choice. The other 15 German states inherit Germany's choice. Choose **Remove override** in Bavaria to see the national choice return, then use **Undo** to bring back the exception.
5. Rename the map and wait for **Saved locally**. Choose **Export map → Save map JSON** for an editable copy. Choose **Download PNG** for an image with the default PNG format selected.

On a phone, use **Map**, **Territories**, and **Parties** to switch panels. **Find a territory** opens search. On a keyboard, **Ctrl+K** or **⌘K** opens global search and **?** opens Help. The [editor guide](docs/editor.md) covers touch controls, shortcuts, filters and common surprises.

Want to try the same map without entering the picks? Copy the [sample map JSON](docs/exports-and-backups.md#file-format-examples) into a file named `germany.json` and choose **Export map → Import JSON**. Importing a single map adds a copy to **Saved maps**.

For Sweden, open any Swedish party’s details and expand **Browse all Swedish ballots**. Choose a national election or a council, then search by the Swedish ballot name. The results are available offline, including lists without a map profile.

For the United States, open a party’s details and expand **Browse Senate, governor and presidential ballots by state**. Choose an election and a state, then search by candidate or ballot label. For example, choose **U.S. Senate 2024** and **Texas**, then search for `Ted Brown`. The table keeps each party line separate and calculates shares using the whole ballot even while you search. For longer party histories, expand **Party results by office or state** to see national returns and state legislative results.

### Start with a rule instead

On a blank map, **Who governs**, **Largest parties**, **Main opposition** and **Oldest parties** fill unpicked territories in the current view. For a look at the proposed choices first, choose **Preview auto-fill**. Review the list and choose **Apply changes** or **Back**. A bulk fill takes one **Undo**.

For a comparison, duplicate the map, open **Auto-fill** and turn off **Only fill unpicked territories** before applying a second rule. **Compare** can highlight differences or copy individual selections. **Clear map** removes picks and territory styles across all views of the current map, including places you cannot currently see.

## Choose a workflow

| I want to… | Start here |
| --- | --- |
| Fill a blank map with governing groups, then make changes | [Ready-made maps, preview and paint](docs/editor.md#fill-many-territories) |
| Show separate ballots, regional parties or an overlapping parliament | [Geography and selections](docs/editor.md#choose-the-area-you-mean) |
| Compare scenarios without disturbing my original | [Duplicate and compare](docs/editor.md#compare-two-scenarios) |
| Change colors, fit logos, add a legend or play a timeline | [Presentation and statistics](docs/editor.md#style-and-examine-the-map) |
| Find a record, compare membership counts or check a source | [Party database and worked examples](docs/party-database.md) |
| Inspect a coalition, caucus, legislature or majority | [Parliament and linked organizations](docs/party-database.md#explore-a-parliament) |
| Add a custom party or correct a profile locally | [Local changes](docs/party-database.md#make-local-changes) |
| Share an image, spreadsheet, map link or backup | [Choose an export](docs/exports-and-backups.md#choose-an-export) |
| Recover a deleted map or diagnose a failed save | [Recovery checklist](docs/exports-and-backups.md#recover-your-work) |
| Change the code, refresh data or run tests | [Developer guide](docs/development.md) and [data maintenance](docs/data-maintenance.md) |

## What the map covers

The bundled [geography](data/geography.json) has **238 country-level entries**, **375 nested region shapes** and **57 optional parliamentary layers**. The editor combines **over 18,000 parties and organizations**, with local artwork for **over 10,000**. Initials can stand in for missing artwork. Historical parties, joint lists, international organizations and groups inside other parties all contribute to the total.

| Map region | What to expect |
| --- | --- |
| World | All country-level entries, including dependencies, microstates and separate political jurisdictions |
| Europe | European territories and shared transcontinental entries. This view also offers **EP group** colors. |
| North America | Canada, the United States, Mexico, Greenland, Central America and Caribbean territories |
| Latin America | South America, Mexico, Central America and the Caribbean |
| Africa | African territories, including Réunion, Mayotte and Saint Helena |
| Asia | Asian territories and shared entries including Turkey, Russia and the South Caucasus |
| Oceania | Australia, New Zealand and Pacific islands and dependencies |
| MENA | The Middle East and North Africa, with the wider area defined in the [geography guide](docs/geography.md) |

Views overlap. Changing the view preserves picks elsewhere. **Map detail** controls subdivision display independently. Regional boundaries follow differences in party availability, separate ballots and self-government, so some areas combine several administrative units. The [territory inventory](docs/geography.md#current-inventory) explains exceptions and the sources behind the shapes.

### Read the evidence behind the map

A party's presence in the catalog, eligibility for manual selection and eligibility for auto-fill are separate decisions. For instance, a historical party may be available for a scenario. A recorded zero seats and a missing seat count have different meanings. A founding-year timeline uses the parties you selected, even when those choices would be historically implausible together.

Open **Party database** to inspect records and **Parliament** for available chamber data. Check the source, jurisdiction and date of each figure before comparing parties. The [coverage history](COVERAGE.md) records evidence and unresolved gaps. The [database guide](docs/party-database.md#understand-the-counts) explains why the editor, catalog report and importer can give different totals.

## Run locally

Use Node.js **22 or later** with npm. From a terminal, clone the repository or open an existing checkout. On Windows, `setup.bat` installs the locked dependencies and `start.bat` starts the server. In a terminal on any supported platform, run these commands from the project directory.

```sh
npm ci --ignore-scripts
npm start
```

Open [http://127.0.0.1:4173](http://127.0.0.1:4173). Leave the terminal running while you edit. Wait for **Saved locally** before closing the tab. Stop the server with **Ctrl+C**. Subsequent sessions only need `npm start`.

The server listens on `127.0.0.1` and reads the editor, geography, catalog and logos from disk. Installation may need internet access. Ordinary local editing uses the bundled data. Opening external source links and fetching new evidence require a connection. See [local setup and troubleshooting](docs/development.md#local-development) for a different port, startup errors and workspace location.

## Share or back up a map

| Choose | What travels |
| --- | --- |
| **Copy map link** | The map configuration and party IDs at the current site address. A local loopback link points to the recipient's own computer. |
| **Save map JSON** | One editable map and its selected party records. The receiving editor uses its existing records for known IDs. |
| **Back up all maps** | All maps, favorites, custom parties and local party edits. Use this before migrating a workspace. |
| **Image or PDF** | PNG, SVG, JPEG, WebP or a one-page raster PDF, with presets up to 8K |
| **Territories in this view** | CSV, JSON or Markdown with a row per displayed area, optionally skipping unpicked areas |
| **Selected parties across the map** | CSV or JSON with one record per known selected party across the whole saved map |

Reopen map JSON or a backup with **Export map → Import JSON**, or drop the file onto the editor. A territory table or party list is for analysis. To reproduce a map later, keep its map JSON too. Read the [file formats and restoration rules](docs/exports-and-backups.md) before merging two workspaces.

## Build and verify

```sh
npm test
npm run test:browser
npm run build:pages
```

The Node tests cover the catalog, geography, saved maps, evidence, data import and rendering logic. The Pages build recreates `dist/` with the static editor, runtime datasets, referenced artwork and response headers.

The browser runner checks nine workflows in isolated Chromium profiles with remote requests blocked. A successful run ends with **9/9 browser suites passed.** It runs at most two suites at once. Set `PARTYMAPPER_BROWSER_WORKERS=1` on a resource-constrained machine or `PARTYMAPPER_BROWSER` to choose an executable. The [developer guide](docs/development.md#browser-checks) explains how to run an individual suite, diagnose a timeout and verify a change.

## Maintaining the party catalog

The editor already ships with its data. Run an import only when maintaining the catalog. Preview local reconciliation before writing.

```sh
npm run update:parties -- --dry-run
```

On Windows, `update-parties.bat --dry-run` runs the same check. The preview writes nothing. It checks existing saved IDs and aliases against the assembled catalog and summarizes changes and warnings. Review the [rebuild procedure](docs/data-maintenance.md#rebuild-the-main-catalog) before running `npm run update:parties`.

Published profiles keep reviewed corrections, including deliberately removed fields. Historical and restricted records retain their IDs. Acquiring a new source row alone cannot verify activity. The importer writes [its own tables](data/IMPORT-COVERAGE.md). Record research decisions and remaining gaps separately in [COVERAGE.md](COVERAGE.md) and [WORK.md](WORK.md).

## Data documentation

| Topic | Guides, evidence and reports |
| --- | --- |
| Data files and identity | [Maintenance procedure](docs/data-maintenance.md) · [Worldwide catalog report](data/catalog-coverage.json) · [Coverage history](COVERAGE.md) |
| Last written import | [Changes](data/IMPORT-CHANGELOG.md) · [Coverage](data/IMPORT-COVERAGE.md) · [Warnings and hashes](data/import-report.json) · [Reconciliation](data/SOURCE-RECONCILIATION.md) |
| Geography and control | [Boundaries and special cases](docs/geography.md) · [Groups that hold territory](docs/territorial-control.md) · [Belize research](docs/belize.md) |
| Elections, seats and alliances | [Parliament](docs/parliament.md) · [Coalitions](docs/coalitions.md) · [Joint lists](docs/joint-lists.md) · [Election source gaps](docs/election-source-gaps.md) · [Leading party gaps](docs/leading-party-gaps.md) |
| Activity and restrictions | [Historical organizations](docs/historical-organizations.md) · [Banned parties](docs/banned-parties.md) · [Restrictions](docs/party-restrictions.md) · [Activity review](docs/organization-activity-review.md) · [Profile gaps](docs/organization-profile-gaps.md) |
| Ideology | [Review queue](docs/ideology-review.md) · [Removed labels](docs/ideology-removals.md) · [Evidence rules](docs/data-maintenance.md#other-data-updates) |
| Source acquisition | [Wikidata](docs/wikidata.md) · [Reference sources](docs/references.md) · [PPDB fields](docs/ppdb-fields.json) · [PPDB coverage](docs/ppdb-coverage.csv) · [Dissolution review](docs/ppdb-dissolved-review.md) |
| Artwork | [Logo guide](docs/logos.md) · [Attribution index](data/logo-index.json) · [PPDB artwork gaps](docs/ppdb-missing-artwork.csv) |

## License

PartyMapper is developed by Moaaz Saadsson and licensed under [GNU AGPL-3.0-or-later](LICENSE). Boundary data, party artwork and reference datasets have their own terms. See the [geography sources](docs/geography.md#sources-and-regeneration), [logo attribution index](data/logo-index.json), [reference notes](docs/references.md) and [coverage history](COVERAGE.md) for attribution and outstanding reuse questions.
