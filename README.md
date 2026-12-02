# PartyMapper

A local map editor for choosing political parties across Europe.

## Open on Windows

1. Install Node.js 22 or later if needed.
2. Run `setup.bat` once, then run `start.bat`.
3. Open [PartyMapper](http://127.0.0.1:4173) in your usual browser. Keep the start window open while you work.

On any platform with Node.js, run `npm ci --ignore-scripts` once, then `npm start` from this folder. Windows setup performs that installation for you. The small XML parser dependency supports safe SVG acquisition; the browser application uses bundled local modules. The server listens on loopback. Ordinary editing and export work without internet access after setup.

## Select parties and regions

- Choose a country on the map or in the territory list. Search by official name, translation, abbreviation, or alias.
- In **National** mode, a country has one selection. **Regional** exposes supported subdivisions, and **Custom** lets you enable them for individual countries.
- Make the national selection first if you want it to carry through to unassigned regions. A regional selection overrides it. **Remove override** lets the region inherit again. Switching modes retains your overrides.
- Use **Consolidate matching regions** to hide internal borders for countries with matching region styles and assignments.
- Adjacent regions with the same party and fill share a continuous area. In National mode, a regional party applies to its eligible regions and leaves the rest of the country unselected. Undo restores the previous choices for that country.
- **Next unpicked** opens the next unassigned territory that has selectable parties. Choose **European Parliament groups** in Map settings to color your existing selections by group.
- **Avoid overlapping labels** is enabled in Map settings. Active territories, custom labels and explicit regional choices take priority when space is tight. Zoom into a country to reveal more labels, or turn the setting off to display overlapping markers. Territory colors, selections, tooltips and legend entries remain available.
- From the party editor you can add organizations, adjust details and logos, and archive or restore records. Review candidates appear in the database view when available.
- Map logos use the territory color behind unframed artwork, remove flat backgrounds where recognizable, and use white or black for matching logo colors. Other colors are retained. SVG variants are preferred. **Fit logos to territories** is on by default; logo scale and **Abbreviations below logos** remain configurable. The party editor offers Automatic, Original colors, White and Black contrast modes, plus party, transparent or custom preview backgrounds. See [logo handling](docs/logos.md).

## Save and export

The browser stores named maps, custom parties, preferences, and edits in IndexedDB. Use the same browser profile and URL to reopen them. Export map JSON to keep a portable copy of its assignments and the party records used by the map. A browser's clear-site-data command also removes its local workspace.

**Copy map link** copies a snapshot of the map for this local installation. Opening it creates a saved copy. Use map JSON to carry custom party records and logos to a different installation.

Export the visible map as vector SVG or as PNG, JPEG, WebP, or PDF. Use custom dimensions or the 4K and 8K presets. PDF is a single-page raster export. SVG and compatible raster formats support transparent backgrounds. Use CSV or JSON to export selected party records.

## Maintain and verify data

- `npm run update:parties` or `update-parties.bat` rebuilds the local snapshots and generates `COVERAGE.md`, `data/import-report.json`, and `data/IMPORT-CHANGELOG.md`. It preserves existing IDs and activity decisions and puts unfamiliar records in review. This command works offline and does not reverify activity dates.
- `npm run fetch:wikidata -- --countries=SE,DK` or `fetch-wikidata.bat --countries=SE,DK` acquires Wikidata candidates over the internet. Omit `--countries` to process all supported territories. Repeating the command resumes cached requests; add `--refresh` to retrieve fresh responses. Then run `npm run update:parties` to incorporate candidates into review. See [Wikidata acquisition](docs/wikidata.md) for scope, caching, and evidence.
- `npm run fetch:references` or `fetch-references.bat` acquires the full PPDB workbook and EuropeVote table with pinned repository revisions and raw evidence. Add `--refresh` to resolve current revisions, or `--sources=ppdb` to select one source. Then run `npm run update:parties`. See [reference acquisition](docs/references.md) for caching, license limitations and review behavior. Party Picker and EuropePartyMap adapters remain unfinished.
- `npm run update:logos` or `update-logos.bat` runs the separate logo importer. Read [COVERAGE.md](COVERAGE.md) for source status, country coverage, and candidate review.
- Review [WORK.md](WORK.md) for validation results and unresolved checks.
- The rebuild also generates [source reconciliation](data/SOURCE-RECONCILIATION.md) and `data/source-audit.json`: row-level outcomes, linked identities, country source totals, metadata gaps and potential duplicates. Source non-observation reflects the available local inputs and does not prove absence from a live source.

## Tests

Run `npm test` for Node.js checks and `npm run test:browser` for the integrated Chromium workflow. Set `PARTYMAPPER_BROWSER` if Chromium, Edge, or Chrome is in a custom path. A restricted development sandbox may require `PARTYMAPPER_TEST_NO_SANDBOX=1` for the isolated browser test process. The application does not need that setting.

## Copyright & License

Copyright © 2026 **Moaaz Saadsson**.

The PartyMapper source code is free software licensed under the **GNU Affero General Public License v3.0 or later (`AGPL-3.0-or-later`)** — see [LICENSE](LICENSE) for the full text. If you modify and host PartyMapper as a network service, you must make the corresponding source code available under the same license.

Third-party political party logos, geographic boundary datasets, and reference data remain subject to their respective licenses and attributions (documented in `data/logo-index.json` and `docs/`).

Live site: [partymapper.pyramoe.com](https://partymapper.pyramoe.com) · Source: [github.com/pyramoe/PartyMapper](https://github.com/pyramoe/PartyMapper)

