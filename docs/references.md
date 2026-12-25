# Reference-source acquisition

Run `npm run fetch:references` or `fetch-references.bat` to download the PPDB workbook and EuropeVote party table. Select one source with `--sources=ppdb` or `--sources=europe-vote`. Preview the local reconciliation with `npm run update:parties -- --dry-run`. Then run `npm run update:parties` to rebuild review records and audits. Acquisition needs network access. Ordinary application use and the rebuild work offline.

## Source evidence and scope

- [PPDB](https://platelru.github.io/ppdb/) links its party spreadsheet to `data/PPDB database.xlsx` in [PLATELru/ppdb](https://github.com/PLATELru/ppdb). This is separate from the workbook at the repository root. The adapter parses the workbook ZIP/XML directly and never runs formulas, macros or repository scripts. The first live acquisition parsed 2,628 party rows, including historical organizations and records worldwide. The site's initial index showed only 100 rows; that old local sample remains preserved as fallback evidence.
- [EuropeVote](https://github.com/OguHunter/EuropeVote) stores its table in `script.js`. The adapter extracts supported static string literals without evaluating the script. It recognizes the current one-record-per-line table format, including regional sections and escaped names. Other JavaScript structures require parser updates. The first live acquisition parsed 513 records.
- Both adapters resolve the observed `main` branch to an immutable commit SHA, retrieve metadata at that commit, and verify downloaded bytes against the file's Git blob SHA-1. Raw downloads also receive SHA-256 integrity hashes. URLs, retrieval timestamps, commit/blob IDs and byte counts remain in the cache and report.

The root-directory inspections found no LICENSE/COPYING/NOTICE files at the acquired revisions. The inspections cover the repository roots at those revisions. Any root notice files found in future revisions are preserved for review. The adapters parse the source data directly, and the download covers data only. Reuse rights for these sources remain unresolved. The hosted editor uses a static bundle with a limited set of runtime files. See [data maintenance](data-maintenance.md) and [coverage](../COVERAGE.md).

## Cache, refresh and failures

`data/reference-cache/` holds successful responses as hash-named `.bin` bytes with `.json` metadata. The default command reuses validated cached responses, including branch resolution, so it can resume offline. Use `--refresh` to resolve the current branch anew. Immutable commit URLs can still use their cached bytes when the revision has not changed. Corrupt caches fail explicitly; inspect the affected pair before replacing it.

Requests are serial, spaced by at least one second, bounded to 16 MB (1 MB for notices), and have a 30-second timeout. Transient errors are retried up to three times. Retry-After or GitHub rate-limit reset times can defer requests; long waits persist as host cooldowns across runs. Cache hits remain available during cooldowns. Redirects to other locations are not followed.

Normalized snapshots update only after the entire source has downloaded, passed integrity checks and parsed successfully with nonempty, unique source identifiers. Failure retains the preceding per-source snapshot. `data/references-report.json` records the latest selected-source run. Earlier reports are archived in `data/reference-reports/`, linked from the next report. The reported `complete` status describes successful acquisition and parsing, not comprehensive party coverage, verified activity or license clearance.

## Rebuild behavior

The [main importer](data-maintenance.md#rebuild-the-main-catalog) checks published IDs and aliases against the assembled catalog before writing. Its [generated coverage tables](../data/IMPORT-COVERAGE.md) describe local source observations. Record new research, exceptions and unresolved rights in [COVERAGE.md](../COVERAGE.md). The importer never writes that file.

`data/ppdb-snapshot.jsonl` and `data/europe-vote-snapshot.jsonl` replace the corresponding rows of `data/reference-snapshot.jsonl` in the current source audit. The original bundle is untouched. Previously normalized records absent from a newer source remain retained, preserving IDs and saved-map references. An acquisition does not rewrite curated records, logos, browser corrections or map selections.

New candidates stay pending. PPDB's status labels, dissolution claims and ideological tags remain source claims, not independently verified conclusions. Existing activity decisions and verification dates are not automatically refreshed. Original country labels are preserved in PPDB records and row-level outcomes. Unrecognized geography, including worldwide or historical territories outside the current code mapping, stays explicitly unresolved in the audit rather than being silently discarded or assigned to a modern country.

Party Picker still has only the prior local sample. EuropePartyMap is acquired separately with `npm run fetch:europe-party-map`. This command runs the main importer after writing its snapshot and again after artwork processing. It can change the catalog and reports during acquisition. It parses the published party and artwork indexes as data, caches original and prepared logos, and keeps source URLs and hashes. Use `--match-wikidata` to resolve translated names through Wikipedia article identities where available. Imported listings without existing activity evidence remain in review.
