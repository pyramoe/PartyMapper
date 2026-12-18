export function renderCoverage({ report, reference, picker, wikidata, pickerCoverage, audit }) {
  const acquired = Object.entries(Object.groupBy(wikidata, row => row.country));
  const rosters = report.parliamentRosters ?? [];
  const checked = new Set(rosters.map(row => row.country));
  const missingRoster = report.countries.map(row => row.id).filter(id => !checked.has(id) && !['AX', 'FO', 'GL', 'GI', 'GG', 'JE', 'IM', 'NC', 'PMR', 'VA'].includes(id));
  return `# Party data coverage

## Restored profiles, 18 December 2026

The seven Ukrainian entries use [parliamentary survey labels](https://1tv.com.ua/ukrayina/yaki-kandydaty-u-prezydenty-ta-partiyi-matymut-najbilshu-pidtrymku-ukrayincziv-na-mozhlyvyh-vyborah-rezultaty-opytuvannya/). Poll figures stay in the profile notes. Party registration, ideology and official artwork remain unverified. The map keeps the generated monograms.

For the six Guatemalan parties, [TSE agreement 1361-2023](https://www.tse.org.gt/images/Acuerdos2023/1361-2023.pdf#page=2) supplies the national-list votes. Seats include district mandates. Semilla received 488,323 of 4,172,070 valid list votes (11.70%), replacing the earlier 14.61%. Egypt’s FJP profile separates the [two presidential rounds](https://www.cartercenter.org/resources/pdfs/news/peace_publications/election_reports/egypt-final-presidential-elections-2012.pdf#page=67). Syria’s HTS profile explains why a dissolved group represents the transitional leadership on the map.

## Mobile map and party selection, 18 December 2026

The split editor uses the same territory and party records as desktop. Map credits are in Help. The map and exported images omit the credit line. Geography, licensing records and party availability are unchanged by this layout update.

## Historical map choices, 18 December 2026

Manual selection also includes Egypt’s dissolved Freedom and Justice Party, six inactive Guatemalan parties and seven unverified Ukrainian entries from the [17 December review](https://github.com/pyramoe/PartyMapper/commit/5aae8d9). The Ukrainian directory links identified people and did not establish party activity. These 14 choices are excluded from autofill.

The catalog now includes 7,785 records. All 28 marked defunct are available for manual selection and excluded from current-party autofill. They include 20 restored transnational branches, six Pakistani parties and two previously hidden records for Syria and Honduras. The [Pakistan review](https://github.com/pyramoe/PartyMapper/commit/72438ae) groups mergers and dissolutions together. Individual end dates remain unverified.

## Party autofill review, 17 December 2026

**Governing group** includes cabinets, royal houses, regimes, armed factions and political parties. **Largest party or group** uses a clear lower-house or unicameral seat lead, including electoral alliances where results are published by list. It uses the governing group on a tie, without usable seats, when recorded independents outnumber organized groups, or in the nonparty and divided systems listed in [the autofill rules](web/autofill.js). Runner-up still requires a distinct result. The bundled map has 248 national-view targets and 450 regional-view targets, including separately governed territories. Both primary fills cover all targets on a blank map. Archived records, user overrides and existing picks can affect coverage.

HTS represents the governing network in Syria in both fills. Its formal dissolution remains recorded. The [EUAA account of the transition](https://www.euaa.europa.eu/country-guidance-syria-2026/1-recent-developments-syria) describes former HTS leadership in the cabinet. The former SDF and [Sweida National Guard](https://www.euaa.europa.eu/country-guidance-syria-2026/332-druze-armed-groups) are also selectable. Legal status and map availability are separate for banned, underground and exiled groups.

Regional choices include the Houthis in North Yemen, the Presidential Leadership Council in South Yemen, Hamas in Gaza and the KDP in Iraqi Kurdistan. These represent political sides within the map’s existing boundaries. They do not delineate front lines or imply exclusive control. In Colombia the presidential movement takes precedence over its allied party. Myanmar uses the USDP with the military council and National Unity Government available separately. Opposition fill requires a recorded opposition role and may leave gaps. Further faction coverage and independent review of every role remain open. New group colors are editorial map swatches.

The [IPU Syria result](https://data.ipu.org/parliament/SY/SY-LC01/election/SY-LC01-E20251005/) gives no party allocation. Six previously attributed seat counts and results are retained as disputed. Former seats in Burkina Faso, Guinea-Bissau, Kuwait, Mali and Niger follow the [IPU chamber status table](https://data.ipu.org/compare/?field=chamber_status&sort=value_desc&structure=any__lower_chamber). The [Haitian mandates](https://data.ipu.org/parliament/HT/HT-LC01/) and [Palestinian Legislative Council](https://www.un.org/unispal/wp-content/uploads/2019/01/EUSTATE_210119.pdf) are also historical.

The US executive role follows the [presidency](https://www.whitehouse.gov/presidential-actions/2026/12/providing-for-the-closing-of-executive-departments-and-agencies-of-the-federal-government-on-december-24-2026/). The [House Clerk roster](https://clerk.house.gov/Members/ViewMemberList) counted 218 Republicans and 213 Democrats excluding delegates. Refresh when the new Congress convenes. The separate November election results were not reverified.

## Worldwide catalog audit

On 17 December 2026, 1,539 party colors changed. The [color records](data/party-color-sources.json) preserve prior values for 1,537 exact Wikipedia article matches and two artwork samples. Repeated palette values were treated as possible defaults. These references do not establish official brand specifications.

Chromium decoded all 8,718 referenced artwork files and found visible content in each. This checks rendering only. Of 7,199 active entries, 2,133 use initials. Shared symbols can still appear in the catalog. Guatemala’s electoral register was inaccessible during review and reuse terms for the Zug artwork remain unconfirmed.

On small screens, open **Sort & filter** in Parties to check which filters are active. **Clear filters** clears the search and filters while preserving the sort order. A filtered list can omit eligible parties, and clearing filters still respects territorial eligibility in the picker.

The territory CSV follows the map region, detail level and consolidation settings. It skips duplicate inset drawings. An unpicked area has no displayed selection. An unresolved ID has no matching local party record. Neither status establishes whether a party is active.

The [offline coverage report](data/catalog-coverage.json) counts the five bundled catalogs after merging and adding transnational branches. It excludes the separate review queue and personal edits. Run \`node scripts/catalog-coverage.mjs\` after catalog changes. Each gap lists the affected party IDs. A source link can document a name or an election without confirming current activity.

On 17 December 2026 the editor resolved 7,875 input rows into 7,740 records including transnational branches. Of 7,199 marked active, 1,124 lacked a verification date, 102 lacked an HTTP(S) link in the sources field, 353 lacked ideologies and 668 lacked a position. These gaps overlap. The database includes 217 unverified entries excluded from active choices.

The [profile review](data/profile-review.json) records 93 references to people, lists or disambiguation pages separated from party identity. Of these, 25 received replacement identifiers. Another 123 records have a dissolution statement on a linked entity that needs review. The date may refer to a predecessor or a different organization. The enrichment process leaves activity and verification dates alone. Individual records cite [CC0 Wikidata](https://www.wikidata.org/wiki/Wikidata:Licensing) revisions. Website links are reported addresses and may be outdated.

The [14 December Guatemala register](https://tse.org.gt/images/descargas/LPP14122026.pdf) supports 29 catalog entries, including 11 additions. Three other active entries (PGT, Movimiento Verde and Los Verdes) need separate review. Their absence from the register alone cannot establish inactivity. The new entries have no inferred ideologies, colors, founding years or electoral results.

The [alias enrichment script](scripts/enrich-search-aliases.mjs) uses the local CC0 Wikidata snapshot. It requires a unique country and entity match plus a matching name. Individual source links record the revisions. Shared list, election and umbrella references can describe several organizations. Remaining shared identifiers and reported affiliations need individual review.

## Earlier import snapshot

Generated by \`npm run update:parties\` from local snapshots. This rebuild made **no live requests** and did not reverify activity dates. Counts describe the local records, not completeness.

${report.catalogActive} active catalog entries in the main rebuild after deduplication; ${report.review} candidates awaiting review; ${report.excluded} excluded records. The rebuild combines the main import and curated datasets. The editor also loads the separate [Americas catalog](data/north-america-parties.json), which is outside these totals, country tables, and source audits. See the [map inventory](docs/geography.md) and [maintenance guide](docs/data-maintenance.md). Imported active records require an existing verification date and source. The rebuild does not independently validate the cited evidence.

## Sources and licensing gaps

- Automatic logo treatment preserves fields with edge-to-edge stripes, including Syria's HTS flag and the Liberal Party of Honduras flag. Complex backgrounds still need individual artwork review.

- All five MERA25 chapters use the official Latin-letter SVG. Wikimedia Commons records it as public domain under PD-textlogo. The Greek artwork remains available as an alternate for the Greek chapter. [Artwork source and license](https://commons.wikimedia.org/wiki/File:MERA25_2024_logo_%28Latin_alphabet%29.svg)

- The local artwork audit resolved six broken references. Five catalog entries gained sourced artwork, including two that previously pointed to missing files. Som Alternativa, the British and New Zealand Communist Leagues and Japan's Socialist Association use initials. Generic monograms elsewhere still need artwork research. Source and license evidence appears in the [logo index](data/logo-index.json).

- ATLAS: preserved base-seed records and citations; reuse license and country completeness still need review.
- EuropeVote: ${reference.filter(row => row.source === 'europe-vote').length} local reference rows. The opt-in reference adapter downloads the table from a pinned repository revision and parses it as text without executing third-party JavaScript. No application code or logos are incorporated into PartyMapper. Root license inspection and acquisition evidence are in [the reference report](data/references-report.json); reuse rights remain unresolved.
- PPDB: ${reference.filter(row => row.source === 'ppdb').length} local workbook rows, including historical organizations and records worldwide. The full workbook adapter replaces the old 100-row page sample when a successful snapshot exists. Original country labels are preserved; unrecognized geography is explicitly accounted for in the audit. Source status claims do not verify activity. Reuse rights remain unresolved after root-directory license inspection. See [reference acquisition](docs/references.md).
- Political Party Picker: ${picker.length} bundled rows. Featured lists can be incomplete; license clearance remains unresolved.
- EuropePartyMap: ${reference.filter(row => row.source === 'europe-party-map').length} listings under recognized territories imported from the public party table. The original and prepared artwork URLs are recorded in the local index. Unverified listings remain in review. See [the acquisition report](data/europe-party-map-report.json).
- Wikidata: ${wikidata.length} locally acquired records. The opt-in \`npm run fetch:wikidata\` command implements cached, paginated discovery and entity retrieval. Acquisition never verifies activity. [Structured data is CC0](https://www.wikidata.org/wiki/Wikidata:Licensing). Failed territories retain their previous snapshot. See [acquisition scope and cache behavior](docs/wikidata.md) and [latest acquisition report](data/wikidata-report.json).
- Curated left-wing and territory records: separately preserved with their existing citations and dates. Their current activity requires periodic human verification.
- Local logo license evidence lives in \`data/logo-index.json\`. Parties without a local logo use an abbreviation fallback. SVG originals are preferred when available and safely supported. Map display derivatives use unframed artwork with background removal and contrast treatment, preserving original sources. See [logo handling and remaining limits](docs/logos.md).

## Transnational party coverage

The [offline supplement](data/transnational-parties.json) uses the current transnational party section of the [reviewed Wikipedia revision](https://en.wikipedia.org/w/index.php?title=Transnational_political_party&oldid=1381656283). The organization records carry source links and share branding across documented branches. The international Hizb ut-Tahrir and Progressive Labor Party choices represent their global organizations, with country-specific records shown where available.

The French map uses Pyrénées-Atlantiques and Pyrénées-Orientales as administrative approximations for Iparralde and Northern Catalonia. The existing Italian geography shows Die Freiheitlichen within Trentino-Alto Adige/Südtirol. Independently registered counterparts, including the EFF parties and post-Partition Jamaat organizations, retain separate identities. AUR Moldova is selectable under its former name, and former LDPR, SDA, and Serbian Radical Party footprints have an inactive status. [Moldovan public broadcaster on the AUR rebrand](https://www.moldova1.md/p/79047/aur-rebrands-as-european-national-conservative-party-keeping-its-ideals)

Lesotho Economic Freedom Fighters still uses an abbreviation. Several minor branches lack a verified official website. The Saoradh and Progressive Labor Party artwork comes from their official sites, with reuse terms unconfirmed. The [logo index](data/logo-index.json) records the source and available license evidence.

The **By European or international affiliation** autofill list includes catalogued affiliations, recognized international organizations such as Volt Europa and MERA25, and worldwide organization records. The Iraqi- and Syrian-dominated Ba’ath factions also appear as separate **listed footprint** choices. Their coverage includes the article’s Western Sahara entries, where a local branch remains unverified. The Iraqi record carries banned status, and the Syria record documents the dissolution of the former ruling party in January 2025. Other choices use active branch records. [Western Sahara country report](https://freedomhouse.org/country/western-sahara/freedom-world/2024) [Iraqi constitution](https://www.constituteproject.org/constitution/Iraq_2005) [EUAA Syria country report](https://www.ecoi.net/en/file/local/2142493/2026_07_EUAA_COI_Report_Syria_Country_Focus.pdf#page=14)

The twelve Europarties use the same affiliation autofill as other political internationals. The app reads affiliation tags on active member parties, picks eligible members, and displays their own names, colors, and logos. Removing the temporary Europarty records restored the original membership-based behavior. Older maps and imported map packages resolve those temporary selections to eligible member parties where available. The [previous catalog revision](https://github.com/pyramoe/PartyMapper/blob/a63e7ff/data/transnational-parties.json) retains the directory references for the removed records.

## Update conventions

The editor applies explicit ID redirects across its bundled catalogs for Piratenpartij and other verified duplicates. The Dutch Party Picker candidate now resolves to the same entry. The editor uses separate ballots for the consolidated records in Abkhazia, South Ossetia and Northern Cyprus. The tables below reflect the last main source rebuild. Shared names and coalition websites still require individual identity review. See the [duplicate reconciliation work log](WORK.md#16-december-2026--duplicate-party-records).

The party panel can open any supported map subdivision directly. Regional selections and separate ballots follow the catalog's existing availability rules. Subdivision research and unresolved availability gaps are tracked in the [geography guide](docs/geography.md).

UK Labour is selectable as one entry. Scottish Labour, Welsh Labour, Labour Party in Northern Ireland and the joint Labour Co-operative label resolve to the national ID in the editor. Source records retain regional activity and representation evidence. The national rose and wordmark is marked non-free at its source, with attribution recorded in the [logo index](data/logo-index.json).

The generator preserves existing IDs and status decisions. Source IDs and country-scoped QIDs preserve identity across source renames; conflicting QIDs remain separate for review. A unique full-name/country/region match can add citations. Acronyms alone never merge organizations. Differently named duplicates can remain in review; resolution needs an explicit identity decision. Previously imported parties remain when absent from a snapshot. Browser edits, custom parties, logos, and saved maps are separate and untouched.

Party Picker live retrieval, party activity verification, minor-party research, and wider logo coverage remain open. PartyMapper currently maps Europe and parts of North America, the Caribbean, and Central America. Coverage across the rest of the world, more regional boundaries, and source reconciliation for the supplemental Americas catalog remain open. See [geographic conventions](docs/geography.md) and [Belize's national party coverage, website evidence, and artwork gaps](docs/belize.md).

${rosters.length ? `## National parliamentary representation

${rosters.length} national chamber sources checked across ${checked.size} countries. Party details show source-linked chamber counts and the date checked. Sources can report affiliations, groups and independent seats. The roster notes identify cases that still need member-by-member reconciliation. See [parliamentary evidence and update procedure](docs/parliament.md).

| ID | Chamber | Catalog entries | Seats recorded | Seats without a party link | Checked |
| --- | --- | ---: | ---: | ---: | --- |
${rosters.map(row => `| ${row.country} | [${row.chamber}](${row.url}) | ${row.catalogEntries} | ${row.seatsRecorded} | ${row.seatsWithoutPartyLink} | ${row.checkedAt} |`).join('\n')}

Countries still missing a current national chamber snapshot: ${missingRoster.join(', ')}. Upper-house and coalition coverage can be incomplete even where a chamber appears above.

` : ''}## Acquired Wikidata snapshots

Counts include historical and unverified organizations. Other territories have not been successfully acquired in the local snapshot. Retrieval dates belong to individual raw responses; they are not activity verification dates. Empty successful territories are recorded in the acquisition report.

| ID | Records |
| --- | ---: |
${acquired.sort(([a], [b]) => a.localeCompare(b, 'en')).map(([id, rows]) => `| ${id} | ${rows.length} |`).join('\n')}

## Country and territory counts

Dependency records can appear under their parent country in national mode. Zero counts indicate gaps, except that no-party systems may legitimately have no entries. Counts include regional parties.

| ID | Territory | Active | Review | Local logos |
| --- | --- | ---: | ---: | ---: |
${report.countries.map(row => `| ${row.id} | ${row.name} | ${row.active} | ${row.review} | ${row.logos} |`).join('\n')}

## Source reconciliation and metadata gaps

[Source reconciliation](data/SOURCE-RECONCILIATION.md) summarizes all ${audit.summary.inputRows} input outcomes. The [machine-readable audit](data/source-audit.json) records every row, linked identity, per-country source count, potential duplicate and source non-observation. Zero means no row was observed in the available local input; it does not prove that the live source omits an organization.

| ID | EPM | Picker | PPDB | EuropeVote | Wikidata | Base seed |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
${audit.countries.map(row => `| ${row.id} | ${row.sourceRows['europe-party-map']} | ${row.sourceRows['political-party-picker']} | ${row.sourceRows.ppdb} | ${row.sourceRows['europe-vote']} | ${row.sourceRows.wikidata} | ${row.sourceRows['base-seed'] ?? 0} |`).join('\n')}

Ideology counts use existing explicit tags and need country-by-country research. Recorded zero seats is a narrow metadata count and does not establish extra-parliamentary status across all legislatures. Unknowns are reported separately. Verification dates below are existing record dates, not checks performed by this rebuild.

| ID | Communist tags | Other socialist/left tags | Unknown ideology | Recorded zero seats | Unknown seats | Missing logos | Missing sources | Excluded defunct | Duplicate groups | Latest recorded verification |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
${audit.countries.map(row => `| ${row.id} | ${row.communist} | ${row.otherSocialistOrLeft} | ${row.ideologyUnknown} | ${row.zeroRecordedSeats} | ${row.representationUnknown} | ${row.missingLogos} | ${row.missingSources} | ${row.excludedDefunct} | ${row.potentialDuplicateGroups} | ${row.lastRecordedVerification ?? 'unknown'} |`).join('\n')}

Latest available acquisition failures: ${audit.retrievalFailures.length ? audit.retrievalFailures.map(row => `${row.country ?? row.source} (${row.httpStatus ? 'HTTP ' + row.httpStatus : row.error})`).join(', ') : 'none recorded'}. See acquisition reports for errors, retained snapshots and retry times. This is not a live audit of every mandatory source.

## Map label visibility

Map settings enables **Avoid overlapping labels** by default. Text and logo bounds determine which markers fit at the current zoom, prioritizing the active territory, custom labels and explicit regional choices. Text remains a constant size; fitted logos grow with their territory while zooming. The setting can be disabled. Hidden markers do not change territory selections, source counts, colors, tooltips or legend entries. Exports preserve the visible layout. Very large markers can still be clipped at the viewport edge; markers remain on their territories rather than moving to callouts.

## Picker snapshot discrepancies

These are reported source list counts, not a census of all parties.

| ID | Advertised | Retrieved | Snapshot status |
| --- | ---: | ---: | --- |
${Object.entries(pickerCoverage).filter(([, row]) => row.advertised !== row.retrieved).map(([id, row]) => `| ${id} | ${row.advertised ?? 'unknown'} | ${row.retrieved} | ${row.status} |`).join('\n')}
`;
}
