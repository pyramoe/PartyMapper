# PartyMapper work log

## Implemented

- Loopback-only Node.js server, standalone Windows launch scripts, and a frontend that serves the map and party records from local files.
- 55 country-level units and 85 region units, with overlays and insets for relevant dependencies and disputed areas.
- National, regional, and per-country custom modes. The map stores national selections and regional overrides independently.
- Search, filters, editable party records, favorites, local logo handling, named maps, undo and redo, and IndexedDB persistence.
- Vector SVG and raster PNG, JPEG, WebP, and PDF exports, plus map JSON and selected-party CSV and JSON.
- Party source ingestion and review data, with separately curated left-wing research.

## Validation

- Executed Node.js tests for state, native-language search, region eligibility, and export helpers.
- Opened PartyMapper in Chromium with external requests blocked. Verified national selection, regional inheritance and overrides, geographic mode round-tripping, and consolidation. Inspected the rendered map at desktop width.
- Continue tracking data acquisition and test results here after the remaining integration checks.

## Open checks

- Complete browser workflow passed on 2 December 2026 with the curated left records in place (details below).
- Reconcile source totals, evidence quality, inactive parties, logo inventory, and geography conventions in the final data reports.
- Direct network retrieval from this Windows execution environment is restricted. Refresh runs that encounter unavailable sources should preserve the last local snapshot and report failures.

## 2 December 2026 — snapshot maintenance and coverage

- Implemented the missing `scripts/import.mjs`, restoring `npm run update:parties` and the Windows update launcher. This is explicitly an offline snapshot rebuild; live acquisition remains unfinished.
- Preserved existing IDs, corrections, evidence, and activity decisions. Source absence does not delete a party. Unique full-name/country/region matches can add citations; acronyms never establish identity. Conflicting inactivity evidence generates a warning, with no automatic status change.
- New unverified source records enter the separate review dataset. Rebuilds retain 590 imported active records, produce 1,284 review candidates and preserve 32 excluded seed records. Runtime merging with curated and territory inputs yields 685 active catalog entries. These are local inventory counts, not a claim of comprehensive or independently reverified coverage.
- Generated `COVERAGE.md`, `data/import-report.json` (including input SHA-256 hashes), `data/excluded.json`, and `data/IMPORT-CHANGELOG.md`. Documented source, licensing, geographic and country coverage gaps. Raw snapshots, curated inputs, logos, and browser workspaces remain separate.
- Added importer regression coverage for uncertain activity, acronym collisions, ambiguous identities, preserved corrections, contradictory evidence, repeatable output and malformed-input failure before writes.
- Validation: `npm test` passed all 20 tests. `npm run update:parties` succeeded repeatedly; a repeat reported zero active additions, changes or removals. `npm run test:browser` passed with `PARTYMAPPER_TEST_NO_SANDBOX=1`, blocking remote HTTPS requests and exercising selection/inheritance, custom-party persistence through server restart, map JSON import, 4K SVG and 8K PNG plus JPEG/WebP/PDF export.
- The default Chromium sandbox stalled on `Network.enable` in this environment. Added a 45-second per-command timeout to prevent indefinite browser-test hangs; the documented test-only no-sandbox option resolved it.
- Captured and inspected the 1440×900 browser test view: map, editor panels, imported regional selection and legend render. Regional abbreviation labels crowd Spain when consolidation is off; improved label collision handling remains open.
- Remaining priorities: live paginated/resumable source adapters, complete mandatory-source acquisition and license audit, explicit identity resolution for differently named review duplicates, additional country-by-country activity verification, and local logo coverage. Existing source citations and dates are preserved evidence, not fresh verification.

## 2 December 2026 — Wikidata acquisition

- Added `npm run fetch:wikidata` and `fetch-wikidata.bat`. Supports selected alpha-2 territories or all supported territories, paginated subclass discovery, bounded regional jurisdiction/location paths, and batched entity retrieval without English sitelink requirements.
- Successful raw responses are stored in `data/wikidata-cache/` with URLs, timestamps and CC0 license evidence. Requests are serial, rate limited, bounded and retried. Repeated runs reuse the cache; `--refresh` bypasses it. A failed territory keeps its last complete normalized snapshot. Full behavior and remaining discovery gaps are documented in `docs/wikidata.md`.
- A broad discovery query encountered HTTP 502 responses. Resolving the territory QID first and bounding regional paths produced a successful live Sweden acquisition: 631 records, including historical organizations. All seven result pages and associated entity batches completed. A subsequent run succeeded using local cache with network restrictions in place.
- Integrated the optional Wikidata snapshot into the offline rebuild and source hashes. Preserved aliases, QIDs and dissolution evidence. Stable source references retain candidate IDs across renames and generate review warnings. Conflicting QIDs cannot merge namesakes. Previously excluded records now survive rebuilds as excluded records.
- Rebuilt the catalog: 590 imported active records (685 after separately curated and territory records are merged at runtime), 1,908 review candidates and 32 excluded records. Newly acquired membership does not establish current activity; no candidate was promoted automatically.
- Validation: `npm test` passed all 26 tests. `npm run test:browser` passed with `PARTYMAPPER_TEST_NO_SANDBOX=1` and remote requests blocked, including a new check that Wikidata candidates appear in pending database review and remain absent from ordinary party selection. Repeated snapshot rebuilds produced no active additions, changes or removals.
- Remaining: acquire the other territories and mandatory sources, verify candidate activity and identity using current evidence, complete licensing audits for other sources, and map Wikidata regional availability to ISO 3166-2 IDs. Bounded regional discovery can miss deeper geographic hierarchies. Existing map label crowding is still unresolved.

## 2 December 2026 — Nordic acquisition and source reconciliation

- Continued Wikidata acquisition for the Nordic countries. Preserved Sweden's 631 records and acquired Norway (243), Finland (107), Iceland (60) and Denmark (153). Denmark initially returned HTTP 429; a later resumed run completed successfully. These counts include historical and unverified organizations and do not establish contemporary coverage.
- Preserved 95 Albanian records already present in the local snapshot. Total Wikidata snapshot: 1,289 records across six countries. The latest acquisition report describes only the Danish resume; raw responses retain their own retrieval dates.
- Added persistent per-host HTTP cooldowns. Long Retry-After responses and exhausted HTTP 429 retries defer later network requests, including across command restarts. Valid cached evidence remains usable. A regression test verifies that subsequent uncached requests cannot bypass a stored cooldown.
- Added `scripts/audit.mjs`, `data/source-audit.json` and `data/SOURCE-RECONCILIATION.md`. Every seed, curated and external snapshot row has an explicit included/duplicate/review/excluded/outside-scope outcome, including malformed or geographically unresolved rows. Runtime aliases combine source observations under the correct canonical identity. Retained records absent from current inputs remain visible in reconciliation.
- Expanded `COVERAGE.md` with country/source row counts, existing communist and other socialist/left tags, unknown ideology, recorded zero/unknown seats, logo/source gaps, excluded defunct records, potential duplicates and existing verification dates. Source non-observation is explicitly distinguished from absence from a live source. No tags or representation figures were inferred to fill gaps.
- Fixed the dedicated left filter so anti-communism, anti-socialism and anti-Marxism alone do not classify a party as communist/socialist. Explicit socialism alongside an anti-communist label still matches.
- Final rebuild retains 590 imported active records (685 runtime active catalog records), 2,531 review candidates and 32 excluded records. Newly acquired candidates remain pending. No activity dates were refreshed automatically.
- Validation after final data generation: `npm test` passed all 31 tests, including row accounting, unresolved geography, source reconciliation, runtime aliases, unknown metadata and persistent cooldown checks. `npm run test:browser` passed with `PARTYMAPPER_TEST_NO_SANDBOX=1` and remote requests blocked. A repeated rebuild reported zero active additions, changes or removals.
- Remaining: acquisition outside these six snapshots and the other mandatory-source adapters, current activity/identity verification, explicit country-by-country minor-left research, remaining license audits and region-ID mapping. The 47 unresolved geographic source rows remain in the audit for review. Existing abbreviation crowding in regional maps remains unresolved.

## 2 December 2026 — regional label layout

- Resolved the reported regional abbreviation crowding with a deterministic label layout pass. The renderer measures actual SVG text and logo bounds, including per-party offsets and scale. At each zoom/pan it suppresses colliding markers, prioritizing the active territory, custom labels and explicit regional assignments above inherited markers. Microstate click targets remain interactive.
- Added **Avoid overlapping labels** to Map settings, enabled by default for new and existing maps. Users can disable it to keep overlapping markers. The setting is stored with each map and survives JSON normalization. Label visibility changes neither geometry nor political selections.
- Labels keep a constant size while zooming; zooming into Spain reveals additional markers. Resetting the view restores the same layout. Selecting a territory whose label was suppressed reveals that label. Fixed inset marker anchors are handled independently of the camera.
- Exports clone the visible SVG label state. Browser checks compare on-screen and exported visibility for every map marker; the existing 4K SVG, 8K PNG, and smaller JPEG/WebP/PDF exports continue to pass offline.
- Validation: `npm test` passed all 35 tests. `npm run test:browser` passed with `PARTYMAPPER_TEST_NO_SANDBOX=1` and remote requests blocked, including actual rendered bounds checks for regional overlaps, zoom reveal, view reset, the settings toggle, active marker priority, preserved selections and SVG export parity. Captured and inspected the 1440×900 before/after views; the inherited labels in Spain are separated in the default view.
- Limits: extremely large labels can still meet the map's clipping edge. Markers stay at their territory anchors; no callout repositioning was added. Data acquisition, current activity/identity verification, remaining licenses and regional availability mapping remain unfinished as documented in COVERAGE.md. This work performed no new activity verification.

## 2 December 2026 — PPDB and EuropeVote acquisition

- Added `npm run fetch:references` and `fetch-references.bat`, with source selection, cached resume and explicit `--refresh`. Adapters resolve repository revisions, preserve raw bytes/metadata and inspect root notice filenames. Downloads are serial, bounded and retried, with persistent rate-limit cooldowns. Immutable asset bytes must match their pinned Git blob hashes and receive SHA-256 integrity hashes.
- Acquired the PPDB workbook linked by its published site (`data/PPDB database.xlsx`, distinct from the root workbook): 2,628 unique source records at commit `90d51cdf5f9f6faac89bcfd1e4160109909b7297`. This replaces the earlier 100-row sample for current audit observations. Of the full workbook's rows, 1,782 map to currently recognized country codes; original country labels are preserved for unresolved geography. Historical and worldwide records remain explicitly accounted for.
- Acquired EuropeVote's `script.js` party table: 513 unique source records at commit `d0527087f71ba5bdc2231be455bb93358be31b90`. Static strings, including escaped quotes and Unicode, are parsed without executing the script. PPDB ZIP/XML parsing does not execute workbook formulas or repository code.
- Root-directory inspections found no LICENSE/COPYING/NOTICE files at these revisions. This limited check does not establish reuse rights. No third-party application code or logos were incorporated into PartyMapper. The GitHub connector was used for repository inspection; binary workbook acquisition uses the product's Node downloader. Evidence and limits are documented in `docs/references.md` and `data/references-report.json`.
- Integrated optional successful snapshots into the offline rebuild, replacing only the corresponding bundled-source observations. Original bundled data remains untouched, and retained normalized records do not disappear when absent from newer sources. Previous acquisition reports are archived; failures retain the preceding normalized source snapshot. Source failures join the common audit.
- Rebuilt the source audit with 5,989 seed, curated and snapshot rows. Catalog remains 590 imported active records (685 runtime active catalog records), with 4,086 review candidates and 32 excluded records. No candidate was promoted automatically and no activity date was refreshed.
- Validation: live acquisition completed for both sources; a repeated acquisition succeeded from local caches with network restrictions in place. `npm test` passed all 40 tests, including non-execution, workbook extraction, pinned Git hash validation, cache tampering, cooldown persistence, failed-refresh retention, report history and replacement of a bundled sample without erasing retained records. `npm run test:browser` passed with `PARTYMAPPER_TEST_NO_SANDBOX=1` and remote requests blocked.
- Remaining: Party Picker and EuropePartyMap acquisition adapters; country-by-country current activity and identity verification; explicit minor-left research; remaining license clearance; unrecognized historical/worldwide geography; native-name/alias cleanup and regional availability mapping. Source claims and a complete workbook download do not establish verified contemporary completeness.

## 2 December 2026 — SVG preference and reference-style logos

- Followed the user's logo preferences, then inspected the live EuropePartyMap in Chrome when the user identified it as the desired implementation. Observed unframed logos over party-colored territories, distinct sidebar/map display versions, background removal, selective recoloring and territory-based fitting. Read the observed public `app.js` and `logo-tweaks.js` as text for reference; no third-party code was executed or incorporated into the app. Research text is retained under `data/reference-inspection/` without any map-choice URL fragment.
- Updated logo acquisition to prefer licensed SVG originals instead of Commons raster thumbnails. Downloaded static SVGs and manual uploads share an allowlist sanitizer; simple class/ID styles are flattened, unsupported content is removed or rejected, and original SVG bytes are archived separately as non-served `.bin` evidence. A plain external DTD declaration can be stripped without loading it; internal entity declarations remain rejected. Unsupported artwork can retain a raster fallback.
- Upgraded existing known SVG sources, including Kommunistiska Partiet's logo after handling its external declaration. Current local index: 13 party IDs with logos, 11 SVG entries and two raster entries; aliases can share an asset. Previous raster assets and source evidence remain available. A manifest entry for SPD uses the Commons source already documented in its prior license evidence.
- Map logos now sit directly on the territory fill by default, with no background badge. Recognizable flat white/party-color backgrounds are removed from display derivatives. Matching colors and low-contrast monochrome artwork become contrasting white or black; unrelated colors and structural clip/mask paints are preserved. SVG display artwork retains vector paths; raster sources produce raster derivatives. Originals are not overwritten.
- Added an independent interior-placement search and **Fit logos to territories**, enabled by default. Fitted logos grow with zoom; text stays a constant size. **Abbreviations below logos** is separately optional, off by default. Existing logo scale, position, crop, padding, collision handling and manual variants remain available.
- Selector/editor tiles prefer party-color backgrounds with Automatic/Original/White/Black contrast options and explicit Party color/Transparent/Custom background controls. Explicit legacy custom/transparent settings and chosen variants are honored. Portable party import preserves the new settings.
- SVG parsing in the Node updater uses pinned MIT-licensed `@xmldom/xmldom` 0.9.12. Added the lockfile, license notice, and one-time dependency installation to Windows setup/cross-platform instructions. Frontend rendering and ordinary use remain offline.
- Validation: `npm test` passed 46 tests; `npm run test:browser` passed with `PARTYMAPPER_TEST_NO_SANDBOX=1` and remote requests blocked; the standalone party-panel browser test also passed. Checks include SVG preference, sanitization, static colors, pixel contrast, raster background removal, interior placement, unframed SVG rendering, selective white/green recoloring, export vector preservation and the existing 4K/8K workflow. Fixed the standalone test's embedded closing-script fixture so it actually executes. Captured and inspected the reference and the local map with genuine Swedish, Norwegian, Spanish and Greek logos.
- Limits: unusual SVG backgrounds/crops and multicolor brand artwork can still need manual Original/White/Black treatment or variants. Most catalog parties still lack acquired logos. Unknown primary colors continue to use existing fallback colors; no political/activity data was inferred. Details and preserved license links are in `docs/logos.md` and the logo index.

## 2 December 2026 — EuropePartyMap import and regional selections

- Imported 527 EuropePartyMap listings under recognized territories. The importer parses the published tables as data and records original and map-ready artwork URLs and hashes. A second pass used Wikipedia article identities to match translated names where available. Imported listings without existing activity evidence remain in review.
- The local index contains 817 logo entries, including 809 records linked to EuropePartyMap artwork and 451 SVG primaries. After deduplication, 331 of 685 active catalog entries have logos. Review entries can display their own logos. One reference sidebar SVG contains embedded raster artwork and uses its available prepared map image instead. Commons rate limits interrupted supplemental acquisition.
- In National mode, choosing a regional party splits its eligible regions from the neutral remainder. The automatic split persists in saved maps and exports. Undo restores the previous choices for that country.
- Shared borders between adjacent same-party regions with matching colors are removed and their fills are joined. One marker represents each connected group. Regions remain independently selectable. Disputed boundaries and deliberately different colors retain borders. Mixed boundary sources can leave seams when segments differ.
- Added EP-group colors, Next unpicked, and local map snapshot links. The links open a saved copy on the local installation. JSON exports carry custom party records and logos between installations.
- Remaining work includes 354 active catalog entries without logos, independent activity and identity review, 14 imported source rows citing subdivisions absent in the local geometry, the reference's non-European map views, and compatibility with EuropePartyMap's share-link format.

## 2 December 2026 — full EuropePartyMap party and logo import

- Updated `scripts/logo-discovery.mjs` to parse all static party constructs in the live `europepartymap.app` `parties.js?v=391813f35a66` table without executing third-party code: `P[...]` object arrays, `add(...)` tuple blocks, shared `UK`/`BE`/`baNew`/`coop` definitions, and regional moves/overrides. This expanded recognized European coverage from 527 to 1,297 rows (1,276 unique European parties, covering 100% of the 1,251 European keys in `logo-data.js?v=f0d6f797d5bf`).
- Updated `scripts/fetch-europe-party-map.mjs` with `--add-parties`, improved regional compatibility (`FR-20R` → `FR-COR`, `IT-BZ`/`IT-TN` → `IT-32`, `BE-DG` → `BE-DE`, `CY-N` → `CY-NC`, `MD-TR` → `MD-PMR`, and parent-country fallback for unsupported subdivisions `BA-SRP`, `AZ-NK`, `GE-AB`, `GE-SO` while keeping Northern Cyprus and Transnistria separated from `CY`/`MD` national parties), and safer parenthetical title disambiguation.
- Matched 442 EuropePartyMap parties to existing active records (preserving stable IDs, parliamentary seats, and existing SVGs) and added 834 remaining European parties to `data/parties.json` (`epm-*` IDs, `quality: "reference-imported"`, with EuropePartyMap and Wikipedia source links). Added the missing `Socialdemokraterna` alias to `se-s` so native short-name search resolves it.
- Downloaded, sanitized, and indexed all 1,251 European `side/` and `map/` logo pairs from `europepartymap.app` with zero download failures and zero ambiguous logo links (2,509 local logo files in `data/logos/`, 2,631 entries in `data/logo-index.json`, 631 SVG primaries). Active catalog coverage rose from 698 active parties (331 with logos) to 1,529 active parties (1,255 with logos).
- Validation: `npm run update:parties` rebuilt `parties.json`, `review.json`, `source-audit.json`, and `COVERAGE.md` deterministically; `npm test` passed all 49 unit tests; `npm run test:browser` passed offline with `PARTYMAPPER_TEST_NO_SANDBOX=1` and remote requests blocked.
- Remaining gaps: 25 EuropePartyMap European listings have no logo asset published on `europepartymap.app`; `pl/lewica`'s sidebar SVG contains embedded raster artwork and uses its prepared map raster fallback; 274 pre-existing non-EPM active parties still lack local logos; `epm-*` entries still require independent activity and logo license verification; and EuropePartyMap's non-European regions remain outside PartyMapper's European geography.

## 2 December 2026 — whole-remainder selection in National mode

- Updated National-mode scoped regional selections (`web/state.js`, `web/map.js`, `web/app.js`) so that after choosing a regional party in National mode, all remaining unscoped regions keep the parent country's `selectionId` (`data-territory="<CC>"`). Clicking anywhere on the rest of the country selects the whole remainder in National mode without splitting it into individual regions or switching to Custom mode.
- Picking a national party on the remainder fills all remaining regions as one unified landmass while keeping the scoped regional party intact; picking another regional party splits out only that region; clearing or undoing restores the country cleanly.
- Validation: updated `tests/geography.test.mjs` and `tests/browser.mjs`; `npm test` passed all 49 unit tests and `npm run test:browser` passed offline with `PARTYMAPPER_TEST_NO_SANDBOX=1`.

## 2 December 2026 — contiguous multi-region logo placement

- Added `interiorGroupPlacement()` in `web/logo-placement.js` and returned `markerGroups` (merged component members and exterior boundary segments only) from `regionBoundaries()` in `web/region-boundaries.js`.
- Updated `web/map.js` so that when a party is assigned to multiple adjacent regions (in Regional, Custom, or National remainder mode), its logo and text marker are placed at the visual center of the combined contiguous area with a fitted size based on the full contiguous area's inscribed radius rather than a single region.
- Validation: added unit tests in `tests/logo-style.test.mjs` and `tests/geography.test.mjs`; `npm test` passed all 50 unit tests and `npm run test:browser` passed offline with `PARTYMAPPER_TEST_NO_SANDBOX=1`.

## 2 December 2026 — current and previous parliamentary term completeness audit

- Acquired previous-term election results for all 66 European national chambers from the IPU Parline API (`data/reference-inspection/ipu-previous-term-baseline.json`, offline research reference) and audited all 520 unique party entries across both the current and previous terms (plus Kosovo's 19 active catalog records) against the active catalog.
- Verified current activity before adding any party: excluded dissolved/banned parties (such as Azerbaijan's Civil Unity Party, dissolved May 2023; liquidated Belarusian parties; and banned/dissolved lists in Moldova and Ukraine) and confirmed that coalitions' constituent parties were already present.
- Added 13 verified currently active current-term or previous-term parliamentary parties missing from `data/parties.json`: `az-bap` (Great Azerbaijan Party), `az-vp` (Unity Party), `es-asg` (Agrupación Socialista Gomera, `ES-CN`), `hr-do-i-sip` (Dalija Orešković i ljudi s imenom i prezimenom), `hr-stranka-nezavisni` (Nezavisni), `hu-mnoo` (National Self-Government of Germans in Hungary), `it-usei` (Unione Sudamericana Emigrati Italiani), `no-pasientfokus` (Pasientfokus), `rs-pdd` (Partia për Veprim Demokratik), `rs-sda-sandzaka` (SDA Sandžaka), `rs-dshv` (Demokratski savez Hrvata u Vojvodini), `ua-yedynyi-tsentr` (United Centre), and `ua-bila-tserkva-razom` (Bila Tserkva Together).
- Validation: `npm run update:parties` rebuilt the catalog cleanly (1,450 imported active records); `npm test` passed all 50 unit tests; `npm run test:browser` passed offline with `PARTYMAPPER_TEST_NO_SANDBOX=1`.
- Remaining gaps: these 13 newly added parliamentary parties do not yet have local logos (they use abbreviation fallbacks), and full chamber-by-chamber live roster snapshots for the 27 countries without automated parliamentary APIs remain tracked in `COVERAGE.md`.

## 2 December 2026 — extra-parliamentary party coverage audit

- Audited extra-parliamentary active party counts across all 50 European countries (excluding Vatican City `VA`, which has no political parties). 40 countries already had ≥ 10 active extra-parliamentary parties in the catalog.
- Researched and verified currently active extra-parliamentary parties for the 10 countries under 10 extra-parliamentary parties, adding 15 verified active parties to `data/parties.json`: Kosovo (`xk-nisma`, `xk-akr`, `xk-psd`, `xk-fjala`, `xk-lb`, `xk-pd` — reaching 10 extra-parliamentary), Estonia (`ee-plaan-b` — reaching 10), Luxembourg (`lu-pid` — reaching 10), Malta (`mt-pp`), Andorra (`ad-up`), San Marino (`sm-elego`), and Kazakhstan (`kz-alga`, `kz-oyan`, `kz-qdp`, `kz-qsq`).
- Defunct or dormant minor parties (e.g. Malta's ABBA/Alleanza Bidla, Estonia's deregistered Vabaerakond/Põllumeeste Kogu/Iseseisvuspartei, Iceland's dormant minor parties, Andorra's Verds/Andorra Sobirana) were deliberately excluded rather than padding microstates (`LI`, `MC`, `SM`, `AD`, `MT`), small party systems (`IS`), or restricted systems (`KZ`) beyond genuinely active parties.
- Validation: `npm run update:parties` rebuilt the catalog cleanly (1,465 imported active records); `npm test` passed all 50 unit tests; `npm run test:browser` passed offline with `PARTYMAPPER_TEST_NO_SANDBOX=1`.

## 2 December 2026 — full 50-country extra-parliamentary cross-check

- Extended the extra-parliamentary audit across the remaining 40 European countries that already had ≥ 10 extra-parliamentary entries by cross-referencing `picker-snapshot.jsonl` and `europe-vote-snapshot.jsonl` against the active catalog and verifying current activity.
- Excluded recently merged or inactive parties (Russia's Green Alternative, merged into The Greens in April 2026; North Macedonia's Besa Movement, merged into VLEN in May 2026; Italy's inert Italia dei Valori) and added 27 verified active extra-parliamentary, regional-parliament, and minority-seat parties across 21 countries (`AL`, `AM`, `AT`, `BA`, `BE`, `BG`, `DK`, `ES`, `GB`, `HR`, `IE`, `IT`, `LV`, `NL`, `RO`, `RU`, `SI`, `SK`, `UA`).
- Validation: `npm run update:parties` rebuilt cleanly (1,492 imported active records); `npm test` passed all 50 unit tests; `npm run test:browser` passed offline with `PARTYMAPPER_TEST_NO_SANDBOX=1`.

## 2 December 2026 — historical parliamentary party audit (all terms)

- Scanned all 183 historical national parliamentary elections available in the IPU Parline API across all 66 European chambers (`data/reference-inspection/ipu-all-historical-baseline.json`, 787 unique historical party entries) and cross-checked older historical parliamentary parties against the active catalog.
- Verified current 2025–2026 activity before adding any party: excluded dissolved/merged historical parties (Poland's Nowoczesna, self-dissolved Oct 2025; Cyprus's Solidarity Movement, dissolved May 2026; Slovakia's Most–Híd 2023, dissolved Feb 2025; Croatia's Ključ Hrvatske/Živi zid, merged Feb 2024; Czechia's Severočeši.cz, entered dissolution Oct 2026).
- Added 13 verified still-active historical national-parliament parties to `data/parties.json`: `ba-bps` (BPS – Sefer Halilović), `cz-ostravak` (Hnutí Ostravak), `cz-hpp11` (Hnutí pro Prahu 11), `cz-mhs` (Marek Hilšer do Senátu), `es-te` (Teruel Existe, `ES-AR`), `es-prc` (Partido Regionalista de Cantabria, `ES-CB`), `hr-hdssb` (HDSSB), `it-psi` (Partito Socialista Italiano), `it-pli` (Partito Liberale Italiano), `pl-up` (Unia Pracy), `pl-lpr` (Liga Polskich Rodzin), `pl-pr` (Prawica Rzeczypospolitej), and `rs-zelena` (Zelena stranka).
- Validation: `npm run update:parties` rebuilt cleanly (1,505 imported active records); `npm test` passed all 50 unit tests; `npm run test:browser` passed offline with `PARTYMAPPER_TEST_NO_SANDBOX=1`.
- Remaining gaps: IPU Parline seat breakdowns cover 183 elections (primarily 2014–2026); earlier 20th-century splinter/minor parties that survive in national registries without appearing in IPU or the local snapshots may still require country-specific historical audits, and newly added parties without local logos use abbreviation fallbacks.

## 2 December 2026 — Vänsterpartiet logo replacement

- Replaced Vänsterpartiet's (`se-v` / `se-vansterpartiet`) raster WebP logo (whose EuropePartyMap map derivative stripped the carnation down to a plain white `V`) with the official public-domain SVG from Wikimedia Commons (`File:Vänsterpartiet_logo.svg`), sanitized with an explicit `viewBox="0 0 512 512"` and an `evenodd` `V` cutout so it renders as a red carnation on light backgrounds and a crisp white carnation with a red `V` on Vänsterpartiet's red territory fill.
- Validation: `npm test` passed all 50 unit tests; `npm run test:browser` passed offline with `PARTYMAPPER_TEST_NO_SANDBOX=1`.

## 2 December 2026 — Wikipedia, Wikidata, and logo-based party color verification

- Added `scripts/update-colors.mjs` and cached English Wikipedia's `Module:Political_party` color tables (`data/reference-inspection/wikipedia-party-colors.json`, 14,078 party colors + 2,850 aliases).
- Applied a strict 3-tier color resolution order across `data/parties.json`, `data/curated-left.json`, and `data/territory-parties.json` (skipping generic/nonpartisan targets like `Independent politician` and requiring country disambiguation for generic party names):
  1. **Wikipedia `Module:Political_party`**: 1,276 parties
  2. **Wikidata `P465` (sRGB color hex triplet)**: 6 parties
  3. **Dominant chromatic brand color from local logos** (SVG `fill`/`stroke` parsing + Chromium canvas pixel sampling for rasters): 84 parties (7 SVG, 77 raster)
- Updated 554 existing party colors to authoritative Wikipedia/Wikidata/logo values and filled 143 previously missing colors; recorded per-party color provenance in `data/color-report.json`.
- Validation: `npm run update:parties` rebuilt cleanly; `npm test` passed all 50 unit tests; `npm run test:browser` passed offline with `PARTYMAPPER_TEST_NO_SANDBOX=1`.
- Remaining gaps: 197 active parties (mostly minor/regional entries without a Wikipedia color entry, Wikidata `P465`, or local logo) remain without a recorded color and continue using the deterministic fallback palette.

## 2 December 2026 — missing logo acquisition and logo-derived color fill

- Added `scripts/fetch-missing-logos.mjs` to link logo-less active parties to already-local catalog/EPM logos via shared Wikipedia canonical identities and unambiguous country-scoped abbreviations, and to discover/download remaining party logos from Wikipedia infoboxes (`| logo =`).
- Linked 118 logo-less active parties to existing local assets (108 same-country + 10 cross-territory sibling links across `DK`/`FO`/`GL`, `FI`/`AX`, `CY`/`NC`, `MD`/`PMR`) and downloaded 17 additional sanitized logos from Wikipedia/Wikimedia Commons before `upload.wikimedia.org` returned HTTP 429 (stopping gracefully and preserving all incremental progress).
- Re-ran `scripts/update-colors.mjs`: newly linked/downloaded logos and Wikipedia identities filled 106 additional missing colors (1,370 Wikipedia, 6 Wikidata, 13 SVG logo, 84 raster logo, 72 preserved; only 91 active entries remain without a color).
- Validation: `npm run update:parties` rebuilt cleanly; `npm test` passed all 50 unit tests; `npm run test:browser` passed offline with `PARTYMAPPER_TEST_NO_SANDBOX=1`.
- Remaining gaps: ~104 additional discovered Wikipedia infobox logos were deferred by Wikimedia's HTTP 429 rate limit and can be resumed by re-running `node scripts/fetch-missing-logos.mjs` followed by `node scripts/update-colors.mjs` and `npm run update:parties`.

## 2 December 2026 — clearer regional party selection UI

- Added accented regional scope badges (`Regional · <Region(s)>`) on party rows and an `Availability` field in party details (`web/parties.js`, `web/parties.css`), with tooltips clarifying when a party applies only to specific region(s) in National mode.
- Added `National` and `Regional` quick-filter chips whenever a territory has both nationwide and regional parties.
- Added an active **Regional selections** summary card (`web/app.js`, `web/parties.js`) when viewing a country with regional picks in National mode, clarifying that choosing a national party applies to the remaining regions and offering one-click jump-to-region and per-region removal controls, plus clearer header labels (`Country · remaining regions`, `Region · National mode`).
- Validation: extended `tests/browser.mjs` to assert the regional scope badge, `National`/`Regional` filter chips, and active regional selections summary card; `npm test` passed all 50 unit tests and `npm run test:browser` passed offline with `PARTYMAPPER_TEST_NO_SANDBOX=1`.

## 2 December 2026 — UI and UX redesign

- Refined the visual design system across `web/style.css` and `web/parties.css` for both light and dark themes: slimmer 58px topbar with `EUROPE` badge, layered surface hierarchy and subtle shadows, wider 356px right inspector, custom slim scrollbars, elevated map stage, hover/active territory feedback, accented selected-party banner, and crisper party cards with 2.4rem logos.
- Added high-impact UX controls in `web/index.html` and `web/app.js`:
  - One-click **National / Regional / Custom** segmented mode switcher synced with `#mode`.
  - One-click **Party / EP group** colour mode switcher in the canvas header.
  - **Unpicked** territory filter pill next to the territory search box.
  - Instant floating **hover tooltip pill** in the top-left of the map stage showing hovered territory name, color swatch, and assigned party.
  - Map completion **progress bar** and keyboard shortcut hints (`/` to focus search, `N` to jump to next unpicked territory).
- Validation: `npm test` passed all 50 unit tests; `npm run test:browser` passed offline with `PARTYMAPPER_TEST_NO_SANDBOX=1`; captured and visually inspected the 1440×900 desktop screenshot.

## 2 December 2026 — 100% Nordic & Baltic logo coverage

- Achieved **204 / 204 (100%)** local logo coverage across all 11 Nordic and Baltic territories (`SE`: 21, `NO`: 21, `DK`: 36, `FI`: 22, `IS`: 14, `AX`: 10, `FO`: 8, `GL`: 6, `EE`: 17, `LV`: 25, `LT`: 24) across `data/parties.json`, `data/curated-left.json`, and `data/territory-parties.json`, with every logo verified present on disk under `data/logos/` and indexed in `data/logo-index.json`.
- **Linked 7 existing local EuropePartyMap logo pairs** to matching catalog twin IDs: `dk-b`, `ee-vl`, `ee-vasakliit`, `lv-kp`, `lv-sc`, `lt-nas`, `lt-plt`.
- **Downloaded, sanitized, and indexed 15 official/Wikimedia logos**:
  - Official party sites: `fi-ktp` (`ktpkom.fi`), `no-nkp` (`nkp.no`), `se-skp` (`skp.se`), `lt-dp` (`darbopartija.lt`), `lv-lra` (`apvieniba.lv`), `lv-cp` (`centrapartija.lv`).
  - Wikimedia Commons / Danish Wikipedia: `epm-lv-gobzems` (`Logo of Platform 21.png`), `dk-dkp` (`DKP logo.svg`), `dk-kommunistisk-parti` (`Logo of Communist Party (Denmark).svg`), `dk-n` (`Folkebevmodeu2011.png`), `dk-nb` (`Logo of Nye Borgerlige.png`), `dk-sk` (`Stram Kurs logo.svg`), `no-pasientfokus` (`Patient Focus logo 2021.png`), `dk-apk` (`Apk-logo-300x257.png`), `epm-lt-lkdp` (`LKD_logo.svg`).
- **Generated 4 sanitized CC0 vector fallback SVG emblems** where no downloadable official logo exists (explicitly attributed as generated fallback emblems in `data/logo-index.json`): `fi-for-aland` (Åland cross emblem for För Åland Eduskunta list), `ax-gron-vanster` (Grön vänster), `ax-pro` (Pro Åland), and `ee-plaan-b` (Plaan B, whose website `plaanb.ee` is unreachable and has no Wikimedia/public logo).
- Ran `node scripts/update-colors.mjs` (filled 12 previously missing colors and updated 1 from newly added logos) and rebuilt `COVERAGE.md` via `npm run update:parties`.
- Validation: `npm test` (50/50) and `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline) passed.

## 2 December 2026 — 100% British & Irish logo and color coverage

- Achieved **114 / 114 (100%)** local logo coverage and **114 / 114 (100%)** verified color coverage across all 6 British & Irish territories (`GB`: 72, `IE`: 23, `IM`: 8, `JE`: 4, `GI`: 4, `GG`: 3) across `data/parties.json`, `data/curated-left.json`, and `data/territory-parties.json`.
- **Linked 9 existing local logo pairs** to matching catalog twin IDs in `data/logo-index.json`: `gb-gi-gsd`, `gb-gi-gslp`, `gb-gi-lpg`, `gb-im-isle-of-man-green-party`, `gb-im-lvp`, `gb-im-mlp`, `gb-im-tcm`, `im-change`, `gb-je-reform-jersey`.
- **Downloaded, sanitized, and indexed 6 official/Wikimedia logos**:
  - Wikimedia Commons / English Wikipedia: `gb-ed` (`English Democrats Logo 2026.png`), `ie-sp` (`Socialist Party (Ireland) logo, 2010s variant.svg`), `ie-pbp-s` (`Logo of the People Before Profit–Solidarity.svg`).
  - Official party websites: `gb-left-unity` (`leftunity.org`), `gb-im-transform-isle-of-man` & `im-transform` (`transformiom.com`).
- **Generated 1 sanitized CC0 vector fallback SVG emblem** for `epm-ie-wua` (Workers and Unemployed Action, Ireland — no standalone official graphic logo published; rendered in its Wikipedia salmon-pink `#FA8072` with crimson accent and explicitly attributed in `data/logo-index.json`).
- **Audited all 114 colors against live English Wikipedia `Module:Political_party`** (primary) and visual logo inspection (secondary), updating 6 records:
  - `candidate-21ab4960492132693b0395e8` (100% Redress Party): `#E00A16` → `#F90606` (Wikipedia `100% Redress`).
  - `epm-gb-solidarity` (Solidarity, Scotland): `#BF2D2E` → `#A22F32` (Wikipedia `Solidarity (Scotland)`).
  - `gb-im-tcm` & `im-change` (The Change Movement): `null` → `#297887` (matching `epm-im-change` / logo).
  - `gb-im-transform-isle-of-man` & `im-transform` (Transform Isle of Man): `null` → `#C80815` (official `transformiom.com` logo crimson).
- Rebuilt `COVERAGE.md` via `npm run update:parties`.
- Validation: `npm test` (50/50) and `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline) passed.

## 2 December 2026 — Transnational cross-border contiguous merging

- Added `web/transnational.js` (`transnationalPartyKey`) to identify single transnational / all-island / cross-border parties across separate country party IDs (Volt Europa chapters, Sinn Féin, Aontú, People Before Profit, MeRA25/DiEM25, Armenian Revolutionary Federation, and UK constituent-nation branches of Labour/Conservative/LibDem/Green) while keeping unrelated national parties distinct.
- Extended `web/region-boundaries.js` with `crossBorderBoundaries()` to detect shared land borders across national boundaries (using a `0.025°` segment-proximity tolerance so adjacent EuroGeographics/Natural Earth borders like `DE–NL`, `BE–NL`, `DE–AT`, `LU–BE/DE/FR`, and `GB-NIR–IE` merge cleanly with zero false positives across water), unite intra-country regional components with cross-border neighbors, erase the shared international border strokes in `web/map.js` (`data-cross-border-joins`), hide duplicate markers, and center one consolidated logo across the combined contiguous area via `interiorGroupPlacement()`.
- Preserved independent geography and selection semantics: clicking each territory/region still selects and edits that territory independently.
- Validation: added unit tests in `tests/geography.test.mjs` covering Sinn Féin (`GB-NIR` + `IE`) and Volt (`DE` + `NL` + `BE` + `LU` + `FR` contiguous vs `CY` separate); `npm test` (51/51) and `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline) passed.
- Also fixed the right inspector double-scrollbar layout (`web/style.css`, `web/parties.css`) so only the inner party list/editor scrolls, and cleared the incomplete 3-region list (`["BE-BRU","BE-VLG","BE-WAL"]` → `[]`) on Belgian national parties (`epm-be-bub`, `epm-be-dieranimal`, `epm-be-volt`) in `data/parties.json` so all Belgian national parties cover the German-speaking Community (`BE-DE`) as well.

## 2 December 2026 — Lossless duplicate party merge

- Extended `mergeCatalog()` in `web/state.js` to honor `aliasIds` on party records, automatically registering merged legacy IDs in `aliases` so saved maps referencing any merged ID continue resolving cleanly.
- Audited all 1,597 active runtime catalog entries and merged **119 verified duplicate pairs** (117 `epm-*` ↔ native-ID duplicates removed from `data/parties.json`, reducing imported active records from 1,505 to 1,388; plus 2 `curated-left.json` pairs `be-ptb-pvda` → `be-pvda-ptb` and `it-rifondazione` → `it-prc` merged via `aliasIds`, and 2 territory pairs `epm-im-change` → `im-change` and `epm-fo-d` → `fo-sjalvstyri`).
- Preserved all English names, aliases, source citations, parliamentary representation, EP groups, regional scopes (e.g., `be-defi` now covers `["BE-BRU","BE-WAL"]`, `be-csp` covers `["BE-DE"]`), and `data/logo-index.json` artwork during merging while keeping genuinely distinct same-acronym parties separate.
- Rebuilt `COVERAGE.md` via `npm run update:parties`; verified `npm test` (51/51) and `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline) passed.
- Standardized native vs. English name display: added `scripts/fix-native-names.mjs` to replace English placeholder `nativeName` values on **419** non-English-country parties with their true native-language Wikidata labels (`P1705` / native language label) while preserving `englishName`, and unified `englishSubtitle()` across party list cards, party details, and the selected-party banner in `web/parties.js`.
- Fixed automatic logo contrast recoloring (`mapSvgArtwork` and `mapRasterArtwork` in `web/logo-style.js`) so party-colored badge backgrounds (e.g., KAF, Kommunistiliitto, Moderaterna, etc.) are no longer turned solid white/black when the logo already contains contrasting internal elements, preventing white stars/flags/emblems from disappearing into their own circle background. Added regression test in `tests/logo-style.test.mjs`.
- Added and enriched all 11 European International Socialist Alternative (ISA) affiliates with complete metadata (`nativeName`, `englishName`, `abbreviation`, `founded`, `position`, `ideologies`, `internationalAffiliations: ["International Socialist Alternative"]`, `website`, `color`, `sources`) and official local logos in `data/parties.json` and `data/logo-index.json`: added `no-isa` (Sosialistisk Alternativ), `cz-sab` (Socialistická alternativa Budoucnost), and `fi-sv` (Sosialistinen Vaihtoehto), and enriched `de-sav`, `gb-socialist-alternative`, `se-sav`, `nl-socialist-alternative`, `pl-socialist-alternative`, `ru-socialist-alternative`, `be-lsp-psl`, and `at-socialist-offensive`.
- Extended `web/logo-style.js` (`mapSvgArtwork` and `mapRasterArtwork`) so legible multicolor logos (e.g., red + yellow such as KP in Denmark) are displayed as-is in `auto` mode instead of recoloring party-colored segments to white, and updated `regionBoundaries()` in `web/region-boundaries.js` so islands/exclaves with no shared land border in the same country (e.g., Åland `FI-AX`, Balearics `ES-IB`, Corsica `FR-COR`, Sicily/Sardinia `IT-82`/`IT-88`, Northern Ireland `GB-NIR`) suppress duplicate logos when assigned the same party as the mainland while still showing their own logo when assigned a different party.
- Standardized 100% of `europeanAffiliations` and `internationalAffiliations` across `data/parties.json`, `data/curated-left.json`, and `data/territory-parties.json` to uniform `Abbreviation / Full Name` labels (e.g. `ISA / International Socialist Alternative`, `EPP / European People's Party`, `PES / Party of European Socialists`, `IMCWP / International Meeting of Communist and Workers' Parties`), deduplicating shorthand/full-name variants with 0 unmapped values.
- Synced European & international organization affiliates across 31 organizations via `scripts/sync-org-affiliates-wiki.mjs` (English Wikipedia member tables cross-referenced with Wikidata): enriched **110** existing parties (104 by QID + 6 by name) with standardized affiliations, added **25** missing active European member parties with complete metadata and **9** Commons logos, and ran `scripts/enrich-wikipedia-infobox.mjs`, `scripts/update-colors.mjs`, and `npm run update:parties`.
- Upgraded fitted map logos in `web/map.js`: sized logos to the maximal inscribed square (`radius * 1.38`, capped at `radius * 1.42`, removing the 14px minimum overflow on small regions and raising the 180px cap to 420px), applied exact territory/group polygon `<clipPath>` clipping so logos never extend past borders, enabled polygon fitting for microstates with polygon paths (`LU`, `MT`, `AD`, `LI`, `IM`, `JE`, `GG`), and kept fitted logos zoom-invariant (`scale(1)` and exempt from zoom-dependent overlap culling).
- Added aspect-aware oriented logo placement (`interiorOrientedPlacement` in `web/logo-placement.js`, `logoAspectRatio` in `web/logo-style.js`, wired in `web/map.js`): elongated logos (`aspect > 1.28` or `< 0.78`) compute the maximal inscribed rectangle inside their territory/group polygon across readable angles (`0°, ±15°, ±30°, ±45°, ±60°, ±75°, -90°`), rotating only when rotation increases linear size by at least 18% (e.g., wide wordmarks like Socialistisk Politik rotating vertically along Sweden) while staying strictly within borders and zoom-invariant. Added unit test in `tests/logo-style.test.mjs`.
- Audited all 1,488 Wikidata QIDs against Wikidata `P17` (country) and fixed **7 wrong-country QID mismatches** in `data/parties.json` (`epm-is-vin` Iceland *Vinstrið* previously linked to French *Parti de gauche* `Q922707`; `epm-de-mera` Germany previously linked to Greek `Q61046702`; `epm-fr-pl`, `epm-fr-plib`, `fr-progres`, `hr-stranka-nezavisni`, `mk-dd`), and scoped `byQid` in `mergeCatalog()` (`web/state.js`) by `${party.country}:${party.qid}` so parties in different countries can never collide by QID.
- Moved **16 non-European French overseas territory parties** outside the European map scope (New Caledonia: `fr-ce`, `fr-uc`, `fr-the-loyalists`, `fr-the-rally`; French Polynesia: `fr-tapura-huiraatira`, `fr-tavini`; Réunion: `fr-plr`, `fr-re974`, `fr-progres`; Guadeloupe: `fr-ppdg`; Martinique: `fr-ppm`, `fr-mim`, `fr-peyi-a`, `fr-peyi-martinique`; French Guiana: `fr-psg`, `fr-mdes`) from `data/parties.json` into `data/excluded.json`, and fixed **9 garbled `nativeName` strings** (`epm-be-tfa`, `epm-be-vivant`, `epm-de-todenhofer`, `epm-es-alhora`, `epm-es-ar`, `epm-it-campobase`, `epm-mc-horizon`, `it-iv`, `mt-ie`).
- Completed full catalog audit across all 1,845 runtime parties and 1,480 Wikidata QIDs: verified **0** malformed fields, merged the remaining 2 cross-file duplicates (`epm-bg-levica → bg-bulgarian-left`, `epm-fr-pcrf → fr-pcrf`), moved 7 Wikidata-confirmed dissolved parties (`epm-at-bier`, `epm-fi-ske`, `epm-fi-sul`, `epm-fr-agir`, `epm-fr-mdc`, `epm-gb-alba`, `bg-party`) and 3 duplicate seed IDs (`kz-aq-jol-democratic-party-of-kazakhstan`, `me-ash`, `rs-sda`) into `data/excluded.json` with `aliasIds` preserved, fixed `epm-mt-ahwa` (*Aħwa Maltin*), and separated `gb-socialist-party-england-and-wales` (`GB-ENG`/`GB-WLS`) from `gb-sps` (`GB-SCT`). Rebuilt via `npm run update:parties` (1,752 imported active records); `npm test` (54/54) and `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline) passed.
- Achieved **1,834 / 1,834 (100%)** all-Europe runtime local logo coverage via `scripts/fill-all-logos.mjs`: downloaded **20** Wikimedia Commons (`P154`) logos and **181** official party website logos, and generated **281** sanitized CC0 vector monogram fallback emblems (explicitly attributed in `data/logo-index.json`) for parties with no downloadable official logo. Updated colors via `scripts/update-colors.mjs`, rebuilt `COVERAGE.md` via `npm run update:parties`, and verified `npm test` (54/54) and `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline) passed.
- Fixed Benelux border slivers and double-lines in `scripts/build-geography.mjs` and rebuilt `data/geography.json`: switched `NL` (Netherlands) and `LU` (Luxembourg) from Natural Earth 50m to the same Eurostat NUTS topology used by `BE`, `DE`, and `FR`, yielding 100% exact shared vertex-for-vertex borders across `BE–NL` (27 edges), `DE–NL` (21), `BE–LU` (5), `DE–LU` (6), and `FR–LU` (2).
- Upgraded **80** fallback monograms to real official Wikimedia/Wikipedia logos via `scripts/upgrade-fallback-logos.mjs` (**+35** from Wikimedia Commons `P154` with 512px PNG fallback + **+45** from English Wikipedia `{{Infobox political party}}` `| logo =`), bringing real official logo coverage to **1,622 / 1,834 (88.4%)** and total local logo coverage to **1,834 / 1,834 (100%)**. Updated colors via `scripts/update-colors.mjs`, rebuilt `COVERAGE.md`, and verified `npm test` (54/54) and `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline) passed.

## 2 December 2026 — Broad metadata & election results enrichment

- Added `scripts/enrich-wikidata-metadata.mjs` (CC0 Wikidata `wbgetentities` batch enrichment across 1,531 QIDs + 6 newly resolved QIDs):
  - Added **+792** founding dates (`P571`), **+644** parties with enriched ideologies (`P1142`), **+177** European political party affiliations (`P463`), **+28** international affiliations, **+31** Wikipedia sitelinks, **+11** political positions (`P1387`), and **+8** official websites (`P856`).
- Added `scripts/enrich-wikipedia-infobox.mjs` (batched English Wikipedia `{{Infobox political party}}` pass across 1,396 pages):
  - Added **+548** parties with current parliamentary seat counts (`parliamentaryRepresentation`), **+166** additional founding dates, **+2** official websites, and **+1** ideology list.
- Added `scripts/enrich-election-results.mjs` (batched English Wikipedia `{{Election results}}` pass across 46 latest European national parliamentary election pages, matching parties unambiguously 1-to-1 within each country):
  - Added **+234** attributed latest election results (`date`, `election`, `voteShare`, `seats`, `source`) across 38 European countries & territories.
- Rebuilt `COVERAGE.md` via `npm run update:parties`; verified `npm test` (51/51) and `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline) passed.
- Standardized native vs. English name display: added `scripts/fix-native-names.mjs` to replace English placeholder `nativeName` values on **419** non-English-country parties with their true native-language Wikidata labels (`P1705` / native language label) while preserving `englishName`, and unified `englishSubtitle()` across party list cards, party details, and the selected-party banner in `web/parties.js`.
- Fixed automatic logo contrast recoloring (`mapSvgArtwork` and `mapRasterArtwork` in `web/logo-style.js`) so party-colored badge backgrounds (e.g., KAF, Kommunistiliitto, Moderaterna, etc.) are no longer turned solid white/black when the logo already contains contrasting internal elements, preventing white stars/flags/emblems from disappearing into their own circle background. Added regression test in `tests/logo-style.test.mjs`.
- Added and enriched all 11 European International Socialist Alternative (ISA) affiliates with complete metadata (`nativeName`, `englishName`, `abbreviation`, `founded`, `position`, `ideologies`, `internationalAffiliations: ["International Socialist Alternative"]`, `website`, `color`, `sources`) and official local logos in `data/parties.json` and `data/logo-index.json`: added `no-isa` (Sosialistisk Alternativ), `cz-sab` (Socialistická alternativa Budoucnost), and `fi-sv` (Sosialistinen Vaihtoehto), and enriched `de-sav`, `gb-socialist-alternative`, `se-sav`, `nl-socialist-alternative`, `pl-socialist-alternative`, `ru-socialist-alternative`, `be-lsp-psl`, and `at-socialist-offensive`.
- Extended `web/logo-style.js` (`mapSvgArtwork` and `mapRasterArtwork`) so legible multicolor logos (e.g., red + yellow such as KP in Denmark) are displayed as-is in `auto` mode instead of recoloring party-colored segments to white, and updated `regionBoundaries()` in `web/region-boundaries.js` so islands/exclaves with no shared land border in the same country (e.g., Åland `FI-AX`, Balearics `ES-IB`, Corsica `FR-COR`, Sicily/Sardinia `IT-82`/`IT-88`, Northern Ireland `GB-NIR`) suppress duplicate logos when assigned the same party as the mainland while still showing their own logo when assigned a different party.
- Standardized 100% of `europeanAffiliations` and `internationalAffiliations` across `data/parties.json`, `data/curated-left.json`, and `data/territory-parties.json` to uniform `Abbreviation / Full Name` labels (e.g. `ISA / International Socialist Alternative`, `EPP / European People's Party`, `PES / Party of European Socialists`, `IMCWP / International Meeting of Communist and Workers' Parties`), deduplicating shorthand/full-name variants with 0 unmapped values.
- Synced European & international organization affiliates across 31 organizations via `scripts/sync-org-affiliates-wiki.mjs` (English Wikipedia member tables cross-referenced with Wikidata): enriched **110** existing parties (104 by QID + 6 by name) with standardized affiliations, added **25** missing active European member parties with complete metadata and **9** Commons logos, and ran `scripts/enrich-wikipedia-infobox.mjs`, `scripts/update-colors.mjs`, and `npm run update:parties`.
- Upgraded fitted map logos in `web/map.js`: sized logos to the maximal inscribed square (`radius * 1.38`, capped at `radius * 1.42`, removing the 14px minimum overflow on small regions and raising the 180px cap to 420px), applied exact territory/group polygon `<clipPath>` clipping so logos never extend past borders, enabled polygon fitting for microstates with polygon paths (`LU`, `MT`, `AD`, `LI`, `IM`, `JE`, `GG`), and kept fitted logos zoom-invariant (`scale(1)` and exempt from zoom-dependent overlap culling).
- Added aspect-aware oriented logo placement (`interiorOrientedPlacement` in `web/logo-placement.js`, `logoAspectRatio` in `web/logo-style.js`, wired in `web/map.js`): elongated logos (`aspect > 1.28` or `< 0.78`) compute the maximal inscribed rectangle inside their territory/group polygon across readable angles (`0°, ±15°, ±30°, ±45°, ±60°, ±75°, -90°`), rotating only when rotation increases linear size by at least 18% (e.g., wide wordmarks like Socialistisk Politik rotating vertically along Sweden) while staying strictly within borders and zoom-invariant. Added unit test in `tests/logo-style.test.mjs`.
- Audited all 1,488 Wikidata QIDs against Wikidata `P17` (country) and fixed **7 wrong-country QID mismatches** in `data/parties.json` (`epm-is-vin` Iceland *Vinstrið* previously linked to French *Parti de gauche* `Q922707`; `epm-de-mera` Germany previously linked to Greek `Q61046702`; `epm-fr-pl`, `epm-fr-plib`, `fr-progres`, `hr-stranka-nezavisni`, `mk-dd`), and scoped `byQid` in `mergeCatalog()` (`web/state.js`) by `${party.country}:${party.qid}` so parties in different countries can never collide by QID.
- Moved **16 non-European French overseas territory parties** outside the European map scope (New Caledonia: `fr-ce`, `fr-uc`, `fr-the-loyalists`, `fr-the-rally`; French Polynesia: `fr-tapura-huiraatira`, `fr-tavini`; Réunion: `fr-plr`, `fr-re974`, `fr-progres`; Guadeloupe: `fr-ppdg`; Martinique: `fr-ppm`, `fr-mim`, `fr-peyi-a`, `fr-peyi-martinique`; French Guiana: `fr-psg`, `fr-mdes`) from `data/parties.json` into `data/excluded.json`, and fixed **9 garbled `nativeName` strings** (`epm-be-tfa`, `epm-be-vivant`, `epm-de-todenhofer`, `epm-es-alhora`, `epm-es-ar`, `epm-it-campobase`, `epm-mc-horizon`, `it-iv`, `mt-ie`).
- Completed full catalog audit across all 1,845 runtime parties and 1,480 Wikidata QIDs: verified **0** malformed fields, merged the remaining 2 cross-file duplicates (`epm-bg-levica → bg-bulgarian-left`, `epm-fr-pcrf → fr-pcrf`), moved 7 Wikidata-confirmed dissolved parties (`epm-at-bier`, `epm-fi-ske`, `epm-fi-sul`, `epm-fr-agir`, `epm-fr-mdc`, `epm-gb-alba`, `bg-party`) and 3 duplicate seed IDs (`kz-aq-jol-democratic-party-of-kazakhstan`, `me-ash`, `rs-sda`) into `data/excluded.json` with `aliasIds` preserved, fixed `epm-mt-ahwa` (*Aħwa Maltin*), and separated `gb-socialist-party-england-and-wales` (`GB-ENG`/`GB-WLS`) from `gb-sps` (`GB-SCT`). Rebuilt via `npm run update:parties` (1,752 imported active records); `npm test` (54/54) and `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline) passed.
- Achieved **1,834 / 1,834 (100%)** all-Europe runtime local logo coverage via `scripts/fill-all-logos.mjs`: downloaded **20** Wikimedia Commons (`P154`) logos and **181** official party website logos, and generated **281** sanitized CC0 vector monogram fallback emblems (explicitly attributed in `data/logo-index.json`) for parties with no downloadable official logo. Updated colors via `scripts/update-colors.mjs`, rebuilt `COVERAGE.md` via `npm run update:parties`, and verified `npm test` (54/54) and `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline) passed.
- Fixed Benelux border slivers and double-lines in `scripts/build-geography.mjs` and rebuilt `data/geography.json`: switched `NL` (Netherlands) and `LU` (Luxembourg) from Natural Earth 50m to the same Eurostat NUTS topology used by `BE`, `DE`, and `FR`, yielding 100% exact shared vertex-for-vertex borders across `BE–NL` (27 edges), `DE–NL` (21), `BE–LU` (5), `DE–LU` (6), and `FR–LU` (2).
- Upgraded **80** fallback monograms to real official Wikimedia/Wikipedia logos via `scripts/upgrade-fallback-logos.mjs` (**+35** from Wikimedia Commons `P154` with 512px PNG fallback + **+45** from English Wikipedia `{{Infobox political party}}` `| logo =`), bringing real official logo coverage to **1,622 / 1,834 (88.4%)** and total local logo coverage to **1,834 / 1,834 (100%)**. Updated colors via `scripts/update-colors.mjs`, rebuilt `COVERAGE.md`, and verified `npm test` (54/54) and `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline) passed.

## 2 December 2026 — Complete Nordic & Baltic logo sweep (200 / 200 runtime)

- Audited the full merged runtime catalog (`mergeCatalog` + `preferredLogo`) across all 11 Nordic & Baltic territories (`SE`, `NO`, `DK`, `FI`, `IS`, `AX`, `FO`, `GL`, `EE`, `LV`, `LT`) and resolved all 42 remaining gaps:
  - **Merged 13 additional Nordic & Baltic duplicates** with `aliasIds`: `dk-dd → dk-ae`, `dk-venstre → dk-v`, `epm-dk-nb → dk-nb`, `ee-isamaa-2 → ee-isamaa`, `fi-keskusta → fi-kesk`, `fi-kokoomus → fi-kok`, `fi-kristillisdemokraatit → fi-kd`, `fi-rkp-sfp → fi-sfp`, `fi-sosialidemokraatit → fi-sdp`, `fi-vihreat → fi-vihr`, `lt-tevynes-sajunga → lt-ts-lkd`, `epm-lv-ajl → lv-jla`, `epm-no-k → no-k`.
  - **Downloaded, sanitized, and indexed 23 official/Wikimedia logos**: `dk-is`, `dk-rkp`, `dk-sap`, `fi-revolution`, `lv-for-latvia-and-ventspils`, `lv-lzp`, `lv-lzs`, `lv-lp`, `lv-harmony-centre`, `lv-unity`, `no-counterpower`, `no-is`, `no-revolution`, `no-revolution-rci`, `no-tf`, `se-ap`, `se-communist-association`, `se-kvp`, `se-mod`, `se-rkp`, `se-sav`, `se-sp`, `se-workers-power`.
  - **Linked 1 alliance logo** (`lv-suverena-vara-apvieniba-jaunlatviesi ← lv-sv`) and **generated 6 sanitized CC0 vector fallback SVG emblems** for tiny extra-parliamentary circles with no official website or published logo (`dk-kaf`, `fi-communist-league`, `lv-league-of-communists-of-latvia`, `no-international-league`, `no-ml-communist-platform`, `se-communist-workers-group`).
- Ran `node scripts/update-colors.mjs` and `npm run update:parties`, achieving **200 / 200 (100%)** verified runtime logo coverage on disk.
- Validation: `npm test` (51/51) and `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline) passed.

## 2 December 2026 — UI filter cleanup, metadata normalization, and duplicate merge

- Removed **Legal status** (details view, editor field, and filter dropdown), **Activity / Organizational status** (database activity filter and editor dropdown, preserving internal `status: "active"` eligibility), and the **"Communist & socialist"** quick-filter chip from `web/parties.js`.
- Merged **55 additional verified duplicate pairs** in `data/parties.json` losslessly with `aliasIds` and `data/logo-index.json` artwork preservation (3 seed-restored IDs `kz-aq-jol-democratic-party-of-kazakhstan`, `me-ash`, `rs-sda` auto-merge at runtime via `aliasIds` on `kz-qdp`, `me-aa`, `rs-sda-sandzaka`).
- Normalized metadata consistently across all 1,879 records in `data/parties.json`, `data/curated-left.json`, and `data/territory-parties.json`: stripped `legalStatus`, trimmed all string fields, normalized colors to uppercase `#RRGGBB`, canonicalized `epGroup` (`EPP`, `S&D`, `PfE`, `ECR`, `Renew`, `Greens/EFA`, `The Left`, `ESN`, `NI`), normalized & case-insensitively deduplicated `ideologies`, `aliases`, `formerNames`, and affiliations, and standardized `regions` arrays.
- Rebuilt `COVERAGE.md` via `npm run update:parties`; verified `npm test` (51/51) and `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline) passed.
- Standardized native vs. English name display: added `scripts/fix-native-names.mjs` to replace English placeholder `nativeName` values on **419** non-English-country parties with their true native-language Wikidata labels (`P1705` / native language label) while preserving `englishName`, and unified `englishSubtitle()` across party list cards, party details, and the selected-party banner in `web/parties.js`.
- Fixed automatic logo contrast recoloring (`mapSvgArtwork` and `mapRasterArtwork` in `web/logo-style.js`) so party-colored badge backgrounds (e.g., KAF, Kommunistiliitto, Moderaterna, etc.) are no longer turned solid white/black when the logo already contains contrasting internal elements, preventing white stars/flags/emblems from disappearing into their own circle background. Added regression test in `tests/logo-style.test.mjs`.
- Added and enriched all 11 European International Socialist Alternative (ISA) affiliates with complete metadata (`nativeName`, `englishName`, `abbreviation`, `founded`, `position`, `ideologies`, `internationalAffiliations: ["International Socialist Alternative"]`, `website`, `color`, `sources`) and official local logos in `data/parties.json` and `data/logo-index.json`: added `no-isa` (Sosialistisk Alternativ), `cz-sab` (Socialistická alternativa Budoucnost), and `fi-sv` (Sosialistinen Vaihtoehto), and enriched `de-sav`, `gb-socialist-alternative`, `se-sav`, `nl-socialist-alternative`, `pl-socialist-alternative`, `ru-socialist-alternative`, `be-lsp-psl`, and `at-socialist-offensive`.
- Extended `web/logo-style.js` (`mapSvgArtwork` and `mapRasterArtwork`) so legible multicolor logos (e.g., red + yellow such as KP in Denmark) are displayed as-is in `auto` mode instead of recoloring party-colored segments to white, and updated `regionBoundaries()` in `web/region-boundaries.js` so islands/exclaves with no shared land border in the same country (e.g., Åland `FI-AX`, Balearics `ES-IB`, Corsica `FR-COR`, Sicily/Sardinia `IT-82`/`IT-88`, Northern Ireland `GB-NIR`) suppress duplicate logos when assigned the same party as the mainland while still showing their own logo when assigned a different party.
- Standardized 100% of `europeanAffiliations` and `internationalAffiliations` across `data/parties.json`, `data/curated-left.json`, and `data/territory-parties.json` to uniform `Abbreviation / Full Name` labels (e.g. `ISA / International Socialist Alternative`, `EPP / European People's Party`, `PES / Party of European Socialists`, `IMCWP / International Meeting of Communist and Workers' Parties`), deduplicating shorthand/full-name variants with 0 unmapped values.
- Synced European & international organization affiliates across 31 organizations via `scripts/sync-org-affiliates-wiki.mjs` (English Wikipedia member tables cross-referenced with Wikidata): enriched **110** existing parties (104 by QID + 6 by name) with standardized affiliations, added **25** missing active European member parties with complete metadata and **9** Commons logos, and ran `scripts/enrich-wikipedia-infobox.mjs`, `scripts/update-colors.mjs`, and `npm run update:parties`.
- Upgraded fitted map logos in `web/map.js`: sized logos to the maximal inscribed square (`radius * 1.38`, capped at `radius * 1.42`, removing the 14px minimum overflow on small regions and raising the 180px cap to 420px), applied exact territory/group polygon `<clipPath>` clipping so logos never extend past borders, enabled polygon fitting for microstates with polygon paths (`LU`, `MT`, `AD`, `LI`, `IM`, `JE`, `GG`), and kept fitted logos zoom-invariant (`scale(1)` and exempt from zoom-dependent overlap culling).
- Added aspect-aware oriented logo placement (`interiorOrientedPlacement` in `web/logo-placement.js`, `logoAspectRatio` in `web/logo-style.js`, wired in `web/map.js`): elongated logos (`aspect > 1.28` or `< 0.78`) compute the maximal inscribed rectangle inside their territory/group polygon across readable angles (`0°, ±15°, ±30°, ±45°, ±60°, ±75°, -90°`), rotating only when rotation increases linear size by at least 18% (e.g., wide wordmarks like Socialistisk Politik rotating vertically along Sweden) while staying strictly within borders and zoom-invariant. Added unit test in `tests/logo-style.test.mjs`.
- Audited all 1,488 Wikidata QIDs against Wikidata `P17` (country) and fixed **7 wrong-country QID mismatches** in `data/parties.json` (`epm-is-vin` Iceland *Vinstrið* previously linked to French *Parti de gauche* `Q922707`; `epm-de-mera` Germany previously linked to Greek `Q61046702`; `epm-fr-pl`, `epm-fr-plib`, `fr-progres`, `hr-stranka-nezavisni`, `mk-dd`), and scoped `byQid` in `mergeCatalog()` (`web/state.js`) by `${party.country}:${party.qid}` so parties in different countries can never collide by QID.
- Moved **16 non-European French overseas territory parties** outside the European map scope (New Caledonia: `fr-ce`, `fr-uc`, `fr-the-loyalists`, `fr-the-rally`; French Polynesia: `fr-tapura-huiraatira`, `fr-tavini`; Réunion: `fr-plr`, `fr-re974`, `fr-progres`; Guadeloupe: `fr-ppdg`; Martinique: `fr-ppm`, `fr-mim`, `fr-peyi-a`, `fr-peyi-martinique`; French Guiana: `fr-psg`, `fr-mdes`) from `data/parties.json` into `data/excluded.json`, and fixed **9 garbled `nativeName` strings** (`epm-be-tfa`, `epm-be-vivant`, `epm-de-todenhofer`, `epm-es-alhora`, `epm-es-ar`, `epm-it-campobase`, `epm-mc-horizon`, `it-iv`, `mt-ie`).
- Completed full catalog audit across all 1,845 runtime parties and 1,480 Wikidata QIDs: verified **0** malformed fields, merged the remaining 2 cross-file duplicates (`epm-bg-levica → bg-bulgarian-left`, `epm-fr-pcrf → fr-pcrf`), moved 7 Wikidata-confirmed dissolved parties (`epm-at-bier`, `epm-fi-ske`, `epm-fi-sul`, `epm-fr-agir`, `epm-fr-mdc`, `epm-gb-alba`, `bg-party`) and 3 duplicate seed IDs (`kz-aq-jol-democratic-party-of-kazakhstan`, `me-ash`, `rs-sda`) into `data/excluded.json` with `aliasIds` preserved, fixed `epm-mt-ahwa` (*Aħwa Maltin*), and separated `gb-socialist-party-england-and-wales` (`GB-ENG`/`GB-WLS`) from `gb-sps` (`GB-SCT`). Rebuilt via `npm run update:parties` (1,752 imported active records); `npm test` (54/54) and `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline) passed.
- Achieved **1,834 / 1,834 (100%)** all-Europe runtime local logo coverage via `scripts/fill-all-logos.mjs`: downloaded **20** Wikimedia Commons (`P154`) logos and **181** official party website logos, and generated **281** sanitized CC0 vector monogram fallback emblems (explicitly attributed in `data/logo-index.json`) for parties with no downloadable official logo. Updated colors via `scripts/update-colors.mjs`, rebuilt `COVERAGE.md` via `npm run update:parties`, and verified `npm test` (54/54) and `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline) passed.
- Fixed Benelux border slivers and double-lines in `scripts/build-geography.mjs` and rebuilt `data/geography.json`: switched `NL` (Netherlands) and `LU` (Luxembourg) from Natural Earth 50m to the same Eurostat NUTS topology used by `BE`, `DE`, and `FR`, yielding 100% exact shared vertex-for-vertex borders across `BE–NL` (27 edges), `DE–NL` (21), `BE–LU` (5), `DE–LU` (6), and `FR–LU` (2).
- Upgraded **80** fallback monograms to real official Wikimedia/Wikipedia logos via `scripts/upgrade-fallback-logos.mjs` (**+35** from Wikimedia Commons `P154` with 512px PNG fallback + **+45** from English Wikipedia `{{Infobox political party}}` `| logo =`), bringing real official logo coverage to **1,622 / 1,834 (88.4%)** and total local logo coverage to **1,834 / 1,834 (100%)**. Updated colors via `scripts/update-colors.mjs`, rebuilt `COVERAGE.md`, and verified `npm test` (54/54) and `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline) passed.

## 2 December 2026 — Broad metadata & election results enrichment

- Added `scripts/enrich-wikidata-metadata.mjs` (CC0 Wikidata `wbgetentities` batch enrichment across 1,531 QIDs + 6 newly resolved QIDs):
  - Added **+792** founding dates (`P571`), **+644** parties with enriched ideologies (`P1142`), **+177** European political party affiliations (`P463`), **+28** international affiliations, **+31** Wikipedia sitelinks, **+11** political positions (`P1387`), and **+8** official websites (`P856`).
- Added `scripts/enrich-wikipedia-infobox.mjs` (batched English Wikipedia `{{Infobox political party}}` pass across 1,396 pages):
  - Added **+548** parties with current parliamentary seat counts (`parliamentaryRepresentation`), **+166** additional founding dates, **+2** official websites, and **+1** ideology list.
- Added `scripts/enrich-election-results.mjs` (batched English Wikipedia `{{Election results}}` pass across 46 latest European national parliamentary election pages, matching parties unambiguously 1-to-1 within each country):
  - Added **+234** attributed latest election results (`date`, `election`, `voteShare`, `seats`, `source`) across 38 European countries & territories.
- Rebuilt `COVERAGE.md` via `npm run update:parties`; verified `npm test` (51/51) and `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline) passed.
- Standardized native vs. English name display: added `scripts/fix-native-names.mjs` to replace English placeholder `nativeName` values on **419** non-English-country parties with their true native-language Wikidata labels (`P1705` / native language label) while preserving `englishName`, and unified `englishSubtitle()` across party list cards, party details, and the selected-party banner in `web/parties.js`.
- Fixed automatic logo contrast recoloring (`mapSvgArtwork` and `mapRasterArtwork` in `web/logo-style.js`) so party-colored badge backgrounds (e.g., KAF, Kommunistiliitto, Moderaterna, etc.) are no longer turned solid white/black when the logo already contains contrasting internal elements, preventing white stars/flags/emblems from disappearing into their own circle background. Added regression test in `tests/logo-style.test.mjs`.
- Added and enriched all 11 European International Socialist Alternative (ISA) affiliates with complete metadata (`nativeName`, `englishName`, `abbreviation`, `founded`, `position`, `ideologies`, `internationalAffiliations: ["International Socialist Alternative"]`, `website`, `color`, `sources`) and official local logos in `data/parties.json` and `data/logo-index.json`: added `no-isa` (Sosialistisk Alternativ), `cz-sab` (Socialistická alternativa Budoucnost), and `fi-sv` (Sosialistinen Vaihtoehto), and enriched `de-sav`, `gb-socialist-alternative`, `se-sav`, `nl-socialist-alternative`, `pl-socialist-alternative`, `ru-socialist-alternative`, `be-lsp-psl`, and `at-socialist-offensive`.
- Extended `web/logo-style.js` (`mapSvgArtwork` and `mapRasterArtwork`) so legible multicolor logos (e.g., red + yellow such as KP in Denmark) are displayed as-is in `auto` mode instead of recoloring party-colored segments to white, and updated `regionBoundaries()` in `web/region-boundaries.js` so islands/exclaves with no shared land border in the same country (e.g., Åland `FI-AX`, Balearics `ES-IB`, Corsica `FR-COR`, Sicily/Sardinia `IT-82`/`IT-88`, Northern Ireland `GB-NIR`) suppress duplicate logos when assigned the same party as the mainland while still showing their own logo when assigned a different party.
- Standardized 100% of `europeanAffiliations` and `internationalAffiliations` across `data/parties.json`, `data/curated-left.json`, and `data/territory-parties.json` to uniform `Abbreviation / Full Name` labels (e.g. `ISA / International Socialist Alternative`, `EPP / European People's Party`, `PES / Party of European Socialists`, `IMCWP / International Meeting of Communist and Workers' Parties`), deduplicating shorthand/full-name variants with 0 unmapped values.
- Synced European & international organization affiliates across 31 organizations via `scripts/sync-org-affiliates-wiki.mjs` (English Wikipedia member tables cross-referenced with Wikidata): enriched **110** existing parties (104 by QID + 6 by name) with standardized affiliations, added **25** missing active European member parties with complete metadata and **9** Commons logos, and ran `scripts/enrich-wikipedia-infobox.mjs`, `scripts/update-colors.mjs`, and `npm run update:parties`.
- Upgraded fitted map logos in `web/map.js`: sized logos to the maximal inscribed square (`radius * 1.38`, capped at `radius * 1.42`, removing the 14px minimum overflow on small regions and raising the 180px cap to 420px), applied exact territory/group polygon `<clipPath>` clipping so logos never extend past borders, enabled polygon fitting for microstates with polygon paths (`LU`, `MT`, `AD`, `LI`, `IM`, `JE`, `GG`), and kept fitted logos zoom-invariant (`scale(1)` and exempt from zoom-dependent overlap culling).
- Added aspect-aware oriented logo placement (`interiorOrientedPlacement` in `web/logo-placement.js`, `logoAspectRatio` in `web/logo-style.js`, wired in `web/map.js`): elongated logos (`aspect > 1.28` or `< 0.78`) compute the maximal inscribed rectangle inside their territory/group polygon across readable angles (`0°, ±15°, ±30°, ±45°, ±60°, ±75°, -90°`), rotating only when rotation increases linear size by at least 18% (e.g., wide wordmarks like Socialistisk Politik rotating vertically along Sweden) while staying strictly within borders and zoom-invariant. Added unit test in `tests/logo-style.test.mjs`.
- Audited all 1,488 Wikidata QIDs against Wikidata `P17` (country) and fixed **7 wrong-country QID mismatches** in `data/parties.json` (`epm-is-vin` Iceland *Vinstrið* previously linked to French *Parti de gauche* `Q922707`; `epm-de-mera` Germany previously linked to Greek `Q61046702`; `epm-fr-pl`, `epm-fr-plib`, `fr-progres`, `hr-stranka-nezavisni`, `mk-dd`), and scoped `byQid` in `mergeCatalog()` (`web/state.js`) by `${party.country}:${party.qid}` so parties in different countries can never collide by QID.
- Moved **16 non-European French overseas territory parties** outside the European map scope (New Caledonia: `fr-ce`, `fr-uc`, `fr-the-loyalists`, `fr-the-rally`; French Polynesia: `fr-tapura-huiraatira`, `fr-tavini`; Réunion: `fr-plr`, `fr-re974`, `fr-progres`; Guadeloupe: `fr-ppdg`; Martinique: `fr-ppm`, `fr-mim`, `fr-peyi-a`, `fr-peyi-martinique`; French Guiana: `fr-psg`, `fr-mdes`) from `data/parties.json` into `data/excluded.json`, and fixed **9 garbled `nativeName` strings** (`epm-be-tfa`, `epm-be-vivant`, `epm-de-todenhofer`, `epm-es-alhora`, `epm-es-ar`, `epm-it-campobase`, `epm-mc-horizon`, `it-iv`, `mt-ie`).
- Completed full catalog audit across all 1,845 runtime parties and 1,480 Wikidata QIDs: verified **0** malformed fields, merged the remaining 2 cross-file duplicates (`epm-bg-levica → bg-bulgarian-left`, `epm-fr-pcrf → fr-pcrf`), moved 7 Wikidata-confirmed dissolved parties (`epm-at-bier`, `epm-fi-ske`, `epm-fi-sul`, `epm-fr-agir`, `epm-fr-mdc`, `epm-gb-alba`, `bg-party`) and 3 duplicate seed IDs (`kz-aq-jol-democratic-party-of-kazakhstan`, `me-ash`, `rs-sda`) into `data/excluded.json` with `aliasIds` preserved, fixed `epm-mt-ahwa` (*Aħwa Maltin*), and separated `gb-socialist-party-england-and-wales` (`GB-ENG`/`GB-WLS`) from `gb-sps` (`GB-SCT`). Rebuilt via `npm run update:parties` (1,752 imported active records); `npm test` (54/54) and `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline) passed.
- Achieved **1,834 / 1,834 (100%)** all-Europe runtime local logo coverage via `scripts/fill-all-logos.mjs`: downloaded **20** Wikimedia Commons (`P154`) logos and **181** official party website logos, and generated **281** sanitized CC0 vector monogram fallback emblems (explicitly attributed in `data/logo-index.json`) for parties with no downloadable official logo. Updated colors via `scripts/update-colors.mjs`, rebuilt `COVERAGE.md` via `npm run update:parties`, and verified `npm test` (54/54) and `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline) passed.
- Fixed Benelux border slivers and double-lines in `scripts/build-geography.mjs` and rebuilt `data/geography.json`: switched `NL` (Netherlands) and `LU` (Luxembourg) from Natural Earth 50m to the same Eurostat NUTS topology used by `BE`, `DE`, and `FR`, yielding 100% exact shared vertex-for-vertex borders across `BE–NL` (27 edges), `DE–NL` (21), `BE–LU` (5), `DE–LU` (6), and `FR–LU` (2).
- Upgraded **80** fallback monograms to real official Wikimedia/Wikipedia logos via `scripts/upgrade-fallback-logos.mjs` (**+35** from Wikimedia Commons `P154` with 512px PNG fallback + **+45** from English Wikipedia `{{Infobox political party}}` `| logo =`), bringing real official logo coverage to **1,622 / 1,834 (88.4%)** and total local logo coverage to **1,834 / 1,834 (100%)**. Updated colors via `scripts/update-colors.mjs`, rebuilt `COVERAGE.md`, and verified `npm test` (54/54) and `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline) passed.














## 2 December 2026 — enriched European party directory sync & inline website/Wikipedia links

- Enriched and verified the 1,856-row European political party directory against local PartyMapper datasets, Wikipedia infoboxes/lead sections, Wikipedia `Module:Political party/*` (16,628 color entries), and Wikidata (1,579 entities): merged 19 duplicate/renamed rows across 18 groups, removed 40 verified dissolved/merged/banned entries, standardized ideology hierarchy (ensuring `Communism`/`Marxism` on all ML/Trotskyist/Maoist/Hoxhaist/left-communist rows, plus parent umbrella tags across socialist, liberal, conservative, green, populist, nationalist, and Eurosceptic tendencies), and saved the cleaned workbook to `european-parties-enriched.xlsx` (1,797 active records).
- Synced all 1,797 active records into PartyMapper (`data/parties.json`, `data/curated-left.json`, `data/territory-parties.json`), preserving stable party IDs and logos: updated 1,288 existing entries in `parties.json`, 88 in `curated-left.json`, and 42 in `territory-parties.json`, and added 433 new verified active parties (rebuilt via `npm run update:parties` → 1,816 imported active records + updated `COVERAGE.md`).
- Updated the party picker UI (`web/parties.js`, `web/parties.css`, `web/map.js`):
  - Added direct **Official website** (globe icon) and **Wikipedia** (`W` badge) links right beside every party row (`target="_blank"`, `rel="noreferrer"`).
  - Surfaced full enriched metadata in party cards and expanded details: political position pill, EP group badge (supporting both `epGroup` and `europeanParliamentGroup` in EP colour mode), full standardized ideologies, European and international affiliations, transliteration (also searchable via `searchParty`), English name, English abbreviation, aliases, former names, secondary colour swatches, and latest election seats.
- Validation: extended `tests/browser.mjs` to assert inline website and Wikipedia links on party rows; `npm test` passed all 51 unit tests and `npm run test:browser` passed offline with `PARTYMAPPER_TEST_NO_SANDBOX=1`.
- Remaining gaps: newly added minor/extra-parliamentary parties without pre-existing local logos use their party-colored monogram fallback until logo acquisition is re-run (`node scripts/fetch-missing-logos.mjs`).

## 2 December 2026 — Static Cloudflare Pages build and deployment

- Added `.gitignore` (excluding `node_modules/`, `dist/`, `.wrangler/`, scratch/temporary files, and local acquisition caches) and `scripts/build-pages.mjs` (`npm run build:pages`) to assemble a static `dist/` bundle (`index.html`, `web/`, runtime `data/*.json`, 3,065 referenced `data/logos/`, and `_headers`) without altering offline local server behavior.
- Published the repository to GitHub (`pyramoe/PartyMapper`) and deployed it to Cloudflare Pages (`partymapper`) on custom domain `partymapper.pyramoe.com`.
- Validation: `npm run build:pages`, `npm test` (54/54), and `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline) passed.

## 2 December 2026 — Added International Communist Party, enriched BP(KK-T), and completed Swedish left party catalog

- Added **International Communist Party** (`it-icp` *Partito Comunista Internazionale* in Italy and `gb-icp` London section in the UK, `international-communist-party.org`, QID `Q180435`) to `data/curated-left.json`, registered `transnational:icp` in `web/transnational.js`, and indexed a sanitized CC0 vector emblem in `data/logo-index.json`.
- Enriched **Bolshevik Party (North Kurdistan – Turkey)** (`tr-bp-nk-t` in `data/parties.json`) with QID `Q891583`, founding year `1981`, official website `https://bolsevikparti.org/`, full ideologies/aliases/former names, and upgraded its logo from a fallback monogram to the official Public Domain Wikimedia Commons SVG (`Bolshevik_Party_(North_Kurdistan-Turkey)_logo.svg`).
- Completed all 19 requested Swedish (`SE`) parties with full metadata and verified local logos:
  - Added **Solidaritet** (`se-solidaritet`, `solidariteten.se`), **Allt åt alla** (`se-allt-at-alla`, `alltatalla.se`, QID `Q18330986`), **Kommunistiska Arbetarföreningen** (`se-kaf`, `arbetarforeningen.se`), **Arbetarbildning** (`se-arbetarbildning`, `arbetarbildning.se`), and **Kompassgruppen** (`se-kompassgruppen`, `leftcom.org/sv` / `linktr.ee/kompassgruppen`) to `data/curated-left.json` with downloaded official logos.
  - Enriched existing Swedish entries: updated `epm-se-fi` to **Feministerna (`F!`)** (preserving *Feministiskt initiativ* in `formerNames`/`aliases`), added `founded: "2024"` on `se-rkp` and `se-framtidens-vanster`, `abbreviation: "AM"` & `founded: "1994"` on `se-workers-power`, and `abbreviation: "KF"` & `founded: "2014"` on `se-communist-association`.
- Validation: `npm run build:pages` (3,071 referenced logos), `npm test` (54/54), and `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline) passed; committed and pushed to `origin/main`.

## 2 December 2026 — Fixed DKP (Germany) logo

- Replaced `de-dkp` (*Deutsche Kommunistische Partei*) scraped `dkp.de` JPEG with the official Public Domain Wikimedia Commons SVG (`File:Deutsche_Kommunistische_Partei_Logo.svg`, sanitized) in `data/logo-index.json`.
- Validation: `npm run build:pages`, `npm test` (54/54), and `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline) passed; committed and pushed to `origin/main`.

## 2 December 2026 — Completed 25-party Swedish catalog & fixed Framtidens Vänster founding year

- Fixed **Framtidens Vänster** (`se-framtidens-vanster`) founding year to `2025` in `data/curated-left.json`.
- Added 8 missing Swedish (`SE`) parties with full metadata and local logos in `data/curated-left.json` and `data/logo-index.json`:
  - **Direktdemokraterna** (`se-direktdemokraterna`, QID `Q4701882`, official SVG logo from `direktdemokraterna.se`)
  - **Enad Röst** (`se-enad-rost`, official PNG logo from `enadrost.se`)
  - **Enighetspartiet** (`se-enighetspartiet`, CC0 vector `EP` emblem — `enighetspartiet.se` unreachable)
  - **Klassiskt liberala partiet** (`se-klp`, QID `Q3366490`, official transparent PNG logo from `klassisktliberalapartiet.se`)
  - **Knapptryckarna** (`se-knapptryckarna`, QID `Q115795888`, official PNG logo from `knapptryckarna.se`)
  - **Partiet Vändpunkt** (`se-partiet-vandpunkt`, QID `Q61791721`, official PNG logo from `partietvandpunkt.se`)
  - **Volt Sverige** (`se-volt`, linked to official Volt Europa SVG)
  - **Landsbygdspartiet Oberoende** (`se-lpo`, QID `Q11983079`, official PNG logo from `landsbygdspartiet.org`)
- Validation: `npm run build:pages` (3,078 referenced logos), `npm test` (54/54), and `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline) passed; committed and pushed to `origin/main`.

## 2 December 2026 — Isolated separate-ballot territories from parent national parties

- Treated territories with separate party systems where parent national parties cannot be voted for (**Greenland `DK-GL`**, **Faroe Islands `DK-FO`**, **Åland `FI-AX`**, **Northern Cyprus `CY-NC`**, and **Transnistria `MD-PMR`**) as independent territories in all map modes (`National`, `Regional`, and `Custom`):
  - `web/state.js`: added `SEPARATE_TERRITORIES` / `isSeparateTerritory()` so `inheritedParty()` returns `undefined` for them, `effectiveParty()` always reads their own selection, and `visibleAssignments()` always includes them.
  - `web/map.js`: `visibleTerritories()` and `assignment()` always render these territories separately from their parent country without inheriting parent party fill, logos, or custom styles.
  - `web/parties.js`: `partyIsAvailable()` restricts separate territories to parties from their own `partyCountries` (or explicitly scoped to their region ID) and prevents parent national parties from appearing there, while excluding separate-territory parties from the parent country's national list.
  - `web/app.js`: listed separate territories as standalone rows in the territory sidebar, kept them selectable in National mode without switching map mode, and isolated selection/clearing from parent `nationalScopes`.
- Added unit tests in `tests/geography.test.mjs` and `tests/parties.test.mjs`.
- Validation: `npm test` (55/55), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` passed; committed and pushed to `origin/main`.

## 2 December 2026 — Deduplicated separate-territory parties across parent-region and territory codes

- Updated `mergeCatalog()` in `web/state.js` to normalize separate-territory records (`DK-FO` → `FO`, `DK-GL` → `GL`, `FI-AX` → `AX`, `CY-NC` → `NC`, `MD-PMR` → `PMR`) into a shared dedup scope and fall back to merged alias logos, eliminating all 17 duplicate pairs across Faroe Islands (7), Greenland (5), and Northern Cyprus (5) while preserving aliases for saved maps.
- Added regression test in `tests/state.test.mjs`; verified `npm test` (56/56), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages`; committed and pushed to `origin/main`.

## 2 December 2026 — Fixed Belgian national parties and Ecolo in German-speaking Belgium (`BE-DE`)

- Cleared incomplete 3-region lists (`["BE-BRU","BE-VLG","BE-WAL"]` → `[]`) on Belgian national parties (`epm-be-volt` *Volt België*, `epm-be-bub` *Belgische Unie - Union belge*, `epm-be-dieranimal` *DierAnimal*) and added `BE-DE` to `be-ecolo` (*Ecolo*) in `data/parties.json`.
- Added a permanent normalization rule in `scripts/import.mjs` so Belgian parties covering Brussels, Flanders, and Wallonia are always treated as nationwide (`[]`, including `BE-DE`) across future `npm run update:parties` rebuilds.
- Validation: `npm test` (56/56), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` passed; committed and pushed to `origin/main`.

## 2 December 2026 — Added GNU AGPL-3.0 license and copyright attribution

- Added official GNU Affero General Public License v3.0 (`LICENSE`, `AGPL-3.0-or-later`).
- Added copyright attribution (`Copyright © 2026 Moaaz Saadsson`) and AGPL-3.0 license metadata across `package.json`, `README.md`, and the web UI footer & `<meta>` tags (`web/index.html`, `web/style.css`).
- Validation: `npm test` (56/56), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` passed; committed and pushed to `origin/main`.

## 2 December 2026 — App & UX upgrades (Map breakdown stats, Copy PNG, shortcuts, toasts, metadata)

- Added a live **Map breakdown (`Stats`)** modal (`#stats-dialog`, `#open-stats` in `web/index.html`, `web/app.js`, `web/style.css`) showing completion KPIs, a stacked **European Parliament groups** bar, a **Political spectrum** bar (`Far-left` → `Far-right`), and top **Ideologies** and **Affiliations** chips across picked territories.
- Added **Copy PNG** directly to clipboard in the Export dialog using `buildMapExport()` (`web/export.js`).
- Added non-intrusive **toast notifications** (`#toast`) for map link copy, PNG copy, clearing territories, and map reset (`Map cleared — press Ctrl+Z to undo`).
- Added power-user keyboard shortcuts (`+`/`=` zoom in, `-` zoom out, `0` fit view, `Delete`/`Backspace` clear active territory, `Escape` deselect / exit database).
- Upgraded the floating hover tooltip pill to display party abbreviations, EP group badges, and a `Click to pick` prompt for unselected territories.
- Fixed territory and selection counters to include separate-ballot territories and display exact completion (`X / Y picked (Z%)`).
- Added OpenGraph, Twitter Card, and description meta tags in `web/index.html` for rich link previews when sharing `https://partymapper.pyramoe.com`.
- Validation: `npm test` (56/56), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` passed; committed and pushed to `origin/main`.

## 2 December 2026 — Auto-fill presets, right-click context menu, zoom-to-territory, and Stats summary copy

- Added **Auto-fill (`#autofill-dialog`, `#open-autofill`)** in `web/index.html`, `web/app.js`, and `web/style.css`: one-click Europe-wide presets for **Largest parliamentary party** (using verified `parliamentaryRepresentation` seat counts across 57 territories), **Randomize Europe**, **European Parliament group**, **European / International affiliation** (all affiliations with 2+ active parties), and **Political position**, with an **Only fill unselected territories** option and full single-step `Ctrl+Z` undo.
- Added `focusTerritory(id)` in `web/map.js` and wired **double-click on any map territory** to smoothly zoom and center on it (ideal for microstates and small regions).
- Added a **right-click context menu (`#map-context-menu`)** on map territories with quick actions: Select in panel, Zoom to territory, Customize color & label, Toggle subdivisions, and Clear selection.
- Added a **Copy summary** button inside the **Map breakdown (`Stats`)** modal to copy a formatted text breakdown of the map to the clipboard.
- Validation: `npm test` (56/56), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` passed; committed and pushed to `origin/main`.

## 2 December 2026 — Updated Socialistisk Politik (SE) logo and party color

- Extracted the exact star color (`#F60808`) from the user-supplied Socialistisk Politik emblem, updated `se-sp` party color in `data/parties.json`, and saved the white-on-transparent anti-aliased PNG (`377×388`) to `data/logos/c7329b3718b143c32f20b9f5dd74a53eb5431d86be069fed311a4cb16ae260a3.png` in `data/logo-index.json`.
- Validation: `npm run build:pages`, `npm test` (56/56), and `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline) passed; committed and pushed to `origin/main`.

## 2 December 2026 — European Party Logo Quiz, Spectrum colour mode, Political Tilt Meter, and Random pick

- Added **European Party Logo Quiz (`Logo quiz`, `#quiz-dialog`)** in `web/index.html`, `web/app.js`, and `web/style.css`: interactive 4-choice logo guessing game over real party logos with 3 pools (**Parliamentary parties**, **All Europe (Hard)**, **Left & Socialist**), optional country/era hint, persistent best streak (`localStorage`), keyboard shortcuts (`1`–`4`, `Enter`/`Space`), and a one-click **Pick on map** jump.
- Added **`Spectrum` colour mode** (`Party | EP group | Spectrum`) across `web/state.js`, `web/map.js`, `web/index.html`, and `web/app.js`, coloring territories and grouping map legends by political position (`Far-left` → `Far-right` + `Syncretic`), and also fixed `The Left` EP group color lookup in `web/map.js`.
- Added a **European Political Tilt Meter** inside the **Map breakdown (`Stats`)** modal showing a visual Far-left → Far-right needle and alignment summary (*Revolutionary Red Europe*, *Social Democratic Heartland*, *Centrist Coalition*, *Polarized Continent*, etc.).
- Added a **🎲 Random party** button in the territory inspector header (and `R` keyboard shortcut) to pick a random eligible party for the active territory.
- Validation: `npm test` (56/56), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` passed; committed and pushed to `origin/main`.

## 2 December 2026 — Removed redundant regional branch (`es-eupv`) and fixed 20 unscoped regional parties

- Moved **Esquerra Unida del País Valencià** (`es-eupv`, Valencian federation of *Izquierda Unida*) from `data/parties.json` to `data/excluded.json` and registered `es-eupv` in `es-iu`'s `aliasIds` so saved maps continue resolving cleanly.
- Audited all 6 subdivided countries (`ES`, `IT`, `FR`, `DE`, `GB`, `BE`) and fixed **20 regional parties** that previously had empty `regions: []` (making them selectable nationwide):
  - **Spain (`ES`)**: `epm-es-pa` (`ES-AN`), `es-asturian-andecha` (`ES-AS`), `es-communists-of-catalonia` (`ES-CT`), `es-erpv` (`ES-VC`), `es-idpv` (`ES-VC`), `es-mm` (`ES-MD`), `es-na` (`ES-AN`), `es-pcrg` (`ES-GA`), `es-pirates-of-catalonia` (`ES-CT`), `es-upg` (`ES-GA`).
  - **France (`FR`)**: `epm-fr-ehbai` (*Euskal Herria Bai*, `FR-NAQ`, also fixed `nativeName`), `epm-fr-pb` (`FR-BRE`/`FR-PDL`), `fr-poc` (`FR-OCC`/`FR-NAQ`/`FR-PAC`/`FR-ARA`), `fr-the-left-corsica` (`FR-COR`), `fr-udb` (`FR-BRE`/`FR-PDL`).
  - **Germany (`DE`)**: `epm-de-tg` (*Thüringen gerecht*, `DE-TH`).
  - **United Kingdom (`GB`)**: `gb-grn` (*Green Party of England and Wales*, `GB-ENG`/`GB-WLS`), `gb-ecosocialist-scot` (`GB-SCT`), `gb-socialists-for-the-independence-of-scotland` (`GB-SCT`), `gb-srp` (`GB-SCT`).
- Validation: `npm test` (56/56), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` passed; committed and pushed to `origin/main`.

## 2 December 2026 — Updated PVDA-PTB (Belgium) logo to bilingual PTB-PVDA SVG

- Replaced the PTB-only EuropePartyMap logo on `be-pvda-ptb` and `be-ptb-pvda` in `data/logo-index.json` with the Public Domain bilingual Wikimedia Commons SVG (`File:PTB-PVDA_logo_(2018–2021).svg`, sanitized, `data/logos/82b61dce43fdf8a8fc18a698a4e82ba43e945b868a59cfcf2d34e131b136219b.svg`).
- Validation: `npm run build:pages`, `npm test` (56/56), and `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline) passed; committed and pushed to `origin/main`.

## 2 December 2026 — Completed full regional scope audit across BE, DE, ES, FR, GB, IT

- Scoped 9 additional regional/non-nationwide parties in `data/parties.json`:
  - **Belgium (`BE`)**: `be-agora` (*Agora*, `BE-BRU`).
  - **Germany (`DE`)**: `de-cdu` (*CDU*, all 15 non-Bavarian states, leaving `DE-BY` for CSU).
  - **Spain (`ES`)**: `es-bultza-herri-ekimena` (`ES-PV`, `ES-NC`), `es-communist-call` (*Crida Comunista*, `ES-CT`), `es-green-left` (*Esquerra Verda*, `ES-CT`), `es-mes` (*Més–Compromís*, `ES-VC`).
  - **France (`FR`)**: `epm-fr-unser` (*Unser Land*, `FR-GES`), `epm-fr-ldm` (*Ligue du Midi*, `FR-OCC`), `epm-fr-t44` (*Territoires44*, `FR-PDL`).
- Cleared 2 leftover foreign-country website URLs on `epm-fr-pl` and `epm-fr-plib`.
- Confirmed `gb-socialists-for-the-independence-of-scotland`, `gb-ecosocialist-scot`, and `gb-srp` are all scoped to `["GB-SCT"]`.
- Validation: `npm test` (56/56), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` passed; committed and pushed to `origin/main`.

## 2 December 2026 — Unified all 15 Volt Europa chapters (affiliations, EP group, and shared SVG logo)

- Standardized all 15 Volt chapters (`at-volt`, `cy-volt`, `de-volt`, `dk-volt-denmark`, `epm-be-volt`, `epm-bg-volt`, `epm-cz-volt`, `epm-fr-volt`, `epm-mt-volt`, `es-volt`, `lu-volt`, `nl-volt`, `pt-vp`, `ro-volt`, `se-volt`) in `data/parties.json` and `data/curated-left.json`: set `epGroup: "Greens/EFA"`, `europeanAffiliations: ["Volt / Volt Europa"]` (removing duplicate `Greens/EFA` entries from `europeanAffiliations`), and `color: "#502379"`.
- Unified all 15 Volt chapters in `data/logo-index.json` onto the same official Volt Europa SVG (`/data/logos/c8976b21fe4acf40e6d15475d8fa81bac513d75529cb19424aeb58ed5d5e1687.svg`).
- Validation: `npm run build:pages` (3,074 referenced logos), `npm test` (56/56), and `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline) passed; committed and pushed to `origin/main`.

## 2 December 2026 — Removed false Volt Europa affiliations from 9 non-Volt parties

- Removed erroneous `"Volt / Volt Europa"` entries from `europeanAffiliations` on 9 non-Volt electoral coalition partners (`bg-pp-db`, `epm-cz-sen21`, `epm-fr-mdp`, `epm-fr-mrc`, `epm-fr-prg`, `fr-r-ps`, `gr-kosmos`, `it-demos`, `it-pd`) in `data/parties.json`, leaving exclusively the 15 genuine Volt Europa chapters affiliated with Volt Europa.
- Validation: `npm run build:pages`, `npm test` (56/56), and `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline) passed; committed and pushed to `origin/main`.

## 2 December 2026 — Expanded Auto-fill presets (Runner-up, Oldest/Newest, Ideology, Color family, Random tie-break)

- Expanded `#autofill-dialog` in `web/index.html`, `web/app.js`, and `web/style.css` with:
  - New quick presets: **Runner-up (#2 parliamentary party)**, **Oldest active party**, **Newest active party**, and **Random parliamentary party**.
  - **Fill by ideology** (dynamically populated with all ideologies shared by 4+ active parties).
  - **Fill by party color family** (`Red/Crimson`, `Blue/Navy`, `Green/Teal`, `Yellow/Gold`, `Orange`, `Purple/Pink`, `Black/Charcoal` via HSL classification).
  - Added **Syncretic** to political position auto-fill and a **Pick randomly among matches** toggle (unchecked = strongest matching party by seats).
- Validation: `npm test` (56/56), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` passed; committed and pushed to `origin/main`.

## 2 December 2026 — Comprehensive parliamentary seat refresh across all European territories

- Added `scripts/refresh-parliament-seats.mjs` to resolve 39 missing English Wikipedia sitelinks from Wikidata and merge-safely refresh `parliamentaryRepresentation` across 1,514 English Wikipedia party infoboxes (**+155** newly populated parties, **238** updated seat counts, without erasing existing verified chambers).
- Backfilled **+107** additional active parties' national lower-house `parliamentaryRepresentation` from their verified latest parliamentary election `results`, reaching **100% coverage across all 57 inhabited European countries & separate territories** (**704** national-parliamentary party records).
- Upgraded `partySeats()` in `web/app.js` to prioritize national lower-house / unicameral parliaments (`Riksdag`, `Bundestag`, `House of Commons`, `Nationalrat`, `Seimas`, `Riigikogu`, `Congress of Deputies`, `Sejm`, `National Assembly`, etc.) over municipal/local/regional council counts so Auto-fill (**Largest party (#1)**, **Runner-up (#2)**, **Random parliamentary**) and tie-breakers rank accurately.
- Validation: `npm test` (56/56), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` passed; committed and pushed to `origin/main`.

## 2 December 2026 — Polished & normalized metadata for all 922 parliamentary parties

- Added `scripts/polish-parliament-metadata.mjs` and audited all 922 active parties with parliamentary seats across `data/parties.json`, `data/curated-left.json`, and `data/territory-parties.json`:
  - Cleaned **16** dirty chamber names (removed trailing `}}` wikitext, mapped `"Seats In Parliament"` → `"Parliament of Georgia"`, deduplicated chambers — **0** dirty chambers remaining).
  - Normalized **88** non-canonical political position strings into the 8 canonical spectrum values (`far-left`, `left`, `centre-left`, `centre`, `centre-right`, `right`, `far-right`, `syncretic` — **0** non-canonical positions remaining).
  - Promoted **128** EU parliamentary parties' EP groups from `europeanAffiliations` into `epGroup` and stripped EP-group-only duplicates from `europeanAffiliations`.
  - Filled **+29** missing founding dates, **+7** ideology lists, and **+3** official websites from English Wikipedia infoboxes.
- Post-polish parliamentary coverage (922 parties): **100%** verified colors (`922/922`), **99.0%** ideologies (`913/922`), **98.5%** founding dates (`908/922`), **96.1%** canonical political positions (`886/922`, 0 non-canonical), **95.4%** official websites (`880/922`), and **0** dirty chamber names.
- Validation: `npm test` (56/56), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` passed; committed and pushed to `origin/main`.

## 2 December 2026 — Complete 10th European Parliament (2024–2029) data across all 27 EU member states

- Added `scripts/sync-ep-seats.mjs` to parse the complete 10th European Parliament country-by-group delegation table (`2024_European_Parliament_election`, 720 MEPs across all 27 EU member states), resolve Wikidata QIDs, and sync exact `European Parliament` MEP seat counts and canonical `epGroup` assignments (`EPP`, `S&D`, `PfE`, `ECR`, `Renew`, `Greens/EFA`, `The Left`, `ESN`, `NI`) across **200** active EU party records (**27 / 27** EU states covered, mapping all 716 party-affiliated MEPs including coalition delegations in CZ, HU, RO, and ES).
- Added a **Largest EP party (EU-27)** quick preset (`#autofill-ep-largest`) in the Auto-fill dialog (`web/index.html`, `web/app.js`).
- Validation: `npm test` (56/56), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` passed; committed and pushed to `origin/main`.

## 2 December 2026 — Updated PVDA-PTB logo to official current SVG from international.pvda-ptb.be

- Replaced the older 2018–2021 PTB-PVDA logo on `be-pvda-ptb` and `be-ptb-pvda` in `data/logo-index.json` with the current official bilingual SVG from `https://international.pvda-ptb.be/themes/custom/bp_ptb/PVDAPTB-logo.svg` (sanitized, `data/logos/5ac7657218c6cd027220f4bce228af445a6971edd75de2209068fa2284e6f34b.svg`).
- Validation: `npm run build:pages`, `npm test` (56/56), and `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline) passed; committed and pushed to `origin/main`.

## 2 December 2026 — Fixed Auto-fill Largest Party ranking (Germany CDU/CSU, Hungary TISZA, Czechia ANO)

- Tightened `NON_NATIONAL_CHAMBER` in `web/app.js` to exclude `County Assemblies`, `City Assemblies` (Prague/Sofia), `Corsican/Canarian/Cabildo`, and `Benelux` so `hu-tisza` (`National Assembly: 141`) properly outranks `Fidesz`'s `County Assemblies: 227`.
- Updated `runAutofill()` in `web/app.js` so majority-region parties (covering ≥50% of a country's regions, such as `de-cdu` across 15/16 German states) are eligible in National mode and automatically populate their covered regions alongside the best party for remaining regions (e.g. `CDU` in 15 states + `CSU` in Bavaria `DE-BY`).
- Added `Chamber of Deputies: 80` to `cz-ano` (*ANO 2011*) in `data/parties.json`.
- Validation: `npm test` (56/56), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` passed; committed and pushed to `origin/main`.

## 2 December 2026 — Removed Kommunistiska Arbetargruppen and updated Kommunistiska Föreningen logo

- Moved `se-communist-workers-group` (*Kommunistiska Arbetargruppen*) from `data/parties.json` to `data/excluded.json`.
- Updated `se-communist-association` (*Kommunistiska Föreningen*) color to `#CC0000` in `data/parties.json` and installed the user-supplied yellow (`#FFE000`) hammer-and-sickle emblem on a transparent background (`444×415`, `data/logos/5170167baedd652e1fd4ca45d4cc4d575afe700c1532ad30dec3e32285cc5e82.png`) in `data/logo-index.json`.
- Validation: `npm run build:pages`, `npm test` (56/56), and `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline) passed; committed and pushed to `origin/main`.

## 2 December 2026 — Region-aware Largest Party (#1) and Runner-up (#2) Auto-fill across Germany, Belgium, UK, Spain, France, and Italy

- Added `REGIONAL_LEADERS` and `pickRankedForTerritory()` in `web/app.js` so **Auto-fill → Largest party (#1)** and **Runner-up (#2)** reflect true regional winners rather than nationwide seat totals in subdivided countries (both in Regional mode and for National-mode remainder regions like Bavaria `DE-BY`):
  - **Germany (`DE`, all 16 states)**: `DE-BY` → **CSU** (#1) / AfD (#2); `DE-BW` → **Grüne** / CDU; `DE-TH` → **AfD** / CDU; `DE-BE`/`DE-HE`/`DE-NW`/`DE-SN`/`DE-ST`/`DE-SH` → **CDU**; `DE-BB`/`DE-HB`/`DE-HH`/`DE-MV`/`DE-NI`/`DE-RP`/`DE-SL` → **SPD**.
  - **Belgium (`BE`, all 4 regions)**: `BE-VLG` → **N-VA** / VB; `BE-WAL` & `BE-BRU` → **MR** / PS; `BE-DE` → **ProDG** / CSP.
  - **United Kingdom (`GB`, all 4 nations)**: `GB-ENG` → **Labour** / Con; `GB-SCT` → **SNP** / Scottish Labour; `GB-WLS` → **Welsh Labour** / Plaid Cymru; `GB-NIR` → **Sinn Féin** / DUP.
  - **Spain (`ES`, all 19 communities/cities)**: `ES-CT` → **PSC** / Junts; `ES-PV` → **PNV** / EH Bildu; `ES-NC` → **UPN** / PSOE; `ES-GA` → **PP** / BNG; `ES-CN`/`ES-AS`/`ES-CM` → **PSOE**; remaining communities → **PP**.
  - **Autonomous regions (`FR`, `IT`)**: `FR-COR` → **Femu a Corsica**; `IT-23` → **Union Valdôtaine**; `IT-32` → **SVP**.
- Validation: `npm test` (56/56), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` passed; committed and pushed to `origin/main`.

## 2 December 2026 — Parliamentary/EP cohort enrichment, Belgian PS fix, and region-aware EP Auto-fill

- Added `scripts/enrich-all-parliamentary.mjs` covering all 1,128 active parties currently or previously represented (national parliament seats, election results, or EP group): filled founding dates, abbreviations, and ideologies from Wikidata/Wikipedia and upgraded 4 fallback logos to Wikimedia Commons `P154` logos (`hr-autochthonous-croatian-party-of-rights`, `nl-nlplan`, `ua-bila-tserkva-razom`, `ua-yedynyi-tsentr`). Cohort coverage: colour 100%, English name 98.4%, ideologies 97.8%, abbreviation 97.6%, founding date 97.3%, real logo 97.3%, QID 96.9%, position 94.3%, website 93.8%.
- Fixed **Parti Socialiste (Belgium)** only being selectable in the German-speaking Community: the German-speaking branch record `epm-be-sp` shared PS's native name and overwrote its regions during catalog merge. Merged it into `be-ps` (`regions: BE-WAL, BE-BRU, BE-DE`, QID `Q645787`, EP group `S&D`, 2 MEPs, `aliasIds: ["epm-be-sp"]`).
- Hardened `mergeCatalog()` in `web/state.js`: same-country namesake records now union their regions (nationwide wins) instead of the last record replacing them. Added a regression test in `tests/state.test.mjs`.
- Made **Auto-fill → Largest EP party (EU-27)** region-aware (`REGIONAL_EP_LEADERS` in `web/app.js`, 2024 EP regional winners): Bavaria → CSU; Saxony, Thuringia, Brandenburg, Saxony-Anhalt, Mecklenburg-Vorpommern → AfD; other German states → CDU; Flanders → N-VA; Wallonia and Brussels → MR; German-speaking Community → CSP; Catalonia → PSC; Basque Country → PNV; Trentino-Alto Adige/Südtirol → SVP. Other regions fall back to the largest national EP delegation.
- Validation: `npm test` (57/57), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` passed; committed and pushed to `origin/main`.

## 2 December 2026 — Election history enrichment, Progressief Nederland dual EP group, and Government/Opposition roles & Auto-fill

- Added `scripts/enrich-election-history.mjs` to parse current and previous-term national parliamentary and European Parliament election tables across Europe (`118/129` tables parsed, `+1,076` election results added, `231` updated across `708` parties, plus `5` Wikidata political positions).
- Updated **Progressief Nederland** (`nl-pro`) to support dual EP group membership (`epGroup: "S&D"`, `epGroups: ["S&D", "Greens/EFA"]`, `europeanAffiliations: ["PES / Party of European Socialists", "EGP / European Green Party"]`), and added `partyEpGroups()` support across `web/app.js`, `web/parties.js`, and `web/state.js` so dual-group parties match in EP Auto-fill, affiliation filters, map stats, hover pills, and party cards/details.
- Added `scripts/populate-government-roles.mjs` to populate `governmentRole` (`"main-government"`, `"government"`, `"main-opposition"`, `"opposition"`) across parliamentary parties in all European countries and autonomous territories (`64` main-government, `79` government, `55` main-opposition, `468` opposition).
- Added government/opposition tags (`Main gov`, `Government`, `Main opp`, `Opposition`) and `Parliamentary role` details in `web/parties.js` and `web/parties.css`, preserved `governmentRole` and `epGroups` in portable map serialization (`web/app.js`), and added **Main government party** (`#autofill-main-gov`) and **Main opposition party** (`#autofill-main-opp`) presets in `#autofill-dialog` (`web/index.html`, `web/app.js`).
- Validation: `npm test` (57/57), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` passed; committed and pushed to `origin/main`.

## 2 December 2026 — Strict single main-gov / main-opp audit, Bavaria CSU fallback, and Dec 2026 European government updates

- Enforced strictly **1** canonical `main-government` party and at most **1** canonical `main-opposition` party across all 59 European countries and separate-ballot territories (`0` violations in merged runtime catalog) in `scripts/populate-government-roles.mjs`:
  - **Spain (`ES`)**: updated to reflect the Nov 29, 2026 snap election (`es-pp` 133 seats `main-government`, `es-vox` 52 seats `government`, `es-psoe` 116 seats `main-opposition`).
  - **Faroe Islands (`FO`)**: updated to the April 2026 ABC coalition (`dk-fo-f` / Fólkaflokkurin `main-government`, `dk-sb` & `dk-jf` `government`, `dk-fo-t` / Tjóðveldi `main-opposition`).
  - **Czechia (`CZ`)**: updated `cz-ods` (27 seats), `cz-kdu-csl` (16), `cz-top-09` (9) Chamber of Deputies seats and set `cz-ods` as `main-opposition` (largest opposition party).
  - **France (`FR`) & Portugal (`PT`)**: removed duplicate `main-government` tags on coalition wrappers (`fr-epr`, `pt-ad`), leaving strictly `epm-fr-ren` (Renaissance) and `pt-ppd-psd` (PSD).
  - **Bosnia & Herzegovina (`BA`)**: set `ba-hdz-bih` (Chairwoman Borjana Krišto) as `main-government` with `ba-sdp-bih` and `ba-snsd` as `government`.
  - **Greenland (`GL`) & Northern Cyprus (`NC`)**: fixed ID matching so `dk-naleraq` and `cy-nc-ctp` are properly tagged `main-opposition`.
  - **Belgium (`BE`)**: added `BE-DE` to `be-mr` and `be-le` (Liège federal constituency) so `BE-WAL` and `BE-DE` automatically fall back to **MR** (largest voteable government party) and **PS** (largest voteable opposition party) when `be-n-va` / `be-vb` are not voteable there.
- Fixed Bavaria (`DE-BY`) showing **SPD** on **Auto-fill → Main government party**: added `REGIONAL_GOV_FALLBACK = { 'DE-BY': 'de-csu' }` in `web/app.js` so Bavaria picks **CSU** (the Bavarian Union sister party) rather than nationwide-seat **SPD** when `de-cdu` is not voteable in Bavaria.
- Validation: `npm test` (57/57), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` passed; committed and pushed to `origin/main`.

## 2 December 2026 — Fixed French parliamentary party data (Renaissance, Ensemble, RN, LFI, PS, LR, MoDem, Horizons, etc.)

- Renamed `epm-fr-ren` `nativeName` from the pre-2022 `"La République en marche !"` to `"Renaissance"` (preserving `"La République en marche !"` and `"En marche !"` in `formerNames` and `aliases`).
- Merged duplicate `fr-ens` (`Ensemble`, which lacked a QID, had a generated monogram logo, and was erroneously tagged `opposition`) into `fr-epr` (`Ensemble pour la République`, `aliasIds: ["fr-ens"]`, `government`).
- Updated 17th Legislature French National Assembly & 10th European Parliament seats and `governmentRole` across all major French parliamentary parties (`fr-rn`: 123 NA / 30 EP `main-opposition`; `epm-fr-ren`: 92 NA / 6 EP `main-government`; `fr-epr`: 92 NA / 13 EP `government`; `fr-lfi`: 71 NA / 9 EP — fixed from double-counted 18 EP — `opposition`; `fr-ps`: 69 NA / 10 EP `opposition`; `fr-lr`: 49 NA / 6 EP `opposition`; `fr-le`: 38 NA / 5 EP `opposition`; `epm-fr-modem`: 36 NA / 3 EP `government`; `epm-fr-hor`: 34 NA / 2 EP `government`; `epm-fr-udr`: 17 NA `opposition`; `fr-pcf`: 9 NA `opposition`; `epm-fr-pp`: 1 NA / 3 EP `opposition`).
- Validation: `npm test` (57/57), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` passed; committed and pushed to `origin/main`.

## 2 December 2026 — Updated Serbia to Oct 2026 election (Student List main-government, SNS main-opposition)

- Set `epm-rs-studlist` (*Student List – Students Are Winning*, **140** National Assembly seats, 53.69% in the Oct 25, 2026 snap parliamentary election) as `main-government` and `rs-sns` (*Serbian Progressive Party*, 91 seats / 103 in United Serbia coalition) as `main-opposition` in `scripts/populate-government-roles.mjs` and `data/parties.json`.
- Recorded the 2026-10-25 election result on `epm-rs-studlist` and cleared stale 2023 National Assembly seats from `rs-spn` (*Srbija protiv nasilja*).
- Validation: `npm test` (57/57), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` passed; committed and pushed to `origin/main`.

## 2 December 2026 — Comprehensive 59-territory audit of latest elections, parliament seats, and government/opposition roles

- Tightened `NON_NATIONAL_CHAMBER` (`web/app.js`) and `NON_NAT` (`scripts/populate-government-roles.mjs`) to exclude `Council Seats`, `Water board`, `States-Provincial`, `Island councils`, `Parliament of the French Community`, `Parliament of the German-speaking Community`, and `Federation Council` — fixing false non-national seat leaks in Albania (`al-ps` 81 not 757, `al-pd` 41 not 414), the Netherlands (`nl-bbb` 3 not 118; `nl-d66` 26 is #1), Spain (`es-cc`), and Belgium (`be-mr` / `be-le`).
- Updated 2025–2026 parliamentary seats and government/opposition roles across Europe in `data/parties.json`, `data/curated-left.json`, and `scripts/populate-government-roles.mjs`:
  - **Turkey (`TR`)**: set `tr-yeni-parti` (*Yeni Parti*, 90 seats, formed July 2026 under Özgür Özel) as `main-opposition` (replacing remnant `tr-chp`, 43 seats).
  - **Kazakhstan (`KZ`)**: set `kz-adilet` (*Ädilet*, 110 / 145 Kurultai seats after absorbing Amanat and winning the Aug 23, 2026 election) as `main-government`.
  - **Armenia (`AM`)**: updated June 7, 2026 election seats (`am-kp` 61 `main-government`, `am-uzh` *Strong Armenia* 28 `main-opposition`, `am-armenia-alliance` 11 `opposition`) and merged duplicate `epm-am-strong` into `am-uzh`.
  - **Belgium (`BE`)**: added missing 2024 Chamber of Representatives seats (`be-n-va` 24, `be-vb` 20, `be-mr` 20, `be-le` 14, `be-cd-v` 11).
  - **Hungary (`HU`)**: added April 12, 2026 National Assembly seats for `hu-fidesz-kdnp` (52 seats, `main-opposition` alongside `hu-tisza` 141 `main-government`).
  - **Cyprus (`CY`)**: updated May 24, 2026 legislative election government list (removed `cy-edek`, which won 0 seats).
  - **Russia (`RU`)**: matched `ru-kprf` alongside `ru-cprf` across `curated-left.json` so **CPRF** (37 seats) resolves as `main-opposition`.
  - **Åland (`AX`)**: set `ax-obunden` (5 seats) as `main-opposition`.
  - **North Macedonia (`MK`) & Slovenia (`SI`)**: tagged governing coalition wrappers (`mk-your-macedonia`, `si-coalition-of-nsi-sls-and-fokus`) as `government`; cleared stale/foreign National Assembly entries in `AZ`, `HR`, and `MC`.
- Validation: `npm test` (57/57), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` passed; committed and pushed to `origin/main`.

## 2 December 2026 — Final Wikidata/Wikipedia gap enrichment for 801-party current & previous-term parliamentary/EP cohort

- Added and ran `scripts/enrich-cohort-gaps.mjs` targeting all remaining metadata gaps across the 801 active parties currently or previously (since 2018) represented in national parliaments or the European Parliament (`+12` QIDs, `+12` political positions, `+8` ideology lists, `+7` official websites, `+6` founding dates, `+3` English names, `+2` Wikipedia links).
- Final 801-party parliamentary/EP cohort coverage: color **100.0%**, English name **99.6%**, Wikidata QID **99.5%**, ideologies **99.3%**, founding date **98.8%**, real (non-monogram) logo **98.6%**, abbreviation **98.5%**, political position **98.5%**, Wikipedia **98.5%**, official website **95.6%**, election results **71.0%**.
- Validation: `npm test` (57/57), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` passed; committed and pushed to `origin/main`.

## 2 December 2026 — Made regional selections box collapsible & scrollable in sidebar

- Changed `.pm-regional-picks` in `web/parties.js` and `web/parties.css` to a collapsible `<details>` (auto-collapsed with a compact one-line summary like `15 regional selections · CDU (15)` when more than 3 regions are selected, open by default for ≤3) and capped `.pm-regional-picks-list` to `max-height: 7.5rem; overflow-y: auto` so selecting CDU across 15 German states never crowds out the party list in the sidebar.
- Validation: `npm test` (57/57), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` passed; committed and pushed to `origin/main`.

## 3 December 2026 — Verified and completed all 158 requested European left, socialist, communist, and green parties

- Added `scripts/sync-requested-left-parties.mjs` and verified all 158 requested parties across 46 European countries:
  - Added 12 missing parties to `data/curated-left.json`: `az-haqiqat` (*HAQİQAT*), `az-akp` (*Azərbaycan Kommunist Partiyası*), `by-fair-world` (*Беларуская партыя левых «Справядлівы свет»*, `legalStatus: "banned"`), `by-greens` (*Беларуская партыя «Зялёныя»*, `legalStatus: "banned"`), `ba-rkp-bih` (*Radničko-komunistička partija Bosne i Hercegovine*), `bg-skb` (*Съюз на комунистите в България*), `ge-msd` (*მოძრაობა სოციალური დემოკრატიისთვის* / *Movement for Social Democracy*), `it-possibile` (*Possibile*), `lt-slf` (*Socialistinis liaudies frontas*), `me-rks` (*Revolucionarni komunistički savez*), `ro-mdl` (*Mâna de Lucru*), and `ru-rrp` (*Революционная рабочая партия*).
  - Enriched 27 existing records (`founded`, `color`, `position`, `qid`, `website`, `aliases`, and logos — including adding `"Komunistická avantgarda"` alias to `cz-vanguard`, setting RCI section colors `#CC0000` and founding year `2024`, and syncing RKS logos for `me-rks` and `hr-rks`).
- Validation: `npm test` (57/57), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` passed; committed and pushed to `origin/main`.

## 3 December 2026 — Added remaining notable active European parties

- Audited a 100+ notable 2024–2026 European party watchlist across the 1,839-party active catalog and added the 3 missing notable parties to `data/parties.json`:
  - `al-shqiperia-behet` (*Lëvizja Shqipëria Bëhet* / *Albania Becomes Movement*, `Q133281891`, founded 2023, 1 Parliament seat, `opposition`).
  - `at-bierpartei` (*Die Bierpartei* / *The Beer Party*, `Q68381794`, founded 2015, 2.02% in the 2024 Austrian legislative election).
  - `gr-kinima-dimokratias` (*Κίνημα Δημοκρατίας* / *Movement for Democracy*, `Q131311160`, founded 2024, 6 Hellenic Parliament seats, `opposition`).
- Filled missing founding year (`2025`) on `candidate-179f5ff93cc2641261855d20` (*Your Party*, UK).
- Validation: `npm test` (57/57), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` passed; committed and pushed to `origin/main`.

## 3 December 2026 — Consistent largest-party tie-breaking across all non-random Auto-fill criteria

- Added `comparePartySize()` (`partySeats` → `partyEpSeats` → latest `voteShare` → `partyAnySeats` → EP group membership) in `web/app.js` and applied it consistently across every non-random Auto-fill preset: **Oldest party** (tie-breaks same founding year by largest party), **Newest party** (tie-breaks same founding year by largest party), **EP group**, **Affiliation**, **Ideology**, **Political position**, **Color family**, **Main government / Main opposition**, **Largest party (#1)**, **Runner-up (#2)**, and **Largest EP party (EU-27)**.
- Validation: `npm test` (57/57), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` passed; committed and pushed to `origin/main`.

## 3 December 2026 — Default party list sorting set to Election result

- Changed default party panel sort in `web/parties.js` from `"name"` to `"strength"` (`Election result`), moved `Election result` first in the sort selector, and added parliamentary seat tie-breaking (`seatStrength`) before alphabetical order.
- Validation: `npm test` (57/57), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` passed; committed and pushed to `origin/main`.

## 3 December 2026 — Fixed ÖVP logo contrast on black background

- Updated `at-ovp` (*Österreichische Volkspartei*) logo in `data/logo-index.json` to a white-wordmark + `#63C3D1` turquoise-bar SVG (`data/logos/028530a238b71ee0ff6a331d62d6333e876739ab4a34795ab38d052d6faf29cb.svg`) so "Die Volkspartei" is crisp and legible on its `#000000` black party background on both the map and sidebar.
- Validation: `npm test` (57/57), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` passed; committed and pushed to `origin/main`.

## 3 December 2026 — Offline vector country flags + codes in legend (customizable)

- Added `web/flags.js` with offline SVG mini-flag icons for all 60 European countries and separate-ballot territories (including `FO`, `GL`, `AX`, `NC`, `PMR`, `GI`, `JE`, `GG`, `IM`, `VA`), rendering cleanly across Windows, macOS, Linux, and SVG/PNG/JPEG/WebP/PDF exports.
- Added `legendCountryStyle` setting in `web/state.js`, `web/app.js`, and `web/map.js` defaulting to `'flag-code'` (`[flag] DE · CDU`), with customizable options in Settings (`Flag + code`, `Flag + full name`, `Code only`, `Full name only`, `Flag only`).
- Validation: `npm test` (57/57), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` passed; committed and pushed to `origin/main`.

## 3 December 2026 — Updated Sozialistische Alternative (SAV) logo and replaced international-redirect Wikipedia links with local-language links

- Updated `de-sav` (*Sozialistische Alternative*) logo in `data/logo-index.json` to the sanitized Wikimedia Commons SVG `File:SAV-logo-2020-cc-by-nc-nd.svg` (`data/logos/75e4be3194941cf3384ef211feab6b18485e30f8aba0ec4ac2eff6f23b458115.svg`).
- Audited all 1,656 `en.wikipedia.org` URLs across `data/parties.json`, `data/curated-left.json`, and `data/territory-parties.json` for international-umbrella redirects and wrong-country links:
  - Replaced ISA and League for the Fifth International redirects with local-language Wikipedia articles: `at-slp` (`de`), `de-sav` (`de`), `nl-socialist-alternative` (`nl`), `ru-socialist-alternative` (`ru`), `se-sav` (`sv`), `at-soal` (`de`), `pl-socialist-alternative` (`pl`), `de-gam` (`de`), and `se-workers-power` (`sv`).
  - Fixed `epm-gb-solidarity` to `en:Solidarity_(Scotland)` and removed misleading international/wrong-country Wikipedia redirects on `gb-socialist-alternative`, `tr-socialist-alternative`, `epm-fr-pl`, `epm-fr-plib`, `hr-stranka-nezavisni`, `mk-dd`, and `sm-demos`.
- Validation: `npm test` (57/57), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` passed; committed and pushed to `origin/main`.

## 3 December 2026 — Added Rote Jugend Deutschland and Revolutionäre Linke (Germany)

- Added `de-rjd` (*Rote Jugend Deutschland*, `RJD`, founded 2021, `https://rotejugend.net/`, official SVG `logo_symbol.svg` saved locally) and `de-revolinks` (*Revolutionäre Linke*, `RL`, founded 2023, `https://www.revolinks.de/`, official `revoli-logo.png` saved locally) to `data/curated-left.json` and `data/logo-index.json`.
- Updated `de-sav` (*Sozialistische Alternative*) color in `data/parties.json` from `#9FD7F2` to its official brand red `#E30613`.
- Upgraded `se-sav` (*Socialistiskt Alternativ*, Sweden) logo in `data/logo-index.json` to the high-resolution `2000×754` Wikimedia Commons PNG recolored pure white on transparent (`data/logos/d92c8d1664e49f644cdb2faacbc5452f719cd52bfbe54db8b53f0a1712be6e69.png`) and set `se-sav` party background color to `#ED1C32` (extracted directly from the logo).
- Simplified `pickRankedForTerritory()` and `pickEpForTerritory()` in `web/app.js` so the largest party in the whole country applies to every region where it is voteable (e.g. **CDU** across all 15 non-Bavarian German states, **N-VA** in Flanders & Brussels), falling back to a regional leader only where the country's largest party is not voteable (**CSU** in Bavaria `DE-BY`, **MR** in Wallonia & `BE-DE`).
- Replaced `pt-ad` (*Aliança Democrática*, Portugal) logo in `data/logo-index.json` with the current 2025 official SVG (`File:Logo of the Democratic Alliance (Portugal, 2025).svg`, `data/logos/54a11626e47e9a88f32a51f7021819348129d0cf215de4858a193d40b1a5cd24.svg`).
- Validation: `npm test` (57/57), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` passed; committed and pushed to `origin/main`.

## 3 December 2026 — Site-wide integrity audit, Kukiz'15 dark-bg logo fix, clickable legend, and Stats Gov/Opp breakdown

- Audited all 1,844 active parties (`0` missing logo files, `0` broken SVGs, `0` bad colors, `0` duplicate names, `0` bad URLs) and exercised all interactive UI flows in headless Chromium (`0` console errors, `0` page errors, `0` failed requests, `0` broken images).
- Fixed `pl-k-15` (*Kukiz'15*, Poland) SVG logo (`data/logos/bf170977c8068fca751308d40740fbb9766c6bdb36a1a6eeb66097960ec5f645.svg`) to white `"KUKIZ"` + red `"'15"` so it is clearly visible on its `#000000` black party background.
- Made map legend items clickable (`data-territory`, hover underline) in `web/map.js` so clicking any country/flag in the legend jumps straight to that territory in the sidebar.
- Added a **Government vs. opposition** stacked bar to the Map Stats modal and `H` keyboard shortcut for Hint in the European Party Logo Quiz (`web/app.js`).
- Visual screenshot audit (desktop light/dark, Stats modal, 390×844 mobile) caught and fixed 3 CSS bugs in `web/style.css`: defined missing `--ink` custom property (restoring high-contrast `.toast` pills, `.stats-kpi`, `.quiz-option`, and `.context-menu` styling in light & dark themes) and positioned `.toast` cleanly above the footer; added `display: block` to `.progress-fill` so the completion bar actually fills; wrapped `.topbar`, `.top-actions`, `.canvas-header`, and `.history` cleanly on mobile (`<=620px`) to eliminate horizontal button clipping.
- Fixed territory list status for region-split countries (like Germany & Belgium) in `web/app.js`: shows a split 2-color swatch + `CDU +1` / `N-VA +1` summary badge instead of an empty neutral dot, and hides fully-picked countries when `Unpicked` is active; also added `Government vs. Opposition` breakdown to `buildStatsSummaryText()` (`Copy summary`).
- Added and ran `scripts/clean-ideologies.mjs` across `data/parties.json`, `data/curated-left.json`, and `data/territory-parties.json`: removed 34 wikitext/junk/position entries (`{{Nowrap`, `{{nowrap`, `Factions`, `Faction`, `Historical`, `Formerly`, broken fragments), normalized 42 case/hyphen/spelling/parenthetical variants (`Conservatism}}`, `Left-conservatism`, `Decentralisation`, `Anti-Establishment`, `Left-wing radicialism`, etc.), and eliminated all case/hyphen ideology duplicates (`0` remaining).
- Audited all election `results` across the catalog and fixed 7 anomalous/parsed-summary voteShare entries (`lt-dp` 2024: `2.25%` / 0 seats instead of `100%`; `gi-gslp` 2023: `35.44%` / 7 seats instead of `70.82%`; `gi-liberal` 2023: `14.60%` / 2 seats instead of `29.18%`; added `gi-gsd` 2023: `48.15%` / 8 seats; `fr-rn` 2024: `29.26%` / 125 seats instead of `88.08%`; `sm-rete` 2019: `18.23%` / 11 seats instead of `73.7%`; `ad-da` 2023: `32.66%` / 14 seats instead of `52.2%`).
- Updated `latestResult()` (`web/parties.js`) and `partyVoteShare()` (`web/app.js`) to prefer the latest national general election over European Parliament elections (so Finland, Estonia, Greece, Italy, Luxembourg, Poland, and Slovakia display & sort by their national general election rather than the 2024 EP election), and fixed/added latest general election results for `de-cdu` (2025: 164 seats), Kazakhstan (`2026-08-23` Kurultai), France (`2024-06-30` Renaissance/LFI/PS/LÉ), and Portugal (`2025-05-18` PSD).
- Upgraded party inspector & map workflows (`web/parties.js`, `web/parties.css`, `web/app.js`):
  - `showPartyDetails()` now renders full deduplicated recent election history (up to 6 national & European Parliament results sorted newest-first) in a structured `.pm-result-list` instead of only a single `Latest result` row.
  - Added mutually-exclusive `Gov` and `Opp` quick-filter chips alongside `National` / `Regional` / `Favorites` whenever a territory has governing or opposition parties.
  - Added 1-click family-fill actions to the right-click territory context menu (`Fill Europe with <EP group> parties` and `Fill Europe with <Position> parties`), powered by `runAutofill(..., { emptyOnly: false })` + `comparePartySize()` with full `Ctrl+Z` undo.
- Validation: `npm test` (57/57), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` all passed; committed and pushed to `origin/main`.

## 3 December 2026 — Expanded map and catalog to the United States, Canada, and Puerto Rico

- **Geography & flags** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`):
  - Added Natural Earth 50m admin-1 subdivisions for the **United States (`US`)** (all 50 states + District of Columbia `US-DC`, with **Alaska (`US-AK`)** and **Hawaii (`US-HI`)** insets), **Canada (`CA`)** (all 10 provinces + 3 territories `CA-AB`..`CA-YT`), and **Puerto Rico (`PR`)** (separate-ballot territory inset).
  - Tagged territories by continent (`EU` / `NA`) with separate North American landmass context (`contextNA`) and added offline SVG mini-flags for `US`, `CA`, and `PR` in `web/flags.js`.
- **Map region switcher & dual-panel Transatlantic projection** (`web/state.js`, `web/map.js`, `web/index.html`, `web/app.js`):
  - Added `settings.region` (`transatlantic` / `europe` / `north-america`) and a sidebar **Map region** segmented switcher (`All` / `Europe` / `US & CA`).
  - Added North American Lambert Conic Conformal (`-96°W`) and equirectangular projections, multi-inset rendering (`Greenland`, `Alaska`, `Hawaii`, `Puerto Rico`), and a side-by-side dual-panel Transatlantic layout with per-continent clipping.
- **North American party catalog & logos** (`scripts/build-north-america.mjs`, `scripts/fetch-na-logos.mjs`, `data/north-america-parties.json`, `data/logo-index.json`):
  - Added **202** curated, source-attributed North American parties:
    - **US national (40)**: Congress (119th Congress: Republican Party `main-government`, Democratic Party `main-opposition`), top national third parties & party-like organizations (Libertarian, Green, Constitution, Working Families, DSA, Forward, PSL, American Solidarity, No Labels, Reform, Alliance, Socialist Alternative, CPUSA, SPUSA, SEP, SWP, WWP, FSP, RCP, ACP, US Pirate Party, Prohibition, Unity), plus US affiliates of all international groups present in PartyMapper (IDU, PA, GG, IMCWP, WAP, FI, RCI, ICOR, IST, ISA, CIPOML, PPI, PI, CWI, ISL, IWL-FI, FT-CI, ICT, ICFI, WSM, CRFI, UCI).
    - **Canada national (24)**: 45th Canadian Parliament (Liberal Party `main-government` 169 seats, Conservative Party `main-opposition` 144 seats, Bloc Québécois 22 seats, NDP 7 seats, Green Party 1 seat), registered federal parties (PPC, CHP, Communist, MLPC, Libertarian, Rhinoceros, Animal Protection, Canadian Future, Centrist, United, Marijuana, Pirate), plus Canadian affiliates of PartyMapper's international groups (LI, IDU, PA, GG, IMCWP, FI, RCI, IST, ISA, PPI, PI, ICFI, WSM).
    - **Puerto Rico (11)**: PNP (`main-government`), PIP (`main-opposition`, SI/PA), PPD, Proyecto Dignidad, MVC, PPT, MST, MINH, PCPR, DPPR, RPPR.
    - **Canadian provincial & territorial (84)** across all 13 provinces/territories (AB, BC, MB, NB, NL, NS, NT, NU, ON, PE, QC, SK, YT) with latest provincial election results and legislative seats, plus **43** distinct US state-specific parties (e.g. MN DFL, ND Dem-NPL, NY Conservative, VT Progressive, AK Independence, CA Peace & Freedom, CA American Independent, DC Statehood Green, HI Aloha ʻĀina, OR Independent, UT United Utah, WV Mountain Party, etc.) alongside all 40 US national parties available in every state.
  - Fetched and stored **155** verified official SVG/PNG logos from Wikidata/Wikipedia into `data/logos/` and `data/logo-index.json`, and wired `data/north-america-parties.json` into `web/app.js` and `scripts/build-pages.mjs`.
- **Continuous Transatlantic projection & true-position geography** (`scripts/build-geography.mjs`, `web/map.js`, `tests/geography.test.mjs`, `tests/browser.mjs`):
  - Replaced the split dual-panel `All` view with a single continuous **Kavrayskiy VII** (centered `-50°W`) / equirectangular projection spanning North America, Greenland, and Europe together (`[-168, 15, 62, 76]`).
  - Removed insets for Alaska, Hawaii, and Puerto Rico so all three render at their true geographic positions (and Greenland renders in its true geographic position in both `North America` and `All` views, keeping its inset only in `Europe`-only view; renamed the `US & CA` region button to `North America` and included Greenland in the `North America` sidebar territory list).
  - Expanded background context (`contextNA`, `contextAll`) down to `7°N` so all countries of North America, Central America, and the Caribbean (Mexico, Guatemala, Belize, Honduras, El Salvador, Nicaragua, Costa Rica, Panama, Cuba, Bahamas, Jamaica, Haiti, Dominican Republic, Lesser Antilles, plus northern South America and North Africa) render as neutral landmass context.
- Validation: `npm test` (58/58 including new North America & region-filter geography test), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` (`7` data files, `3,230` referenced logos) all passed; committed and pushed to `origin/main`.

## 3 December 2026 — Added all US & European territories in North America (Caribbean & North Atlantic)

- Added **16** US & European overseas territories in North America to `scripts/build-geography.mjs`, `data/geography.json` (74 territories total), and `web/flags.js` (offline SVG mini-flags), extending the `North America` and `All` map bounds down to `11°N`:
  - **US**: U.S. Virgin Islands (`VI`) (in addition to Puerto Rico `PR`).
  - **France**: Saint Pierre and Miquelon (`PM`), Guadeloupe (`GP`), Martinique (`MQ`), Saint Barthélemy (`BL`), Saint Martin (`MF`).
  - **United Kingdom**: Bermuda (`BM`), Cayman Islands (`KY`), Turks and Caicos Islands (`TC`), British Virgin Islands (`VG`), Anguilla (`AI`), Montserrat (`MS`).
  - **Netherlands**: Aruba (`AW`), Curaçao (`CW`), Sint Maarten (`SX`), Caribbean Netherlands (`BQ` — Bonaire, Sint Eustatius & Saba).
  - **Canada** (`CA-NT`, `CA-NU`, `CA-YT`) and **Denmark** (`DK-GL` Greenland) were already present and selectable in `North America` and `All` views.
- Added **66** curated parties with legislative seats, latest election results, government roles, and international affiliations (`IDU`, `CDI`, `SI`) to `scripts/build-north-america.mjs` → `data/north-america-parties.json` (268 NA parties total) and downloaded **38** official Wikipedia logos into `data/logos/` & `data/logo-index.json` (193/268 NA parties with logos).
- Validation: `npm test` (58/58), `npm run test:browser` (`PARTYMAPPER_TEST_NO_SANDBOX=1`, offline), and `npm run build:pages` (`7` data files, `3,268` referenced logos) all passed; committed and pushed to `origin/main`.
- **Canada & US election result and branch cleanup** (`scripts/build-north-america.mjs`, `data/north-america-parties.json`):
  - Merged/removed all 46 separated Canadian provincial branches of national parties (provincial NDPs, Liberals, Conservatives/PCs, Greens, Communists, MLPC, Libertarians, CHP) so each national Canadian party appears once with its national 2025 federal election results (`ca-lpc` 43.76% / 169 seats `main-government`, `ca-cpc` 41.31% / 144 seats `main-opposition`, `ca-bq` 6.29% / 22 seats, `ca-ndp` 6.29% / 7 seats, `ca-gpc` 1.22% / 1 seat, `ca-ppc` 0.70% / 0 seats), keeping only genuinely distinct non-branch provincial parties (CAQ, PQ, QS, PLQ, UCP, Saskatchewan Party, Yukon Party, etc.).
  - Updated US national percentages, seats, and government/opposition roles to reflect the **2026 United States House of Representatives elections (November 3, 2026)**: `us-dem` **Democratic Party** (`56.3%`, `259` House seats, `main-government`), `us-gop` **Republican Party** (`42.1%`, `173` House seats, `main-opposition`), and House-only percentages for minor US parties (`us-lp` 0.62%, `us-gpus` 0.26%, `us-cp` 0.06%).
  - Re-verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- Stripped all provincial-legislature `results` and provincial `parliamentaryRepresentation` from Canadian provincial-only parties in `scripts/build-north-america.mjs` / `data/north-america-parties.json` so Canadian election percentages and seats reflect strictly the national Parliament (House of Commons of Canada, 2025 federal election); re-verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`, committed and pushed to `origin/main`.
- **Verified and completed all 40 requested US (23) & Canada (17) left organizations** (`scripts/build-north-america.mjs`, `data/north-america-parties.json`, `data/logo-index.json`):
  - Added 6 missing US organizations (`us-frso` Freedom Road Socialist Organization, `us-plp` Progressive Labor Party, `us-socact` Socialist Action, `us-sdusa` Social Democrats, USA, `us-ccds` Committees of Correspondence for Democracy and Socialism, `us-wsb` Workers Strike Back) and 8 missing Canadian organizations (`ca-ssn` Spring Socialist Network, `ca-sp` Socialist Project, `ca-cl` Communist League, `ca-ycl` Young Communist League of Canada, `ca-ndpsc` New Democratic Party Socialist Caucus, `ca-bc-cope` Coalition of Progressive Electors, `ca-bc-dsov` Democratic Socialists of Vancouver, `ca-bc-onecity` OneCity Vancouver); updated `ca-mlpc` abbreviation/aliases to `CPC-ML` / `Communist Party of Canada (Marxist-Leninist)`.
  - Fetched 13 additional official logos from Wikipedia & official party websites (including `us-acp`, `ca-rcp`, `ca-ssn`, `ca-sp`, `us-frso`, `us-plp`, `us-socact`, `us-sdusa`, `us-ccds`, `us-wsb`, `ca-ycl`, `ca-bc-cope`, `ca-bc-onecity`), bringing coverage to **35 / 40** official logos across the requested list (`3,280` total referenced logos in `dist/`).
  - Re-verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- Stripped all provincial-legislature `results` and provincial `parliamentaryRepresentation` from Canadian provincial-only parties in `scripts/build-north-america.mjs` / `data/north-america-parties.json` so Canadian election percentages and seats reflect strictly the national Parliament (House of Commons of Canada, 2025 federal election); re-verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`, committed and pushed to `origin/main`.
