# PartyMapper

PartyMapper is an offline-first editor for creating, comparing, and exporting political party maps. It started with Europe and now includes much of North America, the Caribbean, Belize, Costa Rica, and Panama. The long-term goal is worldwide coverage.

[Open PartyMapper](https://partymapper.pyramoe.com) · [Geographic coverage](docs/geography.md) · [Party data coverage](COVERAGE.md) · [Work log](WORK.md)

## What you can map today

- **Europe** includes countries, microstates, dependencies, and selected subdivisions such as German states and Spanish autonomous communities.
- **North America** includes Canada and its provinces and territories, the United States and its states and Washington, DC, Mexico, Caribbean countries and dependencies, Belize, Costa Rica, and Panama. Greenland also appears in this view.
- **All** shows the currently supported areas together. Some neighbouring land appears as map context. [See the territory inventory and coverage boundaries](docs/geography.md).

Party records can include native and English names, other spellings and aliases, party colors and logos, ideological tags, affiliations, election results, legislative seats, and government or opposition roles. Availability and source dates vary by territory and field. [See how records are sourced and reviewed](docs/data-maintenance.md).

## Make a map

1. Pick **All**, **Europe**, or **North America**. Choose **National** for country-level selection, **Regional** for supported subdivisions, or **Custom** to split individual countries.
2. Click the map or search the territory list. Use the party panel to search by name, abbreviation, or alias, apply filters, and assign a party. You can also add a custom party or edit your local copy of a party record.
3. Use **Auto-fill** to fill selections by party size, government role, ideology, affiliation, or other criteria where the catalog has the relevant data. **Stats** summarizes the current map. European Parliament groups are available as a coloring and filtering option.
4. Adjust labels, colors, the legend, and logo display in **Map settings**. Matching areas can share a label or logo, and regional overrides are retained when you switch modes.
5. Use **Export map** for SVG, PNG, JPEG, WebP, or PDF. The dialog offers presets through 8K. Export map JSON to back up or move an editable map, or export the selected parties as CSV or JSON.

Named maps, custom parties, and party overrides are saved in IndexedDB for the browser profile and site address you use. The hosted version requires no account. **Copy map link** shares the map configuration on the current site address. Use map JSON to transfer maps with custom party records or between the hosted site and your local copy.

## Run locally

Install Node.js 22 or later. On Windows, run `setup.bat` once and then `start.bat`. On other platforms, or from a terminal on Windows:

```sh
npm ci --ignore-scripts
npm start
```

Open [127.0.0.1:4173](http://127.0.0.1:4173). The server binds to loopback and serves the editor, geography, catalog, and logo files from disk. After setup, ordinary use works offline.

## Build and verify

```sh
npm test
npm run test:browser
npm run build:pages
```

The browser suite uses Chromium and checks the editor workflow with remote requests blocked. Set `PARTYMAPPER_BROWSER` if Chromium is installed at a custom path. In restricted environments, set the test-only `PARTYMAPPER_TEST_NO_SANDBOX=1` if Chromium stalls during startup.

Cloudflare Pages builds with `npm run build:pages` and serves `dist/`. The bundle includes the frontend, runtime data, referenced logos, and static response headers. Verified repository changes go to GitHub's `main` branch for deployment.

## Data documentation

| Document | What it covers |
| --- | --- |
| [Data maintenance](docs/data-maintenance.md) | Runtime inputs, rebuilds, source evidence, and adding coverage |
| [Geography](docs/geography.md) | Supported areas, separate-ballot territories, boundaries, and source terms |
| [Coverage report](COVERAGE.md) | Snapshot counts, review and licensing gaps, and reconciliation |
| [Wikidata](docs/wikidata.md) and [reference sources](docs/references.md) | Optional online acquisition and local caches |
| [Parliamentary representation](docs/parliament.md) | Chamber counts, election results, and government roles |
| [Logos](docs/logos.md) | Attribution, local files, map treatments, and fallbacks |

## License

PartyMapper is developed by Moaaz Saadsson and licensed under [GNU AGPL-3.0-or-later](LICENSE). Third-party boundary data, party artwork, and reference datasets have their own terms. See the [geography sources](docs/geography.md), [coverage report](COVERAGE.md), and [logo attribution index](data/logo-index.json) for details.
