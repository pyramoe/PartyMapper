# PartyMapper

PartyMapper is an offline-first worldwide editor for creating, comparing, and exporting political party maps. It covers **238 countries and territories**, **361 regional subdivisions**, and **57 optional layers** for overlapping parliaments such as the Sámi Parliaments, Serbia's national minority councils and India's autonomous district councils. The combined catalog includes **18,000+ parties and organizations**, including historical records and borderless international organizations. More than **10,000** have displayable local artwork. The rest show initials.

[Open PartyMapper](https://partymapper.pyramoe.com) · [Geographic coverage](docs/geography.md) · [Party data coverage](COVERAGE.md) · [Work log](WORK.md)

## What you can map today

- **World** covers sovereign states, autonomous regions, microstates, dependencies, and disputed or separate-ballot territories across Europe, the Americas, Africa, Asia, and Oceania.
- **Europe** includes all European countries, microstates, dependencies, and regional subdivisions in 24 of them, from Germany's 16 states and Spain's 17 communities to Czechia's 14 regions.
- **North America** includes Canada's 13 provinces and territories, the United States (50 states + DC), Mexico (3 areas), Caribbean countries and dependencies, and Central America (including Belize, Costa Rica, and Panama), plus Greenland.
- **Latin America** focuses on South America, Central America, Mexico, and the Caribbean, with 15 areas in Argentina and two in Bolivia.
- **Africa, Asia, and Oceania** appear in the World view. India (36 states and union territories), Ethiopia, Australia, Iran, the Philippines, Pakistan, Japan and 16 other countries there have subdivisions. [See the territory inventory and coverage boundaries](docs/geography.md).

Party records include native and English names, aliases and former names, colors and border-fitted logos, ideological tags, canonical European and international affiliations (`ABBR / Full Name`), election results, legislative seats, government or opposition roles, and documented bilateral relationships. Single-identity multinational parties (such as Volt Europa, MERA25/DiEM25, Hizb ut-Tahrir, A-APRP, ICC, EDE, the International Paneuropean Union, NMR, and cross-border UK/Irish/French/Middle Eastern branches) merge contiguously across national borders with unified logos and colors, while worldwide borderless organizations (`country: "INT"`, `worldwide: true`) can be selected in any territory worldwide. [See how records are sourced and reviewed](docs/data-maintenance.md).

## Make a map

On phones and smaller tablets, use **Map**, **Territories**, and **Parties** to switch panels. Choose **Find a territory** to search, then tap a party to return to the map. **Sort & filter** opens more options, and **Clear filters** restores the list. Saved maps and map regions are under **Territories**. Open **More → Help** for a guide, or press **?** on a keyboard.

On a blank map, **Preview auto-fill** turns on review before you choose a rule. **Clear map** asks for confirmation because it removes picks and territory styles in every region of the current map. Use **Undo** to reverse it.

Press **Ctrl+K** (or choose the search box at the top) to jump to a country, region, party or action.

1. Pick **World**, **Europe**, **North America**, **Latin America**, **Africa**, **Asia**, **Oceania**, or **MENA**. Use **Map detail** to show countries, all supported subdivisions, or subdivisions for individual countries.
2. Click the map or search for a country or region. In National mode, select a country and click **Pick a region on the map**, then click an outlined region and choose its party. You can also use the region dropdown. Click **National** to return to the country's default. Removing a regional override restores the national pick. Separate ballots have their own selections. Search the party list by name or abbreviation, or filter by ideology, affiliation, position, or role.
3. Use **Auto-fill** to populate territories worldwide by size, government or opposition role, EP group, international affiliation, ideology, political position, founding period, or color family. **Stats** summarizes the current map, and **Games** tests what you know about parties.
4. Adjust labels, colors, the legend, and logo display in **Map settings**. Adjacent areas with matching or contiguous multinational parties can share a label and logo, and regional overrides are retained when you switch modes.
5. Use **Export map** for SVG, PNG, JPEG, WebP, or PDF (presets through 8K). Export map JSON to back up or move an editable map, or export the selected parties as CSV or JSON.

In **Find a territory**, type a name or code such as `ES-CT`. Press Enter to open the exact match or first result. Use the arrow keys to browse results and Escape to return to the search field.

In **Auto-fill**, **Governing group** includes nonparty authorities and factions. **Largest party or group** uses parliamentary seats where meaningful and otherwise falls back to the governing group. See [coverage and exceptions](COVERAGE.md). To preview the result, check **Review changes before applying** to see each proposed selection. **Back** discards the preview. **Apply changes** keeps the displayed choices, including random picks. Undo reverses the whole fill in one step.

Check **Only parties with seats in parliament** to leave out parties without national seats under any rule. Territories without such a party stay unpicked. **Largest coalition partner**, **Smallest in parliament** and the most left-wing and right-wing rules also leave a territory unpicked when its data has no clear answer, such as a parliament with one party.

To start quickly, choose **Who governs**, **Largest parties**, **Main opposition** or **Oldest parties** under **Start with a ready-made map**. They fill only unpicked territories. To apply a rule one territory at a time, check **Paint: apply only where I click** in **Auto-fill**, choose the rule, then click the map. Press Escape to stop.

Colour the map by **Party**, **EP group**, **Spectrum**, government **Role** or founding **Era**. **Role** also marks groups that hold territory in a civil war, such as the RSF in Sudan. Except in Party mode, a key shows how many territories fall in each group. Click a group to highlight it on screen; highlights are never exported. Right-click a territory to highlight every area held by its party.

To watch the map fill up in the order its parties were founded, choose **Era** or open **Stats**, then **Play timeline**. Drag the slider to stop at a year.

**Games** has four games. They never change your map, and scores stay in your browser.

- **Mystery party**: one party a day, the same for everyone on the same version. Each of eight guesses gives clues about country, position, founding year, seats and ideologies, and sharpens the logo. **Copy result** makes a summary that does not reveal the party.
- **Logo quiz**: name the party from its logo.
- **Older or newer**: say whether a party was founded before or after another.
- **Find the country**: place ten parties on an empty map of the current map region. Close guesses earn points too.

**Compare** lists the differences between this map and another saved map. You can copy the other map's picks into your unpicked territories or highlight the differences.

**Parliament** opens the legislature of the selected territory. **Seats** charts every seat and adds up a coalition against the majority. **Members** lists each person's party, parliamentary group and caucuses. **Organizations** shows the caucuses, factions and allied groups linked to each party. Member lists cover a limited set of chambers; see [coverage](COVERAGE.md).

Named maps, custom parties, and party overrides are saved in IndexedDB for the browser profile and site address you use. The hosted version requires no account. **Copy map link** shares the map configuration on the current site address. Use map JSON to transfer maps with custom party records or between the hosted site and your local copy.

If saving fails, use **Retry save** in the footer. For a backup of the current map, choose **Export map → Save map JSON** before closing the tab. After deleting a map, use **Restore** under Saved maps to recover it and its undo history. Only the most recent deletion can be restored, and only until the tab closes or reloads.

**Export map** can also back up all saved maps and custom parties to one file. Import a map or a backup by dropping the file on the window. Restoring a backup adds its maps and never replaces the ones you have.

Choose **Export map → Territories CSV** for a row per area in the current map region and detail level. The file includes unpicked territories and retains unknown party IDs as `unresolved`. The two selected-party downloads list unique known parties across the entire saved map.

## Run locally

Install Node.js 22 or later. On Windows, run `setup.bat` once and then `start.bat`. On other platforms, or from a terminal on Windows:

```sh
npm ci --ignore-scripts
npm start
```

Open [127.0.0.1:4173](http://127.0.0.1:4173). The server binds to loopback and serves the editor, geography, catalogs, and logo files from disk. After setup, ordinary use works completely offline.

## Build and verify

```sh
npm test
npm run test:browser
npm run build:pages
```

`npm run test:browser` runs eight suites together, followed by the organization checks across three Chromium pages. It checks the editor workflow with remote requests blocked. Set `PARTYMAPPER_BROWSER` if Chromium is installed at a custom path. In restricted environments, set the test-only `PARTYMAPPER_TEST_NO_SANDBOX=1` if Chromium stalls during startup.

Cloudflare Pages builds with `npm run build:pages` and serves `dist/`. The bundle includes the frontend, runtime catalogs, referenced logos, and static response headers. Verified repository changes are pushed to GitHub's `main` branch for deployment.

## Maintaining the party catalog

The editor ships with its data. You can start it without running an import. To reconcile the main catalog with the snapshots already on disk, preview the changes first.

```sh
npm run update:parties -- --dry-run
```

The preview writes nothing. It reports additions, updates, removals and warnings, and checks that every existing ID and alias still resolves to the same party in a fresh workspace. On Windows, `update-parties.bat --dry-run` does the same check.

Run `npm run update:parties` to write the changes. Inspect the [change summary](data/IMPORT-CHANGELOG.md), [warnings and IDs](data/import-report.json) and the Git diff before running the verification commands above. Both import modes work offline. Fetching new source material is a separate maintenance step.

Published records keep their identity, activity status and manual corrections, including historical or banned parties. A new source listing alone cannot establish activity. The importer writes its own [coverage tables](data/IMPORT-COVERAGE.md). Keep research notes, unresolved gaps and licensing evidence in [COVERAGE.md](COVERAGE.md), and record the work in [WORK.md](WORK.md). See the [rebuild procedure and troubleshooting guide](docs/data-maintenance.md#rebuild-the-main-catalog) for details.

## Data documentation

| Document | What it covers |
| --- | --- |
| [Data maintenance](docs/data-maintenance.md) | Runtime catalogs, rebuilds, source evidence, transnational grouping, and adding coverage |
| [Geography](docs/geography.md) | Worldwide territory inventory, separate-ballot territories, subdivisions, and boundary sources |
| [Coverage report](COVERAGE.md) | Snapshot counts, review and licensing gaps, and reconciliation |
| [Import coverage](data/IMPORT-COVERAGE.md) and [source reconciliation](data/SOURCE-RECONCILIATION.md) | Generated counts, source observations and candidate outcomes for the main import |
| [Wikidata](docs/wikidata.md) and [reference sources](docs/references.md) | Optional online acquisition and local caches |
| [Groups that hold territory](docs/territorial-control.md) | Armed groups that control areas outside the government, with sources |
| [Parliamentary representation](docs/parliament.md) | Chamber counts, election results, and government roles |
| [PPDB dissolution review](docs/ppdb-dissolved-review.md) | Verdicts on parties that PPDB lists as dissolved |
| [Communist organization activity review](docs/organization-activity-review.md) | Findings for organizations previously marked uncertain |
| [Logos](docs/logos.md) | Attribution, local files, SVG sanitization, map treatments, and fallbacks |

## License

PartyMapper is developed by Moaaz Saadsson and licensed under [GNU AGPL-3.0-or-later](LICENSE). Third-party boundary data, party artwork, and reference datasets have their own terms. See the [geography sources](docs/geography.md), [coverage report](COVERAGE.md), and [logo attribution index](data/logo-index.json) for details.
