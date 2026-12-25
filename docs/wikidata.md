# Wikidata acquisition

Run `npm run fetch:wikidata -- --countries=SE,DK` to retrieve candidates. Inspect the acquisition report, preview reconciliation with `npm run update:parties -- --dry-run`, then run `npm run update:parties` to write the local review dataset and [import reports](data-maintenance.md#what-a-rebuild-reads-and-writes). Ordinary application use and the rebuild work offline. The acquisition script uses read-only public endpoints, needs no account, and sends no map selections or custom parties.

The public [Query Service](https://www.wikidata.org/wiki/Wikidata:SPARQL_query_service) discovers entity IDs. The [Wikibase Action API](https://www.mediawiki.org/wiki/Wikibase/API) supplies labels in all available languages, aliases and claims, in batches of at most 50 entities. [Wikidata's structured data is CC0](https://www.wikidata.org/wiki/Wikidata:Licensing). Logo filenames are evidence candidates only; this command downloads no images and does not grant rights to the images themselves.

## Discovery scope

- Resolve the selected territory through its ISO alpha-2 claim; ambiguous or absent matches fail explicitly. Kosovo uses Q1246 with the internal code XK.
- Include instances of political party and subclasses through P31/P279. Retrieve direct country claims and regional jurisdiction/location paths, including up to two administrative levels for location and one for jurisdiction. These bounded paths keep queries practical; deeper hierarchies can remain missing.
- Order distinct entity URIs lexicographically and page using a strict cursor. Retrieve each entity page before committing the completed territory snapshot. No English label or Wikipedia sitelink is required.
- Prefer native-language official names and labels, retaining other labels and aliases. Preferred and normal claims are considered; deprecated claims are excluded. The preferred-language list is a practical fallback, not an exhaustive list of regional languages.
- Preserve founding/dissolution claims, reported ideology QIDs, logo filenames, entity URLs and retrieval timestamps. No dissolution claim, historical election or recent retrieval establishes current activity.

This process includes historical parties as review candidates. It cannot identify organizations without a party class or usable geographic relationship, nor guarantee coverage of every small or de facto party. Northern Cyprus and Transnistria are not independent acquisition targets in this version. Region availability is not inferred from arbitrary Wikidata locations; it needs ISO 3166-2 mapping and review.

## Caching and failure handling

`data/wikidata-cache/` preserves successful raw responses with the request URL, retrieval time and license information. Requests are serial, spaced by at least one second, and retried up to three times. Responses have a 30-second timeout and a 16 MB limit. Retry-After waits up to 30 seconds are handled in the request. Longer waits, or an exhausted HTTP 429 retry budget, persist a host cooldown in `cooldowns.json`; later requests and restarted runs defer network access until it expires. Valid cached responses remain usable during cooldowns. Reports include HTTP status and retry times when available. MediaWiki maxlag errors are retried and never cached.

By default the command reuses validated cache files without an expiry. `--refresh` bypasses cached responses and replaces each successful request. An interrupted or failed refresh can leave responses from different dates in the cache; each response and normalized record retains its actual retrieval timestamp. Keep the cache for reproducibility. Invalid cache files fail explicitly; inspect the affected file before replacing it.

`data/wikidata-snapshot.jsonl` updates only after all pages and entities for a territory succeed. A failed territory retains its previous snapshot. Other successfully completed territories can still be saved. `data/wikidata-report.json` records completed territories and errors; a failing acquisition returns a nonzero exit code. It is the latest run's report, not a history of all runs. Successful raw responses retain acquisition evidence across runs.

The rebuild keeps existing identity and status decisions. Source IDs and country-scoped QIDs preserve candidate identity across renames. A source rename produces a warning and leaves the existing name intact. Missing source records do not remove saved map assignments. Newly acquired candidates remain pending until activity and identity are checked. Separately stored browser corrections and maps are untouched.

Check conflicting QIDs in [the import report](../data/import-report.json) against the full names, country, region scope and dated sources. A previously linked Wikidata observation can refer to the wrong entity. Replaying it leaves a corrected QID in place and keeps a removed QID absent. The [source audit](../data/source-audit.json) records the observation separately. Document any subsequent identity correction in [the work log](../WORK.md).
