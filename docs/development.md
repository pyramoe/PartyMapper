# Developing and verifying PartyMapper

[Home](../README.md) · [Editor guide](editor.md) · [Data maintenance](data-maintenance.md) · [Coverage history](../COVERAGE.md) · [Work log](../WORK.md)

PartyMapper uses browser JavaScript modules, local JSON and a small Node.js server. The local editor and the static Pages build run the same application. Personal maps are stored in the browser. The repository holds the application and its bundled research.

## Local development

Use Node.js 22 or later with npm. From a fresh checkout, run the following in the directory containing [package.json](../package.json).

```sh
node --version
npm ci --ignore-scripts
npm start
```

On Windows, `setup.bat` checks the Node major version and runs the locked installation. `start.bat` runs the server. Installation can require a network connection. You can reopen the editor offline with `npm start`. There is no separate database service or mandatory data fetch.

Open [http://127.0.0.1:4173](http://127.0.0.1:4173). The [server](../server.mjs) binds to loopback, serves GET and HEAD requests for supported local resources and maps `/` to `web/index.html`. Opening the HTML directly from disk bypasses the server and breaks root-relative paths. Keep the terminal open. Stop with Ctrl+C.

### Change the port

If the default port is busy, choose a free one. In PowerShell, use the following in the current terminal.

```powershell
$env:PARTYMAPPER_PORT = '4180'
npm start
```

In a POSIX shell, set the variable for just that process.

```sh
PARTYMAPPER_PORT=4180 npm start
```

Open [http://127.0.0.1:4180](http://127.0.0.1:4180). A different port creates a different browser origin. For maps saved at the previous address, return to that address and [transfer a backup](exports-and-backups.md#move-or-restore-a-workspace). Keep the server on loopback.

### Troubleshoot startup

| Symptom | Check |
| --- | --- |
| `node` or `npm` cannot be found | Confirm Node.js and npm are available in that terminal. Reopen it after installing Node. |
| A dependency is missing | Check the working directory and run `npm ci --ignore-scripts` with the repository lockfile. |
| `EADDRINUSE` | Check whether PartyMapper is already running on that port. Use the existing instance or choose a free port. |
| The page opens without its map or parties | Confirm the URL is the server root. Inspect local requests for `/data/geography.json` and `/data/parties.json`. Check the checkout for missing or damaged files before trying a rebuild. |
| A local change appears ignored | Confirm the server directory, refresh the page, then check **Party database → Local edits**. A workspace override can still affect that profile. |
| A save fails | Download the active map or workspace while the tab is open. Follow the [recovery checklist](exports-and-backups.md#recover-your-work). |

## Where to make a change

| Concern | Implementation | Useful tests |
| --- | --- | --- |
| Page structure, controls and startup | [HTML](../web/index.html), [application](../web/app.js), [styles](../web/style.css) | [Editor workflow](../tests/browser.mjs), [tools](../tests/browser-tools.mjs) |
| Saved maps, workspace, aliases and old map migrations | [State](../web/state.js), [backups](../web/backup.js), [comparison](../web/compare.js) | [State](../tests/state.test.mjs), [backup](../tests/backup.test.mjs), [comparison](../tests/compare.test.mjs) |
| Territory shapes, region boundaries and optional layers | [Geography builder](../scripts/build-geography.mjs), [map](../web/map.js), [boundaries](../web/region-boundaries.js), [assemblies](../web/assemblies.js) | [Geography](../tests/geography.test.mjs), [assemblies](../tests/assemblies.test.mjs) |
| Party eligibility, search, ranking and assignment rules | [Picker](../web/parties.js), [search](../web/party-search.js), [auto-fill](../web/autofill.js), [regional focus](../web/regional.js) | [Parties](../tests/parties.test.mjs), [search](../tests/party-search.test.mjs), [auto-fill](../tests/autofill.test.mjs) |
| Full-screen database | [Table and filters](../web/database-model.js), [controls](../web/database.js), [styles](../web/database.css) | [Database](../tests/database.test.mjs) |
| Chamber records, caucuses, alliances and branches | [Parliament](../web/parliament.js), [affiliations](../web/affiliations.js), [coalitions](../web/coalitions.js), [transnational records](../web/transnational.js) | [Affiliations](../tests/affiliations.test.mjs), [organizations](../tests/browser-organizations.mjs) |
| Ideology and evidence | [Ideologies](../web/ideologies.js), [internationals](../web/internationals.js), [review](../scripts/ideology-review.mjs) | [Ideologies](../tests/ideologies.test.mjs), [international affiliations](../tests/international-affiliations.test.mjs) |
| Labels, logos and export | [Layout](../web/label-layout.js), [logo fitting](../web/logo-placement.js), [artwork](../web/logo-style.js), [legend](../web/legend.js), [export](../web/export.js) | [File formats](../tests/exports.test.mjs), [browser rendering](../tests/browser-rendering.mjs) |
| Games and timeline | [Games](../web/games.js), [map game](../web/map-game.js), [rules](../web/game-rules.js) | [Rules](../tests/games.test.mjs), [browser games](../tests/browser-games.mjs) |
| Main import, rosters and audit | [Importer](../scripts/import.mjs), [rosters](../scripts/parliament.mjs), [audit](../scripts/audit.mjs), [coverage tables](../scripts/coverage.mjs) | [Import](../tests/import.test.mjs), [audit](../tests/audit.test.mjs) |

## Follow a record from disk to the map

1. **Load local data.** [The application](../web/app.js) opens the browser workspace and reads the geography, party inputs, review records, artwork index and evidence files. The [data inventory](data-maintenance.md#files-the-editor-uses) lists their roles.
2. **Assemble identities.** The app combines the main file and reviewed redirects with territory, Americas, world, curated, listed and affiliate records. It builds transnational branches and coalition entries. [mergeCatalog](../web/state.js) resolves IDs, aliases, supplementary records, local edits and custom parties. A saved ID can resolve to a different canonical key.
3. **Apply the evidence.** PPDB details, international affiliations, ideology claims, parliamentary representation and links to organizations can change the displayed profile. The [test catalog](../tests/app-catalog.mjs) reproduces these steps for regression checks. Examine this stage if a profile differs from its stored JSON.
4. **Determine availability.** The selected country, region, separate ballot or assembly controls the eligible list. The manual picker, database and automatic rules have different inclusion criteria. Use [the database guide](party-database.md#why-a-party-is-missing) to isolate the difference.
5. **Resolve a map unit.** A shape can display an inherited national selection or use a different selection key. Preserve the separation between geography, stored assignments and rendered units. The [territory export](exports-and-backups.md#read-a-territory-table) exposes both IDs.
6. **Save changes.** Map actions keep per-map undo and redo history in memory. IndexedDB stores the workspace under database `partymapper`, object store `local`, key `workspace`. Use the built-in file exports for migration and recovery.

When debugging a discrepancy, record the map region, detail mode, territory ID, stored party ID, resolved ID, status and evidence date. Reproduce in a separate browser profile to rule out personal edits without deleting the original workspace.

## Maintenance commands

Use commands from the repository root. Read the indicated guide before running a writer. The application does not need these steps at startup.

| Command | Effect |
| --- | --- |
| `npm run update:parties -- --dry-run` | Offline preview of the main import. Checks saved identities and prints proposed counts without writing. |
| `npm run update:parties` | Offline reconciliation of the main catalog, queues and reports. Follow the [rebuild procedure](data-maintenance.md#rebuild-the-main-catalog). |
| `npm run normalize:catalog` | Normalizes multiple catalog files and updates the catalog coverage report. Inspect profile and source changes in the diff. |
| `npm run fetch:wikidata` | Online acquisition into local caches and snapshots. See [Wikidata](wikidata.md). |
| `npm run fetch:references` | Online PPDB and EuropeVote acquisition. See [reference sources](references.md). |
| `npm run fetch:europe-party-map` | Online data and artwork update. This command also runs the main importer. |
| `npm run fetch:parliaments` and `npm run build:parliaments` | Fetch chamber sources online, then build seat records offline from reviewed inputs. |
| `npm run fetch:members`, `npm run fetch:affiliates` and `npm run build:affiliates` | Refresh the required member and organization inputs online, then rebuild linked records offline. See [parliamentary data](parliament.md). |
| `npm run update:logos` | Artwork acquisition and processing. Review pinned assets, source URLs and license evidence in the [logo guide](logos.md#updating). |
| `npm run build:pages` | Recreates the local static deployment directory. |

Do not run a broad normalization or acquisition just to test a display change. A successful fetch proves that data was retrieved. Verify identity, current activity and reuse terms separately. The [work log](../WORK.md) and [coverage history](../COVERAGE.md) carry the review context across rebuilds.

## Verification

Run the standard checks after relevant changes. Use focused tests first to shorten a debugging cycle.

```sh
npm test
npm run test:browser
npm run build:pages
git diff --check
```

### Focused checks

```sh
node --test tests/import.test.mjs tests/audit.test.mjs
node --test tests/state.test.mjs tests/backup.test.mjs tests/exports.test.mjs
node --test tests/geography.test.mjs tests/regional.test.mjs tests/assemblies.test.mjs
node --test tests/database.test.mjs tests/party-search.test.mjs
```

The import tests use temporary directories, replay the local snapshots twice and compare the editor's saved ID targets and selection eligibility. When adding another catalog source, keep the application, the importer compatibility check, the test catalog and the Pages runtime file list aligned.

### Browser checks

Run `npm run test:browser` from the repository root. The [runner](../tests/run-browser.mjs) starts the organization checks first and queues the other workflows. Two workers share the queue. Each waits for its current suite to finish before starting another. The runner reports each result and finishes the queue even if a suite fails. A failed launch, signal or nonzero exit makes the whole run fail. There are no automatic retries.

The [harness](../tests/browser-harness.mjs) uses temporary profiles, a loopback server and blocked remote requests. It looks for common Chrome, Edge and Chromium installations. Set `PARTYMAPPER_BROWSER` to the browser executable if discovery fails. For a machine short on memory or CPU, run the same nine suites serially. In PowerShell, use the following commands.

```powershell
$env:PARTYMAPPER_BROWSER_WORKERS = '1'
try { npm run test:browser } finally { Remove-Item Env:PARTYMAPPER_BROWSER_WORKERS }
```

In a POSIX shell, run `PARTYMAPPER_BROWSER_WORKERS=1 npm run test:browser`. The only accepted worker counts are `1` and `2`. A full pass ends with `9/9 browser suites passed.` After changes to scheduling or synchronization, run the full command twice consecutively at its default setting.

For diagnosis, run the failing suite directly. These commands start isolated profiles just like the full run.

```sh
node tests/browser.mjs
node tests/browser-autofill.mjs
node tests/browser-autofill-rules.mjs
node tests/browser-rendering.mjs
node tests/browser-tools.mjs
node tests/browser-parliament.mjs
node tests/browser-assemblies.mjs
node tests/browser-games.mjs
node tests/browser-organizations.mjs
```

| Where the failure occurs | What to check |
| --- | --- |
| Chromium launch | Check the executable and whether the system can create a temporary profile. An early process exit is reported separately from an app startup failure. |
| Startup or reload | The harness waits up to 60 seconds for the workspace to finish rendering. On reload, it also checks that the document changed. Inspect the loopback server, catalog loading and any browser exception. |
| A specific action | Check the named condition and its last error. Ordinary UI polling uses a 15-second window. A Chromium command has a separate 180-second limit. Wait for the expected DOM or saved state before reading it. |
| Organization selection or order | The organization suite checks one country per browser command across three successive fresh profiles. Set `TIMES=1` to print per-country timings. Check the affiliation, territorial eligibility, status and row depth. The tools suite checks the full Sudan hierarchy and the list's keyboard controls. |

Keep the focused checks alongside the full browser runs. For picker changes, run `node --test tests/parties.test.mjs tests/listed-organizations.test.mjs`. These cover relationships in memory. The browser checks also exercise ranking, filtering and the rows actually drawn in the picker.

For scheduling changes, `node --test tests/run-browser.test.mjs` exercises the runner in a temporary directory with small child programs. It checks the worker limits, confirms every suite starts exactly once and injects a nonzero exit to verify failure reporting. Use the full browser command to check the editor itself.

When diagnosing a save failure, check the footer height as well as IndexedDB. A longer status message can resize the canvas. The map reports that adjustment as a layout change. If a write is pending, the editor waits for it to succeed before saving the adjusted view. While **Retry save** is visible the view stays in memory. The editing suite tests both an exhausted quota and one failed write, expands the map during a write, resizes the window, checks the previous theme on disk and verifies the retry.

The harness recognizes the test-only setting `PARTYMAPPER_TEST_NO_SANDBOX=1`. It disables Chromium's sandbox for the test process. Leave it unset for normal runs.

### Check the documentation examples

Try the [first map](../README.md#make-your-first-map) and the [sample map JSON](exports-and-backups.md#file-format-examples). Confirm Bavaria resolves to `de-csu` and the remaining ordinary states inherit `de-spd`. Check the **Territories CSV** and **Selected parties JSON** separately. If a button, report or command is renamed, update the README, related guide links and in-app Help together.

## Cloudflare Pages

The build command is `npm run build:pages` and the output directory is `dist/`. [The build script](../scripts/build-pages.mjs) recreates that directory, copies the frontend and runtime data, includes referenced logo files, stamps a build version into HTML and module references, and writes `_headers`. Keep original files in the source tree. Changes made only inside `dist/` disappear on the next build.

Before publishing, check for missing local resources, unexpected data diffs and source or license gaps. Update [WORK.md](../WORK.md) and [COVERAGE.md](../COVERAGE.md) with the change and any limits. Commit the verified files together and push to `origin/main` for the configured Pages deployment. A local build verifies the bundle. Deployment status is a separate check.
