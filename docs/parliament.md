# Parliamentary representation and election data

The editor can show chamber membership, election results, and government or opposition roles where the catalog contains them. Use the chamber name, election date, and source when interpreting a figure. Election-day seat totals and later parliamentary membership may differ, and a government role covers a specific political context.

## Seat charts, organizations and legislators

| File | Role |
| --- | --- |
| `data/parliament-sources.json`, `data/parliament-matches.json` | Reviewed input: the article for each chamber, manual party matches and reviewed splits |
| `data/parliament-corrections.json` | Reviewed input: seat breakdowns that replace an article or add a chamber, each with its source and reason. `replaces` names the newly elected chamber whose members have since been sworn in; `sits` is the date a newly elected chamber first meets. A chamber whose ID ends in `:elected` takes precedence over the sitting one, for display and for party seats |
| `data/parliaments.json` | Built seat breakdowns, one count per seat |
| `data/affiliate-sources.json` | Reviewed input: each organization, its host parties and its member lists |
| `data/member-sources.json` | Reviewed input: the member list used for each chamber |
| `data/affiliates.json`, `data/affiliate-parties.json`, `data/legislators.json` | Built organizations, their party records and legislators |

To refresh seats, run `npm run fetch:parliaments`, then `npm run build:parliaments`. To refresh organizations, run `npm run fetch:affiliates`, then `npm run build:affiliates`. Run `npm run fetch:members` first when a member list changed; a page written as `wikidata:POSITION@TERM` is read from Wikidata. The fetch steps need a network connection and cache pages in the git-ignored `data/reference-cache/`; the builds are offline. Edit the reviewed input, never the built files. After a refresh, run `node scripts/build-parliaments.mjs --report`: it names every correction older than its article, so it can be checked again or removed. The builds stop when a heading, host party, named member or reviewed split no longer matches its source. Check a group matched only by abbreviation before accepting it.

Regional legislatures carry a `region` and `level: "regional"`; the European Parliament uses the country code `EU`. After a refresh, `node scripts/reconcile-government-roles.mjs` lists parties whose recorded role disagrees with the side shown in a national chart. Check each one against a current source, then run it with `--write`.

`within` names the parties an organization works in. `relation: alongside` marks one that is independent of them, such as the Democratic Socialists of America. Record a member only when a source names them.

## Chamber snapshots and supplemental records

The [local roster snapshot](../data/parliament-rosters.json) records the source’s seat or parliamentary-group count, the date checked, and the catalog party ID. Both houses are tracked where a reliable breakdown was available. Unaffiliated members, presiding officers and mixed groups may be recorded for reconciliation without creating a selectable party. Notes identify group counts and party-identity decisions. Great Britain’s Your Party keeps its existing catalog and logo ID, with territorial eligibility corrected from the party’s own branch information.

Some chamber sites report parliamentary groups rather than party membership. Group totals are useful where an existing catalog entry represents that group or electoral alliance. The snapshot notes remaining splits, including Latvia’s joint lists, Moldova’s Alternativa faction and the Netherlands’ individual Senate groups. Spain was between legislatures at the time of this check. Cantonal parties in Switzerland can be selected at the country level because this project lacks cantonal geometry.

The [IPU Parline election baseline](../data/reference-inspection/ipu-parliament-election-baseline.json) records 66 chambers examined during research. It includes election-day results where available and dates of first sessions where reported. It is an offline research reference and is kept out of the roster import. Its data comes from the [IPU Parline API](https://data.ipu.org/data-tools/api/) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) and the [IPU terms of use](https://www.ipu.org/terms-use).

Chamber names, party affiliations and seat counts are attributed in the snapshot. It also retains published reuse terms where identified, including the [Open Parliament Licence](https://www.parliament.uk/site-information/copyright-parliament/open-parliament-licence/), [Storting open data terms](https://data.stortinget.no/om-datatjenesten/bruksvilkar/) and the [Oireachtas Open Data PSI Licence](https://www.oireachtas.ie/en/open-data/license/). The latter covers Houses of the Oireachtas data © Houses of the Oireachtas, subject to the source’s published disclaimers. The remaining roster entries use aggregate facts with direct citations.

To update representation, replace a chamber snapshot only after checking the membership date and mapping its rows to stable catalog IDs. Add a new party record only when the organization is identified and no existing ID applies. Preview with `npm run update:parties -- --dry-run`, then run `npm run update:parties` locally. Compare the changed records with the [imported roster table](../data/IMPORT-COVERAGE.md#imported-parliamentary-rosters) and record unresolved gaps in [COVERAGE.md](../COVERAGE.md).

The [roster importer](../scripts/parliament.mjs) resolves older party IDs before checking for duplicate entries. A dated, reviewed roster can promote a pending candidate. For an already published party it preserves activity status, verification date, quality, regional scope, legacy representation and existing citations. A roster entry cannot replace a newer count, a same-day count, a count credited to a different source or a manually recorded count for the chamber without a chamber ID. A roster can withdraw its own dated count when the party no longer appears. A skipped observation remains in the audit. Review such differences at the source, particularly after a chamber or source URL changes.

Records in the [supplemental Americas catalog](../data/north-america-parties.json) can carry their own parliamentary representation, dated election results, and government or opposition roles. Update those records through [the Americas builder](../scripts/build-north-america.mjs). Preserve chamber or election labels, dates, vote-share and seat context, and source information. The [import coverage tables](../data/IMPORT-COVERAGE.md) describe the roster snapshot above. [See data maintenance](data-maintenance.md).
