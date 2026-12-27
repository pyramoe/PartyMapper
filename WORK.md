# PartyMapper work log

## International profile and artwork review, 27 December 2026

Reviewed the linked records still missing artwork at b54731e6. Integrated the new fields from 2b50a80b before recounting. Linked 97 records to 93 distinct offline files, including 90 new files and three already in the catalog. The 28 party records include 20 of the 115 initially active parties and three territorial listings of the same historical General Jewish Labour Bund. Nine internationals and 60 affiliate relationships also gained artwork. Source pages, image URLs, credits, reuse notes and prior artwork are retained where available. Non-free files and images with unverified reuse rights require review before redistribution.

The sources include the Valencia PST ballot from 1989, the 1924 Krestintern letterhead and a 1947 issue of Cominform’s newspaper. Publication mastheads and campaign artwork are identified in the evidence. The RSM Nigeria image is a low-resolution newspaper detail. The reviewed data also include 42 affiliate websites and 21 affiliate founding years. Corrected PNEA’s status using Angola’s 2009 dissolution ruling and removed a deceased leader from Madagascar’s MFM current leadership field. No missing field by itself establishes current activity.

The international profile audit and the artwork-only report still identify unresolved records. See [coverage](COVERAGE.md). The offline image check decoded all 93 files and verified the review filters against the original cohort.

## Active party review, round six, 27 December 2026

Compared the 1,464 one-field records in the round-five report with the editor catalog at `b54731e6`. Filled 94 fields across 90 active profiles in 39 territories. The changes include 33 web links, 15 positions, 14 artwork references, 14 approximate colors, eight ideology lists, seven founding years and three activity checks. No existing gap reopened. See [coverage](COVERAGE.md) for the remaining work and artwork licenses.

Color sources distinguish local artwork from website styling, including the shared ICL section stylesheet. Some big tent and localist classifications rely on explicit statements about participation across party lines or local control. The Norwegian KPML listings retain separate IDs. The [Norwegian register](https://data.brreg.no/enhetsregisteret/api/enheter/891175302) records formation on 7 March 2007.

Left the activity check for `jo-resalah` open because the [Jordanian party monitor](https://jppm.info/political_party/%D8%AD%D8%B2%D8%A8-%D8%A7%D9%84%D8%B1%D8%B3%D8%A7%D9%84%D8%A9-%D8%A7%D9%84%D8%A3%D8%B1%D8%AF%D9%86%D9%80%D9%80%D9%80%D9%80%D9%8A/) reports dissolution in May 2023. No party status changed. The Ugandan register was inaccessible during the artwork review.

## Active party review, round five, 27 December 2026

Started with the 1,548 one-field profiles in the round-four report. Reconciled the research with `312d5210`, retaining the Commoners’ Party dissolution and the existing Dominican MPD and Nepal Family Party updates. The counts below exclude those overlapping changes.

Filled 208 fields across 203 active profiles in 74 territories, including 111 web links, 48 dated activity checks, 28 artwork references, 11 founding years, seven ideology lists and three positions. This completed 138 profiles without changing status or reopening gaps relative to the updated main branch. See [coverage](COVERAGE.md) for the original priority list and current totals.

The artwork pass covered election materials for Nigeria, Curaçao, Guyana, Suriname and Nepal, plus Mthwakazi Republic Party letterhead. Newly identified sites supplied the PACOREDO flag, NPCH site icon and El Socialista Centroamericano masthead. The web review excluded parked domains, gambling redirects and accounts identified with different national sections or factions. Social links carry account provenance separately from activity checks. The import preview reported no changes.

Regenerated the catalog report after the last artwork additions. The reconciled catalog passed all 376 unit tests, all nine offline browser suites and the Pages build. The 28 new artwork files matched their recorded hashes in the bundle. Existing source links and nonempty profile values were preserved.

## Follow-up on 2,001 international artwork gaps, 27 December 2026

Compared all previously missing entries against the editor catalog at 23806351, starting with 143 active parties. Located artwork for 23 of those records and nine other parties. The concurrent review at 664ce55d independently matched two of these images and added three others, bringing the priority group to 26. Reviewed profile data for 156 parties, including 45 in the priority group, and added the Argentine OST's native name, source and website. Its French roster name remains an alias. Thailand’s [Commoners’ Party](https://www.ect.go.th/ect_th/th/db_119_ect_th_cms_1/6849) remains available as a defunct party after the [2 October 2024 dissolution](https://www.matichon.co.th/politics/news_4824707).

Updated 45 international profiles and 300 other affiliate entries. Removed the 1962 Cuban youth profile from the historical section’s details and disconnected a French namesake’s Q106543547 and 2010 date from Brazil’s CCR. Corrected the Jordanian and Dominican websites against the organizations’ own histories. See [coverage](COVERAGE.md) for counts and remaining gaps. The new `--artwork` option on the international profile report returns names and missing fields with active parties first.

## Active party review, round four, 27 December 2026

Started with the 1,707 one-field gaps from round three, then checked the editor catalog on `23806351`. Filled 198 fields on 190 profiles across 56 territories. Of the 178 newly complete profiles, 174 came from the original priority list. No status changes or new gaps were needed. See [coverage](COVERAGE.md) for the remaining counts.

The additions include 81 dated activity checks, 35 positions, 25 approximate map colors, 23 websites, 23 artwork files, ten founding years and one ideology list. Color references identify the local artwork or website styling used. Five ICL sections use the shared stylesheet accent and four monochrome emblems supply black map colors. The IRMT date refers to the organization’s 2008 founding conference, and ADES uses the formation of its predecessor GEA in 1982. The La Civica website belongs to Trentino. The South Tyrol entry remains separate.

The import preview reported no changes. Normalization added the broader Conservatism category required for Gaullism. The active coverage check uses the final editor profiles, including parliamentary and transnational entries. The generated base catalog report remains separate.

All 375 unit tests and all nine offline browser suites passed on the final catalog. The Cloudflare Pages build passed, and all 23 new artwork files matched their recorded hashes in the bundle. A comparison against the base commit found no overwritten nonempty profile fields or lost source links.

## Profiles linked to internationals, 27 December 2026

Audited 3,574 linked parties across all statuses, 232 internationals and 1,653 other affiliate relationships. Reviewed and populated 952 fields across 894 party profiles and supplemental register details for 136 party IDs matched by article and territory. The groups overlap. The totals include matching fields from the concurrent active profile review. When a party has no listed sources, its existing research links now show the specific role recorded by the source. Local edits and curated values take priority.

Added artwork columns to three database collections and included directory files in the static build. Checked source images and hashes, added offline browser checks and refreshed the catalog report. Run `node scripts/international-profile-coverage.mjs` to list outstanding fields and verify the images. See [coverage](COVERAGE.md) for scope and unresolved rights and identity questions.

## Active party review, round three, 27 December 2026

Compared the round-two gap report with main at `8f897789`. Intervening updates had already added artwork for 71 active parties and completed 11 profiles. This pass filled 228 fields on 207 profiles across 58 territories. Another 79 profiles now pass the full check. No active records changed status or acquired new gaps.

The changes cover 56 dated activity checks, 36 founding dates, 28 websites, five ideology lists, five positions, 68 approximate map colors and 30 artwork references. The 23 new local assets include seven from [Jordan’s election commission](https://iec.jo/index.php/party-registry/political). The logo index retains previous artwork and identifies shared publication marks. See [coverage](COVERAGE.md) for missing fields, licensing uncertainty and website concerns.

The Scottish Unionist Party uses the original 1986 formation with its 2022 re-establishment recorded in the source. The Economic Emancipation Forum uses the 2017 political launch following its earlier movement. Where committee dates, namesakes or conflicting accounts left the founding year uncertain, the gap remains open.

Verification passed for all 374 unit tests, all nine offline browser suites and the Cloudflare Pages build. The built bundle includes all 30 newly linked images. Of the 4,675 incomplete profiles, 1,707 lack one field, including 79 missing only artwork.

## Reconciliation of 79 international rosters, 27 December 2026

Compared all 2,925 affiliation rows with canonical IDs, historical profiles and non-party records. Added 16 party or political organization profiles, 56 party–international pairs and 1,464 other organization–international pairs. The [review](docs/international-roster-review.md) explains the outcome for each international. The 177 source notes preserve anonymous delegations, aggregate claims and other qualifications without creating artificial organizations.

Added the searchable **International roster audit** collection and a per-roster breakdown in the coverage script. Tests check each reference, the workbook counts, valid destinations and distinctions between namesakes, historical sections, nonmembers and individual contacts. The browser workflow searches all three destination types.

## European active records, 27 December 2026

Reviewed the 424 active European artwork gaps in four parallel groups. Updated 118 distinct IDs with 38 artwork matches in 16 territories and 113 profile updates in 27 territories. Retained previous artwork, stable IDs, scope and status. Added 44 UK registered leaders, 12 websites, 12 headquarters entries, founder details and election history. The [UK register](https://search.electoralcommission.org.uk/api/pdf/Registrations/PP18365) identifies legal roles. The [Georgian election protocol](https://matsne.gov.ge/ka/document/view/6309474) supports seven historical vote counts. The 2018 start of Desperta Laurèdia’s civic group is recorded in its history only.

The import preview preserved existing IDs. Regenerated the base coverage report and checked all additions in the assembled catalog. All 372 unit tests and nine isolated offline browser suites passed on the combined catalog. The Pages build contained byte-identical copies of all 37 artwork files. [Coverage](COVERAGE.md) details the 382 active records still showing initials and rights limitations.

## Second active profile review, 27 December 2026

Compared the 4,880 IDs in the previous gap report with the current editor catalog. Preserved IDs, geographic scope, existing colors and personal overrides. Added fields to 531 active records, corrected Al-Ghad's status and removed four repurposed website links. The [coverage notes](COVERAGE.md) distinguish those corrections from filled fields and document the outstanding gaps and artwork limitations.

The importer preview found no changes to published records. Regenerated the base report with `node scripts/catalog-coverage.mjs` and compared `node scripts/active-coverage.mjs` results by canonical ID, excluding the dissolved party from the gain count. All 372 unit tests and all nine browser suites passed with isolated browser profiles and remote requests blocked. The Pages build included 16,988 referenced logo files.

## Active party profiles and artwork, 27 December 2026

Added sourced profile fields across 29 UK entries, 26 Americas and world entries and five additional profiles. Added 19 new PNG files and linked 23 Sri Lankan records to 22 distinct election symbols, including three files already on disk. No statuses or IDs changed. Regenerated the base catalog coverage report. The import preview preserved all existing IDs. All 372 unit tests, all nine isolated offline browser suites and the Pages build passed. Earlier Chromium startup and desktop reload timeouts cleared in standalone checks and complete runs.

Run `node scripts/active-coverage.mjs > active-report.json` for the editor's canonical active IDs and their missing fields. The audit checks native name, country, color, verification date, source link, founding date, website, ideology, position and preferred local artwork. It fails on unexpected artwork paths or missing or corrupt files. Add `--strict` to fail on any remaining gap. [Coverage](COVERAGE.md) details the unresolved fields and source limitations.

## International members and affiliates, 27 December 2026

Added 13 catalog profiles and 69 party–international pairs. The archive now connects the London Bureau to 21 profiles and the Labour and Socialist International to 49. Preserved observer status for the German Communist Party Opposition and kept the Quebec section of Socialist Alternative distinct from the Canadian organization.

The database now shows **Other international affiliates** alongside **International affiliations**. Its 189 rows cover 150 organizations, including institutes, youth wings and regional federations. A separate row lets readers inspect the source without giving the parent party a membership, ideology or ballot entry. The tests cover the published LYMEC and IFLRY totals across both views, grades, regional scope and archived memberships.

The [coverage script](scripts/international-coverage.mjs) reports the workbook count and separate affiliate count alongside party links for each international. Public rosters remain incomplete. See [coverage notes](COVERAGE.md) for the scope of the comparison.

## France — LFI and the New Popular Front

Redirected the LFI-NFP parliamentary group ID to fr-lfi. Saved picks and searches for the group name now lead to La France insoumise. Added a regression check for the redirect and the separate NFP alliance.

## European active-party evidence review, 27 December 2026

Updated 199 distinct records from the 472 active European artwork gaps. Added 45 artwork assignments across 16 countries and profile evidence for 190 records, including 50 in Georgia. Preserved previous marks and source links. Corrected Lilla Front's founding year and reconciled three documented German dissolutions while retaining manual selection. Added tests for those histories, the difference between name approval and founding, and the Irish register emblems.

The [coverage review](COVERAGE.md#european-register-and-election-artwork-review-27-december-2026) records the remaining 424 active artwork gaps, unresolved identities and reuse limitations.

## Israel party profiles, ballot symbols and artwork, 27 December 2026

Reviewed 213 listed and 75 world catalog entries. Updated 215 profiles and added 147 election results. Used election-specific Hebrew list names, ballot letters and recorded list heads. Kept the two 2019 elections separate. The Central Elections Committee records 580 votes for Hakahal despite the reported withdrawal and zero for the Ahi Movement.

Corrected mismatched identity links for Shavim, Or Movement and The Hope. Moved the unrelated artwork on the 1992 Hope list and 1975 Ya’ad faction into previousArtwork. Added 46 Commons records with attribution and hashes. The editor uses recorded ballot letters as text when no abbreviation or artwork is available. Tests cover precedence, election evidence and the two artwork corrections. See [coverage](COVERAGE.md#israel-27-december-2026) for the remaining gaps.

## Active European artwork follow-up, 27 December 2026

Matched 227 UK profiles to 316 Electoral Commission ballot emblems. Preserved alternate designs, decoded 36 static GIFs to PNG, reduced four oversized images and used file signatures for four mislabeled responses. Added 44 website marks, including all eight remaining active Swedish entries. The UK register test checks the displayed artwork, registration identity, approval date, source and file digest for each bundled emblem. The details panel now reads fielding permissions from existing registrations.

Added profile evidence for name changes, websites, local history and registered offices. The [coverage notes](COVERAGE.md#active-european-artwork-follow-up-27-december-2026) track the 472 active gaps and the limits of artwork attribution.

## International affiliations, 27 December 2026

Reviewed 76 relationships across 11 networks. Added evidence to 41 labels, revised six inconclusive assessments and added 29 pairs. All six earlier observations remain attached. Three new cases remain inconclusive, involving the two Botswana fronts and the conflicting expansion of Burkina Faso’s UPR. Across the catalog, 187 labels still lack evidence and 130 relationships remain inconclusive.

Separated IPA personal signatures, ALN advocacy, IDC.Africa admissions, IMCWP delegation histories and historical WACL membership. The [Croatian study](https://ojs.srce.hr/rch/article/view/39673) documents HOP’s admission in 1970. Added regression checks for scope, historical status and conflicting sources. Rechecked the 15 missing founding years and expanded eight histories without assigning dates from the first available record.

## Individual regions in previously split countries

Expanded 375 regions to 1,052 across the same 58 countries and territories. Schema 7 carries grouped selections, styles and national display scopes forward once. National autofill still counts the electoral areas that existed before subdivision. Independent territories and optional assemblies retain their ballots. The generator and offline inputs are documented in [Geographic coverage](docs/geography.md).

## Worldwide organizations in the sidebar

Added an unchecked **Show worldwide organizations** option under Filters. The choice carries across territories until reload. Browser coverage checks the German section of Hizb ut-Tahrir and toggles worldwide rows before testing sort order.

## European profile and artwork review, 27 December 2026

Checked the assembled catalog against the Europe picker scope. Added 18 founding dates from revisioned articles, refined five dates and added language links, organizational history and website references using pinned Wikidata items. Kept 15 older membership figures in historical notes so they cannot affect recent membership rankings. Added context for four records previously lacking links, including the unresolved Azerbaijani submission.

Added 16 local marks and four shared organization marks. Linked registered ballot emblems and restricted artwork from the affected profiles. Extended the European test to check source links after enrichment and the files actually selected for display. See [coverage](COVERAGE.md#european-profiles-and-artwork-27-december-2026) for the remaining gaps, sources and counting method.

## ICAPP and Global Greens archive review, 26 December 2026

Added 91 observations across nine networks. Linked ICAPP records to the relevant pages of the 2018 Moscow volume and added second sources for nine eligibility records. The profile now links supplementary sources. Revised two European Green Party role labels and qualified 31 earlier ideology notes that attributed global membership to a directory. Preserved the original sources and all superseded observations.

All ICAPP and Global Greens labels now have evidence, including limited and negative results. The [coverage review](COVERAGE.md#icapp-and-global-greens-archive-review-26-december-2026) distinguishes the two rosters and lists outstanding cases. Across the catalog 228 labels, 133 inconclusive records and 15 founding dates remain open. Added regression tests for the two archive sections, regional status, candidates and observers.

## Third international source review, 26 December 2026

Added 105 observations for 104 pairs and three source entries covering Nordic parliamentary groups and the Middle East regional meeting. Profile links now expose earlier findings and party identification sources where present. The profile distinguishes negative evidence and records for the same organization. Preserved previous observations when replacing 29 uncertain classifications. Extended the history tests to cover these cases and multiple contacts for one party.

The [coverage review](COVERAGE.md#international-review-of-party-and-conference-records-26-december-2026) records 272 labels without support, 151 inconclusive ties and 15 missing founding years. It also distinguishes the Conservative Group’s Norwegian legal dates from its earlier work in the Nordic Council.

## Second international source review, 26 December 2026

Added 102 sourced observations across 96 previously flagged pairs and six additional connections. Preserved all 33 superseded observations and the original review. Checked local-language coverage, party statements, participant lists and conference minutes. Kept historical events, charter alignment, signatories, individual representatives and indirect links distinct from admission. Added ten sources for eight founding histories. [Coverage and unresolved cases](COVERAGE.md#international-sources-and-remaining-gaps-26-december-2026) records the remaining 338 unsupported labels, 178 inconclusive cases and 15 undated profiles.

Extended the international history tests to check the retained evidence, specific status distinctions and the difference between dated events and founding years.

## International affiliation follow-up, 26 December 2026

Reviewed the 869 label-only pairs and added evidence to 468. The directory preserves the earlier review in each follow-up observation. The profile now distinguishes uncertain, indirect and historical evidence. The coverage script reports uncertain and indirect party IDs separately. The [coverage breakdown](COVERAGE.md#international-affiliation-follow-up-26-december-2026) records remaining gaps and source limitations.

Added at least one sourced connection to every previously unlinked international, distinguished the two historical White Internationals, and recorded a founding note for each missing date. The new tests check all 869 original pairs, related profiles, conference eligibility and the separation of the two historical organizations.

## International directory, 26 December 2026

Added a searchable **International affiliations** collection and organization counts in **Internationals**. The browser and `node scripts/international-coverage.mjs` count the same canonical pairs. Moved the December review to runtime data so unresolved records show why verification failed. Archived records stay outside the map menus and ideology inheritance.

Added Islamic State, Al-Qaeda and four European Parliament group profiles. Added 461 aliases across 137 existing profiles, including 449 names from pinned Wikidata revisions (CC0), and two founding years. Extended alias search to researched relationships. The [coverage notes](COVERAGE.md#international-organizations-and-affiliations-26-december-2026) describe the remaining 869 unverified labels, missing profile fields and limits on branch and parliamentary coverage.

Added regression checks for historical identities, evidence counts, branch status, split delegations and browser searches by international alias and party ID. All 355 unit tests and all nine isolated browser suites passed. The Pages build produced 21 data files and 16,455 referenced logos.

## Largest political parties, 26 December 2026

Matched 190 entries in the active tables and 40 in the former-party table of [Wikipedia revision 1392520625](https://en.wikipedia.org/w/index.php?oldid=1392520625) to distinct catalog profiles. Added the historical German Nazi Party, Agricultural League and Czech National Partnership. Their aliases are in the European research file. Each profile carries the article slug, reported figure and measure in `listedMembership`. Party details show the list claim separately from the recent count used by sorting and auto-fill. The list includes voter registrations, automatic enrollment, ranges and some undated claims. Its grouping does not override documented mergers or dissolutions.

Added ten attributed local images and expanded seat records from the existing chamber snapshots. Kept historical affiliations separate from current international memberships. Added provincial and national election results and corrected Ethiopian and Zimbabwean results. See COVERAGE.md for outstanding sources and artwork. The largest-parties regression tests check the merged catalog and selected historical, electoral and membership distinctions.

The integrated tree passed all 339 unit tests and the Pages build. An initial two-worker run timed out in browser.mjs while reloading the desktop after the mobile workflow. The standalone editor test and a complete serial run of all nine browser suites then passed with isolated profiles and remote requests blocked. After merging concurrent Spanish, Italian and UK updates, all 348 unit tests, the Pages build and all nine browser suites passed with the default two workers.

## UK registers and island party histories, 26 December 2026

Open any United Kingdom party's details and expand **Browse UK party registrations**. Search by Electoral Commission number, registered name, alternative name or ballot description. The 388 current and 1,375 former registrations are available offline. The register keeps separate entries for Northern Ireland, Great Britain and minor parties. Its external links open only on request.

This pass changed 595 source rows, including 345 additions and 317 net new election returns. Democratic Left results retain the two established historical IDs. Registrations for Solidarity in England and Northern Ireland are separate from the former Scottish organization. Registration dates are distinct from founding dates. The browser test checks both registration states and searches for Resume NI. The focused tests also check historical vote totals, references, emblem coverage and regional availability. See COVERAGE.md for sources and remaining gaps.

## Italian election history and emblems, 26 December 2026

Added an offline regional ballot browser to Italian profiles. Choose a region or autonomous province, then a year, and filter by list name. The 281 tables include unsuccessful tickets alongside seat winners. Separate list votes and regional scope keep presidential votes and council allocations out of national rankings.

Added 47 historical tickets and 11 regional lists. Expanded Chamber and Constituent Assembly histories, distinguished the two plebiscites, labelled coalition totals, and preserved member seat notes without repeating joint votes. Tests cover 30 national allocations from 1897 to 2022 and every regional table. The browser test checks the 1970 Veneto ballot offline.

Recorded dated leadership evidence for the 36 council groups from the previous Italy pass. Added 47 verified emblems from party websites, regional councils and ballot papers. Source links, hashes and rights notices are in the logo index. See COVERAGE.md for outstanding gaps.

## Spain follow-up, 26 December 2026

Rechecked all 559 resolved Spain profiles. Added 48 founding dates, 35 ideology entries on previously empty profiles, 35 displayable local images and 11 first membership figures. Updated six existing membership records. Preserved attribution for the earlier Eivissa i Formentera al Senat stand-in. Moved membership evidence for two roster-only profiles to their defining records.

Reconciled historical election tables against existing records, retained conflicting earlier vote evidence and excluded withdrawn lists. Results rose from 1,111 to 2,919. Added regression checks for historical and municipal returns, coalition chronology, membership qualifiers, programme evidence and artwork attribution. The most recent 19 regional ballots are selected by election name so the same check date can also cover older ballots.

Regenerated catalog coverage and compared the changed party records and artwork keys against the base revision. See the [Spain follow-up](COVERAGE.md#spain-follow-up-26-december-2026) for outstanding dates, ideologies, artwork, membership figures and election gaps.

## Germany, 26 December 2026

Added 28 German profiles and reconciled party results for all ten European elections, the six Bundestag elections since 2005 and the latest election in each Land. Preserved previous references, dated membership claims and existing party IDs. Corrected state eligibility using party statutes and distinguished the two Gartenpartei records, the two climate lists in Baden-Württemberg and the historical NPD from the later party using that name.

German state pickers now use the selected Land's returns. Federal ranking excludes state results, including legacy records with no region code. The regression tests check the assembled catalog after alias resolution, including DKP and Die Linke, against 32 sets of official vote and seat totals. They also check eligibility across state lines. See COVERAGE.md for outstanding historical and profile gaps.

The import preview reported no changes. Regenerated the catalog report. After resolving the DKP merge, profile formatting and membership conflicts, all 328 unit tests and the Pages build passed on the integrated branch. The first browser run lost Chromium in the organization suite and timed out launching the remaining suites. The standalone organization check and four subsequent full runs passed all applicable checks, including 9/9 suites with isolated profiles and remote requests blocked. After the Spain and raster artwork updates landed upstream, the German changes were reapplied unchanged and the combined tree passed 335 unit tests and the Pages build.

## Swedish Socialist Party hammer, 26 December 2026

Set white logo contrast for Sweden’s Socialistiska partiet (1929–1948). Browser pixel checks confirmed that the hammer stays white after the red flag field is removed.

## Map logo contrast, 26 December 2026

The map turned Nationaldemokraterna’s white petals, gray shading and orange center black on orange land. Automatic raster contrast now preserves substantial white and colored areas together after background removal. The rendering suite checks the bundled PPDB flower on Sweden.

## Spain, 26 December 2026

Expanded Spanish Congress, European Parliament and regional results. Separated the 1980 Esquerda Galega from the later Esquerda de Galicia and distinguished the historical and modern Front Nacional de Catalunya. Corrected regional eligibility, electoral names and source-backed profile details. Retained the original record IDs and checked the assembled catalog for results lost across overlapping supplements.

Added [Spain tests](tests/spain.test.mjs) for list votes, original European seat allocations, regional seat totals, chamber links, historical identities and eligibility. When several eligible hosts compete, the picker now prefers a direct party or joint list over a broad alliance. This keeps Esquerra Unida Catalunya under Comuns even when IU ranks higher. Fixed a missing marker when the cross-border label anchor was hidden by a national grouping. Extended the editor check to include Navarre in the cross-border PNV label and retain the Basque Country selection check. See [coverage](COVERAGE.md) for definitions and outstanding gaps.

The importer preview reported zero proposed changes to parties.json. Regenerated catalog coverage and reviewed the Spain ideology queue. The first browser checks found a Chromium startup timeout, the missing PNV label and incorrect nesting under IU. A standalone desktop reload also timed out during concurrent tests. After fixes, all nine offline browser suites passed in a full run. The updated main branch passed 330 unit tests, a second complete nine-suite browser run with the default two workers, and the Pages build.

## Danish directory cleanup, 26 December 2026

Removed 132 directory-only Danish entries from the picker and their generic European profile extensions. Checked all retained records against the previous catalog and regenerated coverage. Election tables, other countries and personal workspaces were left unchanged.

## United Kingdom, Ireland and Crown Dependencies, 26 December 2026

Checked the UK Parliament returns, devolved elections, Irish register and island election records. Added profiles for Scottish Common, Scottish Rural, Freedom Alliance, Open Party, Resume NI, IRB Home Affairs and the Guernsey Partnership of Independents. The new profiles use initials where licensed artwork is missing. Mebyon Kernow now has evidence of activity, reducing the count of manually selectable unverified profiles outside Egypt by one.

Updated 133 records including seven additions, with 123 net new election returns. The UK picker now separates Westminster results from elections to Holyrood, the Senedd and the Northern Ireland Assembly. Regional returns no longer displace national results in the picker. Added tests for first preferences, seat totals, territorial scope and historical status in tests/isles.test.mjs. The Guernsey correction records September affiliations separately from the 2025 result. Remaining register, historical and artwork gaps are in COVERAGE.md.

## National election order, 26 December 2026

The picker now checks the ballot's scope both when dating the election cycle and when ranking parties. Local vote shares and seat counts no longer affect national rows, estimates for parties with seats alone, or vote comparisons in auto-fill. Browser coverage checks Ukraine alongside the existing assembly checks. The default list in a fresh profile showed Batkivshchyna second (8.19%) and KMKSZ 43rd.

## Italy, 26 December 2026

Reviewed national profiles, historical identities and regional eligibility. Corrected the two La Civica records, distinguished the original and revived Forza Italia, and separated Lega from Lega Nord in election histories. Added 132 European Parliament list results across ten elections and 18 profiles for previously missing tickets.

Added 36 council groups and lists, corrected ambiguous matches in Veneto, Lazio and Basilicata, and added the 2023 Trento provincial allocation. The Italy tests check the merged catalog, all ten delegation totals and the eligibility of linked parties in all 21 regional charts. See COVERAGE.md for snapshot limits and outstanding profile gaps.

## Nordic ballot and council results, 26 December 2026

Added an offline election browser to the party details for Denmark, Finland, Iceland, Norway, Åland, the Faroe Islands and Greenland. The 69 tables include 4,771 result rows. The country totals and their component areas are separate views. The browser loads them on demand, with searchable names, votes, shares, seats and links to the underlying figures. Expanded local histories and updated 118 existing records across these jurisdictions. Added 32 Norwegian party, group and electoral list records. Oslo and Møre og Romsdal split from the remainder of Norway and inherit earlier region picks. The Sámi Parliament remains a separate layer.

Regression checks cover valid votes, council counts, seat totals, Norwegian boundaries and opening Helsinki results offline. Earlier Sámi elections and most Faroese local lists still need research. See COVERAGE.md for sources and limits.

## France, 26 December 2026

Added 12 historical organizations and five regional movements. Updated 105 existing records across the party files, including all 20 parliamentary groups. Reconciled the Senate chart to the chamber's 26 December count and linked Mayotte's two MRGS seats. The election history grew by 105 results net. Removed a repeated 2024 RN result and separated the June and November 1946 ballots. The France tests cover historical namesakes, results, parliamentary groups and regional eligibility.

Ten overseas-only organizations keep their IDs and move to their territorial catalogs. A saved France-wide pick using one of these IDs is no longer eligible there. The European profile index now follows territorial eligibility. See COVERAGE.md for outstanding identities, geographic limits and differences between election tables.

## Oman and the Arabian Gulf, 26 December 2026

Moved the four existing Omani records with cross-border coverage to the transnational catalog and retained their saved IDs. Added the Arab Action Party in Oman and Kuwait’s People’s Union Party. The combined catalog gained 16 selectable historical records across five countries. The transnational loader now carries shared aliases into country searches. Tests check the full country matrix, historical status, automatic fill exclusion, Arabic and English searches, and shared local artwork.

The [coverage notes](COVERAGE.md#oman-and-the-arabian-gulf-26-december-2026) distinguish program territory from documented organizations and record the missing PRM emblem, publication marks, rights gaps and uncertain dates. Refreshed the combined catalog report. The main import preview found no published changes.

All 306 Node tests passed. Two complete runs of the nine browser suites passed with remote requests blocked. An additional browser check picked 25 Gulf entries and verified saved country choices after reload. Visual review found that the old Bahraini National Liberation Front JPEG showed a generic red star. Kept it in the source history only. The final Pages bundle contains 19 data files and 16,318 referenced images.

## Optional organization hierarchy, 26 December 2026

Added **Show hierarchy** to the picker’s **Sort & filter** controls in **Election result** order and to **Parliament → Organizations**. The shared checkbox starts on. The browser remembers the setting separately from maps. If browser storage is unavailable, the choice lasts for the session. Flat mode ranks individual picker rows, limits searches to matches and lists each linked organization once in Parliament. Switching back restores collapsed groups.

## Egypt, 26 December 2026

Added 32 organizations across the two domestic catalogs. Retained the curated 1921 Egyptian Communist Party as the single record for that organization. Updated 116 existing records and added 83 net election results. Corrected duplicate 2011–12 entries, preserved historical identities and linked dated rosters to their parties. The 2015 For the Love of Egypt list and the subsequent Support Egypt parliamentary bloc have separate IDs. Kept existing IDs and moved the misplaced Reform and Renaissance name and leadership source to the separate party. The Egyptians Party retains its former names. Reviewed the Nubian Nile registration attempt and kept the nationwide map scope. [Coverage notes](COVERAGE.md#egypt-26-december-2026) describe the remaining identification, status, date, vote and artwork gaps.

The Egypt tests check Arabic names, IDs, list membership, historical seats, unallocated seats, national eligibility and the 1933 movement’s artwork. Refreshed the generated catalog report separately from these notes. The final run passed 305 unit tests and all nine browser suites with remote requests blocked. The Pages build included 19 runtime data files and 16,309 referenced logos.

## International roster review, 26 December 2026

Compared 3,060 previously unsupported labels across 124 internationals with available directories, archived rosters, congress records and party statements. The [review](data/international-roster-review.json) indexes every pair by stable ID. It links 2,191 documented ties on 1,744 profiles to the dated records in [ideology evidence](data/ideology-evidence.json). The other 869 retain the source checked and the reason a relationship could not be verified. The [interview with the Uruguayan delegation](https://www.carasycaretas.com.uy/internacionales/el-foro-san-pablo-se-reunira-el-martes-y-miercoles-la-sede-del-frente-amplio-n101534/amp) identifies Chile’s Frente Amplio as an invited non-member. Removed that Forum label and kept the invitation on the profile.

Party details show the sourced role and period and flag labels without roster or relationship evidence. A bare catalog label, informal contact or historical listing no longer supplies a current ideology. Explicit local affiliation edits still work. Regression tests check every pair in the review, the non-member correction and the distinction between historical and current doctrine.

Filled 38 fields across 29 organizations, including 13 website links, seven founding dates, ten Wikipedia links and eight Wikidata IDs. The WIN and LIBSEEN links include older material. Candidate sites that failed direct checks were left out of the website fields. Run `node scripts/international-coverage.mjs` for current gaps.

## Parliamentary logo search, 26 December 2026

Added 15 local files. Fourteen replace initials. Serbia’s BOSS already had PPDB artwork and now uses the [original transparent party emblem](https://www.boss.org.rs/). The index preserves earlier records and gives the source, evidence and reuse status for each new file. The two Papua New Guinea emblems come from a [low-resolution logo sheet](https://devpolicy.org/parliamentary-fragmentation-in-png-202100319-1/). Armenia’s New Era emblem comes from the final page of its [registered charter](https://personal-legal-old.azdarar.am/announcments/org/45/01632621/).

Corrected both the reviewed C/Z match and the built Navarre chamber to use the existing Contigo Navarra–Zurekin Nafarroa profile and artwork. The [regional parliament](https://parlamentodenavarra.es/es/composicion-organos/gp-contigo-navarra-zurekin-nafarroa) confirms the identity. All three seats and the government designation stay unchanged.

Checked the displayed artwork with the empty-workspace catalog and preferredLogo, including PPDB and aliases. The remaining gaps are recorded in COVERAGE.md. The [CEI ballot for Le Buffle](https://www.cei.ci/wp-content/uploads/2025/11/052.pdf#page=1) contains a watermarked stock picture. Kept initials there and where only unclear photos, former organizations or similarly named parties could be found.

## Communist party profiles, 26 December 2026

Added the Partido Comunista Argentino that publishes *Orientación* separately from the Partido Comunista de la Argentina. Its January 2023 statement distinguishes the two names. Signing a joint declaration under “Other Parties” does not establish IMCWP membership.

Added two 2026 Nepalese tickets and seven historical organizations from India, Morocco and Egypt. The United party registered in 2025 is separate from the records ending in 2005 and 2017. The Egyptian party founded in 1921 shares its Arabic name with a later party.

Checked the assembled profiles after adding local-language articles, founding details, headquarters, leadership and twelve dated membership figures. The Japanese police estimates describe group strength in June 2022. The JCP figure is a lower bound from its October 2026 draft resolution. Kept earlier sources and recorded older KKE and NKPJ figures in party histories.

Recorded separate Canadian federal results for the Communist and Marxist-Leninist parties, added British, Portuguese and Spanish results and filled German, Greek and Turkish vote totals. Removed a 2019 European result from the French PCR founded in 2024. Removed a French municipal website from Mexico’s PPS. Added the Greek KKE Interior flag and sanitized two Malaysian SVG flags, retaining the PNG variants.

Added parliamentary results for Armenia, Bangladesh, Brazil, India, Italy, Japan, Nepal and Sri Lanka. Used lower-house totals and the proportional ballot for Japan and Nepal. Added the Venezuelan PCMLV’s public-domain artwork and linked its Spanish and French articles and current publication.

## Sweden, 26 December 2026

Updated 68 existing records and added eight parties elected to regional councils and 14 historical Sámi lists. Sweden now has 11 individual county choices plus one group for the other counties. The Sámi Parliament remains a separate layer. Rebuild Sweden with the pinned Eurostat NUTS 3 file as described in docs/geography.md.

Open any Swedish party’s details to browse 5,830 published result rows across three nationwide ballots, 20 regional councils and 290 municipal councils. The data loads locally on demand. The browser test checks Malmölistan using an unaccented search. The catalog tests check seat and vote totals, including nine Sámi elections. See COVERAGE.md for outstanding gaps.

## Parliamentary vote totals and profile evidence, 26 December 2026

Verified 1,276 changed election rows in the loaded catalog. All 294 unit tests and all nine offline browser suites passed. The Pages build included 19 data files and 16,177 referenced logos.

Matched results by party ID and original observation. Reconciled repeated entries including the curated Free List and Progressives profiles. Latvia’s electoral commission and the valid-vote table give the same 63,382 votes with different denominators. Preserved each share.

Corrected two 2013 Italian Chamber results. MAIE and USEI won two and one overseas seats respectively. Their percentages refer to the overseas vote. Updated six New Zealand parties using the [Electoral Commission’s December recount](https://electionresults.govt.nz/electionresults_2026/index.html). Retained earlier source URLs. Other existing seat and vote counts are unchanged.

Historical shares use published percentages or party votes divided by valid votes. UK figures are national, Ireland uses valid first preferences and Spain includes blank ballots. See the [Spanish Interior Ministry tables](https://www.interior.gob.es/opencms/pdf/archivos-y-documentacion/documentacion-y-publicaciones/publicaciones-descargables/elecciones-y-partidos-politicos/Las_elecciones_generales_en_Espana_1977-2016_126170281.pdf#page=43), [June 1927 Irish returns](https://www.tcd.ie/Political_Science/about/people/michael_gallagher/IrishElections1922to1944WithCovers.pdf#page=97) and [1951 Irish totals](https://www.poliwave.com/ie/gen/elections/1951). Left Príncipe’s 2026 percentages blank because turnout alone does not establish valid votes.

Polish Sejm candidate totals within lists are separate from coalition totals. Mauritania uses mixed national list votes and overall seats. Gabon and France use first-round votes. Bulgaria uses the Central Election Commission’s party and coalition percentages. Taiwan, New Zealand and Japan use list votes. Swiss totals are equivalent voters. Liechtenstein, Monaco, Guam and Honduras can count multiple marks per voter. Dutch Senate votes are weighted. Zambia’s August snapshot covers 224 constituency seats and 40 proportional seats. It excludes later returns and unelected members.

Left ambiguous joint lists and conflicting identities for review, including the Free Georgia and Gakharia for Georgia names. Did not infer party votes from seat shares, presidential votes or rounded percentages.

## International membership categories and parliamentary profiles, 26 December 2026

Checked 229 direct directory entries against existing labels and confirmed each source and role on the loaded profile. The initial unit run caught that rosterLinks requires workbook reference IDs. Stored the directory observations in sourced relationships instead, preserving all workbook records. A current directory role qualifies the generic membership implied by a label. Added a regression test for observers and members. The final unit run passed all 290 tests and the Pages build succeeded.

Reviewed Senegal's AKS electoral coalition separately from the later party and retained the old abbreviation as an alias. Guam's Republican leadership page and officer list distinguish Shawn Gumataotao from national committeeman Juan Carlos Benitez. Kept Malawi's launch-only dates out of founding fields. Chile's November Servel register still includes Evópoli after the February dissolution order. PTR continued political activity despite losing registration.

Next membership checks include sr-abop's [reported minimum](https://www.srherald.com/suriname/2025/03/29/brunswijk-er-is-geen-onrust-binnen-de-abop/) in March 2025 and sr-ndp's [2015 electoral filing](https://chs.gov.sr/wp-content/uploads/2024/02/04_verslag_chs_verkiezingen_25_mei_2015_coronie.pdf#page=16). Seek newer figures for st-mlstp, za-vfplus, in-aap, ph-akbayan and sg-pap. MK's intake and BNG's membership growth cannot establish totals.

All nine offline browser suites passed with isolated profiles. Other sessions continued editing the shared catalog during the run. Verified the profile changes by field against the previous revision and kept concurrent edits out of this batch.

## Nordic party and election records, 26 December 2026

Updated 214 source records across the five Nordic states, Åland, the Faroe Islands and Greenland. Added European Parliament and island election histories, completed vote counts, clarified leadership and historical names, and restricted Árja to Norway’s Sámi Parliament. The net increase is 458 result rows and 604 rows with vote counts, including observations shared across catalogs.

The Nordic regression tests use the merged catalog to check seats, source links and votes. They separate Danish constituency results from island legislatures. Historical minor lists, municipal elections and unresolved profile fields are tracked in COVERAGE.md.

## International directory audit, 26 December 2026

Reviewed all 201 registry profiles and added 38 sourced fields to 31 organizations. Added 237 relationship records across 230 parties, covering seven international and Nordic groups. Preserved domestic status and distinguished observer, consultative, associate, suspended and historical ties. Added regression checks for these distinctions and the four Nordic lists.

Run `node scripts/international-coverage.mjs` to list missing registry fields, distinct linked parties and IDs with labels alone. This checks the merged offline catalog. It cannot certify completeness against external directories. See [coverage](COVERAGE.md#international-directory-audit-26-december-2026) for the outstanding checks.

## Founding dates, locations and party histories, 26 December 2026

Verified all new fields in the loaded catalog, including the curated Spanish IU record that otherwise masks the date in the base file. Checked every changed field against the previous revision. The first joint lists of Progressief Nederland and Repubblica Futura predate their constituent assemblies. Ecolo’s two founding meetings are recorded by location without choosing a single day.

Three previously recorded years changed. Lithuania’s National Alliance adopted its statutes in March 2020 after organizing in 2019. The Thai New Dimension Party received establishment approval in 2021. Papua New Guinea’s People’s Progress Party dates its founding caucus to November 1969. The alternative 1970 account is retained in its notes. PHILRECA’s date refers to the federation. The date for Malaysia’s PAS reflects adoption of the party name.

BDC is marked merged into Gabon’s UDB in 2026. The UPR merger is contested, so its status remains unchanged. Used only the corroborated year for UPR. The French UPR article for Romania supplies a link only. The Chamber’s chronology remains authoritative. Left BBB’s October launch and November incorporation distinct, and avoided assigning a predecessor congress date to Italy’s Lega.

Next directory checks

- Record full and observer categories from Liberal International’s [Asia](https://liberal-international.org/our-members/regions/asia/), [Africa](https://liberal-international.org/our-members/regions/africa/) and [Latin America](https://liberal-international.org/our-members/regions/latin-america/) directories. Review the [Socialist International roster](https://www.socialistinternational.org/about-us/members/) for consultative and observer roles.
- Check [COPPPAL](https://www.copppal.org/partidos-miembros/) for do-phd and [IDU](https://idu.org/members/) for ec-creo. The [ODCA list](https://www.odca.org.mx/organismos/) naming tt-unc needs newer corroboration. Do not transfer the [IPA entry](https://ipa-aip.org/members/) for Unified Socialist to np-ncp without evidence. Check jp-cdp’s regional source and [CALD observer status](https://cald.org/news-articles/japans-main-opposition-party-joins-cald-as-observer/).

## Parliamentary platforms and membership, 26 December 2026

Compared all altered records with the prior revision. Kept existing tags, aliases and founders and checked the additions in the loaded catalog. Platform tags describe stated principles or policy priorities from party statutes, reports and election programs. No left–right placement was inferred. The founding organizations of coalitions are distinct from their current membership.

The Swiss FDP estimate is the party’s own approximate figure. Republik questioned earlier membership reporting. The Romanian PSD and Macedonian Levica counts are lower bounds from party statements. Levica cites membership forms on file. The four Papua New Guinea figures come from the 2021 party seminar and have different definitions, including members in arrears for Our Development Party.

Next checks

- Review article links for [Romanian UPR](https://fr.wikipedia.org/wiki/Unis_pour_la_Roumanie), [MVDP](https://fr.wikipedia.org/wiki/Mouvement_vert_pour_le_d%C3%A9veloppement_de_Principe) and [UMPP](https://fr.wikipedia.org/wiki/Union_pour_le_progr%C3%A8s_et_le_changement_de_Principe). Retain the Romanian Chamber’s documented name-change date over the conflicting article.
- Check finer founding dates in [Grenada](https://ndcgrenada.org/documents/NDC_Original_Constitution.pdf#page=4), [Jamaica](https://nlj.gov.jm/project/rt-hon-norman-washington-manley-1893-1969/), [Suriname’s VHP](https://vhp.sr/over-vhp) and [NPS](https://rechtspraak.sr/sru-k1-2020-36/), [Trinidad and Tobago](https://newsday.co.tt/2026/01/25/pnm-to-honour-stalwarts-at-70th-anniversary-celebration/) and [Saint Lucia](https://voteslp.lc/index.php/about-slp/about).
- Review the [Papua New Guinea seminar](https://pngnri.org/images/Publications/PPPSS_Proceedings_Report.pdf) for pg-pangu, pg-pp, pg-ulp and pg-ppp. Resolve the 1969 and 1970 accounts for pg-ppp. Check [PHILRECA’s organizational origin](https://www.ikot.ph/nea-consultant-appointed-new-gm-philreca/) separately from electoral participation and review [the New Dimension Party’s 2021 approval](https://www.matichon.co.th/weekly/hot-news/article_414226).

## Parliamentary vote records and founding histories, 26 December 2026

Compared all 13,369 existing results in the four edited catalogs against the prior revision. Dates, seat counts and election identities are unchanged. Checked all 165 vote totals and all 27 founding fields in the loaded catalog. Japan uses the nationwide proportional column in the 2025 House of Councillors report. Bhutan’s primary and general rounds are separate. Rodrigues uses island-wide list votes alongside combined seats.

Left São Tomé and Príncipe’s disputed MCIPS total and the Thai Progress Party’s 2023 seat discrepancy unresolved. The Finnish Centre entry records both predecessor locations. The Icelandic Social Democratic Alliance entry names its electoral alliance members. Founding lists can be partial. Separate the Albanian electoral alliance epm-al-nsb from the movement al-shqiperia-behet when checking websites. The British crossbench website still names an earlier convenor.

Next sources to check

- Verify websites for [Kerala Congress](https://www.keralacongress.org.in/public/about), [Apna Dal (Soneylal)](https://apnadal.in/join), [AJSU](https://ajsuparty.in/) and [Creemos Colombia](https://creemoscolombia.org/). Avoid the gambling redirect on the former Bharat Adivasi Party domain.
- Review stated principles in the [Kenyan UDP platform](https://uniteddemocraticparty.co.ke/), [NAP-K annual report](https://www.agenda.or.ke/NAP-K.pdf#page=13), [Primero los Salteños platform](https://www.electoral.gob.ar/nuevo/paginas/pdf/plataformas/2025/GENERALES/17%20501%20-%20Plataforma.pdf#page=1), [APB Súmate statutes](https://web.oep.org.bo/wp-content/uploads/2024/12/ESTATUTO_ORGANICO_-APB_SUMATE.pdf#page=5) and [MAS-IPSP program](https://web.oep.org.bo/wp-content/uploads/2025/05/PROGRAMA-DE-GOBIERNO-MAS-IPSP.pdf#page=2).

## Parliamentary ballots and party origins, 26 December 2026

Checked the loaded profiles and matched all 171 vote totals to election dates, percentages and seats. Used party-list ballots in Mongolia and Thailand and national lists in Andorra. Thai shares use 35,030,579 valid list votes. The 22 represented parties account for 500 seats at the election, including 58 for Kla Tham. The later parliamentary snapshot remains separate. Two identical th-nop observations carry the same result.

Reconciled the final A Coruña seat between PSOE and BNG and the Dominican PLD’s 13 deputies with the chamber records. Preserved New Zealand National’s October 2023 election result separately from the later Port Waikato by-election. Retained existing coalition identities, including the shared Costa Rican Agenda Ciudadana observation under Acción Ciudadana. Do not add these together.

Hagamos and Futuro lost registration as Jalisco parties in November 2024. Both are inactive and restricted to MX-JAL. No dissolution date was inferred. The membership check rejected pre-2021 data, so older Australian Greens and Opportunities Party figures remain in dated source notes.

Next checks

- Reconcile [Latvia’s official percentages](https://cvk.lv/saeima-2026-rezultati) with the different denominator for valid party votes. Review Dominican PPG and PRI Senate seats separately from the Chamber. Check duplicate Costa Rican Unidos Podemos records before adding votes.
- Check [Bhutan](https://www.bbs.bt/197486/), [Maldives](https://electionindex.org/election/maldives-legislative-2024/majlis) and [Nepal](https://generalelection.ekantipur.com/samanupatik?lng=nep) totals. Verify the seven zero-seat Thai lists against the election commission.
- Check [2021 Cabo Verde](https://expressodasilhas.cv/politica/2021/04/30/cne-confirma-maioria-absoluta-do-mpd/74556) and [Rodrigues island lists](https://electoral.govmu.org/oec/?page_id=1646). São Tomé and Príncipe’s 2026 MCIPS total differs by two votes across transcriptions. Gambia’s GANU entry needs independent evidence.

## Party lists, organizations and membership, 26 December 2026

Matched 113 election totals to 103 profiles. The 2022 and 2026 Danish elections overlap. Poland uses electoral lists, including United Right under pl-pis, without attributing the total to constituent parties. Used official New Zealand party votes where seats and shares matched. National's 48 election seats differ from the 49 in the catalog. Left its result and the two small parties with differently rounded percentages for review.

An independent check against Taiwan’s Central Election Commission found six discrepancies in a secondary table. Used official totals for 13 lists and corrected the shares for tw-obasan, tw-gpt, tw-tsp and tw-pfp. The three largest parties retain combined seats. Suriname’s 14 lists reconciled to 273,444 votes and 51 seats.

VPDP’s 2011 founding year comes from a secondary source. IPU confirms a seat by 2012, ruling out 2016. Replaced the LPGMA domain showing gambling content with the campaign page listed by COMELEC. Kept the archived People’s Reform Party page as evidence. NRPUP decentralization and anti-corruption tags describe policy research themes.

Next checks include current Jalisco status and scope for mx-futuro and mx-hagamos before using the 2023 IEPC rolls, and independent verification of the bw-bcp count. Excluded the contested ug-upc estimate, a 2020 ls-dc office caption and the FPJ foundation chair as evidence of party leadership. Liberia’s MOVEE has conflicting office and leadership reports.

Follow-up sources for the next pass

- Check the [Port Waikato by-election](https://elections.nz/media-and-news/2023/port-waikato) and [October results](https://electionresults.govt.nz/electionresults_2023/) when separating National’s 48 general election seats from its later 49. Check historical membership for [au-greens](https://greens.org.au/sites/default/files/2020-04/2020Leadership-Plebiscite-Questions-and-Arguments.pdf#page=1) and [nz-top](https://thespinoff.co.nz/politics/12-08-2019/top-powers-up-on-an-oily-rag-after-the-post-gareth-civil-war).
- Review the [Botswana Gazette report](https://www.thegazette.news/wp-content/uploads/2023/07/20-JUL-23.pdf#page=9) as a dated lower bound for bw-bcp and confirm bw-ap headquarters against the [party constitution](https://www.ap.org.bw/wp-content/uploads/2024/11/ALLIANCE-FOR-PROGRESSIVES-CONSTITUTION-27.10.2017.pdf#page=9).
- Check [Jalisco registration loss](https://www2.iepcjalisco.org.mx/proceso-electoral-2024/2024/11/27/aprueba-iepc-jalisco-perdida-de-registro-de-los-partidos-politicos-hagamos-y-futuro/) separately from liquidation or dissolution. Compare the [local Humanista registration](https://www.iepcjalisco.org.mx/sites/default/files/sesiones-de-consejo/consejo%20general/2026-10-30/10iepc-acg-064-2026.pdf#page=9) with federal records before adding an organization.

## Parliamentary vote totals and party registers, 26 December 2026

Matched totals to election and chamber, using German second votes, Lithuanian party lists, Malta first preferences and Romania's Chamber of Deputies. Restored all eight totals identified in the preceding batch in the curated records the editor reads. Checked the loaded catalog against the source rows and compared all 18,784 result observations for changes to seats and vote shares.

Used dated leadership and locality evidence from party registers and other cited sources. Left disputed leadership and older office details for cv-psd and gh-lpg out. Kept the Tamil Progressive Alliance information with its coalition record.

Next checks for seated parties

- Match ar-justicia-social-federal against [Argentina’s Senate bloc roster](https://www.senado.gob.ar/senadores/listados/agrupados-por-bloques). Keep Independencia separate across the two chambers.
- Check zm-national-reconciliation-party-for-unity- against [the party’s stated priorities](https://nrpup.org/about), lr-cpp against [the court record of the original alliance](https://judiciary.gov.lr/wp-content/uploads/2022/06/UP-ALP-vs.-CPP-NEC.pdf) and lr-ltp against [Liberia’s office inspection](https://www.necliberia.org/others.php?e49c7921cb156014099756961908d03f94e3584c=MTk2NQ%3D%3D). Compare sn-and-ci-koolute with [Senegal’s ballot names](https://dge.sn/wp-content/uploads/2025/05/Resultats-des-elections-legislatives-anticipees-2024.pdf#page=2).
- Check ph-list-malasakit-bayanihan against [the organization’s mission](https://malasakitatbayanihan.com/) and sb-u4c against [the registration notice](https://solomons.gov.sb/wp-content/uploads/2023/12/ADVERTISEMENT-FOR-REGISTRATION.pdf#page=1). Review ph-list-lpgma for unrelated gambling content on the linked site. Distinguish the parliamentary wing from the presidency for [sb-kadere](https://www.solomonstarnews.com/consolidating-numbers/).

## Parliamentary records and profile research, 26 December 2026

Matched votes to the same national election date, seat count and any recorded vote share. Kept Norwegian Sámi and European Parliament results separate. Ireland uses first preferences. Alliance and constituent results should not be added together. The eight totals hidden by curated records belong to fi-vas, no-sv, no-r, is-j, pt-be, be-pvda-ptb, nl-sp and at-kpo.

Added sources for Senegalese and Bosnian policy priorities, Malagasy political organizations, Argentine campaign offices, Philippine party lists and the Romanian UPR parliamentary group. The Chamber dates the UPR name change to May, following the February announcement. Excluded unsupported personal and coalition websites.

## Parliamentary votes and membership rolls, 26 December 2026

Matched existing results by party, election year, seat count and any recorded vote share. Compared all 18,350 results in the six affected datasets with the preceding revision. Only missing vote totals and shares changed in the results. Japan uses proportional votes and the Philippines uses district votes in this pass. Botswana's UDC total includes member-party votes and should not be added to them.

Checked membership figures against the editor catalog. The Peruvian rolls count eligible party members, excluding ineligible members and avoiding combined alliance totals. German and British caucus counts describe the group at the reported date. They do not update current seats. Unverified targets and turnout were excluded.

## Parliamentary profile gaps, 26 December 2026

Reviewed parliamentary records first, then extended coverage to smaller parties listed in the same sources. Election registers in Sri Lanka, Pakistan, India and the Dominican Republic provide office locations. Philippine campaign links come from the 2025 COMELEC register. The Canadian Senate debate of 27 November 2024 identifies all eleven original members of the Canadian Senators Group. Parliamentary group founders refer to the formation of that group. Earlier organizations and later registrations can have different dates.

Added leaders, issue priorities, ballot aliases, links and formation details. Excluded sites now hosting unrelated material and disputed dates. Kept the Crossbench Office location without assigning the Crossbenchers a founding year or ideology. The Armenian New Era Party formed in September 2024 and registered in 2025. All 195 IDs resolved in the editor catalog.

## Parliamentary profiles and Nordic Council groups, 26 December 2026

Matched 48 Philippine party-list organizations to the COMELEC ballot. Added results for 35 lists in 2022 and 20 in 2019, retaining subsequent results. Checked percentages against 36,416,604 and 27,884,790 valid party-list votes respectively. Added votes to existing results for 12 Senegalese and ten Liberian lists without changing seats. The Guatemalan register supplies party offices and secretaries-general. The Dominican PSC retains both earlier names. Conflicting foundation dates for the Dominican APD and Malawi Freedom Party remain unresolved.

Added 30 Centre Group memberships from the group directory and 18 Social Democrat, Conservative and Nordic Freedom links from the Nordic Council's 2024 report. Left inheritance disabled. Kept dated party claims, estimates and lower bounds distinct from unqualified membership totals. Sources are linked from the affected profiles. Replayed the catalog updates against the newer upstream party registers and founder research.

## Party types, article links and dates, 26 December 2026

Matched unique Wikidata IDs against an existing Wikipedia title on the same item. Added a party category only where the sole instance claim and the English name both indicate a party, screening for alliance and list names. Appended English or local-language articles after existing links. For dates, required a single unqualified Gregorian day matching the recorded year. The source on each row links to the Wikidata revision used. Status, activity evidence and parliamentary totals are unchanged.

## 2026-12-25 Significant parties, sixth round

- Searched news for the founders of active parties. Added 29 founder lists.
- The last searches found little. What is left is in COVERAGE.md.

## More party registers for NATO, OECD and EU countries, 25 December 2026

Filled about 190 empty fields and added 6 Turkish logos. The sources are the party registers of France, Czechia, Slovakia, Turkey, Croatia, Latvia, Estonia, Slovenia, Australia and Romania, and the imprint, contact or leadership pages of the parties. Headquarters are given as a city only, because many small parties are registered at a private address.

Dates from a register were used only where the year agrees with the record or it had none. Registered parties that share a name with an ended party were left out. Yeni Türkiye Partisi (`tr-conservative-ascension-party`) now has Engin Yılmaz as leader, as in the Turkish register. The record behind the Restart Coalition no longer links to a news article as its website.

## 2026-12-25 Significant parties, fifth round

- Read party websites and searched news for missing founders and headquarters of active parties. Added 34 founder lists and 6 headquarters.
- What is left is in COVERAGE.md.

## 2026-12-25 Significant parties, fourth round

- Searched news for the active parties that still had no leader or logo. Added 14 leaders and 3 logos: `cd-frn`, `ir-anro` (replaces a generated emblem) and `ir-iran-national-council`.
- The searches now rarely find anything. What is left is in COVERAGE.md.

## Party registers and party websites for NATO, OECD and EU countries, 25 December 2026

Filled about 120 fields from the registers of Germany, Norway, Ireland and Canada, the parties' own websites and local press, starting with the parties that hold seats. Fourteen Canadian provincial parties now have a leader and headquarters and count as active. The United Party of Canada is now the Reforge Party, as in the Elections Canada register, under the same ID. Uniti per Alessandra Todde shows its ballot symbol instead of a wordmark.

Twenty entries used a news article, a list or a register page as their website. Those links moved to the sources. L'Après and Drito now link to their own sites; L'Après had linked to a charity of the same name.

Registered dates of state and city branches of the Pirate Party of Germany were left out, because the register gives the date of the federal party. The United Kingdom register gives registration dates, not founding dates, so it was not used. `scripts/keep-details.mjs` now keeps values sourced from registers and party websites when a data file is rebuilt.

## 2026-12-25 Significant parties, third round

- Read official party registers and party federation pages. Added 46 leaders and 12 headquarters, 14 of the leaders for smaller parties on the same registers.
- `ls-lpc`: the leader is now Moipone Piet, as in the register of the Independent Electoral Commission of Lesotho.
- Philippine leaders are the president or chairperson who signed the certificate of nomination in September or October 2024, so `leaderAsOf` holds that date.

## 2026-12-25 Significant parties, second round

- Filled empty fields of active parties: 70 founder lists, 34 headquarters and 23 leaders. Founders come from biographies on Wikipedia, each read for the sentence that says so. Leaders and headquarters come from official party registers (Jordan, Republic of the Congo, Thailand, Kenya) and news reports.
- **Jordan**: `jo-mubadara` is new. It replaces Eradah and Taqadum, which merged on 14 October 2025. The Islamic Action Front is now the Umma Party, its name since April 2026. Six leaders were out of date and now follow the register of the election commission: `jo-iaf`, `jo-ncp`, `jo-num`, `jo-jcdp`, `jo-jcp`, `jo-wihda`.
- Added 5 logos: `jo-mubadara`, `bw-rap`, `th-fair`, `th-nspp`, `th-tpp`. The three Thai ones replace generated emblems.

## Further membership research, 25 December 2026

Filled 39 previously blank active profiles in 21 countries, starting with parliamentary parties in democracies. Retained the latest figure located for each profile dated from 2021 onward. Sources include party accounts, annual reports, internal membership rolls and interviews in local languages. Existing counts and activity evidence are unchanged.

PATT’s 2025 management report on page 8 and contribution table on page 5 agree on 705 membership cards. The introductory note in the latter document mistakenly repeats the euro amount as a member count. In Germany the party executive’s report identifies Die Linke’s internal caucuses separately from similarly named independent parties.

## Party database result count

Searches and filters now label the number of matching parties in the header. The page range includes the full matching count. Browser checks cover pagination, empty results and reset.

## Independent party rows outside election sorting, 25 December 2026

Only Election result groups parties under hosts. Name, Membership, Frequently used and Latest contact sort individual rows. Searching in these views includes only matching records.

## Membership sources for parliamentary parties, 25 December 2026

Prioritized active parliamentary parties in democracies and added the latest post-2020 membership figure found for 70 previously blank profiles across 23 countries. Checked the dates of the counts in the original language, including the distinction between all members and dues payers in Finland and the 2018 chart in Luxembourg’s 2023 fact sheet. Excluded the latter. Moldova’s public register supplied ten dated party declarations. Paraguay’s election authority and local reporting document the affiliation rolls.

Verified the counts, dates, qualifiers and source links against the merged catalog and checked each changed profile against the previous version. Existing membership entries and identifiers are unchanged.

## 2026-12-25 Browser verification and organization nesting

The party picker now uses status to decide whether an organization can appear under its host. Profile information still helps rank the list. A focused test covers three levels of profile completeness, a hidden parent, an independent ally, a defunct wing and a group holding territory. The browser test checks the actual row depths in Sudan.

The [browser runner](tests/run-browser.mjs) limits concurrency to two suites. The organization suite checks one country per browser command across three successive profiles. Startup waits for a debugging page and a rendered workspace. Reloads also require a new document. The runner reports each failure and finishes the queue without retrying suites. See the [verification guide](docs/development.md#browser-checks) for serial runs and diagnostics.

Tracing a single failed IndexedDB write showed that the longer error message resized the map. The layout adjustment triggered another save, clearing the error. A layout change could also start a second write before the first one settled. The editor now saves a pending layout change only after a successful write and keeps the updated view in memory for **Retry save** if that write fails. The browser regression checks a sustained quota failure and a single failed write across resizes, including the saved value before and after each retry.

Two consecutive default runs of `npm run test:browser` passed all nine suites without retries. A focused Chromium check also repeated both failure and recovery scenarios six times. The per-country organization commands completed even when the suite as a whole took almost ten minutes.

## Parliamentary membership research, 25 December 2026

Checked active profiles with missing counts, starting with parties linked to seats in the current national chambers. Added 61 dated membership records across 21 countries, including 45 parliamentary parties. Each has one source link and the latest post-2020 figure located. The sources include Slovak annual filings, Kenyan audited party reports, party announcements and local-language reporting. Checked the new counts and citations against the merged catalog.

## 2026-12-25 Party list membership

Added reported member counts to party rows. Sort & filter → Membership ranks individual parties from largest to smallest across profile tiers and families. Missing reports appear last. The browser test checks the displayed counts and order against the German catalog.

## 2026-12-25 Documentation guide and worked examples

Expanded the [README](README.md) with a first map, local setup, a guide to all eight geographic views and an index of the research files. Added guides for [editing](docs/editor.md), [exports and recovery](docs/exports-and-backups.md), [the party database](docs/party-database.md) and [development](docs/development.md).

The Germany and Bavaria example connects a national default and a regional exception to their saved IDs, territory rows and selected-party records. Documented how backup conflicts are resolved, why catalog totals differ and which data operations write files. Corrected the new-map border default and clarified the Europe-only color mode. No application or data changes are part of this documentation update.

## Multilingual profile review, 25 December 2026

Compared linked articles across languages, retained revision links and attribution, and recorded 18 ideology reviews. Checked the seven profile datasets against the prior catalog for stable IDs, unchanged existing values and preserved citations. Regenerated the catalog and ideology reports. The [coverage log](COVERAGE.md) lists the remaining field gaps.

Nine activity checks use the [Thai Election Commission register](https://party.ect.go.th/party-info). Three checks use [Tonga's 2025 election](https://en.wikipedia.org/wiki/2025_Tongan_general_election), [Kyrgyzstan's election commission](https://shailoo.gov.kg/ru/news/8350/) and [South African municipal results](https://www.sanews.gov.za/south-africa/iec-gazettes-names-councillors-elected-2026-local-government-polls). Only Yntymak nominated candidates in the Kyrgyz election. Candidate affiliations alone did not establish participation by other parties.

The remaining checks use the dated Perfil report already attached to La Cámpora, [Gerakan Rakyat’s founding meeting](https://gerakanrakyat.org/2026/01/18/gerakan-rakyat-resmi-mendirikan-partai-sahrin-hamid-ditetapkan-sebagai-ketua-umum/) and the [Davao City candidate list](https://www.comelec.gov.ph/php-tpls-attachments/2025NLE/COC_2025NLE/CLC2025_R11/DAVAODELSUR_DAVAOCITY.pdf#page=2) for Hugpong ng Pagbabago.

## Party list ties, 25 December 2026

Ranked party lists break ties by reported membership, largest first, before profile score and name. Alphabetical sorting and family grouping stay unchanged.

## 2026-12-25 Further membership research

Added 110 membership figures to previously blank active records. Checked party publications, local-language reports and election authority records. Matched branches to their own counts and excluded election participation, applications, recruitment targets and undated claims. Kept each figure with its reporting date and source. No prior counts, statuses, IDs, geography or other profile fields changed.

Verified the merged counts and citations against the additions. See [coverage](COVERAGE.md#additional-active-organization-membership-25-december-2026) for the remaining gaps and the secondary source used for Guatemala.

## 2026-12-25 Registry and profile checks

Updated 247 profiles. Added 113 headquarters, 54 founder lists, 21 websites, 21 positions, 15 founding dates and five Wikipedia links. Checked Wikidata identities against linked articles or names and recorded revision URLs with CC0 attribution. Excluded time-limited and ambiguous officeholders. Retained existing citations and kept registration separate from formation.

Checked the Fiji, Jordan and Maldives registers. Recorded one dissolution, seven dated Maldivian membership totals and the PNF president. Added programme evidence for five organizations, including the Tokyo Seikatsusha Network and Ireland's United People. Regenerated the catalog and ideology reports. See [coverage](COVERAGE.md#registry-and-profile-checks-25-december-2026) for the outstanding fields, ambiguous names and website exclusions.

## 2026-12-25 Europe-only EP colors

The toolbar, command search and Map settings offer EP group colors only in Europe. Leaving Europe with EP colors selected or loading a non-European map with that setting restores Party colors.

## 2026-12-25 Membership figures

Compared dated membership statements, linked local-language infoboxes and published registries. Kept one post-2020 figure per organization, marked estimates, lower bounds and claims where identified, and removed outdated counts from both base records and European profiles. Retained existing source links for other fields. Shared national totals were excluded from branch matches. No activity decisions changed.

The infobox importer now checks the reporting year, skips voter-roll and disputed figures, and can replace a count from an earlier year. Rebuilds retain membership citations. Tests cover the cutoff, voter registration and duplicate counts. See [coverage](COVERAGE.md#organization-membership-25-december-2026) for outstanding gaps.

## 2026-12-25 Regional map views

Added Africa, Asia, Oceania and MENA to the region picker and saved maps. The sidebar and map share membership rules. Asia and Oceania bring both sides of the date line together in both projections. See [geography](docs/geography.md) for overlaps and limits.

## 2026-12-25 Profile evidence and leadership

- Added source links to 41 previously uncited active catalog profiles and both main-file entries flagged by the last import. Preserved previous evidence and manual decisions.
- Filled 290 missing activity dates from positive seat counts in linked chamber snapshots or dated, sourced election results. Excluded lapsed chambers, the Iraqi national election reconstruction as a current roster, and ambiguous joint-ticket results from the election fallback.
- Added 46 named leadership entries from linked PPDB records and additional leadership, founder and website details from individual sources. Retained the original directory records, identifiers, statuses, geography and artwork.
- Regenerated the catalog report. See [coverage](COVERAGE.md#profile-evidence-25-december-2026) for the remaining identity, date and field gaps.

## 2026-12-25 Export options

Grouped downloads by purpose and added format guidance, HD and social sizes, and adjustable JPEG, WebP and PDF quality. Territory CSV, JSON and Markdown can skip unpicked areas. PDF remains a single raster page.

## 2026-12-25 Full-screen party database

Open Party database for a paginated table. Click a heading to cycle through ascending, descending and unsorted, or Shift-click to add a secondary sort. Columns lets you find, toggle and reorder fields. Filters supports all or any rules, including hidden fields, numeric bounds, text, list membership and missing values. Settings are retained per collection until page reload. Open a row to inspect the full record or access its profile. Manage parties opens the existing editor and review tools.

## 2026-12-25 Party list ordering

- Break ties in election, usage and contact sorting by counting ideology, website, Wikipedia and logo once each, then by name. Keep explicit name sorting alphabetical within each group.
- After worldwide parties, list profiles with only one or two distinct ideologies, then profiles missing all four fields. Keep family nesting within those groups. Exact searches still prioritize the requested name.

## 2026-12-25 Party labels in small territories

- Measured and centered text-only party markers inside the available land area. The abbreviation and any accompanying title scale together and share the territory clip. Fitted logos that fail to load also resize their fallback text.
- Added browser checks for long abbreviations in Gibraltar, Monaco and Germany at overview and high zoom, including a map with logos disabled and country names enabled.

## 2026-12-25 Preserve saved party identities during imports

- Replayed the local snapshots in isolation. The earlier importer would have dropped 105 published IDs and left another 22 aliases unresolved. A pending row could shadow a reviewed decision, and the original seed and parliament rosters could restore superseded data.
- Preserved published status, profile fields, missing fields, scope, source details and merge order. The rebuild now resolves aliases before admitting seed IDs and checks the combined editor catalog for lost or redirected IDs before writing. It consolidated the old `bg-volya` review entry and kept its earlier name and citation. No published IDs were added or removed.
- Separated [generated import tables](data/IMPORT-COVERAGE.md) from [maintained coverage notes](COVERAGE.md#party-importer-25-december-2026). Added `npm run update:parties -- --dry-run` and documented the inputs, reports, warning categories and recovery procedure in the [maintenance guide](docs/data-maintenance.md#rebuild-the-main-catalog).
- Added [regressions](tests/import.test.mjs) for deleted fields, inactive and restricted parties, alias collisions, stale review records, parliamentary corrections, byte-for-byte note preservation and pre-write failures. The full replay exercises two imports in a temporary directory and compares IDs and selection eligibility through the editor catalog.

## 2026-12-25 Integration of #52 and #53

- Preserved both Italian logo entries (`it-dp` and `it-ds`) and both sets of research notes. Regenerated the catalog coverage and ideology review after the two duplicate party records became supplements.
- A full North American rebuild now keeps the 178 records maintained outside the generator. Gauche socialiste remains a supplement to `ca-qs-gs`. The generator takes a replacement only when its verification date is newer and keeps the existing activity status because the generator defaults to active.
- Regression tests compare the rebuilt catalog with all 668 stored records and exercise an update with an older source and election result.

## 2026-12-25 NATO, OECD and EU countries

- **Scope**: every party, alliance and caucus of the 46 countries in NATO, the OECD or the EU, except the communist parties, which are filled separately. Ideologies were not changed.
- Added **6,613 election results** to 1,624 party records from the election tables of their Wikipedia articles. The tables for Ireland in 2016, Canada in 1900, 1917 and 1940, and Mexico in 2024 could not be read reliably and were left out.
- **Fields**: about 740 leaders, 610 headquarters, 390 founder lists, 310 positions, 250 websites, 780 more exact founding dates and 280 end dates. They come from Wikipedia in about 50 languages, Wikidata and the parties' own websites, and each names its source. A website was added only after it was opened and showed the party. Party leaders carry the date they were checked.
- Of the **60 parties now marked as ended**, 39 were previously active, 19 uncertain and two unverified. 232 headquarters were street addresses, country names or template text. Prince Edward Island's Island Party and Colombia's Fair and Free Party were each listed twice.
- **Logos**: 118 more, each looked at before adding. Posters, portraits, flags and other parties' logos were rejected.
- **Scripts**: `scripts/build-north-america.mjs` and `scripts/keep-details.mjs` keep researched fields when the catalogs are rebuilt.

## 2026-12-25 Ideology review, eighth part

- **New sources**: 37 organizations got sourced labels, from their own sites, programmes, news, encyclopedias and party studies. They include Left communism for four small groups, Dalit interests for `in-hams`, Self-determination for `in-aip`, and Secularism and Decentralization for `sd-srf` and `sd-slm-tc`, which signed the charter of the Sudan Founding Alliance.
- **Removed**: labels of 36 organizations that a web search did not confirm, such as Conservatism for four Macau associations, and "Non-partisan" on four entries for assemblies without parties, because it is not an ideology. All are in [the list of removals](docs/ideology-removals.md).
- **Kept**: labels of `vg-pu` and `bt-bhutan-national-party` that come from the Party Database (PPDB).
- **Searched without a result**: small parties in Papua New Guinea, Solomon Islands, Saint Martin, Kenya, Gambia, Malawi and Mauritania, better-known parties with seats in Zambia, Kiribati, Vanuatu, Tunisia, Guinea, Lesotho and the Cook Islands, and most revolutionary groups known only from a list of members.

## 2026-12-25 More data and logos for communist parties

- **Scope**: 1,999 records in `data/` and `web/` whose name or ideology is communist, current and ended, in every country.
- **Fields**: filled only where empty, from the infoboxes of Wikipedia in every language and from Wikidata, each with the version read. Leaders 206, headquarters 164, founders 87, abbreviations 36, positions 23, membership 22, dissolution years 11, founding years 9. Two alliances defined in code also got theirs in `web/alliance-details.js`.
- **Values left out**: leaders who died or left long ago in groups that still exist, places that are only a country or "illegal", and names that contradict the group's history.
- **Links**: 33 websites, each opened first, 21 Wikidata items and 24 sets of Wikipedia articles. Two wrong websites were removed (`mx-pos`, `cy-workers-democracy`).
- **Logos**: 94 records. Every image was looked at. 32 of them are sections without a logo of their own that show the logo of their international, credited as such in `data/logo-index.json`. This was Claude's choice.
- **Names**: `kz-qkp`, `kg-communist-party-of-kirghizia` and `ru-ovr` had the word "nativename" as their native name.
- `COVERAGE.md` lists what is still missing.

## 2026-12-25 Ended parties, third search

- **Filled**: about 55 ended parties gained leaders or founders. Most come from other Wikipedia articles that mention the party, such as the biography of its leader, and each cites the revision used. The others come from newspapers, Human Rights Watch and Ukrainian and Dominican news sites.
- **Logos**: 24 more. 21 are cropped from official ballot papers of Burkina Faso (2012), Mali and Niger (2009), shown by the [University of Florida](https://tsep.africa.ufl.edu/the-ballot/). They are small, between 40 and 160 pixels wide. Two Moroccan ones come from a dictionary of the Konrad Adenauer Foundation, and `ru-rodina-2003` shows its flag from Flags of the World.
- **Duplicate removed**: `ne-peace-justice-progress` was the same party as `ne-pjp`, which now has the correct name, Peace, Justice, Progress, and its leader Salou Djibo.
- **Last download attempt**: Wikimedia gave three of the held-back small files, and `id-ipki` and `is-liberal-party` now show theirs. 34 parties are still waiting for one and show initials. No further attempt is planned.

## 2026-12-25 Significant parties outside NATO, the OECD and the EU

- Filled empty fields of 529 parties: 271 founders, 195 leaders, 166 headquarters, 37 positions, 23 abbreviations, 12 websites, 7 founding dates and 1 end date.
- Each value was read in the article text or infobox and chosen by hand. The source is the revision of the article, Wikidata, or a news page. Wikidata alone had vandalised and wrong values, so it was never copied by script.
- Added 20 logos from Wikipedia, Wikimedia Commons and Flags of the World. Each image was looked at first.
- `sy-snc` changed from active to defunct, because it agreed to dissolve in February 2025. It is the only existing value that changed.
- Ideologies were left alone. Remaining gaps are in `COVERAGE.md`.

## 2026-12-25 More data and logos for the listed parties

- Covers 3,594 parties in `data/listed-parties.json`. Parties in NATO, OECD and EU countries, communist parties and the most significant parties are handled in separate work.
- Filled about 1,900 empty fields from Wikidata, from Wikipedia articles in other languages and from the text of the English articles. The source is on each record.
- Found an article or Wikidata entry for 164 parties that were only named in a list.
- Added 136 logos from Wikipedia and Wikimedia Commons after looking at each image. National flags, coats of arms, photos, ballot symbols, unofficial drawings and other parties' logos were left out. 22 candidate files could not be downloaded because Wikimedia limited the requests, among them `am-citizen-s-decision`, `ma-socialist-party`, `md-people-s-movement-antimafia` and `ua-for-united-ukraine`.
- Added the logos of `sn-mrds` and `sn-fsd-bj` from [Senegalese ballot papers of 2012](https://tsep.africa.ufl.edu/the-ballot/senegal/).
- Linked 37 parties to their Party Database (PPDB) profile. `ar-unite-for-liberty-and-dignity` is now `uncertain`, because PPDB says it dissolved and Wikipedia says it is active.
- Merged three duplicates: `ci-liberty-and-democracy-for-the-republic` into `ci-lider`, `id-indonesian-islamic-ummah-party` into `id-pbr` and `id-new-indonesia-association-party` into `id-pkbib`. The old IDs still work.

## 2026-12-25 Ideology review, seventh part

- **New sources**: 136 more organizations show an ideology, so 3,957 of 18,423 still show none. Labels come from party websites and programmes (59 of 104 sites answered), reports and books. `mx-futuro` and `mx-hagamos` are Social democracy, from book chapters by their own members.
- **Name only**: most of the 136 show only a doctrine or interest that their own name states, such as a youth, Muslim, Dalit or Christian party. Every match was reviewed by hand. They have low confidence and a note. Names with only "workers", "left" or "Islamic" were left without a label.
- **Kept without a source**: 400 organizations, two fewer.
- **Websites removed**: `mx-hagamos` and `in-aihcp`, because both addresses now show gambling content.
- **Searched without a result**: parties in Guatemala, Benin, Ivory Coast, Kyrgyzstan, Mongolia, Mozambique, Zambia, Thailand and Senegal, and groups in Hong Kong, India and Eritrea.

## 2026-12-24 More auto-fill rules

- **New rules**: third largest, smallest in parliament, most left-wing and most right-wing in parliament, largest coalition partner, most members, by role, by founding period, and three more positions (Big tent, any left of centre, any right of centre). Roles and periods are the same as in the map's color modes.
- **Only parties with seats in parliament** limits every rule in the dialog, including Paint. The map menu and the ready-made maps ignore it.
- A range such as "centre-left to left" counts as left of centre. A range that spans both sides, Big tent and Syncretic have no side.
- An alliance and its own member party never count as each other's coalition partner.
- Membership figures cover 116 countries and come from different years.

## 2026-12-24 Ended parties, second search

- **Filled**: 148 ended parties gained 66 leaders, 52 founder lists, 41 headquarters, 12 positions and 29 election results. The English articles were read by eye, and other fields come from Wikipedia in other languages or Wikidata. Every record cites the revision used.
- **From the press and archives**: 19 more leaders and 2 founders that the Wikipedia articles of the parties do not name, from newspapers, Burmese election documents, a party database and other Wikipedia articles.
- **Corrected**: the leaders of `ng-unpp` (vandalism on Wikipedia) and `np-rjpn` were wrong, and `ba-croatian-coalition` ran two names together. `tw-china-democratic-socialist-party`, `ru-ovr`, `kh-human-rights-party` and `mm-rakhine-nationalities-development-party` showed template code as their native name.
- **Logos**: nine more, each looked at before adding.

## 2026-12-24 Ideology review, sixth part

- **New sources**: 878 more organizations show an ideology. Most were added from Wikipedia's country lists that day. Labels come from sentences in 299 articles, from the categories of 180 more where they fit the article's name or introduction, from studies by the [Konrad Adenauer Foundation](https://www.kas.de/documents/252038/253252/7_dokument_dok_pdf_51123_1.pdf/4c572892-7e5f-7cf4-6f87-63feefeb9969?version=1.0&t=1539648103543) and [Carnegie](https://carnegieendowment.org/research/2012/06/the-brave-new-world-of-libyas-elections?lang=en) for Libya, and from party programmes and news.
- **Name only**: 374 of the 878 show only a doctrine that their own name states, such as a socialist or green party known from a list. These claims have low confidence and a note. `withIdeologies` in `web/internationals.js` now shows a low-confidence claim when its basis is `self-declared`, and hides the others. This was Claude's choice.
- **Recorded but not shown**: 145 labels that only the categories of an article give.
- **Read, nothing stated**: 844 more organizations whose article names no ideology are in `nothingFound`.
- **Searched without a result**: small parties in Kenya, Papua New Guinea, Guinea, Madagascar, Venezuela, Azerbaijan and Denmark.

## 2026-12-24 Ideology review, fifth part

- **New sources**: 53 organizations got labels from a source read for them. Togolese parties come from a [2023 study](https://loeildafrique.tg/wp-content/uploads/2024/01/rapport-etude-des-partis-politiques-du-togo-itg-25-janvier-2024.pdf) that prints the ideology each party gave, Congolese parties from a [Konrad Adenauer Foundation study](https://www.kas.de/c/document_library/get_file?uuid=3924e17a-bc67-8746-ad5d-c8f7cc55fa04&groupid=252038) of their programmes, and Chadian parties from the [EISA directory of 2012](https://www.eisa.org/pdf/cha2012parties.pdf). The rest come from party websites, news and research articles.
- **Correction**: `tg-fdr` no longer shows Social democracy. The party calls itself centre-right with a social market economy.
- **Searched without a result**: small parties in Papua New Guinea, the British Virgin Islands, Saint Martin, Sint Maarten, the Gambia, Kenya, Solomon Islands and Vanuatu. Research on Papua New Guinea says its parties are not divided by ideology.
- **Kept without a source**: 402 organizations.

## 2026-12-24 Ideology review, fourth part

- **New sources**: 469 organizations got 544 sourced labels. They come from a full-text search of Wikipedia in English and the local language, 541 articles about single organizations, lists of internationals, the parties' own election issues published by [SVT](https://www.svt.se/special/partierna-i-sametingsvalet-2025/) for the Sámi parliament, Shafaq News for Iraq, and the Burma News International election report for Myanmar.
- **Name only**: 179 organizations have a label that only their own name states, such as a regional or youth party. These have low confidence and a note that says so.
- **Networks**: members of the International League of Peoples' Struggle and ALBA Movimientos and signatories of the World Anti-imperialist Platform show Anti-imperialism as an informal tie, because these networks define themselves by it. No other doctrine is taken from them.
- **Removed labels**: 928 more organizations lost labels that no source names, mostly Nationalism, Socialism, Liberalism, Conservatism and Social democracy. 569 of them now have no ideology. [Every removal](docs/ideology-removals.md) is listed and can be restored. Removing them was Claude's choice.
- **Kept without a source**: 414 organizations, listed under `unconfirmed` in `data/ideology-review.json`. They are parties with seats that still need a search each, specific doctrines of revolutionary groups, interests of a named group, and labels that come from PPDB or a parent party, and the Egyptian opposition groups added on 24 December.
- **Corrections**: `km-chuma` no longer shows Federalism, because its source describes it as against federalism. `kr-wpk` and `epm-az-arf` show earlier doctrines as former.

## 2026-12-24 Parties from Wikipedia's country lists

- Read the 344 pages linked from [Lists of political parties](https://en.wikipedia.org/wiki/Lists_of_political_parties) and added 5,581 parties with an article of their own, from 205 countries and territories, in `data/listed-parties.json`. Most have ended: 3,565 defunct, 1,098 merged, 294 inactive, 249 uncertain, 372 active and 3 banned.
- Data comes from the infobox and the results tables of each article. The address of the version read is the source.
- Added 2,731 more parties that the lists name without an article. Data comes from the row of the list. A party whose list does not say whether it still exists is `uncertain`.
- Filled empty fields of 69 existing records.
- Left out: strictly local parties, regional branches, youth and women's wings, and earlier versions of current parties (the owner's rules).
- Added logos for 1,953 of them from Wikipedia and Wikimedia Commons. Every image was looked at first, and flags, photos, posters, ballot icons and other parties' logos were left out.
- Ties to internationals that have ended are written in the history, not as membership.
- Contested ideologies that only Wikipedia gives are in `uncertain` in `data/ideology-review.json`.
- A result with `scope: "regional"` no longer counts as the newest national election in the party list (`latestTerritoryCycleMs` in `web/parties.js`).

## 2026-12-24 Fourth search for logos in parliament

- **Own logos**: `ma-pe` and `ma-prd` (Hespress guide to Morocco's 2026 elections), `cm-mdr` (Osidimbea encyclopedia of Cameroon), `lb-khatt-ahmar` and `lb-mada` (their own websites).
- 84 parties and groups with seats still show initials, listed in `COVERAGE.md`. The older "No logo found" list there no longer names profiles that have a logo.
- myanmarelectionwatch.org now shows gambling content. Do not use it as a source.

## 2026-12-24 More data for historical left-wing organizations

- Added founders, leaders, headquarters, dates and events to 18 records, each with its source. `bi-meproba` and `xk-omlk` now have founding dates.
- `bs-vp` is recorded as Marxist–Leninist and `gm-moja` too, because sources found in this search say so.
- `mw-lesoma` had Yatuta Chisiza, who died in 1967, as leader. It now has Attati Mpakati, and its own emblem instead of a generic hammer and sickle.
- `km-pasoco` shows its flag.

## 2026-12-24 Ideology review, third part

- **New sources**: 547 organizations got 830 sourced labels. They come from their articles in other languages, articles and lists that the record cited only as a source, programmes shared by a whole group (Communist Left, anarchist federations, green and humanist parties, minority lists), party websites read up to 22 pages deep, and studies of parties in Libya, Syria and Iraq. 31 organizations have an ideology for the first time.
- **Removed labels**: 706 organizations lost labels that no source names, mostly Centrism, Democracy, Reformism, Populism, Big tent and Developmentalism, which appear to have been guessed from the party's name. 318 of them now have no ideology. [Every removal](docs/ideology-removals.md) is listed with what was kept, and `removed` in `data/ideology-review.json` holds the labels so they can be restored. Taking them out rather than keeping them was Claude's choice.
- **Corrections**: sections of the International Communist Current no longer show Council communism, which it rejects. Paneuropa sections no longer show Pan-European nationalism or Christian democracy. Seven records follow the ideology list of their own article where the old label contradicted it, such as `nz-oa` and `zm-narep`.
- **Not used**: PolitPro describes most European parties, but its texts are generated by AI.
- `tests/restrictions.test.mjs` no longer requires an ideology for every restricted party.

## 2026-12-24 Ideology review, second part

- **International Socialist Tendency**: its [official list](https://www.internationalsocialists.org/organisations) was compared with the groups around it. Ties short of membership are recorded for sympathizers (`de-svu`, `fr-a2c`, `eg-rs`, `sy-rlc`), groups in its tradition (`de-revolinks`, `de-marx21`, `gb-rs21`, `gb-counterfire`, `au-salt`, `gr-dea`, `rs-marx21`, `nz-iso`), looser contacts (`lb-sf`, `epm-ie-pbp`) and former members (`ru-socialist-tendency`, `tr-antikapitalist`, `br-revolutas`). None is shown as a member.
- **Records**: added Sozialismus von unten (`de-svu`), Autonomie de Classe (`fr-a2c`) and Socialist Tendency (`ru-socialist-tendency`). `sy-rlcs` was the same organization as `sy-rlc` and is merged into it. `tr-antikapitalist` ended in 2010.
- **Party databases**: labels were compared with [ParlGov](https://www.parlgov.org/) party families, the [Chapel Hill Expert Survey](https://www.chesdata.eu/) and [The PopuList 4.0](https://popu-list.org/), matched through [Party Facts](https://partyfacts.herokuapp.com/). 798 claims were added, most of them a second source for an existing label. Euroscepticism means a position of 2.5 or less of 7 in the Chapel Hill survey, Pro-Europeanism 6 or more. PopuList entries it marks as borderline were not used, and mismatched identifiers in its file were removed by hand.
- **Party websites**: 150 labels were confirmed by reading the passage on the party's own site.
- **Country lists**: records without an ideology field in an own article were compared with the party lists of Wikipedia in English and other languages.
- One label can now have several sources, as long as each has its own address.
- `unconfirmed` in `data/ideology-review.json` lists recorded labels that no readable source of the record names. They were kept and need a source or removal.

## 2026-12-24 Third search for logos in parliament

- **Own logos**: `lr-ltp` (register of Liberia's election commission), `gt-winaq` (Flags of the World), `cd-arr` and `cd-acc` (mediacongo.net, only 150 pixels wide).
- **Borrowed logos**: `iq-saladin-unified` shows four member parties. Nine alliances in DR Congo show the party that leads their parliamentary group or whose leader they are named after. This was Claude's choice. `borrowedFrom` in `data/logo-index.json` marks them.
- 89 parties and groups with seats still show initials, listed in `COVERAGE.md`.

## 2026-12-24 Newly elected parliaments and governments

- Once a new parliament is elected, it stands in for the outgoing one (`currentChambers` in `web/affiliations.js`): it opens first, and party seats come from it. The outgoing chamber stays in the chamber list, and its members are shown until the new ones are listed.
- Added the newly elected chambers of the US states that voted on 3 November 2026 and whose composition changes, and Guinea's first Senate (provisional results).
- The elected Brazilian chamber follows the chamber's own totals per federation. Seats are now recorded per party inside a federation, for example 70 for the PT and 11 for the PCdoB.
- 279 parties, most of them with seats, had no role although their seat chart or alliance shows one. They now have it.
- Kenya: members of the Ukombozi Alliance (Wiper, Jubilee, KANU, DAP-K, DP, UDP) are in opposition. The article counted them as government.
- Ended: `mm-sac`, `sy-ahrar`, `sy-faylaq-al-sham`, `sy-levant-front`, `sy-jaysh-al-islam`. `ye-stc` has no government role and a note that its dissolution is disputed. `cl-psc` is now the Christian Party of Chile, the successor launched in June 2026. `jo-nip` was renamed and is merged into `jo-islah`.
- A new government is shown once it is confirmed or extremely likely: the Student List in Serbia, PP in Spain (with Vox in support) and CTP in Northern Cyprus. Bosnia's NiP, NS and Greens are back in government.
- 27 leaders of administrations, royal houses and governing parties were added.
- The party profile leaves out a national entry of the Wikipedia roster that contradicts the recorded role.

## 2026-12-24 Historical left-wing organizations

- Added 75 organizations from the owner's list, among them liberation fronts, parties, coalitions and one student organization (`bi-meproba`). `organizationType` states which.
- Completed or corrected 19 records that were already in the catalog. `COVERAGE.md` lists the changes and the gaps.
- Earlier doctrines and ties go to `data/ideology-evidence.json` as historical claims, not to the record.
- `uz-communist-party-of-uzbekistan` had the literal native name "nativename". It is now marked distinct from `uz-cpu`, because both use the same name.

## 2026-12-24 Logos for the Partido Cristiano and the Great Patriotic Pole

- `cl-psc` shows the logo of the Partido Cristiano de Chile, launched in June 2026, from its website. It had the symbol of a conservative party of the last century.
- `ve-gpp` shows the logos of six member parties (`borrowedFrom`).

## 2026-12-24 Specific ideologies, inheritance and sources

- **Hierarchy**: `web/ideologies.js` gained about 30 specific tags, among them Grantism, Cliffism (was "Cliffite Trotskyism"), Lambertism, Healyism, Spartacism, Mandelism, Lorism, Altamirism, Post-Morenism, the Militant and Workers' Power traditions, Kautskyism, Mariateguism, Italian Communist Left, Social anarchism, Especifismo, Nkrumahism–Toureism and Labour Zionism. A tag can have several broader tags. `ORIGINS` records what a tendency grew out of, separately from what it is a kind of.
- **Internationals**: all 197 records in `data/internationals.json` were reviewed, and 145 changed ideologies. Each now states whether its sections inherit (72 strong, 13 conditional, 112 none) and which labels.
- **Inheritance** is worked out in `web/internationals.js` when the catalog loads. Attendance, signatures and forum membership pass nothing, and former membership passes former ideologies only. 75 records lost labels that rested on such a link alone, or were corrected or renamed.
- **Evidence**: `data/ideology-evidence.json` holds sourced claims, ties short of membership and rejected labels for 2,117 organizations. 2,590 organizations have more specific or additional ideologies than before, and 293 have former ideologies.
- **Method**: the ideology fields of all linked Wikipedia articles (6,286 with a field) were read by script. A label was added only if the article cites it or repeats it in the text. Contested labels such as Neo-fascism or Neoliberalism, and labels that contradict the record, were left out and listed as uncertain. Trotskyist, Marxist–Leninist, anarchist and unclassified groups were also checked by hand against their own websites.
- **Corrected**: `fr-ucl` and `de-dieplattform` are Platformist, not Especifist. `uy-fau` is Especifist, not Platformist. `co-mts` follows Post-Morenism, and `es-ir` is no longer shown as Grantist.
- **Interface**: party details show the basis of each ideology, broader and former ideologies, and ties to internationals. Search finds them, and filters match a specific tag and its broader ones without counting a party twice.
- `scripts/ideology-review.mjs` tracks progress. `docs/ideology-review.md` lists what is still open.

## 2026-12-24 Egyptian opposition groups

- Added `eg-hope-current`, `eg-democratic-front`, `eg-src`, `eg-april-6`, `eg-genz002`, `eg-erc`, `eg-maydan`, `eg-amal-misr`, `eg-technocrats`, `eg-popular-front` and `eg-peoples-right`. The Brotherhood's London Front, Istanbul Front and Change Current are factions of `eg-mb`.
- `eg-cdm` moved from `web/alliances.js` to `data/world-parties.json`, with its members in `web/coalitions.js`. It now lists its eight members of September 2026. The Social Democrats, Reform and Development, Tagammu and Freedom Egypt are no longer among them.
- `eg-ncp` carries the name National Social Accord Party. It is the same party as the National Conciliation Party.
- The Socialist Popular Alliance is led by Talaat Fahmy, not Abu Al-Izz Al-Hariri. The other records got leaders, legal status, Arabic Wikipedia links and dated sources.
- `tests/egypt.test.mjs` checks these records. Remaining gaps are in COVERAGE.md.

## 2026-12-24 Logos of parties that ended since 1990

- Added 487 logos from Wikipedia and Wikimedia Commons to parties that ended since 1990. Each image was looked at first, and 25 files, such as plain flags, state emblems and another party's mark, were left out.
- Files are thumbnails of up to 500 pixels. Each record links the file page and states its author and license.
- `COVERAGE.md` lists the parties whose files are still to download.

## 2026-12-24 Logos from Wikimedia and for new groups in parliament

- 74 parties outside parliament have a logo from Wikipedia or Wikimedia Commons. Eight more downloads were rejected because they showed a photo or another party, such as the Kuwaiti alliance for Libya's `ly-nda`. `COVERAGE.md` lists them.
- Of the 21 groups in parliament added today, `lb-project-watan` has its own logo. `tn-national-sovereign-line`, `lb-independent-national-bloc` and `jp-okinawa-no-kaze` show their parties' logos (`borrowedFrom`). No logo or list of member parties was found for the other 17.

## 2026-12-24 Everything that sits in a national parliament

- Seat numbers of about 360 records now match the current seat charts. `scripts/sync-chart-seats.mjs` does this and can be run again (`--dry-run` lists the changes). It skips ended parties and groups that are wider than one party.
- 21 groups that sit in a parliament but had no record were added: blocs in Tunisia and Lebanon, provincial lists in Argentina, parties in the Central African Republic, Okinawa no Kaze in Japan and the crossbenchers of the House of Lords.
- About 70 coalitions gained details such as founding date, leader or position. Those defined in code get theirs from `web/alliance-details.js`, each with the article revision it was read from.
- `si-left-vesna` (dissolved July 2026) and `lr-cpp` (dissolved April 2024) are now marked as ended.
- More leaders from local news, including Kyrgyzstan's deputy groups, Estonia's ERK and DR Congo alliances. Some are from older reports; `leaderAsOf` gives the date.

## 2026-12-24 Parties that ended since 1990

- Added 913 parties that held national or autonomous-territory seats, or governed, and merged or dissolved since 1990. Each is selectable by hand, has the status `merged` or `defunct`, and cites fixed Wikipedia revisions and Wikidata.
- 463 ended parties already in the catalog gained missing results, leaders, headquarters, founders, predecessors and successors. `il-kadima` now has its 2006 and 2009 results, its last leader and its headquarters.
- 136 of the new parties use artwork that PPDB already supplied. PPDB rows that had been separate candidates now point to the new records.
- `kr-dpk` and `kr-ppp` name the 2024 lists they shared with `kr-dak` and `kr-people-future-party`, so votes count once.
- An ended European party without artwork shows its initials, and the artwork test now allows that.
- Remaining gaps are in `COVERAGE.md`.

## 2026-12-24 Public counts and country lists

- The README, `package.json` and the page metadata say 9,000+ records (9,088 in the editor's catalog, counted without alternative IDs). The README now counts the records that show a logo (6,686) instead of index entries, which included drawn stand-ins.
- `docs/geography.md` and the README name the subdivided countries they had left out, such as Croatia, India and Ethiopia.

## 2026-12-24 Banned parties in the party list

- Banned parties that still operate (status `banned`) now stand between the active and the defunct parties, under every sort order. The full order is active, banned, defunct, worldwide. Exiled, underground and unverified parties stay with the active ones. Auto-fill is unchanged.

## 2026-12-24 Youth and women's wings removed

- Fourteen wings of parties are gone, with their logos and source rows: `us-ydsa`, `de-jusos`, `de-linksjugend`, `za-ancyl`, `za-ancwl`, `no-rod-ungdom`, `fi-vasemmistonuoret`, `in-nsui`, `in-iyc`, `in-bjym`, `ru-mger`, `ca-ycl`, `kw-yakuwait` and `ua-eurasian-youth-union`. None held seats. The "Youth wing" organization type is gone too.
- Kept: parties with youth or women in their name, youth movements that belong to no party (`de-rjd`, `ru-vesna`, `cn-tyc`, `bh-feb14`), the student society `ir-islamic-society-of-students`, trade unions and the armed wing `mm-tnla`.
- A saved map that uses a removed ID keeps it as an unresolved pick.

## 2026-12-24 Parties in national parliaments, local sources

- 28 leaders and a few founding dates, founders and headquarters from local news, party websites and Kenya's party registrar, mostly in Guinea, Kenya, Nepal and Sint Maarten. Each has its source.
- `sr-vhp` has Glenn Oehlers, provisional chair since May 2026. `cd-afdc` has Modeste Bahati Lukwebo, re-elected in March 2026 but not yet confirmed by the ministry.

## 2026-12-24 Logos for every group in parliament

- **Own logos**: `ar-despierta-chubut` and `ar-primero-los-saltenos` (cropped from Argentina's official 2025 ballots, so they are small), `mo-apsse`, `jo-islah`, `eg-rep` and `gb-tulo-mps`. `et-pec` and `et-wpdm` show their ballot symbols for the 2026 election.
- **`et-wpdm`** is matched to the "Wolaita Peoples Democratic Front" of electionwatch.et, the only Wolaita party with a federal seat there.
- **Borrowed logos**: 24 caucuses and coalitions without a logo of their own show their parties' logos, side by side when there are several. `borrowedFrom` in `data/logo-index.json` names the lenders. This was Claude's choice. Adding `borrowed` to the stand-in pattern in `web/logo-style.js` brings back the initials.
- **Not added**: `Mada Logo.svg` on Wikimedia Commons is a Saudi payment network, not the Lebanese party.

## 2026-12-24 Logos for parties in parliament

- Added the logos of the Mexican PRI, the Chinese Peasants' and Workers' Democratic Party and Guinea's RGT from their own websites, and four emblems from the register of Lesotho's electoral commission (`ls-lpc`, `ls-bcp`, `ls-rcl`, `ls-bdnp`). Nine come from Wikipedia or Wikimedia Commons: Israel's Together (`il-together`), Nepal's `np-jsp`, `pt-pirate`, `kr-dlp-2000`, and five whose wrong image had been removed (`jp-net`, `lb-sul`, `in-abhm`, `in-tvk`, `mx-uns`).
- 122 parties and groups with national seats or in an alliance that holds them still show initials. [COVERAGE.md](COVERAGE.md#logos-on-24-december-2026) lists them.

## 2026-12-24 Data on parties in national parliaments

- **Added**: 245 leaders, 312 headquarters and 208 founders on parties with national seats, each with its source. They come from Wikipedia in 19 languages, Wikidata, election articles and, for DR Congo, Thailand and Uganda, news pages. Three websites were added after checking that the page names the party.
- **Seat charts**: Japan's "Association of Patriots" and "Okinawa Whirlwind" and Mauritania's "People's Forces" were linked to unrelated parties, and Uruguay's Independent Party was not linked. The two Japanese groups have no record. `mr-apf` is new.
- **Seats of earlier parliaments**: `bg-bsp-ol`, `bg-itn`, `cy-kosp`, `dk-nb`, `epm-nl-nsc`, `rs-mi-gin`, `epm-gr-spartans` and three parties of the former Artsakh parliament no longer count as holding seats. Their seats moved to `historicalRepresentation` and their role is `extraparliamentary`. `epm-az-arf` no longer repeats the Lebanese seats of `lb-arf`.
- What is still empty is in [COVERAGE.md](COVERAGE.md#parties-in-national-parliaments-24-december-2026).

## 2026-12-24 Logos: wrong images, one format, initials

- **Wrong logos**: every displayed logo was looked at. Hezbollah Al-Hejaz has its own emblem again. 24 other records showed something else (Transport for London on the Mexican PRI, X on the Tokyo Seikatsusha Network, Apple Podcasts, WTOP News, gambling sites, stock photos, other parties). They show initials until a real logo is added, and the record names what the image was. The logo of La Fuerza de la Paz is cropped from the site banner it was stored as.
- **New logos**: 28 parties gained one from Wikipedia or Wikimedia Commons. More were found but not downloaded yet; [COVERAGE.md](COVERAGE.md#logos-on-24-december-2026) has the counts.
- **Initials**: a party without a real logo now shows its initials in its color everywhere. Before, some showed a drawn name card and others initials. The name cards stay in the index, and removing `unofficial` from the `standIn` pattern in `web/logo-style.js` brings them back.
- **One format**: `scripts/normalize-logo-index.mjs` names every file by its hash and real type, turns GIFs into PNGs and gives every record the same fields. Four SVG files stored as `.png`, among them Kadima's, did not display before.
- **Credits**: 734 records that only said "Wikipedia" now carry the author and license of their file page.

## 2026-12-24 Five more party records

- `gl-qulleq` linked to an island of that name. The article, Wikidata ID and website are gone, and its leader and year come from the 2025 election article.
- `ph-list-ang-probinsyano` had the website of Agimat Partylist, which its Wikipedia article also shows by mistake.
- `pf-a-fano-ti-a` is left and `pf-union-pour-la-democratie` centre-left, as in French Wikipedia. Both were centre without a source.
- `epm-az-dmp` is merged into `az-azerbaijan-democratic-enlightenment-part`, which has the same article and color. The catalog has 9,101 records.

## 2026-12-24 One set of ideologies

- Every ideology now has one name. Variants in spelling, dashes and wording were merged ("Kurdish minority politics", "Kurdish minority rights" and "Kurdish interests" are "Kurdish minority interests"), which takes the names in use from 1,366 to 1,179. The rules are only in `web/ideologies.js`. `scripts/clean-ideologies.mjs` is gone.
- Positions ("Centre-left"), list roles ("Opposition", "Electoral alliance") and labels a source calls alleged, denied, past or limited to a faction are no longer ideologies. 44 parties without a position get theirs from the PPDB label instead.
- Filters, statistics, highlights, the legend and auto-fill use `ideologiesOf`, so a party with ideologies typed in the editor is found under the shared names while its profile still shows what was typed. "Anti-independence" no longer counts as a self-rule movement.
- Ideologies from Wikipedia and Wikidata, each with a revision link, were added to 106 parties that had none. The new alliances are in the `ideologies` table of `web/coalitions.js`.
- Labels that came from another party were corrected on `rs-sps`, `epm-rs-js` and five New Caledonian loyalist parties, and removed from `cw-pin` and `mw-uip`, whose only linked article was about a different party. `bw-rap` had the same problem and now shows its PPDB labels.

## 2026-12-24 Party records: wrong identities, duplicates and one vocabulary

- **Another party's data**: `rs-sps` (Socialist Party of Serbia) carried United Serbia's name, leader, website and seats, now on `epm-rs-js`. `cw-pin`, `mw-uip`, `bw-rap`, `au-cl` and `cr-osr` had the article or Wikidata ID of an unrelated organization. `sm-demos` was Montenegro's Demos and now opens `sm-ds`. San Marino's Socialist Party and the joint Libera/PS list are separate again, as are the Albania Becomes party and its 2025 coalition. `pe-fep` is the 2015 Hope Front, not its successor.
- **Wrong websites** removed from `hr-stranka-nezavisni`, `mk-dd`, `bf-pdp-ps`, `cf-prc` and `ba-croatian-peasant-party-new-croatian-init`, and replaced on `us-sep`. Three Pirate Party records no longer show the international movement's website and founding year.
- **Duplicates**: 21 merged, four of them roster organizations. Old IDs resolve to the kept record through `supplementOf` or `aliasIds`.
- **Names**: 29 native names that ran two languages together are split, with the second as an alias. Eleven English names that were transliterations are translated.
- **Status**: `dissolved` and `historical` became `defunct`, `banned/exiled` became `banned`, `extra-parliamentary` became `unverified` with the role `extraparliamentary`. Roles use `support` and `government` instead of `parliamentary-support` and `junior-government`. Position ranges read "centre-left to left". Check dates have no time of day. Ended parties have no parliamentary role, and the seats of three Chilean 2025 coalitions are historical.
- **PPDB review**: `gr-party` is defunct (5 July 2023), `at-the-social-liberals` and `epm-ad-unp` are inactive, and `bg-volya` is confirmed as still listed. The other 11 stay uncertain.
- Tests cover the vocabulary. Open points are in [COVERAGE.md](COVERAGE.md).

## 2026-12-24 Election result sources, batch 2

Added sources to 628 election rows, which leaves 57 of 4,885 without one. 111 rows disagreed with the linked source and now carry its figures. The seat count changes in 14 of them. Current chamber seats were not changed. The Americas changes are repeated in `scripts/build-north-america.mjs`. The [gap list](docs/election-source-gaps.md) records every correction and the reason each remaining row is open.

## 2026-12-24 Communist organizations, second activity review

- Seventeen uncertain organizations are now active, each with a dated 2026 statement, publication or report. Sixteen are among the 142 in the [activity review](docs/organization-activity-review.md), which lists the evidence. The other is the South Korean Hell Joseon committee (`kr-org-1911`).
- 115 of the 142 stay uncertain. Seventeen of those have a more specific finding, such as the date of the last statement.
- Logos from their own websites replaced the wordmarks of `kr-org-1911`, `ru-org-899` and `de-org-252`. 133 of the 298 standalone profiles still use a wordmark.
- The former domains of the Venezuelan CRBZ and the Swiss Sozialistische Alternative now carry gambling content and must not be used as websites.

## 2026-12-24 Dead and duplicate code

- **Removed scripts**: 18 one-time passes over the older European files whose results are in the catalog. Later passes corrected those records, so running them again could undo corrections. They are named in older entries below and stay in the Git history: `populate-government-roles`, `sync-requested-left-parties`, `fix-native-names`, `sync-org-affiliates`, `sync-org-affiliates-wiki`, `sync-ep-seats`, `polish-parliament-metadata`, `refresh-parliament-seats`, `enrich-cohort-gaps`, `enrich-missing-all`, `enrich-all-parliamentary`, `enrich-election-history`, `enrich-election-results`, `enrich-wikidata-metadata`, `enrich-wikipedia-infobox`, `fill-all-logos`, `upgrade-fallback-logos` and `fetch-na-logos`.
- **Removed code**: `tests/party-browser.mjs`, which no command ran and which no longer started, two unused parsers in `import-parse.mjs`, and functions only their own tests called (`visibleAssignments`, `countryForTerritory`).
- **Shared helpers**: `scripts/shared.mjs` holds the file, hash, name-matching and Wikipedia request helpers that scripts and tests had copied. `tests/browser-harness.mjs` starts the browser for every browser suite.
- **One seat rule**: the party list and auto-fill each had a list of chambers that are not national parliaments, and the two had drifted apart. The list now uses `partySeats` from `web/autofill.js`. This changes the seats used for sorting 68 parties by election results, mostly in Bosnia and Herzegovina, Spain and Iraq, where regional seats counted as national ones.

## 2026-12-24 Defunct and worldwide parties

- Auto-fill no longer places worldwide organizations or defunct parties. It used to exclude only the status `defunct`, so selectable `dissolved`, `historical`, `inactive` and `merged` records were still placed, and organization fills used the worldwide record where there was no local branch. Affiliation counts leave out the same records.
- The party list shows operating parties first, then defunct ones, then worldwide organizations, under every sort order. Banned, exiled, underground and unverified parties count as operating. A defunct part of an active party moves out of its family into the defunct group. Search results with equally good names follow the same order.
- Both groups can still be picked by hand. The rule is `partyTier` in `web/parties.js`.

## 2026-12-23 Spain's new Congress and Senate

- The charts and member lists now show the chambers [constituted on 23 December](https://en.wikipedia.org/w/index.php?oldid=1392981737) instead of the outgoing ones. Congress: PP 133, PSOE 117, Vox 52, ERC 10, Frente Amplio 10, EH Bildu 7, Junts 5, Adelante Andalucía 4, PNV 3, BNG, Compromís, Coalición Canaria and Podemos 2 each, UPN 1.
- Groups were not registered yet, so seats are shown by party rather than by the groups the articles expect. Podemos has two deputies, elected on the lists of ERC and Compromís–Front Valencià; which group the first joins was [still open](https://www.publico.es/politica/dos-diputadas-podemos-sopesan-juntas-grupo-mixto-pese-reticencias-erc.html).
- The 350 deputies come from the English article, with the seven who took over a seat given up before the first sitting. `data/member-sources.json` accepts `partyColumn`, `replaced` and `sitsWith` for this. The reader for the previous Congress is removed.
- National seats recorded on the PSOE, PSC, PSE, Comuns, Más Madrid and Iniciativa follow the new lists. Eivissa i Formentera al Senat lost its seat and its government role.
- `fetch-members.mjs` reads `PARTYMAPPER_USER_AGENT`, like the logo script.

## 2026-12-23 Spanish hierarchies, and one record per organization

- **One record**: every entry of a hierarchy is now the party record itself, in all countries. `createAffiliations` used to copy the name, logo and type of a linked organization, which could differ from the party's. The seat window reads the record, and every organization opens its party profile (except those of the European Parliament). Parts of an organization that appears twice in a chamber are listed the first time only.
- **Logo of the PCE**: `es-pce` had the star of the European Left. The import of 2 December took the first "logo" image on pce.es, which was the badge of that European party. A review of all 258 logos taken from party websites found 17 more wrong ones (web hosts, gambling sites, a government coat of arms, photos and other organizations' emblems). Fifteen records now have the logo from their Wikipedia or Commons page and three have a drawn wordmark: `es-union-regionalista-de-castilla-y-leon`, `it-sinistra-comunista-internazionale` and `rs-komunisti-srbije`.
- **Links that were duplicated**: Barcelona en Comú is only in the Comuns, CUT only in United Left, and the Australian LNP and CLP are under the Liberals and Nationals. Canarian People’s Unity now includes Verdes Equo.
- **Links that were outdated**: Sumar's member list gave way to the Broad Front (Frente Amplio), and the Canarian Nationalist Party left the Canarian Coalition in 2023. AHI is the Coalition's ally, not its member.
- **Allies, not members**: Podemos and EUiA beside ERC, UPN beside the PP, and the Valencian Front beside the Broad Front.
- **Added**: United Left Catalonia (`es-eucat`), in United Left and the Comuns, and Lucha Internacionalista's place in the CUP.
- **Balearic Parliament**: the four "Més" seats belong to Més per Mallorca, not to the older Més–Compromís list.
- Geroa Bai, Compromís and EH Bildu are standing coalitions, no longer labelled as joint lists. `epm-es-porand` has its Spanish name, Por Andalucía.

## 2026-12-23 French Assembly and Ensemble figures

- **2024 election**: Ensemble (`fr-epr`) had 20.04% and 92 seats. The share covered only candidates the Interior Ministry labelled ENS, and 92 was a later group size. With its Horizons (HOR) and UDI labels the alliance won 6,820,446 of 32,057,946 valid first-round votes, 21.28%, in the [Ministry’s final file](https://static.data.gouv.fr/resources/elections-legislatives-des-30-juin-et-7-juillet-2024-resultats-definitifs-du-1er-tour/20240710-171459/resultats-definitifs-france-entiere.xlsx), and 159 seats. Renaissance has the joint share and its own 98 seats, as with AD and PSD in Portugal.
- **Current seats**: ten parties and the seat chart now follow the [Assembly’s own group page](https://www2.assemblee-nationale.fr/instances/liste/groupes_politiques/effectif), through `data/parliament-corrections.json`. `fr-epr` counts the alliance’s three groups (EPR 89, Democrats 37, Horizons 35: 161), so it is now the largest French entry ahead of the National Rally (120). The chart still shows the three groups separately.
- **European Parliament**: Renaissance has 5 members, not 6.
## 2026-12-23 The party list follows the Organizations tab

- The Organizations tab builds its trees from two sources, alliance member lists and linked organizations. The party list only used the second, so 920 of the 1,528 organizations stood outside their alliance. Both now use the same tree (`linkAlliances` in `web/affiliations.js`). A branch of a party goes below that party before an alliance it also joined.
- 24 organizations on the tab could not be picked because no dated evidence shows that they are active. They can now be picked by hand, keep their documented status, which the list shows, and are left out by auto-fill.
- A shortened alliance always shows the member parties that sit in parliament.
- Parties that have ended are no longer listed as current members of an alliance.
- `tests/listed-organizations.test.mjs` checks every organization on the tab against the catalog as the app builds it.

## 2026-12-23 American seat counts checked

- **Vermont Progressive Party** holds no seat in Congress. Its seats are in the Vermont legislature: three in the House (four were elected in 2024) and one in the Senate. The party list showed them as plain "4 seats"; a count that rests on a regional election now reads "regional seats".
- **Vermont House**: the article already shows the members elected in November. The chart now has the sitting House (87 Democrats, 56 Republicans, 4 independents, 3 Progressives) and, separately, the one that meets on 6 January 2027.
- **Alaska House**: the chart counted the coalition's heading as a group and left out all 21 Republicans. Two sit in the coalition and 19 in the minority.
- **US House**: 217 Republicans, 213 Democrats, one independent and four vacancies after Lauren Boebert's resignation on 21 December. The final 2026 result is 260 to 175; the records still had 259 to 173.
- **Caucuses**: the Equality Caucus (187, was 155) and CAPAC (73, was 67) left out their chairs and other officers, who are listed under separate headings.
- The other state charts were compared with the before and after figures in Wikipedia's article on the 2026 state legislative elections. New members are shown only where the term has begun. Remaining differences are vacancies and changes of party.

## 2026-12-23 Missing details of caucuses, wings and member parties

- Filled about 125 leaders, 18 abbreviations, 8 websites, 21 Wikipedia links, 5 Wikidata items, 4 positions and 2 founding dates of linked organizations. Each cites an article revision, Wikidata or a news or party page. Collective leadership is recorded as such. Remaining gaps are in `COVERAGE.md`.
- 46 unofficial wordmarks were replaced by published logos. `fetch-affiliate-logos.mjs` now treats a wordmark as a stand-in, so a later run can replace it too.
- `build-affiliates.mjs` erased leaders, founders and headquarters that `enrich-party-details.mjs` had added. It now keeps them (`scripts/keep-details.mjs`) and accepts `leader`, `leaderAsOf`, `wikipedia` and `qid` in a source row.
- 15 Romanian minority organizations had their Romanian and minority-language names run together. They now show the Romanian name.
- Researched profiles in `data/europe-profiles.json` can hold a leader and a color.

## 2026-12-23 Party families fold

- A party with more than five parts shows the first three and a "Show … more" button. Each family opens and closes on its own, "Collapse all" and "Expand all" apply to the whole list and are remembered in the browser, and the picked party always stays visible. The left and right arrow keys close and open a family. (Replaced on 24 December 2026: lists always show every party.)
- Searching for a party also offers its parts, folded unless they match too. The count covers matches only.
- Filters no longer move a party. When its own party is filtered out, a caucus keeps the place of its family: with Marxism–Leninism in the United States, Red Star stands where the DSA would, at the top.
- Independent allies are now labelled "allied with" a party instead of "in" it.

## 2026-12-23 Parts listed under their party

- The party list now puts every caucus, faction, wing and member party right below the party it is part of, inset with a line, at every level and in every sort order. A part of several parties is listed once, below the best placed of them. If its party is filtered out, it goes below the next one up, or stands alone.
- A family is placed by its strongest member, except when sorting by name. Independent allies, such as the DSA beside the Democrats, stay at the top level.

## 2026-12-23 Montenegro's SNP follows Wikipedia

- `me-snp` was recorded as right-wing, conservative and populist. It now has the ideologies of its Wikipedia infobox (revision 1388969816): social democracy, social conservatism, left conservatism and pro-Europeanism, plus the broader socialism and conservatism. Its position is centre-left, which the article gives for economic questions; for social questions it says centre-right.

## 2026-12-23 Remaining gaps in the hierarchies

- **Sudan**: added the Sudan Founding Alliance (Tasis) with the Rapid Support Forces, SPLM-N (al-Hilu) and the Sudan Revolutionary Front, whose seven members include six new records.
- **Iraq**: Huqooq is in the Coordination Framework, and the new Muntasirun Bloc is inside the State of Law Coalition.
- **Congo**: seven more groupings are in the Sacred Union. The full French names of the 2023 lists showed that several records carried another grouping's abbreviation: `cd-2atdc` is AABG and `cd-atdc` is 2A/TDC, and the seat chart now links its 21 seats to the latter. IDs are unchanged.
- **Bosnia and Herzegovina**: nine small parties joined the Croatian National Assembly from its own member list. Six are active according to the coalition list for the 2026 election.
- **Activity**: 21 parties that could not be picked now have dated evidence from 2026 and can be, among them Siciliani Liberi, Unitat Catalana, Stella Alpina, Alianza Verde and the Kurdistan Socialist Party.
- **Renamed**: Protectora Fuerza Política is Emprende Mendoza and Lucha de Clases (Venezuela) is Revolución Comunista. The old names stay searchable.
- **Duplicate**: `ve-great-patriotic-pole` now leads to `ve-gpp`; saved maps with the old ID keep working.
- What is still open is in `COVERAGE.md`.

## 2026-12-23 Missing regional legislatures, leaders and party origins

- **Seat charts**: added the European Parliament and about 230 regional legislatures (US states, Indian and Malaysian states, Canadian and Australian provinces and states, German Länder, Italian and French regions, Spanish communities and others). The catalog now has 567 charts instead of 337, and each region with one opens its own legislature. `build-parliaments.mjs` dropped the region of corrected chambers, so Quebec, Åland, Corsica, the Canary Islands and Northern Cyprus counted as national. This is fixed.
- **Party profiles**: `scripts/enrich-party-details.mjs` reads the infobox of the article a record links to and fills empty fields only: about 4,050 leaders, 2,000 headquarters, 1,400 founder lists, 1,080 origins (split from), 450 predecessors and 610 dated membership figures. It skips articles shared by several records, articles about ended parties and names it cannot read with confidence. Each profile cites the article revision. `leaderAsOf` is the date of that revision, which does not prove that the leader was checked then.
- **Government roles**: `scripts/reconcile-government-roles.mjs` aligned 62 recorded roles with the seat charts, for example in Montenegro, Morocco, North Macedonia, Poland, Malaysia, Japan and Norway. The countries it leaves alone and the reviewed exceptions are listed in the script with reasons.
- **Ended parties**: reviewed another 50 records whose article gives an end date: 38 had merged or dissolved, 10 are uncertain and 2 stay active. Decisions are in `data/article-dissolution-review.json`. Among them are Civic Platform (PL), Future Party (TR), Amanat (KZ), BC United (CA) and two Nepali parties that formed the Nepali Communist Party.
- **Duplicate rows**: when two rows describe one party, an empty value in the later row erased the earlier row's seats and results. `mergeCatalog` now keeps them. This restored the 2026 results of the Nepali Communist Party, Izquierda Unida and the Equity Party (MA). The Nepali Communist Party and Solidarity (IE) show their current names again. The Myanmar National Democratic Alliance Army and the India faction of the Jammu and Kashmir National Panthers Party are no longer folded into other records.
- **Internationals**: founding dates for five regional federations. The Nigerian Coalition for Revolution is no longer listed as an international.

## 2026-12-23 Gaps in the hierarchies filled

- **Four new alliances**: Chile Vamos, Democratic Socialism (Chile), the Croatian National Assembly (Bosnia and Herzegovina) and Canarian People's Unity.
- **Fuller lists**: Iraq's Coordination Framework now has 9 direct members, with the National Wisdom Movement and Victory under the Alliance of Nation State Forces. Congo's Sacred Union went from 4 to 36. About 20 other alliances gained members that were already in the catalog, among them the New Popular Front, the Democratic Alliance (Portugal) and both camps in Macau.
- **34 new party records** for member parties that were missing. Those without dated evidence of activity in 2026 are marked `uncertain`: they show in the tree but cannot be picked.
- **Corrected**: Frente Popular Galega and Compromiso por Galicia are no longer in the Galician Nationalist Bloc; the Democratic Party of Albanians and the Democratic Party of Turks have left the European Front (North Macedonia); the Democratic Left Front and Jathika Nidahas Peramuna have left Sarvajana Balaya (Sri Lanka).
- **Dutch provinces**: Groningen, Drenthe, Zeeland and North Brabant are separate regions, because each has a party of its own in Independent Politics Netherlands. Saved maps keep their earlier pick there (region schema 6).
- Remaining gaps are in `COVERAGE.md`.

## 2026-12-23 Parties missing from the seat charts

- **Papua New Guinea**: Our United Revolution Pati, Nesenel Unity Pati and People’s Transformation Party now have records, as do nine other parties on the registry’s list. Existing records follow the registry (leaders, offices) and the ANU–UPNG member database of 7 December 2026 (seats, government side). 17 parties that are no longer on the registry’s list are `uncertain`, not dissolved.
- **New records elsewhere**: Vooruit CVN (NL), Albanian League (MK), New Era (AM), Uniti per Todde and Un’Altra Strada (regional councils), Eivissa i Formentera al Senat (ES), United for Romania, Fron Militan Progresis (MU), Al-Islah (JO), Kôlektifa an’ny Malagasy (MG), Partido Demócrata Colombiano, Bia-Yuqui (BO), Union pour la démocratie (MF) and six Argentine fronts and blocs.
- **Seats corrected**: the Dutch lower house (two members moved to Keijzer’s party), the Argentine lower house (Argentina Federal replaced two blocs), the Philippine lower house (each party-list on its own instead of one total) and Morocco (the PPS group was linked to the USFP; both joint groups are now shown by party). Two blocs in Lebanon and one in Tunisia are shown by member party.
- **Two parties called KSPP** in Myanmar’s upper house are now told apart.
- **Map**: Salta, Catamarca and Chubut are separate regions of Argentina, for their provincial fronts.
- **Logos**: four real emblems. The other new records use an unofficial wordmark, because no emblem was found. `scripts/draw-wordmarks.py` can now draw them for chosen IDs, and no longer draws Arabic or Hebrew names with unjoined or reversed letters.
- Remaining gaps are in `COVERAGE.md`.

## 2026-12-23 Phone layout

- **Map no longer covered**: on small screens the color modes and the color key have their own rows. The credit line is only in Help there.
- **Phones held sideways**: screens up to 1100 px wide and 500 px high get the phone layout. Larger phones used to get the three-column desktop layout.
- **Expand map** now works on phones. Finding a territory or picking one brings the panel back.
- **Finding a territory** in the list, or with Next unpicked, zooms to it on small screens.
- **Resizing** the map, by expanding it, turning the phone or showing the color key, keeps the same place in the middle.
- **Dialogs**: Auto-fill, Stats and the logo quiz fill the width of the phone, search has a close button, and settings and export use two columns.
- **Touch**: small buttons are larger, the theme button has a label, and party fields use 16 px text so iOS does not zoom in on them.
- Checked in Chromium at phone sizes only. Safari on a real iPhone is untested.

## 2026-12-23 Complete hierarchies

- **Every level is shown**: the Organizations tab now starts at the topmost alliance, for example Joint List › Hadash › Maki. It used to start at the party, and countries that only had alliances showed nothing. A profile names the whole path under “Part of” or “Works alongside”.
- **Alliances**: 38 were missing and are now records with their members, among them Italy's centre-right and centre-left, Mexico's Sigamos Haciendo Historia, South Africa's Tripartite Alliance, Taiwan's Pan-Blue and Pan-Green camps and Türkiye's Labour and Freedom Alliance. About 100 that were already in the catalog now list their members, or more of them.
- **Parties in parties**: 134 state parties, member parties and independent allies are linked to the party they belong to or work with. People Before Profit's Socialist Workers Network now sits in that party, not directly in the joint list.
- **Ended**: We Continue the Change – Democratic Bulgaria is marked as dissolved on 30 April 2026. An alliance that has ended no longer appears above its former members.
- **Reviewed by hand** from each organization's Wikipedia article or Wikidata item. Former members, one-off supporters and text about mere relations were left out. The rows and their pages are in `web/alliances.js` and `data/affiliate-sources.json`.
- **Tests**: `tests/hierarchies.test.mjs` checks for loops, links to other countries, ended hosts and organizations that no tree reaches. The browser checks open the Israeli tree.
- Remaining gaps are in `COVERAGE.md`.

## 2026-12-23 Ideology hierarchy

- **One hierarchy**: `web/ideologies.js` holds every parent, synonym and family rule. `completeIdeologies` adds all broader labels after the recorded ones. `normalizeProfile` applies it to stored data, including caucuses and factions, and `applyIdeologies` applies it to PPDB labels and inherited ideologies when the app builds its catalog. Ideologies the user edited stay as entered. It replaces `scripts/normalize-ideologies.mjs`, which skipped `curated-left`, `affiliate-parties` and `transnational-parties`.
- **Example**: DSA's Red Star is now Marxism–Leninism, Communism, Marxism and Socialism.
- **New links** include Marxism → Socialism, Maoism and Hoxhaism → Marxism–Leninism, Council communism and Bordigism → Left communism, Fascism → Ultranationalism, Neo-Nazism → Nazism, National conservatism → Nationalism, Irish republicanism → Irish nationalism, Ba'athism → Pan-Arabism and Arab socialism, and Salafism → Sunni Islamism.
- **Removed links**: Economic liberalism no longer implies Liberalism, nor Civil libertarianism Libertarianism. An economic programme or a civil-liberties position does not make a party liberal or libertarian, and the rule had labelled AfD, Vox and the US Republicans as liberal. The label was removed only where history shows the old rule added it, or where it followed Economic liberalism on a right-of-centre party with conservative, nationalist, religious or similar labels. Left conservatism no longer implies Conservatism, and National Bolshevism no longer implies Communism.
- **Deliberately separate**: Trotskyism and Marxism–Leninism do not add Leninism. Eco-socialism does not add Green politics.
- **Corrected profiles**: ideologies were added or corrected on 62 records, 35 of them from Wikipedia infoboxes cited by revision. EEK, OKDE and Pakistan's RCP lose a wrong Marxism–Leninism label, and EEK moves from far-right to far-left. The rest rely on the party name, its host party or its international.
- `tests/ideologies.test.mjs` fails if a stored profile lacks a broader label or the hierarchy has a cycle.

## 2026-12-23 Linked organizations checked one by one

- **Checked in the app**: `tests/browser-organizations.mjs` opens every country and finds, picks and checks the order of every linked organization that is not defunct. It runs after the other browser suites because it opens three browsers.
- **Selectable**: Momentum, Marx21, La Cámpora and Movimiento Evita were missing from the picker. Only sitting members or dated evidence make an unverified organization active.
- **Same data as other parties**: organizations that were already in the catalog now get their seats, role, type and host parties from the same source as the new ones (`linkOrganizations` in `web/affiliations.js`). Groups known only from a seat chart get those seats.
- **Sorting**: everything known only by seats uses one scale per country, so 147 seats rank above 113 whatever the party. Countrywide, a part never ranks above its party or list. A joint list without seats of its own holds those of its members.
- **Upper houses**: seats held only in a national upper house are now shown and ranked, for ordinary parties too.
- **Details filled**: websites for eight organizations, founding dates for five, and the correct name of the Senate group Union nationale pour les territoires.
- Remaining gaps are in `COVERAGE.md`.

## 2026-12-23 Open Vld renamed to Anders

- `be-open-vld` is now shown as Anders, the name adopted on 19 January 2026. The ID is unchanged, and the old names still find it in search.
- **Logo**: the stored artwork was already the Anders logo. It now comes from anders.be, with its source and license recorded.
- **Color**: the map color is now the violet-blue of the new logo (`#3F38FF`). The former blue is kept as a secondary color.

## 2026-12-23 Remaining seat chart uncertainties

- **Every chart adds up**: the 12 chambers with surplus or unnamed seats now have a source for the difference: Ukraine, Papua New Guinea, Myanmar’s upper house, Montenegro, North Macedonia, Nicaragua, Venezuela, Ethiopia, the Falkland Islands, and the senates of Nigeria, Spain (outgoing) and the Republic of the Congo. A test keeps it that way.
- **Ethiopia** still showed the House elected in 2021. It now follows the election board’s results of June 2026.
- **Papua New Guinea** follows the ANU–UPNG member database of 7 December 2026: 109 members and nine empty seats.
- **Guinea**: the Supreme Court’s final results match the provisional ones, so they are no longer marked provisional.
- **Regional chambers** compared with their own sites: Scotland, Northern Ireland, Alberta, Andalusia, Aragon and Sicily match. Quebec (one seat from the Liberals to the Parti Québécois), Åland (two members who left their groups) and Corsica (changes of group since 2021) were corrected, and so was the Canary Islands’ member who left Vox.
- **Northern Cyprus**: the assembly elected on 6 December was sworn in on 19 December 2026 and replaces the outgoing one. A correction can now do this with `replaces`.
- **Newly elected chambers** can carry a `sits` date, shown as the day the first sitting is due: Spain 23 December 2026, the United States 3 January, New Zealand 14 January and Brazil 1 February 2027.
- Reasons and sources are in `data/parliament-corrections.json`; what is still open is in `COVERAGE.md`.

## 2026-12-23 Profiles of the parties in overlapping parliaments

- **Leaders**: all 125 seated parties and lists now name a party leader, a list leader or both. These are separate fields (`leader`, `listLeader`), because a ballot list often has no organization behind it. `leaderAsOf` dates a leader taken from an older source. All are shown in the party details and searchable.
- **Who filed the list**: `submittedBy` records the association or voters' group behind a Serbian list. The association's founding date is not copied to the list.
- **Other facts**: headquarters for 41 more records, founders for 15, websites for 13 and founding dates for 7, plus exact founding dates where only the year was known.
- **Logos**: 12 wordmarks replaced by real artwork. Five are the list's or party's own, one is the association that is itself the record, and six belong to the association that filed the list; the logo index says which.
- **Sources**: Serbia's party register (9 October 2024) and 2026 filings, Hungary's election office, the National Greek Self-Government's directory, Sweden's 2025 election protocol, Wikipedia and the organizations' own pages.
- **Gaps** are listed in `COVERAGE.md`.

## 2026-12-23 Seat charts checked against official and IPU data

- **Checked**: 274 national chambers against IPU Parline. Every last-election date matched except Qatar's. The Houses of Commons and Lords, the Storting, the Sejm, Canada's Commons, Finland's Parliament and the French Senate matched their own published totals.
- **Reader fixed**: colored section headings are no longer read as groups, so supporters and opposition groups are on the right side in Denmark, Ukraine, the Philippines and Argentina. Uncolored lines now count, which filled gaps in Malaysia, Hong Kong, Pakistan, Brazil, Argentina, Japan, Slovenia and Northern Cyprus. Kenya no longer counts three seats twice.
- **Reviewed corrections**: `data/parliament-corrections.json` replaces or adds 27 chambers, each with its source and the reason. Seats in Romania, Brazil and Argentina's Senate come from the parliaments themselves. Iraq now lists every bloc.
- **Added**: Guinea, the Central African Republic, Guadeloupe, Réunion, Mayotte, Saint Pierre and Miquelon, Saint Barthélemy, Saint Martin, Micronesia and both houses of Palau, plus the newly elected US House, US Senate and Spanish Senate.
- **Party links fixed**: Colombia's Creemos and the Democratic Republic of the Congo's AA/C pointed to other parties.
- `data/parliaments.json` now holds 338 chambers in 223 countries and territories. Gaps are in `COVERAGE.md`.

## 2026-12-23 More overlapping parliaments

- **55 layers added**, 57 in all: Serbia's 23 national minority councils, Hungary's 13 national minority self-governments, 14 autonomous councils in India, three Belgian community assemblies, the General Council of Aran and the Swedish Assembly of Finland.
- **74 parties and lists added** with their seats and results. Existing parties gained seats in the councils they sit in.
- **Shared land**: several layers can now cover the same area. Filled layers take alternating stripes, logos share the space, and layers that overlap others are drawn and listed only once picked or while their country is open.
- **Layer results stay apart**: results carry an `assembly` ID, so a council result never replaces a party's national share, rank or auto-fill order. Inside a layer the picker shows that parliament's own seats and result.
- **Corrections**: outdated Brussels, French Community and Bosniak council seats were replaced; the 12 Bosniak council seats on `epm-rs-sdps` belong to the Sandžak Democratic Party; Team Fouad Ahidar is now available in Brussels; `in-vpp` had a Tamil name, and `rs-alternative-for-changes` and `rs-democratic-party-of-macedonians` had several names run together.
- **Boundaries**: Indian districts and Aranese municipalities come from geoBoundaries. No other shape changed.
- **Gaps** are listed in `COVERAGE.md`.

## 2026-12-23 Overlapping parliaments

- **Layer**: a parliament that represents a people or community, not a region, is now an optional layer over its country. It has its own pick, never changes the national or regional pick beneath it, and is off by default (**Show overlapping parliaments**). The first pick in it turns the layer on. Hiding it keeps the pick.
- **Definitions** live in `web/assemblies.js`, shared by the app and `scripts/build-geography.mjs`. `docs/geography.md` explains how to add one.
- **Sámi Parliaments**: `SE-SAMI` and `NO-SAMI`. The seven Swedish parties are no longer listed as nationwide, and the four Norwegian ones moved from Finnmark (`NO-56`), which stays separate for Pasientfokus. Five nationwide Norwegian parties that stood in 2025 can also be picked there through a new `assemblies` field.
- **Saved maps** (`regionSchema` 5): national and Finnmark picks of those 11 parties move to the layer.
- **Correction**: removed Høyre's one recorded Sámi Parliament seat. It won none in 2025; the other parties already account for all 39.

## 2026-12-23 Complete organizations, member lists and link check

- **Organizations**: all 170 linked caucuses, factions, wings and parliamentary groups are now full party records that can be picked, filtered (**Caucuses & factions**) and sorted like any party. 19 are new, including the French and Canadian Senate groups and Moroccan unions. New records are built into `data/affiliate-parties.json`.
- **Sorting**: "Strength" uses one key throughout, so shares, seats and records without results no longer sort in a circle. A party comes before its own factions on a tie.
- **Member lists**: `data/legislators.json` grew from 3,100 people in 13 chambers to about 25,700 in 163. `npm run fetch:members` caches the pages named in `data/member-sources.json`; `scripts/member-lists.mjs` reads them and the build compares each with the seats. Lists that print both a party and a parliamentary group keep both, so 1,334 people now have more than one affiliation.
- **Members tab** says when a list is incomplete or still names people who left.
- **Wikidata IDs**: 29 wrong IDs corrected or removed and three missing ones added, after checking all of them. No party was merged or lost.
- **Article links**: 174 links to missing or disambiguation pages removed, 26 with a replacement. The list is in `data/link-corrections.json`.
- **Logos**: logos added for the new groups where one exists, otherwise a wordmark drawn by `scripts/draw-wordmarks.py`.
- **Tests**: a new check that every organization is a complete record and every member list fits its chamber.
- **Gaps** are listed in `COVERAGE.md`.

## 2026-12-23 Parties represented in parliaments, second pass

- **Logos**: seated parties without a logo or emblem fell from 232 to 80. The first pass had relied on text searches; this one used image search and checked every picture against the party's name. 58 unofficial wordmarks from the first pass were replaced and deleted.
- **Results**: 169 parties gained their latest result.
- **Websites**: 53 live party websites or official pages added.
- **New assemblies**: the seven parties in the Sámi Parliament of Sweden, both parties in Príncipe's Regional Assembly and the two opposition alliances in Rodrigues. Gagauzia and Rodrigues seats were added to existing parties.
- **Geography**: Príncipe (`ST-P`, with `ST-0` for São Tomé) is separate because regional parties hold its seats. Rebuilt with `node scripts/build-geography.mjs --party-regions`.
- **Correction**: the 2026 Preševo Valley list is no longer counted twice in Serbia.
- **Gaps** are listed in `COVERAGE.md`.

## 2026-12-23 Parliament window and linked organizations

- **Seat charts**: `data/parliaments.json` holds 324 chambers in 213 countries and territories. Each seat is counted once and each chamber links to the Wikipedia revision it came from. The older per-party seat records overlap and stay as separate evidence.
- **Organizations**: `data/affiliates.json` links 151 caucuses, factions, wings and allied organizations in 21 countries to the parties they work in. 102 of them have no party record and are not selectable on the map.
- **Legislators**: `data/legislators.json` lists 3,100 members of 13 chambers with their party, parliamentary group and organizations. 936 have more than one affiliation.
- **Parliament window**: seats with coalition arithmetic and an SVG download, a searchable member list, and an organization tree with profiles. It opens from the toolbar, a card for the selected territory, search and party profiles.
- **Wrong matches fixed**: the French Senate's Centrist Union was matched to Unitat Catalana by abbreviation. South Africa's Progressive Caucus is split into its four member parties.
- **Outdated labels**: a party listed in a sitting chamber is no longer shown as extra-parliamentary or of uncertain activity. Dissolved, merged and inactive records and personal edits are unchanged. The rule is `applyRepresentation` in `web/affiliations.js`.
- **Wikidata IDs**: 54 wrong IDs in the Americas catalog were corrected against the item of each party's own Wikipedia article, in the data and in its builder. The one on `us-wsb` was removed because it belongs to Socialist Alternative.
- **DSA**: the recorded House seats are now 2, the sitting members. The earlier figure of 8 included six representatives-elect who take office on 3 January 2027.
- **Tests**: seven unit tests and a fifth browser suite.

## 2026-12-23 Interface refresh and new map tools

- **Interface**: refreshed light and dark themes, wider party panel, larger logos, vote or seat share shown first, and party filters collapsed behind **Sort & filter**.
- **Search**: Ctrl+K finds territories, parties and actions.
- **Colour modes**: government role and founding era added. A colour key counts each group and highlights it. A party without a recorded role is shown as such, not as extra-parliamentary. Highlights are screen-only.
- **Filling**: four ready-made maps, and a paint mode that applies an auto-fill rule only where the user clicks.
- **Comparison and backup**: compare two saved maps, back up every map and custom party to one file, and import by drag and drop. Restoring only adds maps.
- **Tests**: unit tests for comparison, backup and party search. The browser checks are split into four suites that run at the same time; the existing checks were moved, not dropped.
- **Omitted**: a parliament seat chart, because recorded seats overlapped. It was added later the same day from separate chamber data.

## 2026-12-23 Parties represented in parliaments

- **92 profiles added** in 22 countries for parties that hold seats in national chambers or autonomous-region legislatures. The largest groups are Chad and Guinea after their latest elections, Philippine and Bangsamoro parties, Senegal, Italian regional lists, Aceh, India and Norway's Sámi Parliament.
- **Seats and results** recorded for existing profiles that lacked them, from reviewed election articles.
- **Logos**: 89 seated parties gained a sourced logo. 96 seated parties use an unofficial wordmark.
- **Empty fields filled** from Wikipedia infoboxes and Wikidata: websites, Wikidata IDs, founding dates, ideologies and positions. Recorded values were not overwritten.
- **Websites**: about 1,800 addresses were checked. 32 hijacked, expired or for-sale addresses were removed.
- **Geography**: Córdoba (`AR-X`), Santiago del Estero (`AR-G`) and Aceh (`ID-AC`, with `ID-0` for the rest of Indonesia) are now separate because regional parties hold seats there.
- **Gaps** are listed in `COVERAGE.md`.

## 2026-12-23 The Movement removed

At the user's request, The Movement is treated as a defunct international. Its registry entry and its one tag, on `be-pp`, are removed. The party itself is unchanged.

## 2026-12-23 Affiliations of the new communist parties

- **One tag added**: São Paulo Forum on `ec-pce-2012`. The Fourth International tag on `tn-lgo` now has a source from the International itself, and its founding year (2011) was added.
- **Notes added** to eight other profiles that have a documented tie short of membership, or none that is current, and to `es-pcpg`, whose affiliation on Wikipedia is not supported by its source.
- **Sources read**: member or section lists of ICMLPO, the Fourth International, the World Anti-Imperialist Platform, ILPS and IST, participant lists of the international communist meetings and seminar, European Communist Action's Wikipedia article, and the parties' own websites. The remaining gaps are in `COVERAGE.md`.

## 2026-12-23 Latin American Socialist Coordination

- **CSL**: 10 parties tagged from its official member list; only 2 were tagged before.
- **APDU**: the Bangladesh Nationalist Party tagged.
- **Method**: parties linked from the German, French, Spanish, Italian, Portuguese and Russian articles of the registered organizations were compared with the tags. All 429 articles were read. Matches were sorted by organization and the plausible ones checked in context; most untagged matches come from navigation menus, former members or parliamentary groups.
- **FUEN**: the National Self-Government of Germans in Hungary (`hu-mnoo`) tagged from the official list.

## 2026-12-22 Missing communist parties

- **54 profiles added** in 25 countries, for 52 organizations. Crvena akcija / Crvena inicijativa has one profile each for Croatia and Serbia, and Lasair Dhearg one each for Ireland and Northern Ireland.
- **Status**: 38 are active on dated evidence from 2025 or 2026. Four are banned (`es-pcer`, `in-kcp`, `in-mcpm`, `tr-dkp-communard`). Twelve are unverified because no recent dated activity was found.
- **Regional scope**: Kerala (`in-cmp`, `in-rspl`), West Bengal (`in-mfb`, `in-cprm`), Manipur (`in-kcp`, `in-mcpm`), Quebec (`ca-qc-pmlq`), Galicia (`es-pcpg`), Andalusia (`es-cut`), Kurdistan Region (`iq-kr-mdpk`) and Northern Ireland (`gb-lasair-dhearg`).
- **Artwork**: 37 profiles use sourced logos or publication mastheads, and 17 use unofficial PartyMapper wordmarks.
- **Method**: Wikipedia articles on communist parties without an end date were compared with the catalog, then each candidate was checked against its own website, news reports or election lists.
- **Gaps and omissions** are listed in `COVERAGE.md`.

## 2026-12-22 Rarely named organizations

- **KCK added** to the registry (Kurdistan Communities Union) and tagged on `ir-pjak` and `sy-pyd`.
- **Method**: this time names found in only one or two Wikipedia party articles were reviewed, and Wikidata's political internationals and European alliances without an end date. The other names are defunct, national or not party organizations.
- **Confirmed without changes**: CORI-CI against its own site (5 parties), Asia Pacific Greens against Wikipedia (22) and the Al Hurriya member page.

## 2026-12-22 Recently founded organizations

- **Three organizations added** to the registry: African Democratic Alliance for Freedom and Progress (ADAFP, founded February 2026), International Sovereigntist League (Paladins, founded September 2025) and Federal Union of European Nationalities (FUEN). 39 existing parties tagged.
- **14 parties added**: 12 ADAFP members, `es-fe-jons` and `it-ssk` (Friuli-Venezia Giulia only).
- **Correction to the previous entry**: the Wikidata comparison did list Paladins, and it could not show ADAFP. A count of every affiliation named in 6,982 Wikipedia party articles was used this time. Apart from the bodies listed in `COVERAGE.md`, the remaining names are dissolved bodies, parliamentary groups and national alliances.
- **CAPP**: its July 2019 page gives the same party counts as the 2016 list.

## 2026-12-22 Archived member lists

- **CAPP**: compared with the member list its own site showed in December 2016 (Internet Archive). 46 parties tagged, and three added: `ci-rdr` (unverified), `ke-tna` (merged) and `lr-congress-for-democratic-change`.
- **ALF**: the tag moved from `eg-free-egypt` to `eg-freedom-egypt`. The federation's own list (archived November 2017) names the party of Amr Hamzawy.
- **AHLN**: `jo-num` tagged as the Jordanian observer.
- **APPI**: all parties of the bureau named in November 2026 were already tagged.
- **Missing organizations**: parties' memberships in Wikidata were compared with the registry, for organizations with at least two catalog parties. No active one was missing. The rest are dissolved bodies, European Parliament groups, national alliances and other non-party bodies.

## 2026-12-22 Missing organizations and unread member lists

- **Five organizations added** to the registry, with 41 tags on their listed members: Al Hurriya Liberal Network, Former Liberation Movements of Southern Africa, Central-Eastern European Green Left Alliance, Liberal South East European Network and Free Palestine Party. They came from comparing the registry with Wikipedia's lists and categories of political internationals and European alliances.
- **PPI** now follows the member page on its own site: 12 tags removed (six former members, six unlisted parties), Denmark's dissolved party tagged and Spain's Partido Pirata added.
- **PPEU** now follows its register of 28 December 2025: eight tags removed.
- **IALP**: `es-libertarian-party`, `epm-fr-plib` and `ao-pl-ialp` tagged again. The first is on the IALP's own page, the other two are on Wikipedia's current table. `epm-be-volksliga`, `ar-lla` and `ge-fpp` removed.
- **ICAPP**: three participants skipped earlier were identified and added: `ph-inang-mahal`, `pg-rdp` and `sb-idp`.
- **FFN**: the dissolved Syrian Ba'ath Party tagged.
- **PEL and Progressive International**: compared with the lists on their own sites. No party was missing.
- **Not added, because defunct internationals are no longer affiliations:** AEN, AENM, EuroNat, MELD, AIDE, MER, EAFD, Five Star Direct Democracy, TEAM, Libertas.eu and CCOMPOSA.

## 2026-12-22 Defunct internationals removed

At the user's request, defunct internationals are no longer affiliations. This reverses the dated tags added earlier the same day.

- **242 tags removed** for 20 bodies that the registry marks as dissolved or historical, with the supplement rows and source links that existed only for those tags. The parties themselves are unchanged.
- **24 registry entries removed**: every defunct body without roster evidence, 15 of them from the workbook.
- **Kept**: the dated roster evidence and the 11 registry entries it refers to, because some organizations take their ideology from them. Profiles still show these as roster roles. The Ba'ath entry also stays, because its national factions are separate parties.
- The CRFI tags were also removed from `scripts/build-north-america.mjs`, so a rebuild does not restore them.

Removed tags, for reference. The sources are in commit 049ed462.

- LSI / Labour and Socialist International (1923–1940): `am-arf`, `at-spo`, `ch-sp`, `cz-socdem`, `de-spd`, `dk-a`, `epm-pl-pps`, `es-psoe`, `fi-sdp`, `gb-lab`, `lt-lsdp`, `lu-lsap`, `no-ap`, `se-s`, `ar-ps`, `uy-ps`, `hu-mszdp`, `lv-lsdsp`, `pl-jewish-labour-bund`
- 2I / Second International (1889–1914): `am-arf`, `at-spo`, `ch-sp`, `cz-socdem`, `de-spd`, `dk-a`, `epm-am-sdhp`, `epm-pl-pps`, `es-psoe`, `fi-sdp`, `gb-lab`, `lt-lsdp`, `lu-lsap`, `no-ap`, `se-s`, `us-slp`, `ar-ps`, `hu-mszdp`, `lt-jewish-labour-bund`, `pl-jewish-labour-bund`, `ru-jewish-labour-bund`
- BI / Berne International (1919–1923): `am-arf`, `cz-socdem`, `de-spd`, `dk-a`, `gb-lab`, `se-s`, `hu-mszdp`
- Comintern / Communist International (1919–1943): `at-kpo`, `es-pce`, `fr-pcf`, `gr-kke`, `lu-kpl`, `no-ap`, `pt-pcp`, `se-v`, `gb-communist-party-of-ireland`, `us-cpusa`, `ca-communist`, `cr-pvp`, `pa-ppp`, `sv-pcs`, `jp-jcp`, `co-pcc`, `cl-pcch`, `ar-pca`, `pe-pcp`, `uy-pcu`, `br-pcb`, `ec-pce`, `py-pcp`, `ve-pcv`, `ph-pkp1930`, `za-sacp`, `iq-icp`, `lb-lcp`, `cn-ccp`, `mn-mpp`, `vn-cpv`, `lk-cpsl`, `mm-cpb`, `in-cpi`, `lv-communist-party-of-latvia`, `lt-communist-party-of-lithuania`, `dk-dkp`, `no-nkp`
- IWUSP / International Working Union of Socialist Parties (1921–1923): `at-spo`, `ch-sp`, `es-psoe`, `ru-jewish-labour-bund`
- L5I / League for the Fifth International (1984–2025): `at-workers-perspective`, `ch-mas`, `de-gam`, `se-workers-power`, `pk-rsm`, `gb-wp`, `ie-org-2850`
- EACL / European Anti-Capitalist Left (2000–2013): `be-lsp-psl`, `be-sap`, `ch-bfs-mps`, `dk-enhedslisten`, `epm-ch-sol`, `epm-gb-ssp`, `epm-ie-pbp`, `es-anticapitalists`, `es-iu`, `fr-npa-a`, `gb-socialist-party-england-and-wales`, `gb-swp`, `ie-sol`, `it-prc`, `lu-dl`, `pt-be`, `se-sp`, `pl-labour-party`, `gb-respect`, `es-euia`, `tr-sol-parti`, `de-dkp`, `fr-org-3129`, `de-org-3126`, `de-org-3127`, `gr-org-3128`, `gb-org-670`, `es-org-3138`, `es-org-3139`, `ch-org-3137`, `gb-org-3145`, `gb-org-543`
- ECI / European Communist Initiative (2013–2023): `by-belarusian-communist-party-of-workers`, `gb-ncp`, `ge-sekp`, `gr-kke`, `hr-srp`, `mk-kpm`, `mt-pkm`, `ru-rkrp`, `bg-party-of-the-bulgarian-communists`, `ru-cpsu-2001`, `at-pda`, `fi-ktp`, `fr-pcrf`, `ie-workers-party`, `es-pcte`, `se-skp`, `tr-tkp`, `ua-sku`, `no-nkp`, `pl-kpp`, `rs-nkpj`, `sk-kss`, `fr-prcf`, `es-pcpe`, `hu-munkaspart`, `lv-lsp`, `it-partito-comunista`, `bg-skb`, `lt-slf`, `dk-org-81`, `md-org-2877`
- ADDE / Alliance for Direct Democracy in Europe (2014–2017): `de-afd`, `epm-cz-svobodni`, `epm-gb-ukip`, `fr-dlf`, `se-sd`, `be-pp`
- 1I / First International (1864–1876): `de-spd`, `dk-a`
- EUD / Europeans United for Democracy (2005–2017): `dk-n`, `epm-fr-mrc`, `it-italian-animal-welfare-party`, `se-jl`
- AoD / Alliance of Democrats (2005–2012): `epm-ad-lda`, `epm-be-mcc`, `epm-fr-modem`, `es-pnv`, `lt-dp`, `us-dem`, `do-prd`, `tw-dpp`, `cl-pdc`, `uy-fa`, `id-pdip`, `sg-sdp`, `mv-mdp`, `my-gerakan`, `ph-lp`, `th-dp`, `za-da`, `iq-kdp`, `eg-dfp`, `sd-liberal`, `hk-dp`, `kh-candlelight`, `lk-lpsl`, `in-inc`, `sn-pds`, `il-kadima`, `sk-ls-hzds`, `es-udc`
- Cominform / Communist Information Bureau (1947–1956): `fr-pcf`
- CRFI / Coordinating Committee for the Refoundation of the Fourth International (2004–2020): `gr-eek`, `it-pcl`, `tr-dip`, `us-workers-action`, `ar-po`, `uy-pt`, `br-pco`, `bo-org-2908`, `br-org-2910`, `cl-org-1036`, `fi-org-2911`, `mx-org-2914`, `ps-org-2915`, `ve-org-2919`
- ITO / International Trotskyist Opposition (until 2025): `it-pcl`
- IRMC / International Revolutionary Marxist Centre (London Bureau, 1932–1940): `no-ap`, `pl-jewish-labour-bund`
- RIM / Revolutionary Internationalist Movement (from 1984, defunct): `tr-tkp-ml`, `tr-mkp`, `us-rcp`, `cl-pcr`, `ir-cpi-mlm`, `af-cmpa`, `lk-ccp-maoist`, `np-ncp`, `np-cpn-masal`, `bd-cpbml-dutta`, `bd-pbsp`, `bd-maoist-bolshevik-reorganisation-movement`, `co-org-2889`, `do-org-2891`, `ht-org-2892`, `ir-org-2895`, `it-org-2898`, `pe-org-2902`
- WIRFI / Workers International to Rebuild the Fourth International (1990–2015): `na-wrp`, `za-org-1240`, `za-org-1098`
- White Int. / White International: `es-udc`
- TSN / Towards a New International Tendency / The Socialist Network: `cy-org-2975`, `pk-org-2976`, `se-org-2974`

## 2026-12-22 Closing the open membership gaps

Worked through the gaps listed in `COVERAGE.md` and added what a source supports: 40 existing parties tagged and 43 parties added, all with PartyMapper wordmarks.

- **ICAPP**: compared the participant lists of the 4th, 5th, 7th, 9th and 10th assemblies and the speakers of the 6th. 35 existing parties tagged and 27 added, most of them dissolved, such as the Uri Party, the Democratic Party of Japan and the Liberty Korea Party.
- **São Paulo Forum**: tagged `mq-cncp`, `do-ppt` and `dm-dlp`. Added the Dominican Workers' Party, Convergence and New Nation Alternative (Guatemala), Partido Patria Libre (Paraguay) and Partido del Pueblo (Peru).
- **UNPO**: tagged the Gilgit-Baltistan United Movement (admitted in 2024). Added the South Azerbaijan Democratic Party, limited to Iranian Azerbaijan.
- **European organizations**: tagged the Estonian Left Alliance (ELA). Added Justice and Brotherhood (Romania, ESN), the White and Red Movement (Poland, Patriots) and Vlaanderen Identitair (APF).
- **Others**: added Guatemalan Christian Democracy (CDI, dissolved 2008) and the six missing World Ecological Parties members. The Democracy Union of Africa's own directory names 18 parties, and all were already tagged.
- The number of unverified parties outside Egypt that can be picked rises from 7 to 17 in `tests/catalog.test.mjs`.

## 2026-12-22 São Paulo Forum, ICAPP, UNPO and ICOR members

Compared the four organizations with the best lists available: ICOR's own member list, ICAPP's official participant lists for the 8th, 11th, 12th and 13th General Assemblies, and Wikipedia's member tables for the São Paulo Forum and UNPO, whose sites refuse automated requests.

- **ICAPP**: 40 parties tagged, each citing the assembly list that names it. The 13th list is dated 30 October 2026, before the assembly, and names the delegates of three parties as "TBC" (`jo-ncp`, `kr-rkp`, `kr-rp`).
- **ICOR**: tagged its three inactive members, because its page counts them among its 63 members. This reverses the earlier choice for `gr-koe`. Removed the tag from eight organizations that are not on the list: `bd-cpb`, `in-pcc-cpiml`, `np-pprfn`, `rs-partija-rada`, `cl-pcap`, `pe-pcml-icor`, `ve-ps-gdt` and `tn-watad`.
- **UNPO**: added two exiled Iranian parties, the Balochistan People's Party (`ir-bpp`) and the Democratic Solidarity Party of Al-Ahwaz (`ir-dspa`). Both are regional, so Iran gained the regions `IR-SB` (Sistan and Baluchestan) and `IR-KZ` (Khuzestan). `scripts/build-geography.mjs` now snaps inland borders to outline points up to 0.35° away, because the outline has few points near Zabol.
- **São Paulo Forum**: tagged Peru's dissolved Tierra y Libertad. All other catalog parties on the English list already had the tag.

## 2026-12-22 Members of recently dissolved internationals

Reviewed what the affiliation fields of 6,982 linked party articles list but the catalog does not. That left 242 pairs after setting aside former memberships and tags removed earlier.

- **Seven dissolved bodies had roster evidence but few or no tags.** Their documented members are now tagged, as for the Comintern: EACL, ECI, RIM, CRFI, L5I, ITO and WIRFI. Their labels now show that they have ended.
- **Other tags added**: the parties that were still members when they dissolved (for example the PDS and Synaspismos in the European Left, and CDC in ALDE), Kuwait's Islamic Constitutional Movement (Muslim Brotherhood), the Houthis and the State of Law Coalition (Axis of Resistance), Green Party Northern Ireland (Global Greens), and the French branches of the PNV (EDP) and ERC (EFA).
- With the dissolved bodies this is 126 tags.
- **Removed three CRFI tags** (`mx-ls`, `nz-cwg`, `kr-bg`). None is on the member list and no source supported them.
- Left untagged: "historical or uncertain" roster connections, EACL observers, RCIT and Permanent Revolution, which split from the L5I, and the Colombian PCC-ML, because RIM's member was its Mao Tsetung Regional Committee.
- Not added from the party articles: coalitions whose member parties hold the seat, observers and "cooperation", regional branches of a tagged party, and claims that the organization's own list does not support.

## 2026-12-22 Second check of the internationals' members

Read the member lists on the organizations' own sites and compared them with the tags in both directions. Also compared Wikidata membership statements and the affiliation fields of the parties' own Wikipedia articles.

- **Six tags restored** that earlier checks had removed. CDI's party map lists the Dutch CDA, Bulgaria's SDS and Peru's PDC, but keeps the names in script data. The IST directory lists Austria's Linkswende and Norway's Internasjonale Sosialister; the "former affiliate" Left Turn on Wikipedia is the American group. The European Greens admitted the Turkish Green Left Party on 13 December 2026.
- **Seven tags added**: CDI for Chile's Demócratas, Lebanon's Christian Democratic Union and Nicaragua's Conservative Party; Social Democracy Asia-Pacific for the SNLD, the DPNS and Move Forward, which it still lists although they are dissolved; WFDY for the Young Communist League of Canada.
- **Four members added to the catalog**: the Movimento Lega Marxista Rivoluzionaria in Italy (UIT-CI), Centelhas and Ecossocialistas in Brazil, and the Jammu Kashmir Awami Workers' Party (all Fourth International).
- Merged `sv-brp` into `sv-org-2757`. Both were the Salvadoran Bloque de Resistencia y Rebeldía Popular. The old ID still resolves.
- Que Faire (France) and Internationella Socialister (Sweden) stay untagged although the IST directory lists them: the first site stops in 2015 and the second is a placeholder.
- Supporting groups of Internationalist Standpoint, meeting participants and joint signatories stay roster evidence, as before.

## 2026-12-22 Affiliation autofill list

- The **By European or international affiliation** list is sorted by party count, largest first, with ties in alphabetical order.
- Every option reads `ABBR / Name (count)`. Previously some organizations had no count or abbreviation.
- Organizations with their own worldwide records share one option with their affiliation tag. This removed second entries for the Bolshevik Tendency, the ITC, the Progressive Labor Party and four International Communist Parties. It also lets ICT, IGCL and IP fills use their national sections.
- MERA25 is part of the DiEM25 option. The general Ba'ath option is gone because its parties are all in the Iraqi- or Syrian-dominated faction options. Party profiles keep their tags.
- Counts include an organization's own worldwide record where the catalog has one.

## 2026-12-22 Missing members of internationals

Compared the member sections of every registered organization that has an English Wikipedia article with the catalog, this time looking for members without a tag. Current members of the active bodies were almost all tagged already.

- **Added 88 tags**: 37 Comintern, 26 Alliance of Democrats, 9 UNPO, 5 ADDE, 4 ARF, 3 EUD, 2 London Bureau, 1 Cominform and 1 World Agudath Israel. Parties founded after a historical body ended are not tagged, even where they carry the name of a former member.
- The labels of the six dissolved bodies among them now carry years, as the Labour and Socialist International does.
- **Corrected 12 European Parliament groups**, mostly 2026 changes. BBB and DPS sit with the ECR, the Partei des Fortschritts with Renew, Reconquête, Republika and Stačilo with the ESN, and the Luxembourg ADR is non-attached. APS, UDI and DemoS had no group. Greens and Left Alliance sits in two. KSČM lost its group because its only MEP left the party.
- Junts stays non-attached. Wikipedia lists it under both Renew and the non-attached members, and press reports from November 2026 say its MEP had not joined Renew.
- Added the present name of Everybody's Hungary People's Party as an alias.

## 2026-12-22 Berne International

Added the Berne International (1919–1923), the post-war attempt to restore the Second International, as a dissolved international and tagged seven parties. The Swiss SP was left out because the Swiss delegation at Geneva was the Grütli Union. The Czech National Social Party was an observer.

## 2026-12-22 One green party in Solomon Islands

Merged `sb-sigp` (Solomon Islands Green Party) into `sb-greens` (Green Party Solomon Islands). The Political Parties Commission approved one green party on 31 December 2018, the 2019 and 2024 results and the APGF member list name only that one, and `sb-sigp` cited nothing but the Global Greens page. The old ID and name still resolve to the merged entry.

## 2026-12-22 Mergers into the Jordanian National Union

Marked the Blessed Land Party and the Jordan Youth Party as dissolved in July 2025, when the election commission approved their merger into the National Union. Their 2024 seats, two and one, are now historical. Sources differ between 16 and 17 July, so only the month is recorded. The National Union keeps its five listed seats: the [Jordan Political Parties Monitor](https://jppm.info/) credits it with three in 2024, so five may already include Blessed Land's two.

## 2026-12-22 Two-and-a-Half International

Added the International Working Union of Socialist Parties (Vienna or Two-and-a-Half International, 1921–1923) as a dissolved international and tagged the SPÖ, the Swiss SP, PSOE and the Russian entry of the Jewish Labour Bund. Its other members, such as the USPD, SFIO, ILP and Mensheviks, are not in the catalog.

## 2026-12-22 Memberships left unconfirmed by the first pass

Looked for better lists for the organizations whose tags the first pass could not check. UPLA (29 members), ODCA, RELIAL, COPPPAL (72) and the APGF publish member pages, and Sovintern has a directory of 121 entries.

- **Removed 60 tags**: 5 UPLA, 14 ODCA, 10 RELIAL, 7 COPPPAL, 3 APGF, 19 Global Greens and 2 DiEM25 (Razem left in 2022, LIVRE in 2019). Each is an `affiliation-check-…` supplement that cites the list. Primary records are unchanged.
- **Cited 59 tags** that had no source for the membership, as `affiliation-source-…` supplements: 33 of them Sovintern, the rest ODCA, UPLA, RELIAL, COPPPAL, ALBA, ILPS and DUA.
- **Added two parties** that were missing: the Scientific Socialist Communist Party, Nepal (`np-sscp`, Sovintern) and Voluntad Humanista Social Cristiana, Nicaragua (`ni-vhsc`, ODCA). Both are unverified and use PartyMapper wordmarks.
- Partial lists were used only to confirm tags, never to remove them. [COVERAGE.md](COVERAGE.md) names the organizations that remain unconfirmed.

## 2026-12-22 Logos for 6 of the last 19 leading and governing parties

- Added Chile Grande y Unido and Le Progrès (Réunion) from Wikimedia, the Blessed Land Party and Hiwar (Mauritania) from news reports, the Islamic Association of Physicians of Iran from its website, and Advance PNG from a photograph of its launch banner. The Chilean file is tagged public domain. The Réunion logo is non-free and shows the party's earlier name. The others state no reuse license.
- The Advance PNG emblem is a small crop. The Hiwar image was cropped to remove a news agency mark. The Chilean and Iranian logos had transparent backgrounds and now sit on white.
- Corrected the abbreviation of the Comorian `km-pri` from PRI to PARI, and replaced the Iranian association's website with its current one.

13 parties remain in the [gap list](docs/leading-party-gaps.md), each with what the search found.

## 2026-12-22 First International

Added the First International as a dissolved international and tagged Socialdemokratiet (founded in 1871 as its Danish section) and the SPD (its predecessor, the SDAP, declared itself the German branch in 1869). The Socialist Labor Party of America was left out: it was formed by a unity congress days after the International disbanded in July 1876. PSOE dates from 1879.

## 2026-12-22 Memberships of internationals and Europarties

Compared the tags of every registered international with its member list: the organization's own list where it could be read (SI, Progressive Alliance, IDU, CDI, LI, EPP, ECPP, EFA, Patriots, COPPPAL, PPI and others), otherwise its Wikipedia article. The main fault was old or unsupported tags; few members were missing.

- **One label each.** Spelling variants such as the ALDE ones are merged, and every organization now reads "Abbreviation / Name". Former names stay searchable as aliases. Qualifiers such as "observer" or "until 2018" moved to the party notes, and ended memberships were not turned into current ones. World Agudath Israel, the ARF and UNPO gained registry records because parties already carried them.
- **Removed 581 tags** that a list contradicts, from SI, Progressive Alliance, PES, LI, ALDE, IDU, CDI, EPP, ECR, ECPP, EFA, EGP, EDP, ESN and Patriots, plus parties listed as former members of the IALP, FSP, IST and PEL. Examples: SPD and Labour (NZ) in the SI, Fidesz in the EPP, the UK Conservatives in the ECR. Each removal is an `affiliation-check-…` supplement that cites the list; primary records are unchanged. Removals skip parties marked defunct.
- **Added missing tags** as `affiliation-add-…` supplements, mostly French overseas branches of PS, LR, RN, LFI and Les Écologistes, and members of the APF and the Axis of Resistance.
- **Added two parties**: Magyar Szociális Zöld Párt (WEP) and Nation (APF), both with PartyMapper wordmarks. The Canadian provincial Greens stay merged into the Green Party of Canada, as decided earlier.
- Saved maps that still use a retired Europarty entry now resolve to member parties before alliances. Merging the EPP label had made Germany resolve to CDU/CSU instead of the CDU and the CSU.

## 2026-12-22 Second International

Added the Second International as a dissolved international and tagged 21 entries from Wikipedia's table of affiliated organizations, with each party's years in its source note. The Jewish Labour Bund is tagged in its Polish, Lithuanian and Russian entries, because the table lists it for all three. Parties that share a name with an affiliate but were founded after 1914 were left out.

## 2026-12-22 Labour and Socialist International

Added the Labour and Socialist International as a dissolved international and tagged 19 former members from its Wikipedia member table. The tag carries the years 1923–1940 so that it does not read as a current affiliation, and each source note gives the party's own membership years. Successor parties that are separate organizations were left out.

## 2026-12-22 Logos for 50 more leading and governing parties

Replaced generated marks on 50 of the 69 profiles in the [gap list](docs/leading-party-gaps.md). 19 remain, each with its search result.

- Sources are party profile pages, election registers in Thailand and Macau, the Kurdistan Parliament, party websites and documents, and artwork reproduced by news outlets, universities and Africa Elects. Each record names its source and says when the image was published by a third party. None states a reuse license.
- Huqooq and Objectif Réunion had transparent backgrounds that hid their dark lettering, so they now sit on white.
- Cropped: the Jiusan Society, Tayo, Soualiga Action Movement, and three Papua New Guinea emblems taken from Devpolicy's 2021 sheet, which are small.
- Weaker evidence: the People's First Party (PG) mark comes from a video by an unidentified uploader and differs from the 2021 Devpolicy emblem. The Makatizens United mark is from its 2022 slate. Team Gibbs, Objectif Réunion and Soualiga Action Movement use election artwork.
- Corrected the Thai name of `th-ppp` to พรรครวมพลังประชาชน, as registered under code 255. The earlier name stays as an alias.

Four sources are cited by image address because the article page could not be opened. Rejected namesakes and wrong marks are listed in the gap list. No Wikimedia requests were made.

## 2026-12-22 Logos and websites found at new domains, and newspaper mastheads

Replaced generated artwork on 23 more workbook-linked profiles:

- 13 from organization websites that were missing from the catalog or replaced a directory link: Bultza, Vzdor, MLGS, Risorgere, Akcja Socjalistyczna, SOAL, TMB, the Australian ACF, IST Uruguay, UMLP, PCR Secolul XXI, Que faire and RCIT Britain.
- The Bolivian PCB-MLM header, the UPML emblem cropped from its site banner, and the American Party of Labor mark from an archived 2018 copy of its earlier site.
- 7 profiles show the masthead of the organization's own newspaper or magazine, because no separate emblem was found: Il Comunista, Le Prolétaire, Sınıf Mücadelesi, Das Rote Tuch, Lotta di classe, and Kakehashi for both JRCL and NCIW, which publish it jointly. All but Il Comunista are crops, as each record says.

None of these sources states a reuse license.

Set or corrected 18 websites. The Galician PCRG site was added, but its server refused the logo file. The American Party of Labor domain has expired, so its link is now an archived copy.

Correction: Risorgere was rejected in an earlier pass. Its website lists membership of the World Anti-Imperialist Platform, which matches the workbook. The PCR Secolul XXI banner carries the party's full name, unlike the generic emblem rejected before.

Not used: Organizzazione per il partito comunista del proletariato for the Italian Communist Platform, Partija rada for the Bosnian party, the parent logo on the LIS France site, and unrelated sites that share a name or initials. The ALBA, ILPS, WAP, ICOR, CIPOML, IST, UIT, LIT and LIS directories show no member logos.

## 2026-12-22 EPIL and Now the People

Added registry records for the European Party for Individual Liberty and Now the People, bringing the registry to 205. Tagged three EPIL members (Partei der Vernunft, Libertaire Partij, Partido Libertario) and the eight listed Now the People members. EPIL's site is online but names no members, so its present membership is unconfirmed. Now the People is kept separate from the European Left Alliance, which most of its members founded in 2024.

## 2026-12-22 Logos from other Wikipedia editions and archived sites

Searched the remaining workbook-linked profiles that used generated artwork and replaced 16 marks:

- 5 from Wikimedia: RSB and isl from German Wikipedia, KNK from Kurdish Wikipedia, the Communist Party of Kazakhstan from Chinese Wikipedia and FAO from Commons. FAO is public domain. The Kazakh file is fair use only, the KNK file page states no license, and the German files carry the "Logo" tag.
- 5 from archived organization websites: Radical Socialist, Partido Comunista (LCFI), Pioneer Group, Espacio Alternativo and International Socialists (South Africa). The Espacio Alternativo mark is its Catalan-language version, converted from GIF to PNG. The South African mark was published under the later name Keep Left.
- 4 from live organization websites: Nuova Egemonia, Unión Comunera, Marxist Alternative for ng-wa, and Octubre Rojo, the current name of ar-org-1015.
- 2 from the organizations' Telegram and Instagram accounts. The Korean Bolshevik Group account is identified by name only.

Rejected marks include Argentina's PSL for the Spanish Socialismo y Libertad, a courier company that shares the initials of the Inquilabi Communist Sangathan, the Unidad de Izquierda Revolucionaria mark, the Røde Fane emblem for the Danish Committee Red Star, generic hammer and sickle images, campaign posters, flag photos and personal accounts.

The Commons file search by name is now complete for these profiles and found nothing usable. A few Wikipedia language editions were not reached because of rate limits.

Correction: the earlier count of 288 generated marks included two official wordmarks, cy-org-2975 and at-org-893. The count is now 271, which includes ca-partisan-qc, added to the workbook-linked set the same day.

## 2026-12-22 Leading and governing parties

Checked 976 profiles: the governing choice and the largest groups in every territory, plus all recorded cabinet, support and main-opposition parties. 81 had no sourced logo. Every governing choice and every largest group except one, the Macau Business Interest Union, already had artwork.

- Added 17 logos. 14 replace initials: UNE (Guatemala), Citizens Coalition for Change, Democratic Congress (Lesotho), PNP (Curaçao), Saint-Barth d'Abord, Party for Progress, Solomon Islands United Party, Melanesian Alliance, Fivoi, Ruam Jai Thai, Al-Rashad, the Arab Project, Azm and Namaa. The PLP of Sint Eustatius and Les Loyalistes now use their own marks in place of territorial arms, and the Strong Armenia Alliance replaces a PartyMapper wordmark. 15 are Facebook profile images and two come from official websites. None states a reuse license. Each evidence field says how the account was identified. The Fivoi image is cropped at the right edge.
- Gabon's RPM approved its absorption by the governing UDB on 26 November 2026. It is now dissolved and its three seats are historical. The UDB seat count is unchanged because no source gives a new total.
- Corrected the name of Saba's PEP to Party for Progress, Equality and Prosperity, and the English name of Forward Guernsey, which carried its predecessor's name.
- Added ideology and position for Strong Armenia, Forward Guernsey, Your Macedonia and the Northern Cypriot Democratic Party, with a founding date for the last. Added sources for Le Progrès, Objectif Réunion, Generation Hope and Chile Grande y Unido.
- Replaced the offline websites of UNE and the PNP with their Facebook pages and added sites for the Democratic Congress and Al-Rashad. Removed forsyria.org, which now shows a blank blog.

Rejected the M21 image (a list number), Al-Hikma's logo for the wider Alliance of Nation State Forces, a stock flag for Tayo and several namesakes. Wikimedia rate limits stopped its search partway, and the Internet Archive was offline. Wikipedia lists logo files for the Democratic Congress and the CCC, and the Catalan article lists one for Rwanda's Liberal Party. The Rwandan file was not retrieved. The remaining gaps are in [docs/leading-party-gaps.md](docs/leading-party-gaps.md).

## 2026-12-22 Registry records for every affiliation

Parties carried 103 affiliation labels, such as SI, IDU and Global Greens, with no registry record. TSN and other small internationals had a record but no tagged party, so neither profiles nor autofill showed them.

- Added 74 registry records, bringing the registry to 203: 67 for bodies that parties were already tagged with, and seven for bodies missing altogether (SAMAK, Social Democracy Asia-Pacific, Coordinación Socialista Latinoamericana, World Ecological Parties, Alliance for Peace and Freedom, World Union of National Socialists, International Workers Committee). Older name variants resolve to the same records.
- TSN: tagged Socialistiska Nätverket, Αριστερή Πτέρυγα (Socialistiki Ekfrasi) and Revolutionary Struggle. The Swedish group's page names all three as constituents. The registry keeps TSN as historical because its current activity is unverified.
- Tagged members of eight other registered bodies that had none: SoB, the International Communist Review, IMHO, Lotta Comunista, PLP, A-APRP (GC), Emancipación and WIN. This pass added 51 tags in total, as affiliation-add supplements with their sources.
- New records never pass an ideology to parties. A test fails if a new affiliation label has no registry record.
- Autofill lists any registered international that is not dissolved and has a placeable party. Its counts include selectable parties of unverified activity, which autofill already placed.

## 2026-12-22 Requested internationals: records and affiliations

Checked the 61 registry entries behind the requested list of internationals against their own directories where reachable, then the workbook and its source register (communist-internationals-affiliations.md).

- Registry: added 14 missing websites and replaced two, added or corrected founding years for 13 entries, closed seven truncated Wikipedia URLs and recorded alternative abbreviations (LIT-CI, IWU-FI, CPR-FI, CIPOML, LIS and others). OCRFI is the committee founded in 2016 and is active. The 1972–1993 body was a different organization.
- Misattached evidence: the ECA and ECI rows for the KKE were on the KKE (m-l), the ECA row for the TKP was on the Socialist Liberation Party, and the WAP signature of Partisan Québécois was on the Parti Québécois. All now sit on the right profile.
- Removed 85 tags that the member lists do not support for ECA, ELA, PEL, UIT-CI, IWL-FI, ISL, ISA, ICOR, WAP, PI, ICMLPO, IST, FI, IFA, ISp and PR-CFI. Each removal is an affiliation-check supplement citing the list used. The primary records are unchanged.
- Added 44 missing tags for founding or listed members of ICL-M, CRIR, CORI-CI, CERCI, OCRFI, NTI-CI, ISA-R, ICFI-WRP, IBT, WAP, UIT-CI, IPA, LCFI, FI, FI-P, La Marx and the IMCWP. The ICL-M tags follow the 2022 founding declaration, which does not show present membership.
- Added five IWL-FI sections from its site (Ecuador, Mexico, India, Pakistan, Russia) and worldwide records for the Bolshevik Tendency and the ITC, which name no national sections. All seven use PartyMapper wordmarks.
- Profiles link each registered affiliation to the international's website or article. Autofill offers an active registered international even when it has only one active party. Alternative abbreviations are searchable.

Kept be-pc-wb in the PEL: the EU authority's February 2026 register lists it, although the later statutes do not.

## 2026-12-22 Logos from member directories, archived sites and mastheads

Searched the 325 workbook-linked profiles that still used generated artwork and replaced 37 marks:

- 16 from the organizations' own pages, their internationals' pages or a news report. Nine of these are the mastheads of ICL section newspapers, which name the publication and not the section.
- 11 from Facebook and Instagram profile images. These accounts are identified by name and description only. The Costa Rican OSR uses the mark of its publication, La Izquierda Diario Costa Rica.
- 10 from live websites, a member directory and archived copies of sites that are now offline or changed. The Swiss Communist Party file was over 4 MB and was resized to 800 px.

None states a reuse license, and each record says so.

Two website links now point to archived copies: gauche-anticapitaliste.ch serves an online casino, and communisteswalloniebruxelles.org is a parked domain.

Rejected marks include the Mexican MTS logo for the Korean MTS, the Maoistskaya Liniya channel for the Union of the Maoists of the Urals, Unidad de Izquierda Revolucionaria for Colectivos Unidos, Sicilia Libertaria for the FAS, a publisher's logo for ar-org-1086, a plain red star for ca-org-467, white-on-transparent logos, photos and personal accounts.

The Wikimedia Commons file search is incomplete: 31 of 71 requests failed, mostly from rate limiting. It produced no usable file. No archived copy was found for the sites of mq-grs, mx-fpr, ch-osl, us-rol and si-fao.

## 2026-12-22 Logos from social media profiles

Searched public social media pages for the 398 workbook-linked profiles that still used generated artwork, without signing in anywhere. Candidate accounts came from links on the organizations' own sites and their internationals' directories, then from likely account names. Web search did not surface usable accounts. Reviewed 138 images for 111 profiles and kept 73, taken from Facebook, Instagram, YouTube and Telegram.

The evidence field states how each account was identified. 32 are linked by the organization or its international. The other 41 match on account name and description only, which is weaker evidence. No profile image carries a reuse license, and each record says so. The accounts were not added as websites.

Rejected personal accounts, photos, posters, default avatars and the marks of a parent international. Also rejected accounts whose identity could not be confirmed: an Izquierda Soberanista emblem with Argentine flags for the Chilean profile, Partija rada, Tejiendo Pueblo, Pueblo Unido, Fronte Popolare, Socialist Core, Liga Socialista and Risorgere. The Nigerian RSM candidate was a Pakistani organization, and Socialists for Independence is not confirmed to be the Scottish SIS. The Piattaforma Comunista account now uses another organization name, so its mark was not applied.

## 2026-12-22 Logos for remaining generated marks

Searched all 411 workbook-linked profiles that still used generated artwork, including primary records, which earlier passes had skipped. The search checked each profile's own Wikidata logo (P154), its Wikipedia infobox and its website. It skipped Wikidata items and articles shared by several records, because those describe an international or a list, and it skipped the 74 websites searched earlier. It returned 50 candidates. 26 came from international roster pages that records use as their website and showed the international's logo, so they were rejected.

Visual review kept 13 of the remaining 24. Commons or Wikipedia infobox logos: Sortu, the Nuevo Partido Socialista (Costa Rica), Fuerza del Pueblo, the Bulgarian BKP and the Red Fraction of the Communist Party of Chile. Fuerza del Pueblo and the BKP are non-free English Wikipedia files and are marked as such. Website artwork: Subverta, the Grupo Libertario Vía Libre, Reform & Revolution and La Aurora; mastheads of La Gauche, La Voz Obrera and the International Marxist-Humanist; and the Revista Movimento icon for MES. Rejected a Facebook icon, a Joomla logo, a stock icon, a plain hammer and sickle, two newspaper pages, two white marks that would be invisible on the map, a person’s photograph, the Transnistrian state arms and a betting site icon.

The KNK's domain now hosts an unrelated football betting site, so its website is now the 2018 archive of the KNK's own site. A branding test that sampled bg-bkp as a placeholder now samples af-mloa.

## 2026-12-22 Wikipedia and Wikidata sweep

Reran the title search that was stopped earlier. It covered the 535 workbook-linked parties missing a Wikidata ID or Wikipedia link and returned 201 candidate items. 48 belonged to primary records that already hold a `wikidataId`. Most of the 35 existing-link hits were section records whose Wikipedia link deliberately points to their international, a list of parties or a disambiguation page. Those records were left unchanged.

Applied 22 matches after checking the country, the item type and, where the title alone was ambiguous, the article text. Primary records receive the ID through their roster supplements. Supplements may now fill a missing `qid` in `web/state.js`, but never replace a known `qid` or `wikidataId`. The matches are the PSTU (Argentina), SOAL, the People's Empowerment Party, the Freedom Socialist Party, the Frente Popular Darío Santillán, the PCB (MLM), MES, Marcha Patriótica, the Costa Rican PRT, FAO, marx21, ISO Ghana, the PCP (independent), the Proletarian Party of Peru, Keep Left, Socialist Workers Thailand, Suara Bangsamoro, Workers' Solidarity (South Korea), the KNPB, Sosialistiliitto, WIRFI and the GRS. The matches added 30 Wikipedia language links and 9 founding years. Each record cites its Wikidata item as a CC0 source.

Rejected the 1930s Gauche révolutionnaire, the Pioneer art group, the pre-1948 Bulgarian FAKB, a 2020 Brazilian PDT caucus, a 2022 Peruvian congressional bloc, the Bordigist International Communist Party for Rivoluzione Comunista, and about 100 foreign namesakes. Removed four websites that Wikidata offered for the PSTU, SOAL, the FPDS and Marcha Patriótica. Each was dead, parked or redirected to an unrelated site.

## 2026-12-22 Generic ideology review

A roster profile with any ideology of its own never inherits from its international. This left 83 workbook-linked profiles with only broad labels such as Socialism or Communism, including sections of Trotskyist and Maoist internationals. Socialistiska Nätverket was one of them.

Reviewed all 83 and added more specific labels to 67. Each record states its basis in a source note: the organization's own text, a Wikipedia ideology field, or membership in an international with a defined tendency. Membership evidence describes political lineage and does not show that a former section still holds the same views. Three profiles that inherited only a broad front's label (Ne davimo Beograd, Convergencia Social and Zutik) now have their own.

Socialistiska Nätverket is now Communism, Trotskyism, Marxism and Socialism, with a far-left position. It came from the majority of the Swedish IMT section. Its 2019 strategy document refers to a Marxist analysis, while its own texts do not call the network communist or Trotskyist. The registry now lists its international, TSN, as a Grantite split from the IMT founded in 2010. It was wrongly listed as CWI-derived.

The other 16 keep their broad labels because the evidence is only a conference, a signature, observer status or a self-description as communist. COVERAGE.md lists them. A test now fails if a member or former section of a Trotskyist, Maoist or left-communist international has only generic labels.

## 2026-12-22 Roster websites, site logos and colors

Checked workbook website leads for workbook-linked parties that had none. Added 13 websites to their roster supplements after confirming that each page title names the organization. Rejected Kenya's lead, which belongs to the Permanent Revolutionary Congress, Nigeria's, which names an IMT section, and Mexico's, which is the current site for a historical profile. The remaining workbook leftovers repeat namesake errors that earlier reviews rejected.

Searched the websites of the 74 workbook-linked parties that still used a generated or initials logo. Visual review kept 11 of the 34 candidates: published marks for République et socialisme, Alternativa Libertaria, Em Luta, Unión Proletaria, Sosyalist Alternatif and CORI-QI; site icons for the ICP, Rede Anticapitalista and Lutte Ouvrière Belgium; and the Le Manifeste and Le pouvoir aux travailleurs mastheads. The other candidates were the parent international's logo, banners, photos, composites, a newspaper cover, a union logo or a generic favicon. Each kept image records its page, its asset URL and the absence of a reuse license.

Gave 19 standalone profiles reference colors from exact English article matches in the 2 December Wikipedia party color snapshot. Each match is listed in data/party-color-sources.json with its prior display swatch. A Wikipedia and Wikidata title search for unlinked profiles was stopped before completion, and no results were applied.

## 2026-12-22 Argentine territory check

Checked the three Argentine roster profiles that Wikidata had matched to foreign organizations. All three remain in Argentina, and none takes the namesake's Wikidata ID. The Paris conference list gives the Organisation socialiste des Travailleurs and MST–LIS as two separate Argentine delegations. The Speak Out report confirms the MST attended, which rules out a mistranslation and means the Senegalese OST is a different organization. The Partido Socialismo y Libertad website is titled Partido Socialismo y Libertad de Argentina. The CE-IOR roster separates the Argentine Partido de la Causa Obrera from the Brazilian PCO, and its website covers Argentine national politics. A regression test in tests/organization-rosters.test.mjs now protects all three. The Argentine OST still needs its Spanish name and evidence of activity outside the conference.

## 2026-12-22 International registry and inherited ideology

Added data/internationals.json with one record for each of the 129 internationals in the supplied workbook. Each record has a category, tendency, type, scope, ideologies, political position, founding and dissolution years, status, website, Wikipedia link, Wikidata ID where known, and sources. All 96 roster labels resolve to exactly one record. The categories are Marxist–Leninist (15), Maoist (6), Trotskyist (47), anti-revisionist (3), left communist (15), left socialist (3), multi-tendency revolutionary Marxist (3), Pan-Africanist socialist (3), anti-imperialist front (9), mass or front organization (18), democratic socialist or broad left (5) and anarchist (2).

web/internationals.js applies the registry when the catalog is built. A roster profile with no ideology inherits one from its strongest international link. Current section or member roles outrank former, historical or uncertain ones, and specific tendencies outrank broad fronts. Mass and front organizations never pass on ideology. A missing position is inherited only from left or far-left internationals. Across the 1,138 roster profiles, the number with no ideology fell from 79 to 0 and the number with no position fell from 166 to 9. Profiles label inherited values with the source international and show every international category and tendency. Search also matches these categories. The editor keeps inherited values derived instead of saving them as local data. The Pages build ships the registry.

A Wikidata sweep of the 235 standalone roster profiles without an ID found 26 matches in the same country. Of these, 22 were applied with CC0 attribution: 22 Wikidata IDs, Wikipedia links for 15 profiles, 4 websites, 8 founding years and a 2023 end date for the historical Russian Marxist Tendency. The two ambiguous Controcorrente items and the Espacio Alternativo match, which points to its successor Anticapitalistas, were left unchanged. The Rød Valgallianse match lists its successor Rødt’s website, which was not applied. Wikidata logo files were not imported because their rights were not reviewed.

A follow-up pass reviewed the remaining leads. The South Korean Revolutionary Committee to Transform Hell Joseon (ORG-1911), an ILPS observer, is now a selectable profile with a PartyMapper wordmark. The joint Paris-conference entry ORG-1333 is linked to the existing Ukrainian Socialist League. Novij Prometei is not added because no source beyond the conference list was found. LLCO and Revindo have no territory or post-2000 national evidence. Circoli Operai Internazionalisti is a network of workers' clubs rather than a party. DiEM25 already appears as an affiliation and through MERA25. Eight Wikidata candidates without a country statement were confirmed by their language links and applied: Brazil's CCR, Chile's Red Fraction, France's SEP, Russia's ADA, Switzerland's Gauche anticapitaliste, Turkey's IDP, the US LRP and Ireland's WSM. Wikidata logo properties and organization infoboxes supplied five sourced logos, for Unidad Democrática, the French Gauche anticapitaliste, Tierra y Libertad, Socialismo Revolucionário and the Russian Marxist Tendency. The Transnistrian state arms listed as the logo of its Communist Party were rejected.

Verified with tests/internationals.test.mjs covering registry validity, label resolution, inheritance precedence and full ideology coverage, the browser workflow for an inherited profile, npm test and npm run test:browser.

## 2026-12-21 Communist organization activity review

Checked the 142 organizations marked uncertain. PSL in Argentina, BRP in El Salvador, Opción Obrera in Venezuela and the Swaziland United Democratic Front have dated 2026 activity and are now active. Convergencia Socialista in Mexico and the Trotskyist League in the United States are dissolved, and three organizations are historical. ORG-0200 and ORG-0073 now resolve to existing Bosnian and Bulgarian profiles. The other 131 stay uncertain. The [review](docs/organization-activity-review.md) gives the finding for each one.

Replaced eight wordmarks with artwork from the organizations' own websites, leaving 177. Four of the eight are publication mastheads or icons. Several websites offered only photographs, the emblem of an international or no artwork, so their wordmarks stay. The Lutte Ouvrière (Belgium), Sınıf Mücadelesi and UATCI addresses did not resolve. Wikimedia Commons search was rate-limited and still needs a pass. The former New Socialist Group and International Socialist Left domains now carry unrelated content, so both profiles link to archived pages.

## 2026-12-21 Election result sources, batch 1

Added result-level sources to 58 election rows and corrected seven of them in Namibia, Macau and Bhutan to the official figures. The Namibian chamber seats for SWAPO and NDP repeated the same errors and were corrected too. Shares were checked against published percentages or calculated from the published votes. The [gap list](docs/election-source-gaps.md) records the corrections and 693 remaining rows.

Several sources confirm only part of a row and were not linked. The Bhutanese general election release and the Senegalese Constitutional Council summary give seats without every vote share. Trinidad and Tobago's 2020 preliminary report gives votes without seats. The Rwandan results PDF needs a visual check because its extracted table does not pair parties with figures reliably.

## 2026-12-21 Parties marked dissolved in PPDB

Checked the 55 records listed as active here and as dissolved in PPDB. Of these, 24 are now defunct, 10 merged and four inactive after deregistration. Blue and White in Israel and PP–DB in Bulgaria stay active because PPDB describes an earlier alliance or a split that did not end the partnership. The other 15 stay uncertain and unchanged. The [review](docs/ppdb-dissolved-review.md) lists every verdict with its sources.

The Democratic Party of Afghanistan entry duplicates the People’s Democratic Party of Afghanistan and the catalog merges the two by Wikidata ID. Both now carry the 1990 end date. The merged profile still shows the duplicate’s name.

The Americas builder writes every record as active. Rebuilding Antigua and Barbuda, Barbados or the British Virgin Islands would undo the corrections to ag-aclm, bb-app and vg-pvim. Refreshed the catalog and PPDB coverage reports.

## 2026-12-21 Activity, archive and artwork review

The 190 uncertain entries and 238 wordmarks overlapped across 251 profiles. Of the 190, 41 now have evidence of recent activity, three have merger or dissolution evidence, one is historical and four resolve to another profile. The remaining 141 are still uncertain. A change of publisher in Mexico did not establish the dissolution of La Marx, bringing the uncertain total to 142.

Preserved 1,937 distinct affiliation references. Matched LANDS Jamaica, the Chinese CPC(ML) and Greek Communist Liberation to existing profiles. Attached the Internationalist Communist Forum pamphlet series to Workers’ Fight. Separated the 2011 Scottish ISG from the 1987–2009 British group and left its IST attribution unconfirmed. Updated four profiles using the [CIRS founding declaration](https://cir-internacional.org/en/a-new-revolutionary-international-is-born/). The Senegalese name still needs confirmation.

Added 37 website or contact links, five Wikipedia records and five Wikidata IDs on standalone profiles. Added 49 sourced artwork replacements including LANDS. Nine are ICL section cards and three use the common ICWP emblem. Removing three other duplicate or publication entries and separating the Scottish profile leaves 187 generated marks. The [gap list](docs/organization-profile-gaps.md) tracks missing fields. The 63 Wayback index hits are leads only. Replay requests were rate-limited. Published archive material such as [Archives Autonomies](https://www.archivesautonomies.org/spip.php?article5803=&lang=fr) is cited separately.

## 2026-12-21 Native-language roster research

Updated 88 of the original 304 additions. The Persian and French records for ORG-0191 and ORG-0953 now resolve to the existing Iranian and Martinique IDs. Guadeloupe and Martinique retain separate geographic records for Combat ouvrier. Added multilingual Wikipedia links and Wikidata identifiers, national publication dates, contact details, and 34 locally stored artwork updates across the import. The artwork index keeps attribution, rights evidence, hashes and prior versions.

Recorded the ANC and RC merger in France, both sides of the Brazilian MPR and MRS merger, the PPL incorporation ruling and Turkey’s transition from group to ICFI section. Distinguished Internationalist Standpoint supporters from members and checked the Chilean CERCI organizing committee. The German RSO uses its German site and artwork. Historical organizations remain selectable. No geography or server changes.

The [coverage notes](COVERAGE.md#communist-organization-rosters) and [profile inventory](docs/organization-profile-gaps.md) track remaining questions about identity, activity, dates and artwork. Regression checks cover aliases, namesakes, mergers, historical selection, supporter roles and section membership.

## 2026-12-21 Communist organizations and affiliation evidence

Added 304 profiles and 836 supplements to the offline catalog. Supplements preserve the primary ID, geographic scope, activity and local edits. Roster corrections supersede specific outdated labels, including the former FT-CI name. Search covers international names and recorded roles. The profile separates current labels from participant, signatory, observer, former and other roster evidence.

Reviewed misleading classifications including organizations named Solidarity, regional ICOR headings that mention inactive members, and ICFI sections whose former names were parsed as former membership. Retained the dated Belgian European Left evidence alongside the later omission. Separated the 2010 Mexican current from its namesake and the two Argentine organizations represented together in 2025.

The [coverage notes](COVERAGE.md#communist-organization-rosters) and [profile inventory](docs/organization-profile-gaps.md) record open identity, timing and metadata gaps. Article and organization artwork is local. Unavailable artwork uses the existing unofficial wordmark convention. No geographic data or server settings changed.

Verification covers roster source IDs, searchable qualifications, local asset hashes, historical namesakes and geographic availability in tests/organization-rosters.test.mjs. Refreshed the catalog report and verified the unit suite, offline browser workflow and static Pages build.

## 2026-12-21 Gibraltar logo containment

Added Gibraltar’s land polygon from the pinned Natural Earth 5.1.2 1:10m administrative layer. The cached source matched the pinned download byte for byte. Regenerated only GI’s paths and retained its click point and selection ID. Microstate outlines and their logo clips use full projected precision to avoid rounding across the artwork.

The browser regression checks square and wide logos at overview and maximum zoom in both World and Europe views. The small dot remains available for selection.

## 2026-12-21 Zoom performance and logo size

Removed the zoom ceiling on fitted logo size. The map reuses the whole-territory fit while it stays in frame and compares the previous placement with new fits when the frame cuts through the artwork. Square marks also use a rectangular fit at overview scale when that gives more room.

The renderer skips offscreen copies of the world and pauses outline and land filters during navigation. Effects return 140 ms after movement stops. Browser checks cover wrapping across the seam and the size of a centered wordmark at 16 zoom levels through 96×.

## 2026-12-21 Banned-party list since 2000

Reviewed [Wikipedia revision 1391829092](https://en.wikipedia.org/w/index.php?oldid=1391829092) and linked articles. The [row index](docs/banned-parties.md) records inclusion and outstanding continuity questions. Added 76 organizations and enriched 74 existing profiles, including Japan as context only. Added 44 election results from party articles. Source dates, historical restrictions and verified current activity are separate fields. The Ban history chip now includes the historical list alongside the earlier restriction survey.

Preserved the two Victory identities in Moldova and the distinct Turkish Democrat Party relaunched in 1992. Kept the Bhutan Tiger Force ID as an alias so the armed wing no longer overwrites the party name. Historical organizations remain manually selectable. No change to geography, local overrides or saved selections.

The directory regression test checks all 150 records after alias, coalition and roster resolution. Browser coverage includes two Thai dissolutions from 2007 and 2008. Windows checkout changed the bytes of hashed SVGs during verification. Disabled line-ending conversion for indexed SVG artwork and restored the eight pre-existing files whose original bytes differed from Git's normalized copies. See [coverage](COVERAGE.md#banned-political-parties) for incomplete metadata, regional mapping and artwork rights.

Reconciled the 63 new European profiles with the European directory, adding organization types and sourced headquarters where available.

## 2026-12-21 European profile enrichment

Added [European profile data](data/europe-profiles.json) for all 2,770 European picker records. Reconciled incorrect entity links and removed unrelated sites and articles, including a Yerevan district linked to the Basel LDP, a television series linked to Fjala, and a 1917 namesake linked to Moldova’s modern PNM. Kept regional scope, selection IDs, activity evidence and user overrides intact.

The app loads the profiles offline after party identities are resolved and before local edits. Details and search include organizational history, founders, places and translations. Dated membership figures appear in details. The Pages build bundles the dataset and includes it in cache versioning. Tests compare European coverage and eligibility before and after the additions, verify source revisions and exercise search and overrides. See [coverage and remaining gaps](COVERAGE.md#european-profiles-on-21-december-2026).

## 2026-12-21 Fitted logos follow the visible territory

When a territory extends beyond the map frame, standalone fitted logos now follow the visible land during pan and zoom. A bounded search tests each candidate rectangle against the viewport and exterior edges, favors central positions on ties and leaves a 2% margin per side at the default size. The full-territory placement returns when the entire shape comes back into view. Projected boundaries are reused until the frame or projection changes.

The browser test pans the original anchor offscreen in Germany and checks the full wordmark against the viewport before resetting. Geometry tests cover strips, rotation, diagonal coastlines, small slivers and detached islands.

## 2026-12-21 Small-country logo fit and zoom performance

Removed the two-unit minimum that pushed square marks and wide wordmarks outside Luxembourg at world scale. Wheel, button and pinch zoom now share a 96× ceiling. The browser test checks both shapes against Luxembourg's outline, counts redundant marker updates and checks that five wheel events in one frame share one view update.

Pinch gestures move the camera until release. Unchanged logo transforms and visibility attributes stay untouched. Pointer previews wait 100 ms before loading artwork to avoid processing every territory crossed during a quick sweep.

## 2026-12-21 European party artwork

Filled 387 gaps in the European picker, including 28 beyond the base catalog. Added or linked 39 published, historical or shared marks and created 348 unofficial wordmarks. Kept prior artwork metadata and left party IDs, status, geography and selections unchanged. See [coverage and rights notes](COVERAGE.md#european-party-artwork) for outstanding work.

Added a regression test for local artwork after coalition, roster and PPDB reconciliation. Refreshed catalog coverage and checked that all 2,770 European records resolve to files in the Pages build.

## 2026-12-20 Map logo previews and zoom

Fitted standalone logos grow with their territory until they reach one fifth of the shorter map dimension or their initial size, whichever is larger. Growth then slows smoothly during wheel and pinch zoom. The map keeps the chosen anchor, orientation and border clip. Fixed insets and markers with captions retain their existing layout.

The territory tooltip shows an upright local logo on hover or keyboard focus when logos are enabled. Missing artwork falls back to the colour dot. The preview respects reduced motion and stays outside the exported SVG.

## 2026-12-20 Historical party review

Added or enriched [100 historical organizations](docs/historical-organizations.md). Preserved existing IDs and separated namesakes in Nepal, Thailand, Kenya and Peru. Kept the Hungarian Democratic Forum and JESZ distinct and linked the Spanish and French records for Batasuna. Reconciled 13 PPDB profiles with selectable records. Added 40 historical election results across the listed organizations and JESZ.

Added a Defunct filter and visible status tags to the picker and database. Historical records remain available for manual maps. The [Syrian transitional cabinet](https://www.euaa.europa.eu/country-guidance-syria-2026/1-recent-developments-syria/) now represents the executive in government and largest-party fills. HTS and both Syrian Ba’ath entries remain selectable for historical maps. Other countries’ branches retain their existing footprints. Geography and saved selections were left intact.

Refreshed catalog coverage and checked identities, sources, regional eligibility, artwork hashes, filtering and export. All 131 tests and the offline browser workflow passed. [Coverage notes](COVERAGE.md#historical-organizations-reviewed-on-20-december-2026) describe the five unofficial wordmarks, website and licensing limits, and dates with qualified evidence.

## 2026-12-20 Egyptian party profiles

Reviewed all 105 domestic profiles and the Egyptian Ba’ath branch. Added Arabic transliterations, names, historical context and source references. Corrected the 2011 Socialist Party identity and the Workers and Peasants Party link. Added the People Party and Ba’ath branch identifiers.

Separated House appointments from election results, recorded Senate seats and expanded presidential and parliamentary vote counts. Moved independent presidential campaigns into historical context and assigned Sabahi’s 2014 result to the Popular Current. Preserved IDs, artwork and geography.

Kept ten former active entries available for manual historical maps. These include the [dissolved NDP](https://www.ynetnews.com/articles/0%2C7340%2CL-4057549%2C00.html), five merged parties including the [Democratic Front](https://english.ahram.org.eg/UI/Front/Inner.aspx?NewsContentID=89692) and [Egyptian Current](https://english.ahram.org.eg/NewsPrint/112173.aspx), the earlier Free Social Constitutional name, and three organizations with unverified activity. Refreshed catalog coverage and added checks for names, evidence, selection and election accounting. All 130 tests and the offline browser workflow passed. [Coverage notes](COVERAGE.md#egyptian-profiles-and-elections) record remaining gaps.

## 2026-12-20 Egyptian party logos

Filled 53 artwork gaps with 14 sourced emblems and 39 original Arabic wordmarks. Also replaced the Democratic Front Party's duplicate Free Egyptians logo with an unofficial wordmark. Kept prior indexed artwork and attribution in `previousArtwork`. Extracted the Ghad El-Thawra emblem from its press graphic. Party IDs, status, colors and geography are unchanged.

Added a regression test for distinct local artwork, source and license fields, and disclosure of unofficial wordmarks. [Egyptian coverage](COVERAGE.md#egyptian-party-artwork) lists the remaining verification and image quality limits.

## 2026-12-20 Red logo outlines

Adjusted the automatic black outline mask to retain saturated red edges on the US Republican elephant and Angola’s MPLA wordmark. Browser tests compare each rendered logo with and without its filter. White outlines retain their existing weights.

## 2026-12-20 Ruling and other parties

Reconciled the first three tables of [Wikipedia revision 1392180484](https://en.wikipedia.org/w/index.php?oldid=1392180484) by territory, article, Wikidata identity, names and manual review. Added 145 records and linked 1,659 existing IDs. The source has 2,021 distinct jurisdiction and link combinations before exclusions. Local-language equivalents, biographies, generic election labels and repeated links require separate review. Added unlinked groups including Argentine and Congolese blocs. National records carry branch names and placements. Independent provincial organizations retain their own scopes. The EU table supplies no separate selectable organizations.

The offline supplement loads after coalition and territory identities resolve and before local overrides. Preserve existing roles, activity evidence and manual corrections when refreshing it. A profile keyed to an existing ID supplies missing values, aliases and source evidence. A new profile also supplies its own country, names, scope and status. Refresh the missing-field lists with `node scripts/catalog-coverage.mjs`. See [coverage and limitations](COVERAGE.md#2026-12-20-ruling-and-other-parties) for incomplete profiles and artwork rights.

Rebuilt Argentina, Bolivia and Somalia from the pinned Natural Earth 5.1.2 admin-1 data with `node scripts/build-geography.mjs --party-regions data/reference-cache/rule-admin.json`. The input is the builder’s `admin1_10m` GeoJSON. The same grouping runs in the full build. Existing selection IDs are preserved. Added roster tests for identity resolution, local overrides, disputed matches, aliases, offline artwork and geographic scope.

## 2026-12-20 Map footer

Restored the creator credit and GitHub and AGPL-3.0 links below the map. Help retains its copyright notice.

## 2026-12-20 Swedish Enhet logo

Replaced the white flower on the map and in the party list with the emblem from the [registered 2026 artwork](https://data.val.se/assets/valtillfallen/val2026/partisymboler/189_Val%202026.png). Pinned all three Enhet records and retained the previous import evidence.

## 2026-12-20 Joint election lists

Marked shared ballots in the reviewed coalition catalog and added a **Joint election lists** filter. Searching by list name also finds its members. Profiles show sourced membership in both directions. The editor resolves links after merging aliases and preserves independent regional scope, saved picks and election totals.

Updated Israel’s lineup from 2020 to 2026 and added four missing ballots, including two below the threshold. Expanded the [international review](docs/joint-lists.md) with additional lists and member profiles. Retained directory IDs and the former English name for European Security and Integration. New list colors are display choices. Worldwide coverage and some rosters remain incomplete, including disputed Venezuelan party cards. No geographic changes were needed.

Unit tests check list labels, membership, aliases, regional restrictions and historical entries. The offline browser workflow filters Israel, inspects both sides of the relationship, and selects and undoes the list and Hadash independently.

## 2026-12-20 Nordic logo review

Reviewed 198 merged Nordic profiles and added offline artwork to 15. Recorded source and asset URLs, authors, usage information and hashes in the [logo index](data/logo-index.json). Preserved old assets and all party IDs. No party activity or affiliation was inferred from the artwork.

- Denmark uses the [KAF flag](https://kaf2026.dk/), [Antiimperialistisk Aktion badge](https://antiimperialister.org/), [historical Fremskridtspartiet logo](https://folkevalgte.dk/fremskridtspartiet/) and the masthead from [Vision, October 2008](https://www.yumpu.com/da/document/view/18510486/visionspartiet-politik-med-hoved-og-hjerte). The former Visions-Partiet domain serves casino content. Restored the shared Pirate signet from the older Danish ID to the historical party profile.
- Finland uses the [Communist League site icon](https://kommunistienliitto.org/), [Sosialistiliitto avatar](https://sosialistiliitto.wordpress.com/), the heading from the [2023 För Åland campaign platform](https://liberalerna.ax/app/uploads/2023/02/for-aland-riksdagsval-valprogram-2023.pdf) and the [shared CWI emblem](https://commons.wikimedia.org/wiki/File:LOGO_CWI.png).
- Norway uses [Kampkomiteen’s header](https://kampkomiteen.net/) and the [KPML badge](https://www.revolusjon.no/om-revolusjon/kp-ml) for both platform entries. Forbundet Internasjonalen uses the [Fourth International symbol](https://commons.wikimedia.org/wiki/File:Logo_of_the_Fourth_International.svg) as a sympathizing group.
- Åland uses the [Grön Vänster association avatar](https://www.govserv.org/FI/Mariehamn/726162713920742/Gr%C3%B6n-V%C3%A4nster-rf.) and the Pro Åland badge shown in [Felicia Bredenberg’s launch photograph for Ålands Radio](https://alandsradio.ax/nyheter/veronica-thornroos-nya-parti-heter-pro-aland).

## 2026-12-20 Lithuanian Socialist People’s Front

Added the existing lt-slf profile to the [seminar roster](https://en.wikipedia.org/w/index.php?oldid=1392122764), bringing coverage to 55. Corrected its Wikidata ID to Q2641902 and added Lithuanian and English search names, [party history](https://lt.wikipedia.org/wiki/Socialistinis_liaudies_frontas), the historical website and [2012 Seimas results](https://en.wikipedia.org/wiki/2012_Lithuanian_parliamentary_election). Matched the local PNG byte for byte with the [non-free party logo](https://en.wikipedia.org/wiki/File:Socialist_People%27s_Front_(Lithuania)_logo.png). Kept it selectable for historical maps after deregistration.

## 2026-12-20 International Communist Seminar

Matched the 54 requested names against the merged catalog and [historical roster](https://en.wikipedia.org/w/index.php?oldid=1392122764). Added the Afghan Abadi party and Geneva’s Les Communistes. Enriched 52 existing profiles with history, source revisions, names and language links. Historical events appear in party details and search, separate from current international affiliations. Search for “International Communist Seminar” or “ICS”.

[Bamdaad](https://www.bamdaad.org/politics/3674-2020-06-05-13-28-39.html) records the 2015 merger and 2018 rename. Kept the Afghan predecessor ID with merged status. Recorded the French URCF connection through the PCRF merger. Kept nl-ncpn through the [Dutch name change](https://cpn.nl/). Corrected the Azerbaijani and Cuban party Wikidata IDs to Q724085 and Q371402. Geneva uses the existing CH-GE region. The [other Swiss Communist Party](https://en.wikipedia.org/wiki/Communist_Party_(Switzerland)) has also organized outside its southern base.

Extracted the Abadi emblem from the [program cover](https://bamdaad.org/eqtesady/5257-abadi-party-s-program.html), added the [Belarusian flag](https://vestnikburi.com/levyie-v-belarusi/), the Soviet emblem shown for the 2001 party and the [Geneva logo](https://fr.wikipedia.org/wiki/Fichier:Logo_parti_communiste_genevois.png). Matched ten existing files to Wikimedia originals and recorded attribution and license evidence. Added regression checks for historical search, former names and regional availability. Refreshed catalog coverage and checked all 54 image paths in the Pages build.

## 2026-12-20 Swedish profiles and election returns

Reviewed all 53 merged Swedish profiles. Added background notes, Swedish and English article links where available, former names, political labels and source records. Matched the present Centre Party to [Q110832](https://www.wikidata.org/wiki/Q110832) and PPDB seC. Retained the older Örebro namesake [Q14202541](https://www.wikidata.org/wiki/Q14202541) as its own historical PPDB entry. Replaced the constituency ID on Nordiska motståndsrörelsen with [Q3359231](https://www.wikidata.org/wiki/Q3359231). Kept existing party IDs, map selections and artwork.

Used Valmyndigheten’s final [2022](https://www.val.se/valresultat-och-statistik/statistik-och-data/radata-fran-val-2002-2022), [2024](https://www.val.se/valresultat-och-statistik/statistik-och-data/radata-fran-eu-val) and [2026](https://www.val.se/valresultat-och-statistik/statistik-och-data/radata-val-2026.html) results. Read national totals from PivotAntal in 2022 and 2024. Summed the 21 county rows of Antal_län for 2026 and reconciled all 6,767,429 valid votes to Hela riket. Used valid votes as the denominator, excluding blank and invalid ballots. Matched the 2026 Antal_region and Antal_kommun sheets to the mandate workbook by area code and ballot name, using the 2026 seat column. The detail panel loads local tables on expansion. Local returns stay separate from the national vote ranking.

Checked the coalition against the [4 December declaration](https://www.regeringen.se/tal/2026/12/regeringsforklaringen-den-4-december-2026). Used [the Swedish association’s own account](https://www.paneuropa.se/p/vusion-verksamhet.html) and [ICC section history](https://en.internationalism.org/content/625/1995-20-years-icc) for local foundations in 1992 and 1980. Marked Djurens parti inactive following its [reported pause](https://en.wikipedia.org/wiki/Animals%27_Party) and retained the archived website. Marked the national health care party uncertain. See COVERAGE.md for outstanding questions.

## Party list scroll position

The sidebar restores the list's scroll offset after a party selection in the same territory. Switching territories or views still starts a fresh list. Added a browser check that scrolls down the UK list and compares the offset before and after selection.

## Internationella Socialister banner

Replaced the shared [IST fist](https://www.internationalsocialists.org/images/red-fist.png) on `se-is` with the Swedish section's red fist from the supplied archived website banner. Verified all 52 × 80 pixels against the original at offset (16, 0). The logo index records both SHA-256 hashes. The archive URL, capture date and reuse terms remain unknown. The previous IST asset remains on disk.

## 2026-12-19 Swedish party logos

Replaced four initials with artwork from [Malmölistan](https://www.malmolistan.se/), [Enighetspartiet via Wikipedia](https://en.wikipedia.org/wiki/File:Logo_of_the_Unity_Party_(Sweden).png), the [Folkets Röst conference listing](https://rattvisaforalla.se/events/valet-fore-valet-2026) and the [IST Sweden listing](https://www.internationalsocialists.org/organisation/internationella-socialistersweden). The last uses the shared IST fist. Recorded sources, hashes and rights information in the logo index.

Visual inspection found an unrelated icon for Djurens parti. Its former domain now serves casino content. Reused the archived PPDB seDjuP WebP after matching the [source PNG](https://ppdb-media.tifmch.workers.dev/media/logos/seDjuP.png) to its recorded hash. The superseded SVG remains on disk under hash 9f1cb4ed861446639cdd82bbf426d058b580eadc06a0c4d46316f822971c3472. Party identities, activity records and selections are unchanged.

## 2026-12-19 CWI directory and branding

Compared the [CWI directory](https://www.socialistworld.net/sections-of-cwi/) with the merged catalog. Added seven profiles for Algeria, Finland, India, Japan, Malaysia, Russian supporters and South Africa. Updated 12 existing profiles, including both records for [Militant Left](https://militant-left.org/launch-of-militant-left-for-workers-unity-and-a-socialist-future/). Retained Romania's ID and prior names for search. Removing the English and Welsh Wikidata ID from Scotland restored a separate selectable profile. The catalog now resolves 8,001 rows to 7,877 profiles.

Removed current CWI tags from Belgium's LSP/PSL and Nigeria's SPN. The former followed the ISA side of the split and the latter was [formed with DSM participation](https://www.socialistworld.net/2018/03/13/international-women-s-day-celebrated-across-the-globe/). DSM holds the Nigerian listing. Pakistan retains historical availability. Removed the unrelated [Q1144139](https://www.wikidata.org/wiki/Q1144139) mapping from both Wikidata scripts and the redirected 2019 article from the Wikipedia importer.

Inspected the artwork and installed 11 section assets. Preserved previous local variants including Sri Lanka's election symbol. Austria previously used the [ISA emblem](https://internationalsocialist.net/) and Chile used the [CWI emblem](https://commons.wikimedia.org/wiki/File:LOGO_CWI.png) by the Committee for a Workers International ([CC0](https://creativecommons.org/publicdomain/zero/1.0/)). Retained the original files without offering these as local logos. The old Sri Lankan .com and South African .org.za domains served gambling content. Used [USP](https://www.lankasocialist.net/) and [MWP](https://marxistworkersparty.net/) instead. See COVERAGE.md for outstanding gaps.

## 2026-12-19 Socialist Movement Pakistan

Kept `pk-smp` and its historical selection rules. Removed the CWI website, Wikidata Q158073 and CWI logo assignment. The shared CC0 artwork and attribution remain under `cl-sr`. Retained the Wikipedia redirect as a labeled source. The [May Day report](https://www.socialistworld.net/2004/05/17/pakistan-socialist-movement-receives-enthusiastic-welcome-on-mayday/) supports 2004 as the formation year. The [first congress report](https://www.socialistworld.net/2005/03/22/pakistan-end-for-capitalism-demanded/) documents the historical CWI affiliation. Replaced the unsupported ISA tag and added a regression test.

## 2026-12-19 Pirate Party deduplication

Redirected eight international movement entries (Q3664326) and eleven review candidates to their national records using the existing mergedInto field. The Danish national record comes from the pending Wikidata candidate Q7197806. Its reported dissolution and PPI’s [former member list](https://pp-international.net/pirate-parties/) agree on 2017. It remains available for historical reference. Three generic records without national counterparts remain unresolved.

Refreshed catalog coverage and extended the saved-selection regression test to all eight redirects. National identities, source links and distinct regional records remain available. No geography change was needed.

## 2026-12-19 Party union directories

Appended evidence to 508 existing rows and added 19 records in the world supplement. The five party files gained 99 affiliation values and 736 source entries. Three values already reached the same profile through catalog merging. All 96 additional relationships survived the merge. Compared old and new rows and resolved profiles to check every old ID, status, affiliation and source. No existing party or tag was removed. Refreshed the catalog coverage report without changing geography, user selections or runtime behavior.

Checked the 53 transnational rosters for unresolved member IDs. Cross-checked party directories and added evidence across 24 affiliations. See [coverage and limitations](COVERAGE.md#2026-12-19-international-and-european-affiliation-review). The [European Pirate register](https://wiki.ppeu.net/doku.php?id=ppeu%3Amembers) lists two Italian organizations and independent regional observer seats. The [January 2026 minutes](https://wiki.ppeu.net/doku.php?id=20th_council_meeting_minute) record Ukraine’s admission and Catalonia’s move to observer status. The [Azerbaijani dissolution notice](https://justice.gov.az/en/announcements/azerbaycan-sosial-demokrat-partiyasi-legv-olunmasi-ile-bagli) takes precedence over directory presence for activity.

Older tags can conflict with current directories, including former Pirate members. Prior editorial notes remain intact even where the current European Left directory lists a different category for SOL Parti or Democratic Left Scotland. The review did not establish completeness for all international networks.

Verification passed for all 117 unit tests, the browser workflow with remote requests blocked, the Cloudflare Pages build and the additive catalog comparison.

## 2026-12-19 Belgian communist parties

Reconciled four IDs into two profiles. The directory IDs be-pcb-kpb and be-cwb now resolve to be-pcb and be-pc-wb respectively. Moved Q1789010, PPDB bePCBCPB, the official PCB-CPB logo and the [2019 Chamber result](https://www.dekamer.be/pdf_sections/publications/annualreport/rappannuel2019-2020.pdf#page=7) to the national profile. Preserved the alternative SVG attribution under be-pcb-kpb. The [PCB-CPB notice](https://www.solidnet.org/.galleries/documents/PCB-CPB-a-warning-from-Communist-Party-of-Belgium.pdf) explains why the older directory URL is unreliable.

Used 1989 for the organization that adopted the bilingual name in 2018 and 2018 for the separately organized [Communistes de Wallonie-Bruxelles](https://communisteswalloniebruxelles.org/about/). These dates distinguish the organizations without adjudicating claims to the historical party. Added tests for saved IDs, geography, affiliations, directory linkage and election attribution.

## 2026-12-19 Catalog consistency

Normalized 5,828 of 7,974 input rows and all 53 transnational groups. Run `npm run normalize:catalog` after editing the bundled profiles to standardize fields and refresh coverage. The importer and North America builder also apply these rules. Tests check that a second pass leaves the data unchanged.

Founding dates now use strings at their recorded precision. Political positions use lowercase keys, retaining ranges and mixed descriptions. Unified seven ideology spelling variants, standardized hex casing, removed duplicate aliases within lists and omitted empty scalar values. Wikipedia links use ordered arrays with language labels in the UI. Source links use objects and retain existing labels and timestamps. The profile shows the verification day while storage retains the original precision.

Compared the merged catalog with the previous version. All 7,859 identities, regional scopes, activity statuses, results and artwork stayed intact. The two Militant Left entries now inherit the group's ML abbreviation. Kept legacy Wikidata references separate from identity keys after a trial conversion merged distinct records in France, Italy and Belgium. Raw snapshots, PPDB and license evidence remain unchanged.

## 2026-12-18 Catalog and election checks

Checked 7,859 core records and 3,838 election rows. Reviewed seven election groups whose apparent totals exceeded 100%. Added ballot counts and tests for distinct lists. Shared list votes remain visible on member profiles. Count each `electoralList` once per ballot when aggregating votes. Seat allocations can refer to a component or a whole list, as labeled.

* [Honduras](https://data.ipu.org/parliament/HN/HN-LC01/election/HN-LC01-E20251130/) has 128 congressional seats, including one for DC. [Nicaragua](https://data.ipu.org/parliament/NI/NI-LC01/election/NI-LC01-E20211107/) elected 90 members, including nine for PLC. Separated YATAMA's constituency share from the national list.
* [South Korea](https://en.wikipedia.org/wiki/2024_South_Korean_legislative_election#Results) now distinguishes the Democratic Alliance's list vote from DPK's 161 district and eight list seats. Current representation is separate.
* Identified shared lists in Guyana ([2020 recount](https://en.wikipedia.org/wiki/2020_Guyanese_general_election#Results) and [2025](https://en.wikipedia.org/wiki/2025_Guyanese_general_election#Results)), [Palestine](https://en.wikipedia.org/wiki/2006_Palestinian_legislative_election#Results) and [Venezuela](https://efectococuyo.com/politica/cne-adjudica-diputados-psuv-alianzas-opositoras-25-de-mayo/). Withheld the unsupported 1% Lápiz share. The reported 181,926 votes cover multiple organizations.
* Preserved both Nepal IDs and archived the misassigned Ujyaalo logo. [Setopati](https://en.setopati.com/political/165774) describes the joint list and [The Kathmandu Post](https://kathmandupost.com/national/2026/01/22/parties-ramp-up-social-media-spending-ahead-of-elections) reports a merger. Rastriya Pariwartan's separate activity remains unverified.

## 2026-12-18 Offline logo verification

Scanned 13,179 local files in Chromium using image decoding and a 96 × 96 canvas. Rechecked the Portugal PS and Rote Jugend images alongside both repairs. Renamed the transparent `us-dsa` SVG to match its current SHA-256 without changing the artwork. Added hash checks for indexed logos, variants, map images and their bases.

The directory-only `yuSKPJ` WebP was fully transparent. Rendered the [recorded SVG](https://upload.wikimedia.org/wikipedia/commons/6/67/Yugoslav_Star.svg) again after confirming its original SHA-256. Verified the red star and yellow outline visually. The prior derivative remains in storage under `a5fef00bc02a7e8a4a71db5c40de34f87f46169e0b0207115a8df38b76d3f436.webp`. No activity or affiliation changes.

## 2026-12-18 Rote Jugend Deutschland logo rendering

Cleaned `de-rjd` artwork from the [official website SVG](https://rotejugend.net/wp-content/uploads/2026/07/logo_symbol.svg), removing the hidden embedded raster and hidden path while retaining the visible vector artwork. Removed the prepared-map override so the normal contrast treatment applies on the red party background. The prior SVG and source evidence remain indexed.

## 2026-12-18 Portugal PS logo

Pinned the official vertical transparent red fist-and-PS artwork for `pt-ps` from the [party graphic resources](https://ps.pt/elementos-graficos/). The local PNG retains its SHA-256 and source ZIP; the previous EuropePartyMap artwork is retained in the index. Reuse terms remain unverified.

## 2026-12-18 Electoral register and party-list update

Updated 181 distinct records. Added 61 local images from Kenya (28), the Dominican Republic (16), the Philippines (9), Aruba (6), Ireland and Türkiye (one each). Matched PDF rows to their embedded symbols and checked the rendered artwork. The index retains source URLs, PDF hashes, page references and local hashes. The Dominican UDC file was decoded from JPEG 2000 to PNG. Reuse terms for registry artwork remain unverified. The [coverage report](COVERAGE.md) lists the sources and remaining gaps.

Updated results on 119 records. The Philippine party-list allocation includes later proclamations. South African votes come from the national ballot. The Aruba results sum to 55,487 votes and 21 seats. PPA has one direct seat, confirmed by Caribisch Netwerk, despite a zero in the official page's total column. Separated RED's Dutch and Papiamento names. Corrected Bermuda EMP to 116 votes out of 24,779.

The OAS report gives the 2023 Bonaire election allocation as MPB 2, PDB 3, UPB 3 and M21 1. Kept current representation separate. Removed the unsupported 2023 FSP (3.88%) and Boneiru Awor (2.75%) results. FSP has a [documented 2019 result](https://www.verkiezingsuitslagen.nl/verkiezingen/detail/ER20190320). Recalculated percentages for each island independently. The catalog test checks valid-vote denominators and seat totals. The artwork audit still lists 2,349 records using initials.

## 2026-12-18 Organization websites and profile gaps

Updated 499 profiles. Added search names to 290, refined 127 founding years to dates, filled 14 missing dates and added 41 political ranges, four ideology lists and 27 English Wikipedia links. Nineteen active records gained source links. Checked revised fields against linked article revisions, Wikidata claims and electoral or organization sources. Identification and historical results do not change activity status.

Recalculated all nine August 2024 Sint Maarten vote shares from the final results, preserving seats. The catalog test now checks the total, percentages and source links. Local artwork now reaches 56 more records through 38 distinct website images. Inspected a rendered contact sheet, rejected unrelated assets, retained original hashes and sanitized SVGs. Rights for website artwork remain unverified. The browser test checks decoding with remote requests blocked.

The [coverage audit](data/catalog-coverage.json) still lists 2,410 core records without artwork. Review stale domains and ambiguous symbols before adopting new images. All 110 unit tests and the offline browser workflow passed.

## 2026-12-18 Party profile and logo audit

Updated 2,404 core profiles with 68 missing founding years, 816 more precise dates, 190 websites, 194 positions, 110 ideology lists, three abbreviations and 1,637 additional Wikipedia links. Used revision-linked English Wikipedia infoboxes and cached Wikidata claims and sitelinks. Dates refined from Wikidata match the existing year. Preserved IDs, activity evidence, regional scope and manual branding.

Added 27 local Commons logos from party-specific articles and Wikidata logo claims. Validated raster formats, sanitized SVGs and checked file hashes. Removed a hidden raster layer from the For a European Future SVG and expanded the Carlist Party SVG namespace declarations before sanitizing. All 109 unit tests, the browser workflow with remote requests blocked and the Pages build passed.

Run `node scripts/catalog-coverage.mjs` and `node scripts/ppdb-coverage.mjs --write` to refresh the reports. The artwork audit lists 2,466 core records still using initials. Further work needs party-specific evidence and reusable artwork.

## 2026-12-18 Iran regional borders

Rebuilt Iran with `node scripts/build-geography.mjs --iran admin1_10m.geojson` using the pinned Natural Earth admin1_10m source. English province names restore Ardabil to IR-AZ. The six regions reuse shared inland dividers and the existing national perimeter. Checked before and after renderings, tested eight locations and verified that merging all picks leaves only the national outline. Small islands remain limited to the national map's resolution.

## 2026-12-18 Single-region map picker

In National mode, the party panel can temporarily outline the selected country's regions for a click or keyboard selection. Escape or Cancel region pick closes the picker. The chosen region stays highlighted while editing. Preview paths are excluded from exports and leave saved selections untouched. Browser coverage exercises cancellation and a Catalonia override with Spain's default preserved.

## 2026-12-18 Iraq coastline and Kurdistan Region

Rebuilt only Iraq with `node scripts/build-geography.mjs --iraq countries.geojson osm_iq_krg.json` using the countries and osm_iq_krg URLs recorded in data/geography.json. The national outline uses Natural Earth coastal and neighboring border vertices. The two regions reuse the same inland OpenStreetMap boundary in opposite directions. A side-by-side rendering showed the offshore wedge and mismatched seams were gone. Regression checks cover the Gulf, 13 towns and the combined outline. District-level coverage remains approximate in disputed areas.

## 2026-12-18 Map logo readability

Checked eight Egyptian map markers against their source images in Chromium. Automatic rendering keeps a soft margin around lettering blended into white paper (Al-Wasat), preserves enclosed white and dark details (Egyptian Social Democratic Party), and masks the outline so it leaves already contrasting lettering alone (SPAP). Added pixel checks for raster treatment and the rendered SPAP emblem and wordmark.

## 2026-12-18 Ukrainian People's Front

Replaced the Hotline Finance image for `ua-nf` with the sanitized Commons logo and excluded this party from website scraping.

## PPDB source details, 18 December 2026

Compared all 37 party columns at revision c58f8653534ee262f4fd6f639118366339095e78. Added dated descriptions, ideology notes, relationships, chamber totals, historical logos and their dates, additional archives, source notes and 113 usable redirect IDs. Recovered both registration dates for bdBML and uaSU from the workbook. The bdJGP and bdJPE redirects lack valid targets. Kept the live bdJPE record. PPDB’s local file path for byBNP is represented by its file name and page number.

Existing current data takes priority. Conflicting dissolution reports cannot supply current contacts, artwork or ideology. Related articles for abARKKPG, grED, mtPN1903, rsZEPZeleni and uaOUNvU stay in references. Preserved original artwork hashes and local WebP copies. Corrected double-encoded commas in two Wikimedia URLs. See COVERAGE.md for outstanding media, licensing and identity gaps.

## PPDB directory, 18 December 2026

Rebuilt the [current workbook](https://github.com/PLATELru/ppdb/tree/c58f8653534ee262f4fd6f639118366339095e78/data) with its upstream importer. The checked-in upstream parties.json had 2,439 profiles. All 2,739 generated IDs matched the [published index](https://platelru.github.io/ppdb/data/party-index.json). The older 2,628-row reference snapshot remains intact for import provenance.

The database PPDB filter uses data/ppdb.json. Matching uses territory, names, Wikipedia links, Wikidata IDs and founding dates. Existing corrections take priority. Additional records stay in database review. Abkhazia uses GE-AB. Former states and international groups do not add map areas. PPDB seat counts and reported statuses are separate from verified representation and activity. Retained pt-cdu's Wikipedia article because PPDB cites LIVRE. Shared articles and similarly named successors can still cause ambiguous matches.

Wikidata supplements use revision links. PPDB artwork was converted to local lossless WebP with original hashes. Source URLs and prior license records are retained. The absence of clear reuse terms remains unresolved. Run `node scripts/ppdb-coverage.mjs --write` to refresh the field audit. See COVERAGE.md for outstanding gaps.

## Banned branches, 18 December 2026

Organization autofill now includes selectable banned branches and uses local records before worldwide fallbacks. Added browser coverage for all nine banned Hizb ut-Tahrir branches and a worldwide fallback in Brazil. Manual selection already allowed banned records.

## Worldwide coalition review, 18 December 2026

The [membership audit](docs/coalitions.md) covers 77 coalitions in 37 countries, with 309 membership links to 293 distinct records. The review adds 26 selectable coalitions, one historical coalition and 40 separate member entries. Another existing member, Malaysia’s People's Progressive Party, is selectable following [confirmation of its admission](https://www.bernama.com/en/news.php?id=2513797). Search for **Coalition** in the picker. **Coalition (PPDB)** identifies a directory classification without independently establishing membership or activity.

Coverage remains partial. Some lists describe a specific election. The audit identifies artwork gaps, conflicting reports and regional limits. Membership never changes saved selections.

## France, 18 December 2026

The picker labels Ensemble pour la République (fr-epr) as a coalition and uses its [2024 campaign logo](https://commons.wikimedia.org/wiki/File:Ensemble_2024_B.png) credited to Parti Renaissance under CC0 on Commons. The manual logo manifest pins this choice. Renaissance (epm-fr-ren) keeps its party logo. Both still share yellow on the map.

## 18 December 2026 — Worldwide ban history

Added 14 historical parties across Belarus, Kazakhstan, Russia, Syria and Thailand and reviewed 153 existing records. The Ban history filter and dated profile notes use the [restriction register](docs/party-restrictions.md). Preserved old identifiers, party sources, former seats and indexed logo evidence. Reconciled the two Belarusian Just World entries, corrected election IDs and kept Bangladesh’s lifted ban separate. Checked the manual picker, dated sources, logo hashes, aliases, regional restrictions and Thai election results. Smaller parties, current status after blanket orders, missing dates and official logos still need research.

## 18 December 2026 — National chamber review

Screened public chamber summaries from the [legislature directory](https://en.wikipedia.org/wiki/List_of_legislatures_by_country) against catalog names, aliases and article links. The directory includes subnational bodies. Only 295 of 340 pages returned linked group data, and a link match alone cannot establish current membership. Reviewed additions in PH, MM, AU and BB supply 60 new records. Added tests for Philippine seat totals and distinct parties sharing abbreviations. See COVERAGE.md for outstanding checks. Further work needs dated member lists for both houses worldwide, including unaffiliated caucus members' party identities.

## 18 December 2026 — Dark defaults

Fresh workspaces start in dark mode. New maps use navy water and canvas, slate land and muted borders. The browser test checks the initial theme and rendered fills.

## 18 December 2026 — Cabinet parties and organization logos

Updated governing autofill to use executive party affiliations and rank cabinet participants by parliamentary seats. Retained the four replaced cabinet IDs for old maps and refreshed the Jersey and Manx role generator. Added eight published logos with source metadata, hashes and previous artwork. See COVERAGE.md for territorial exceptions, unresolved memberships and outstanding logo gaps. Unit tests cover office priority, ties, cabinet exclusions and both map modes. The offline browser workflow checks the four replacements.

## 18 December 2026 — Mobile map and party selection

Replaced phone tabs with a persistent map and a scrollable picker. The territory finder uses the picker space. Touch gestures update the camera once per frame and defer label placement until release. Moved the Natural Earth and EuroGeographics credit from the shared map SVG to Help. Chromium emulation covers the split layout and touch gestures. Frame rates on physical phones remain unmeasured.

## 18 December 2026 — Restored profile enrichment

Added searchable names, source links and context for all 15 choices affected by 5aae8d9. Expanded Guatemalan congressional and Egyptian presidential results. Kept the Ukrainian polling scenarios separate from elections and preserved all activity statuses, verification dates and logo evidence. [Coverage](COVERAGE.md#restored-profiles-18-december-2026) records the vote correction and unresolved identities.

## 18 December 2026 — December 17 picker changes

Compared the catalog before and after 5aae8d9. Of 15 hidden choices, sy-hts was already selectable again. Restored the other 14 for manual selection with their existing status and evidence. The seven Ukrainian entries remain unverified. No new active records or autofill candidates were added.

## 18 December 2026 — Historical parties

Restored 20 missing branch IDs from before 094e197 and six Pakistani IDs with their original logo evidence from before 72438ae. Reopened manual selection for sy-baath and hn-prtc. Kept historical status and regional limits, preserved current party records and excluded defunct choices from ranked and governing autofill. The active count remains 7,214. See [coverage](COVERAGE.md) for the remaining date gaps.

## 18 December 2026 — Sourced government emblems

Removed the generic governing symbols. Bundled 30 state and territorial emblems and two Indian ballot symbols, and reused seven existing state emblems. The [coverage notes](COVERAGE.md#governing-group-artwork-18-december-2026) identify three territorial substitutes and remaining coalition gaps. Original logo files, manual overrides, status evidence and HTS framing remain intact.

The SVG importer now preserves static switch containers, which prevented Tokelau’s badge from rendering when dropped. Visually inspected the new local artwork. Tests check that the exported Jordanian arms match the local file, the Tokelau badge has visible pixels and all lead governing groups resolve artwork.

## 17 December 2026 — Governing group artwork

Added offline symbols to the picker and map for governing records missing usable artwork. Existing artwork and user choices take precedence. The quiz excludes these shared symbols. No party status, license or original logo files changed.

The map clips the original HTS flag to its central round device and keeps it upright. This framing applies only to the bundled file, preserving the full flag for the catalog. Checked a rendered sample of five exported markers and added tests for government coverage, custom artwork precedence and embedded SVG markers. The outstanding gap is group-specific artwork for records using editorial symbols.

## 17 December 2026 — Regional selection and borders

Added a worldwide national contest and self-rule filter, regional search and three border modes. Rebuilt France, Italy and the UK, taking the map from 265 to 271 subdivisions. [Criteria, evidence and remaining gaps](COVERAGE.md#regional-parties-and-borders-17-december-2026) distinguish movement goals from election results. Older local areas remain individually selectable. No worldwide re-verification of party status was attempted.

Run `node scripts/build-geography.mjs --regional-update nuts2.json nuts3.json uk.json` with the pinned nuts2, nuts3 and uk2016 inputs. The full builder also uses uk2016, so refresh older raw caches before rebuilding. Regional corrections run during import without rewriting source snapshots. Schema 3 carries old selections, styles and national scopes onto successor areas once. Saved assignments may retain a wider footprint than a fresh pick after a scope correction. Re-select the party after clearing outdated overrides to use its new footprint.

Regression coverage checks exact national outline edges, picker availability, political borders, saved-map migration and region-name filtering. Future work includes closer review of disjoint electoral areas, particularly in Iraq, and separating alliance participation from standalone results in the source data.

## 17 December 2026 — Party colors and artwork

Updated 1,539 swatches with [source and previous color records](data/party-color-sources.json). Preserved pinned artwork, prepared map treatments and existing source corrections during automatic matching. Replaced five generated marks with sourced artwork, repaired five files and withdrew ten blank or unrelated images. The [index](data/logo-index.json) retains earlier evidence. Two solid flags keep their proportions and receive borders.

Catalog tiles choose a contrasting background. Map markers and exported artwork can use outlines, prepared artwork or scaled initials. The quiz excludes generated marks and identified generic symbols. Shared palettes keep group colors consistent across views.

An offline Chromium audit found visible content in all 8,718 referenced files. Identity and reuse rights still need individual review. 2,133 active entries use initials, Guatemala’s register blocked retrieval and Zug’s reuse terms remain unclear. See [maintenance notes](docs/logos.md).

## 17 December 2026 — Dense map legends

The legend scrolls independently and wraps long names. With ten or more entries, search by country, code, party or group. Click the legend header to reclaim map space. Narrow canvases put the list below the map. Browser coverage exercises all three placements with a filled world map and checks that filtering and collapsing preserve every exported entry.

## 17 December 2026 — Editor redesign

Updated the toolbar, territory list, empty selection guide and light and dark themes. The desktop expand button hides both side panels until Escape, a territory selection or a return to compact layout. New maps start with blue land and white boundaries. Existing map settings remain editable. Credits and license links are in Help.

## 17 December 2026 — Worldwide profile and registration checks

- Enriched 997 records with revision-linked Wikidata evidence. Added 223 reported websites, 45 founding years, four abbreviations, 1,295 search aliases and 27 entity IDs. Separated 93 person, list and disambiguation references from party identities. The [review file](data/profile-review.json) preserves the old revisions, 25 replacements and 123 possible dissolution conflicts. Reported sites have not been independently checked for availability or ownership.
- To repeat the optional network acquisition, run `node scripts/fetch-catalog-profiles.mjs` and then `node scripts/fetch-catalog-profiles.mjs --titles`. The cache is in `data/wikidata-cache/profiles`. Run `node scripts/enrich-catalog-profiles.mjs` for a preview, add `--write` to apply and then run `node scripts/catalog-coverage.mjs`. Acquisition is separate from ordinary use. The importer requires matching article, party type and name before adding fields. A Wikidata lookup does not refresh activity dates.
- Checked 29 registrations against the [Guatemalan electoral tribunal](https://tse.org.gt/images/descargas/LPP14122026.pdf), adding 11 parties. Retained electoral history for six cancelled registrations, including [Semilla](https://tse.org.gt/images/descargas/LPP04022026.pdf#page=5) and [five other cancellations](https://dca.gob.gt/noticias-guatemala-diario-centro-america/tse-oficializa-cancelacion-de-los-partidos-pin-y-ur-2/). Marked Egypt’s Freedom and Justice Party and Syria’s HTS dissolved using the linked court reporting and UK country information in their records. Moved seven Ukrainian directory entries linking to people to unverified status.
- Corrected the [Zug Greens](https://gruene-zug.ch/alg-zug/partei/portrait) and split only CH-ZG from CH-0. The geography builder supports `--swiss-cantons <path to pinned nuts3 JSON>`. Existing map scopes, styles and selections migrate once. The editor now shows the seat year when an exact check date is unavailable. Separate affiliation, government role and seat checks remain outstanding.

## 17 December 2026 — Guided editing and small screens

- Added a starting guide, help and keyboard shortcuts, party filter reset, and confirmation before clearing the entire map.
- At widths up to 860 pixels, switch between the map, territory finder and party picker. The map opens again after a party pick. Secondary controls are under More.
- The browser suite checks toolbar fit at 320, 375, 390, 768, 861 and 1024 pixels and exercises a phone-sized editing session. Physical phone keyboards and mobile Safari remain untested.

## 17 December 2026 — Map recovery and territory exports

- Added save retry and a browser leave warning while local writes are pending or have failed. Link feedback uses a separate notification. Browser settings can suppress leave warnings.
- Restore recovers the last deleted map and its undo history in the same tab until another deletion or reload. Deleted maps are kept in memory only.
- Added a territory CSV alongside the existing party files. Tests cover failed writes, retry, restore, undo, missing records, spreadsheet escaping and inset exclusion.

## 17 December 2026 — Worldwide catalog repair

- Restored 257 missing display names from directory records and normalized 533 ideology lists. Kept 210 unmatched active claims unverified. Linked 54 overlapping supplements to primary records so they retain regional limits, status and verification evidence. Split the Cuban Liberal Party and Klasna Solidarnost from unrelated parties using the same IDs.
- Redirected nine former GB subdivision IDs to Gibraltar, Jersey and the Isle of Man records. Separated parties sharing list or election references and restored the six Belarusian listings from EuropePartyMap. Their listing names still need local-language review. The common council founding date and website now remain outside the individual party fields.
- Added 2,709 search aliases to 134 records from pinned Wikidata revisions. The editor preserves unchanged timestamps and aliases and handles single Wikipedia URLs. Party details show source notes, status and Wikidata links.
- Run `node scripts/enrich-search-aliases.mjs` to append supported aliases and `node scripts/catalog-coverage.mjs` to refresh the [gap report](data/catalog-coverage.json). The report tracks field presence. Current activity, ambiguous shared identifiers, affiliation dates and missing citations still need source review.

## 17 December 2026 — Review auto-fill and navigate territory results

- Added optional review in the Auto-fill dialog. Applying uses the displayed choices in one undo step. Empty-only fills protect regional overrides, including saved picks hidden by the current detail setting.
- Added keyboard navigation, result counts and a way to clear both filters when territory search has no results.
- The preview lists direct selections. A national pick can also change the appearance of regions inheriting that pick. Map context menu fills still apply immediately.

## 16 December 2026 — restore Europarty member autofill

- Restored all twelve Europarties to the ordinary affiliation path. Autofill chooses eligible national or regional member parties from the catalog’s affiliation tags. Removed the temporary Europarty country records and their direct autofill routing.
- Older maps and imported packages convert temporary selections to eligible members for the same territory. The Germany EPP regression test verifies CDU and CSU fills, including Bavaria’s regional scope.

## 16 December 2026 — Europarties as affiliations

- Made the twelve Europarties affiliation-only. They can fill their member territories through affiliation autofill. They were removed from the territory pickers, Party Database, and ordinary party selection modes.

## 16 December 2026 — listed multinational footprints

- Checked the article’s country and area list against the territory picker, including Northern Ireland and the cross-border regional parties. Restored map choices for the listed former branches of existing organizations and the former AUR Moldova name. These choices retain inactive status.
- Completed the listed territories for the Iraqi- and Syrian-dominated Ba’ath factions and added separate affiliation autofill choices. Each faction has its own identity, artwork, and color. The picker preserves the difference between a listed footprint and a verified active branch. [Reviewed Wikipedia revision](https://en.wikipedia.org/w/index.php?title=Transnational_political_party&oldid=1381656283)

## 16 December 2026 — affiliation autofill eligibility

- Removed standalone affiliation autofill options for ordinary parties that share a map identity across branches. This covers all-Ireland parties, French overseas branches, UK regional branches, and other national or regional parties. Volt Europa, MERA25, Europarties, and worldwide organizations remain eligible.
- Verified that the territory picker still applies the existing branch geography and that affiliation autofill respects the empty-only setting.

## 16 December 2026 — unified affiliation autofill

- Merged transnational organizations into the existing affiliation list. Volt Europa and the Europarties use their existing affiliation entries, and autofill follows the active records for each organization and their documented geographic scope.
- Removed historical-only organization entries and former branches from the supplement. The pre-existing dissolved Syrian Ba’ath and Honduran PRTC IDs remain in the database with defunct status for saved maps.

## 16 December 2026 — transnational autofill

- Added all 65 catalog organizations to the affiliation autofill menu, along with existing recognized cross-border and worldwide organizations. Autofill uses each branch’s existing availability, preserves regional scope in National view, and includes selectable historical records.
- Verified that choosing the Basque Nationalist Party fills its eligible French and Spanish regions, respects the empty-only setting, and preserves the national assignment outside those regions.

## 16 December 2026 — transnational political parties

- Reviewed the current, former and European-level parties in the linked list. The offline supplement supplies 65 organization identities and 495 ballot or international map records, including existing branch IDs. It adds the French branches of the Basque Nationalist Party and Republican Left of Catalonia, the Flemish Forum for Democracy branch, the Canadian American Communist Party chapter, and other listed branches. [Source revision](https://en.wikipedia.org/w/index.php?title=Transnational_political_party&oldid=1381656283) [Catalog](data/transnational-parties.json)
- Documented the Iraqi-led, Syrian-led and pre-split Ba’ath organizations as separate identities. Former parties remain selectable for historical maps, and uncertain or banned footprints carry their status in the picker. Europarties use their published membership directories and appear as European-level affiliations in national pickers.
- Neighboring selections with a shared identity and color now join even where the shared land border consists of a single map edge. Branches share local artwork and color edits while retaining their country-specific names, election records and source links. Existing maps retain their wider French regional selections after the department split.
- Added 22 local artwork files with source and license evidence in the logo index. Four organizations still use abbreviations. Some historical sites, branch boundaries and current activity remain unresolved. [Coverage details](COVERAGE.md#transnational-party-coverage)

## 16 December 2026 — duplicate party records

- The Netherlands now lists Piratenpartij once. The older Dutch ID pointed to the international Pirate Party movement (Q3664326), and its saved selections resolve to the Dutch party (Q1133908). The Party Picker candidate resolves to the same entry. [Official Dutch party site](https://piratenpartij.nl/)
- Retired 18 parent-country duplicates in favor of their existing Abkhazia and South Ossetia ballot records. The new Cyprus Party and United Cyprus Party use their existing Northern Cyprus records. The original source rows, ID redirects and logo licensing evidence remain in the bundled data.
- Consolidated the two records each for ecosocialist.scot, Anasyntaxi, Partido Verde Paraguay, Somalia's CAHDI Party and Mexico's Somos. The party notice documents the rename from Somos México to Somos. [Somos notice](https://somosmx.org.mx/descargas/estrados_electronicos/federal/estrados-cn-documento-02-nov-2026.pdf#page=2)
- The French catalog now shows both NPA organizations separately. Q1045425 identifies L'Anticapitaliste, and Révolutionnaires has its own entry. The legacy `epm-fr-npa` ID still resolves to Révolutionnaires, the label it previously displayed. [Q1045425](https://www.wikidata.org/wiki/Q1045425) [NPA split statement](https://npa-lanticapitaliste.org/index.php/communique/le-npa-fait-evoluer-son-nom-et-son-logo)
- Further review is needed for apparent matches supported only by generic names, shared coalition sites or conflicting organization identifiers.

## 16 December 2026 — national and regional selection

- The party panel opens national defaults, regional overrides and separate ballots directly. The region picker shows existing and inherited choices, and territory search finds supported regions even in National view.
- Picks made directly in a region in National view show that override without changing map detail. Removing the override restores the national default. Older region-only map files retain their assignments when edited.

## 16 December 2026 — logo rendering and coverage

- Fixed automatic contrast for Syria's HTS flag by preserving fields with edge-to-edge stripes. Compared the old and new treatment across 3,991 distinct catalog SVGs. The same change preserves artwork shared by 24 catalog records across nine files, including the Liberal Party of Honduras flag. Raster artwork with matching painted bands at opposite edges is also preserved. Artwork with more complex SVG backgrounds still needs individual review.
- Thumbnails and map markers share SVG and raster treatments for contrast and flat backgrounds. White artwork inside a logo survives background removal. If an asset fails to load, its initials can appear in the picker and on the map.
- Resolved all six broken references in the local logo index. Added sourced artwork for Colombia's Socialist Workers' Party, the Communist Party of Bolivia, Mebyon Kernow, the Cayman Islands National Party and the Caymanian Community Party. Retained the previous artwork evidence.
- The logo updater checks all five bundled catalogs and can upgrade generic monograms through verified Commons matches. Som Alternativa, the British and New Zealand Communist Leagues and Japan's Socialist Association use initials. Existing monograms elsewhere remain candidates for sourced artwork.

## 16 December 2026 — UK Labour

- The UK catalog displays one Labour entry for the national party, Scottish Labour, Welsh Labour, Labour Party in Northern Ireland, and the joint Labour Co-operative label. Saved selections and favorites resolve to `gb-lab`. The branch records retain their original source, activity and seat evidence.
- Pinned the national rose and wordmark for the picker, map and exports. The logo index records its source, file hashes and non-free designation. [Labour brand guidelines](https://labour.org.uk/wp-content/uploads/2026/02/3502_25-Labour-Brand-Guidelines-3-updated.pdf#page=2)

## Implemented

- Loopback-only Node.js server, standalone Windows launch scripts, and a frontend that serves the map and party records from local files.
- 91 country-level entries and 152 region shapes in the transatlantic snapshot, with overlays and insets for relevant dependencies and disputed areas. [Geography](docs/geography.md)
- National, regional, and per-country custom modes. The map stores national selections and regional overrides independently.
- Search, filters, editable party records, favorites, local logo handling, named maps, undo and redo, and IndexedDB persistence.
- Vector SVG and raster PNG, JPEG, WebP, and PDF exports, plus map JSON and selected-party CSV and JSON.
- Party source ingestion and review data, with separately curated left-wing research.

## Validation

- Executed Node.js tests for state, native-language search, region eligibility, and export helpers.
- Opened PartyMapper in Chromium with external requests blocked. Verified national selection, regional inheritance and overrides, geographic mode round-tripping, and consolidation. Inspected the rendered map at desktop width.
- Continue tracking data acquisition and test results here after the remaining integration checks.

## Open checks

- Worldwide coverage remains a goal. Expand map and party support from the current Europe and Americas footprint and document gaps in each added area.
- Reconcile the supplemental Americas catalog with the main coverage and source audit. Activity verification, metadata, licensing, and artwork gaps remain in [coverage](COVERAGE.md).
- Direct network retrieval from this Windows execution environment is restricted. Refresh runs that encounter unavailable sources should preserve the last local snapshot and report failures.

## 4 December 2026 — documentation and worldwide scope

- Updated the README with current geographic coverage, editing and export workflows, local setup, and GitHub-to-Cloudflare Pages deployment. Worldwide coverage is the long-term goal.
- Documented the transatlantic territory inventory, separate-ballot behavior, and offline boundary regeneration inputs. Added a data maintenance guide covering catalog inputs, source evidence, and territory additions.
- Clarified the main rebuild's coverage report and template to account for the separately maintained Americas catalog. Current runtime and geographic coverage can change independently of that report.
- Verified the documentation links, territory counts, and coverage template wording. All 58 unit tests passed, the Chromium workflow passed with remote requests blocked, and the Cloudflare Pages build succeeded.

## 4 December 2026 — Belize

- Added Belize to the North America and All views, with the official digital flag in the legend. The catalog adds seven selectable parties. Two cover the current and preceding Parliament and five have recent extra-parliamentary participation. The reviewed sources supported two current international affiliations and yielded no verified active explicitly socialist or communist parties. [Belize coverage and sources](docs/belize.md)
- Recorded House results and party Senate appointments, stable identifiers, available metadata, and reusable PUP and UDP flags. Smaller-party artwork and some founding, ideology, site, and identifier fields remain open.
- Updated Belize by party ID so the existing Americas snapshot retained its manual enrichments and other party records.
- All 58 unit tests, the offline browser workflow, and the Pages build passed. The browser test checks Belize party selection, parliamentary and affiliation details, and flag embedding in SVG exports.

## 4 December 2026 — Belize national party list

- Added the Belize People's Front and Vision Inspired by the People, completing all five non-defunct national entries in the requested Wikipedia revision. Kept the four independently sourced 2025 ballot parties already in the catalog.
- Added sourced ideology tags, election results and party links, the BPP website, the archived BPF website, and the BPF's documented São Paulo Forum affiliation. The BPF's activity has direct 2026 reporting, while VIP is supported by the 2025 World Factbook listing and older electoral evidence.
- The available BPF and BPP flag files are marked non-free, and no reusable VIP artwork was verified. The editor uses abbreviation fallbacks. [Coverage and sources](docs/belize.md)
- All 58 unit tests, the offline browser workflow, and the Pages build passed. The browser check covers the new party details, results, and links.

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
- **Multi-language Wikipedia logo discovery pass** (`scripts/find-missing-logos.mjs`, `data/logo-index.json`, `data/logos/`):
  - Searched Spanish, French, Dutch, German, and English Wikipedia infoboxes and verified every downloaded image manually; added **15** verified official logos (`mx-pas`, `mq-peyia`, `pm-csa`, `pm-epc`, `mf-rsm`, `ca-salt`, `ca-ab-rp`, `ca-ab-prolife`, `ca-mb-keystone`, `ca-on-fcp`, `ca-pe-island`, `us-fl-ecology`, `us-mi-wcp`, `us-mi-ustp`, `bm-fdm`) and rejected 3 non-logo photo matches (`pr-minh`, `us-apl`, `ca-ab-sm`), tightening the infobox parser to logo-only fields (`3,354` referenced logos in `dist/`).
  - Re-verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added all 8 sovereign Lesser Antilles countries to map, flags, and catalog** (`scripts/build-geography.mjs`, `scripts/build-north-america.mjs`, `web/map.js`, `web/flags.js`, `data/geography.json`, `data/north-america-parties.json`, `data/logo-index.json`, `tests/geography.test.mjs`):
  - Added selectable geography (`83` total territories, extended southern map bound to `9.5°N`) and offline SVG mini-flags for **Antigua and Barbuda (`AG`)**, **Saint Kitts and Nevis (`KN`)**, **Dominica (`DM`)**, **Saint Lucia (`LC`)**, **Saint Vincent and the Grenadines (`VC`)**, **Barbados (`BB`)**, **Grenada (`GD`)**, and **Trinidad and Tobago (`TT`)**.
  - Added **52** curated parties covering all current & previous parliamentary parties, extra-parliamentary parties, socialist/communist parties, and international affiliates (`IDU`, `PA`, `SI`, `GG`), with up-to-date 2025/2026 election results (**Trinidad & Tobago** Apr 2025: UNC 26 / PNM 13 / TPP 2; **Saint Vincent** Nov 2025: NDP 14 / ULP 1; **Saint Lucia** Dec 2025: SLP 14 / UWP 1; **Barbados** Feb 2026: BLP 30 / DLP 0; plus AG 2023, KN 2022, DM 2022, GD 2022) and **34** official logos.
  - Re-verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Automatic contrasting white/black recoloring for all single-color logos** (`web/logo-style.js`, `tests/logo-style.test.mjs`):
  - Fixed `mapSvgArtwork()` to inspect actual painted leaf shapes (`path`, `rect`, `circle`, `ellipse`, `line`, `polyline`, `polygon`, `text`, `tspan`, `stop`) instead of container `<g>` elements — fixing Inkscape SVGs like `mx-morena` (`<g fill="#000000"><path fill="#aa0000"/></g>`) that were previously misclassified as multicolor — and recolor all single-color SVGs (`distinctColors.size <= 1`) to contrasting `#ffffff` or `#000000` against their party color.
  - Updated `logoPixelTone()` so any transparent single-color raster logo is also automatically recolored to contrasting `#ffffff` or `#000000` against its party color (while preserving already-contrasting white/black, multicolor, and opaque logos).
  - Re-verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- Stripped all provincial-legislature `results` and provincial `parliamentaryRepresentation` from Canadian provincial-only parties in `scripts/build-north-america.mjs` / `data/north-america-parties.json` so Canadian election percentages and seats reflect strictly the national Parliament (House of Commons of Canada, 2025 federal election); re-verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`, committed and pushed to `origin/main`.
- **Regionally separated Caribbean Netherlands (`BQ`) & completed parliamentary / top-10 election parties across all non-mainland North American territories** (`scripts/build-geography.mjs`, `scripts/build-north-america.mjs`, `web/state.js`, `web/flags.js`, `data/geography.json`, `data/north-america-parties.json`, `data/logo-index.json`):
  - Split `BQ` into its 3 separate-ballot ISO 3166-2 islands — **Bonaire (`BQ-BO`)**, **Sint Eustatius (`BQ-SE`)**, and **Saba (`BQ-SA`)** — each with its own polygon, clickable point, offline SVG island flag, Island Council seats, and island-scoped party list (`SEPARATE_TERRITORIES`).
  - Added 32 missing parliamentary & top-10 contesting parties across Aruba (`MAS`, `LPR`, `HTC`, `CURPA`), Curaçao (`KEM`, `PIN`, `MKP`, `UKP`), Sint Maarten (`USP`, `ECE`, `OMC`), Bonaire (`M21` 1 seat, `FSP`, `1UPP`, `BA`), Sint Eustatius (`UPC`), Saba (`PEP` 2 seats `main-opposition`, `SLP`), Guadeloupe (`LR`, `EELV`, `CO`), Martinique (`LME` 11 seats, `FSM`, `CO`, `RN`), Saint Barthélemy (`SBAE`), Saint Martin (`ALT`, `ASM`), Bermuda (`EG`), Anguilla (`APP`), Montserrat (`PLM`), and Turks & Caicos (`PDA`), plus 6 official logos (`3,285` referenced logos in `dist/`).
  - Re-verified `npm test` (58/58 including `BQ-BO`/`BQ-SE`/`BQ-SA` assertions), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Full-catalog logo & metadata enrichment** (`scripts/enrich-missing-all.mjs`, `data/north-america-parties.json`, `data/parties.json`, `data/curated-left.json`, `data/territory-parties.json`, `data/logo-index.json`):
  - Enriched across all 2,178 active parties from 11 Wikipedia editions, Wikidata (`P856`, `P571`, `P154`), and official party websites: added **+138 QIDs**, **+142 official websites**, **+31 founded dates**, and **+37 official logos** (23 Wikimedia/Wikipedia + 14 official party websites).
  - Final logo coverage: `data/parties.json` **1,748/1,750 (99.9%)**, `data/territory-parties.json` **43/43 (100%)**, `data/curated-left.json` **114/117 (97.4%)**, `data/north-america-parties.json` **188/268 (70.1%)** (`3,316` total referenced logos in `dist/`).
  - Re-verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Multi-language Wikipedia logo discovery pass** (`scripts/find-missing-logos.mjs`, `data/logo-index.json`, `data/logos/`):
  - Searched Spanish, French, Dutch, German, and English Wikipedia infoboxes and verified every downloaded image manually; added **15** verified official logos (`mx-pas`, `mq-peyia`, `pm-csa`, `pm-epc`, `mf-rsm`, `ca-salt`, `ca-ab-rp`, `ca-ab-prolife`, `ca-mb-keystone`, `ca-on-fcp`, `ca-pe-island`, `us-fl-ecology`, `us-mi-wcp`, `us-mi-ustp`, `bm-fdm`) and rejected 3 non-logo photo matches (`pr-minh`, `us-apl`, `ca-ab-sm`), tightening the infobox parser to logo-only fields (`3,354` referenced logos in `dist/`).
  - Re-verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added all 8 sovereign Lesser Antilles countries to map, flags, and catalog** (`scripts/build-geography.mjs`, `scripts/build-north-america.mjs`, `web/map.js`, `web/flags.js`, `data/geography.json`, `data/north-america-parties.json`, `data/logo-index.json`, `tests/geography.test.mjs`):
  - Added selectable geography (`83` total territories, extended southern map bound to `9.5°N`) and offline SVG mini-flags for **Antigua and Barbuda (`AG`)**, **Saint Kitts and Nevis (`KN`)**, **Dominica (`DM`)**, **Saint Lucia (`LC`)**, **Saint Vincent and the Grenadines (`VC`)**, **Barbados (`BB`)**, **Grenada (`GD`)**, and **Trinidad and Tobago (`TT`)**.
  - Added **52** curated parties covering all current & previous parliamentary parties, extra-parliamentary parties, socialist/communist parties, and international affiliates (`IDU`, `PA`, `SI`, `GG`), with up-to-date 2025/2026 election results (**Trinidad & Tobago** Apr 2025: UNC 26 / PNM 13 / TPP 2; **Saint Vincent** Nov 2025: NDP 14 / ULP 1; **Saint Lucia** Dec 2025: SLP 14 / UWP 1; **Barbados** Feb 2026: BLP 30 / DLP 0; plus AG 2023, KN 2022, DM 2022, GD 2022) and **34** official logos.
  - Re-verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Automatic contrasting white/black recoloring for all single-color logos** (`web/logo-style.js`, `tests/logo-style.test.mjs`):
  - Fixed `mapSvgArtwork()` to inspect actual painted leaf shapes (`path`, `rect`, `circle`, `ellipse`, `line`, `polyline`, `polygon`, `text`, `tspan`, `stop`) instead of container `<g>` elements — fixing Inkscape SVGs like `mx-morena` (`<g fill="#000000"><path fill="#aa0000"/></g>`) that were previously misclassified as multicolor — and recolor all single-color SVGs (`distinctColors.size <= 1`) to contrasting `#ffffff` or `#000000` against their party color.
  - Updated `logoPixelTone()` so any transparent single-color raster logo is also automatically recolored to contrasting `#ffffff` or `#000000` against its party color (while preserving already-contrasting white/black, multicolor, and opaque logos).
  - Re-verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Ideology tag ontology & consistency closure** (`scripts/normalize-ideologies.mjs`, `data/parties.json`, `data/curated-left.json`, `data/territory-parties.json`, `data/north-america-parties.json`):
  - Enforced transitive parent-tag consistency across all 4 party files (e.g. `Trotskyism` / `Marxism–Leninism` / `Maoism` / `Hoxhaism` / `Left communism` / `Eurocommunism` → `Communism` + `Marxism` + `Socialism`; `Democratic socialism` / `Eco-socialism` → `Socialism`; `Green politics` → `Environmentalism`; `Liberal/National/Social/Fiscal conservatism` → `Conservatism`; `Social/Classical/Economic/Modern liberalism` → `Liberalism`; `Right/Left-wing populism` → `Populism`; `Hard/Soft Euroscepticism` → `Euroscepticism`; regional/civic/left-wing nationalism → `Nationalism`; plus international affiliation implied tags) and normalized 18 remaining synonyms (`Opposition to immigration` → `Anti-immigration`, etc.).
  - Updated **822** parties (**+1,024** implied parent tags), verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Mexico (`MX`) to map, flags, and party catalog** (`scripts/build-geography.mjs`, `scripts/build-north-america.mjs`, `web/flags.js`, `data/geography.json`, `data/north-america-parties.json`, `data/logo-index.json`, `tests/geography.test.mjs`):
  - Added selectable **Mexico (`MX`)** (`75` total territories) and offline SVG mini-flag.
  - Added **39** curated Mexican parties with full metadata, normalized ideology tags, and **25** official Wikimedia/website logos (`3,340` referenced logos in `dist/`):
    - **Current & previous Congress (LXVI / LXV, 7)**: Morena (`main-government`, 257 Chamber seats / 42.49%), PAN (`main-opposition`, 71 seats / 17.56%, CDI), PVEM (`government`, 60 seats / 8.72%, GG), PT (`government`, 47 seats / 5.69%), PRI (`opposition`, 36 seats / 11.57%, SI), Movimiento Ciudadano (`opposition`, 27 seats / 11.35%, PA), PRD (previous parliament 15 seats; 2024: 2.53% / 1 seat, SI/PA).
    - **Extra-parliamentary & regional (12)**: PES, Fuerza por México, RSP, Nueva Alianza, Somos México, Movimiento Viva México, MLM, Partido Pirata Mexicano (PPI), Hagamos, Futuro, Partido Sinaloense, UNS.
    - **Socialist, communist & international affiliates (20)**: PCM (IMCWP), PCM-ML (CIPOML), PPSM (IMCWP), PPS, OCR (RCI), MTS (FT-CI), PRT (FI), MAS/POS (ISL), Alternativa Socialista (ISA), LCT (IWL-FI), GSI (ICFI), NCI (ICT), Liga Socialista (CRFI), FPR, MCM, LUS, OPT, CNI/EZLN, PCR-MX, MSPP.
  - Re-verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Multi-language Wikipedia logo discovery pass** (`scripts/find-missing-logos.mjs`, `data/logo-index.json`, `data/logos/`):
  - Searched Spanish, French, Dutch, German, and English Wikipedia infoboxes and verified every downloaded image manually; added **15** verified official logos (`mx-pas`, `mq-peyia`, `pm-csa`, `pm-epc`, `mf-rsm`, `ca-salt`, `ca-ab-rp`, `ca-ab-prolife`, `ca-mb-keystone`, `ca-on-fcp`, `ca-pe-island`, `us-fl-ecology`, `us-mi-wcp`, `us-mi-ustp`, `bm-fdm`) and rejected 3 non-logo photo matches (`pr-minh`, `us-apl`, `ca-ab-sm`), tightening the infobox parser to logo-only fields (`3,354` referenced logos in `dist/`).
  - Re-verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added all 8 sovereign Lesser Antilles countries to map, flags, and catalog** (`scripts/build-geography.mjs`, `scripts/build-north-america.mjs`, `web/map.js`, `web/flags.js`, `data/geography.json`, `data/north-america-parties.json`, `data/logo-index.json`, `tests/geography.test.mjs`):
  - Added selectable geography (`83` total territories, extended southern map bound to `9.5°N`) and offline SVG mini-flags for **Antigua and Barbuda (`AG`)**, **Saint Kitts and Nevis (`KN`)**, **Dominica (`DM`)**, **Saint Lucia (`LC`)**, **Saint Vincent and the Grenadines (`VC`)**, **Barbados (`BB`)**, **Grenada (`GD`)**, and **Trinidad and Tobago (`TT`)**.
  - Added **52** curated parties covering all current & previous parliamentary parties, extra-parliamentary parties, socialist/communist parties, and international affiliates (`IDU`, `PA`, `SI`, `GG`), with up-to-date 2025/2026 election results (**Trinidad & Tobago** Apr 2025: UNC 26 / PNM 13 / TPP 2; **Saint Vincent** Nov 2025: NDP 14 / ULP 1; **Saint Lucia** Dec 2025: SLP 14 / UWP 1; **Barbados** Feb 2026: BLP 30 / DLP 0; plus AG 2023, KN 2022, DM 2022, GD 2022) and **34** official logos.
  - Re-verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Automatic contrasting white/black recoloring for all single-color logos** (`web/logo-style.js`, `tests/logo-style.test.mjs`):
  - Fixed `mapSvgArtwork()` to inspect actual painted leaf shapes (`path`, `rect`, `circle`, `ellipse`, `line`, `polyline`, `polygon`, `text`, `tspan`, `stop`) instead of container `<g>` elements — fixing Inkscape SVGs like `mx-morena` (`<g fill="#000000"><path fill="#aa0000"/></g>`) that were previously misclassified as multicolor — and recolor all single-color SVGs (`distinctColors.size <= 1`) to contrasting `#ffffff` or `#000000` against their party color.
  - Updated `logoPixelTone()` so any transparent single-color raster logo is also automatically recolored to contrasting `#ffffff` or `#000000` against its party color (while preserving already-contrasting white/black, multicolor, and opaque logos).
  - Re-verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Verified and completed all 40 requested US (23) & Canada (17) left organizations** (`scripts/build-north-america.mjs`, `data/north-america-parties.json`, `data/logo-index.json`):
  - Added 6 missing US organizations (`us-frso` Freedom Road Socialist Organization, `us-plp` Progressive Labor Party, `us-socact` Socialist Action, `us-sdusa` Social Democrats, USA, `us-ccds` Committees of Correspondence for Democracy and Socialism, `us-wsb` Workers Strike Back) and 8 missing Canadian organizations (`ca-ssn` Spring Socialist Network, `ca-sp` Socialist Project, `ca-cl` Communist League, `ca-ycl` Young Communist League of Canada, `ca-ndpsc` New Democratic Party Socialist Caucus, `ca-bc-cope` Coalition of Progressive Electors, `ca-bc-dsov` Democratic Socialists of Vancouver, `ca-bc-onecity` OneCity Vancouver); updated `ca-mlpc` abbreviation/aliases to `CPC-ML` / `Communist Party of Canada (Marxist-Leninist)`.
  - Fetched 13 additional official logos from Wikipedia & official party websites (including `us-acp`, `ca-rcp`, `ca-ssn`, `ca-sp`, `us-frso`, `us-plp`, `us-socact`, `us-sdusa`, `us-ccds`, `us-wsb`, `ca-ycl`, `ca-bc-cope`, `ca-bc-onecity`), bringing coverage to **35 / 40** official logos across the requested list (`3,280` total referenced logos in `dist/`).
  - Re-verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Multi-language Wikipedia logo discovery pass** (`scripts/find-missing-logos.mjs`, `data/logo-index.json`, `data/logos/`):
  - Searched Spanish, French, Dutch, German, and English Wikipedia infoboxes and verified every downloaded image manually; added **15** verified official logos (`mx-pas`, `mq-peyia`, `pm-csa`, `pm-epc`, `mf-rsm`, `ca-salt`, `ca-ab-rp`, `ca-ab-prolife`, `ca-mb-keystone`, `ca-on-fcp`, `ca-pe-island`, `us-fl-ecology`, `us-mi-wcp`, `us-mi-ustp`, `bm-fdm`) and rejected 3 non-logo photo matches (`pr-minh`, `us-apl`, `ca-ab-sm`), tightening the infobox parser to logo-only fields (`3,354` referenced logos in `dist/`).
  - Re-verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added all 8 sovereign Lesser Antilles countries to map, flags, and catalog** (`scripts/build-geography.mjs`, `scripts/build-north-america.mjs`, `web/map.js`, `web/flags.js`, `data/geography.json`, `data/north-america-parties.json`, `data/logo-index.json`, `tests/geography.test.mjs`):
  - Added selectable geography (`83` total territories, extended southern map bound to `9.5°N`) and offline SVG mini-flags for **Antigua and Barbuda (`AG`)**, **Saint Kitts and Nevis (`KN`)**, **Dominica (`DM`)**, **Saint Lucia (`LC`)**, **Saint Vincent and the Grenadines (`VC`)**, **Barbados (`BB`)**, **Grenada (`GD`)**, and **Trinidad and Tobago (`TT`)**.
  - Added **52** curated parties covering all current & previous parliamentary parties, extra-parliamentary parties, socialist/communist parties, and international affiliates (`IDU`, `PA`, `SI`, `GG`), with up-to-date 2025/2026 election results (**Trinidad & Tobago** Apr 2025: UNC 26 / PNM 13 / TPP 2; **Saint Vincent** Nov 2025: NDP 14 / ULP 1; **Saint Lucia** Dec 2025: SLP 14 / UWP 1; **Barbados** Feb 2026: BLP 30 / DLP 0; plus AG 2023, KN 2022, DM 2022, GD 2022) and **34** official logos.
  - Re-verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Automatic contrasting white/black recoloring for all single-color logos** (`web/logo-style.js`, `tests/logo-style.test.mjs`):
  - Fixed `mapSvgArtwork()` to inspect actual painted leaf shapes (`path`, `rect`, `circle`, `ellipse`, `line`, `polyline`, `polygon`, `text`, `tspan`, `stop`) instead of container `<g>` elements — fixing Inkscape SVGs like `mx-morena` (`<g fill="#000000"><path fill="#aa0000"/></g>`) that were previously misclassified as multicolor — and recolor all single-color SVGs (`distinctColors.size <= 1`) to contrasting `#ffffff` or `#000000` against their party color.
  - Updated `logoPixelTone()` so any transparent single-color raster logo is also automatically recolored to contrasting `#ffffff` or `#000000` against its party color (while preserving already-contrasting white/black, multicolor, and opaque logos).
  - Re-verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- Stripped all provincial-legislature `results` and provincial `parliamentaryRepresentation` from Canadian provincial-only parties in `scripts/build-north-america.mjs` / `data/north-america-parties.json` so Canadian election percentages and seats reflect strictly the national Parliament (House of Commons of Canada, 2025 federal election); re-verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`, committed and pushed to `origin/main`.
- **Regionally separated Caribbean Netherlands (`BQ`) & completed parliamentary / top-10 election parties across all non-mainland North American territories** (`scripts/build-geography.mjs`, `scripts/build-north-america.mjs`, `web/state.js`, `web/flags.js`, `data/geography.json`, `data/north-america-parties.json`, `data/logo-index.json`):
  - Split `BQ` into its 3 separate-ballot ISO 3166-2 islands — **Bonaire (`BQ-BO`)**, **Sint Eustatius (`BQ-SE`)**, and **Saba (`BQ-SA`)** — each with its own polygon, clickable point, offline SVG island flag, Island Council seats, and island-scoped party list (`SEPARATE_TERRITORIES`).
  - Added 32 missing parliamentary & top-10 contesting parties across Aruba (`MAS`, `LPR`, `HTC`, `CURPA`), Curaçao (`KEM`, `PIN`, `MKP`, `UKP`), Sint Maarten (`USP`, `ECE`, `OMC`), Bonaire (`M21` 1 seat, `FSP`, `1UPP`, `BA`), Sint Eustatius (`UPC`), Saba (`PEP` 2 seats `main-opposition`, `SLP`), Guadeloupe (`LR`, `EELV`, `CO`), Martinique (`LME` 11 seats, `FSM`, `CO`, `RN`), Saint Barthélemy (`SBAE`), Saint Martin (`ALT`, `ASM`), Bermuda (`EG`), Anguilla (`APP`), Montserrat (`PLM`), and Turks & Caicos (`PDA`), plus 6 official logos (`3,285` referenced logos in `dist/`).
  - Re-verified `npm test` (58/58 including `BQ-BO`/`BQ-SE`/`BQ-SA` assertions), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Full-catalog logo & metadata enrichment** (`scripts/enrich-missing-all.mjs`, `data/north-america-parties.json`, `data/parties.json`, `data/curated-left.json`, `data/territory-parties.json`, `data/logo-index.json`):
  - Enriched across all 2,178 active parties from 11 Wikipedia editions, Wikidata (`P856`, `P571`, `P154`), and official party websites: added **+138 QIDs**, **+142 official websites**, **+31 founded dates**, and **+37 official logos** (23 Wikimedia/Wikipedia + 14 official party websites).
  - Final logo coverage: `data/parties.json` **1,748/1,750 (99.9%)**, `data/territory-parties.json` **43/43 (100%)**, `data/curated-left.json` **114/117 (97.4%)**, `data/north-america-parties.json` **188/268 (70.1%)** (`3,316` total referenced logos in `dist/`).
  - Re-verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Multi-language Wikipedia logo discovery pass** (`scripts/find-missing-logos.mjs`, `data/logo-index.json`, `data/logos/`):
  - Searched Spanish, French, Dutch, German, and English Wikipedia infoboxes and verified every downloaded image manually; added **15** verified official logos (`mx-pas`, `mq-peyia`, `pm-csa`, `pm-epc`, `mf-rsm`, `ca-salt`, `ca-ab-rp`, `ca-ab-prolife`, `ca-mb-keystone`, `ca-on-fcp`, `ca-pe-island`, `us-fl-ecology`, `us-mi-wcp`, `us-mi-ustp`, `bm-fdm`) and rejected 3 non-logo photo matches (`pr-minh`, `us-apl`, `ca-ab-sm`), tightening the infobox parser to logo-only fields (`3,354` referenced logos in `dist/`).
  - Re-verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added all 8 sovereign Lesser Antilles countries to map, flags, and catalog** (`scripts/build-geography.mjs`, `scripts/build-north-america.mjs`, `web/map.js`, `web/flags.js`, `data/geography.json`, `data/north-america-parties.json`, `data/logo-index.json`, `tests/geography.test.mjs`):
  - Added selectable geography (`83` total territories, extended southern map bound to `9.5°N`) and offline SVG mini-flags for **Antigua and Barbuda (`AG`)**, **Saint Kitts and Nevis (`KN`)**, **Dominica (`DM`)**, **Saint Lucia (`LC`)**, **Saint Vincent and the Grenadines (`VC`)**, **Barbados (`BB`)**, **Grenada (`GD`)**, and **Trinidad and Tobago (`TT`)**.
  - Added **52** curated parties covering all current & previous parliamentary parties, extra-parliamentary parties, socialist/communist parties, and international affiliates (`IDU`, `PA`, `SI`, `GG`), with up-to-date 2025/2026 election results (**Trinidad & Tobago** Apr 2025: UNC 26 / PNM 13 / TPP 2; **Saint Vincent** Nov 2025: NDP 14 / ULP 1; **Saint Lucia** Dec 2025: SLP 14 / UWP 1; **Barbados** Feb 2026: BLP 30 / DLP 0; plus AG 2023, KN 2022, DM 2022, GD 2022) and **34** official logos.
  - Re-verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Automatic contrasting white/black recoloring for all single-color logos** (`web/logo-style.js`, `tests/logo-style.test.mjs`):
  - Fixed `mapSvgArtwork()` to inspect actual painted leaf shapes (`path`, `rect`, `circle`, `ellipse`, `line`, `polyline`, `polygon`, `text`, `tspan`, `stop`) instead of container `<g>` elements — fixing Inkscape SVGs like `mx-morena` (`<g fill="#000000"><path fill="#aa0000"/></g>`) that were previously misclassified as multicolor — and recolor all single-color SVGs (`distinctColors.size <= 1`) to contrasting `#ffffff` or `#000000` against their party color.
  - Updated `logoPixelTone()` so any transparent single-color raster logo is also automatically recolored to contrasting `#ffffff` or `#000000` against its party color (while preserving already-contrasting white/black, multicolor, and opaque logos).
  - Re-verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Ideology tag ontology & consistency closure** (`scripts/normalize-ideologies.mjs`, `data/parties.json`, `data/curated-left.json`, `data/territory-parties.json`, `data/north-america-parties.json`):
  - Enforced transitive parent-tag consistency across all 4 party files (e.g. `Trotskyism` / `Marxism–Leninism` / `Maoism` / `Hoxhaism` / `Left communism` / `Eurocommunism` → `Communism` + `Marxism` + `Socialism`; `Democratic socialism` / `Eco-socialism` → `Socialism`; `Green politics` → `Environmentalism`; `Liberal/National/Social/Fiscal conservatism` → `Conservatism`; `Social/Classical/Economic/Modern liberalism` → `Liberalism`; `Right/Left-wing populism` → `Populism`; `Hard/Soft Euroscepticism` → `Euroscepticism`; regional/civic/left-wing nationalism → `Nationalism`; plus international affiliation implied tags) and normalized 18 remaining synonyms (`Opposition to immigration` → `Anti-immigration`, etc.).
  - Updated **822** parties (**+1,024** implied parent tags), verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Mexico (`MX`) to map, flags, and party catalog** (`scripts/build-geography.mjs`, `scripts/build-north-america.mjs`, `web/flags.js`, `data/geography.json`, `data/north-america-parties.json`, `data/logo-index.json`, `tests/geography.test.mjs`):
  - Added selectable **Mexico (`MX`)** (`75` total territories) and offline SVG mini-flag.
  - Added **39** curated Mexican parties with full metadata, normalized ideology tags, and **25** official Wikimedia/website logos (`3,340` referenced logos in `dist/`):
    - **Current & previous Congress (LXVI / LXV, 7)**: Morena (`main-government`, 257 Chamber seats / 42.49%), PAN (`main-opposition`, 71 seats / 17.56%, CDI), PVEM (`government`, 60 seats / 8.72%, GG), PT (`government`, 47 seats / 5.69%), PRI (`opposition`, 36 seats / 11.57%, SI), Movimiento Ciudadano (`opposition`, 27 seats / 11.35%, PA), PRD (previous parliament 15 seats; 2024: 2.53% / 1 seat, SI/PA).
    - **Extra-parliamentary & regional (12)**: PES, Fuerza por México, RSP, Nueva Alianza, Somos México, Movimiento Viva México, MLM, Partido Pirata Mexicano (PPI), Hagamos, Futuro, Partido Sinaloense, UNS.
    - **Socialist, communist & international affiliates (20)**: PCM (IMCWP), PCM-ML (CIPOML), PPSM (IMCWP), PPS, OCR (RCI), MTS (FT-CI), PRT (FI), MAS/POS (ISL), Alternativa Socialista (ISA), LCT (IWL-FI), GSI (ICFI), NCI (ICT), Liga Socialista (CRFI), FPR, MCM, LUS, OPT, CNI/EZLN, PCR-MX, MSPP.
  - Re-verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Multi-language Wikipedia logo discovery pass** (`scripts/find-missing-logos.mjs`, `data/logo-index.json`, `data/logos/`):
  - Searched Spanish, French, Dutch, German, and English Wikipedia infoboxes and verified every downloaded image manually; added **15** verified official logos (`mx-pas`, `mq-peyia`, `pm-csa`, `pm-epc`, `mf-rsm`, `ca-salt`, `ca-ab-rp`, `ca-ab-prolife`, `ca-mb-keystone`, `ca-on-fcp`, `ca-pe-island`, `us-fl-ecology`, `us-mi-wcp`, `us-mi-ustp`, `bm-fdm`) and rejected 3 non-logo photo matches (`pr-minh`, `us-apl`, `ca-ab-sm`), tightening the infobox parser to logo-only fields (`3,354` referenced logos in `dist/`).
  - Re-verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added all 8 sovereign Lesser Antilles countries to map, flags, and catalog** (`scripts/build-geography.mjs`, `scripts/build-north-america.mjs`, `web/map.js`, `web/flags.js`, `data/geography.json`, `data/north-america-parties.json`, `data/logo-index.json`, `tests/geography.test.mjs`):
  - Added selectable geography (`83` total territories, extended southern map bound to `9.5°N`) and offline SVG mini-flags for **Antigua and Barbuda (`AG`)**, **Saint Kitts and Nevis (`KN`)**, **Dominica (`DM`)**, **Saint Lucia (`LC`)**, **Saint Vincent and the Grenadines (`VC`)**, **Barbados (`BB`)**, **Grenada (`GD`)**, and **Trinidad and Tobago (`TT`)**.
  - Added **52** curated parties covering all current & previous parliamentary parties, extra-parliamentary parties, socialist/communist parties, and international affiliates (`IDU`, `PA`, `SI`, `GG`), with up-to-date 2025/2026 election results (**Trinidad & Tobago** Apr 2025: UNC 26 / PNM 13 / TPP 2; **Saint Vincent** Nov 2025: NDP 14 / ULP 1; **Saint Lucia** Dec 2025: SLP 14 / UWP 1; **Barbados** Feb 2026: BLP 30 / DLP 0; plus AG 2023, KN 2022, DM 2022, GD 2022) and **34** official logos.
  - Re-verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Automatic contrasting white/black recoloring for all single-color logos** (`web/logo-style.js`, `tests/logo-style.test.mjs`):
  - Fixed `mapSvgArtwork()` to inspect actual painted leaf shapes (`path`, `rect`, `circle`, `ellipse`, `line`, `polyline`, `polygon`, `text`, `tspan`, `stop`) instead of container `<g>` elements — fixing Inkscape SVGs like `mx-morena` (`<g fill="#000000"><path fill="#aa0000"/></g>`) that were previously misclassified as multicolor — and recolor all single-color SVGs (`distinctColors.size <= 1`) to contrasting `#ffffff` or `#000000` against their party color.
  - Updated `logoPixelTone()` so any transparent single-color raster logo is also automatically recolored to contrasting `#ffffff` or `#000000` against its party color (while preserving already-contrasting white/black, multicolor, and opaque logos).
  - Re-verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.

- **Expanded ideology tag audit & consistency pass** (`scripts/normalize-ideologies.mjs`, `data/parties.json`, `data/curated-left.json`, `data/territory-parties.json`, `data/north-america-parties.json`):
  - Added `Social democracy` → `Socialism`, `Labourism` / `Left-wing socialism` / `Green left` / `Anti-Stalinist left` / `Socialist patriotism` → `Socialism`, `Cliffite Trotskyism` → `Trotskyism`, `Cultural/Religious/Ultra/Minority/Left conservatism` & `Christian right` & `Gaullism` → `Conservatism`, `Liberal reformism` / `Liberal centrism` / `Laissez-faire` → `Liberalism`, `Radical centrism` → `Centrism`, `Minarchism` → `Libertarianism`, `European federalism` → `Pro-Europeanism`, `Neo-Nazism` → `Neo-fascism` + `Ultranationalism`, pattern rules for `* nationalism` → `Nationalism` and `* independence/separatism/sovereignty` → `Separatism`, and international affiliation rules for `SI` / `PA` (`Social democracy`, `Socialism`), `IDU` (`Conservatism`), `CDI` (`Christian democracy`), and `EGP` (`Green politics`, `Environmentalism`).
  - Normalized 69 remaining synonyms, foreign-language duplicates, and broken Wikipedia `&nbsp;` / concatenated scrapes (`Souverainism` → `Sovereigntism`, `Ecologism` → `Environmentalism`, `Vaccine hesitancy` → `Anti-vaccination`, `Islamophobia` → `Anti-Islam`, `Konservatorizmi liberal` → `Liberal conservatism`, etc.).
  - Updated **424** parties (**+426** implied parent tags; all 253 `Social democracy` parties now carry `Socialism`; unique active tags consolidated from 668 to 636). Verified idempotency, `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **US DSA Congressional representation & PA/Eco-socialism tag refinement** (`data/north-america-parties.json`, `scripts/build-north-america.mjs`, `scripts/normalize-ideologies.mjs`, `data/parties.json`):
  - Recorded `us-dsa`'s U.S. House of Representatives representation (`8` seats following the Nov 2026 midterm elections) so `comparePartySize` ranks **DSA** as the largest `Socialism` / `Democratic socialism` organization in the United States ahead of extra-parliamentary parties like `us-gpus`.
  - Removed `PA` (`Progressive Alliance`) from auto-implying `Social democracy` + `Socialism` (preventing liberal/centrist PA members such as `us-dem` and `cy-diko` from being tagged `Socialism`) and narrowed `Eco-socialism` to imply `Socialism` + `Environmentalism` (keeping `us-gpus` as the top `Green politics` party in the US).
  - Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Removed `Socialism` / `Social democracy` from Portugal's PPD/PSD & nominal/right-wing false positives** (`data/parties.json`, `scripts/normalize-ideologies.mjs`):
  - Removed `Social democracy` and `Socialism` from `pt-ppd-psd` (Portugal's centre-right EPP party) as well as nominal/right-wing false positives (`ba-snsd`, `epm-ge-eus`, `epm-ro-prm`, `epm-me-dnp`, `it-psd-az`), and removed `Nominal social democracy` from implying `Social democracy` / `Socialism`. Confirmed `us-dem` has no `Socialism` tag (`Modern liberalism`, `Social liberalism`, `Progressivism`, `Centrism`, `Liberalism`) and `pt-ps` (58 seats) is the largest socialist party in Portugal.
  - Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added `Democratic socialism` & `Socialism` to Sinn Féin (`ie-sf`)** (`data/parties.json`):
  - Aligned `ie-sf` (39 Dáil Éireann seats) with `gb-sf` by adding `Democratic socialism`, `Socialism`, and `Irish republicanism` so Sinn Féin ranks as Ireland's largest socialist party (39 seats vs Social Democrats 12, Labour 11). Also audited all `The Left` / `PES` / `S&D` European parties to confirm no other socialist party was missing `Socialism`.
  - Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Made DSA (`us-dsa`) SVG logo background transparent** (`data/logos/51c895ec4953c6d4ebc21f8efb94d3e9f58ad832786d5173e91fff22adf034bb.svg`):
  - Removed the full-canvas `<path d="m0 0h250v240h-250z" fill="#e61e26"/>` backdrop so the white-and-black rose-and-handshake emblem renders transparently on top of its party color. Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Cuba (`CU`) to map, flags, and party catalog** (`scripts/build-geography.mjs`, `scripts/build-north-america.mjs`, `web/flags.js`, `data/geography.json`, `data/north-america-parties.json`, `data/logo-index.json`, `data/logos/`, `tests/geography.test.mjs`):
  - Added selectable **Cuba (`CU`)** (`84` total territories) and offline SVG mini-flag.
  - Added **17** Cuban political parties with full metadata, Wikidata QIDs, websites, normalized ideology tags, international affiliations (`IMCWP`, `CDI`, `LI`), and **8** official Wikimedia/Wikipedia logos (`3,395` referenced logos in `dist/`):
    - **Official ruling party (1)**: Communist Party of Cuba (`cu-pcc`, `main-government`, 470 seats in the National Assembly of People's Power, 2023 & 2018 election results, `IMCWP`).
    - **Unofficial internal & exiled opposition parties (16)**: UNPACU, PDC (`CDI`), MCL (`CDI`), ULC (`LI`), PSD (`LI`), PSRDC, CSDC, Coordinadora Social Demócrata de Cuba, Partido Arco Progresista, Partido Libertario Cubano – José Martí, CID, Partido Democrático 30 de Noviembre, PLNC, Partido Renovación Ortodoxa, Partido Republicano de Cuba, and Comunistas (Cuba).
  - Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Cuban party metadata, Wikipedia link audit, and official website logos** (`data/north-america-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Verified all Cuban Wikipedia URLs and Wikidata QIDs: linked `cu-plnc` (`Q9056216`, `National_Liberal_Party_of_Cuba`), removed 5 non-existent Wikipedia URLs (`cu-plc`, `cu-cid`, `cu-pd30n`, `cu-pro`, `cu-prc`) and a mismatched historical QID (`Q7314645` on `cu-prc`), and added official websites for `cu-cid` (`https://cubacid.com/`), `cu-prc` (`https://www.partidorepublicanodecuba.com/`), and `cu-arco` (`http://partidoarcoprogresista.org/`).
  - Downloaded and visually verified **2** additional official logos from party websites (`cu-cid` and high-res `cu-prc`), bringing Cuba to **10/17** official logos, **11/17** Wikidata QIDs, **11/17** verified Wikipedia pages, and **12/17** official websites (`3,397` referenced logos in `dist/`).
  - Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added The Bahamas (`BS`) to map, flags, and party catalog** (`scripts/build-geography.mjs`, `scripts/build-north-america.mjs`, `web/flags.js`, `data/geography.json`, `data/north-america-parties.json`, `data/logo-index.json`, `data/logos/`, `tests/geography.test.mjs`):
  - Added selectable **Bahamas (`BS`)** (`85` total territories) and offline SVG mini-flag.
  - Added **9** active Bahamian parties with full metadata, Wikidata QIDs, websites, verified Wikipedia pages, normalized ideology tags, up-to-date **May 12, 2026** and **September 16, 2021** House of Assembly election results, and **4** verified official logos (`3,401` referenced logos in `dist/`):
    - **Current & previous House of Assembly (2)**: **Progressive Liberal Party (`bs-plp`, PLP)** (`main-government`, 33/41 seats, 51.21% in 2026; 32/39 seats, 52.59% in 2021) and **Free National Movement (`bs-fnm`, FNM)** (`main-opposition`, 8/41 seats, 35.28% in 2026; 7/39 seats, 36.45% in 2021).
    - **Extra-parliamentary parties (7)**: **Coalition of Independents (`bs-coi`, COI)** (12.21% in 2026; 6.64% in 2021), **Democratic National Alliance (`bs-dna`, DNA)** (1.19% in 2021; 4.72% in 2017), **United Coalition Party (`bs-ucp`, UCP)** (0.47% in 2021), **Kingdom Government Movement (`bs-kgm`, KGM)** (0.42% in 2021), **Bahamas Constitution Party (`bs-bcp`, BCP)**, **Righteous Government Movement (`bs-rgm`, RGM)**, and **Grand Commonwealth Party (`bs-gcp`, GCP)**. *(The Bahamas has no active socialist/communist parties or international party-federation affiliates beyond these.)*
  - Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Jamaica (`JM`) to map, flags, and party catalog** (`scripts/build-geography.mjs`, `scripts/build-north-america.mjs`, `web/flags.js`, `data/geography.json`, `data/north-america-parties.json`, `data/logo-index.json`, `data/logos/`, `tests/geography.test.mjs`):
  - Added selectable **Jamaica (`JM`)** (`86` total territories) and offline SVG mini-flag.
  - Added **6** active Jamaican parties with full metadata, Wikidata QIDs, websites, verified Wikipedia pages, normalized ideology tags, international affiliations (`IDU`, `SI`), certified **September 3, 2025** & **September 3, 2020** House of Representatives election results, and **3** verified official logos (`3,404` referenced logos in `dist/`):
    - **Current & previous House of Representatives (2)**: **Jamaica Labour Party (`jm-jlp`, JLP)** (`main-government`, 35/63 seats / 50.54% in 2025; 49/63 seats / 57.07% in 2020, `IDU`) and **People's National Party (`jm-pnp`, PNP)** (`main-opposition`, 28/63 seats / 49.16% in 2025; 14/63 seats / 42.76% in 2020, `SI`).
    - **Extra-parliamentary parties (4)**: **Jamaica Progressive Party (`jm-jpp`, JPP)** (0.25% in 2025), **United Independents' Congress of Jamaica (`jm-uic`, UIC)** (0.02% in 2025), **National Democratic Movement (`jm-ndm`, NDM)**, and **Marcus Garvey People's Political Party (`jm-mgppp`, MGPPP)**. *(WPJ is defunct; Jamaica has no other active socialist/communist parties or international party-federation affiliates.)*
  - Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Dominican Republic (`DO`) to map, flags, and party catalog** (`scripts/build-geography.mjs`, `scripts/build-north-america.mjs`, `web/flags.js`, `data/geography.json`, `data/north-america-parties.json`, `data/logo-index.json`, `data/logos/`, `tests/geography.test.mjs`):
  - Added selectable **Dominican Republic (`DO`)** (`87` total territories) and offline SVG mini-flag.
  - Added **30** active Dominican parties with full metadata, Wikidata QIDs (23), verified Wikipedia pages (23), official websites (15), normalized ideology tags, international affiliations (`PA`, `SI`, `CDI`, `GG`, `CIPOML`, `IMCWP`), **May 19, 2024** & **July 5, 2020** Chamber of Deputies/Senate results, and **12** verified official logos (`3,416` referenced logos in `dist/`):
    - **Current & previous Congress (18)**: **PRM** (`main-government`, 134 seats / 48.39%, `PA`), **Fuerza del Pueblo** (`main-opposition`, 27 seats / 17.13%), **PLD** (`opposition`, 12 seats / 15.03%), **PRSC** (4 seats, `CDI`), **PRSD** (3 seats), **DxC** (2 seats), **PRD** (1 seat, `SI`), **ALPAIS** (1 seat), **PCR** (1 seat), **PLR** (1 seat), **PQDC** (1 seat), **PSC** (1 seat), **PNVC** (1 seat), **APD** (1 Senate seat), plus previous-Congress parties **Frente Amplio**, **PHD**, **BIS**, and **PPC**.
    - **Extra-parliamentary, Green, Socialist, Communist & International Affiliates (12)**: **Opción Democrática (OD)**, **GenS**, **PED**, **MODA**, **Partido Verde Dominicano / PASOVE (`GG`)**, **PDI**, **UDC**, **PCT (`CIPOML`)**, **Fuerza de la Revolución (`IMCWP`)**, **MPD**, **Partido Patria para Todos (PPT)**, and **PACOREDO**.
  - Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Haiti (`HT`) to map, flags, and party catalog** (`scripts/build-geography.mjs`, `scripts/build-north-america.mjs`, `web/flags.js`, `data/geography.json`, `data/north-america-parties.json`, `data/logo-index.json`, `data/logos/`, `tests/geography.test.mjs`):
  - Added selectable **Haiti (`HT`)** (`88` total territories) and offline SVG mini-flag.
  - Added **22** active Haitian parties with full metadata, Wikidata QIDs (13), verified English/French Wikipedia pages (13), official websites (5), normalized ideology tags, international affiliations (`SI`, `CDI`, `ICOR`), last-elected 50th Legislature (2015–16) Chamber of Deputies results (parliament currently vacant; next elections scheduled July 2027), and **8** verified official logos (`3,424` referenced logos in `dist/`):
    - **Last elected 50th Legislature (14)**: **PHTK** (31 seats), **Vérité** (18), **KID** (10), **OPL** (9), **Fanmi Lavalas** (7), **Ayiti An Aksyon / AAA** (6), **Inite Patriyotik** (5), **LAPEH** (4), **Fusion des Sociaux-Démocrates Haïtiens** (4, `SI`), **Bouclier** (4), **Renmen Ayiti** (3), **Consortium** (3), **Pitit Dessalines** (2), and **PONT** (1).
    - **Extra-parliamentary, transitional, socialist & communist parties (8)**: **RDNP** (`CDI`), **EDE**, **UNIR**, **MTVAyiti**, **PLH**, **MOP**, **New Communist Party of Haiti (Marxist–Leninist)** (`ICOR`), and **Batay Ouvriye**.
  - Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Full 13-country Caribbean island metadata, Wikipedia link, and logo audit** (`data/north-america-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Confirmed complete coverage across all **13 sovereign Caribbean island countries** (`AG`, `BS`, `BB`, `CU`, `DM`, `DO`, `GD`, `HT`, `JM`, `KN`, `LC`, `VC`, `TT` — **136** active parties total) plus all **17** Caribbean dependent territories (`PR`, `VI`, `GP`, `MQ`, `BL`, `MF`, `KY`, `TC`, `VG`, `AI`, `MS`, `AW`, `CW`, `SX`, `BQ-BO`, `BQ-SE`, `BQ-SA`).
  - Added and visually verified **3** additional official logos (`do-pcr`, `ht-renmen-ayiti`, `ht-mop`; **74/136** across the 13 sovereign Caribbean countries; `3,427` referenced logos in `dist/`), linked **3** newly verified Wikipedia pages & Wikidata QIDs (`kn-mrm`, `ht-renmen-ayiti`, `ht-mop`), fixed `bs-dna` (`Democratic_National_Alliance_(Bahamas)`), added `do-pnvc` official website (`https://pnvc.org/`), and removed 4 dead Wikipedia URLs (`dm-tud`, `lc-ngp`, `lc-lpm`, `do-plr`) and a hijacked domain (`pqdc.org`).
  - Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Costa Rica (`CR`) to map, flags, and party catalog** (`scripts/build-geography.mjs`, `scripts/build-north-america.mjs`, `web/map.js`, `web/flags.js`, `data/geography.json`, `data/north-america-parties.json`, `data/logo-index.json`, `data/logos/`, `tests/geography.test.mjs`):
  - Added selectable **Costa Rica (`CR`)** (`89` total territories; lowered southern map projection bound in `web/map.js` from `9.5°N` to `7.2°N`) and offline SVG mini-flag.
  - Added **24** active Costa Rican parties with full metadata, Wikidata QIDs (22), verified Wikipedia pages (22), official websites (15), normalized ideology tags, international affiliations (`SI`, `PA`, `CDI`, `IMCWP`, `IWL-FI`, `ISL`, `FT-CI`), **February 1, 2026** & **February 6, 2022** Legislative Assembly results, and **17** verified official logos (16 SVGs + 1 PNG; `3,444` referenced logos in `dist/`):
    - **Current (2026–2030) & previous (2022–2026) Legislative Assembly (8)**: **PPSO** (`main-government`, 31/57 seats / 45.20% in 2026), **PLN** (`main-opposition`, 17 seats / 23.25%, `SI`), **Frente Amplio** (`opposition`, 7 seats / 12.33%), **PUSC** (`opposition`, 1 seat / 4.52%, `CDI`), **Coalición Agenda Ciudadana / CAC** (`opposition`, 1 seat / 4.85%), plus previous-Assembly parties **PPSD** (10 seats in 2022), **PNR** (7 seats in 2022), and **PLP** (6 seats in 2022).
    - **Extra-parliamentary, Green, Socialist, Communist & International Affiliates (16)**: **PAC** (`PA`), **Avanza**, **Unidos Podemos**, **PNG**, **PRN**, **PRSC**, **PIN**, **Movimiento Libertario**, **PASE**, **Partido Verde Ecologista**, **Partido Vanguardia Popular / PVP** (`IMCWP`), **PPC**, **Partido de los Trabajadores / PT** (`IWL-FI`, alias `Partido de la Clase Trabajadora`), **Nuevo Partido Socialista / NPS** (`ISL`), **OSR** (`FT-CI`), and **Partido Pueblo Unido**.
  - Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Completed Haiti (`HT`) election, parliament, government, and opposition data** (`data/north-america-parties.json`):
  - Added full 50th Legislature **Senate** representation alongside **Chamber of Deputies** seats (`PHTK` 31 Deputies / 7 Senators, `Vérité` 18 / 3, `KID` 10 / 3, `OPL` 9 / 1, `Fanmi Lavalas` 7 / 1, `AAA` 6 / 2, `Inite` 5 / 1, `Bouclier` 4 / 2, `Pitit Dessalines` 2 / 1, `PONT` 1 / 1, plus `LAPEH` 4, `Fusion` 4, `Renmen Ayiti` 3, `Consortium` 3) and **November 20, 2016 presidential election** vote shares (`PHTK` 55.60%, `LAPEH` 19.52%, `Pitit Dessalines` 11.04%, `Fanmi Lavalas` 9.01%, `Renmen Ayiti` 0.75%, `Fusion` 0.64%) plus 2016–17 Senate renewal results.
  - Added **2026 transitional government & opposition roles** following the Feb 23, 2026 *National Pact for Stability and the Organization of Elections* backing PM Alix Didier Fils-Aimé: `main-government` (`PHTK`), `government` (`Fanmi Lavalas`, `EDE`, `Renmen Ayiti`, plus newly added `En Avant` / `ht-en-avant`), `main-opposition` (`Pitit Dessalines`), and `opposition` (`Vérité`, `KID`, `OPL`, `AAA`, `Inite`, `LAPEH`, `Fusion`, `Bouclier`, `Consortium`, `PONT`, `RDNP`).
  - Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Panama (`PA`) to map, flags, and party catalog** (`scripts/build-geography.mjs`, `scripts/build-north-america.mjs`, `web/flags.js`, `data/geography.json`, `data/north-america-parties.json`, `data/logo-index.json`, `data/logos/`, `tests/geography.test.mjs`):
  - Added selectable **Panama (`PA`)** (`90` total territories) and offline SVG mini-flag.
  - Added **16** active Panamanian parties with full metadata, Wikidata QIDs (13), verified Wikipedia pages (13), official websites (11), normalized ideology tags, international affiliations (`SI`, `CDI`, `IDU`, `IMCWP`, `ICOR`, `IWL-FI`), **May 5, 2024** & **May 5, 2019** National Assembly results, and **12** verified official logos (including all 9 parliamentary forces; `3,456` referenced logos in `dist/`):
    - **Current (2024–2029) & previous (2019–2024) National Assembly (9)**: **Realizando Metas (`pa-rm`, RM)** (`main-government`, 14 seats / 17.17%), **Coalición Vamos (`pa-vamos`)** (`main-opposition`, 20 seats / 24.06%), **PRD** (`opposition`, 13 seats / 16.25%, `SI`), **Cambio Democrático (`pa-cd`, CD)** (`opposition`, 8 seats / 11.19%, `IDU`), **Partido Panameñista** (`opposition`, 8 seats / 10.64%), **MOCA** (`opposition`, 3 seats / 6.99%), **Partido Popular (`pa-pp`, PP)** (`opposition`, 2 seats / 6.01%, `CDI`), **Partido Alianza** (`government`, 2 seats / 2.91%), and **MOLIRENA** (`opposition`, 1 seat / 3.17%).
    - **Extra-parliamentary, Socialist, Communist & International Affiliates (7)**: **PAIS**, **FAD**, **Partido del Pueblo de Panamá (`pa-ppp`)** (`IMCWP`), **PC(M-L)P** (`ICOR`), **PST** (`IWL-FI`), **Polo Ciudadano**, and **MLN-29**.
  - Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Completed and fixed Belize (`BZ`) party metadata, international affiliations, and official logos** (`data/north-america-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Replaced placeholder hand-drawn SVG rectangles for **PUP (`bz-pup`)** and **UDP (`bz-udp`)** with their real official logos from Wikipedia (`People's United Party logo.png`, `Udp-logo.png`), and added official Wikipedia logos for **BPP (`bz-bpp`)**, **BPF (`bz-bpf`)**, **VIP (`bz-vip`)**, and **PNP (`bz-pnp`)** — bringing Belize to **6/10** official logos (`3,462` referenced logos in `dist/`).
  - Added **Belize Green Independent Party (`bz-bgip`, BGIP)** (`Q21015628`, verified Wikipedia page, `Green politics` + `Environmentalism`), added missing Wikidata QID for **VIP (`Q7936159`)**, added official websites for **UDP (`https://www.udp.org.bz/`)** and **PNP (`http://www.pnpbelize.org`)**, filled missing political positions and ideologies across `bz-udp`, `bz-bjm`, `bz-pnp`, `bz-pdm`, `bz-godp`, and `bz-vip`, standardized international affiliations (`SI / Socialist International` on `bz-pup`, `IDU / International Democracy Union` on `bz-udp`), and ran `scripts/normalize-ideologies.mjs` so all social-democratic Belizean parties carry `Socialism`.
  - Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added El Salvador (`SV`) to map, flags, and party catalog** (`scripts/build-geography.mjs`, `web/flags.js`, `tests/geography.test.mjs`, `data/geography.json`, `data/north-america-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **El Salvador (`SV`)** (`92` total territories) and offline SVG mini-flag.
  - Added **14** active Salvadoran parties with full metadata, Wikidata QIDs (13), verified Wikipedia pages (13), official websites (9), normalized ideology tags, international affiliations (`IDU`, `CDI`, `IMCWP`, `IWL-FI`), **February 4, 2024** & **February 28, 2021** Legislative Assembly results, and **13** verified official logos (10 SVGs + 3 PNGs; `3,475` referenced logos in `dist/`):
    - **Current (2024–2027) & previous (2021–2024) Legislative Assembly (8)**: **Nuevas Ideas (`sv-ni`, NI)** (`main-government`, 54/60 seats / 70.56% in 2024; 56/84 seats / 66.46% in 2021), **ARENA (`sv-arena`)** (`main-opposition`, 2 seats / 7.29%, `IDU`), **PCN (`sv-pcn`)** (`government`, 2 seats / 3.26%), **PDC (`sv-pdc`)** (`government`, 1 seat / 2.99%, `CDI`), **Vamos (`sv-vamos`)** (`opposition`, 1 seat / 2.94%), plus previous-Assembly parties **FMLN** (6.28% in 2024; 4 seats in 2021), **GANA** (3.19% in 2024; 5 seats in 2021), and **Nuestro Tiempo** (1.32% in 2024; 1 seat in 2021).
    - **Extra-parliamentary, Socialist, Communist & International Affiliates (6)**: **Fuerza Solidaria (`sv-fs`, 1.64%)**, **Cambio Democrático (`sv-cd`, 0.39%)**, **Fraternidad Patriota Salvadoreña (`sv-fps`)**, **PAIS (`sv-pais`)**, **Partido Comunista de El Salvador (`sv-pcs`, `IMCWP`)**, and **PSOCA (`sv-psoca`, `IWL-FI`)**.
  - Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Nicaragua (`NI`) to map, flags, and party catalog** (`scripts/build-geography.mjs`, `web/flags.js`, `tests/geography.test.mjs`, `data/geography.json`, `data/north-america-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Nicaragua (`NI`)** (`93` total territories) and offline SVG mini-flag.
  - Added **18** active Nicaraguan parties with full metadata, Wikidata QIDs (15), verified Wikipedia pages (15), official websites (4), normalized ideology tags, international affiliations (`PA`, `LI`, `GG`, `ISL`, `CDI`), **November 7, 2021** & **November 6, 2016** National Assembly results, and **11** verified official logos (including all 8 current & previous Assembly parties; `3,486` referenced logos in `dist/`):
    - **Current (2021–present) & previous (2016–2021) National Assembly (8)**: **FSLN** (`main-government`, 75 seats / 74.17% in 2021; 71 seats / 66.85% in 2016), **PLC** (`main-opposition`, 10 seats / 9.45%), **ALN** (`opposition`, 2 seats / 5.10%), **PLI** (`opposition`, 1 seat / 4.67%), **APRE** (`opposition`, 1 seat / 4.65%), **CCN** (`opposition`, 1 seat / 1.96%), **YATAMA** (`opposition`, 1 seat / 0.93%), plus previous-Assembly **Partido Conservador (`ni-pc`)**.
    - **Extra-parliamentary, Banned Opposition, Green, Socialist, Communist & International Affiliates (10)**: **UNAMOS** (`PA`, formerly MRS), **Ciudadanos por la Libertad (`ni-cxl`, CxL, `LI`)**, **PRD (`ni-prd`)**, **Partido Verde Ecologista de Nicaragua (`ni-pven`, `GG`)**, **Partido Comunista de Nicaragua (`ni-pcn`)**, **Partido Socialista Nicaragüense (`ni-psn`)**, **MAP-ML (`ni-map-ml`)**, **Alternativa Anticapitalista (`ni-aa`, `ISL`)**, **PRT (`ni-prt`)**, and **Partido Social Cristiano (`ni-psc`, `CDI`)**.
  - Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Honduras (`HN`) to map, flags, and party catalog** (`scripts/build-geography.mjs`, `web/flags.js`, `tests/geography.test.mjs`, `data/geography.json`, `data/north-america-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Honduras (`HN`)** (`94` total territories) and offline SVG mini-flag.
  - Added **18** active Honduran parties with full metadata, Wikidata QIDs (11), verified Wikipedia pages (11), official websites (8), normalized ideology tags, international affiliations (`IDU`, `LI`, `CDI`, `IWL-FI`), **November 30, 2025** & **November 28, 2021** National Congress results, and **11** verified official logos (10 SVGs + 1 PNG; `3,497` referenced logos in `dist/`):
    - **Current (2026–2030) & previous (2022–2026) National Congress (7)**: **Partido Nacional de Honduras (`hn-pnh`, PNH)** (`main-government`, 49/128 seats / 35.29% in 2025, `IDU`), **Partido Liberal de Honduras (`hn-plh`, PLH)** (`main-opposition`, 41 seats / 34.55%, `LI`), **Libertad y Refundación (`hn-libre`, Libre)** (`opposition`, 35 seats / 24.29% in 2025; 50 seats in 2021), **PINU-SD (`hn-pinu`)** (`opposition`, 2 seats / 3.39%), **DC (`hn-dc`)** (`opposition`, 2 seats / 2.88%, `CDI`), plus previous-Congress **PSH (`hn-psh`, 10 seats in 2021)** and **PAC (`hn-pac`, 1 seat in 2021)**.
    - **Extra-parliamentary, Socialist, Communist & International Affiliates (11)**: **Unificación Democrática (`hn-ud`)**, **Alianza Patriótica Hondureña (`hn-aph`)**, **Frente Amplio (`hn-faper`)**, **Partido Vamos (`hn-vamos`)**, **Todos Somos Honduras (`hn-tsh`)**, **LIDEHR (`hn-lidehr`)**, **Nueva Ruta (`hn-nueva-ruta`)**, **Partido Comunista de Honduras (`hn-pch`)**, **Partido Socialista de los Trabajadores (`hn-pst`, `IWL-FI`)**, **PCMLH (`hn-pcmlh`)**, and **PRTC-H (`hn-prtc`)**.
  - Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Guatemala (`GT`) to map, flags, and party catalog** (`scripts/build-geography.mjs`, `web/flags.js`, `tests/geography.test.mjs`, `data/geography.json`, `data/north-america-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Guatemala (`GT`)** (`95` total territories, completing all sovereign states in North America, Central America, and the Caribbean) and offline SVG mini-flag.
  - Added **24** Guatemalan parties with full metadata, **24/24** Wikidata QIDs, **24/24** verified Wikipedia pages, **12** official websites, normalized ideology tags, international affiliations (`SI`, `IDU`), **June 25, 2023** & **June 16, 2019** Congress of the Republic results, and **19** verified official Wikimedia Commons logos (`3,516` referenced logos in `dist/`):
    - **Current (2024–2028) Congress of the Republic (17)**: **Movimiento Semilla (`gt-semilla`)** (`main-government`, 23 seats / 14.61%), **VAMOS (`gt-vamos`)** (`main-opposition`, 39 seats / 18.69%), **UNE (`gt-une`)** (28 seats / 15.85%, `SI`), **Cabal (`gt-cabal`, 18 seats)**, **VIVA (`gt-viva`, 11 seats)**, **Valor (`gt-valor`, 7 seats)**, **Todos (`gt-todos`, 6 seats)**, **Partido Unionista (`gt-unionista`, 5 seats, `IDU`)**, **VOS (`gt-vos`, 4 seats)**, **BIEN (`gt-bien`, 4 seats)**, **Victoria (`gt-victoria`, 3 seats)**, **CREO (`gt-creo`, 3 seats)**, **Nosotros (`gt-nosotros`, 3 seats)**, **Azul (`gt-azul`, 2 seats)**, **Comunidad Elefante (`gt-elefante`, 2 seats)**, **Cambio (`gt-cambio`, 1 seat)**, and **Winaq (`gt-winaq`, 1 seat)**.
    - **Previous Congress (2020–2024), Left & Communist Parties (7)**: **URNG-MAÍZ (`gt-urng`, 3 seats in 2019)**, **MLP (`gt-mlp`, 1 seat in 2019)**, **PHG (`gt-phg`, 6 seats in 2019)**, **FCN (`gt-fcn`, 8 seats in 2019)**, **PAN (`gt-pan`, 2 seats in 2019)**, **Podemos (`gt-podemos`, 1 seat in 2019)**, and **Partido Guatemalteco del Trabajo (`gt-pgt`, PGT, Communist)**.
  - Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Full North America catalog audit & metadata/logo enrichment** (`data/north-america-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Verified complete coverage across all **41** North American, Central American, and Caribbean territories (**568** parties in `data/north-america-parties.json` across `US`, `CA`, `MX`, Central America, and all Caribbean states/territories + **6** in `data/territory-parties.json` for `GL` = **574** total North America parties, covering current & previous parliaments, major extra-parliamentary, socialist, communist, and international-organization affiliates).
  - Enriched remaining verified metadata (`do-plr` Wikipedia link, `gt-victoria` official website, founding years on `bz-pnp`, `pr-dem`, `pr-gop`, `ca-nt-consensus`, `ca-nu-consensus`) and fetched **5** additional verified official Wikipedia infobox logos (`us-ri-mod`, `ht-aaa`, `ht-pitit-dessalines`, `cr-pve`, `cr-ppu`), bringing North America to **396/568** local logos (`3,521` referenced logos in `dist/`), **427** Wikidata QIDs, **461** Wikipedia links, **379** websites, and **566/568** founding years.
  - Verified `scripts/normalize-ideologies.mjs` (0 unnormalized), `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Full Europe catalog audit & metadata/logo enrichment** (`data/parties.json`, `data/curated-left.json`, `data/territory-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Verified coverage across all **58** European countries and territories (**1,904** active parties: **1,899/1,904** with local logos, **1,641** QIDs, **1,744** Wikipedia links, **1,635** official websites, **1,627** founding years, **928** with parliamentary representation, **853** with election results, **652** with government roles).
  - Enriched **+89** missing Wikipedia links, **+1** Wikidata QID, and **+1** European affiliation (`P463`), and upgraded **6** fallback monograms to real official Wikipedia infobox logos (`al-dzh`, `epm-pl-wr`, `hr-dzmh`, `md-together`, `ba-nps`, `ch-eag`).
  - Verified `scripts/normalize-ideologies.mjs` (0 unnormalized), `npm test` (58/58), `npm run test:browser`, and `npm run build:pages` (`3,521` referenced logos); committed and pushed to `origin/main`.
- **Systematic audit & import from all 92 English Wikipedia `List of political parties in …` articles across Europe & North America** (`data/parties.json`, `data/north-america-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Scanned all 92 available `List of political parties in <Country>` Wikipedia articles across PartyMapper's 95 territories, skipping defunct/historical/local/municipal/youth/subnational-only sections and verifying every candidate against Wikidata (`P31`, `P17`, absence of `P576`/`P582`), `data/excluded.json`, and English Wikipedia `{{Infobox political party}}` + lead sections (excluding dissolved, merged, local council, French overseas-territory leakage, and sub-regional branch entries).
  - Imported **539** verified non-defunct national (or nationally contesting regional) parties (**501** across Europe in `data/parties.json` and **38** across North America in `data/north-america-parties.json`) with full Wikidata/Wikipedia metadata (QIDs, native & English names, abbreviations, founding years, positions, normalized ideologies, websites, colors, and European/international affiliations).
  - Downloaded and indexed **203** official Wikipedia/Wikimedia logos into `data/logos/` and `data/logo-index.json` (`3,723` referenced logos in `dist/`), and normalized all ideology tags via `scripts/normalize-ideologies.mjs` (`+219` implied parent tags, `15` synonyms normalized).
  - Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **100% Global Logo Coverage across all 2,997 Europe & North America parties** (`data/logo-index.json`, `data/logos/`):
  - Filled all **513** remaining missing logos using a 4-tier pipeline prioritizing Wikimedia/Wikipedia: **+192** Wikimedia Commons (`P154`) official logos, **+12** multi-language Wikipedia infobox official logos, **+35** official party website logos, and **+274** sanitized `CC0-1.0` vector fallback monogram emblems for parties with no downloadable official artwork — reaching **2,997 / 2,997 (100%)** local logo coverage (`4,218` referenced logos in `dist/`).
  - Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Made all Republic of Ireland parties with a Northern Ireland presence choosable in `GB-NIR`** (`data/parties.json`, `data/curated-left.json`, `data/logo-index.json`):
  - Restricted the 3 existing all-island `GB` records (`gb-communist-party-of-ireland`, `gb-workers-party-of-ireland`, `gb-republican-network-for-unity`) to `regions: ["GB-NIR"]` and synced their official logos with their `IE` counterparts.
  - Added **12** `GB-NIR` counterpart entries (`gb-nir-ff` Fianna Fáil, `gb-nir-rsf` Republican Sinn Féin, `gb-nir-eirigi` Éirígí, `gb-nir-sp` Socialist Party, `gb-nir-swn` Socialist Workers Network, `gb-nir-socialist-democracy` Socialist Democracy, `gb-nir-militant-left` Militant Left, `gb-nir-rci` Revolutionary Communists of Ireland, `gb-nir-rise` RISE, `gb-nir-red-network-ireland` Red Network Ireland, `gb-nir-ifp` Irish Freedom Party, and `gb-nir-np` National Party) alongside existing `gb-sf`, `epm-gb-aontu`, `epm-gb-pbp`, `epm-gb-gpni`, and `epm-gb-irsp` (**31** total `GB-NIR` parties), all linked via `transnationalId` for seamless cross-border `IE`–`GB-NIR` merging.
  - Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Synced all non-defunct parties from Wikipedia `List_of_communist_parties` across PartyMapper's 95 countries** (`data/parties.json`, `data/curated-left.json`, `data/north-america-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Parsed all **185** active rows across Europe & North America on `en.wikipedia.org/wiki/List_of_communist_parties`, verified via Wikidata (`P576`/`P582`) and Wikipedia infoboxes, and added all **14** remaining non-defunct parties (`bg-bulgarian-workers-party`, `gr-aras`, `kz-communist-party-of-kazakhstan`, `mq-pkls`, `ru-labour-russia`, `es-fmlp`, `es-psuc-viu`, `tr-kkp`, `tr-tkip`, `tr-mkp`, `tr-dhkp-c`, `gb-communist-league`, `gb-cpb-ml`, `gb-wrp`) with full metadata, normalized ideologies, and logos (**7** official Wikimedia/Wikipedia logos + **7** sanitized `CC0-1.0` fallback emblems; `4,232` referenced logos in `dist/`).
  - Also enriched existing `fi-communist-league` (`Q6509016`) and `ni-map-ml` (`Q1827173` + official logo).
  - Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added all remaining non-defunct communist parties in Turkey (`TR`) & Greece (`GR`) with Wikipedia pages** (`data/parties.json`, `data/curated-left.json`, `data/logo-index.json`, `data/logos/`):
  - Audited English, Turkish (`Kategori:Türkiye'deki komünist partiler`), and Greek (`Κατηγορία:Κομμουνιστικά κόμματα στην Ελλάδα`) Wikipedia categories and added **5** remaining active communist parties: **Devrim Hareketi / Devrim Partisi** (`tr-devrim-partisi`, `Q114869868`, official Commons SVG), **Antikapitalist Parti** (`tr-antikapitalist`, `Q4774329`), **Devrimci Halk Partisi** (`tr-dhp`, `Q12809202`), **Επαναστατική Κομμουνιστική Οργάνωση** (`gr-eko`, `Q22055151`, `RCI`, official logo), and **Εργατικό Αντιιμπεριαλιστικό Μέτωπο** (`gr-eam`, `Q118907085`, official Commons SVG), plus enriched `gr-xekinima` (`Q8043420`, Greek Wikipedia link, founded `1975`).
  - Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Expanded map canvas to the full World (without adding new country party data yet)** (`scripts/build-geography.mjs`, `data/geography.json`, `web/map.js`, `web/state.js`, `web/app.js`, `web/index.html`):
  - Expanded `contextAll` in `scripts/build-geography.mjs` to `worldWindow = [-179.9, -58, 179.9, 84]` (`144` non-selectable world context polygons covering South America, Africa, Asia, Oceania, plus Siberia and eastern Kazakhstan east of `68°E`) while keeping all **95** existing European & North American selectable territories untouched (`data/geography.json` = `893 KB`).
  - Centered `kavrayskiyAll` and `equirectangularAll` in `web/map.js` on the full world (`lon0 = 0°`, `[-175, -56, 175, 80]`), raised max zoom from `14×` to `24×`, updated the default map region to `'world'` (preserving `'transatlantic'` as a backward-compatible alias for saved maps), and updated the region switcher and brand badge to **World** in `web/index.html`.
  - Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added infinite sideways Google Maps-style scrolling + all 12 worldwide European & North American overseas territories & dependencies** (`scripts/build-geography.mjs`, `data/geography.json`, `web/map.js`, `web/flags.js`, `data/territory-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Implemented seamless horizontal world-wrapping in `web/map.js` (`wrapWorldWidth` + SVG `<use>` left/right tiles and modulo `x` wrapping in `adjustView`) so World view scrolls continuously sideways like Google Maps while clamping vertical bounds.
  - Added all **12** remaining populated European & North American overseas territories worldwide (`107` total selectable territories in `data/geography.json`) with offline SVG mini-flags in `web/flags.js`: **French Guiana (`GF`)**, **Réunion (`RE`)**, **Mayotte (`YT`)**, **New Caledonia (`NCL`)**, **French Polynesia (`PF`)**, **Wallis and Futuna (`WF`)**, **Falkland Islands (`FK`)**, **Saint Helena, Ascension and Tristan da Cunha (`SH`)**, **Pitcairn Islands (`PN`)**, **Guam (`GU`)**, **Northern Mariana Islands (`MP`)**, and **American Samoa (`AS`)**.
  - Added **50** curated party & political-system records in `data/territory-parties.json` (including non-partisan democracies for `FK`, `SH`, `PN`, `WF`, `AS`, `MP` and full legislative representation/election results) with **46** Wikidata QIDs, verified Wikipedia links, normalized ideologies, and **50/50** local logos (**20** official + **30** sanitized `CC0-1.0` fallback emblems).
  - Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Completed Wikipedia `List_of_political_parties_in_*` audit & official logo upgrade for all 12 worldwide overseas territories** (`data/territory-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Scanned English & French Wikipedia party lists/categories for `GF`, `RE`, `YT`, `NCL`, `PF`, `WF`, `FK`, `SH`, `PN`, `GU`, `MP`, and `AS`, adding **15** remaining non-defunct parties across New Caledonia (`FLNKS`, `MPC`, `RN`, `Générations NC`, `LKS`, `UC Renouveau`, `RDO`), French Polynesia (`Heiura – Les Verts`, `Here Ai'a`, `Ai'a Api`, `A Fano Ti'a`, `Tuhaa Pae`, `UPLD`), and Wallis and Futuna (`Éveil océanien`, `RDO`) — **65** total parties across the 12 overseas territories.
  - Upgraded **20** fallback logos to real official Wikimedia Commons / English & French Wikipedia infobox logos (`41 / 65` official logos + `24` sanitized `CC0-1.0` fallback emblems = **100%** local logo coverage).
  - Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Australia (`AU`) with 8 ISO 3166-2 states & territories, flag, and 45 political parties** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `web/app.js`, `scripts/build-pages.mjs`, `scripts/normalize-ideologies.mjs`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Created `data/world-parties.json` (wired into `web/app.js`, `scripts/build-pages.mjs`, and `scripts/normalize-ideologies.mjs`) for worldwide country-by-country expansion.
  - Added selectable **Australia (`AU`)** (`108` total territories) with all **8** ISO 3166-2 states & territories (`AU-NSW`, `AU-VIC`, `AU-QLD`, `AU-WA`, `AU-SA`, `AU-TAS`, `AU-ACT`, `AU-NT`) and offline SVG mini-flag.
  - Added **45** active Australian parties with full metadata (**37** Wikidata QIDs, **37** Wikipedia links, **45/45** official websites, normalized ideology tags, international affiliations `PA`, `IDU`, `GG`, `IMCWP`, `ICOR`, `ICFI`, `IST`, `ISA`, `RCI`, `ICT`, `WSM`, `PPI`), **May 3, 2025** (48th Parliament) & **May 21, 2022** federal election results, and **45/45** local logos (**25** official Wikimedia/Wikipedia logos + **20** sanitized `CC0-1.0` fallback emblems):
    - **Current (48th) & previous (47th) Parliament (12)**: **Australian Labor Party (`au-alp`, `main-government`, 94 House / 28 Senate, 34.56%, `PA`)**, **Liberal Party of Australia (`au-lp`, `main-opposition`, Coalition 43 House / 27 Senate, 31.82%, `IDU`)**, **National Party (`au-np`)**, **LNP (`au-lnp`, `AU-QLD`)**, **CLP (`au-clp`, `AU-NT`)**, **Australian Greens (`au-greens`, 1 House / 11 Senate, 12.20%, `GG`)**, **One Nation (`au-phn`, 4 Senate, 5.67%)**, **Katter's Australian Party (`au-kap`, 1 House)**, **Centre Alliance (`au-ca`, 1 House)**, **Jacqui Lambie Network (`au-jln`, 1 Senate)**, **Trumpet of Patriots (`au-top`, formerly UAP)**, and **Australia's Voice (`au-voice`, 1 Senate)**.
    - **Extraparliamentary (14)**: **Legalise Cannabis Australia**, **Animal Justice Party**, **Libertarian Party**, **Family First Party**, **Shooters, Fishers and Farmers Party**, **Sustainable Australia Party**, **Australian Christians**, **Fusion Party (`PPI`)**, **People First Party**, **HEART Party**, **Australian Democrats**, **Australian Citizens Party**, **Indigenous-Aboriginal Party of Australia**, and **Great Australian Party**.
    - **Socialist & Communist (19)**: **Victorian Socialists**, **Socialist Alliance**, **Socialist Alternative (`IST`)**, **Socialist Equality Party (`ICFI`)**, **Solidarity (`IST`)**, **ISA Australia (`ISA`)**, **Revolution Australia (`RCI`)**, **Freedom Socialist Party**, **World Socialist Party of Australia (`WSM`)**, **Workers' Liberty Australia**, **Communist Party of Australia (`au-cpa`, `IMCWP`)**, **Australian Communist Party (`au-acp`)**, **CPA (M-L) (`ICOR`)**, **Communist League**, **Spartacist League of Australia**, **Revolutionary Communist Organization**, **Internationalist Communists Oceania (`ICT`)**, **Red Ant**, and **Trotskyist Platform**.
  - Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added New Zealand (`NZ`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **New Zealand (`NZ`)** (`109` total territories) and offline SVG mini-flag.
  - Added **34** active New Zealand parties with full metadata (**23** Wikidata QIDs, **23** Wikipedia links, **34/34** official websites, normalized ideology tags, international affiliations `IDU`, `PA`, `GG`, `PPI`, `IST`, `ICFI`, `CRFI`, `WSM`, `RCI`, `ISA`), **October 14, 2023** (54th Parliament) & **October 17, 2020** general election results, and **34/34** local logos (**14** official Wikimedia/Wikipedia logos + **20** sanitized `CC0-1.0` fallback emblems):
    - **Current (54th) & previous (53rd) Parliament (6)**: **New Zealand National Party (`nz-nat`, `main-government`, 49 seats / 38.08%, `IDU`)**, **New Zealand Labour Party (`nz-lab`, `main-opposition`, 34 seats / 26.91%, `PA`)**, **Green Party (`nz-green`, 15 seats / 11.60%, `GG`)**, **ACT New Zealand (`nz-act`, `government`, 11 seats / 8.64%)**, **New Zealand First (`nz-nzf`, `government`, 8 seats / 6.08%)**, and **Te Pāti Māori (`nz-tpm`, 6 seats / 3.08%)**.
    - **Extraparliamentary (14)**: **The Opportunities Party (`TOP`, 2.22%)**, **New Zealand Loyal (`1.20%`)**, **NewZeal (`0.56%`)**, **Aotearoa Legalise Cannabis Party**, **Freedoms New Zealand**, **DemocracyNZ**, **Animal Justice Party**, **New Conservatives**, **Women's Rights Party**, **Vision New Zealand**, **NZ Outdoors & Freedom Party**, **Social Credit Party**, **Heartland New Zealand**, and **Pirate Party of New Zealand (`PPI`)**.
    - **Socialist & Communist (14)**: **Socialist Aotearoa**, **International Socialist Organisation (`IST`)**, **Socialist Equality Group (`ICFI`)**, **Communist League**, **Communist Workers Group (`CRFI`)**, **Fightback**, **World Socialist Party (NZ) (`WSM`)**, **RCI New Zealand (`RCI`)**, **Socialist Voice (`ISA`)**, **Aotearoa Workers Solidarity Movement**, **Organise Aotearoa**, **Communist Party of Aotearoa**, **Alliance**, and **Mana Movement**.
  - Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Japan (`JP`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Japan (`JP`)** (`110` total territories) and offline SVG mini-flag.
  - Added **35** active Japanese parties with full metadata (**24** Wikidata QIDs, **24** Wikipedia links, **35/35** official websites, normalized ideology tags, international affiliations `SI`, `PA`, `GG`, `PPI`, `FI`), **October 27, 2024** House of Representatives & **July 20, 2025** House of Councillors results, and **35/35** local logos (**12** official Wikimedia/Wikipedia logos + **23** sanitized `CC0-1.0` fallback emblems):
    - **Current & previous National Diet (13)**: **LDP (`jp-ldp`, `main-government`, 191 House / 101 Councillors)**, **CDP (`jp-cdp`, `main-opposition`, 148 House / 38 Councillors)**, **Japan Innovation Party (`jp-ishin`, 38 / 19)**, **DPFP (`jp-dpfp`, 28 / 22)**, **Komeito (`jp-komeito`, `government`, 24 / 21)**, **Reiwa Shinsengumi (`jp-reiwa`, 9 / 5)**, **Japanese Communist Party (`jp-jcp`, 8 / 7)**, **Sanseitō (`jp-sanseito`, 3 / 15)**, **Conservative Party of Japan (`jp-cpj`, 3 / 2)**, **SDP (`jp-sdp`, 1 / 2, `SI`, `PA`)**, **NHK Party (`jp-nhk`, 2 Councillors)**, **Okinawa Social Mass Party (`jp-osmp`, 1 Councillor)**, and **Team Mirai (`jp-mirai`, 1 Councillor)**.
    - **Extraparliamentary (9)**: **Greens Japan (`GG`)**, **Happiness Realization Party**, **Tomin First no Kai**, **Japan First Party**, **New Party Daichi**, **Tax Cuts Japan**, **Seikatsusha Network**, **Pirate Party Japan (`PPI`)**, and **Path to Rebirth**.
    - **Socialist & Communist (13)**: **New Socialist Party of Japan**, **JRCL (`FI`)**, **Chūkaku-ha**, **Kakumaru-ha**, **JCP (Action Faction)**, **JCP (Left Faction)**, **Workers' Communist Party**, **Communist Workers' Party**, **Workers' Socialist League**, **Kakurōkyō**, **Communist League (Bund)**, **Spartacist Group Japan**, and **Socialist Association**.
  - Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added South Korea (`KR`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **South Korea (`KR`)** (`111` total territories) and offline SVG mini-flag.
  - Added **27** active South Korean parties with full metadata (**20** Wikidata QIDs, **20** Wikipedia links, **27/27** official websites, normalized ideology tags, international affiliations `IDU`, `PA`, `GG`, `IST`, `CRFI`, `FI`, `RCI`), **June 3, 2025** presidential & **April 10, 2024** National Assembly results, and **27/27** local logos (**11** official Wikimedia/Wikipedia logos + **16** sanitized `CC0-1.0` fallback emblems):
    - **Current (22nd) & previous (21st) National Assembly (9)**: **Democratic Party of Korea (`kr-dpk`, `main-government`, 170 seats / 49.42% pres.)**, **People Power Party (`kr-ppp`, `main-opposition`, 108 seats / 41.15% pres., `IDU`)**, **Rebuilding Korea Party (`kr-rkp`, 12 seats / 24.25% PR)**, **Reform Party (`kr-rp`, 3 seats / 8.34% pres.)**, **Progressive Party (`kr-pp`, 3 seats)**, **Basic Income Party (`kr-bip`, 1 seat)**, **Social Democratic Party (`kr-sdp`, 1 seat)**, **New Future Democratic Party (`kr-nfdp`)**, and **Justice Party (`kr-jp`, `PA`, 6 seats in 2020)**.
    - **Extraparliamentary (10)**: **Liberty Unification Party (2.26%)**, **Green Party Korea (`GG`)**, **Minsaeng Party**, **Our Republican Party**, **National Revolutionary Party**, **Pine Tree Party**, **Women's Party**, **Dawn of Liberty Party**, **Our Future Party**, and **Saenuri Party (2017)**.
    - **Socialist & Marxist Organizations (8)**: **Labor Party (`kr-lp`)**, **People's Democracy Party (`kr-pdp`)**, **Workers' Solidarity (`IST`)**, **Bolshevik Group (`CRFI`)**, **Platform C (`FI`)**, **RCI South Korea (`RCI`)**, **Socialist Revolutionary Workers' Party**, and **March to Socialism**.
  - Verified `npm test` (58/58), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Fixed automatic logo contrast against party/territory backgrounds** (`web/logo-style.js`, `tests/logo-style.test.mjs`, `tests/browser.mjs`):
  - Fixed `mapSvgArtwork`, `mapRasterArtwork`, and `logoPixelTone` so logos combining a background-matching brand color with anti-ink neutral text (such as the Japanese Communist Party `jp-jcp` logo's `#e6232a` kanji + implicit `#000000` subtitle over `#DB001C`, or `dk-a`/`dk-jf`/`de-odp`) are recolored to high-contrast ink (`#ffffff` on dark/saturated backgrounds, `#000000` on light backgrounds) across both the map canvas and party list marks.
  - Fixed an ordering bug in `mapSvgArtwork` where setting `root` default `fill` before scanning `distinctColors` could falsely trigger `hasInkForeground` and skip recoloring background-matching paths, and skipped disconnected removed background `<rect>` nodes during palette inspection.
  - Preserved multicolor badge logos with genuine `ink`-colored foregrounds (e.g. red badge + white emblem) or chromatic contrasting accents (e.g. red + yellow, blue + yellow).
  - Added regression unit and browser tests in `tests/logo-style.test.mjs` and `tests/browser.mjs`; verified `npm test` (59/59), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Taiwan (`TW`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Taiwan (`TW`)** (`112` total territories) and offline SVG mini-flag.
  - Added **28** active Taiwanese parties with full metadata (**22** Wikidata QIDs, **28/28** Wikipedia links, **28/28** websites, normalized ideology tags, international affiliations `LI`, `IDU`, `GG`, `RCI`, `ISA`, `PPI`), **January 13, 2024** presidential & 11th Legislative Yuan and **January 11, 2020** 10th Legislative Yuan results, and **28/28** local logos (**21** official Wikimedia Commons/Wikipedia logos + **7** sanitized `CC0-1.0` fallback emblems):
    - **Current (11th) & previous (10th) Legislative Yuan (5)**: **Democratic Progressive Party (`tw-dpp`, `main-government`, 51 seats / 36.16% party-list / 40.05% pres., `LI`)**, **Kuomintang (`tw-kmt`, `main-opposition`, 52 seats / 34.58% party-list / 33.49% pres., `IDU`)**, **Taiwan People's Party (`tw-tpp`, `opposition`, 8 seats / 22.07% party-list / 26.46% pres.)**, **New Power Party (`tw-npp`, 2.57% in 2024 / 3 seats in 2020)**, and **Taiwan Statebuilding Party (`tw-tsp`, 0.67% in 2024 / 1 seat in 2020)**.
    - **Extraparliamentary (12)**: **Taiwan Obasang Political Equality Party (`TOPEP`, 0.90%)**, **Green Party Taiwan (`GPT`, 0.83%, `GG`)**, **People First Party (`PFP`, 0.49%)**, **Taiwan Solidarity Union (`TSU`, 0.31%)**, **New Party (`NP`, 0.29%)**, **Judicial Reform Party (`JRP`, 0.27%)**, **Chinese Unification Promotion Party (`CUPP`, 0.13%)**, **Taiwan Renewal Party (`TRP`, 0.07%)**, **Non-Partisan Solidarity Union (`NPSU`)**, **Faith and Hope League (`FHL`)**, **Chinese Youth Party (`CYP`)**, and **Trees Party (`TP`)**.
    - **Socialist, Communist & International-Affiliated (11)**: **Social Democratic Party (`tw-sdp`)**, **Labor Party (`tw-lp`)**, **People's Democratic Party (`tw-pdp`)**, **Left Wing Alliance (`tw-lwa`)**, **Taiwan Workers' Party (`tw-wp`)**, **Workers' Party (`tw-wp1987`)**, **Taiwan People's Communist Party (`tw-tpcp`)**, **The Spark – Revolutionary Communist Party of Taiwan (`tw-spark`, `RCI`)**, **Resistance United / International Socialist Forward (`tw-ru`, `ISA`)**, **Socialist Action Taiwan (`tw-sat`)**, and **Pirate Party of Taiwan (`tw-pirate`, `PPI`)**.
  - Verified `npm test` (59/59), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Colombia (`CO`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Colombia (`CO`)** (`113` total territories) and offline SVG mini-flag.
  - Added **36** active Colombian parties with full metadata (**26** Wikidata QIDs, **36/36** Wikipedia links, **36/36** websites, normalized ideology tags, international affiliations `SI`, `PA`, `CDI`, `IDU`, `GG`, `São Paulo Forum`, `COPPPAL`, `IMCWP`, `ICMLPO`, `IWL-FI`, `FT-CI`, `RCI`), **June 21, 2026** presidential runoff, **March 8, 2026** (2026–2030) and **March 13, 2022** (2022–2026) Congress results, and **36/36** local logos (**25** official Wikimedia Commons/Wikipedia logos + **11** sanitized `CC0-1.0` fallback emblems):
    - **Current (2026–2030) & previous (2022–2026) Congress (20)**: **Historic Pact (`co-ph`, `main-opposition`, 25 Senate / 36 Chamber in 2026 / 48.70% pres., `São Paulo Forum`, `PA`)**, **Democratic Centre (`co-cd`, `government`, 17 Senate, `IDU`)**, **Colombian Liberal Party (`co-plc`, 13 Senate, `SI`, `COPPPAL`)**, **Green Alliance (`co-av`, 11 Senate, `GG`, `São Paulo Forum`)**, **Colombian Conservative Party (`co-pcc-con`, `government`, 10 Senate, `CDI`, `IDU`)**, **Union Party for the People (`co-pu`, 8 Senate)**, **Radical Change (`co-cr`, 11 Senate in 2022)**, **National Salvation Movement (`co-msn`, `main-government`, 49.66% 2026 pres. winner)**, **MIRA (`co-mira`)**, **Colombia Justa Libres (`co-cjl`)**, **Comunes (`co-comunes`, `São Paulo Forum`)**, **New Liberalism (`co-nl`)**, **Dignity and Commitment (`co-dyc`)**, **MAIS (`co-mais`, `São Paulo Forum`)**, **AICO (`co-aico`)**, **ASI (`co-asi`)**, **LIGA (`co-liga`)**, **En Marcha (`co-em`)**, **Colombia Renaciente (`co-cren`)**, and **Gente en Movimiento (`co-gem`)**.
    - **Extraparliamentary (6)**: **Oxygen Green Party (`co-pvo`)**, **Creemos (`co-creemos`)**, **La Fuerza de la Paz (`co-lfp`)**, **Citizen Force (`co-fc`)**, **Broad Democratic Alliance (`co-ada`)**, and **Colombian Ecologist Party (`co-pec`)**.
    - **Socialist, Communist & International-Affiliated (10)**: **Humane Colombia (`co-ch`, `São Paulo Forum`, `PA`)**, **Alternative Democratic Pole (`co-pda`, `São Paulo Forum`, `COPPPAL`)**, **Patriotic Union (`co-up`, `São Paulo Forum`)**, **Colombian Communist Party (`co-pcc`, `IMCWP`, `São Paulo Forum`)**, **Communist Party of Colombia (Marxist–Leninist) (`co-pcc-ml`, `ICMLPO`)**, **Socialist Workers' Party (`co-pst`, `IWL-FI`)**, **MOIR (`co-moir`)**, **Socialist Workers' Movement (`co-mts`, `FT-CI`)**, **Marxist Colombia (`co-cm`, `RCI`)**, and **Communist Workers' Union (MLM) (`co-uoc`)**.
  - Verified `npm test` (59/59), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Chile (`CL`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Chile (`CL`)** (`114` total territories) and offline SVG mini-flag.
  - Added **34** active Chilean parties with full metadata (**27** Wikidata QIDs, **34/34** Wikipedia links, **34/34** websites, normalized ideology tags, international affiliations `SI`, `PA`, `LI`, `IDU`, `CDI`, `GG`, `São Paulo Forum`, `COPPPAL`, `IMCWP`, `FT-CI`, `IWL-FI`, `CWI`, `RCI`, `ISL`, `PPI`), **November 16 / December 14, 2025** general & presidential election results, and **34/34** local logos (**25** official Wikimedia Commons/Wikipedia logos + **9** sanitized `CC0-1.0` fallback emblems):
    - **Current (2026–2030) & previous (2022–2026) National Congress (18)**: **Republican Party (`cl-plrep`, `main-government`, 58.17% pres. winner, leads *Cambio por Chile* 42 Deputies / 8 Senate)**, **National Libertarian Party (`cl-pnl`, `government`)**, **Social Christian Party (`cl-psc`, `government`)**, **UDI (`cl-udi`, `IDU`)**, **National Renewal (`cl-rn`, `IDU`, `CDI`)**, **Evópoli (`cl-evopoli`)**, **Democrats (`cl-dem`)**, **Yellows for Chile (`cl-amarillos`)**, **Party of the People (`cl-pdg`, 14 Deputies / 11.99%)**, **Broad Front (`cl-fa`, `main-opposition`, `São Paulo Forum`)**, **Socialist Party of Chile (`cl-ps`, `SI`, `PA`, `São Paulo Forum`, `COPPPAL`)**, **Communist Party of Chile (`cl-pcch`, 41.83% pres. runoff, `IMCWP`, `São Paulo Forum`)**, **PPD (`cl-ppd`, `SI`, `PA`, `COPPPAL`)**, **Christian Democratic Party (`cl-pdc`, `CDI`)**, **Liberal Party of Chile (`cl-pl`, `LI`)**, **Radical Party of Chile (`cl-pr`, `SI`, `COPPPAL`)**, **FREVS (`cl-frevs`)**, and **Humanist Action (`cl-ah`)**.
    - **Extraparliamentary (6)**: **Green Ecologist Party (`cl-pev`, `GG`)**, **Humanist Party (`cl-ph`)**, **Equality Party (`cl-pi`)**, **Popular Green Alliance Party (`cl-avp`)**, **Popular Party (`cl-pp`)**, and **Pirate Party of Chile (`cl-pirata`, `PPI`)**.
    - **Socialist, Communist & International-Affiliated (10)**: **Chilean Communist Party (Proletarian Action) (`cl-pcap`)**, **Patriotic Union (`cl-upa`)**, **Revolutionary Workers Party (`cl-ptr`, `FT-CI`)**, **International Workers' Movement (`cl-mit`, `IWL-FI`)**, **Revolutionary Left Movement (`cl-mir`)**, **Revolutionary Communist Party (`cl-pcr`)**, **Revolutionary Socialism (`cl-sr`, `CWI`)**, **Revolutionary Communist Organization (`cl-ocr`, `RCI`)**, **Libertarian Left (`cl-il`)**, and **Socialist Workers' Movement (`cl-mst`, `ISL`)**.
  - Verified `npm test` (59/59), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Argentina (`AR`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Argentina (`AR`)** (`115` total territories) and offline SVG mini-flag.
  - Added **38** active Argentine parties with full metadata (**30** Wikidata QIDs, **38/38** Wikipedia links, **38/38** websites, normalized ideology tags, international affiliations `SI`, `PA`, `IDU`, `CDI`, `GG`, `São Paulo Forum`, `COPPPAL`, `IMCWP`, `FT-CI`, `CRFI`, `UIT-CI`, `ISL`, `IWL-FI`, `RCI`, `PPI`), **October 26, 2025** midterm legislative & **November 19, 2023** presidential results, and **38/38** local logos (**29** official Wikimedia Commons/Wikipedia logos + **9** sanitized `CC0-1.0` fallback emblems):
    - **Current (2025–2027) & previous (2023–2025) National Congress (20)**: **La Libertad Avanza (`ar-lla`, `main-government`, 64 Deputies / 13 Senate won in 2025, ~95 Deputies total, 55.65% 2023 pres.)**, **Justicialist Party (`ar-pj`, `main-opposition`, 47 Deputies / 9 Senate won in 2025, ~93 Deputies total, `CDI`, `São Paulo Forum`, `COPPPAL`)**, **Republican Proposal (`ar-pro`, `IDU`)**, **Radical Civic Union (`ar-ucr`, `SI`)**, **Renewal Front (`ar-fr`)**, **Civic Coalition ARI (`ar-cc`)**, **Socialist Party (`ar-ps`, `SI`, `PA`)**, **GEN Party (`ar-gen`, `PA`)**, **Patria Grande Front (`ar-fpg`, `São Paulo Forum`)**, **Kolina (`ar-kolina`)**, **New Encounter (`ar-ne`)**, **Neuquén People's Movement (`ar-mpn`)**, **Together We Are Río Negro (`ar-jsrn`)**, **Front for the Renewal of Concord (`ar-frc`)**, **Integration and Development Movement (`ar-mid`)**, **Libertarian Party (`ar-pl`, `government`)**, and the FIT-U bloc (**PTS `ar-pts` `FT-CI`**, **PO `ar-po` `CRFI`**, **IS `ar-is` `UIT-CI`**, **MST `ar-mst` `ISL`**).
    - **Extraparliamentary (8)**: **Green Party (`ar-pv`, `GG`)**, **Union of the Democratic Centre (`ar-ucede`)**, **Christian Democratic Party (`ar-pdc`, `CDI`)**, **Democratic Party (`ar-pd`)**, **United Republicans (`ar-ru`)**, **Freemen of the South Movement (`ar-lds`, `São Paulo Forum`)**, **Humanist Party (`ar-ph`, `São Paulo Forum`)**, and **Pirate Party of Argentina (`ar-pirata`, `PPI`)**.
    - **Additional Socialist & Communist Parties (10)**: **New Movement for Socialism (`ar-nmas`)**, **Workers' Politics (`ar-polob`)**, **Communist Party of Argentina (`ar-pca`, `IMCWP`, `São Paulo Forum`)**, **Revolutionary Communist Party (`ar-pcr`)**, **Communist Party (Extraordinary Congress) (`ar-pcce`, `São Paulo Forum`)**, **Unified Socialist Workers' Party (`ar-pstu`, `IWL-FI`)**, **Self-Determination and Freedom (`ar-ayl`)**, **Workers' Revolutionary Party (`ar-prt`)**, **Somos Barrios de Pie (`ar-somos`, `São Paulo Forum`)**, and **Revolution – RCI Argentina (`ar-rcia`, `RCI`)**.
  - Verified `npm test` (59/59), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Fixed Pacific / Bering Strait seam in horizontally wrapping World view** (`web/map.js`):
  - Replaced the pseudocylindrical `kavrayskiyAll` projection in World view with cylindrical **Miller Cylindrical** (`millerAll`) over `[-180, -56, 180, 80]` so `+180°` and `-180°` have identical horizontal period at every latitude and stitch pixel-for-pixel across the antimeridian (eliminating the high-latitude wedge gap that split Chukotka and made the Bering Strait appear doubled when centered on the Pacific).
  - Verified `npm test` (59/59), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Removed blank side margins on the map canvas and made the legend off by default** (`web/map.js`, `web/state.js`, `tests/browser.mjs`):
  - Matched the SVG `viewBox` aspect ratio dynamically to the live `.map-stage` container (with a `ResizeObserver` re-render on aspect changes) and removed inner frame padding in World view so the map fills the stage edge-to-edge without white pillarbox/letterbox bars.
  - Set `defaults.legend` to `false` in `web/state.js` so the map legend is optional and off by default (still toggleable via the Legend checkbox in Map Style); updated `tests/browser.mjs` to assert legend is off by default and verify Belize flag export when toggled on.
  - Verified `npm test` (59/59), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Stitched antimeridian-crossing polygons (Russia Chukotka & Wrangel Island)** (`scripts/build-geography.mjs`, `data/geography.json`):
  - Added `stitchAntimeridianRings` in `scripts/build-geography.mjs` and widened `worldWindow` to `[-180, -58, 200, 84]` so Natural Earth's `±180°`-split polygons for Russia (Chukotka peninsula `27.35°E..190.27°E` and Wrangel Island `178.63°E..182.50°E`) merge into single unbroken polygons with no vertical seam near the Bering Strait.
  - Verified `npm test` (59/59), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Extended northern latitude framing to 84°N for Greenland and northern Canada** (`web/map.js`):
  - Raised `millerAll` latitude clamp to `±85°` and extended World and North America framing windows to `84°N` so the northernmost tips of Greenland (~83.6°N) and Ellesmere Island, Canada (~83.1°N) are no longer clipped at the top edge.
  - Verified `npm test` (59/59), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Peru (`PE`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Peru (`PE`)** (`116` total territories) and offline SVG mini-flag.
  - Added **34** active Peruvian parties with full metadata (**29** Wikidata QIDs, **34/34** Wikipedia links, **34/34** websites, normalized ideology tags, international affiliations `SI`, `CDI`, `IDU`, `São Paulo Forum`, `COPPPAL`, `IMCWP`, `IWL-FI`, `UIT-CI`, `FT-CI`, `ICMLPO`, `ICOR`, `PPI`), **April 12 / June 7, 2026** bicameral general & presidential runoff and **April 11, 2021** general election results, and **34/34** local logos (**26** official Wikimedia Commons/Wikipedia logos + **8** sanitized `CC0-1.0` fallback emblems):
    - **Current (2026–2031 bicameral) & previous (2021–2026) Congress (13)**: **Popular Force (`pe-fp`, `main-government`, 50.13% 2026 pres. winner, 22 Senate / 41 Deputies)**, **Together for Peru (`pe-jp`, `main-opposition`, 49.87% 2026 pres. runoff, 14 Senate / 32 Deputies, `São Paulo Forum`, `COPPPAL`)**, **Popular Renewal (`pe-rp`, 8 Senate)**, **Party of Good Government (`pe-pbg`, 7 Senate)**, **OBRAS Civic Party (`pe-obras`, 5 Senate)**, **Ahora Nación (`pe-an`, 4 Senate)**, **Free Peru (`pe-pl`, 37 seats in 2021, `São Paulo Forum`)**, **Popular Action (`pe-ap`)**, **Alliance for Progress (`pe-app`)**, **Go on Country (`pe-avp`)**, **We Are Peru (`pe-sp`)**, **Podemos Perú (`pe-pp`)**, and **Purple Party (`pe-pm`)**.
    - **Extraparliamentary (10)**: **APRA (`pe-apra`, `SI`, `COPPPAL`)**, **Christian People's Party (`pe-ppc`, `CDI`, `IDU`)**, **Peruvian Nationalist Party (`pe-pnp`, `São Paulo Forum`, `COPPPAL`)**, **FREPAP (`pe-frepap`)**, **National Victory (`pe-vn`)**, **Broad Front (`pe-fa`)**, **Popular Freedom (`pe-lp`)**, **Faith in Peru (`pe-fe`)**, **Green Democratic Party (`pe-demver`)**, and **Hope Front (`pe-fep`)**.
    - **Socialist, Communist & International-Affiliated (11)**: **New Peru (`pe-np`, `São Paulo Forum`)**, **Socialist Party (`pe-ps`, `São Paulo Forum`)**, **Peruvian Humanist Party (`pe-php`, `São Paulo Forum`, `COPPPAL`)**, **Peruvian Communist Party (`pe-pcp`, `IMCWP`, `São Paulo Forum`)**, **Patria Roja (`pe-pr`, `São Paulo Forum`)**, **Socialist Workers' Party (`pe-pst`, `IWL-FI`)**, **Unite in the Struggle (`pe-us`, `UIT-CI`)**, **Socialist Workers' Current (`pe-cst`, `FT-CI`)**, **Peruvian Communist Party (Marxist–Leninist) (`pe-pcml`, `ICMLPO`)**, **Marxist–Leninist Communist Party of Peru (`pe-pcml-icor`, `ICOR`)**, and **Pirate Party of Peru (`pe-pirata`, `PPI`)**.
  - Verified `npm test` (59/59), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Uruguay (`UY`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Uruguay (`UY`)** (`117` total territories) and offline SVG mini-flag.
  - Added **26** active Uruguayan parties with full metadata (**19** Wikidata QIDs, **26/26** Wikipedia links, **26/26** websites, normalized ideology tags, international affiliations `SI`, `PA`, `IDU`, `CDI`, `São Paulo Forum`, `COPPPAL`, `IMCWP`, `ICOR`, `CRFI`, `IWL-FI`, `FT-CI`), **October 27 / November 24, 2024** general & presidential runoff results, and **26/26** local logos (**18** official Wikimedia Commons/Wikipedia logos + **8** sanitized `CC0-1.0` fallback emblems):
    - **Current (50th, 2025–2030) & previous (49th, 2020–2025) General Assembly (7)**: **Broad Front (`uy-fa`, `main-government`, 52.08% pres. runoff, 48 Representatives / 16 Senate / 43.94%, `São Paulo Forum`, `COPPPAL`)**, **National Party (`uy-pn`, `main-opposition`, 29 Rep. / 9 Sen. / 26.77%, `IDU`, `CDI`)**, **Colorado Party (`uy-pc`, 17 Rep. / 5 Sen. / 16.85%)**, **Sovereign Identity (`uy-is`, 2 Rep. / 2.83%)**, **Cabildo Abierto (`uy-ca`, 2 Rep. / 2.58%)**, **Independent Party (`uy-pi`, 1 Rep. / 1.80%, `CDI`)**, and **PERI (`uy-peri`, 1 Rep. in 2019–2025)**.
    - **Extraparliamentary (6)**: **Constitutional Environmentalist Party (`uy-pca`)**, **Popular Unity – Workers' Front (`uy-up`)**, **Green Animalist Party (`uy-pva`)**, **Digital Party (`uy-pd`)**, **Party for Necessary Changes (`uy-pcn`)**, and **Republican Advance Party (`uy-par`)**.
    - **Socialist, Communist & Broad Front Constituent Parties (13)**: **Socialist Party of Uruguay (`uy-ps`, `PA`, `São Paulo Forum`)**, **Communist Party of Uruguay (`uy-pcu`, `IMCWP`, `São Paulo Forum`)**, **MPP (`uy-mpp`, `São Paulo Forum`)**, **People's Victory Party (`uy-pvp`, `São Paulo Forum`)**, **Vertiente Artiguista (`uy-va`)**, **Asamblea Uruguay (`uy-au`)**, **Nuevo Espacio (`uy-ne`, `SI`)**, **Christian Democratic Party (`uy-pdc`, `CDI`)**, **March 26 Movement (`uy-m26`, `São Paulo Forum`)**, **Revolutionary Communist Party (`uy-pcr`, `ICOR`)**, **Workers' Party (`uy-pt`, `CRFI`)**, **Socialist Workers' Left (`uy-ist`, `IWL-FI`)**, and **Workers' Current for Socialism (`uy-cts`, `FT-CI`)**.
  - Verified `npm test` (59/59), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Brazil (`BR`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Brazil (`BR`)** (`118` total territories) and offline SVG mini-flag.
  - Added **36** active Brazilian parties with full metadata (**33** Wikidata QIDs, **36/36** Wikipedia links, **36/36** websites, normalized ideology tags, international affiliations `SI`, `PA`, `IDU`, `CDI`, `GG`, `São Paulo Forum`, `COPPPAL`, `IMCWP`, `ICMLPO`, `IWL-FI`, `FT-CI`, `RCI`, `ISA`, `UIT-CI`, `PPI`), **October 4 / October 25, 2026** general & presidential runoff results, and **36/36** local logos (**16** official Wikimedia Commons/Wikipedia logos + **20** sanitized `CC0-1.0` fallback emblems):
    - **Current (58th, 2027–2031) & previous (57th, 2023–2027) National Congress (21)**: **Workers' Party (`br-pt`, `main-government`, Lula re-elected 51.79%, FE Brasil 88 Deputies, `PA`, `São Paulo Forum`, `COPPPAL`)**, **Liberal Party (`br-pl`, `main-opposition`, 48.21% pres. runoff, 121 Deputies / 29 Senate)**, **Brazil Union (`br-uniao`, 87 Deputies, `IDU`, `CDI`)**, **Progressistas (`br-pp`)**, **PSD (`br-psd`, 43 Deputies, `CDI`)**, **Republicanos (`br-rep`, 41 Deputies)**, **MDB (`br-mdb`, 36 Deputies)**, **Podemos (`br-pode`, 27 Deputies)**, **PSOL (`br-psol`, PSOL-REDE 15 Deputies, `São Paulo Forum`)**, **REDE (`br-rede`)**, **PSB (`br-psb`, `government`, 15 Deputies, `São Paulo Forum`)**, **PSDB (`br-psdb`, 11 Deputies, `CDI`)**, **Cidadania (`br-cid`)**, **NOVO (`br-novo`, 10 Deputies)**, **Solidariedade (`br-sd`, 7 Deputies)**, **PRD (`br-prd`)**, **PDT (`br-pdt`, 6 Deputies, `SI`, `São Paulo Forum`, `COPPPAL`)**, **Avante (`br-avante`, 5 Deputies)**, **PCdoB (`br-pcdob`, `government`, `IMCWP`, `São Paulo Forum`)**, **Green Party (`br-pv`, `government`, `GG`)**, and **Missão (`br-missao`, 1 Deputy)**.
    - **Extraparliamentary TSE-Registered (5)**: **PRTB (`br-prtb`)**, **Christian Democracy (`br-dc`)**, **Mobiliza (`br-mobiliza`)**, **Agir (`br-agir`)**, and **PMB (`br-pmb`)**.
    - **Additional Socialist, Communist & International-Affiliated (10)**: **Popular Unity (`br-up`)**, **Brazilian Communist Party (`br-pcb`, `IMCWP`, `São Paulo Forum`)**, **PSTU (`br-pstu`, `IWL-FI`)**, **PCO (`br-pco`)**, **Revolutionary Communist Party (`br-pcr`, `ICMLPO`)**, **MRT (`br-mrt`, `FT-CI`)**, **OCI (`br-oci`, `RCI`)**, **LSR (`br-lsr`, `ISA`)**, **CST (`br-cst`, `UIT-CI`)**, and **Pirate Party of Brazil (`br-pirata`, `PPI`)**.
  - Verified `npm test` (59/59), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Ecuador (`EC`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Ecuador (`EC`)** (`119` total territories) and offline SVG mini-flag.
  - Added **24** active Ecuadorian parties with full metadata (**21** Wikidata QIDs, **24/24** Wikipedia links, **24/24** websites, normalized ideology tags, international affiliations `IDU`, `São Paulo Forum`, `COPPPAL`, `IMCWP`, `ICMLPO`, `IWL-FI`, `RCI`), **February 9 / April 13, 2025** general & presidential runoff results, and **24/24** local logos (**20** official Wikimedia Commons/Wikipedia logos + **4** sanitized `CC0-1.0` fallback emblems):
    - **Current (2025–2029) & previous (2023–2025) National Assembly (11)**: **National Democratic Action (`ec-adn`, `main-government`, Daniel Noboa 55.63% runoff, 66 seats / 43.34%)**, **Citizen Revolution Movement (`ec-rc`, `main-opposition`, 44.37% runoff, RC-RETO 67 seats / 41.32%, `São Paulo Forum`, `COPPPAL`)**, **RETO Movement (`ec-reto`)**, **Pachakutik (`ec-mupp`, 9 seats, `São Paulo Forum`)**, **Social Christian Party (`ec-psc`, 4 seats, `IDU`)**, **Patriotic Society Party (`ec-psp`, 1 seat)**, **Popular Unity (`ec-up`, 1 seat)**, **Build Movement (`ec-mc25`, 1 seat)**, **SUMA (`ec-suma`)**, **Avanza (`ec-avanza`)**, and **Democratic Left (`ec-id`, `COPPPAL`)**.
    - **Extraparliamentary CNE-Registered (7)**: **CREO (`ec-creo`, `IDU`)**, **Democratic Center (`ec-cd`)**, **Democracy Yes (`ec-ds`)**, **AMIGO (`ec-amigo`)**, **MOVER (`ec-mover`)**, **PID (`ec-pid`)**, and **Ecuadorian Socialist Party (`ec-pse`, `São Paulo Forum`, `COPPPAL`)**.
    - **Additional Socialist & Communist Parties (6)**: **Communist Party of Ecuador (`ec-pce`, `IMCWP`, `São Paulo Forum`)**, **Marxist–Leninist Communist Party of Ecuador (`ec-pcmle`, `ICMLPO`)**, **Communist Party of Ecuador – Red Sun (`ec-pcesr`)**, **Workers' Party of Ecuador (`ec-pte`)**, **Movement for Socialism (`ec-mas`, `IWL-FI`)**, and **RCI Ecuador (`ec-rci`, `RCI`)**.
  - Verified `npm test` (59/59), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Fixed solid black box regression on light/orange/yellow badge logos (e.g. Solidariedade `br-sd`)** (`web/logo-style.js`, `tests/logo-style.test.mjs`, `tests/browser.mjs`):
  - Restricted `isAntiInkNeutral` to dark neutrals on dark/saturated (`ink === '#ffffff'`) backgrounds so white foreground artwork on medium/bright backgrounds (where `contrastingInk` is `#000000`, such as Solidariedade `#EA580C`) is never flattened into solid black in either `mapSvgArtwork`, `mapRasterArtwork`, or `logoPixelTone`.
  - Updated `mapSvgArtwork` so badge `<rect>` frames covering ≥75% of the viewBox whose fill matches the territory background become `fill="none"` instead of being recolored into a solid black box over the emblem text.
  - Verified `npm test` (59/59), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Paraguay (`PY`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Paraguay (`PY`)** (`120` total territories) and offline SVG mini-flag.
  - Added **22** active Paraguayan parties with full metadata (**16** Wikidata QIDs, **22/22** Wikipedia links, **22/22** websites, normalized ideology tags, international affiliations `IDU`, `LI`, `SI`, `PA`, `CDI`, `São Paulo Forum`, `COPPPAL`, `IMCWP`, `IWL-FI`), **April 30, 2023** general election results, and **22/22** local logos (**16** official Wikimedia Commons/Wikipedia logos + **6** sanitized `CC0-1.0` fallback emblems):
    - **Current (2023–2028) & previous (2018–2023) Congress (10)**: **Colorado Party (`py-anr`, `main-government`, 23 Senate / 48 Deputies / 45.73%, `IDU`)**, **Authentic Radical Liberal Party (`py-plra`, `main-opposition`, 12 Senate / 17 Deputies, `LI`)**, **National Crusade Party (`py-pcn`, 5 Senate / 4 Deputies)**, **National Encounter Party (`py-pen`, 2 Senate / 2 Deputies)**, **Beloved Fatherland Party (`py-ppq`, 1 Senate / 1 Deputy)**, **Guasú Front (`py-fg`, 1 Senate, `São Paulo Forum`, `COPPPAL`)**, **Yo Creo (`py-yc`, 1 Senate / 2 Deputies)**, **Progressive Democratic Party (`py-pdp`, `SI`)**, **Hagamos Party (`py-hagamos`)**, and **UNACE (`py-unace`)**.
    - **Extraparliamentary (4)**: **Christian Democratic Party (`py-pdc`, `CDI`)**, **New Republic Party (`py-pnr`)**, **Youth Party (`py-pj`)**, and **Green Party of Paraguay (`py-pvp`)**.
    - **Socialist, Communist & International-Affiliated (8)**: **Party for a Country of Solidarity (`py-pps`, `PA`, `São Paulo Forum`, `COPPPAL`)**, **Revolutionary Febrerista Party (`py-prf`, `SI`, `São Paulo Forum`)**, **Tekojoja People's Party (`py-ppt`, `São Paulo Forum`)**, **P-MAS (`py-pmas`, `São Paulo Forum`)**, **Paraguayan Communist Party (`py-pcp`, `IMCWP`, `São Paulo Forum`)**, **Workers' Party (`py-pt`, `IWL-FI`)**, **Popular Socialist Convergence Party (`py-cps`, `São Paulo Forum`)**, and **Paraguay Pyahurã Party (`py-ppp`, `São Paulo Forum`)**.
  - Verified `npm test` (59/59), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Restored Europe-mode cutoff for Russia & Kazakhstan and hid non-region background countries in Europe & North America modes** (`scripts/build-geography.mjs`, `data/geography.json`, `web/map.js`):
  - Stored Europe-clipped `europePaths` and `europeLabel` (clipped to `mainlandWindow` at 68°E) on `RU` and `KZ` while keeping their full unbroken transcontinental polygons in World mode, so party logos in Russia and Kazakhstan stay centered and visible in Europe mode.
  - Stopped rendering non-European background context shapes in Europe mode and non-North-American background context shapes in North America mode.
  - Verified `npm test` (59/59), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Bolivia (`BO`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Bolivia (`BO`)** (`121` total territories) and offline SVG mini-flag.
  - Added **24** active Bolivian parties with full metadata (**19** Wikidata QIDs, **24/24** Wikipedia links, **24/24** websites, normalized ideology tags, international affiliations `CDI`, `IDU`, `SI`, `PA`, `São Paulo Forum`, `COPPPAL`, `IMCWP`, `ICMLPO`, `FT-CI`, `UIT-CI`, `IWL-FI`), **August 17 / October 19, 2025** general & presidential runoff and **October 18, 2020** general election results, and **24/24** local logos (**16** official Wikimedia Commons/Wikipedia logos + **8** sanitized `CC0-1.0` fallback emblems):
    - **Current (2025–2030) & previous (2020–2025) Plurinational Legislative Assembly (9)**: **Christian Democratic Party (`bo-pdc`, `main-government`, Rodrigo Paz 54.96% runoff, 16 Senate / 49 Deputies, `CDI`)**, **Libre (`bo-libre`, `main-opposition`, 45.04% runoff, 12 Senate / 39 Deputies, `IDU`)**, **National Unity Front / Unidad (`bo-un`, 7 Senate / 26 Deputies, `SI`)**, **Popular Alliance (`bo-ap`, 8 Deputies)**, **APB Súmate (`bo-apb`, 1 Senate / 5 Deputies)**, **MAS-IPSP (`bo-mas`, 2 Deputies in 2025 / 75 in 2020, `PA`, `São Paulo Forum`, `COPPPAL`)**, **Civic Community (`bo-cc`)**, **Creemos (`bo-creemos`)**, and **Revolutionary Left Front (`bo-fri`)**.
    - **Extraparliamentary TSE-Registered (7)**: **MNR (`bo-mnr`, `COPPPAL`)**, **UCS (`bo-ucs`)**, **Social Democratic Movement (`bo-mds`, `IDU`)**, **Third System Movement (`bo-mts`)**, **Front for Victory (`bo-fpv`)**, **PAN-BOL (`bo-panbol`)**, and **ADN (`bo-adn`, `IDU`)**.
    - **Socialist, Communist & International-Affiliated (8)**: **Communist Party of Bolivia (`bo-pcb`, `IMCWP`, `São Paulo Forum`)**, **Revolutionary Workers' Party (`bo-por`)**, **PCB-ML (`bo-pcml`, `ICMLPO`)**, **LOR-CI (`bo-lorci`, `FT-CI`)**, **Socialist Party-1 (`bo-ps1`)**, **Socialist Workers' Movement (`bo-mst`, `UIT-CI`)**, **Socialist Struggle (`bo-ls`, `IWL-FI`)**, and **Fearless Movement (`bo-msm`)**.
  - Verified `npm test` (59/59), `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Guyana (`GY`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Guyana (`GY`)** (`122` total territories) and offline Golden Arrowhead SVG mini-flag.
  - Added **20** active Guyanese parties with full metadata (**16** Wikidata QIDs, **20/20** Wikipedia links, **20/20** websites, normalized ideology tags, international affiliation `IMCWP` on `PPP/C`), **September 1, 2025** and **March 2, 2020** general election results, and **20/20** local logos (**6** official Wikimedia Commons/Wikipedia logos + **14** sanitized `CC0-1.0` fallback emblems):
    - **Current (2025–2030) & previous (2020–2025) National Assembly & APNU/joinder partners (12)**: **People's Progressive Party/Civic (`gy-pppc`, `main-government`, 36 seats / 55.31% in 2025, 33 seats / 50.69% in 2020, `IMCWP`)**, **We Invest in Nationhood (`gy-win`, `main-opposition`, 16 seats / 24.87%)**, **A Partnership for National Unity (`gy-apnu`, 12 seats / 17.79%)**, **People's National Congress Reform (`gy-pncr`, core APNU party)**, **Forward Guyana Movement (`gy-fgm`, 1 seat / 0.99%)**, **Alliance for Change (`gy-afc`, 9 seats in 2020–2025 / 0.82% in 2025)**, **Liberty and Justice Party (`gy-ljp`, 2020–2025 joinder seat)**, **A New and United Guyana (`gy-anug`, 2020–2025 joinder coalition)**, **The New Movement (`gy-tnm`, rotated 2020–2025 joinder seat)**, **Working People's Alliance (`gy-wpa`, democratic socialist / Marxist, APNU partner)**, **Guyana Action Party (`gy-gap`, indigenous socialist, APNU partner)**, and **Justice for All Party (`gy-jfap`, APNU partner)**.
    - **Extraparliamentary & Minor Active Parties (8)**: **Assembly for Liberty and Prosperity (`gy-alp`, 0.22% in 2025)**, **National Front Alliance (`gy-nfa`)**, **People's Republic Party (`gy-prp`)**, **The Citizenship Initiative (`gy-tci`)**, **United Republican Party (`gy-urp`)**, **The United Force (`gy-tuf`)**, **National Democratic Front (`gy-ndf`)**, and **National Independent Party (`gy-nip`)**.
  - Verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Suriname (`SR`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Suriname (`SR`)** (`123` total territories) and offline SVG mini-flag.
  - Added **23** active Surinamese parties with full metadata (**23/23** Wikidata QIDs, **23/23** Wikipedia links, **23/23** websites, normalized ideology tags, international affiliation `COPPPAL` on `VHP`), **May 25, 2025** and **May 25, 2020** general election results, and **23/23** local logos (**11** official Wikimedia Commons/Wikipedia logos + **12** sanitized `CC0-1.0` fallback emblems):
    - **Current (2025–2030) & previous (2020–2025) National Assembly (7)**: **National Democratic Party (`sr-ndp`, `main-government`, 18 seats / 34.18%, President Jennifer Geerlings-Simons)**, **Progressive Reform Party (`sr-vhp`, `main-opposition`, 17 seats / 31.78%, `COPPPAL`)**, **General Liberation and Development Party (`sr-abop`, `government`, 6 seats / 11.63%)**, **National Party of Suriname (`sr-nps`, `government`, 6 seats / 11.42%)**, **Pertjajah Luhur (`sr-pl`, `government`, 2 seats / 3.77%)**, **Alternative 2020 (`sr-a20`, `government`, 1 seat / 2.73%)**, and **Brotherhood and Unity in Politics (`sr-bep`, `government`, 1 seat / 2.61%)**.
    - **Extraparliamentary, Socialist & Labour Parties (16)**: **OPTSU (`sr-optsu`)**, **Democratic Alternative '91 (`sr-da91`)**, **The New Lion (`sr-dnl`)**, **Arena Political Party (`sr-app`)**, **People's Party for a Livable Suriname (`sr-vls`)**, **Democratic Union of Suriname (`sr-dus`)**, **Party of Communication (`sr-pvc`)**, **Reform and Renewal Movement (`sr-hvb`)**, **Democracy and Development through Unity (`sr-doe`)**, **Party for Law and Development (`sr-pro`)**, **Surinamese Labour Party (`sr-spa`)**, **Progressive Workers' and Farmers' Union (`sr-palu`, democratic socialist)**, **STREI! (`sr-strei`)**, **People's Party for Renewal and Democracy (`sr-vvd`)**, **Social Democratic Union (`sr-sdu`)**, and **KTPI (`sr-ktpi`)**.
  - Verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Venezuela (`VE`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Venezuela (`VE`)** (`124` total territories — completing South America) and offline SVG mini-flag.
  - Added **37** active Venezuelan parties with full metadata (**35** verified Wikidata QIDs, **37/37** Wikipedia links, **37/37** websites, normalized ideology tags, international affiliations `SI`, `CDI`, `IDU`, `LI`, `Global Greens`, `São Paulo Forum`, `IMCWP`, `ICMLPO`, `UIT-CI`, `FT-CI`, `IWL-FI`), **May 25, 2025** and **December 6, 2020** parliamentary election results, and **37/37** local logos (**33** official Wikimedia Commons/Wikipedia logos + **4** sanitized `CC0-1.0` fallback emblems):
    - **Current (2026–2031) & previous (2021–2026) National Assembly — GPPSB & Parliamentary Opposition (20)**: **PSUV (`ve-psuv`, `main-government`, 256 GPPSB seats / 83.54% in 2025, `São Paulo Forum`)**, **Democratic Action (`ve-ad`, `main-opposition`, 13 seats / 6.02%, `SI`)**, **Un Nuevo Tiempo (`ve-unt`, 11 UNT–UNICA seats / 5.06%, `SI`)**, **Unión y Cambio (`ve-unica`, 11 seats)**, **Fuerza Vecinal (`ve-fv`, 4 seats / 2.35%)**, **Alianza del Lápiz (`ve-lapiz`, 1 seat / 1.00%)**, **COPEI (`ve-copei`, `CDI`)**, **Esperanza por El Cambio (`ve-elcambio`)**, **Avanzada Progresista (`ve-ap`)**, **Primero Venezuela (`ve-pv`)**, **Cambiemos (`ve-cambiemos`)**, **MOVEV (`ve-movev`, `Global Greens`)**, plus GPPSB partners **PPT (`ve-ppt`, `São Paulo Forum`)**, **Tupamaro (`ve-tupamaro`)**, **Somos Venezuela (`ve-msv`)**, **Podemos (`ve-podemos`)**, **MEP (`ve-mep`)**, **Alianza para el Cambio (`ve-apc`)**, **ORA (`ve-ora`)**, and **UPV (`ve-upv`)**.
    - **Major Extraparliamentary Opposition / Unitary Platform Parties (9)**: **Vente Venezuela (`ve-vente`, `LI`)**, **Primero Justicia (`ve-pj`, `CDI`)**, **Voluntad Popular (`ve-vp`, `SI`)**, **La Causa R (`ve-lcr`)**, **Proyecto Venezuela (`ve-pvzla`, `IDU`)**, **Alianza Bravo Pueblo (`ve-abp`)**, **Encuentro Ciudadano (`ve-ec`, `IDU`)**, **Convergencia (`ve-conv`)**, and **Movimiento por Venezuela (`ve-mpv`)**.
    - **Socialist, Communist & Far-Left International-Affiliated Parties (8)**: **Communist Party of Venezuela (`ve-pcv`, `IMCWP`, `São Paulo Forum`)**, **MAS (`ve-mas`)**, **Red Flag Party (`ve-br`)**, **Party of Socialism and Liberty (`ve-psl`, `UIT-CI`)**, **League of Workers for Socialism (`ve-lts`, `FT-CI`)**, **Marea Socialista (`ve-marea`)**, **PCMLV (`ve-pcmlv`, `ICMLPO`)**, and **UST (`ve-ust`, `IWL-FI`)**.
  - Verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added dedicated Latin America map view (`latin-america`) and audited South America completeness** (`web/state.js`, `web/map.js`, `web/app.js`, `web/index.html`, `web/style.css`, `data/territory-parties.json`, `tests/geography.test.mjs`):
  - Added **Latin America** region view covering all **50** territories across South America (14), Mexico & Central America (8), and the Caribbean (28), framed to `[-118, -56, -34, 33]` with Miller Cylindrical / equirectangular projection and no non-region background shapes.
  - Updated `#region-segmented` to a clean 2×2 grid (`World`, `Europe`, `North America`, `Latin America`).
  - Audited all 14 South American territories (`AR, BO, BR, CL, CO, EC, FK, GF, GY, PE, PY, SR, UY, VE` — 363 parties total) and filled the 3 remaining missing website/Wikipedia links on French Guiana (`gf-peyi-guyane`, `gf-gr`, `gf-nfg`) so South America has 100% geography, flags, local logos, websites, and Wikipedia coverage.
  - Added unit test assertions in `tests/geography.test.mjs`; verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Completed full South America Wikipedia party-list audit (`List_of_political_parties_in_*` for all 12 sovereign countries)** (`data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Audited all 12 English Wikipedia `List of political parties in <Country>` articles against `data/world-parties.json`, excluding defunct/dissolved parties and purely local/provincial parties.
  - Confirmed **Brazil (`BR`)**, **Chile (`CL`)**, **Ecuador (`EC`)**, **Guyana (`GY`)**, and **Paraguay (`PY`)** already had zero missing active national parties.
  - Added **54** missing active national parties (**54/54** verified Wikidata QIDs, **54/54** Wikipedia URLs, **54/54** websites, normalized ideologies, **44** official Wikimedia Commons/Wikipedia logos + **10** sanitized `CC0-1.0` fallback emblems):
    - **Argentina (`AR`, +19 -> 57)**: `ar-pi`, `ar-pf`, `ar-upf`, `ar-unir`, `ar-fg`, `ar-pv`, `ar-mav`, `ar-ucyb`, `ar-psol`, `ar-gen`, `ar-forja`, `ar-cet`, `ar-fe`, `ar-p3p`, `ar-cf`, `ar-psur`, `ar-parte`, `ar-erf`, `ar-fpf`.
    - **Bolivia (`BO`, +1 -> 25)**: `bo-evo` (`EVO Pueblo`; skipped dissolved `NGP`).
    - **Colombia (`CO`, +9 -> 45)**: `co-cjl`, `co-em`, `co-lf`, `co-oxigeno`, `co-tsc`, `co-sps`, `co-nfd`, `co-creemos`, `co-asi` (skipped dissolved `PTC`).
    - **Peru (`PE`, +12 -> 46)**: `pe-obras`, `pe-fe21`, `pe-npbv`, `pe-lp`, `pe-pm`, `pe-pp1`, `pe-plg`, `pe-pte`, `pe-prog`, `pe-uyp`, `pe-pa`, `pe-vdp`.
    - **Suriname (`SR`, +2 -> 25)**: `sr-pvf`, `sr-seeka`.
    - **Uruguay (`UY`, +7 -> 33)**: `uy-pca`, `uy-cofa`, `uy-pcom`, `uy-va`, `uy-ap`, `uy-uc`, `uy-mro`.
    - **Venezuela (`VE`, +4 -> 41)**: `ve-nuvipa`, `ve-ge`, `ve-cc`, `ve-vbr`.
  - South America now has **417** active parties across all 14 territories (12 sovereign countries + `GF` + `FK`).
  - Verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Upgraded 68 South American fallback logos to official Wikimedia / party-website logos** (`data/logo-index.json`, `data/logos/`, `data/world-parties.json`):
  - Audited all 121 South American fallback logos via Wikidata (`P154`/`P41`), multilingual Wikipedia infoboxes (`en`/`es`/`pt`/`nl`/`fr`), Wikimedia Commons search, and official party websites.
  - Upgraded **68** parties to real official logos (including all major Brazilian parties `br-sd`, `br-prd`, `br-pdt`, `br-avante`, `br-pcdob`, `br-pv`, `br-missao`, `br-dc`, `br-mobiliza`, `br-agir`, `br-pmb`, `br-up`, `br-pcb`, `br-pco`, `br-pcr`, `br-pirata`; Chilean `cl-fa`, `cl-frevs`, `cl-psc`, `cl-amarillos`, `cl-pirata`, `cl-mit`, `cl-sr`, `cl-ocr`, `cl-mst`; Colombian `co-nl`, `co-mais`, `co-msn`, `co-cren`, `co-gem`, `co-lfp`, `co-nfd`, `co-mts`, `co-cm`, `co-uoc`; Argentine `ar-pirata`, `ar-polob`, `ar-ayl`, `ar-somos`, `ar-pcce`, `ar-pstu`, `ar-rcia`; Peruvian `pe-frepap`, `pe-fe`, `pe-vdp`, `pe-pm`, `pe-pst`, `pe-cst`, `pe-pirata`; Uruguayan `uy-ca`, `uy-pd`, `uy-pvp`, `uy-pca`, `uy-cts`; Bolivian `bo-fri`, `bo-panbol`; Ecuadorian `ec-ds`; and Venezuelan `ve-fv`, `ve-cambiemos`, `ve-pcmlv`), deduplicated `co-lf` into `co-lfp`, and removed replaced fallback SVGs.
  - South America now has **364/416 (87.5%)** official logos (100% local coverage; remaining 52 are minor/unregistered/non-partisan groups with no available Wikimedia or official web logo).
  - Verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Completed Wikipedia party-list audit for all non-Europe/Americas countries (`AU`, `NZ`, `JP`, `KR`, `TW`)** (`data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Audited all 5 English Wikipedia `List of political parties in <Country>` articles against `data/world-parties.json`, excluding defunct/dissolved parties and state/local-only parties.
  - Added **41** missing active national parties (**41/41** verified Wikidata QIDs, **41/41** Wikipedia URLs, **41/41** websites, normalized ideologies, **25** official Wikimedia Commons/Wikipedia logos + **16** sanitized `CC0-1.0` fallback emblems):
    - **Australia (`AU`, +2 -> 47)**: `au-uap` (United Australia Party, 1 Senate seat), `au-btp` (Better Together Party).
    - **New Zealand (`NZ`, +4 -> 38)**: `nz-fpp` (Free Palestine Party), `nz-tttp` (Te Tai Tokerau Party), `nz-mfp` (Money Free Party), `nz-ppanz` (Progressive Party of Aotearoa New Zealand).
    - **Japan (`JP`, +11 -> 46)**: `jp-dainiin`, `jp-okinawa-rev`, `jp-jnp`, `jp-shimpu`, `jp-ainu`, `jp-gjpp`, `jp-kariyushi`, `jp-chukaku`, `jp-jrcl`, `jp-ai`, `jp-horiemon`.
    - **South Korea (`KR`, +15 -> 42)**: `kr-nnpp`, `kr-kp`, `kr-pu`, `kr-fi`, `kr-hongik`, `kr-odp22`, `kr-kffp`, `kr-ourfuture`, `kr-kbp`, `kr-ukp`, `kr-gagahoho`, `kr-elders`, `kr-ppp2`, `kr-rokp`, `kr-tomorrow`.
    - **Taiwan (`TW`, +9 -> 37)**: `tw-covup`, `tw-fpgp`, `tw-milinguall`, `tw-paa`, `tw-peasant`, `tw-farmers`, `tw-firstnations`, `tw-motorists`, `tw-ycp`.
  - Verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Upgraded 62 fallback logos to official Wikimedia / party-website logos across `AU`, `NZ`, `JP`, `KR`, and `TW`** (`data/logo-index.json`, `data/logos/`):
  - Audited all 100 fallback logos across Australia, New Zealand, Japan, South Korea, and Taiwan via Wikidata (`P154`/`P41`), multilingual Wikipedia infoboxes (`en`/`ja`/`ko`/`zh`), Wikimedia Commons, and official party websites.
  - Upgraded **62** parties to real official logos (**16** in `AU`, **14** in `NZ`, **12+** in `JP`, **12+** in `KR`, **6** in `TW`, including `au-ac`, `au-people-first`, `au-gap`, `au-vs`, `au-sa`, `au-sep`, `au-cpaml`, `nz-nc`, `nz-wrp`, `nz-outdoors`, `nz-sc`, `nz-heartland`, `nz-pirate`, `nz-alliance`, `nz-mana`, `jp-osmp`, `jp-mirai`, `jp-greens`, `jp-hrp`, `jp-tomin`, `jp-jfp`, `jp-daichi`, `jp-kariyushi`, `kr-ptp`, `kr-wp`, `kr-dlp`, `kr-mirae`, `kr-saenuri`, `kr-lp`, `kr-elders`, `kr-ppp2`, `tw-trp`, `tw-obasan`, `tw-spark`, `tw-pirate`, `tw-motorists`, `tw-ycp`) and removed all replaced fallback SVGs.
  - Verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Audited and repaired all 604 Wikipedia & website URLs in `data/world-parties.json`** (`data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Verified ISA international links via `socialisterna.org/internationella-lankar/` and updated `br-lsr` (Liberdade, Socialismo e Revolução) to `https://lsr-asi.org/` (with official logo fetched from `lsr-asi.org`).
  - Validated all 604 `wikipedia` URLs against live MediaWiki APIs: fixed **18** broken links to their real verified Wikipedia articles (with verified Wikidata QIDs) and removed **21** fake/non-existent or mismatched Wikipedia URLs (`0` broken Wikipedia URLs remaining).
  - Validated all 604 `website` URLs with live HTTP checks: updated **15** moved domains to their live official URLs, removed **8** hijacked/spam redirect domains (`tw-lp`, `co-ph`, `cl-fa`, `ar-pstu`, `ec-mc25`, `ve-br`, `bo-evo`, `pe-pte`), removed **121** dead (`ENOTFOUND`/404/402) URLs, and removed **95** Wikipedia URLs that had been placed in `website`.
  - Verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Fixed stale browser cache after Cloudflare Pages deployments** (`scripts/build-pages.mjs`, `web/app.js`, `web/map.js`):
  - Added `Cache-Control: no-cache, must-revalidate` to `/*` in Cloudflare Pages `dist/_headers` (while keeping content-addressed `/data/logos/*` at `public, max-age=31536000, immutable`).
  - Added deterministic build-hash (`<meta name="app-build">` + `?v=<hash>`) cache busting on `style.css`, `parties.css`, `app.js`, and all `/data/*.json` fetches, plus `{ cache: 'no-cache' }` on `fetch()` in `web/app.js` and `web/map.js`.
  - Verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Corrected Kazakhstan (`KZ`) party data in `data/parties.json`** (`data/parties.json`):
  - Removed **Amanat (`kz-amanat`)** (officially dissolved and merged into **Ädilet** on June 14, 2026), **Communist Party of Kazakhstan (`kz-communist-party-of-kazakhstan`)** (banned/dissolved by court order in September 2015), and **Social Democrats (`kz-social-democrats`)** (a Kyrgyzstan party mistakenly assigned to `KZ`).
  - Updated **Ädilet (`kz-adilet`)** (`110/145` Kurultai seats, `main-government`), corrected **Aq Jol Democratic Party (`kz-qdp`)** naming/abbreviation/Wikipedia URL (`8` Kurultai seats), removed stale 2023 Mazhilis seats and `opposition` role from extraparliamentary **People's Party of Kazakhstan (`kz-qhp`)**, and fixed garbled wikitext in **El Tiregi (`kz-el-t-reg`)**.
  - Verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Improved mobile UI & touch UX (pinch-to-zoom, 2-finger pan, double-tap zoom, mobile layout)** (`web/map.js`, `web/style.css`, `web/index.html`):
  - Replaced single-pointer drag in `web/map.js` with multi-pointer gesture handling (`activePointers`): smooth 2-finger pinch-to-zoom anchored to the pinch midpoint with simultaneous panning, smooth 2-to-1 finger handoff without stray country clicks, 6px touch tap deadzone, and double-tap to zoom in/out at the tapped point.
  - Added `touch-action: none` and `user-select: none` on `.map-stage`/`.map-canvas`/`.map-canvas svg` so touch gestures control the map cleanly without triggering browser page scroll or viewport zoom.
  - Polished mobile layout (`<= 620px`) with a `52dvh` map stage, single-row horizontally scrollable topbar and toolbar controls, 40–42px touch targets, `16px` inputs (preventing iOS auto-zoom), bottom-sheet modals with safe-area padding, hidden hover pills on touch devices, and touch gesture hints.
  - Verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Updated ISA section logos from `socialisterna.org/internationella-lankar/`** (`data/logo-index.json`, `data/logos/`, `data/world-parties.json`):
  - Downloaded official ISA section PNG logos directly from `https://www.socialisterna.org/internationella-lankar/` for **LSR Brazil (`br-lsr`)**, **Socialist Alternative US (`us-sa`)**, **Socialist Alternative Canada (`ca-salt`)**, **Socialist Alternative UK (`gb-socialist-alternative`)**, **Socialist Action Taiwan / Chinaworker (`tw-sat`)**, and added **Alternativa Socialista Chile (`cl-as`, `https://alternativasocialista.net/`)** with its official logo.
  - Verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Papua New Guinea (`PG`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Papua New Guinea (`PG`, `OC`)** (`125` total territories) and offline SVG mini-flag.
  - Added **33** active Papua New Guinean parties with verified metadata (**28** Wikidata QIDs & live Wikipedia links, **0** broken/unverified URLs, normalized ideology tags, `Global Greens` affiliation on `pg-greens`), **2022** and **2017** general election results, and **33/33** local logos (**12** official Wikimedia Commons/Wikipedia logos + **21** sanitized `CC0-1.0` fallback emblems):
    - **Current National Parliament (2022–2027, 23 parties)**: **Pangu Pati (`pg-pangu`, `main-government`, 58 seats)**, **People's National Congress (`pg-pnc`, `main-opposition`, 14 seats)**, **United Resources Party (`pg-urp`, 12 seats)**, **National Alliance Party (`pg-nap`, 4)**, **People's Party (`pg-pp`, 4)**, **Social Democratic Party (`pg-sdp`, 4)**, **People's First Party (`pg-pfp`, 4)**, **Papua New Guinea Party (`pg-pngp`, 3)**, **United Labour Party (`pg-ulp`, 3)**, **National Party (`pg-np`, 3)**, **Advance PNG Party (`pg-advance`, 2)**, **Liberal Party (`pg-liberal`, 2)**, **Allegiance Party (`pg-allegiance`, 1)**, **Papua New Guinea Greens (`pg-greens`, 1, `Global Greens`)**, **Melanesian Alliance Party (`pg-map`, 1)**, **New Generation Party (`pg-ngp`, 1)**, **Our Development Party (`pg-odp`, 1)**, **People's Labour Party (`pg-plp`, 1)**, **People's Movement for Change (`pg-pmc`, 1)**, **People's Progress Party (`pg-ppp`, 1)**, **People's Reform Party (`pg-prp`, 1)**, **PNG Destiny Party (`pg-destiny`, 1)**, and **THE Party (`pg-the`, 1)**.
    - **Previous Parliament (2017–2022) & Extraparliamentary / Socialist Parties (10)**: `pg-pdm`, `pg-up`, `pg-onenation`, `pg-cdp`, `pg-crp`, `pg-country`, `pg-pap`, `pg-mlp`, `pg-star`, and `pg-socialist` (PNG Socialist Party).
  - Verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Indonesia (`ID`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Indonesia (`ID`, `AS`)** (`126` total territories) and offline SVG mini-flag.
  - Added **24** active Indonesian parties with verified metadata (**22** Wikidata QIDs & live Wikipedia links, live-checked official websites only, **0** broken/unverified URLs, normalized ideology tags), **2024** and **2019** DPR election results, international affiliations (`Progressive Alliance`, `CDI`, `Liberal International`, `Global Greens`, `Fourth International`, `RCI`), and **24/24** local logos (**19** official Wikimedia Commons/Wikipedia logos + **5** sanitized `CC0-1.0` fallback emblems):
    - **Current DPR (2024–2029, 8 parties, 580 seats)**: **PDI-P (`id-pdip`, `main-opposition`, 110 seats / 16.72%, `Progressive Alliance`)**, **Golkar (`id-golkar`, `government`, 102 / 15.29%)**, **Gerindra (`id-gerindra`, `main-government`, 86 / 13.22%)**, **PKB (`id-pkb`, `government`, 68 / 10.62%, `CDI`)**, **NasDem (`id-nasdem`, `government`, 69 / 9.66%, `Liberal International`)**, **PKS (`id-pks`, `government`, 53 / 8.42%)**, **Demokrat (`id-demokrat`, `government`, 44 / 7.43%, `CDI`)**, and **PAN (`id-pan`, `government`, 48 / 7.24%)**.
    - **Previous DPR (2019–2024) & all 10 extraparliamentary 2024 national contestants**: `id-ppp` (3.87% in 2024 / 19 seats in 2019), `id-psi` (2.81%), `id-perindo` (1.29%), `id-gelora` (0.84%), `id-hanura` (0.72%), `id-buruh` (Labour Party, 0.64%, socialist/labour), `id-ummat` (0.42%), `id-pbb` (0.32%), `id-garuda` (0.27%), and `id-pkn` (0.22%).
    - **Additional extraparliamentary / socialist / green / international-affiliated (6)**: `id-prima` (PRIMA), `id-hijau` (Green Party of Indonesia, `Global Greens`), `id-berkarya` (Berkarya Party), `id-pkp` (PKP), `id-kpo-prp` (`Fourth International`), and `id-militan` (`RCI`). *(Communism / PKI remains legally banned in Indonesia under TAP MPRS XXV/1966.)*
  - Verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Audited Wikipedia `List_of_political_parties_in_*` articles for Indonesia (`ID`) and Papua New Guinea (`PG`) and added 43 missing active national parties** (`data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Excluded local-only subnational parties that do not contest national elections (Aceh provincial parties in `ID` and Bougainville-only parties in `PG`).
  - **Indonesia (`ID`, +27 → 51)**: added all 27 remaining active extraparliamentary national parties from `List of political parties in Indonesia` (`id-pkdi`, `id-republik`, `id-parsindo`, `id-pbi`, `id-reformasi`, `id-ppb`, `id-pakar`, `id-rakyat`, `id-pdri`, `id-pandai`, `id-masyumi`, `id-pandu`, `id-perkasa`, `id-pkr`, `id-pmi`, `id-ibu`, `id-pdsp`, `id-pdkb`, `id-pelita`, `id-republiku`, `id-prs`, `id-kongres`, `id-perubahan`, `id-sri`, `id-pri`, `id-pgb`, `id-pgr`), with **10** official Wikimedia logos downloaded, live-verified websites (`partaimasyumi.id`, `partaigemabangsa.org`), and verified `en`/`id` Wikipedia URLs only (`0` redlinks).
  - **Papua New Guinea (`PG`, +16 → 49)**: added all 16 remaining registered national parties from `List of political parties in Papua New Guinea` (`pg-gruf`, `pg-mapai`, `pg-model`, `pg-ncp`, `pg-nip`, `pg-pkp`, `pg-freedom`, `pg-prap`, `pg-puap`, `pg-first`, `pg-hrp`, `pg-youths`, `pg-republican`, `pg-som`, `pg-trust`, `pg-wings`), with verified Wikipedia link & QID on `pg-puap` (`Q28223777`) and `0` redlinks.
  - Normalized ideologies via `scripts/normalize-ideologies.mjs`, verified `npm test`, `npm run test:browser`, and `npm run build:pages`, and pushed to `origin/main`.
- **Upgraded 12 fallback logos to official logos across Indonesia (`ID`) and Papua New Guinea (`PG`)** (`data/logo-index.json`, `data/logos/`, `data/world-parties.json`):
  - **Indonesia (`ID`, +11 → 40 / 51 official)**: upgraded `id-ummat` (Wikimedia PNG), `id-garuda` (Commons PNG), `id-pkp` (Wikimedia SVG), `id-pri` (Commons JPG), `id-pandai` (Commons PNG), `id-militan` (Commons IMT/RCI SVG), `id-pbi` (Logopedia SVG), `id-pakar` (Logopedia SVG), `id-pkr` (Logopedia SVG), `id-kongres` (Logopedia SVG), and `id-kpo-prp` (official Arah Juang icon + live website `https://www.arahjuang.com/`).
  - **Papua New Guinea (`PG`, +1 → 13 / 49 official)**: upgraded `pg-ulp` (United Labour Party official logo via PNGFacts).
  - Removed all 12 replaced fallback SVG files; remaining fallbacks are minor parties with no published official website or Wikimedia/Logopedia logo. Verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Fiji (`FJ`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Fiji (`FJ`, `OC`)** (`127` total territories) and offline SVG mini-flag.
  - Added all **11** currently registered Fijian political parties (per the Fijian Elections Office `feo.org.fj` and Wikipedia) with **11 / 11 (100%) official logos** (Wikimedia SVG for `fj-nfp` + FEO official registered logos for all 10 others), **7** verified Wikidata QIDs & live Wikipedia articles, **4** live-verified websites (`peoplesalliancefiji.org`, `nfpfiji.org`, `unityfiji.com`, `onenation.com.fj`), and 2022 general election / current 2022–2026 Parliament composition:
    - **Current Parliament (4 parties)**: **People's Alliance (`fj-pa`, `main-government`, 21 seats / 35.82%)**, **People First Party (`fj-pfp`, `main-opposition`, 10 seats, formed by former FijiFirst MPs after FijiFirst's 2024 deregistration)**, **National Federation Party (`fj-nfp`, `government`, 5 seats / 8.89%)**, and **Social Democratic Liberal Party (`fj-sodelpa`, `government`, 3 seats / 5.14%)**.
    - **Registered Extraparliamentary Parties (7)**: **Unity Fiji (`fj-ufp`, 2.78%)**, **Fiji Labour Party (`fj-flp`, 2.70%, social democratic / democratic socialist)**, **We Unite Fiji Party (`fj-wuf`, 1.29%)**, **All Peoples Party (`fj-app`, 0.56%)**, **One Nation (`fj-onenation`, 2026)**, **NextGen Alliance Party (`fj-nextgen`, 2026)**, and **Liberation of Fiji Party (`fj-lfp`, 2026)**. *(FijiFirst, which won 26 seats in 2022 and 27 in 2018, was deregistered in July 2024.)*
  - Normalized ideologies via `scripts/normalize-ideologies.mjs`, verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Solomon Islands (`SB`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Solomon Islands (`SB`, `OC`)** (`128` total territories) and offline SVG mini-flag.
  - Added **19** active Solomon Islands political parties with **13** verified Wikidata QIDs & live English Wikipedia links (`0` broken/mismatched URLs), **2024** and **2019** general election results, current May 2026 parliamentary roles (PM Matthew Wale / SIDP government, Manasseh Sogavare / OUR Party main opposition), `GG / Global Greens` affiliation on `sb-greens`, and **19 / 19** local logos (**2** official Wikimedia logos for `sb-sidp` and `sb-our` + **17** sanitized `CC0-1.0` fallback emblems):
    - **Current Parliament (2024–2028, 8 parties)**: **Solomon Islands Democratic Party (`sb-sidp`, `main-government`, 11 seats / 19.31%)**, **OUR Party (`sb-our`, `main-opposition`, 15 seats / 24.07%)**, **Solomon Islands United Party (`sb-up`, 6 seats / 13.48%)**, **People First Party (`sb-pfp`, 3 seats / 3.19%)**, **Kadere Party (`sb-kadere`, 1 seat / 4.89%)**, **SIPRA (`sb-sipra`, 1 seat / 4.55%)**, **Umi for Change Party (`sb-u4c`, 1 seat / 3.00%)**, and **Democratic Alliance Party (`sb-dap`, 1 seat / 1.59%)**.
    - **Previous Parliament (2019–2024) & Extraparliamentary / Green Parties (11)**: `sb-pap` (PAP, 2 seats in 2019 / 1.62% in 2024), `sb-udp` (UDP, 4 seats in 2019), `sb-pldp` (1.74%), `sb-ntp` (0.32%), `sb-greens` (Green Party Solomon Islands, 0.26%, `Global Greens`), `sb-sipap` (0.10%), `sb-pmc` (0.49% in 2019), `sb-nnp` (0.19% in 2019), `sb-np` (National Party), `sb-silp` (Solomon Islands Liberal Party), and `sb-aim` (AIM).
  - Normalized ideologies via `scripts/normalize-ideologies.mjs`, verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Vanuatu (`VU`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Vanuatu (`VU`, `OC`)** (`129` total territories) and offline SVG mini-flag.
  - Added **36** active Vanuatuan political parties with **25** verified Wikidata QIDs & live English Wikipedia links (`0` broken/unverified URLs), **2025** and **2022** general election results, current 14th Parliament seats & coalition/opposition roles (PM Jotham Napat / LPV-led government vs Ishmael Kalsakau / UMP opposition), `GG / Global Greens` affiliation on `vu-greens`, and **36 / 36** local logos (**13** official Wikimedia logos — covering 100% of all 7 current parliamentary groups + 6 more — and **23** sanitized `CC0-1.0` fallback emblems):
    - **Current 14th Parliament (7 parliamentary groups, 52 seats)**: **Leaders Party of Vanuatu (`vu-lpv`, `main-government`, 12 seats)**, **Iauko Group (`vu-ig`, `government`, 9)**, **Vanua'aku Pati (`vu-vp`, `government`, 7, Melanesian socialism)**, **Land and Justice Party (`vu-gjp`, `government`, 6)**, **Reunification Movement for Change (`vu-rmc`, `government`, 6)**, **Union of Moderate Parties (`vu-ump`, `main-opposition`, 6)**, and **Rural Development Party (`vu-rdp`, `opposition`, 6)**.
    - **Single-seat 2025 parties & Previous 2022 Parliament (12)**: `vu-nup`, `vu-laverwo`, `vu-nagriamel`, `vu-greens` (`Global Greens`), `vu-vpdp`, `vu-ncm`, `vu-namarakieana`, `vu-vndp`, `vu-ppp`, `vu-pudp`, `vu-vlm`, and `vu-ucm`.
    - **Top 10 Extraparliamentary (2025) & Socialist/Other Active Parties from Wikipedia list (17)**: `vu-tgp`, `vu-veip`, `vu-wn`, `vu-dac`, `vu-otm`, `vu-mrpj`, `vu-vsrp`, `vu-om`, `vu-tm`, `vu-vncgp`, `vu-vlp` (Vanuatu Labour Party), `vu-mpp` (Melanesian Progressive Party), `vu-fmp`, `vu-vrp`, `vu-vpp`, `vu-nca`, and `vu-pap`.
  - Normalized ideologies via `scripts/normalize-ideologies.mjs`, verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Samoa (`WS`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Samoa (`WS`, `OC`)** (`130` total territories) and offline SVG mini-flag.
  - Added all **7** active Samoan political parties with **5** verified Wikidata QIDs & live English Wikipedia links (`0` broken/dead websites or redlinks), **2025** general election results, current 18th Parliament seats & roles (PM Laʻauli Leuatea Schmidt / FAST government vs HRPP opposition), and **7 / 7** local logos (**5** official Wikimedia logos covering 100% of all 3 parliamentary parties plus `ws-slp` and `ws-sndp`, and **2** sanitized `CC0-1.0` fallback emblems):
    - **Current 18th Parliament (2025–2030, 3 parties, 52 seats)**: **FAST (`ws-fast`, `main-government`, 34 seats / 40.86%)**, **HRPP (`ws-hrpp`, `main-opposition`, 13 seats / 36.78%)**, and **Samoa Uniting Party (`ws-sup`, `opposition`, 3 seats / 8.62%)**.
    - **Extraparliamentary & Labour Parties (4)**: **Samoa Labour Party (`ws-slp`, 1.16%, social democratic / labourist)**, **Tumua ma Pule Reform Republican Party (`ws-tprrp`, 0.05%)**, **Constitution Democracy Republic Party (`ws-cdrp`, 0.03%)**, and **Samoa National Democratic Party (`ws-sndp`)**.
  - Normalized ideologies via `scripts/normalize-ideologies.mjs`, verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Kiribati (`KI`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Kiribati (`KI`, `OC`)** (`131` total territories) and offline SVG mini-flag.
  - Added both active Kiribati political parties (13th House of Assembly, 2024–2028) with **2 / 2 (100%) official Wikimedia logos**, verified Wikidata QIDs & live English Wikipedia links, and 2024 parliamentary election seats:
    - **Tobwaan Kiribati Party (`ki-tkp`, `TKP`, `Q23058731`)** — `main-government` (President Taneti Maamau), **33 / 45 seats**.
    - **Boutokaan Kiribati Moa Party (`ki-bkm`, `BKM`, `Q96373866`)** — `main-opposition` (Tessie Eria Lambourne), **8 / 45 seats**.
  - Normalized ideologies via `scripts/normalize-ideologies.mjs`, verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Tonga (`TO`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Tonga (`TO`, `OC`)** (`132` total territories) and offline SVG mini-flag.
  - Added all **6** active Tongan political parties (**6 / 6** verified Wikidata QIDs & live English Wikipedia links, **4 / 6** official Wikimedia logos + **2** sanitized `CC0-1.0` monogram emblems; all 17 people's seats in the current November 2025 Legislative Assembly are held by independents): **Democratic Party of the Friendly Islands (`to-dpfi`, `PTOA`, 3 seats in 2021–2025)**, **Tonga People's Party (`to-tpp`, `TPP`, 1 seat in 2021–2025)**, **Tongan Democratic Labor Party (`to-tdlp`, `TDLP`, social democratic / labourist)**, **Human Rights and Democracy Movement (`to-hrdm`, `HRDM`)**, **People's National Party (`to-pnp`, `PNP`)**, and **People's Democratic Party (`to-pdp`, `PDP`)**.
  - Normalized ideologies via `scripts/normalize-ideologies.mjs`, verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Completed all remaining Oceania countries, territories, and dependencies** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/territory-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Cook Islands (`CK`)**, **Marshall Islands (`MH`)**, and **Nauru (`NR`)** (`135` total territories) and their offline SVG mini-flags in `web/flags.js` (while `NCL`, `PF`, `GU`, `MP`, `AS`, `WF`, and `PN` were already present in geography & flags).
  - Added **16** active Oceania parties (**7** official Wikimedia logos + **9** sanitized `CC0-1.0` monogram emblems, **11** verified Wikidata QIDs & live Wikipedia URLs, **2** live-verified websites):
    - **Cook Islands (`CK`, 5 parties, 5/5 official logos)**: `ck-cip` (Cook Islands Party, `main-government`, 13/24 seats in Aug 2026, `cookislandsparty.com`), `ck-ciup` (Cook Islands United Party, `main-opposition`, 4/24 seats, `cookislandsunitedparty.org.ck`), `ck-dp` (Democratic Party), `ck-oci` (One Cook Islands Movement), `ck-ppci` (Progressive Party of the Cook Islands).
    - **Marshall Islands (`MH`, 3 informal groupings)**: `mh-aka` (Aelon̄ Kein Ad), `mh-udp` (United Democratic Party), `mh-upp` (United People's Party).
    - **Nauru (`NR`, 3 informal parties)**: `nr-nfp` (Naoero Amo / Nauru First Party, official logo), `nr-dpn` (Democratic Party of Nauru), `nr-cp` (Centre Party).
    - **New Caledonia (`NCL`, +2 → 17)**: `ncl-lrc` (Caledonian Republicans, official logo) and `ncl-tc` (All Caledonians).
    - **French Polynesia (`PF`, +3 → 14)**: `pf-hau-maohi` (Hau Māʻohi), `pf-hotuatau` (Hotuātau firiāuì), `pf-tahoe-tatou` (Taho'e tatou), plus enriched `pf-ahip` with Wikipedia URL & QID (`Q110903754`).
  - Confirmed **Guam (`GU`, 2)**, **Northern Mariana Islands (`MP`, 3)**, and **American Samoa (`AS`, 3)** already have 100% party & official logo coverage in `data/territory-parties.json`, and verified **Micronesia (`FM`)**, **Palau (`PW`)**, **Tuvalu (`TV`)**, **Niue (`NU`)**, **Tokelau (`TK`)**, **Pitcairn Islands (`PN`)**, **Norfolk Island (`NF`)**, and **Wallis and Futuna (`WF`)** are non-partisan with no distinct political parties.
  - Normalized ideologies via `scripts/normalize-ideologies.mjs`, verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Audited all 17 Oceania `List_of_political_parties_in_*` Wikipedia articles** (`data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Verified **0** missing non-defunct national/territorial parties across `AU`, `NZ`, `PG`, `FJ`, `VU`, `WS`, `KI`, `TO`, `CK`, `MH`, `NR`, `NCL`, `PF`, `GU`, `MP`, and `AS`.
  - Updated `nz-nc` in New Zealand to its renamed title **Conservative Party NZ** (`https://en.wikipedia.org/wiki/Conservative_Party_NZ`, preserving `New Conservatives` in `formerNames`).
  - Added the **11** remaining non-defunct Solomon Islands (`SB`, +11 → 30) parties from the 2010-created section of `List of political parties in the Solomon Islands` (`sb-rdpsi`, `sb-tp4`, `sb-ppap`, `sb-rupp` with verified Wikidata QIDs & Wikipedia links, plus `sb-ddp`, `sb-nnsip`, `sb-sipcp`, `sb-rcpp`, `sb-pfedp`, `sb-asip`, `sb-cpp`) with sanitized `CC0-1.0` monogram emblems.
  - Normalized ideologies, verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Completed Oceania logo sweep across all 17 party-bearing Oceania jurisdictions** (`data/logo-index.json`, `data/logos/`):
  - Audited all remaining fallback emblems across `SB`, `VU`, `WS`, `TO`, `MH`, `NR`, `NCL`, and `PF` against English/French Wikipedia, Wikimedia Commons, and Logopedia (with `AU`, `NZ`, `PG`, `FJ`, `KI`, `CK`, `GU`, `MP`, and `AS` already swept or at 100% official coverage).
  - Upgraded `pf-ahip` (**A Here ia Porinetia**, French Polynesia, official Wikimedia PNG) and `ncl-upm` (**Union progressiste en Mélanésie**, New Caledonia, official FLNKS SVG flag) and removed both replaced fallback SVGs.
  - Confirmed **100%** local logo coverage across all **285** Oceania parties (with **100% official logos** in `FJ`, `KI`, `CK`, `GU`, and all parliamentary parties in `VU`, `WS`, `MP`, `AS`, and `AU`/`NZ`), leaving clean `CC0-1.0` monogram emblems only where no verified official logo is published. Verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added all 6 non-partisan Oceania countries & territories and enabled interactive map circles across all Pacific island territories** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/territory-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Federated States of Micronesia (`FM`)**, **Palau (`PW`)**, **Tuvalu (`TV`)**, **Niue (`NU`)**, **Tokelau (`TK`)**, and **Norfolk Island (`NF`)** (`141` total territories) with offline SVG mini-flags in `web/flags.js` and curated `Non-partisan Democracy` (`IND`) entries in `data/territory-parties.json` (matching the Falkland Islands `fk-nonpartisan` pattern) plus local emblems in `data/logo-index.json`.
  - Enabled interactive circle dots (`point: true`) on all **22** Oceania island countries & territories (`FJ`, `SB`, `VU`, `WS`, `KI`, `TO`, `CK`, `MH`, `NR`, `FM`, `PW`, `TV`, `NU`, `TK`, `NF`, `NCL`, `PF`, `WF`, `GU`, `MP`, `AS`, `PN`), leaving only `AU`, `PG`, and `NZ` without circles.
  - Verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Singapore (`SG`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Singapore (`SG`, `AS`, `point: true`)** (`142` total territories) and offline SVG mini-flag.
  - Added all **17** active registered Singaporean political parties with **17 / 17** verified Wikidata QIDs & live English Wikipedia links, **16 / 17** official Wikimedia logos (**6** SVGs + **10** PNGs, plus **1** sanitized `CC0-1.0` monogram for `sg-par`), **6** live-verified official websites, and **2025** general election / 15th Parliament results:
    - **Current 15th Parliament (May 2025–present, 99 seats)**: **People's Action Party (`sg-pap`, `main-government`, 87 seats / 65.57%)** and **Workers' Party (`sg-wp`, `main-opposition`, 12 seats / 14.99%)**.
    - **Previous Parliament (2020–2025) & All 15 Other Active Registered Parties**: **Progress Singapore Party (`sg-psp`, 2 NCMPs in 2020–2025 / 4.88% in 2025)**, **Red Dot United (`sg-rdu`, 3.96%)**, **Singapore Democratic Party (`sg-sdp`, 3.72%)**, **People's Alliance for Reform (`sg-par`, 2.51%)**, **Singapore Democratic Alliance (`sg-sda`, 1.22%)**, **Singapore People's Party (`sg-spp`, 1.18%)**, **Singapore United Party (`sg-sup`, 0.66%)**, **People's Power Party (`sg-ppp`, 0.65%)**, **National Solidarity Party (`sg-nsp`, 0.13%)**, **Peoples Voice (`sg-pv`)**, **Reform Party (`sg-rp`)**, **Democratic Progressive Party (`sg-dpp`)**, **Singapore Justice Party (`sg-sjp`)**, **PKMS (`sg-pkms`)**, and **Most Valuable Party (`sg-mvp`, Dec 2025)**. *(Singapore's Societies Act prohibits local political parties from affiliating with foreign/international organizations.)*
  - Normalized ideologies via `scripts/normalize-ideologies.mjs`, verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.

- **Added Timor-Leste (`TL`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Timor-Leste (`TL`, `AS`)** (`143` total territories) and offline SVG mini-flag.
  - Added all **26** active Timorese political parties with **26 / 26** verified Wikidata QIDs, **17** live English Wikipedia links, **26 / 26** official Wikimedia logos/flags (**4** SVGs, **14** PNGs, **7** JPGs, **1** GIF), **7** live-verified websites, international affiliation (`FRETILIN` → `Progressive Alliance`), and **2023 / 2018** parliamentary election results:
    - **Current 6th National Parliament (2023–2028, 65 seats)**: **CNRT (`tl-cnrt`, `main-government`, 31 seats / 41.63%)**, **FRETILIN (`tl-fretilin`, `main-opposition`, 19 seats / 25.75%, Progressive Alliance)**, **PD (`tl-pd`, `government`, 6 seats / 9.32%)**, **KHUNTO (`tl-khunto`, `opposition`, 5 seats / 7.51%)**, and **PLP (`tl-plp`, `opposition`, 4 seats / 5.88%)**.
    - **Previous Parliament (2018–2023) & All 21 Active Unrepresented Parties**: **Green Party of Timor (`tl-verdes`, 3.63%)**, **PUDD (`tl-pudd`, 1 seat in 2018 / 3.13% in 2023)**, **APMT (`tl-apmt`, 0.96%)**, **PLPA (`tl-plpa`, 0.47%)**, **CASDT (`tl-casdt`, 0.46%)**, **Socialist Party of Timor (`tl-pst`, Marxist-Leninist communist party, 0.35%)**, **Republican Party (`tl-pr`, 0.22%)**, **Christian Democratic Party (`tl-pdc`, 0.18%)**, **UDT (`tl-udt`, 1 seat in 2018 / 0.18% in 2023)**, **UNDERTIM (`tl-undertim`, 0.15%)**, **MLPM (`tl-mlpm`, 0.09%)**, **PDN (`tl-pdn`, 0.09%)**, **Frenti-Mudança (`tl-fm`, 1 seat in 2018)**, **Timorese Labour Party (`tl-ptt`, democratic socialism / eco-socialism)**, **PDRT (`tl-pdrt`)**, **PSD (`tl-psd`)**, **PEP (`tl-pep`)**, **PDP (`tl-pdp`)**, **PARENTIL (`tl-parentil`)**, **PTD (`tl-ptd`)**, and **PDL (`tl-pdl`)**.
  - Normalized ideologies via `scripts/normalize-ideologies.mjs`, verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Normalized and completed parliamentary representation, government/opposition roles, and election vote-share percentages across all missing countries & territories** (`data/world-parties.json`, `data/territory-parties.json`):
  - Converted **168** records across `CK`, `FJ`, `KI`, `MH`, `NR`, `SB`, `SG`, `TO`, `VU`, and `WS` from non-canonical object `parliamentaryRepresentation` / `latestElection` fields to the canonical frontend schema (`parliamentaryRepresentation` array, top-level `governmentRole`, and `results` array with `voteShare` & `seats`), and converted all **26** Timor-Leste (`TL`) records to the full canonical schema (`englishName`, `abbreviation`, `position`, `internationalAffiliations`, `qid`, `governmentRole`, `parliamentaryRepresentation`, `results`, `sources`).
  - Added verified **2022 Cook Islands general election** vote shares (`CIP` 44.07%, `Democratic Party` 26.93%, `Cook Islands United` 18.81%, `One Cook Islands` 2.68%, `Progressive Party` 0.20%) and **2021/2025 Tonga** legislative seat results.
  - Enriched **21** territory records in `data/territory-parties.json`:
    - **Guam (`GU`)**: 2024 legislative election vote shares (`gu-gop` 53.67%, `gu-dem` 46.02%).
    - **Northern Mariana Islands (`MP`)**: 2024 general election vote shares (`mp-gop` 40.34%, `mp-dem` 33.27%, `mp-ind` 26.40%).
    - **Isle of Man (`IM`)**: added `House of Keys` seat (1) and `main-opposition` role to `im-liberal-vannin`, plus 2021 Manx general election vote shares (`im-liberal-vannin` 5.33%, `im-labour` 5.10%, `im-green` 3.33%).
    - **Mayotte (`YT`)**: added 2021 departmental election vote share (`yt-lr` 18.48%) and `Departmental Council of Mayotte` seats (`yt-mdm`, 3 seats).
    - **11 non-partisan legislatures** (`AS`, `FK`, `FM`, `NF`, `NU`, `PN`, `PW`, `SH`, `TK`, `TV`, `WF`): added verified non-partisan election `results` (`voteShare: 100`).
  - Coverage across all **147** jurisdictions in the catalog: **144 / 147** have parliamentary & government data (only `TO`, `MH`, and `NR` have 100% independent/non-partisan parliaments with no party seats), **100%** of multi-party parliamentary systems with an opposition have `governmentRole` (`main-government`/`government`/`main-opposition`/`opposition`), and **140 / 147** have verified `voteShare` percentages (remaining 7—`BY`, `PG`, `KI`, `PMR`, `TO`, `MH`, `NR`—use constituency-only or non-partisan voting with no published national party-list vote share).
  - Verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added all 6 GCC countries (`SA`, `AE`, `OM`, `KW`, `QA`, `BH`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Saudi Arabia (`SA`)**, **United Arab Emirates (`AE`)**, **Oman (`OM`)**, **Kuwait (`KW`)**, **Qatar (`QA`)**, and **Bahrain (`BH`, `point: true`)** (`149` total territories) and offline SVG mini-flags.
  - Added **37** verified GCC parties, political societies/blocs, and non-partisan monarchy entries in full canonical schema (`parliamentaryRepresentation`, `governmentRole`, `results` with `voteShare` & `seats`, Wikidata QIDs, live Wikipedia links, 6 live-verified official websites, and international affiliations) with **19** official Wikimedia logos + **18** sanitized `CC0-1.0` vector monograms:
    - **Kuwait (`KW`, 15 entries)**: Non-partisan / Independents (`kw-ind`, `main-government`, 38 seats / 82.08% in 2024), all 7 parliamentary blocs from 2024/2023 (**Islamic Salafi Alliance**, **Islamic Constitutional Movement / Hadas**, **National Islamic Alliance (Taalof)**, **Popular Action Bloc** `main-opposition`, **Thawabit Al-Umma**, **Kuwait Democratic Forum**, **Justice and Peace Alliance**), plus 7 extraparliamentary blocs including **Kuwaiti Progressive Movement (`kw-kpm`, Marxist-Leninist, IMCWP)**, **National Democratic Alliance**, **Popular Action Movement**, **National Islamic Alliance**, **Civil Conservative Party**, **Youth Association of Kuwait**, and **Civil Democratic Movement**.
    - **Bahrain (`BH`, 15 entries)**: Non-partisan / Independents (`bh-ind`, `main-government`, 40/40 seats in 2022) plus 14 legal & exile political societies including **Al-Asalah** (3 seats in 2018), **Progressive Democratic Tribune (`bh-pdt`, 2 seats in 2018, Marxist-Leninist, IMCWP)**, **Al-Menber**, **National Justice Movement**, **Al Meethaq**, **Economists Bloc**, **Al Wefaq**, **National Democratic Action Society / Wa'ad (`bh-waad`, Progressive Alliance)**, **Nationalist Democratic Assembly**, **National Liberation Front – Bahrain**, **Haq Movement**, **February 14 Youth Coalition**, **Bahrain Freedom Movement**, and **Al-Wahdawi**.
    - **Saudi Arabia (`SA`, 4 entries)**: Non-partisan Monarchy / Consultative Assembly (`sa-nonpartisan`, `main-government`, 150 seats) plus 3 opposition/exile parties (**National Assembly Party / NAAS**, **Umma Islamic Party**, **Hezbollah Al-Hejaz**).
    - **United Arab Emirates (`AE`, 1)**, **Qatar (`QA`, 1)**, and **Oman (`OM`, 1)**: Non-partisan Monarchy / Consultative Council entries (`main-government`, 100% non-partisan; political parties are legally banned in all three).
  - Normalized ideologies via `scripts/normalize-ideologies.mjs`, verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Mauritius (`MU`), Comoros (`KM`), Maldives (`MV`), Cabo Verde (`CV`), Brunei (`BN`), São Tomé and Príncipe (`ST`), and Seychelles (`SC`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable island & coastal states (`MU`, `KM`, `MV`, `CV`, `BN`, `ST`, `SC`, all with `point: true`) (`156` total territories) and offline SVG mini-flags in `web/flags.js`.
  - Added **65** verified parties in full canonical schema (`parliamentaryRepresentation`, `governmentRole`, `results` with latest 2024–2026 `voteShare` & `seats`, Wikidata QIDs, live Wikipedia links, 9 live-verified websites, and international affiliations) with **37** official Wikimedia logos + **28** sanitized `CC0-1.0` vector monograms:
    - **Mauritius (`MU`, 18 parties — Nov 2024 general election)**: Government **Alliance du Changement** (`mu-ptr` Labour Party 35 seats / 36.85%, `mu-mmm` MMM 19 / 19.23%, `mu-nd` 3 / 3.69%, `mu-rea` 3 / 2.77%), Opposition (`mu-msm` `main-opposition` 1 / 21.14%, `mu-pmsd` 1 / 3.27%, `mu-opr` 2 / 0.97%, `mu-al` 2 / 0.89%), plus 10 previous-parliament, socialist/Trotskyist (`mu-lalit`), green (`mu-verts`), and extraparliamentary parties.
    - **Comoros (`KM`, 11 parties — Jan 2025 parliamentary election)**: **CRC (`km-crc`, `main-government`, 31 seats / 69.60%)**, **PRI (`km-pri`, `main-opposition`, 1 seat / 4.07%)**, **Orange Party (`km-orange`, 4.94%)**, plus 8 other active & 2025-contesting parties.
    - **Maldives (`MV`, 10 parties — Apr 2024 People's Majlis election)**: **PNC (`mv-pnc`, `main-government`, 66 seats / 47.48%)**, **MDP (`mv-mdp`, `main-opposition`, 12 seats / 30.74%, IDU)**, **MDA (`mv-mda`, 2)**, **JP (`mv-jp`, 1)**, **MNP (`mv-mnp`, 1)**, plus **The Democrats**, **Adhaalath Party**, **PPM**, **PNF**, and **MTD**.
    - **Cabo Verde (`CV`, 6 parties — May 2026 & Apr 2021 elections)**: **PAICV (`cv-paicv`, `main-government`, 37 seats / 48.04%, SI/PA)**, **MpD (`cv-mpd`, `main-opposition`, 33 seats / 44.75%, IDC-CDI)**, **UCID (`cv-ucid`, 2 / 5.20%)**, **PTS**, **PP**, and **PSD**.
    - **Brunei (`BN`, 2 entries)**: **Non-partisan Absolute Monarchy / Legislative Council (`bn-nonpartisan`, `main-government`, 34 seats / 100%)** and **National Development Party (`bn-ndp`, only legal registered party)**.
    - **São Tomé and Príncipe (`ST`, 9 parties — Sep 2026 & Sep 2022 elections)**: **MLSTP/PSD (`st-mlstp`, `main-government`, 24 seats / 37.44%, PA/SI)**, **ADI (`st-adi`, `main-opposition`, 23 seats / 36.50%, IDC-CDI)**, **MCI–PS/PUN (`st-mcips`, 6 / 8.49%)**, **Basta (`st-basta`, 2 / 9.29%)**, plus **Our Earth Party**, **PCD**, **MDFM–PL**, **UDD**, and **MSD–Green Party**.
    - **Seychelles (`SC`, 9 parties — Sep 2025 general election)**: **United Seychelles (`sc-us`, `main-government`, 19 seats / 49.14%, SI)**, **LDS (`sc-lds`, `main-opposition`, 15 seats / 44.81%)**, plus **SUM**, **LNS**, **MLS**, **SPNM**, **Laliberté**, **SNP (`ALN`)**, and **Lalyans Seselwa**.
  - Normalized ideologies via `scripts/normalize-ideologies.mjs`, verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Malaysia (`MY`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Malaysia (`MY`, `AS`)** (`157` total territories) and offline Jalur Gemilang SVG mini-flag in `web/flags.js`.
  - Added **38** verified Malaysian political parties with **38 / 38** verified Wikidata QIDs & live English Wikipedia pages, **19** live-verified official websites, **33 / 38** official Wikimedia logos (**20** SVGs, **6** PNGs, **7** JPGs, plus **5** sanitized `CC0-1.0` monograms), international affiliations (`DAP` → `Progressive Alliance` / `Socialist International`; `PSM` → `Progressive International`; `GERAKAN` → `Liberal International` / `CALD`), and **2022 general election** vote shares + **Oct 2026 15th Parliament (Dewan Rakyat, 222 seats)** composition:
    - **Madani Unity Government (143 seats)**: **PKR (`my-pkr`, `main-government`, 27 seats / 15.96%)**, **DAP (`my-dap`, 40 / 15.60%)**, **AMANAH (`my-amanah`, 8 / 5.69%)**, **UMNO (`my-umno`, 26 / 16.35%)**, **MCA (`my-mca`, 2 / 4.41%)**, **MIC (`my-mic`, 1 / 1.08%)**, **PBRS (`my-pbrs`, 1 / 0.15%)**, **PBB (`my-pbb`, 14 / 2.21%)**, **PRS (`my-prs`, 5 / 0.43%)**, **PDP (`my-pdp`, 2 / 0.54%)**, **SUPP (`my-supp`, 2 / 1.08%)**, **PGRS (`my-pgrs`, 4 / 0.61%)**, **UPKO (`my-upko`, 2 / 0.47%)**, **PBS (`my-pbs`, 1 / 0.42%)**, **WARISAN (`my-warisan`, 3 / 1.81%)**, **KDM (`my-kdm`, 2 / 0.34%)**, **STAR (`my-star`, 1 / 0.19%)**, and **PBM (`my-pbm`, 1 / 0.11%)**.
    - **Opposition & Crossbench**: **PAS (`my-pas`, `main-opposition`, 43 seats / 15.32%)**, **BERSATU (`my-bersatu`, 19 / 13.29%)**, **WAWASAN (`my-wawasan`, National Vision Party, 6 seats)**, and **MUDA (`my-muda`, 1 / 0.48%)**.
    - **Previous Parliament, Socialist, & Extraparliamentary (16 parties)**: **GERAKAN (`my-gerakan`, 1.78%)**, **PEJUANG (`my-pejuang`, 0.51%)**, **KIMMA**, **PUTRA**, **BERJASA**, **MMSP**, **IPF**, **PRM (`my-prm`, democratic socialism)**, **PCM**, **SAPP**, **IMAN**, **PBDS**, **PBK**, **Socialist Party of Malaysia (`my-psm`, Marxism / democratic socialism, Progressive International)**, **MIPP**, and **Green Party of Malaysia (`my-phm`)**.
  - Normalized ideologies via `scripts/normalize-ideologies.mjs`, verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Philippines (`PH`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Philippines (`PH`, `AS`)** (`158` total territories) and offline SVG mini-flag in `web/flags.js`.
  - Added **37** verified Philippine political parties with **37 / 37** verified Wikidata QIDs & live English Wikipedia pages, **34 / 37** official Wikimedia logos (**20** SVGs, **12** PNGs, **2** JPGs, plus **3** sanitized `CC0-1.0` monograms), **4** live-verified official websites (excluding hijacked domains `pfp.ph` and `masa.ph`), international affiliations (`Lakas–CMD` & `LDP` → `IDC-CDI`; `Liberal Party` → `Liberal International` / `CALD`; `Akbayan` → `Progressive Alliance` / `Socialist International`; `PDSP` → `Socialist International`; `PKP-1930` → `IMCWP`), and **May 2025 / 20th Congress** House of Representatives & Senate seat/vote-share results:
    - **Administration / Majority Coalition**: **PFP (`ph-pfp`, `main-government`, 52 House seats / 10.47%)**, **Lakas–CMD (`ph-lakas`, 75 House + 1 Senate / 32.87%)**, **NUP (`ph-nup`, 56 House / 12.05%)**, **NPC (`ph-npc`, 36 House + 6 Senate / 11.83%)**, **Nacionalista Party (`ph-np`, 18 House + 4 Senate / 9.36%)**, **LDP**, **CDP**, **PRP**, **UNA**, **MKTZNU**, **One Cebu**, **Partido Navoteño**, plus major pro-majority party-lists (**Tingog** 3 seats / 4.60%, **ACT-CIS** 2 / 3.13%, **CIBAC** 1).
    - **Opposition / Minority**: **PDP (`ph-pdp`, `main-opposition`, 1 House + 3 Senate / 1.32%)**, **Liberal Party (`ph-lp`, 6 House + 1 Senate / 3.08%)**, **Akbayan (`ph-akbayan`, #1 party-list 3 House + 1 Senate / 7.02%)**, **KANP** (1 Senate), **PMP** (2 House + 1 Senate), **Aksyon Demokratiko** (2 House / 2.66%), **HTL** (3 House), plus Makabayan parliamentary party-lists (**ACT Teachers**, **Gabriela Women's Party**, **Kabataan**).
    - **Socialist, Communist & Extraparliamentary (12 parties)**: **Makabayan**, **Bayan Muna**, **Partido Lakas ng Masa (`ph-plm`, Marxism / democratic socialism)**, **PDSP (`ph-pdsp`, Socialist International)**, **PKP-1930 (`ph-pkp1930`, Marxism-Leninism, IMCWP)**, **Communist Party of the Philippines (`ph-cpp`, Marxism-Leninism-Maoism)**, **KBL**, **Partido Reporma**, **PDDS**, **PROMDI**, **Hugpong ng Pagbabago**, and **Buhay**.
  - Normalized ideologies via `scripts/normalize-ideologies.mjs`, verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Thailand (`TH`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Thailand (`TH`, `AS`)** (`159` total territories) and offline Trairanga SVG mini-flag in `web/flags.js`.
  - Added **33** verified Thai political parties with **21** verified Wikidata QIDs & live English Wikipedia pages, **8** live-verified official websites, **16** official Wikimedia logos (**8** SVGs, **6** PNGs, **2** JPGs, plus **17** sanitized `CC0-1.0` monograms), international affiliations (`Democrat Party` → `Liberal International` / `CALD`), and **Feb 2026 general election / 27th House of Representatives (500 seats)** results:
    - **Second Anutin Cabinet Government (293 seats) + Kla Tham C&S (57 seats)**: **Bhumjaithai Party (`th-bjt`, `main-government`, 192 seats / 17.85%)**, **Pheu Thai Party (`th-ptp`, 74 / 15.39%)**, **Kla Tham Party (`th-kt`, 57 / 1.79%)**, **Palang Pracharath (`th-pprp`, 5 / 0.39%)**, **Prachachat (`th-pcc`, 5 / 1.18%)**, **Economic Party (`th-econ`, 3 / 3.13%)**, **Pheu Chart Thai (`th-pct`, 2 / 1.88%)**, **Thai Sang Thai (`th-tst`, 2 / 0.56%)**, **United Thai Nation (`th-utn`, 2 / 2.11%)**, plus 8 single-seat coalition parties (**New Party**, **New Alternative**, **New Democracy**, **New Dimension**, **New Opportunity**, **Ruam Jai Thai**, **Thai Sub Thawee**, **People's Power Party**).
    - **Opposition (149 seats)**: **People's Party (`th-pple`, `main-opposition`, 120 seats / 30.47%, social democracy / progressivism)**, **Democrat Party (`th-dp`, 21 / 10.88%, Liberal International / CALD)**, **Thai Ruam Palang (`th-trl`, 6 / 0.46%)**, **Thai Liberal Party (`th-tlp`, 1 / 0.51%)**, and **Thai Pakdee (`th-tp`, 1 / 0.68%)**.
    - **Previous Parliament (2023–2026) & Extraparliamentary (11 parties)**: **Chart Thai Pattana (`th-ctp`, 10 seats in 2023)**, **Chart Pattana (`th-cp`, 2 in 2023)**, **Fair Party**, **Thai Teachers for People**, **Thai Counties**, **New Social Power**, **Thai Progress**, **Thai Citizen Party**, **Action Coalition Party**, **Thai Kao Mai Party**, and **Commoners' Party of Thailand (`th-comm`, democratic socialism)**.
  - Normalized ideologies via `scripts/normalize-ideologies.mjs`, verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added South Africa (`ZA`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **South Africa (`ZA`, `AF`)** (`160` total territories) and offline SVG mini-flag in `web/flags.js`.
  - Added **36** verified South African political parties with **36 / 36** verified Wikidata QIDs & live English Wikipedia pages, **15** live-verified official websites, **33 / 36** official Wikimedia logos (**24** SVGs, **8** PNGs, **1** WebP, plus **3** sanitized `CC0-1.0` monograms), international affiliations (`ANC` → `Socialist International` / `Progressive Alliance`; `DA` → `Liberal International` / `ALN`; `IFP` → `IDU`; `SACP` → `IMCWP`; `WASP` → `ISA`), and **May 2024 general election / 28th Parliament (National Assembly, 400 seats)** results:
    - **Government of National Unity (GNU — 287 seats)**: **ANC (`za-anc`, `main-government`, 159 seats / 40.18%)**, **DA (`za-da`, 87 / 21.81%)**, **IFP (`za-ifp`, 17 / 3.85%)**, **Patriotic Alliance (`za-pa`, 9 / 2.06%)**, **Freedom Front Plus (`za-vfplus`, 6 / 1.36%)**, **UDM (`za-udm`, 3 / 0.49%)**, **Rise Mzansi (`za-rise`, 2 / 0.42%)**, **Al Jama-ah (`za-aljama`, 2 / 0.24%)**, **PAC (`za-pac`, 1 / 0.23%)**, and **GOOD (`za-good`, 1 / 0.18%)**.
    - **Opposition (113 seats)**: **uMkhonto weSizwe (`za-mk`, `main-opposition`, 58 seats / 14.58%)**, **EFF (`za-eff`, 39 / 9.52%, Marxism-Leninism)**, **ActionSA (`za-actionsa`, 6 / 1.20%)**, **ACDP (`za-acdp`, 3 / 0.60%)**, **BOSA (`za-bosa`, 2 / 0.41%)**, **ATM (`za-atm`, 2 / 0.40%)**, **National Coloured Congress (`za-ncc`, 2 / 0.23%)**, and **UAT (`za-uat`, 1 / 0.22%)**.
    - **Previous Parliament (2019–2024), Communist, Socialist, & Extraparliamentary (18 parties)**: **South African Communist Party (`za-sacp`, Marxism-Leninism, IMCWP)**, **Hope4SA**, **AM4C**, **UIM**, **AIC**, **NFP**, **AZAPO** (Black Consciousness / socialism), **ACT**, **COPE**, **APC**, **SRWP** (Marxism-Leninism), **WASP** (Trotskyism, `ISA`), **SOPA**, **BLF**, **Referendum Party**, **Cape Independence Party**, **SARA**, and **Agang South Africa**.
  - Normalized ideologies via `scripts/normalize-ideologies.mjs`, verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Added Israel (`IL`) to map, flags, and `data/world-parties.json`** (`scripts/build-geography.mjs`, `data/geography.json`, `web/flags.js`, `data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Added selectable **Israel (`IL`, `AS`)** (`161` total territories) and offline SVG mini-flag in `web/flags.js`.
  - Added **29** verified Israeli political parties with **29 / 29** verified Wikidata QIDs & live English Wikipedia pages, **29 / 29 (100%)** official Wikimedia logos (**25** SVGs + **4** PNGs), **12** live-verified official websites, international affiliations (`Likud` → `IDU` / `ECR`; `The Democrats` → `Progressive Alliance` / `Socialist International`; `Maki` → `IMCWP`; `Pirate Party of Israel` → `PPI`; `Green Party` → `Global Greens`), and **Oct 2026 legislative election / 26th Knesset (120 seats)** results:
    - **Caretaker Government Bloc**: **Likud (`il-likud`, `main-government`, 27 seats / 20.50%)**, **Otzma Yehudit (`il-otzma`, 7 / 5.74%)**, **United Torah Judaism (`il-utj`, 7 / 5.49%, with Degel HaTorah 4 & Agudat Yisrael 1)**, **Shas (`il-shas`, 6 / 5.26%)**, and **Religious Zionist Party (`il-rzp`, 6 / 5.10%, running with Zehut)**.
    - **Opposition / Change Bloc**: **Yashar (`il-yashar`, `main-opposition`, 21 seats / 16.04%)**, **Bennett 2026 (`il-bennett`, 7) & Yesh Atid (`il-yeshatid`, 5; Together list 9.34%)**, **The Democrats (`il-democrats`, 8 / 6.43%, merger of Labor & Meretz)**, **Ra'am (`il-raam`, 8 / 5.93%)**, **Yisrael Beiteinu (`il-yb`, 7 / 5.92%)**, and **Joint List (8.79%)**: **Hadash (`il-hadash`, 5)**, **Balad (`il-balad`, 3)**, **Ta'al (`il-taal`, 3)**.
    - **Previous Knesset, Communist, Socialist & Extraparliamentary (12 parties)**: **Maki / Communist Party of Israel (`il-maki`, Marxism-Leninism, IMCWP)**, **Blue and White (`il-bw`, 12 seats in 2022)**, **The Reservists (`il-reservists`, 2.72%)**, **New Economic Party**, **Amcha Yisrael (`il-amcha`, 1.68%)**, **Noam**, **Tzomet**, **Pirate Party of Israel**, **Ale Yarok**, **Da'am Workers Party (`il-daam`, socialism / communism)**, **Green Party (`il-green`, Global Greens)**, and **The Jewish Home**.
  - Normalized ideologies via `scripts/normalize-ideologies.mjs`, verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Audited all 24 Asia & Africa `List_of_political_parties_in_*` Wikipedia articles** (`data/world-parties.json`, `data/logo-index.json`, `data/logos/`):
  - Cross-checked every non-defunct national / national-election political party across all 20 list-bearing countries (plus confirmed the 4 non-partisan monarchies `AE`, `OM`, `QA`, `BN`), filtering via Wikidata `P31 = political party` and excluding dissolved entries, coalitions, youth wings, and strictly local/municipal parties.
  - Confirmed **0** missing active national parties in `JP`, `ID`, `SG`, `TL`, `SA`, `AE`, `OM`, `KW`, `QA`, `BH`, `MU`, `MV`, `CV`, and `BN`.
  - Added **84** missing active national / national-election parties across **10** countries with **84 / 84** verified Wikidata QIDs & live English Wikipedia pages and **62** official Wikimedia logos + **22** sanitized `CC0-1.0` monograms: **South Africa (`ZA`, +34 → 70)**, **Malaysia (`MY`, +24 → 62)**, **Philippines (`PH`, +15 → 52)**, **Israel (`IL`, +4 → 33)**, **Comoros (`KM`, +2 → 13)**, **South Korea (`KR`, +1 → 43)**, **Taiwan (`TW`, +1 → 38)**, **São Tomé and Príncipe (`ST`, +1 → 10)**, **Seychelles (`SC`, +1 → 10)**, and **Thailand (`TH`, +1 → 34)**.
  - Normalized ideologies via `scripts/normalize-ideologies.mjs`, verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.
- **Audited and regionized all unregionized regional parties across all 14 subdivision-bearing countries** (`data/parties.json`, `data/world-parties.json`):
  - Audited every active party across `AU`, `BE`, `BQ`, `CA`, `CY`, `DE`, `DK`, `ES`, `FI`, `FR`, `GB`, `IT`, `MD`, and `US` against `data/geography.json` ISO 3166-2 region IDs.
  - Updated **23** regional parties with verified ISO 3166-2 region scopes (**20** in `data/parties.json`, **3** in `data/world-parties.json`):
    - **Australia (`AU`, 3)**: `au-ca` (Centre Alliance → `AU-SA`), `au-jln` (Jacqui Lambie Network → `AU-TAS`), `au-vs` (Victorian Socialists → `AU-VIC`).
    - **Finland (`FI`, 1)**: fixed `fi-for-aland` (Åland Coalition) from invalid `FI-01` → `FI-AX`.
    - **Germany (`DE`, 3)**: `de-brandenburg-united-civic-movements-free-` → `DE-BB`, `de-lusatian-alliance` → `DE-BB`, `DE-SN`, `de-party-for-franconia` → `DE-BY`.
    - **Spain (`ES`, 10)**: `es-asturian-left` → `ES-AS`, `es-proposta-per-les-illes` → `ES-IB`, `es-union-regionalista-de-castilla-y-leon` → `ES-CL`, `es-catalan-solidarity-for-independence` / `es-democratic-league` / `es-partit-nacionalista-de-catalunya` / `es-psuc-viu` → `ES-CT`, `es-extremaduran-coalition` → `ES-EX`, `es-pirates-of-galicia` → `ES-GA`, `epm-es-ar` (Ahora Repúblicas) → `ES-CT`, `ES-PV`, `ES-GA`, `ES-IB`, `ES-NC`.
    - **France (`FR`, 1)**: `fr-brittany-movement-and-progress` → `FR-BRE`.
    - **United Kingdom (`GB`, 3)**: `gb-abolish-the-welsh-assembly-party` → `GB-WLS`, `gb-north-east-party` → `GB-ENG`, `gb-scottish-libertarian-party` → `GB-SCT`.
    - **Italy (`IT`, 2)**: `it-popular-construction` → `IT-82`, `it-august-24th-movement` → Southern Italy (`IT-65`, `IT-67`, `IT-72`, `IT-75`, `IT-77`, `IT-78`, `IT-82`, `IT-88`).
  - Verified `npm test`, `npm run test:browser`, and `npm run build:pages`; committed and pushed to `origin/main`.

## 8 December 2026 — Subdivide 25 countries with strictly regional parties

- Audited all countries in `data/geography.json` that previously lacked subnational subdivisions (`regions: []`) to identify every country with strictly regional/subnational parties (distinguishing them from nationwide parties advocating regionalism and from single-territory overseas dependencies).
- Added ISO 3166-2 subdivisions in `scripts/build-geography.mjs` and rebuilt `data/geography.json` (1.28 MB, now **39** subdivided countries with 0 empty region paths):
  - **Eurostat NUTS (13 European countries)**: Austria (`AT`, 9 states), Bosnia and Herzegovina (`BA`, 3 entities), Switzerland (`CH`, 26 cantons), Czechia (`CZ`, 14 regions), Croatia (`HR`, 21 counties), Latvia (`LV`, 5 regions), Malta (`MT`, Malta & Gozo), Netherlands (`NL`, 12 provinces), Norway (`NO`, 15 counties + Svalbard), Poland (`PL`, 16 voivodeships), Portugal (`PT`, Mainland + Azores + Madeira), Romania (`RO`, 8 regions), Serbia (`RS`, 4 regions including Vojvodina `RS-VO`).
  - **Natural Earth Admin-1 (8 countries)**: South Africa (`ZA`, 9 provinces), Malaysia (`MY`, 13 states + 3 federal territories), Philippines (`PH`, 17 ISO 3166-2 regions), Japan (`JP`, 47 prefectures), Argentina (`AR`, 23 provinces + CABA), Mexico (`MX`, 32 federal entities), Nicaragua (`NI`, 15 departments + 2 autonomous regions), Ukraine (`UA`, 27 subdivisions including Kyiv, Crimea, and Sevastopol).
  - **Dual-island splits (4 island states)**: Trinidad and Tobago (`TT`: Trinidad + `TT-TOB` Tobago), Saint Kitts and Nevis (`KN`: `KN-K` Saint Kitts + `KN-N` Nevis), Antigua and Barbuda (`AG`: Antigua + `AG-10` Barbuda), Mauritius (`MU`: Mauritius + `MU-RO` Rodrigues).
- Assigned verified ISO 3166-2 `regions` codes to **123 strictly regional parties** across `data/parties.json` (64), `data/north-america-parties.json` (8), and `data/world-parties.json` (51), including all 27 Sabah/Sarawak parties in Malaysia, 26 entity-specific parties in Bosnia and Herzegovina, 11 Vojvodina/Sandžak/Preševo Valley parties in Serbia, 8 regional parties in the Philippines, 6 prefectural parties in Japan, 6 regional parties in Czechia, 5 in Croatia, 4 provincial parties in South Africa, 3 each in Argentina, Switzerland, Ukraine, and Mauritius, 2 each in Latvia, Mexico, Poland, Saint Kitts and Nevis, and Trinidad and Tobago, and 1 each in Antigua and Barbuda, Austria, Malta, Netherlands, Nicaragua, Norway, Portugal, and Romania.

## 8 December 2026 — Yemen

- Added **Yemen (`YE`)** to `scripts/build-geography.mjs` (rebuilt `data/geography.json`: 162 territories, 40 subdivided countries) with all **21 ISO 3166-2 governorates** (`YE-AB`..`YE-TA`), plus Yemen's national flag in `web/flags.js`.
- Added **38 verified active Yemeni political parties** to `data/world-parties.json` with full native Arabic & English names, abbreviations, founding years, ideologies, political positions, international affiliations (`Socialist International`, `Progressive Alliance`, `Muslim Brotherhood`, `Arab Socialist Ba'ath Party`, `Hizb ut-Tahrir`), Wikidata QIDs, official websites, Wikipedia links, 2003 & 1997 House of Representatives results, and `parliamentaryRepresentation` / `governmentRole`.
- Regionized all 4 strictly regional South Yemeni parties (`ye-stc`, `ye-hirak`, `ye-snc`, `ye-sal`) to the 7 former South Yemen governorates (`YE-AB`, `YE-AD`, `YE-DA`, `YE-HD`, `YE-LA`, `YE-MR`, `YE-SH`).
- Acquired **13 official Wikimedia Commons SVG logos** and generated **25 color-coded SVG monogram badges** indexed in `data/logo-index.json`.

## 8 December 2026 — Jordan

- Added **Jordan (`JO`)** to `scripts/build-geography.mjs` (rebuilt `data/geography.json`: 163 territories) and Jordan's national flag in `web/flags.js`. Verified under Jordan's 2022 Political Parties Law that no strictly regional parties exist (`regions: []`).
- Added **41 verified active Jordanian political parties** to `data/world-parties.json` with full native Arabic & English names, abbreviations, founding years, ideologies, political positions, international affiliations (`Socialist International`, `Progressive Alliance`, `IMCWP`, `Muslim Brotherhood`, `Arab Socialist Ba'ath Party`, `Hizb ut-Tahrir`), Wikidata QIDs, official websites, Wikipedia links, and **10 September 2024 House of Representatives** results (all 12 parliamentary parties + national-list vote shares and extraparliamentary parties).
- Acquired **7 official Wikimedia Commons logos** (SVG/PNG/JPG) and generated **34 color-coded SVG monogram badges** indexed in `data/logo-index.json`.

## 8 December 2026 — Palestine

- Added **Palestine (`PS`)** to `scripts/build-geography.mjs` (rebuilt `data/geography.json`: 164 territories, 41 subdivided countries) with **2 subdivisions** (`PS-WBK` West Bank and `PS-GZZ` Gaza Strip), plus Palestine's national flag in `web/flags.js`.
- Added **25 verified active Palestinian political parties** to `data/world-parties.json` with full native Arabic & English names, abbreviations, founding years, ideologies, political positions, international affiliations (`Socialist International`, `Progressive Alliance`, `IMCWP`, `Muslim Brotherhood`, `Arab Socialist Ba'ath Party`, `Hizb ut-Tahrir`), Wikidata QIDs, official websites, Wikipedia links, and **2006 & 1996 Palestinian Legislative Council** results.
- Regionized the 2 Gaza-based parties (`ps-pfm`, `ps-pmm`) to `PS-GZZ`.
- Acquired **11 official Wikimedia Commons logos** (SVG/PNG) and generated **14 color-coded SVG monogram badges** indexed in `data/logo-index.json`.

## 8 December 2026 — Iraq & Kurdistan Region

- Added **Iraq (`IQ`)** to `scripts/build-geography.mjs` (rebuilt `data/geography.json`: 165 territories, 42 subdivided countries) with all **18 ISO 3166-2 governorates** (`IQ-AN`..`IQ-WA`, including Kurdistan Region governorates `IQ-AR` Erbil, `IQ-DA` Dohuk, `IQ-SU` Sulaymaniyah, and updated `IQ-KI` Kirkuk), plus Iraq's national flag in `web/flags.js`.
- Added **54 verified active Iraqi & Kurdistan Region political parties** to `data/world-parties.json` with full native Arabic/Kurdish & English names, abbreviations, founding years, ideologies, political positions, international affiliations (`Socialist International`, `Progressive Alliance`, `IMCWP`, `Muslim Brotherhood`, `Hizb ut-Tahrir`), Wikidata QIDs, official websites, Wikipedia links, **11 November 2025 Iraqi Council of Representatives** results (329 seats), **2021** results, and **20 October 2024 Kurdistan Region Parliament** results (100 seats).
- Regionized all 15 Kurdistan Region parties (`iq-kdp`, `iq-puk`, `iq-ngm`, `iq-kiu`, `iq-halwest`, `iq-kjg`, `iq-baray-gal`, `iq-gorran`, `iq-ksdp`, `iq-trp`, `iq-kcp`, `iq-ktp`, `iq-wcpk`, `iq-imk`, `iq-adm`) and 8 governorate-specific Iraqi alliances (`iq-tasmim`, `iq-wasit-ajmal`, `iq-anbar-identity`, `iq-nineveh-people`, `iq-jamahir`, `iq-itf`, `iq-kirkuk-arab`, `iq-yazidi`) to their exact ISO 3166-2 governorate codes.
- Acquired **18 official Wikimedia Commons logos** (SVG/PNG) and generated **36 color-coded SVG monogram badges** indexed in `data/logo-index.json`.
- Refined **Iraq (`IQ`)** subdivisions in `scripts/build-geography.mjs` to **2 topologically dissolved regions**: `IQ-0` (**Iraq**, dissolving the 15 federal governorates) and `IQ-KR` (**Kurdistan Region**, dissolving Erbil, Dohuk, and Sulaymaniyah/Halabja along the exact Kurdistan Region border), updating all 15 Kurdistan Region parties to `IQ-KR` and 7 federal-only regional alliances to `IQ-0`.
- Replaced the governorate-dissolved Iraq split with Natural Earth `ne_10m_admin_0_map_subunits` (`IRR` → `IQ-0` **Iraq** and `IRK` → `IQ-KR` **Kurdistan Region**) so `IQ-KR` reflects the actual Kurdistan Region border rather than Iraqi governorate boundaries.
- Completed full audit of Iraq & Kurdistan Region data: populated exact 2025 IHEC `voteShare` percentages (out of 11,267,161 valid votes) on all 2025 election results, added the remaining 11 parliamentary parties/alliances from the November 2025 Council of Representatives (`iq-siyada` 9 seats, `iq-qimam` 3, `iq-tafawq` 2, `iq-nineveh-union` 2, `iq-saladin-unified` 1, `iq-diyala-first` 1, `iq-saladin-partnership` 1, `iq-national-identity` 1, `iq-thabitun` 1, `iq-idraak` 1, `iq-state-support` 1) plus 2 civil/secular alliances (`iq-al-badeel`, `iq-cda`), achieving **100% seat coverage** of both the 2025 Council of Representatives (320/320 party seats) and the 2024 Kurdistan Region Parliament (97/97 party seats) across **67 verified Iraqi & Kurdistan Region parties**.
- Replaced Natural Earth `IRK`/`IRR` (which still followed pre-1991 Iraqi governorate lines, including Makhmur and omitting Akre/Shekhan/Bardarash) with OpenStreetMap administrative relations (`R5392650` Kurdistan Region unioned with KRG-administered districts Akre `R3829510`, Bardarash `R11069936`, Shekhan `R3829511`, and Kifri `R11063403`, excluding Makhmur, and subtracted cleanly from Iraq `R304934`). Verified 13/13 key cities (Erbil, Dohuk, Sulaymaniyah, Halabja, Akre, Shekhan, Bardarash, Kalar, Kifri inside `IQ-KR`; Makhmur, Kirkuk, Mosul, Baghdad inside `IQ-0`).

## 8 December 2026 — Lebanon

- Added **Lebanon (`LB`)** to `scripts/build-geography.mjs` (rebuilt `data/geography.json`: 166 territories) and Lebanon's national flag in `web/flags.js`.
- Added **42 verified active Lebanese political parties** to `data/world-parties.json` using actual party names (not parliamentary bloc names), with full native Arabic/Armenian & English names, abbreviations, founding years, ideologies, political positions, international affiliations (`Socialist International`, `Progressive Alliance`, `Liberal International`, `IDC / Centrist Democrat International`, `IDU`, `IMCWP`, `Global Greens`, `Muslim Brotherhood`, `Arab Socialist Ba'ath Party`, `Hizb ut-Tahrir`), Wikidata QIDs, official websites, Wikipedia links, and **2022 & 2018 Parliament of Lebanon** results.
- Acquired **27 official Wikimedia Commons logos** (SVG/PNG/JPG) and generated **15 color-coded SVG monogram badges** indexed in `data/logo-index.json`.
- Updated regional election selection and sorting in `web/parties.js` and `web/app.js` so selecting **Kurdistan Region (`IQ-KR`)** specifically displays and sorts parties by the latest **Kurdistan Region Parliament** election (`2024 Kurdistan Region parliamentary election` vote share & seats: KDP 43.15%, PUK 21.77%, NGM 15.52%, KIU 6.24%, KJG 3.45%, Halwest 2.97%, etc.), while selecting **Iraq (`IQ` / `IQ-0`)** continues to sort and display by the latest Iraqi federal parliamentary election (`2025`).

## 8 December 2026 — Minimal merged subdivisions across 19 countries

- Applied the minimal-subdivision principle across all 19 recently subdivided countries in `scripts/build-geography.mjs` (rebuilt `data/geography.json`, reduced from 1.32 MB to 1.16 MB, 0 empty region paths) so adjacent regions with identical party availability are topologically dissolved together instead of splitting every province/state unnecessarily:
  - `AT` (9 → 2: Rest of Austria, Tyrol), `CH` (26 → 4: Rest of Switzerland, Geneva, Obwalden, Ticino), `CZ` (14 → 6), `HR` (21 → 5: Rest of Croatia, Istria, Primorje-Gorski Kotar, Slavonia & Baranja, North Croatia), `LV` (5 → 2: Rest of Latvia, Kurzeme), `NL` (12 → 2: Rest of Netherlands, Friesland), `NO` (16 → 2: Rest of Norway, Finnmark), `PL` (16 → 3: Rest of Poland, Opole, Silesia), `PT` (3 → 2: Mainland & Azores, Madeira), `RO` (8 → 2: Rest of Romania, Transylvania), `UA` (27 → 4: Rest of Ukraine, Zakarpattia, Kyiv Oblast, Kharkiv), `AR` (24 → 4: Rest of Argentina, Misiones, Neuquén, Río Negro), `JP` (47 → 5: Rest of Japan, Hokkaido, Tokyo, Aichi, Okinawa), `MX` (32 → 3: Rest of Mexico, Jalisco, Sinaloa), `MY` (16 → 3: Peninsular Malaysia, Sabah, Sarawak), `NI` (17 → 2: Rest of Nicaragua, Caribbean Coast), `PH` (17 → 7: Rest of Philippines + 6 regional-party regions), `ZA` (9 → 3: Rest of South Africa, Limpopo, Western Cape), `YE` (21 → 2: North Yemen, South Yemen).
- Updated 9 party `regions` codes (`hr-hdssb`, `hr-nps`, `epm-ro-ema`, `ni-yatama`, `my-warisan`, `ye-stc`, `ye-hirak`, `ye-snc`, `ye-sal`) and validated 0 invalid region references across all party files. Recorded the minimal-subdivision rule in `AGENTS.md`.
- Completed minimal-region merging across the remaining 6 countries (`DE` 16 → 6, `IT` 20 → 6, `FR` 13 → 8, `ES` 19 → 15, `AU` 8 → 6, `US` 51 → 29) in `scripts/build-geography.mjs` and rebuilt `data/geography.json` (1.14 MB, 0 empty paths). Remapped affected party `regions` codes (4 parties) and verified **0 remaining mergeable regions** across all 42 subdivided countries worldwide and **0 invalid region references**.

## 8 December 2026 — Syria

- Added **Syria (`SY`)** to `scripts/build-geography.mjs` (rebuilt `data/geography.json`: 167 territories, 43 subdivided countries) with **2 minimal regions** (`SY-0` Rest of Syria and `SY-NE` Northeast Syria dissolving Al-Hasakah, Ar-Raqqah, and Deir ez-Zor), plus Syria's post-2024 national flag (green-white-black with 3 red stars) in `web/flags.js`.
- Added **39 verified Syrian political parties** to `data/world-parties.json` spanning all three eras (pre-revolution 2006–2011, civil war era 2011–2024, and post-civil war 2025–2026):
  - **2025–2026 People's Assembly**: `sy-kdps` (4 seats), `sy-kdep` (1), `sy-kdup` (1), `sy-sta` (1), `sy-ado` (1), `sy-mjd` (1).
  - **2006–2024 People's Assembly (pre-revolution & Ba'athist era)**: `sy-baath`, `sy-ssnp`, `sy-scp-bakdash` (IMCWP), `sy-scp-unified` (IMCWP), `sy-sup`, `sy-asu`, `sy-ncp`, `sy-adup`, `sy-dsup`, `sy-asm`, `sy-pwp`.
  - **Civil war era, DAANES / Northeast Syria (11 parties regionized to `SY-NE`), socialist, communist & international-affiliated parties**: `sy-pyd` (SI & PA), `sy-fsp`, `sy-sup-syriac`, `sy-adp`, `sy-knc`, `sy-kdpp`, `sy-klps`, `sy-mb` (Muslim Brotherhood), `sy-sdpp` (PA), `sy-clp`, `sy-rlc` (Fourth International), `sy-dasu`, `sy-sdlp`, `sy-mla`, `sy-ncc`, `sy-snc`, `sy-bssc`, `sy-niacs`, `sy-snyp`, `sy-solidarity`, `sy-ansar`, `sy-ht` (Hizb ut-Tahrir).
- Acquired **16 official Wikimedia Commons logos** (SVG/PNG/JPG) and generated **23 color-coded SVG monogram badges** indexed in `data/logo-index.json`.

- Added **9 Syrian political-military factions functioning as parties** (`data/world-parties.json`, now 48 Syrian entries total) and split **As-Suwayda (`SY-SU`)** as Syria's 3rd minimal region in `scripts/build-geography.mjs` (rebuilt `data/geography.json`):
  - **Ruling / transitional government**: Hay'at Tahrir al-Sham (`sy-hts`, `main-government`).
  - **Northeast Syria (`SY-NE`)**: Syrian Democratic Council (`sy-sdc`), Movement for a Democratic Society / TEV-DEM (`sy-tevdem`).
  - **As-Suwayda (`SY-SU`)**: Men of Dignity / Rijal al-Karama (`sy-men-of-dignity`).
  - **National political-military factions & movements**: Ahrar al-Sham (`sy-ahrar`), Jaysh al-Islam (`sy-jaysh-al-islam`), Sham Legion / Faylaq al-Sham (`sy-faylaq-al-sham`), Levant Front (`sy-levant-front`), Syria's Tomorrow Movement (`sy-alghad`).
  - Acquired **6 official Wikimedia Commons logos/flags** and generated **3 SVG monogram badges** indexed in `data/logo-index.json`.

## 8 December 2026 — Middle East Wikipedia party-list completeness audit

- Audited all 13 Middle Eastern countries in the catalog (`YE`, `JO`, `PS`, `IQ`, `LB`, `SY`, `IL`, `BH`, `KW`, `SA`, `AE`, `OM`, `QA`) against their English Wikipedia `List of political parties in …` articles (noting `AE`, `OM`, and `QA` have no party-list articles as political parties are banned).
- Verified `YE` and `PS` had 0 missing non-defunct single parties.
- Added **64 missing non-defunct national (or regional-parliamentary) parties** across 8 countries in `data/world-parties.json`, skipping defunct/dissolved parties and strictly local municipal lists:
  - **Jordan (`JO`, +1)**: Freedom and Equality Party (`jo-fep`).
  - **Israel (`IL`, +1)**: Free Democratic Israel (`il-fdi`).
  - **Kuwait (`KW`, +1)**: Hizb ut-Tahrir (`kw-ht`).
  - **Saudi Arabia (`SA`, +1)**: Hizb ut-Tahrir (`sa-ht`).
  - **Bahrain (`BH`, +4)**: Islamic Action Society (`bh-amal`), Al Wafa' Islamic Movement (`bh-wafa`), Al Ekha National Society (`bh-ekha`), Islamic Dawa Party – Bahrain (`bh-dawa`).
  - **Iraq (`IQ`, +10)**: Assyria Liberation Party (`iq-alp`), Bet-Nahrain Democratic Party (`iq-bndp`), Constitutional Monarchy Movement (`iq-cmm`), Green Party of Iraq (`iq-green`, Global Greens), The Upholders of the Message (`iq-risaliyun`), Ezidi Freedom and Democracy Party (`iq-pade`), Turkmen People's Party (`iq-tpp`), Democratic Monarchy Alliance (`iq-dma`), Feyli Kurd's National Movement (`iq-fknm`), Iraqi Democratic Union (`iq-idu`).
  - **Syria (`SY`, +11)**: Kurdish Future Movement in Syria (`sy-kfm`, `SY-NE`), Yekiti Kurdistan Party – Syria (`sy-pyks`, `SY-NE`), Law–Citizenship–Rights Movement (`sy-qmh`), Syrian National Democratic Alliance (`sy-snda`, `SY-NE`), Honor and Rights Convention (`sy-cdr`, `SY-NE`), Democratic Conservative Party (`sy-dcp`, `SY-NE`), plus 5 pre-2024 registered parties (`sy-adsp`, `sy-ndp`, `sy-dmp`, `sy-nyjdp`, `sy-shp`).
  - **Lebanon (`LB`, +35)**: ReLebanon (`lb-relebanon`, 1 MP), Watani Alliance (`lb-watani`, 1 MP), Solidarity Party (`lb-tadamon`), People's Movement (`lb-pml`), Christian Democratic Union (`lb-cdu`), Nasserite Unionists Movement (`lb-num`), Islamic Labor Front (`lb-ilf`), Promise Party (`lb-waad`), Federation of Popular Leagues and Committees (`lb-fplc`), Arab Socialist Union (`lb-asu`), Democratic Nasserite Movement (`lb-dnm`), Lebanese Arab Struggle Movement (`lb-lasm`), Islamic Unification Movement (`lb-ium`), Democratic Renewal (`lb-drm`), Free Lebanese Armenian Movement (`lb-flam`), Free Shia Movement (`lb-fsm`), Lebanese Peace Party (`lb-lpp`), Syriac Union Party (`lb-sul`), Shuraya Party (`lb-shuraya`), Popular Bloc (`lb-popular-bloc`), Lebanese Social Democratic Party (`lb-lsdp`), Phoenician Party (`lb-phoenician`), Aramean Democratic Organization (`lb-aramean`), 24 October Movement (`lb-oct24`), Lebanese Option Party (`lb-lop`), Liberty Front (`lb-liberty`), Najjadeh Party (`lb-najjadeh`), New Lebanese Movement (`lb-nlm`), Arab Socialist Party (`lb-asp`), Lebanese Ecology Party (`lb-lep`), Popular Democratic Party (`lb-pdp`), Take Back Parliament – Lebanon (`lb-tbp`), Lebanese Arab Movement (`lb-lam`), Kurdish Democratic Party (`lb-kdp`), Razkari Party (`lb-razkari`).
- Added **9 official Wikimedia Commons logos** (7 newly downloaded + 2 reused Hizb ut-Tahrir flags) and **55 SVG monogram badges** indexed in `data/logo-index.json`.

## 8 December 2026 — Middle East official logo enrichment

- Replaced **87 monogram fallbacks** across the 13 Middle Eastern countries with **verified official party logos/flags** sourced from Wikidata, English/Arabic/Kurdish/Hebrew Wikipedia infoboxes, Wikimedia Commons, and official party websites (`data/logo-index.json`, `data/logos/`), after pruning all fuzzy-search false positives.
- Updated Middle East logo totals across all **395 parties**: **244 official logos**, **151 SVG monogram badges** (for parties with no verified official logo available on Wikipedia/Commons/websites), and **0 missing logos**.

## 9 December 2026 — Egypt

- Added **Egypt (`EG`)** to `scripts/build-geography.mjs` (rebuilt `data/geography.json`: 168 territories, `continent: 'AF'`; national parties only as Egyptian law prohibits regional/sectarian parties) and added Egypt's national flag (red-white-black tricolor with golden Eagle of Saladin) to `web/flags.js`.
- Added **64 verified Egyptian political parties** to `data/world-parties.json` covering pre-2011, 2011–2013 revolution/post-revolution, and post-2013/2025–2026 eras:
  - **2025–2026 House of Representatives (15/15 parties, finalized Jan 2026) & 2025 Senate**: Nation's Future Party (`eg-nfp`, 231 House / 104 Senate), Homeland Defenders Party (`eg-hdp`, 91 / 44), National Front Party (`eg-natfront`, 70 / 22), Republican People's Party (`eg-rpp`, 28 / 10), Egyptian Social Democratic Party (`eg-esdp`, 12 / 5, SI & PA), New Wafd Party (`eg-wafd`, 12 / 2, LI & ALN), Justice Party (`eg-adl`, 11 / 4, LI & ALN), Reform and Development Party (`eg-rdp`, 11 / 4), Al-Nour Party (`eg-nour`, 6), Tagammu (`eg-tagammu`, 5 / 2), Egyptian Congress Party (`eg-congress`, 4 / 1), Egyptian Freedom Party (`eg-efp`, 2 / 1), Eradet Geel Party (`eg-eradet`, 2 / 1), Consciousness Party (`eg-wai`, 1), Conservative Party (`eg-conservative`, 1).
  - **All other parliaments (2005–2025)**: National Democratic Party (`eg-ndp`), Freedom and Justice Party (`eg-fjp`), Muslim Brotherhood (`eg-mb`), Free Egyptians Party (`eg-fep`, LI & ALN), Modern Egypt Party (`eg-mep`), Building and Development Party (`eg-bdp`), Al-Wasat Party (`eg-wasat`), Socialist Popular Alliance Party (`eg-spap`), Dignity Party / Karama (`eg-karama`), National Party of Egypt (`eg-npe`), Democratic Peace Party (`eg-dpp`), Egyptian Patriotic Movement (`eg-epm`), Egyptian Citizen Party (`eg-ecp`), Authenticity Party (`eg-authenticity`), My Homeland Egypt Party (`eg-misr-baladi`), Ghad El-Thawra Party (`eg-ghad-thawra`, LI & ALN), Civilization Party (`eg-civilization`), Union Party (`eg-union`), El-Ghad Party (`eg-elghad`), Democratic Generation Party (`eg-geel`), Social Justice Party (`eg-sjp`), Egyptian Islamic Labour Party (`eg-islamic-labour`), Egyptian Arab Socialist Party (`eg-easp`), Egyptian Reform Party (`eg-reform`), Freedom Egypt Party (`eg-freedom-egypt`), Equality and Development Party (`eg-eqdev`), Arab Egyptian Unity Party (`eg-aeup`), Arab Democratic Nasserist Party (`eg-adnp`), Revolutionary Guards Party (`eg-rev-guards`), Free Egyptian Building Party (`eg-febp`).
  - **All presidential candidate parties (2012, 2014, 2018, 2023), extraparliamentary, socialist, communist & international-affiliated parties**: Strong Egypt Party (`eg-strong-egypt`), Bread and Freedom Party (`eg-bread-freedom`), Beginning Party (`eg-beginning`), Egyptian Popular Current (`eg-popular-current`), Constitution Party / Al-Dostour (`eg-dostour`, LI & ALN), Egyptian Communist Party (`eg-ecp-comm`, IMCWP), Revolutionary Socialists (`eg-rs`, IST), Egyptian Socialist Party (`eg-esp`), Workers Democratic Party (`eg-wdp`), Workers and Peasants Party (`eg-wpp`), Egyptian Communist Workers Party (`eg-ecwp`), Egyptian Green Party (`eg-green`, Global Greens & AGF), Homeland Party (`eg-watan`), Egyptian Current Party (`eg-current`), Democratic Front Party (`eg-dfp`, LI), Liberal Socialists Party (`eg-ahrar`), Hizb ut-Tahrir (`eg-ht`), Sadat Democratic Party (`eg-sadat`), New Independent Party (`eg-new-ind`).
- Acquired **46 verified official party logos** from Wikipedia/Wikimedia Commons and generated **18 SVG monogram badges**, indexed in `data/logo-index.json`.

- Audited `List_of_political_parties_in_Egypt` (`List of currently active parties` — both represented and non-represented tables) and added the remaining **40 non-defunct Egyptian parties** (`data/world-parties.json`, bringing Egypt to **104 parties** total; skipping 4 verified defunct/dissolved entries: Democratic Jihad Party, Egypt Revival Party, Egyptian Umma Party, Liberal Egyptian Party), with **3 official Wikimedia logos** (`eg-spp`, `eg-virtue`, `eg-aup`) and **37 SVG monogram badges** indexed in `data/logo-index.json`.

## 9 December 2026 — Cross-border transnational party merging

- Expanded `web/transnational.js` so all genuine multi-country single parties/movements merge seamlessly across shared national borders into one contiguous area with a single centered marker:
  - **Middle East**: Syrian Social Nationalist Party (`SY` + `LB`), Arab Socialist Ba'ath Party (`SY` + `LB` + `JO` + `YE` + `PS`), Hizb ut-Tahrir (`SY` + `LB` + `JO` + `PS` + `IQ` + `KW` + `SA` + `YE` + `EG`), Muslim Brotherhood (`EG` + `SY`), Syriac Union Party (`SY` + `LB`), Kurdistan Democratic Party (`IQ` + `SY` + `LB`), Islamic Dawa Party (`IQ` + `BH`), Armenian Revolutionary Federation / Tashnag (`AM` + `AZ` + `LB`), Social Democrat Hunchakian Party (`AM` + `LB`), and Ramgavar (`AM` + `LB`).
  - **Ireland / UK**: Republican Sinn Féin, Irish Republican Socialist Party, Communist Party of Ireland, Éirígí, Fianna Fáil, Irish Freedom Party, RISE, Republican Network for Unity, Socialist Democracy, Socialist Workers Network, and National Party.
- Harmonized party colors across transnational Middle East branches in `data/world-parties.json` (`Ba'ath` `#007A3D`, `KDP` `#FFD600`, `Syriac Union` `#F57F17`, `Islamic Dawa` `#2E7D32`) so merged cross-border territories render as a uniform color.
- Added cross-border SSNP (`SY` + `LB`) test coverage to `tests/geography.test.mjs`.

## 9 December 2026 — Israel (26th Knesset, Eisenkot 38th Government, Joint List & ideology tags)

- Updated **Israel (`IL`)** in `data/world-parties.json` (35 parties) with final certified **27 October 2026 Israeli legislative election** results (5,691,426 valid votes) and the **38th Government of Israel (Eisenkot minority government)** formed December 2026:
  - Added **Joint List (`il-jointlist`, `Q18913555`)** with its official 2026 vector SVG logo (`Logo of the Joint List (Israel) 2026 (vector).svg`, `data/logo-index.json`), **11 seats** and **8.80%** (500,755 votes). Kept **Hadash (`il-hadash`, 5 seats)**, **Ta'al (`il-taal`, 3)**, and **Balad (`il-balad`, 3)** as constituent factions with `voteShare: null` on 2026 so the 8.80% share rests on the Joint List.
  - Updated government roles for the **Eisenkot 38th Government**: **Yashar (`il-yashar`)** `main-government` (27 seats after Dec 5 merger with 6 breakaway Bennett MKs; 16.05% / 21 elected); **The Democrats** (8, 6.44%), **Yisrael Beiteinu** (7, 5.93%), **United Torah Judaism** (7, 5.49% — Degel HaTorah 4 + Agudat Yisrael 3), and **Yesh Atid** (5) as `government`; **Ra'am** (8, 5.93%) and **Joint List** / **Hadash** / **Ta'al** as `support`; **Likud** (27, 20.51%) as `main-opposition`; **Otzma Yehudit** (7, 5.74%), **Shas** (6, 5.26%), **Religious Zionist Party** (6, 5.10%), **Balad** (3), and **Bennett 2026** (1) as `opposition`.
  - Audited and standardized ideology tags across all Israeli parties: tagged all anti-Zionist parties (`il-jointlist`, `il-hadash`, `il-balad`, `il-taal`, `il-maki`, `il-daam`, `il-raam`) with `"Anti-Zionism"`, Haredi non-Zionist parties (`il-utj`, `il-degel`, `il-agudat`, `il-haredipublic`) with `"Non-Zionism"` and `"Haredi Judaism"`, and Zionist parties (`il-yb`, `il-tzomet`, `il-fdi`, `il-amcha`) with `"Zionism"`.

## 9 December 2026 — Raster-wrapped SVG logo fixes & global low-contrast recoloring

- Extracted embedded PNG rasters out of all 3 raster-wrapped SVGs in `data/logos/` (`eg-esdp`, `eg-ndp`, `il-reservists`) and updated `data/logo-index.json` so `web/svg-sanitize.js` no longer strips their `<image>` content into blank SVGs.
- Fixed `mapSvgArtwork` and `mapRasterArtwork` in `web/logo-style.js` so that when a logo has no contrasting foreground colors (`!preserveMulticolor`), ALL low-contrast colors (`ratio(color, key) < 3` for SVG, `< 2.6` for raster) are recolored to contrasting ink (`#ffffff` / `#000000`) — fixing multi-shade same-family logos worldwide (such as Egyptian Communist Party `#740000` + `#ff0000` on `#B71C1C`) while still preserving genuine multicolor logos with contrasting elements.
- Added a regression test in `tests/logo-style.test.mjs`.

## 9 December 2026 — Parent ideology tag propagation across all catalogs

- Propagated missing parent ideology tags from sub-ideologies across all 5 party catalogs (`data/parties.json`, `data/world-parties.json`, `data/north-america-parties.json`, `data/territory-parties.json`, `data/curated-left.json`), updating **604 parties** with **744 parent tags** (`Nationalism +373`, `Socialism +119`, `Islamism +90`, `Fascism +27`, `Green politics +26`, `Marxism +24`, `Liberalism +19`, `Conservatism +17`, `Regionalism +12`, `Separatism +8`, `Zionism +7`, `Secularism +6`, `Anarchism +4`, `Monarchism +4`, `Environmentalism +3`, `Communism +3`, `Populism +1`, `Agrarianism +1`).

## 9 December 2026 — Latest national election cycle sorting & badges

- Updated `web/parties.js` and `web/app.js` so party list sorting (`Election result`) and party row badges always reflect the country's **latest national parliamentary election cycle** (within 366 days of the territory's newest national parliamentary election date, ignoring stale older-cycle or presidential percentages):
  - Current-cycle parties (whether ranked by latest `voteShare` or latest parliamentary `seats`, such as Egypt's 2025–2026 House of Representatives) always rank above historical-only parties; dissolved/historical parties (e.g. Egypt's 2012 FJP/EPM) no longer outrank current parliament parties or display stale 2012 percentages on the list card (full historical results remain in the party detail drawer).
  - When a current-cycle parliamentary party has seats without a published party-level vote share (e.g. Egypt 2025–2026), its row badge displays its current seat count (`231 seats`, `91 seats`, `70 seats`, etc.).

## 9 December 2026 — Iran

- Added **Iran (`IR`)** to `scripts/build-geography.mjs` (rebuilt `data/geography.json`: 169 territories, 44 subdivided countries) with **3 minimal regions**: `IR-0` (**Rest of Iran**), `IR-KR` (**Iranian Kurdistan** — Kurdistan, Kermanshah, West Azerbaijan, Ilam), and `IR-AZ` (**Iranian Azerbaijan** — East Azerbaijan, Ardabil, Zanjan), plus Iran's national flag in `web/flags.js`.
- Added **65 verified Iranian political parties** to `data/world-parties.json` covering:
  - **2024–2028 Islamic Consultative Assembly (290 seats) & 2020 Parliament**: Coalition Council of Islamic Revolution Forces (`ir-ccirf`, 106 seats / 221 in 2020), Front of Islamic Revolution Stability / Paydari (`ir-paydari`, 79), Voice of the Nation (`ir-von`, 43), Combatant Clergy Association (`ir-cca`, 13).
  - **Active Principlist & Reformist/Moderate parties**: Islamic Coalition Party (`ir-icp-motalefeh`), Society of Devotees (`ir-sdir`), Society of Seminary Teachers of Qom (`ir-sstq`), YEKTA Front (`ir-yekta`), Islamic Society of Engineers (`ir-ise`), Society of Pathseekers (`ir-spir`), Fada'iyan-e Islam (`ir-fadayeen`), Development and Justice Party (`ir-djp`), Progress and Justice Population (`ir-pjpii`), Zeynab Society (`ir-zeynab`), Association of Combatant Clerics (`ir-acc`), Executives of Construction (`ir-ecp`), Islamic Labour Party (`ir-ilp`), National Trust Party (`ir-ntp`), Union of Islamic Iran People Party (`ir-uiipp`), NEDA Party (`ir-neda`), Moderation and Development Party (`ir-mdp`), Democracy Party (`ir-democracy`), Islamic Iran Solidarity Party (`ir-iisp`), Will of the Iranian Nation Party (`ir-winp`), Worker House (`ir-worker-house`), Assembly of the Forces of Imam's Line (`ir-afil`).
  - **Banned Reformist & Outlawed Tolerated parties**: Islamic Iran Participation Front (`ir-iipf`), Mojahedin of the Islamic Revolution (`ir-miro`), The Green Path of Hope (`ir-green-path`), National Front of Iran (`ir-nf`), Iran Party (`ir-iran-party`), Party of the Iranian People (`ir-pip`), Pan-Iranist Party (`ir-pan-iranist`), Nation Party of Iran (`ir-nation`), Movement of Militant Muslims (`ir-mmm`), Council of Nationalist-Religious Activists (`ir-cnra`), Freedom Movement of Iran (`ir-fmi`).
  - **Exiled Opposition, Socialist, Communist & International-Affiliated parties**: Constitutionalist Party of Iran (`ir-cpi-ld`), Iran-Novin Party (`ir-novin`), Iranian Secular Democratic Party (`ir-isdp`), People's Mojahedin Organization / MEK (`ir-mek`), Left Party of Iran (`ir-left-party`), Green Party of Iran (`ir-green-exile`, Global Greens & APGF), Social Democratic and Laïc Party (`ir-sdlp`), Tudeh Party of Iran (`ir-tudeh`, IMCWP), Communist Party of Iran (`ir-cpi-comm`), CPI (MLM) (`ir-cpi-mlm`), Laborers' Party / Ranjbaran (`ir-ranjbaran`, ICOR), Labour Party / Toufan (`ir-toufan`, CIPOML), Worker-communist Party of Iran (`ir-wpi`), WPI–Hekmatist (`ir-wpi-hekmatist`), Iranian People's Fedai Guerrillas (`ir-ipfg`), Fedaian Majority (`ir-oipf-maj`), Fedaian Minority (`ir-fo-min`), Worker's Way (`ir-workers-way`), Socialist Workers' Party of Iran (`ir-swpi`, Fourth International).
  - **Strictly Regional Ethnic parties**: 7 Iranian Kurdistan (`IR-KR`) parties (`ir-pdki` [SI & PA], `ir-kpik` [SI & PA], `ir-komala-cpi`, `ir-komala-tk`, `ir-pak`, `ir-khabat`, `ir-pjak`) and 2 Iranian Azerbaijan (`IR-AZ`) parties (`ir-gamoh`, `ir-anro`).
- Acquired **45 verified official party logos** from EN/FA Wikipedia and Wikimedia Commons and generated **20 SVG monogram badges**, indexed in `data/logo-index.json`.

- Audited `List_of_political_parties_in_Iran` and added all **23 remaining non-defunct Iranian parties** (`data/world-parties.json`, bringing Iran to **88 parties** total) plus **3 additional minimal regional subdivisions** in `scripts/build-geography.mjs` (`IR-LO` Lorestan, `IR-GO` Golestan / Turkmensahra, `IR-FA` Fars — 6 minimal regions total for Iran, 0 mergeable regions):
  - **Principlist & Reformist other parties (15)**: `ir-iap`, `ir-isemp`, `ir-isa`, `ir-airl`, `ir-green-princ`, `ir-mtpii`, `ir-iifp`, `ir-aqssr`, `ir-iat`, `ir-iae`, `ir-iaims`, `ir-iaui`, `ir-awir`, `ir-ial`, `ir-ppr`.
  - **Regional ethnic & leftist exiled parties (8)**: `ir-kpik-rf` (`IR-KR`), `ir-sanlm` (`IR-AZ`), `ir-lorestan` (`IR-LO`), `ir-qashqai` (`IR-FA`), `ir-tsup` (`IR-GO`), `ir-tpcps` (`IR-GO`), `ir-oipfg-id`, `ir-oipfg-85`.
- Acquired **12 additional official Iranian party logos** from EN/FA Wikipedia and Wikimedia Commons (bringing Iran to **57 official logos** and **31 SVG monogram badges**, 0 missing).

## 9 December 2026 — Central Asia (Uzbekistan, Kyrgyzstan, Tajikistan, Turkmenistan, Kazakhstan)

- Added **Uzbekistan (`UZ`)**, **Kyrgyzstan (`KG`)**, **Tajikistan (`TJ`)**, and **Turkmenistan (`TM`)** to `scripts/build-geography.mjs` (rebuilt `data/geography.json`: **173 territories**, 45 subdivided countries) and added their national flags to `web/flags.js`.
  - **Tajikistan (`TJ`)** uses **2 minimal regions** (`TJ-0` Rest of Tajikistan, `TJ-GB` Gorno-Badakhshan Autonomous Region) for the strictly regional Pamiri party **Lali Badakhshan** (`tj-lali-badakhshan`). `UZ`, `KG`, and `TM` have no strictly regional national-election parties and remain unsplit.
- Added **55 verified Central Asian parties** to `data/world-parties.json` (supplementing the 13 existing Kazakhstan parties in `data/parties.json` for **68 Central Asian parties** total):
  - **Uzbekistan (10)**: 2024 Legislative Chamber (150 seats) — `uz-uzlidep` (New Uzbekistan Party / UzLiDeP, 64 seats, 34.75%), `uz-milliy` (29, 18.82%), `uz-adolat` (21, 16.20%), `uz-xdp` (20, 17.11%), `uz-epu` (16, 13.12%); plus outlawed/opposition/socialist/communist/international parties `uz-erk`, `uz-birlik`, `uz-haqiqat`, `uz-ht` (Hizb ut-Tahrir, cross-border transnational), `uz-cpu`.
  - **Tajikistan (10)**: 2025 Assembly of Representatives (63 seats) — `tj-pdpt` (49 seats, 52.45%), `tj-apt` (7, 21.25%), `tj-pert` (5, 12.82%), `tj-spt` (1, 5.34%), `tj-dpt` (1, 5.11%), `tj-cpt` (0, 1.93%, IMCWP); plus `tj-sdp`, `tj-irpt` (banned), `tj-justice`, and strictly regional `tj-lali-badakhshan` (`TJ-GB`).
  - **Turkmenistan (6)**: 2023 Assembly (125 seats) — `tm-dpt` (65 seats), `tm-apt` (24), `tm-pie` (18); plus outlawed/exiled `tm-rpm`, `tm-agzybirlik`, `tm-cpt`.
  - **Kyrgyzstan (25)**: 2025 & 2021 Supreme Council (90 seats) factions and parties — `kg-mekenchil` (19), `kg-ata-jurt-kg` (18), `kg-eldik` (18), `kg-alatoo` (15), `kg-adilet` (14), `kg-yntymak` (3 / 2.72% in 2025; 9 / 11.01% in 2021), `kg-ishenim`, `kg-alliance`, `kg-butun`, `kg-yman-nuru`, `kg-sdk` (SI/PA), `kg-ata-meken` (SI), `kg-pck` (IMCWP), `kg-cpk`, `kg-el-umutu`, `kg-azattyk`, `kg-respublika`, `kg-ar-namys`, `kg-birimdik`, `kg-kyrgyzstan`, `kg-onuguu`, `kg-ata-zhurt`, `kg-green` (Global Greens), `kg-dmk`, `kg-ht` (Hizb ut-Tahrir).
  - **Kazakhstan (+4 supplemental)**: `kz-amanat` (ruling party, 62 seats, 53.90% in 2023 Mazhilis), `kz-cpk` (IMCWP), `kz-dpk`, `kz-ht` (Hizb ut-Tahrir).
- Acquired **39 verified official party logos** from EN/RU Wikipedia and Wikimedia Commons (reverted 3 generic flag/Comintern false positives to monograms) and generated **16 SVG monogram badges**, indexed in `data/logo-index.json`.
- Audited all five Central Asian Wikipedia `List_of_political_parties_in_*` articles (`Kazakhstan`, `Kyrgyzstan`, `Tajikistan`, `Turkmenistan`, `Uzbekistan`) and added all **26 remaining non-defunct parties** to `data/world-parties.json` (bringing Central Asia to **94 parties** total):
  - **Kazakhstan (+3)**: `kz-alash` (Alash National Freedom Party), `kz-spk` (Socialist Party of Kazakhstan), `kz-koshe` (Köşe Party).
  - **Kyrgyzstan (+19)**: `kg-afghans`, `kg-agrarian-labor`, `kg-agrarian`, `kg-akshumkar`, `kg-asaba`, `kg-beren`, `kg-womens`, `kg-erkin`, `kg-justice`, `kg-kyrk-choro`, `kg-salvation`, `kg-mutual-help`, `kg-my-country`, `kg-my-homeland`, `kg-national-unity`, `kg-peasant`, `kg-peoples`, `kg-republican`, `kg-udf`.
  - **Tajikistan (+4)**: `tj-ht` (Hizb ut-Tahrir, cross-border transnational), `tj-freethinkers`, `tj-reforms-dev`, `tj-acam`.
  - **Turkmenistan (+0)** & **Uzbekistan (+0)**: all non-defunct parties were already present.
  - Acquired **5 additional official logos** (`kz-koshe`, `kg-afghans`, `kg-kyrk-choro`, `kg-my-homeland`, `tj-ht`) and generated **21 SVG monogram badges**.
- Enriched Central Asian logo coverage across EN/RU/KK/KY/UZ/TG/TK Wikipedias, Wikidata, and Wikimedia Commons, adding **7 additional official logos** (`kz-alga`, `kz-qsq`, `kz-el-t-reg`, `kz-alash`, `uz-cpu`, `kg-azattyk`, `kg-akshumkar`; bringing Central Asia to **61 official logos** and **33 SVG monogram badges** across 94 parties, 0 missing).

## 9 December 2026 — North Africa & Maghreb (Morocco, Western Sahara, Algeria, Tunisia, Libya, Sudan, Mauritania)

- Added **Morocco (`MA`)**, **Western Sahara (`EH`)**, **Algeria (`DZ`)**, **Tunisia (`TN`)**, **Libya (`LY`)**, **Sudan (`SD`)**, and **Mauritania (`MR`)** to `scripts/build-geography.mjs` (rebuilt `data/geography.json`: **180 territories**, alongside existing **Egypt `EG`**) and added all 7 national flags to `web/flags.js`.
  - Minimal regional subdivisions: **Algeria (`DZ`)** uses 2 minimal regions (`DZ-0` Rest of Algeria, `DZ-KB` Kabylia for strictly regional `dz-mak`), and **Sudan (`SD`)** uses 3 minimal regions (`SD-0` Rest of Sudan, `SD-NO` Northern State / Nubia for `sd-nfl`, `SD-ES` Eastern Sudan for `sd-beja`). `MA`, `EH`, `TN`, `LY`, and `MR` remain unsplit.
- Added **146 verified North African parties** to `data/world-parties.json` (plus Egypt's 104 existing parties = **250 North African parties** total), covering current & previous parliaments, pre- and post-Arab Spring parties, extraparliamentary, socialist, communist, and internationally affiliated parties:
  - **Morocco (26)**: 2026 & 2021 House of Representatives (395 seats) — `ma-pam` (97), `ma-rni` (66), `ma-istiqlal` (65, CDI), `ma-pjd` (54), `ma-mp` (29, LI), `ma-usfp` (26, SI/PA), `ma-pps` (19), `ma-uc` (17, LI), `ma-mds` (8), `ma-fgd` (8), `ma-psu`, `ma-ffd` (2), `ma-insaf` (2), `ma-pnd-new` (1), `ma-pud` (1); plus `ma-annahj` (ICOR), `ma-pml`, `ma-pe`, `ma-pvd`, `ma-pedd` (Global Greens), `ma-pdi`, `ma-prv`, `ma-pljs`, `ma-umd`, `ma-izigzawen`, `ma-ht`.
  - **Western Sahara (1)**: `eh-polisario` (Polisario Front, SI).
  - **Algeria (31)**: 2026 & 2021 People's National Assembly (407 seats) — `dz-fln` (91, 17.57%), `dz-rnd` (74, 15.31%, CDI), `dz-fm` (56, 12.50%), `dz-msp` (43, 10.30%, Muslim Brotherhood), `dz-elbina` (40, 8.98%), `dz-pvp` (16, 5.29%), `dz-ffs` (12, 2.29%, SI/PA), `dz-pfj` (6), `dz-plj` (6), `dz-pd` (5), `dz-fjd` (4), `dz-rcd` (4), `dz-taj` (3), `dz-pt` (3), `dz-jj` (3), `dz-mri` (2), `dz-fan` (1), `dz-anr` (1), `dz-fbg` (1), `dz-fna` (1), `dz-fcl` (1), `dz-pra` (1), `dz-pund` (1); plus `dz-pads` (IMCWP), `dz-pst` (Fourth International), `dz-mds`, `dz-mpa`, `dz-fis`, `dz-baath`, `dz-ht`, and strictly regional `dz-mak` (`DZ-KB`).
  - **Tunisia (32)**: 2022–23 & 2019 ARP + pre- and post-Arab Spring — `tn-peoples` (11 seats in 2022–23), `tn-ennahda`, `tn-qalb`, `tn-attayar`, `tn-karama`, `tn-pdl`, `tn-tahya`, `tn-machrouu`, `tn-errahma`, `tn-upr`, `tn-badil`, `tn-nidaa`, `tn-afek` (LI), `tn-fp`, `tn-mahabba`, `tn-farmers`, `tn-ettakatol` (SI/PA), `tn-cpr`, `tn-pr`, `tn-almassar`, `tn-mds`, `tn-pup`, `tn-psl`, `tn-udu`, `tn-rcd` (pre-Arab Spring ruling party, dissolved 2011), `tn-pt` (CIPOML), `tn-watad` (IMCWP), `tn-ps`, `tn-baath`, `tn-pvp` (Global Greens), `tn-pirate` (PPI), `tn-ht`.
  - **Libya (17)**: Post-Arab Spring 2012 GNC & active + pre-Arab Spring — `ly-nfa`, `ly-jcp` (Muslim Brotherhood), `ly-nfp`, `ly-ufh`, `ly-ncp`, `ly-npdw`, `ly-homeland`, `ly-prd`, `ly-democratic`, `ly-ihya`, `ly-pfll`, `ly-lpnm`, `ly-libu`, `ly-asu` (dissolved), `ly-nfsl` (dissolved), `ly-baath`, `ly-lcp` (dissolved).
  - **Sudan (18)**: Pre- and post-2019 Revolution — `sd-ncp` (dissolved 2019), `sd-umma` (LI), `sd-dup`, `sd-scop`, `sd-pcp`, `sd-scp` (IMCWP), `sd-splmn`, `sd-baath`, `sd-baath-iq`, `sd-baath-sy`, `sd-liberal` (LI), `sd-binaa`, `sd-umma-rr`, `sd-ssdu`, `sd-ssu` (dissolved), `sd-ht`, and strictly regional `sd-nfl` (`SD-NO`) & `sd-beja` (`SD-ES`).
  - **Mauritania (21)**: 2023 National Assembly (176 seats) — `mr-insaf` (107, 35.25%), `mr-tewassoul` (11, 10.24%, Muslim Brotherhood), `mr-udp` (10), `mr-and` (6), `mr-islah` (6), `mr-karama` (5), `mr-nida` (5), `mr-rag` (4), `mr-ajdmr` (4), `mr-frud` (4), `mr-hatem` (3), `mr-hiwar` (3), `mr-vadila` (3), `mr-sawab` (1), `mr-rdp` (1), `mr-mcc` (1), `mr-pmf` (1); plus `mr-ufp` (PA), `mr-rfd` (SI), `mr-app`, `mr-prdr`.
- Acquired **107 verified official party logos** from EN/FR/AR Wikipedia and Wikimedia Commons and generated **39 SVG monogram badges**, indexed in `data/logo-index.json`.
- Audited all North African Wikipedia `List_of_political_parties_in_*` articles (`Morocco`, `Algeria`, `Tunisia`, `Libya`, `Sudan`, `Mauritania`; Egypt already audited earlier) and added all **117 remaining non-defunct parties** to `data/world-parties.json` (`MA +8`, `DZ +7`, `TN +33`, `LY +49`, `SD +9`, `MR +11`, bringing North Africa to **367 parties** total including Egypt), acquiring **20 additional official logos** and **97 SVG monogram badges**.

## 9 December 2026 — Full 21-country Arab world audit

- Audited all **741 parties** across all **21 Arab countries** in PartyMapper (`SA`, `AE`, `OM`, `KW`, `QA`, `BH`, `YE`, `JO`, `PS`, `IQ`, `LB`, `SY`, `EG`, `MA`, `EH`, `DZ`, `TN`, `LY`, `SD`, `MR`, `KM`):
  - Verified **0** missing logo entries, **0** missing logo files on disk, **0** duplicate party names, **0** dissolved parties with active government/opposition roles, and **0** seated parliamentary parties marked extraparliamentary.
  - Unwrapped all **4 remaining raster-wrapped SVGs** (`sa-hh`, `bh-nlfb`, `ps-dflp`, `dz-pln`) into clean PNG/JPG files so `svg-sanitize.js` never strips their embedded images (now **0** raster-wrapped SVGs across all 21 Arab countries).
  - Batch-enriched via Wikidata (`wbgetentities`): added **48 missing official party websites** (`P856`), **2 missing founding years** (`P571`), and **5 additional official party logos** (`dz-rcd`, `dz-pads`, `tn-nidaa`, `sd-ncp`, `mr-tewassoul`, bringing Arab world official logos to **402 / 741**).
  - Propagated all **14 remaining missing parent ideology tags** (now **0** missing parent tags across all 741 Arab parties).
  - Added North African Ba'ath Party branches (`dz-baath`, `tn-baath`, `ly-baath`, `sd-baath`, `sd-baath-iq`, `sd-baath-sy`, `mr-sawab`) to `web/transnational.js` so cross-border Ba'ath branches merge across adjacent Arab borders.

## 9 December 2026 — China, North Korea, and Mongolia

- Added **China (`CN`)**, **North Korea (`KP`)**, and **Mongolia (`MN`)** to `scripts/build-geography.mjs` (rebuilt `data/geography.json`: **183 territories**) and added their national flags to `web/flags.js`.
  - **China (`CN`)** uses **4 minimal regions**: `CN-0` (Rest of China), `CN-XZ` (Tibet, for strictly regional exiled parties `cn-ndpt`, `cn-tyc`), `CN-XJ` (Xinjiang, for `cn-wuc`), and `CN-SH` (Shanghai, for `cn-snp`). `KP` and `MN` remain unsplit.
- Added **58 verified parties** to `data/world-parties.json`:
  - **China (20)**: 14th National People's Congress (2,980 seats) — `cn-ccp` (CCP, 2,091 seats, `main-government`, IMCWP) plus all 8 legal democratic parties (`cn-jiusan` 63, `cn-capd` 58, `cn-cdl` 57, `cn-cndca` 57, `cn-cpwdp` 54, `cn-rcck` 44, `cn-czgp` 38, `cn-tdsl` 13); plus banned/exiled parties `cn-dpc`, `cn-uocn`, `cn-ndpc`, `cn-mcpc`, `cn-zhixian`, `cn-sdpc`, `cn-fdc`, and regional exiled organizations `cn-snp` (`CN-SH`), `cn-ndpt` (`CN-XZ`), `cn-tyc` (`CN-XZ`), `cn-wuc` (`CN-XJ`).
  - **North Korea (9)**: Supreme People's Assembly (687 seats) — `kp-wpk` (Workers' Party of Korea, 607 seats, `main-government`, IMCWP), `kp-ksdp` (50), `kp-chongu` (22), `kp-chongryon` (5); plus all 5 exiled/underground opposition groups from Wikipedia (`kp-free-joseon`, `kp-nkplf`, `kp-ffnk`, `kp-nkfc`, `kp-new-joseon`).
  - **Mongolia (30)**: 2024 State Great Khural (126 seats) — `mn-mpp` (68 seats, 35.01%, `main-government`, SI/PA), `mn-dp` (42, 30.13%, IDU), `mn-hun` (8, 10.38%), `mn-nc` (4, 5.17%), `mn-iznn` (4, 5.02%, Global Greens); previous parliament `mn-mprp` (dissolved 2021); plus all 24 locally represented and registered extra-parliamentary parties (`mn-trp`, `mn-cmp`, `mn-rep`, `mn-cup`, `mn-ppp`, `mn-gdcup`, `mn-motherland`, `mn-liberte`, `mn-pmgp`, `mn-fmpp`, `mn-mldp`, `mn-upp`, `mn-msdp`, `mn-mcp`, `mn-fip`, `mn-mtup`, `mn-dpp`, `mn-mdmp`, `mn-iup`, `mn-wmp`, `mn-ghp`, `mn-gadp`, `mn-mmp`, `mn-libertarian`).
- Acquired **29 verified official party logos** (including `cn-ndpc`, `kp-free-joseon`, `mn-mldp`; reverted 2 building photos to monograms) and generated **30 SVG monogram badges** across 59 CN/KP/MN parties, indexed in `data/logo-index.json`.

## 9 December 2026 — Hong Kong and Macau (separate territories)

- Added **Hong Kong (`HK`)** and **Macau (`MO`)** as separate selectable territories (`point: true`) in `scripts/build-geography.mjs` (rebuilt `data/geography.json`: **185 territories**) and added both SAR flags to `web/flags.js`.
- Added **67 verified parties** to `data/world-parties.json`:
  - **Hong Kong (44)**: 8th LegCo (Dec 2025, 90 seats) & 7th LegCo (2021) — `hk-dab` (20, 33.88%, `main-government`), `hk-bpa` (8), `hk-ftu` (7, 20.39%), `hk-lp` (4), `hk-few` (4), `hk-npp` (3, 11.52%), `hk-kwnd` (3), `hk-flu` (2), `hk-pp` (1), `hk-ntas` (1), `hk-rt` (1), `hk-cf` (1), `hk-third-side`, `hk-nphk`, `hk-ncf`; all parties that sat in LegCo since 2012 & major recently dissolved/banned parties — `hk-dp` (dissolved Dec 2025, LI), `hk-cp` (dissolved May 2023), `hk-lsd` (dissolved Jun 2025), `hk-labour`, `hk-ppower` (dissolved Nov 2025), `hk-neo` (dissolved Jun 2021), `hk-nwsc`, `hk-adpl`, `hk-demosisto` (dissolved Jun 2020), `hk-civic-passion` (dissolved Sep 2021), `hk-youngspiration`, `hk-dem-groundwork`, `hk-hkfirst`, `hk-prof-commons`, `hk-ptuhk` (dissolved Sep 2021), `hk-hkctu` (dissolved Oct 2021), `hk-land-justice`, `hk-hknp` (banned Sep 2018), `hk-hki`, `hk-hkip`; plus `hk-path`, `hk-bauhinia`, `hk-socialist-action` (ISA), `hk-rcpc` (Fourth International), `hk-april-fifth`, `hk-green`, `hk-hktuc`, `hk-civic-assoc`, `hk-chinese-reform`.
  - **Macau (23)**: 8th Legislative Assembly (Sep 2025, 33 seats) — `mo-ne` (New Hope, 3 seats, 26.73%, `opposition`), `mo-acum` (3, 18.16%, `main-government`), `mo-faom` (2, 16.91%), `mo-guna` (2, 13.41%), `mo-umg` (2, 13.23%), `mo-agmm` (2, 11.56%), plus functional constituency lists (`mo-omkc` 4, `mo-omcy` 3, `mo-ecsua` 2, `mo-cccae` 1, `mo-apsse` 1); previous AL & pro-democracy/extraparliamentary associations (`mo-synergy`, `mo-nma`, `mo-ac`, `mo-numd`, `mo-pm`, `mo-civico`, `mo-mac`, `mo-ada`, `mo-dsa`, `mo-apdc`, `mo-ideals`, `mo-wmf`).
- Acquired **50 verified official party logos** (reverted 1 portrait to monogram and added `hk-lsd` logo) and generated **17 SVG monogram badges**, indexed in `data/logo-index.json`.
- Audited `List_of_political_parties_in_Hong_Kong` and `List_of_political_parties_in_Macau` and added all **49 remaining non-defunct parties/groups** (`HK +44`, `MO +5`, bringing Hong Kong to **88 parties** and Macau to **28 parties**), acquiring **12 additional official logos** and **37 SVG monogram badges**.
- Enriched Hong Kong/Macau logo coverage across EN/ZH/YUE Wikipedias and Commons, adding **8 additional verified official logos** (`hk-lsd`, `hk-dem-groundwork`, `hk-land-justice`, `hk-cysrc`, `hk-synergy-k`, `hk-hkro`, `hk-twdp`, `hk-rtpl`; bringing HK+MO to **69 official logos** and **47 SVG monograms** across 116 parties, 0 missing).

## 9 December 2026 — Vietnam, Laos, and Cambodia

- Added **Vietnam (`VN`)**, **Laos (`LA`)**, and **Cambodia (`KH`)** to `scripts/build-geography.mjs` (rebuilt `data/geography.json`: **188 territories**) and added all 3 national flags to `web/flags.js`. All 3 countries have national-only party systems and remain unsplit.
- Added **43 verified parties** to `data/world-parties.json`:
  - **Vietnam (7)**: 2026 National Assembly (500 seats) — `vn-cpv` (Communist Party of Vietnam, 482 seats, `main-government`, IMCWP); plus all 6 banned/exiled opposition parties (`vn-viettan`, `vn-vnqdd`, `vn-dvqdd`, `vn-bloc8406`, `vn-pap`, `vn-vpp`).
  - **Laos (3)**: 2026 National Assembly (175 seats) — `la-lprp` (Lao People's Revolutionary Party, 169 seats, `main-government`, IMCWP); plus exiled opposition (`la-lsp`, `la-rlge`).
  - **Cambodia (33)**: 2023 National Assembly (125 seats) & 2024 Senate (62 seats) — `kh-cpp` (120 seats, 82.30%, `main-government`, CDI), `kh-funcinpec` (5, 9.22%, `opposition`), `kh-kwp` (3 Senate seats, `opposition`); banned/dissolved `kh-cnrp` (LI) and `kh-candlelight` (LI); plus all 28 active minor/extraparliamentary parties from Wikipedia (`kh-knup`, `kh-cyp`, `kh-dharmacracy`, `kh-cipdp`, `kh-kapp`, `kh-kup`, `kh-gdp`, `kh-kedp`, `kh-eckp`, `kh-cnp`, `kh-wfw`, `kh-kcp`, `kh-bsdp`, `kh-cnlp`, `kh-dpp`, `kh-clp`, `kh-crp`, `kh-drp`, `kh-knp`, `kh-kpp`, `kh-krp`, `kh-ksp`, `kh-ldp`, `kh-rkp`, `kh-sjp`, `kh-upc`, `kh-ngp`, `kh-npp`).
- Acquired **25 verified official party logos** (7/7 in Vietnam, 1 in Laos, 17 in Cambodia including `kh-dpp` `DP_logo_2025.jpg`) and generated **18 SVG monogram badges**, indexed in `data/logo-index.json`.
- Added **Kuomintang (`cn-kmt`)** as selectable in China (`CN`) and **Chinese Communist Party (`tw-ccp`)** as selectable in Taiwan (`TW`), reusing their official SVG logos and linking both cross-strait pairs in `web/transnational.js`.
- Added **Workers' Party of Korea (`kr-wpk`)** as selectable in South Korea (`KR`), reusing its official SVG emblem (`WPK_symbol.svg`) and linking `kp-wpk`/`kr-wpk` in `web/transnational.js` so selecting WPK in both Koreas merges the peninsula into one contiguous area.
- Fixed ES module cache-busting in `scripts/build-pages.mjs` (stamping `?v=<buildVersion>` on all relative `.js` imports inside `dist/web/*.js`) so Cloudflare Pages deploys never mix freshly loaded `world-parties.json` with a stale cached `transnational.js`; also stamped explicit `transnationalId` on `kp-wpk`/`kr-wpk`, `tw-kmt`/`cn-kmt`, and `cn-ccp`/`tw-ccp`, added a `NAME_GROUPS` fallback for WPK, and added a `KP`+`KR` cross-border merge assertion to `tests/geography.test.mjs`.

## 14 December 2026 — Ukraine unsplit (no regionality)

- Removed the `UA` oblast subdivision block (`UA-0`, `UA-21`, `UA-32`, `UA-63`) from `scripts/build-geography.mjs` and rebuilt `data/geography.json` so Ukraine (`UA`) is a single unsplit national territory.
- Removed local-only `epm-ua-kernes` (Kernes Bloc — Successful Kharkiv) from `data/parties.json` and cleared `regions: []` on `ua-bila-tserkva-razom` and `ua-party-of-hungarians-of-ukraine-kmksz` (both national parties).

## 14 December 2026 — Afghanistan

- Added **Afghanistan (`AF`)** to `scripts/build-geography.mjs` (rebuilt `data/geography.json`: **189 territories**, unsplit national territory) and added the Afghanistan flag to `web/flags.js`.
- Added **47 verified parties/movements** to `data/world-parties.json`:
  - **Ruling movement**: `af-taliban` (Taliban / Islamic Emirate of Afghanistan, `main-government`).
  - **Active anti-Taliban resistance fronts**: `af-nrf` (National Resistance Front of Afghanistan), `af-aff` (Afghanistan Freedom Front).
  - **Major & minor Islamic Republic / 2010 & 2018 Wolesi Jirga parties (banned Aug 2023 / exiled)**: `af-jamiat`, `af-hig`, `af-hik`, `af-wahdat`, `af-piupa`, `af-niupa`, `af-junbish`, `af-dawah`, `af-harakat`, `af-nifa`, `af-mellat`, `af-basej`, `af-ncpa`, `af-haq`, `af-rpa`, `af-nspa`, `af-nap`, `af-nsma`, `af-nma`, `af-inrma`, `af-nca`, `af-nfa`, `af-hezbollah`, `af-anlf`, `af-unit`, plus transnational banned `af-hut` (Hizb ut-Tahrir, linked via `transnational:hizb-ut-tahrir`).
  - **Socialist parties (10)**: `af-watan`, `af-nupa`, `af-spa`, `af-psdp`, `af-pdpa-prog`, `af-rawa`, `af-appfa`, `af-toa`, `af-otfa`, `af-fedaian`.
  - **Communist / Maoist / Marxist–Leninist parties (8)**: `af-cmpa` (ICL), `af-alo`, `af-mloa` (ICOR), `af-sama`, `af-rtsa`, `af-settam`, `af-pdpa`, `af-shola`.
- Acquired **26 verified official logos** (unwrapping 3 raster-wrapped SVGs for `af-nrf`, `af-rpa`, `af-nspa`) and generated **21 SVG monogram badges**, indexed in `data/logo-index.json`.
- Updated `Election result` sorting in `web/parties.js` so that in countries without a multi-party parliament or under autocratic/monarchical rule where the ruling group holds `governmentRole: "main-government"` without parliamentary election results (e.g., Taliban in Afghanistan, HTS in Syria, Polisario in Western Sahara, or Gulf monarchies without parliamentary seats), the ruling party/group is pinned at the top of the list.
- Added selectable ruling royal houses / Holy See (`main-government`, pinned at #1 on top) with official SVG emblems for all absolute monarchies where parties are banned/disallowed: **House of Saud** (`SA`), **House of Nahyan** & **House of Maktoum** (`AE`), **House of Thani** (`QA`), **House of Busaid** (`OM`), **House of Bolkiah** (`BN`), **House of Sabah** (`KW`), **House of Khalifa** (`BH`), and **Holy See** (`VA`); demoted non-partisan assembly placeholders to `government` so each royal house sits at #1.
- Updated `af-taliban`: changed abbreviation from `IEA` to `Taliban`, set party color to `#FFFFFF` (white), and updated its SVG emblem to a transparent-background black Shahada (`viewBox="0 0 1000 500"`) so Afghanistan renders white with the black Shahada symbol on top.

## 14 December 2026 — Myanmar, Nepal, Bhutan, and Sri Lanka

- Added **Myanmar (`MM`)**, **Nepal (`NP`)**, **Bhutan (`BT`)**, and **Sri Lanka (`LK`)** to `scripts/build-geography.mjs` (rebuilt `data/geography.json`: **193 territories**, all unsplit) and added all 4 national flags to `web/flags.js`.
- Added **80 verified parties** to `data/world-parties.json` (74 enriched with Wikidata QIDs):
  - **Bhutan (10)**: 2023–24 National Assembly (47 seats) — `bt-pdp` (30 seats, 54.98%, `main-government`), `bt-btp` (17, 45.02%, `main-opposition`); previous parliament & primary-round parties (`bt-dnt`, `bt-dpt`, `bt-dtt`, `bt-bkp`); banned/exiled parties (`bt-cpb-mlm`, `bt-bpp`, `bt-dnc`, `bt-bndp`).
  - **Sri Lanka (26)**: 2024 Parliament (225 seats) — `lk-npp` (159 seats, 61.56%, `main-government`), `lk-sjb` (40, 17.66%, `main-opposition`), `lk-itak` (8, 2.31%), `lk-ndf` (5, 4.49%), `lk-slpp` (3, 3.14%), `lk-slmc` (3, 0.78%), `lk-sb` (1, 1.60%), `lk-unp` (1, 0.59%, IDU), `lk-dtna` (1, 0.59%), `lk-actc` (1, 0.36%), `lk-acmc` (1, 0.30%), `lk-sllp` (1, 0.16%); plus `lk-jvp` (IMCWP), `lk-slfp`, `lk-cpsl` (IMCWP), `lk-lssp`, `lk-fsp`, `lk-nssp` (Fourth International), `lk-sep` (ICFI), `lk-usp` (CWI), `lk-ccp-maoist`, `lk-epdp`, `lk-cwc`, `lk-mep`, `lk-tmvp`, `lk-lpsl` (LI).
  - **Nepal (22)**: March 2026 House of Representatives (275 seats) — `np-rsp` (182 seats, 47.84%, `main-government`), `np-nc` (38, 16.24%, `main-opposition`, SI/PA), `np-uml` (25, 13.44%, IMCWP), `np-ncp` (17, 7.49%), `np-ssp` (7, 3.56%), `np-rpp` (5, 3.05%, IDU); previous parliament (2022) & extraparliamentary/left parties (`np-maoist`, `np-us`, `np-jsp`, `np-janamat`, `np-lsp`, `np-nup`, `np-nwpp`, `np-rjm`, `np-cpn-masal` [ICOR], `np-cpn-rev` [ICOR], `np-cpn-biplav`, `np-cpn-ml`, `np-ajp`, `np-bibeksheel`, `np-nsp`, `np-green` [Global Greens]).
  - **Myanmar (22)**: Dec 2025–Jan 2026 Pyidaungsu Hluttaw — `mm-usdp` (339 elected seats, `main-government`); banned/exiled opposition (`mm-nld`, `mm-nug`, `mm-cpb`); ethnic, democratic, and socialist parties (`mm-snld`, `mm-anp`, `mm-sndp`, `mm-pno`, `mm-tnp`, `mm-mup`, `mm-kspp`, `mm-zcd`, `mm-cnld`, `mm-kysdp`, `mm-nup`, `mm-ppp`, `mm-pp`, `mm-dpns` [PA], `mm-kpp`, `mm-wnp`, `mm-ndf` [LI], `mm-ald`).
- Acquired **55 verified official party logos** from Wikipedia/Wikimedia Commons and generated **25 SVG monogram badges**, indexed in `data/logo-index.json`.
- Audited all 5 Wikipedia `List_of_political_parties_in_*` articles (`Afghanistan`, `Bhutan`, `Sri_Lanka`, `Nepal`, `Myanmar`) and added **161 remaining non-defunct parties** (`AF +10` → 57 total, `BT +8` → 18 total, `LK +50` → 76 total, `NP +38` → 60 total, `MM +55` → 77 total), enriching **115 Wikidata QIDs**, **67 founding years**, **10 websites**, **95 official logos**, and **66 SVG monogram badges** (indexed in `data/logo-index.json`).
- Ran a deep Wikipedia & Commons enrichment pass across EN and native-language Wikipedias (`fa`, `ps`, `my`, `ne`, `si`, `ta`), resolving **34 dedicated Wikipedia pages** (replacing redlinks/generic list links), **12 additional Wikidata QIDs**, and **26 additional verified official party logos** (including `lk-unp`, `lk-sjb`, `lk-ndf`, `lk-sb`, `lk-acmc`, `lk-sllp`, `lk-nssp`, `lk-usp`, `lk-tmvp`, `lk-lpsl`, `np-ajp`, `mm-nug`, `mm-anp`, `mm-kpp`, `af-moderation-party-of-afghanistan`, and 11 Nepali/Myanmar party emblems), bringing the 5-country total to **202 official logos** and **86 SVG monograms** across 288 parties (0 missing).

## 14 December 2026 — Pakistan

- Added **Pakistan (`PK`)** to `scripts/build-geography.mjs` (rebuilt `data/geography.json`: **194 territories**, unsplit national territory) and added the Pakistan flag to `web/flags.js`.
- Added **53 verified parties** to `data/world-parties.json` (**53/53** Wikidata QIDs, **53/53** dedicated Wikipedia pages):
  - **16th National Assembly (2024, 336 seats)**: `pk-pmln` (125 seats, 23.64%, `main-government`), `pk-pti` (93 general seats, 31.17%, `main-opposition`), `pk-ppp` (74, 13.92%, `government`, SI/PA), `pk-mqmp` (22, 1.87%, `government`), `pk-juif` (10, 3.70%), `pk-pmlq` (5, 0.87%), `pk-ipp` (4, 1.11%), `pk-pmlz` (1), `pk-bnpm` (1), `pk-pkmap` (1), `pk-bap` (1), `pk-np` (1), `pk-mwm` (1), plus `pk-sic`.
  - **15th National Assembly (2018) & largest extraparliamentary parties**: `pk-tlp` (4.88%), `pk-ji` (2.26%), `pk-gda` (1.98%), `pk-anp` (1.04%, SI), `pk-aml`, `pk-jwp`, `pk-pmlf`, `pk-qwp`, `pk-ptip`, `pk-ndm`, `pk-awaam`, `pk-pat`, `pk-pmml`, `pk-jup`, `pk-juis`, `pk-mqmh`, `pk-greens` (Global Greens), plus banned transnational `pk-hut` (Hizb ut-Tahrir, linked via `transnational:hizb-ut-tahrir`).
  - **10 largest socialist parties**: `pk-awp`, `pk-hkp`, `pk-pppsb`, `pk-at`, `pk-sup`, `pk-stpp`, `pk-bpp`, `pk-hdp`, `pk-psp`, `pk-bnpa`.
  - **11 communist / Marxist parties**: `pk-cpp` (IMCWP), `pk-pmkp` (ICOR), `pk-cmkp`, `pk-mkp`, `pk-lpp` (Fourth International), `pk-struggle` (RCI), `pk-smp` (ISA), `pk-cpp-thaheem`, `pk-nwp`, `pk-wpp`, `pk-ldf`.
- Acquired **48 verified official party logos** from Wikipedia/Wikimedia Commons and generated **5 SVG monogram badges**, indexed in `data/logo-index.json`.
- Audited `List_of_political_parties_in_Pakistan` and added all **26 remaining non-defunct parties** (bringing Pakistan to **79 total parties**, **79/79** Wikidata QIDs & dedicated Wikipedia pages, **10** additional websites, **11** founding years, **71 official logos**, and **8 SVG monogram badges**).
- Added **6 minimal regions** for Pakistan (`PK`) in `scripts/build-geography.mjs` (rebuilt `data/geography.json`): `PK-PB` (Punjab & Islamabad), `PK-SD` (Sindh), `PK-KP` (Khyber Pakhtunkhwa, incl. former FATA), `PK-BA` (Balochistan), `PK-JK` (Azad Jammu and Kashmir), and `PK-GB` (Gilgit-Baltistan), and assigned exact ISO 3166-2 `regions` codes to all **25 strictly regional/provincial Pakistani parties** in `data/world-parties.json`.

## 14 December 2026 — Bangladesh

- Added **Bangladesh (`BD`)** to `scripts/build-geography.mjs` (rebuilt `data/geography.json`: **195 territories**, with **2 minimal regions**: `BD-0` Rest of Bangladesh and `BD-B` Chittagong Division for strictly regional Chittagong Hill Tracts parties `bd-pcjss` and `bd-updf`) and added the Bangladesh flag to `web/flags.js`.
- Added **48 verified parties** to `data/world-parties.json` (**47** Wikidata QIDs, **16** additional websites):
  - **13th Jatiya Sangsad (Feb 2026, 300 elected seats)**: `bd-bnp` (209 seats, 49.97%, `main-government`, IDU), `bd-jamaat` (68, 31.76%, `main-opposition`), `bd-ncp` (6, 3.05%), `bd-bkm` (2), `bd-gop` (1), `bd-gsa` (1), `bd-bjp` (1), `bd-iab` (1), `bd-km` (1).
  - **Previous parliaments (2024/2018) & largest extraparliamentary parties**: `bd-al` (Awami League, banned/suspended), `bd-jpe`, `bd-bkp`, `bd-bdb`, `bd-gf`, `bd-btf`, `bd-jpm`, `bd-abp`, `bd-ldp`, `bd-no`, `bd-juib`, `bd-ioj`, `bd-bka`, `bd-bif`, `bd-bsp`, `bd-tbnp`, `bd-ksjl`, plus banned transnational `bd-hut` (`transnational:hizb-ut-tahrir`).
  - **Strictly regional CHT parties (`BD-B`)**: `bd-pcjss` (PCJSS), `bd-updf` (UPDF).
  - **Socialist parties (10, incl. GSA)**: `bd-jasad`, `bd-jsd-rab`, `bd-bjasad`, `bd-spb`, `bd-spbm`, `bd-nap-m`, `bd-nap-b`, `bd-gp`, `bd-sksd`.
  - **Communist parties (10)**: `bd-cpb` (IMCWP), `bd-wpb` (IMCWP), `bd-rwpb`, `bd-rclb`, `bd-cpbml-barua`, `bd-cpbml-umar`, `bd-cpbml-dutta` (ICOR), `bd-pbsp`, `bd-pbcp`, `bd-cpbm`.
- Acquired **34 verified official party logos** from Wikipedia/Wikimedia Commons and generated **14 SVG monogram badges**, indexed in `data/logo-index.json`.
- Audited `List_of_political_parties_in_Bangladesh` and added all **21 remaining non-defunct parties** (18 national + 3 CHT regional `BD-B`: `PCJSS-MN Larma`, `UPDF-Democratic`, `Kuki-Chin National Front`), bringing Bangladesh to **69 total parties**, **67** Wikidata QIDs, **53 official logos**, and **16 SVG monogram badges**.
- Enriched remaining Pakistan and Bangladesh party logos across EN/UR/BN Wikipedias and Commons, adding **6 verified official logos** (`pk-ppp`, `bd-jamaat`, `bd-ldp`, `bd-bsp`, `bd-bjasad`, `bd-bka`), bringing **Pakistan to 72/79 official logos** (7 monograms) and **Bangladesh to 58/69 official logos** (11 monograms), 0 missing.
- Audited Pakistani left/international sections: separated **Revolutionary Communist Party (`pk-rcp`, `انقلابی کمیونسٹ پارٹی`, `https://communist.pk/`, RCI)** and **The Struggle Pakistan (`pk-struggle`, `طبقاتی جدوجہد`, `https://www.struggle.pk/`, independent)** as distinct active organizations with their own official logos, added `https://cpp.org.pk/` to `pk-cpp`, and removed 6 defunct/merged parties (`pk-smp`, `pk-lpp`, `pk-wpp`, `pk-nwp`, `pk-psp`, `pk-cmkp`), bringing Pakistan to **74 active parties**.

## 14 December 2026 — India

- Added **India (`IN`)** to `scripts/build-geography.mjs` with all **36 ISO 3166-2 States & Union Territories** (`IN-AN` through `IN-WB`, including `IN-TG`, `IN-JK`, `IN-LA`, `IN-DH`, `IN-PY`, `IN-DL`), rebuilt `data/geography.json` (**196 territories**), and added the India flag to `web/flags.js`.
- Added **113 verified Indian political parties** to `data/world-parties.json` (**112/113** Wikidata QIDs, **35** additional official websites enriched via Wikidata, **24** pan-India national parties with `regions: []`, and **89** state/regional parties assigned exact ISO 3166-2 `regions` codes):
  - **18th Lok Sabha (2024 general election, 543 seats)**: `in-bjp` (240 seats, 36.56%, `main-government`, IDU), `in-inc` (99, 21.19%, `main-opposition`, PA), `in-sp` (37, 4.58%), `in-aitc` (29, 4.37%), `in-dmk` (22, 1.82%), `in-tdp` (16, 1.98%), `in-jdu` (12, 1.25%), `in-ss-ubt` (9, 1.48%), `in-ncp-sp` (8, 0.92%), `in-ss` (7, 1.15%), `in-ljp-rv` (5, 0.44%), `in-ysrcp` (4, 2.06%), `in-rjd` (4, 1.57%), `in-cpim` (4, 1.76%, IMCWP), `in-iuml` (3, 0.27%), `in-aap` (3, 1.11%), `in-jmm` (3, 0.41%), `in-jsp` (2, 0.23%), `in-cpiml-l` (2, 0.27%), `in-jds` (2, 0.34%), `in-vck` (2, 0.15%), `in-cpi` (2, 0.49%, IMCWP), `in-rld` (2, 0.14%), `in-jknc` (2, 0.18%), plus all 1-seat Lok Sabha parties (`in-aimim`, `in-rsp`, `in-ads`, `in-aspkr`, `in-mdmk`, `in-hams`, `in-ncp`, `in-kc`, `in-ajsu`, `in-sad`, `in-rlp`, `in-bap`, `in-agp`, `in-uppl`, `in-skm`, `in-zpm`, `in-vpp`).
  - **17th Lok Sabha (2019), state/regional parties across all states & UTs, and extraparliamentary parties**: `in-bsp`, `in-npp`, `in-aiadmk`, `in-bjd`, `in-brs`, `in-aiudf`, `in-jjp`, `in-inld`, `in-mns`, `in-jkpd`, `in-jkpc`, `in-jkap`, `in-dpap`, `in-mnf`, `in-ndpp`, `in-npf`, `in-udp`, `in-hspdp`, `in-tipra`, `in-ipft`, `in-sdf`, `in-bpf`, `in-rd`, `in-ajp`, `in-kcm`, `in-kcb`, `in-bdjs`, `in-kcj`, `in-pmk`, `in-dmdk`, `in-ntk`, `in-tvk`, `in-amk`, `in-mnm`, `in-tmmk`, `in-kmdk`, `in-ainrc`, `in-rgp`, `in-gfp`, `in-mgp`, `in-sbsp`, `in-nishad`, `in-vip`, `in-js`, `in-vba`, `in-pwp`, `in-ggp`, `in-jcc`, `in-sdpi`, `in-wp`, `in-swp`, `in-lsp`, `in-igp` (Global Greens), `in-pfi` (banned).
  - **Socialist & communist parties & international affiliates**: `in-aifb`, `in-cpim`, `in-cpi`, `in-cpiml-l`, `in-rsp`, `in-suci`, `in-cpim-punjab`, `in-cpiml-redstar` (ICOR), `in-cpiml-nd`, `in-cpi-maoist` (banned), `in-rcpi`, `in-mco`, `in-sp-india`, `in-swp-india`, `in-rsfi` (RCI), `in-nsui-i` / `in-bpi`, `in-ljp`, `in-krs`, `in-iucp`, `in-sad-m`, `in-akali-s`, etc.
- Acquired **100 verified official party logos** from Wikipedia/Wikimedia Commons and generated **13 SVG monogram badges** (total 113, 0 missing), indexed in `data/logo-index.json`.
- Audited `List_of_political_parties_in_India` across all 6 National parties, 66 Recognised State parties, and 64 Unrecognised parties, adding all **36 remaining non-defunct parties** (5 state parties + 31 unrecognised parties, **36/36** Wikidata QIDs, **12** websites, **18** official logos, **18** SVG monograms, all assigned exact ISO 3166-2 `regions` codes), bringing India to **149 active parties** (**118** official logos, **31** SVG monograms, 0 missing).
- Upgraded **30 Indian party logos** by fetching official website logos first (`in-rld`, `in-skm`, `in-pt`, `in-samata`, `in-swaraj-india`) and replacing flag photographs / plain-flag placeholders and monograms with official ECI election symbols and clean SVG/PNG emblems (`in-udp` Drums, `in-ss` Bow & Arrow SVG, `in-ysrcp` Ceiling Fan SVG, `in-mns` Railway Engine, `in-jjp` Key SVG, `in-mgp` Lion SVG, `in-ipft` Two Daos, `in-peace-party` Glass Tumbler SVG, `in-ijk` Auto Rickshaw, `in-isf` Envelope, `in-ammk` & `in-aip` Pressure Cooker, `in-dpap` Bucket, `in-swp` Whistle SVG, `in-amra-bangali`, `in-pda-manipur` Crown, `in-rljp`, `in-bmp` Cot, `in-rsp-mh` Cup & Saucer, `in-ruc`, `in-swatantra`, `in-pcc-cpiml`, `in-cpimaoist`, `in-mcpiu`, `in-cpiml-nd`), bringing India to **137/149** official website/symbol logos (12 monograms, 0 missing).

## 14 December 2026 — South Asia data & logo hierarchy audit

- Audited all **513 active parties** across **8 South Asian countries** (`IN` 149, `PK` 74, `BD` 69, `LK` 76, `NP` 60, `AF` 57, `BT` 18, `MV` 10):
  - **Metadata enrichment** (Wikidata + Wikipedia infoboxes): added **+1** QID, **+20** founding years, **+29** official websites, **+44** native script names, **+36** political positions (0 missing positions across all 513 South Asian parties), and **+23** parent ideology tags for consistent filtering.
  - **Logo > Election Symbol > Clean Flag hierarchy enforcement**: upgraded **42 parties** (`6` symbol → official logo, `25` flag → official logo, `1` flag → election symbol, `4` monogram → official logo, `2` monogram → election symbol, `4` monogram → clean flag), including `in-bjp`, `in-dmk`, `in-tvk`, `in-tdp`, `in-brs`, `in-rjd`, `in-jknc`, `pk-pti`, `pk-pmlq`, `pk-bnpm`, `pk-jwp`, `pk-qwp`, `np-nc`, `np-rpp`, `lk-slmc`, `lk-epdp`, `lk-fsp`, `bd-iab`, `bd-bsp`, `bd-bangladesh-muslim-league`, `af-hut`, `pk-hut`, `bd-hut`, `bt-cpb-mlm`, and `in-ojm`.
  - **South Asia logo breakdown**: **223** official logos (Tier 1), **147** election symbols (Tier 2), **58** clean party flags (Tier 3), **85** SVG monograms (Tier 4), 0 missing.

## 14 December 2026 — Asia-wide Wikipedia list & fallback logo audit

- Audited all 11 remaining un-audited Asian `List_of_political_parties_in_*` Wikipedia articles (`JP`, `KR`, `TW`, `ID`, `PH`, `TH`, `MY`, `SG`, `TL`, `BN`, `MV`) excluding local/municipal parties and automatically filtering out defunct/dissolved organizations.
- Added **21 verified non-defunct national/regional parties** across **7 countries** (**21/21** Wikidata QIDs, **11** official logos):
  - **Japan (`+3`)**: `jp-drp-2026` (Democratic Reform Party, 2026), `jp-tsubasa`, `jp-nsjwp`.
  - **South Korea (`+3`)**: `kr-ldp` (Liberal Democratic Party), `kr-cip` (Centre Innovation Party), `kr-nsp` (National Sovereignty Party).
  - **Taiwan (`+2`)**: `tw-cpp` (Chinese People's Party), `tw-nsa`.
  - **Thailand (`+2`)**: `th-pp` (People's Party / Phak Prachachon, `main-opposition`, SVG logo), `th-trp` (Thai Ruam Palang).
  - **Malaysia (`+4`)**: `my-mcc`, `my-aspirasi`, `my-pfp`, `my-anak-negeri`.
  - **Philippines (`+6`)**: `ph-akay`, `ph-abc`, `ph-dpp`, `ph-lkkk`, `ph-polphil`, `ph-reform-ph`.
  - **Timor-Leste (`+1`)**: `tl-udc` (Christian Democratic Union of Timor).
- Ran an Asia-wide fallback/monogram logo upgrade pass across Wikidata (`P154`/`P94`/`P41`), EN + native-language Wikipedias (`ja`, `ko`, `zh`, `th`, `ms`, `my`, `bn`, `ru`, `fa`), and official party websites, upgrading **29 additional Asian fallback emblems** to real logos/election symbols/flags across **16 countries** (`TH +5`, `MY +4`, `TW +3`, `IR +3`, `PH +2`, `MM +2`, `KR +1`, `IL +1`, `IQ +1`, `LB +1`, `TJ +1`, `TM +1`, `CN +1`, `KP +1`, `KH +1`, `IN +1`).

## 15 December 2026 — The Gambia, Senegal, Mali, Burkina Faso, Niger, Chad & South Sudan

- Added **7 African countries** to `scripts/build-geography.mjs` (rebuilt `data/geography.json`: **203 territories**, all unsplit national territories) and added all 7 national flags to `web/flags.js`: **The Gambia (`GM`)**, **Senegal (`SN`)**, **Mali (`ML`)**, **Burkina Faso (`BF`)**, **Niger (`NE`)**, **Chad (`TD`)**, and **South Sudan (`SS`)**.
- Added **121 verified parties** across the 7 countries to `data/world-parties.json` (**97** Wikidata QIDs, **28** official websites, **46** official logos/emblems, **75** SVG monograms, 0 missing):
  - **The Gambia (`GM`, 16)**: Apr 2022 National Assembly (53 elected seats) — `gm-npp` (18 seats, 29.19%, `main-government`), `gm-udp` (15, 28.11%, `main-opposition`, PA), `gm-nrp` (4), `gm-aprc` (2), `gm-pdois` (2, socialist), plus `gm-gdc`, `gm-ca` (LI), `gm-ppp`, `gm-gmc`, `gm-ganu`, `gm-ncp`, `gm-gpdp`, `gm-gfa`, `gm-app`, `gm-nup`, `gm-gsp`.
  - **Senegal (`SN`, 23)**: Nov 2024 National Assembly (165 seats) — `sn-pastef` (130 seats, 54.97%, `main-government`), `sn-pds` (16, 14.67%, `main-opposition`, LI), `sn-apr` (7, 9.12%, LI), `sn-pur` (3, 6.13%), plus `sn-ps` (SI/PA), `sn-afp` (PA), `sn-rewmi` (LI), `sn-taxawu`, `sn-bgg`, `sn-gp`, `sn-pit`, `sn-ld`, `sn-aj-pads`, `sn-rnd`, `sn-fedes` (Global Greens), `sn-ucs`, `sn-urd`, `sn-fsd-bj`, `sn-mrds`, `sn-pds-r`, `sn-msp`, `sn-rcd`, `sn-bess-du-niakk`.
  - **Mali (`ML`, 20)**: Ruling transitional authority `ml-transition` (`main-government`) + 2020 National Assembly (147 seats) — `ml-rpm` (51, SI), `ml-adema` (24, SI/PA), `ml-urd` (19, PA), `ml-mpm` (10), `ml-adema-codem` (6), `ml-codem` (5), `ml-asma` (4), `ml-yelema` (4), `ml-cnid` (4), `ml-sadi` (3), `ml-parena` (2), `ml-udd` (1), `ml-prvm` (1), plus `ml-fare`, `ml-pdes` (LI), `ml-mpr`, `ml-pmt`, `ml-ecologist` (Global Greens), `ml-um-rda`.
  - **Burkina Faso (`BF`, 17)**: Ruling junta `bf-mpsr` (`main-government`) + 2020 National Assembly (127 seats) — `bf-mpp` (56, 34.59%, SI/PA), `bf-cdp` (20, 13.27%), `bf-ntd` (13), `bf-upc` (12, 10.22%, LI), `bf-unir-ps` (5), `bf-adf-rda` (4, LI), `bf-mbf` (4), `bf-nafa` (2), `bf-paren` (2), `bf-pds-metba` (1), `bf-ajir` (1), plus `bf-pcrv` (ICMLPO), `bf-pai`, `bf-rdeb` (Global Greens), `bf-pdp-ps`, `bf-upr`.
  - **Niger (`NE`, 16)**: Ruling junta `ne-cnsp` (`main-government`) + 2020–21 National Assembly (171 seats) — `ne-pnds` (79, 37.22%, SI/PA), `ne-moden` (19), `ne-mpr` (14), `ne-mnsd` (13), `ne-cpr` (8), `ne-rdr` (7), `ne-mpn` (6), `ne-andp` (3), `ne-rdp` (2), `ne-pjp` (2), `ne-udr` (2), `ne-rsd` (1), plus `ne-cds`, `ne-rsv-niima` (Global Greens), `ne-sawaba`.
  - **Chad (`TD`, 15)**: Dec 2024 National Assembly (188 seats) — `td-mps` (124 seats, `main-government`), `td-rndt` (11, `main-opposition`), `td-rdp` (8), `td-undr` (7, SI/PA), `td-al-wassat` (4), plus `td-transformateurs`, `td-urd`, `td-pld`, `td-psf`, `td-far`, `td-viva-rndp`, `td-ctdd`, `td-uec` (Global Greens), `td-prct`, `td-pdt`.
  - **South Sudan (`SS`, 14)**: Transitional National Legislative Assembly (550 seats) — `ss-splm` (332, `main-government`, PA), `ss-splm-io` (128, `government`), `ss-ssoa` (50, `government`), `ss-splm-dc` (10, `main-opposition`), plus `ss-sanu`, `ss-usap`, `ss-udf`, `ss-ndm`, `ss-nas`, `ss-splm-fd`, `ss-cpss`, `ss-udsa`, `ss-ssdf`, `ss-pp`.
- Audited all 7 Wikipedia `List_of_political_parties_in_*` articles (`GM`, `SN`, `ML`, `BF`, `NE`, `TD`, `SS`) and added **53 remaining non-defunct parties** (`SN +11`, `ML +6`, `BF +14`, `NE +7`, `TD +10`, `SS +5`; 53/53 Wikidata QIDs, 6 official logos, 47 SVG monograms), bringing the 7-country total to **174 active parties** (`GM 16`, `SN 34`, `ML 26`, `BF 31`, `NE 23`, `TD 25`, `SS 19`; **52** official logos, **122** monograms, 0 missing).
- Audited website-scraped logos worldwide to purge expired/squatted domain logos (`bf-upc` and `td-rndt`, also removing their dead squatted `website` URLs) and completed an EN/FR Wikipedia page-image logo pass across `GM`, `SN`, `ML`, `BF`, `NE`, `TD`, and `SS`, adding verified official Wikipedia logos for `bf-upc` (`Union for Progress and Reform.png`), `bf-nafa`, `bf-pds-metba` (SVG), `ml-rpm`, `ml-parena`, `td-rndt`, `td-rdp`, `td-undr`, `ss-splm` (SVG), `ss-splm-dc`, and `ss-udsa` (SVG), bringing the 7-country total to **61/174** verified official logos (113 SVG monograms, 0 missing).

## 15 December 2026 — Botswana, Lesotho, Namibia, Eswatini, Zimbabwe & Zambia

- Added **6 Southern African countries** to `scripts/build-geography.mjs` (rebuilt `data/geography.json`: **209 territories**, all unsplit national territories) and added all 6 national flags to `web/flags.js`: **Botswana (`BW`)**, **Lesotho (`LS`)**, **Namibia (`NA`)**, **Eswatini (`SZ`)**, **Zimbabwe (`ZW`)**, and **Zambia (`ZM`)**.
- Added **95 verified parties** across the 6 countries to `data/world-parties.json` (**76** Wikidata QIDs, **36** official websites, **37** verified official logos/emblems, **58** SVG monograms, 0 missing):
  - **Botswana (`BW`, 14)**: Oct 2024 National Assembly (61 elected seats) — `bw-udc` (36 seats, 37.22%, `main-government`), `bw-bcp` (15, 20.99%, `main-opposition`), `bw-bpf` (5, 8.31%), `bw-bdp` (4, 30.49%, SI), plus UDC constituents `bw-bnf` (SI/PA), `bw-ap`, `bw-bpp`, and `bw-bmd`, `bw-brp`, `bw-mels`, `bw-rap`, `bw-blp`, `bw-bgp` (Global Greens), `bw-bam`.
  - **Lesotho (`LS`, 20)**: Oct 2022 National Assembly (120 seats) — `ls-rfp` (56, 38.89%, `main-government`), `ls-dc` (29, 24.81%, `main-opposition`), `ls-abc` (8), `ls-bap` (6), `ls-ad` (5), `ls-mec` (4), `ls-lcd` (3), `ls-sr` (2), `ls-bnp` (1), `ls-pfd` (1), `ls-mfp` (1), `ls-bcm` (1), `ls-nip` (1), `ls-hope` (1), plus `ls-bcp`, `ls-cpl` (IMCWP), `ls-rcl`, `ls-lwp`, `ls-lpc`, `ls-bdnp`.
  - **Namibia (`NA`, 18)**: Nov 2024 National Assembly (96 elected seats) — `na-swapo` (53, 53.38%, `main-government`, SI/PA), `na-ipc` (20, 20.21%, `main-opposition`), `na-ar` (6), `na-pdm` (5, IDU), `na-lpm` (5), `na-udf` (2), `na-nudo` (1), `na-app` (1), `na-bcp` (1), `na-rp` (1), `na-swanu` (1), plus `na-neff`, `na-rdp`, `na-cod`, `na-wrp`, `na-ndp`, `na-cdv`, `na-adm`.
  - **Eswatini (`SZ`, 10)**: Ruling absolute monarchy `sz-house-of-dlamini` (`main-government`) + pro-democracy/banned/left parties: `sz-pudemo` (SI/PA), `sz-cps` (IMCWP/ICOR), `sz-nnlc`, `sz-swadepa` (PA), `sz-inm`, `sz-swalimo`, `sz-audp`, `sz-sive`, `sz-snpp`.
  - **Zimbabwe (`ZW`, 16)**: Aug 2023 National Assembly (280 seats) — `zw-zanupf` (176, 56.18%, `main-government`), `zw-ccc` (103, 41.56%, `main-opposition`), plus `zw-mdct` (SI/PA), `zw-zapu`, `zw-nca`, `zw-uza`, `zw-duz`, `zw-zcp` (IMCWP), `zw-iso` (IST), `zw-mrp`, `zw-lead`, `zw-npp`, `zw-zanu-ndonga`, `zw-uanc`, `zw-zgp` (Global Greens), `zw-freezim`.
  - **Zambia (`ZM`, 17)**: Aug 2021 National Assembly (156 elected seats) — `zm-upnd` (82, 46.22%, `main-government`, LI), `zm-pf` (59, 35.70%, `main-opposition`), `zm-pnup` (1), plus `zm-sp`, `zm-dp`, `zm-mmd`, `zm-unip`, `zm-fdd`, `zm-narep`, `zm-pac`, `zm-ndc`, `zm-eep`, `zm-gpz` (Global Greens), `zm-cf`, `zm-nhp`, `zm-pep`, `zm-lm`.
- Audited all 6 Wikipedia `List_of_political_parties_in_*` articles (`BW`, `LS`, `NA`, `SZ`, `ZW`, `ZM`) and added **21 remaining non-defunct national parties** (`LS +2`, `NA +5`, `SZ +1`, `ZW +6`, `ZM +7`; 21/21 Wikidata QIDs, 9 official logos incl. upgrades for `na-neff` and `zw-zanu-ndonga`, 14 SVG monograms; excluded local municipal associations, redlinks, and defunct entries), bringing the 6-country total to **116 active parties** (`BW 14`, `LS 22`, `NA 23`, `SZ 11`, `ZW 22`, `ZM 24`; **46** verified official logos, **70** SVG monograms, 0 missing).
- Ran a Wikipedia page-image logo pass across `BW`, `LS`, `NA`, `SZ`, `ZW`, and `ZM`, adding **14 additional verified official logos** (`ls-bap`, `ls-mec`, `ls-ad`, `na-ipc`, `na-cod`, `na-wrp`, `sz-pudemo`, `sz-swadepa`, `zw-uanc`, `zm-dp`, `zm-pnup`, `zm-fdd`, `zm-nhp`, `zm-cf`), bringing the 6-country total to **60/116** verified official logos (56 SVG monograms, 0 missing).

## 15 December 2026 — Angola, Malawi, Mozambique & Madagascar

- Added **4 Southern/Indian Ocean African countries** to `scripts/build-geography.mjs` (rebuilt `data/geography.json`: **213 territories**, all unsplit national territories) and added all 4 national flags to `web/flags.js`: **Angola (`AO`)**, **Malawi (`MW`)**, **Mozambique (`MZ`)**, and **Madagascar (`MG`)**.
- Added **62 verified parties** across the 4 countries to `data/world-parties.json` (**42** Wikidata QIDs, **14** official websites, **19** verified official EN/PT/FR Wikipedia & Wikimedia logos, **43** SVG monograms, 0 missing):
  - **Angola (`AO`, 15)**: Aug 2022 National Assembly (220 seats) — `ao-mpla` (124 seats, 51.17%, `main-government`, SI/PA), `ao-unita` (90, 43.95%, `main-opposition`, IDC-CDI), `ao-prs` (2), `ao-fnla` (2), `ao-pha` (2), plus `ao-casace`, `ao-apn`, `ao-pnjango`, `ao-bd`, `ao-praja`, `ao-pdp-ana`, `ao-pld` (LI), `ao-fpd`, `ao-pajoca`, `ao-pnea` (Global Greens).
  - **Malawi (`MW`, 16)**: Sept 2025 National Assembly (229 seats) — `mw-dpp` (78 seats, 25.74%, `main-government`), `mw-mcp` (52, 20.82%, `main-opposition`), `mw-utm` (8), `mw-udf` (4, LI), `mw-pp` (3), `mw-aford` (3), `mw-pdp` (1), `mw-fp` (1), `mw-ndp` (1), plus `mw-ppm`, `mw-mafunde`, `mw-petra`, `mw-uip`, `mw-mbakuwaku`, `mw-ucp`, `mw-lesoma`.
  - **Mozambique (`MZ`, 15)**: Oct 2024 Assembly of the Republic (250 seats) — `mz-frelimo` (171 seats, 65.17%, `main-government`, SI/PA), `mz-podemos` (43, 20.32%, `main-opposition`), `mz-renamo` (28, IDC-CDI), `mz-mdm` (8, IDC-CDI), plus `mz-nd`, `mz-pdd`, `mz-pvm` (Global Greens), `mz-pimo`, `mz-pt`, `mz-palmo`, `mz-sol`, `mz-monamo`, `mz-pcn`, `mz-pasomo`, `mz-amusi`.
  - **Madagascar (`MG`, 16)**: May 2024 National Assembly (163 seats) — `mg-tgv` (84 seats, 40.39%, `main-government`), `mg-tim` (22, 14.95%, `main-opposition`), `mg-fivoi` (4), `mg-mmm` (1), `mg-gjmp` (1), plus `mg-hvm`, `mg-arema`, `mg-akfm` (IMCWP), `mg-mfm` (LI), `mg-leader-fanilo`, `mg-monima`, `mg-avi`, `mg-mts`, `mg-rpsd`, `mg-psd`, `mg-green` (Global Greens).
- Audited all 4 Wikipedia `List_of_political_parties_in_*` articles (`AO`, `MW`, `MZ`, `MG`) and added **31 remaining non-defunct parties** (`AO +2`, `MW +5`, `MZ +6`, `MG +18`; 31/31 Wikidata QIDs, 3 official logos, 28 SVG monograms), bringing the 4-country total to **93 active parties** (`AO 17`, `MW 21`, `MZ 21`, `MG 34`; **22** verified official logos, **71** SVG monograms, 0 missing).
- Fixed `mz-frelimo` (replaced accidental `Flag_of_Botswana.svg` with `Logo of the FRELIMO Party.svg`) and ran an EN/PT/FR Wikipedia page-image logo pass across `AO`, `MW`, `MZ`, and `MG`, adding **9 additional verified official logos** (`mw-mcp`, `mw-pp`, `mw-aford`, `mz-podemos`, `mz-pvm`, `mg-tim`, `mg-arema`, `mg-psd`, `mg-green`), bringing the 4-country total to **31/93** verified official logos (62 SVG monograms, 0 missing).

## 15 December 2026 — Eritrea, Djibouti, Somaliland & Somalia

- Added **Eritrea (`ER`)**, **Djibouti (`DJ`)**, **Somaliland (`XS`, Natural Earth `SOL` separate territory)**, and **Somalia (`SO`)** to `scripts/build-geography.mjs` (rebuilt `data/geography.json`: **217 territories**, excluding `SOL` from `contextAll`) and added all 4 flags to `web/flags.js`.
- Added **47 verified parties** across the 4 territories to `data/world-parties.json` (**26** Wikidata QIDs, **11** official websites, **14** verified official Wikipedia/Wikimedia logos, **33** SVG monograms, 0 missing):
  - **Eritrea (`ER`, 12)**: Sole legal ruling party `er-pfdj` (`main-government`) + exiled/banned opposition (`er-elf`, `er-epdp`, `er-eda`, `er-rsado`, `er-dmlek`, `er-elf-rc`, `er-eipjd`, `er-ensf`, `er-efdm`, `er-epc`, `er-nahda`).
  - **Djibouti (`DJ`, 11)**: Feb 2023 National Assembly (65 seats) — `dj-rpp` (58 seats as UMP lead, 93.68%, `main-government`), `dj-udj` (7, 6.32%, `main-opposition`), UMP partners `dj-frud`, `dj-pnd`, `dj-psd`, `dj-upr`, plus boycotting opposition `dj-ard`, `dj-mrd`, `dj-model`, `dj-pdd`, `dj-cdu`.
  - **Somaliland (`XS`, 10)**: May 2021 House of Representatives (82 seats) & Nov 2024 national party election — `xs-waddani` (31 seats, 37.22%, `main-government`), `xs-kulmiye` (30, 36.92%, `main-opposition`, LI), `xs-ucid` (21, 25.86%, SI), plus 2024 national party qualifier `xs-kaah` and political associations (`xs-horseed`, `xs-hilaac`, `xs-barwaaqo`, `xs-shacabka`, `xs-ogaal`, `xs-rejo`).
  - **Somalia (`SO`, 14)**: Ruling `so-upd` (`main-government`), opposition `so-tayo` (`main-opposition`), plus `so-himilo-qaran`, `so-wadajir`, `so-ilays`, `so-pdp`, `so-daljir`, `so-hiil-qaran`, `so-ssup`, `so-sgp` (Global Greens), `so-dps`, `so-slp`, `so-horusocod`, and banned militant faction `so-al-shabaab`.
- Audited all 4 Wikipedia `List_of_political_parties_in_*` articles (`ER`, `DJ`, `XS`, `SO`) and added **3 remaining non-defunct parties** (`er-eritrean-islamic-jihad` SVG, `er-eritrean-people-s-democratic-front`, `so-cahdi-party` PNG) plus upgraded `xs-kaah` with its dedicated Wikipedia page, Wikidata QID, and official PNG logo, bringing the 4-territory total to **50 active parties** (`ER 14`, `DJ 11`, `XS 10`, `SO 15`; **17** verified official logos, **33** SVG monograms, 0 missing).
- Ran a multilingual Wikipedia + safe official-website logo pass across `ER`, `DJ`, `XS`, and `SO`, adding **4 additional verified official logos** (`so-wadajir`, `so-daljir`, `so-ssup`, `er-eritrean-people-s-democratic-front`), bringing the 4-territory total to **21/50** verified official logos (29 SVG monograms, 0 missing).

## 15 December 2026 — Ethiopia

- Added **Ethiopia (`ET`)** to `scripts/build-geography.mjs` with **9 minimal ISO 3166-2 regions** (`ET-0` merging Addis Ababa, Dire Dawa & Harari, plus `ET-TI`, `ET-AM`, `ET-OR`, `ET-SO`, `ET-AF`, `ET-SN`, `ET-BE`, `ET-GA`), rebuilt `data/geography.json` (**218 territories**), and added the Ethiopian flag to `web/flags.js`.
- Added **35 verified Ethiopian parties** to `data/world-parties.json` (**27** Wikidata QIDs, **14** verified official Wikipedia/Wikimedia logos, **21** SVG monograms, 0 missing):
  - **June 2026 House of Peoples' Representatives (486/547 seats contested)**: `et-pp` (438 seats, `main-government`), `et-ezema` (13, `main-opposition`), `et-nama` (6, `ET-AM`), `et-adfm` (3, `ET-AM`), `et-medrek` (3), `et-fep` (3), `et-cud` (2), `et-app` (1, `ET-AF`), `et-ando` (1, `ET-AF`/`ET-AM`), `et-gpdp` (1, `ET-SN`), `et-gnm` (1, `ET-BE`), `et-ngp` (1), `et-onlf` (1, `ET-SO`).
  - **Previous parliament (2021), regional, extraparliamentary, socialist, communist & international affiliates**: `et-kpdp` (`ET-SN`), `et-tplf` (`ET-TI`), `et-baytona` (`ET-TI`), `et-sawet` (`ET-TI`), `et-tip` (`ET-TI`), `et-arena` (`ET-TI`), `et-ofc` (`ET-OR`), `et-olf` (`ET-OR`), `et-balderas`, `et-enat`, `et-aeup`, `et-edp`, `et-esdp`, `et-eprp`, `et-meison`, `et-hibir`, `et-arduf` (`ET-AF`), `et-wnm` (`ET-SN`), `et-slm` (`ET-SN`), `et-bdp` (`ET-BE`), `et-gplm` (`ET-GA`), `et-egp` (Global Greens).
- Audited Wikipedia's `List_of_political_parties_in_Ethiopia`, split `ET-HA` (`Harari`) out of `ET-0` (`Addis Ababa & Dire Dawa`, now **10 minimal regions**) for `et-hpdp`, and added all **13 remaining non-defunct parties** (`et-aenm`, `et-afd`, `et-edl`, `et-ginbot7`, `et-wsdp`, `et-adp`, `et-eppf`, `et-eupf`, `et-hpdp`, `et-smpduo`, `et-sepdc`, `et-tdp`, `et-tds`; 13/13 Wikidata QIDs, 7 official Wikipedia logos, 6 SVG monograms; excluded 7 entries explicitly dissolved on their own articles), bringing Ethiopia to **48 active parties** (**21** verified official logos, **27** SVG monograms, 0 missing).
- Ran a Wikipedia + official NEBE 2026 General Election symbols (`nebe.org.et`) logo pass across all remaining Ethiopia fallbacks, upgrading **16 parties**: 5 official Wikipedia logos (`et-balderas` + `Q121754531`, `et-enat`, `et-tip` SVG, `et-edp`, `et-esdp`) and 11 visually verified official 2026 NEBE election symbols (`et-adfm`, `et-app`, `et-gpdp`, `et-ando`, `et-gnm`, `et-ngp`, `et-kpdp`, `et-hibir`, `et-wnm`, `et-gplm`, `et-tds`), bringing Ethiopia to **37/48** verified official logos & NEBE election symbols (11 SVG monograms, 0 missing).

## 15 December 2026 — Nigeria

- Added **Nigeria (`NG`)** to `scripts/build-geography.mjs` as an unsplit national territory (1999 Constitution requires all INEC-registered parties to be national), rebuilt `data/geography.json` (**219 territories**), and added Nigeria's flag (`NG`) to `web/flags.js`.
- Added **28 verified Nigerian parties** to `data/world-parties.json` (**19** Wikidata QIDs, **16** official websites, **11** verified official Wikipedia logos, **17** SVG monograms, 0 missing):
  - **10th National Assembly (Feb 2023 House of Representatives, 360 seats)**: `ng-apc` (176, `main-government`, SI consultative), `ng-pdp` (119, `main-opposition`), `ng-lp` (35), `ng-nnpp` (19), `ng-apga` (5), `ng-sdp` (2), `ng-adc` (2), `ng-ypp` (2).
  - **9th National Assembly (2019 previous parliament) & remaining INEC-registered parties**: `ng-prp`, `ng-aa`, `ng-adp`, `ng-apm`, `ng-accord`, `ng-aac`, `ng-app`, `ng-bp`, `ng-nrm`, `ng-zlp` (all 18 INEC-registered national parties).
  - **Socialist, communist & international affiliates**: `ng-spn` (CWI), `ng-dsm` (CWI), `ng-msa` (ISA), `ng-swl` (IST), `ng-sl` (IST), `ng-rsm` (Internationalist Standpoint), `ng-wa` (RCI), `ng-cpn`, `ng-ncp`, `ng-gpn` (Global Greens).

## 15 December 2026 — Ghana, Togo & Benin

- Added **Ghana (`GH`)**, **Togo (`TG`)**, and **Benin (`BJ`)** to `scripts/build-geography.mjs` as unsplit national territories, rebuilt `data/geography.json` (**222 territories**), and added all 3 national flags to `web/flags.js`.
- Added **41 verified parties** across the 3 countries to `data/world-parties.json` (**32** Wikidata QIDs, **18** verified official Wikipedia logos, **23** SVG monograms, 0 missing):
  - **Ghana (`GH`, 14)**: Dec 2024 Parliament (276 seats) — `gh-ndc` (184, `main-government`, SI/PA), `gh-npp` (88, `main-opposition`, IDU), plus `gh-cpp`, `gh-pnc`, `gh-ppp` (LI), `gh-apc`, `gh-lpg`, `gh-gum`, `gh-gfp`, `gh-gcpp`, `gh-ndp`, `gh-ufp`, `gh-pag`, and `gh-smg`.
  - **Togo (`TG`, 14)**: Apr 2024 National Assembly (113 seats) — `tg-unir` (108, `main-government`), `tg-addi` (2, `main-opposition`), `tg-anc` (1, PA), `tg-dmp` (1), `tg-fdr` (1), plus 2018 previous-parliament & extraparliamentary/left parties `tg-ufc`, `tg-net`, `tg-mpdd`, `tg-pdp`, `tg-mrc`, `tg-car`, `tg-cdpa` (SI), `tg-psr`, `tg-pct` (ICMLPO).
  - **Benin (`BJ`, 13)**: Jan 2026 National Assembly (109 seats) — `bj-upr` (60, `main-government`), `bj-br` (49, `junior-government`), plus 2023 previous-parliament opposition `bj-ld` (Les Démocrates, 16% vote in 2026, `main-opposition`, PA) and `bj-fcbe`, `bj-moele`, `bj-mpl`, `bj-udbn`, `bj-nfn`, `bj-psd` (SI), `bj-pcb` (ICMLPO), `bj-prd`, `bj-rb`, `bj-verts` (Global Greens).
- Audited all 4 Wikipedia `List_of_political_parties_in_*` articles (`NG`, `GH`, `TG`, `BJ`) and added **42 remaining non-defunct parties** (`NG +15` incl. Feb 2026 parliamentary `ng-ndc` + 14 blue-link unregistered parties, `GH +0` already 100% covered, `TG +19` all with Wikipedia QIDs, `BJ +8` legally registered parties; 35/42 Wikidata QIDs, 5 official Wikipedia logos, 37 SVG monograms), bringing the 4-country total to **111 active parties** (`NG 43`, `GH 14`, `TG 33`, `BJ 21`; **34** verified official logos, **77** SVG monograms, 0 missing).
- Ran an INEC Nigeria (`inecnigeria.org`), EN/FR Wikipedia, and verified official party-website logo pass across `NG`, `GH`, `TG`, and `BJ`, upgrading **17 additional parties**: all 9 remaining INEC-registered Nigerian parties (`ng-aa`, `ng-adp`, `ng-app`, `ng-aac`, `ng-apm`, `ng-bp`, `ng-nrm`, `ng-sdp`, `ng-zlp`), 4 verified official socialist/communist websites (`ng-dsm`, `ng-swl`, `ng-sl`, `ng-cpn`), and 4 EN/FR Wikipedia logos (`ng-ad`, `tg-addi`, `tg-cdpa`, `tg-net`), bringing the 4-country total to **51/111** verified official logos (`NG 29/43`, `GH 9/14`, `TG 8/33`, `BJ 5/21`; 60 SVG monograms, 0 missing).

## 15 December 2026 — Kenya, Tanzania, Uganda, Rwanda & Burundi

- Added **Kenya (`KE`)**, **Tanzania (`TZ`)**, **Uganda (`UG`)**, **Rwanda (`RW`)**, and **Burundi (`BI`)** to `scripts/build-geography.mjs` as unsplit national territories (rebuilt `data/geography.json`: **227 territories**) and added all 5 national flags to `web/flags.js`.
- Added **68 verified parties** across the 5 countries to `data/world-parties.json` (**51** Wikidata QIDs, **25** official websites, **33** verified official Wikipedia logos, **35** SVG monograms, 0 missing):
  - **Kenya (`KE`, 19)**: Aug 2022 National Assembly (349 seats) — `ke-uda` (145, `main-government`), `ke-odm` (89, `main-opposition`, LI), `ke-jubilee` (28), `ke-wiper` (26), `ke-anc` (8), `ke-udm` (8), `ke-ford-k` (6), `ke-kanu` (6), `ke-dapk` (5), `ke-mccp` (2), `ke-tsp` (2), plus `ke-plp`, `ke-safina`, `ke-roots`, `ke-agano`, `ke-cpk` (IMCWP/ICOR), `ke-cpmk`, `ke-rsl`, and `ke-gck` (Global Greens).
  - **Tanzania (`TZ`, 13)**: Oct 2025 National Assembly (272 directly elected seats) — `tz-ccm` (270, `main-government`, SI), `tz-act` (2, `main-opposition`), plus 2020 previous-parliament & extraparliamentary parties `tz-chadema` (IDU), `tz-cuf` (LI), `tz-nccr`, `tz-tlp`, `tz-udp`, `tz-chaumma`, `tz-adc`, `tz-nld`, `tz-updp`, `tz-nra`, and `tz-umd`.
  - **Uganda (`UG`, 14)**: Jan 2026 Parliament (529 seats) — `ug-nrm` (372, `main-government`), `ug-nup` (49, `main-opposition`), `ug-upc` (12), `ug-fdc` (9), `ug-dp` (6, IDC-CDI), `ug-pff` (2), `ug-ant` (1), plus 2021 previous-parliament & extraparliamentary parties `ug-jeema`, `ug-ppp`, `ug-cp`, `ug-ufa`, `ug-epu` (Global Greens), `ug-fil`, and `ug-pdp`.
  - **Rwanda (`RW`, 12)**: Jul 2024 Chamber of Deputies (53 directly elected seats) — `rw-rpf` (37, 68.83%, `main-government`), `rw-pl` (5, 8.66%, LI), `rw-psd` (5, 8.62%), `rw-pdi` (2, 4.61%), `rw-dgpr` (2, 4.56%, `main-opposition`, Global Greens), `rw-psi` (2, 4.51%), plus `rw-pdc` (IDC-CDI), `rw-ppc`, `rw-psr`, `rw-udpr`, `rw-fdu`, and `rw-rnc`.
  - **Burundi (`BI`, 10)**: Jun 2025 National Assembly (100 directly elected / 111 total seats) — `bi-cnddfdd` (100 elected / 108 total, 96.51%, `main-government`), plus 2020 previous-parliament opposition `bi-cnl` (`main-opposition`) & `bi-uprona`, and `bi-frodebu` (SI), `bi-fnl`, `bi-msd`, `bi-upd`, `bi-mrc`, `bi-apdr`, and `bi-bgm` (Global Greens).
- Audited all 5 Wikipedia `List_of_political_parties_in_*` articles (`KE`, `TZ`, `UG`, `RW`, `BI`) and added **67 remaining non-defunct parties** (`KE +34` incl. Feb 2025 `ke-dcp`, `TZ +7`, `UG +11`, `RW +1` `rw-fdlr`, `BI +14`; 56 Wikidata QIDs, 6 official Wikipedia logos, 61 SVG monograms), bringing the 5-country total to **135 active parties** (`KE 53`, `TZ 20`, `UG 25`, `RW 13`, `BI 24`; **39** verified official logos, **96** SVG monograms, 0 missing).
- Ran a Wikidata (`P856`/claims), EN/FR/SW Wikipedia, and verified official-website enrichment pass across `KE`, `TZ`, `UG`, `RW`, and `BI`: added **+19 official websites** (42 total), **+12 parent ideology tags**, and **+6 verified official logos** (`ke-jubilee` SVG, `ke-udm` PNG, `ke-dp` PNG, `rw-psd` PNG, `tz-afp` PNG, `tz-cck` JPG), bringing the 5-country total to **45/135** verified official logos (90 SVG monograms, 0 missing).

## 15 December 2026 — Democratic Republic of the Congo

- Added **Democratic Republic of the Congo (`CD`)** to `scripts/build-geography.mjs` as an unsplit national territory (rebuilt `data/geography.json`: **228 territories**) and added DRC's flag (`CD`) to `web/flags.js`.
- Added **26 verified Congolese parties** to `data/world-parties.json` (**20** Wikidata QIDs, **10** verified official EN/FR Wikipedia logos, **16** SVG monograms, 0 missing):
  - **Dec 2023 National Assembly (500 seats)**: `cd-udps` (69, `main-government`, SI/PA), `cd-afdc` (35, `junior-government`), `cd-unc` (34, `junior-government`), `cd-ab` (26, `junior-government`), `cd-mlc` (19, `junior-government`, IDC-CDI), and `cd-ensemble` (18, `main-opposition`, LI).
  - **Previous parliament (2018), extraparliamentary, Lumumbist/socialist/communist, international affiliates & rebel-political fronts**: `cd-pprd`, `cd-palu`, `cd-ecide`, `cd-nouvel-elan`, `cd-lgd`, `cd-msr`, `cd-mnc`, `cd-rcd`, `cd-fr`, `cd-pdc`, `cd-unafec`, `cd-uferi`, `cd-udemo`, `cd-anader` (LI), `cd-aeco` (Global Greens), `cd-pcc`, `cd-ptc`, `cd-ps`, `cd-afc`, and `cd-m23`.
- Audited Wikipedia's `List_of_political_parties_in_the_Democratic_Republic_of_the_Congo`, upgraded `cd-ensemble` with its EN Wikipedia article (`Q109023680`) and official PNG logo, added 2023 National Assembly seat counts to `cd-palu` (8), `cd-nouvel-elan` (3), and `cd-lgd` (1), and added **53 remaining non-defunct parties** (40 parliamentary parties/regroupements + 13 extra-parliamentary parties), bringing DRC to **79 active parties** (**11** verified official logos, **68** SVG monograms, 0 missing).
- Ran a Wikidata (`P856`/claims), EN/FR Wikipedia, and Wikimedia Commons logo pass across DRC fallbacks, adding **+4 verified official logos** (`cd-aco`, `cd-panu`, `cd-lgd`, `cd-dypro`) and **+4 official websites** (`cd-palu`, `cd-pdc`, `cd-anader`, `cd-panu`), bringing DRC to **15/79** verified official logos (64 SVG monograms, 0 missing).

## 15 December 2026 — Côte d'Ivoire, Cameroon, Guinea, Sierra Leone & Liberia

- Added **Côte d'Ivoire (`CI`)**, **Cameroon (`CM`)**, **Guinea (`GN`)**, **Sierra Leone (`SL`)**, and **Liberia (`LR`)** to `scripts/build-geography.mjs` as unsplit national territories (rebuilt `data/geography.json`: **233 territories**) and added all 5 national flags to `web/flags.js`.
- Added **60 verified parties** across the 5 countries to `data/world-parties.json` (**41** Wikidata QIDs, **26** verified official Wikipedia logos, **34** SVG monograms, 0 missing):
  - **Côte d'Ivoire (`CI`, 12, 6 official logos)**: Dec 2025 National Assembly (255 seats) — `ci-rhdp` (197, `main-government`, LI), `ci-pdci` (32, `main-opposition`, IDC-CDI), `ci-fpi` (1, SI), `ci-unpr` (1), `ci-buffle` (1), plus `ci-ppaci` (PA), `ci-udpci`, `ci-pit`, `ci-pcrci` (ICMLPO), `ci-mgc`, `ci-gps`, and `ci-cojep`.
  - **Cameroon (`CM`, 13, 5 official logos)**: Feb 2020 National Assembly (180 seats; next set for Feb 2027) — `cm-cpdm` (152, `main-government`), `cm-undp` (7), `cm-sdf` (5, `main-opposition`, SI/PA), `cm-pcrn` (5), `cm-udc` (4), `cm-fsnc` (3), `cm-mdr` (2), `cm-ums` (2), plus `cm-mrc`, `cm-upc`, `cm-manidem`, `cm-cpp`, and `cm-pvc` (Global Greens).
  - **Guinea (`GN`, 11, 4 official logos)**: May 2026 National Assembly (147 seats) — `gn-gmd` (93, `main-government`), `gn-bl` (1, LI), `gn-frondeg` (1), plus suspended/boycotting `gn-ufdg` (`main-opposition`, LI), `gn-rpg` (SI/PA), `gn-ufr`, `gn-udg`, `gn-pedn`, `gn-pup`, `gn-pts`, and `gn-ufd`.
  - **Sierra Leone (`SL`, 10, 3 official logos)**: Jun 2023 Parliament (135 elected seats) — `sl-slpp` (81, `main-government`), `sl-apc` (54, `main-opposition`), plus 2018 previous-parliament & extraparliamentary parties `sl-c4c`, `sl-ngc`, `sl-pmdc`, `sl-nda`, `sl-udm`, `sl-adp`, `sl-plp`, and `sl-rufp`.
  - **Liberia (`LR`, 14, 8 official logos)**: Oct 2023 House of Representatives (73 seats) — `lr-up` (11, `main-government`), `lr-cdc` (25, `main-opposition`), `lr-cpp` (6), `lr-mdr` (4), `lr-pup` (2), `lr-alp` (1), plus `lr-lp`, `lr-anc`, `lr-lpp`, `lr-upp`, `lr-movee`, `lr-npp`, `lr-twp`, and `lr-linu`.
- Audited all 5 Wikipedia `List_of_political_parties_in_*` articles (`Ivory Coast`, `Cameroon`, `Guinea`, `Sierra Leone`, `Liberia`), upgraded `ci-cojep` (`Q2577116`) and `lr-npp` (`Q1142176`, official JPG logo), added the 2023 House seat (`1/73`) to `lr-linu`, and added **71 remaining non-defunct parties** (`CI +16`, `CM +10`, `GN +22`, `SL +9`, `LR +14` incl. 4 1-seat House parties `lr-lrp`, `lr-mpc`, `lr-ndc`, `lr-volt` and 3 CDC constituent parties; 33 new Wikidata QIDs, 5 verified official Wikipedia logos `ci-eds`, `gn-upr`, `gn-pades`, `sl-pdp`, `lr-npp`, 67 SVG monograms), bringing the 5-country total to **131 active parties** (`CI 28`, `CM 23`, `GN 33`, `SL 19`, `LR 28`; **31** verified official logos, **100** SVG monograms, 0 missing).
- Ran a Wikidata, French/English Wikipedia, Wikimedia Commons, and verified official-website logo pass across `CI`, `CM`, `GN`, `SL`, and `LR`: upgraded **+6 fallback parties** with verified official logos (`ci-ppaci` frwiki PNG, `cm-udc` `udc-cdu.cm` PNG, `cm-mrc` frwiki JPG, `cm-upc` Commons SVG flag, `cm-pdc` frwiki PNG, `cm-cpp` `cameroonpeoplesparty.com` JPG), refreshed `lr-twp` with its Commons SVG flag, and added **+12 Wikidata QIDs / frwiki links** and **+3 official websites** (`cm-udc`, `cm-mrc`, `cm-cpp`), bringing the 5-country total to **37/131** verified official logos (`CI 8/28`, `CM 10/23`, `GN 6/33`, `SL 4/19`, `LR 9/28`; 94 SVG monograms, 0 missing).

## 15 December 2026 — Central African Republic, Republic of the Congo, Equatorial Guinea, Gabon & Guinea-Bissau

- Added the final 5 unadded sovereign states — **Central African Republic (`CF`)**, **Republic of the Congo (`CG`)**, **Equatorial Guinea (`GQ`)**, **Gabon (`GA`)**, and **Guinea-Bissau (`GW`)** — to `scripts/build-geography.mjs` as unsplit national territories (rebuilt `data/geography.json`: **238 territories**, 100% of UN member and observer states worldwide) and added all 5 national flags to `web/flags.js`.
- Added **74 verified parties** across the 5 countries to `data/world-parties.json` (**63** Wikidata QIDs, **24** verified official Wikipedia/Commons logos, **50** SVG monograms, 0 missing):
  - **Central African Republic (`CF`, 15, 5 official logos)**: 2025–26 & 2020–21 National Assembly — `cf-mcu` (84/144, `main-government`), `cf-urca` (`main-opposition`), `cf-knk`, `cf-mlpc` (SI/PA), `cf-mouni`, `cf-rdc`, `cf-patrie`, `cf-ce`, `cf-undp`, `cf-pgd`, `cf-unader`, `cf-unir`, `cf-fpp` (SI), `cf-psd`, and `cf-adp`.
  - **Republic of the Congo (`CG`, 15, 7 official logos)**: Jul 2022 National Assembly (151 seats) — `cg-pct` (112, `main-government`, PA), `cg-upads` (7, `main-opposition`), `cg-udh-yuki` (7), `cg-mar` (4), `cg-prl` (2), `cg-club2002` (2), `cg-drd` (2), `cg-rdps` (2), `cg-urdc` (1), plus `cg-mcddi` (IDC-CDI), `cg-rdd`, `cg-udr-mwinda`, `cg-rc`, `cg-fdn`, and `cg-ufd`.
  - **Equatorial Guinea (`GQ`, 12, 4 official logos)**: Nov 2022 Chamber of Deputies (100 seats) & Senate (55 seats) — `gq-pdge` (100/100, `main-government`), `gq-cpds` (`main-opposition`, SI/PA), plus `gq-pcsd`, `gq-ci`, `gq-up` (IDC-CDI), `gq-ppge` (IDC-CDI), `gq-maib`, `gq-adp`, `gq-udnge`, `gq-psge`, `gq-ap` (IDC-CDI), and `gq-fdr`.
  - **Gabon (`GA`, 16, 4 official logos)**: Sep–Oct 2025 National Assembly (145 seats) — `ga-udb` (101, `main-government`), `ga-pdg` (17, `main-opposition`, IDC-CDI), `ga-rpm` (3), `ga-un` (2), `ga-sdg` (2), `ga-upr` (1), `ga-fds` (1), `ga-psd` (1), `ga-rnr` (1), `ga-bdc` (1), plus `ga-ld`, `ga-clr`, `ga-pgp` (SI), `ga-psg`, `ga-upg`, and `ga-rnb-rpg`.
  - **Guinea-Bissau (`GW`, 16, 4 official logos)**: Jun 2023 National People's Assembly (102 seats) — `gw-paigc` (54 via PAI – Terra Ranka, 39.42%, `main-opposition`, SI/PA), `gw-madem` (29, 24.39%), `gw-prs` (12, 14.98%), `gw-ptg` (6, 8.17%), `gw-apu-pdgb` (1, 4.44%), plus `gw-um`, `gw-pnd`, `gw-pcd`, `gw-psd`, `gw-mdg`, `gw-rgb-mb`, `gw-frepasna`, `gw-pusd`, `gw-psgb`, `gw-lipe` (Global Greens), and `gw-pds`.
- Audited all 5 Wikipedia `List_of_political_parties_in_*` articles (`Central African Republic`, `Republic of the Congo`, `Equatorial Guinea`, `Gabon`, `Guinea-Bissau`) and added **60 remaining non-defunct parties** (`CF +7`, `CG +14`, `GQ +24`, `GA +6`, `GW +9`; excluded dissolved/historical entries such as `UFDR`, `Löndö Association`, `URD`/`FDU`, `MAD`/`MCD`/`UGDD`, `APU`/`PPG`; 34 new Wikidata QIDs, +2 official SVG flags `gq-ub` & `gw-pt`, 58 SVG monograms), bringing the 5-country total to **134 active parties** (`CF 22`, `CG 29`, `GQ 36`, `GA 22`, `GW 25`; **26** verified official logos, **108** SVG monograms, 0 missing).
- Ran a Wikidata and French/Spanish/Portuguese Wikipedia logo pass across `CF`, `CG`, `GQ`, `GA`, and `GW`: upgraded **+8 fallback parties** with verified official logos (`cf-patrie` frwiki JPG, `cf-undp` frwiki JPG, `cf-adp` frwiki JPG, `cf-fodem` frwiki JPG, `cg-must` frwiki PNG, `gq-monalige` eswiki PNG, `ga-upg` frwiki JPG, `gw-apu-pdgb` frwiki WebP — completing 100% of Guinea-Bissau's 5 parliamentary parties) and added **+7 Wikidata QIDs / Wikipedia links** (`cf-patrie`, `gq-pcsd`, `gq-ci`, `gq-cld`, `gq-monalige`, `gq-ucd`, `gw-mp`), bringing the 5-country total to **34/134** verified official logos (`CF 9/22`, `CG 8/29`, `GQ 6/36`, `GA 5/22`, `GW 6/25`; 100 SVG monograms, 0 missing).

## 15 December 2026 — Abkhazia, South Ossetia & Bougainville (Separate-Ballot Autonomous Territories)

- Added **Abkhazia (`GE-AB`)** and **South Ossetia (`GE-OS`)** under Georgia (`GE`) and **Bougainville (`PG-NSB`)** under Papua New Guinea (`PG`) as independent separate-ballot autonomous territories in `scripts/build-geography.mjs` (rebuilt `data/geography.json`), `web/state.js` (`SEPARATE_TERRITORIES` / `SEPARATE_REGION_COUNTRY`), `web/app.js`, and `web/flags.js` (flags for `AB`, `OS`, and `NSB`).
- Added **28 verified parties** across the 3 territories to `data/world-parties.json` (**27** Wikidata QIDs, **10** official websites, **18** verified official Wikipedia/Commons logos, **10** SVG monograms, 0 missing):
  - **Abkhazia (`GE-AB`, 10, 8 official logos)**: Mar 2022 People's Assembly (35 seats) — `ge-ab-amtsakhara` (4, `main-government`), `ge-ab-aitaira` (1, `junior-government`), `ge-ab-ua` (`junior-government`), `ge-ab-fnua` (`main-opposition`), `ge-ab-peda`, `ge-ab-ainar`, `ge-ab-cpa` (UCP-CPSU), `ge-ab-ppa`, `ge-ab-apsny`, and `ge-ab-sdpa`.
  - **South Ossetia (`GE-OS`, 12, 9 official logos)**: Jun 2024 Parliament (34 seats) — `ge-os-nykhas` (10, `main-government`), `ge-os-uo` (7, `main-opposition`), `ge-os-ppso` (5, `junior-government`), `ge-os-cpso` (3, UCP-CPSU), plus `ge-os-up`, `ge-os-uop`, `ge-os-fsp`, `ge-os-iron`, `ge-os-dp`, `ge-os-fj`, `ge-os-if`, and `ge-os-pa`.
  - **Bougainville (`PG-NSB`, 6, 1 official logo)**: Sep 2025 general election — `pg-nsb-bpap` (64.93% presidential vote, `main-government`), `pg-nsb-nbp` (12.38%, `main-opposition`), plus `pg-nsb-bpc`, `pg-nsb-bim`, `pg-nsb-blp`, and `pg-nsb-biup`.

## 15 December 2026 — Ongoing Civil War Belligerents

- Audited all major ongoing civil wars worldwide against existing catalog entries (preserving already-present belligerents such as `mm-nug`, `mm-kio`, `mm-knu`, `mm-knpp`, `mm-rcss`, `mm-sspp`, `mm-uwsp`, `ye-houthis`, `ye-stc`, `so-al-shabaab`, `cd-m23`, `cd-afc`, `sy-hts`, `sy-pyd`, `ss-splm-io`, `ss-nas`, `af-taliban`, `af-nrf`, `af-aff`) and added **46 missing armed political belligerents** across **16 countries** to `data/world-parties.json` (**42** Wikidata QIDs, **37** verified official Wikipedia/Commons emblems & flags, **9** SVG monograms, 0 missing):
  - **Sudan (`SD`, 6)**: `sd-saf` (SAF), `sd-rsf` (RSF), `sd-slm-nur`, `sd-slm-minnawi`, `sd-jem`, `sd-splmn-hilu`.
  - **Myanmar (`MM`, 6)**: `mm-sac` (SAC/Tatmadaw), `mm-ula-aa` (ULA/Arakan Army), `mm-mndaa`, `mm-tnla` (PSLF/TNLA), `mm-cnf`, `mm-nmsp`.
  - **Yemen (`YE`, 3)**: `ye-plc` (Presidential Leadership Council), `ye-nrc` (National Resistance), `ye-aqap`.
  - **Libya (`LY`, 2)**: `ly-gnu` (Government of National Unity), `ly-lna` (Libyan National Army).
  - **Ethiopia (`ET`, 2)**: `et-fano` (`ET-AM` regional), `et-ola` (`ET-OR` regional).
  - **Syria (`SY`, 2)**: `sy-sdf` (SDF), `sy-sna` (SNA).
  - **DR Congo (`CD`, 3)**: `cd-wazalendo`, `cd-adf`, `cd-codeco`.
  - **Sahel (`ML`, `BF`, `NE`, 6)**: `ml-fla` (Azawad Liberation Front), transnational `JNIM` (`ml-jnim`, `bf-jnim`, `ne-jnim`, shared `Q28877411`), and transnational `ISSP` (`ml-issp`, `ne-issp`, shared `Q36504631`).
  - **Central African Republic (`CF`, 3)**: `cf-cpc`, `cf-upc`, `cf-3r`.
  - **Cameroon (`CM`, 2)**: `cm-ambazonia` (Interim Government of Ambazonia), `cm-agovc`.
  - **Colombia (`CO`, 4)**: `co-eln`, `co-emc`, `co-sm`, `co-cdg` (AGC).
  - **Nigeria (`NG`, 3)**: `ng-bokoharam`, `ng-iswap`, `ng-ipob`.
  - **Haiti (`HT`, 1)**: `ht-viv-ansanm`.
  - **Afghanistan (`AF`, 1)**: `af-isisk`.
  - **Mozambique (`MZ`, 1)**: `mz-ismp`.
  - **Somalia (`SO`, 1)**: `so-iss`.

## 15 December 2026 — National vs. Local/Regional Seat Filtering Fix

- Audited all 4 party catalogs (`parties.json`, `north-america-parties.json`, `territory-parties.json`, `world-parties.json`) and identified why parties like `ZM` (*For the Future*) in Ukraine displayed `4073 seats` (and `PP` in Spain `23412`, `Labour` in the UK `4595`, `Belaya Rus` `3234`, `STAN` in Czechia `3073`): `seatStrength` in `web/parties.js` took `Math.max()` over all `parliamentaryRepresentation` rows without excluding combined regional/local/municipal/councillor/upper-house chambers.
- Updated `web/parties.js` (`seatStrength` and `hasParl`) and `web/app.js` (`NON_NATIONAL_CHAMBER`) to prefer national lower-chamber seats and exclude local, municipal, councillor, combined-regions, upper-house, and European Parliament totals from national seat badges and sorting (`epm-ua-zm` now shows its 17 Verkhovna Rada seats rather than 4,073 combined regional seats).
- Updated all universal autofill presets in `web/app.js` (`Largest party (#1)`, `Runner-up (#2)`, `Main government party`, `Main opposition party`, `Oldest party`, `Newest party`, `Random parliamentary`) to guarantee 100% fill across all visible countries and separate-ballot territories: in absolute monarchies and non-party regimes (`SA`, `AE`, `QA`, `OM`, `BH`, `BN`, `SZ`, `VA`, `AF`, `ER`, `EH`, `SD`, `LY`, `SO`, `PG-NSB`), the ruling royal house or governing authority now ranks first for both `Largest party (#1)` and `Main government party` ahead of non-partisan council placeholders, and every preset falls back gracefully when roles/dates/seats are absent (e.g. `JO`, `GW`, `TO`, `MH`, `NR`, `GP`, `RE`, `NF`).
- Verified all 100 major global parties requested by the user: added **Centrist Reform Alliance** (`jp-cra`, Japan, `Q137787102`, Feb 2026 49 seats, official SVG logo, `https://craj.jp/`) and **Defenders of the Homeland** (`co-dlp`, Colombia, `Q140034366`, ruling party, official SVG logo, `https://defensoresdelapatria.org/`) to `data/world-parties.json`, and updated `ru-ur` in `data/parties.json` to display `englishName: "United Russia"` with `"ER"` alias (100/100 verified).

## 15 December 2026 — Socialist International (SI) Full Membership Audit

- Audited all **192** Socialist International (SI) full, consultative, observer, suspended, and former member parties across `data/parties.json`, `data/north-america-parties.json`, `data/territory-parties.json`, and `data/world-parties.json` against the official SI directory:
  - Added `"Socialist International"` to `internationalAffiliations` on **75 existing parties** that were missing the tag (and added `Partij van de Arbeid`/`PvdA` aliases to `nl-pro` and `Nowa Lewica` alias to `pl-lewica`).
  - Added **7 missing active SI parties** to `data/world-parties.json`: **Belarusian Social Democratic Party (People's Assembly)** (`by-bsdp-nh`, `Q2491997`, official SVG logo, `https://hramada.org/`), **Social Democrats for the Development of Georgia** (`ge-sdd`, `Q12869416`, official SVG logo), **Social Democratic Party of Hungary** (`hu-mszdp`, `Q897658`, official PNG logo), **Latvian Social Democratic Workers' Party** (`lv-lsdsp`, `Q1573271`, official SVG logo), **Sahrawi Movement for Peace** (`eh-msp`, `Q137641880`), **Rally of Social Democrats for the Progress of Haiti** (`ht-rsd`), and **Labour Party of Kenya** (`ke-lpk`).

## 15 December 2026 — Progressive Alliance (PA) Full Membership Audit

- Audited all **141** Progressive Alliance (PA) member, participant, observer, and former member parties across `data/parties.json`, `data/north-america-parties.json`, `data/territory-parties.json`, and `data/world-parties.json`:
  - Added `"Progressive Alliance"` to `internationalAffiliations` on **51 existing parties** that were missing the tag (without creating duplicates).
  - Added **6 missing active PA parties** to `data/world-parties.json`: **Belarusian Social Democratic Party (Hramada)** (`by-bsdp-h`, `Q815276`, official SVG logo), **Belarusian Left Party "A Just World"** (`by-just-world`, `Q772928`, official SVG logo), **Freedom and Democracy for the Republic** (`ci-lider`, `Q15985238`, official frwiki PNG logo), **Raíces** (`gt-raices`, `Q135069805`), **Citizen Convergence** (`cg-cc`), and **Association for Democratic Socialism** (`in-ads`), plus ensured `tn-ptt` (Tunisian Labour Party) carries the PA affiliation.

## 15 December 2026 — Global Greens (GG) Full Membership Audit

- Audited all **146** Global Greens (GG) full, associate, observer, suspended, and former member parties across all four regional federations (**European Green Party**, **African Greens Federation**, **Asia Pacific Greens Federation**, and **Federation of Green Parties of the Americas**) in `data/parties.json`, `data/north-america-parties.json`, `data/territory-parties.json`, and `data/world-parties.json`:
  - Added `"Global Greens"` to `internationalAffiliations` on **35 existing parties** that were missing the tag (without creating duplicates).
  - Added **47 missing active GG parties** across Europe, Africa, Asia-Pacific, and the Americas to `data/world-parties.json` with regional federation tags, Wikidata QIDs, Wikipedia URLs, regional ISO codes where applicable (`ca-pvq` -> `CA-QC`, `it-verdi-bz` -> `IT-32`), **6 verified official Wikipedia/Commons logos** (`ad-verds`, `hr-orah`, `it-verdi-bz`, `ru-za`, `ca-pvq`, `mn-mgp`), and green SVG monograms for the remaining 41 entries.

## 15 December 2026 — Centrist Democrat International (CDI–IDC) Full Membership Audit

- Audited all **152** Centrist Democrat International (CDI–IDC) full, extraordinary, associate, observer, suspended, former, and regional federation (**EPP**, **ODCA**, **IDC.Africa**) member parties across `data/parties.json`, `data/north-america-parties.json`, `data/territory-parties.json`, and `data/world-parties.json`:
  - Added `"Centrist Democrat International"` (and corresponding regional federation where absent) to `internationalAffiliations` on **68 existing parties** that were missing the tag (76 were already tagged, 0 duplicates).
  - Added **8 missing CDI–IDC parties** to `data/world-parties.json`: **BPF Party** (`by-bpf`, `Q1729022`, official SVG logo, `https://narodny.org/`), **Christian Democratic Union** (`lv-kds`, `Q763974`, official PNG logo), **Christian Democratic Party** (`pe-pdc`, `Q2723963`, official PNG logo), **Cuban Democratic Directorate** (`cu-ddc`, `Q5192011`, `https://www.directorio.org/`), **Cuban Democratic Project** (`cu-pdc-proj`), **Christian Democratic Movement of Hungarians in Romania** (`ro-rmkdm`), **Centrist Bloc Gaïndé** (`sn-bcg`, `Q2906737`), and **Progressive Surinamese People's Party** (`sr-psv`, `Q2661095`), with SVG monograms for the 5 entries lacking official Commons/Wikipedia logos.

## 15 December 2026 — International Democracy Union (IDU) Full Membership Audit

- Audited all **205** International Democracy Union (IDU) direct, associate, observer, former, and regional federation (**EPP**, **ECR**, **UPLA**, **DUA**, **APDU**, and **CDU**) member parties across `data/parties.json`, `data/north-america-parties.json`, `data/territory-parties.json`, and `data/world-parties.json`:
  - Added `"International Democracy Union"` (and corresponding regional federation where absent) to `internationalAffiliations` on **120 existing parties** that were missing the tag (84 were already tagged, 0 duplicates).
  - Added the **1 missing IDU/UPLA organization** to `data/world-parties.json`: **Assembly of the Cuban Resistance** (`cu-arc`, `Q104872186`, `Asamblea de la Resistencia Cubana`, exiled coalition, with SVG monogram).

## 15 December 2026 — Liberal International (LI) Full Membership Audit

- Audited all **198** Liberal International (LI) full, associate, cooperating, observer, suspended, former, and regional partner network (**ALDE**, **Africa Liberal Network**, **CALD**, **RELIAL**, and **Arab Liberal Federation**) parties across `data/parties.json`, `data/north-america-parties.json`, `data/territory-parties.json`, and `data/world-parties.json`:
  - Added `"Liberal International"` (and corresponding regional network where absent) to `internationalAffiliations` on **87 existing parties** that were missing the tag (80 were already tagged, 0 duplicates).
  - Verified and excluded 11 defunct historical organizations (`ba-lds`, `kh-hrp`, `gr-drassi`, `gt-mr`, `il-shinui`, `ke-ldp`, `mk-lp`, `pl-n`, `es-pdecat`, `es-cdc`, `am-hhsh`).
  - Added **20 missing active/exiled/banned LI parties** to `data/world-parties.json` including **ANAMOLA** (`mz-anamola`, `Q136689415`, official logo), **Liberal Democratic Party** (`tr-ldp`, `Q1509049`, official PNG logo), **European Party of Ukraine** (`ua-epu`, `Q2617120`, official SVG logo), **Liberal Reformist Party / PPR** (`md-plr`, `Q13420023`, official PNG logo), **Power of People** (`ua-sl`, `Q20092981`), **People's Freedom Party** (`ru-parnas`, `Q1559990`), **Citizens' Party for Revival** (`ml-pcr`, `Q3366190`), **Livres** (`br-livres`), and 12 additional regional affiliates with SVG monograms.

## 15 December 2026 — Pirate Parties International (PPI) Full Membership Audit

- Audited all **41** Pirate Parties International (PPI) and **European Pirate Party (PPEU)** full, associate, observer, and former member parties across `data/parties.json`, `data/north-america-parties.json`, `data/territory-parties.json`, and `data/world-parties.json`:
  - Added `"Pirate Parties International"` and `"European Pirate Party"` to `internationalAffiliations` on **9 existing parties** in `data/parties.json` (`at-pirate-party-of-austria`, `gr-pirate-party-of-greece`, `hu-mkkp`, `it-italian-pirate-party` + `"Pirati"` alias, `nl-pirate-party-of-the-netherlands`, `no-pirate-party-of-norway`, `rs-pirate-party-of-serbia`, `es-pirates-of-catalonia`, `gb-pirate-party`; 13 were already tagged).
  - Verified and excluded defunct historical entries (`nz-internet`, `es-pirata`) and added **15 missing active/unregistered PPI parties** to `data/world-parties.json` with **7 verified official Wikipedia logos** (`au-pirate`, `be-pirate`, `pl-pirate`, `ro-pirate`, `ru-pirate`, `ch-pirate`, `ua-pirate`) and SVG monograms for the remaining 8 (`by-pirate`, `ee-pirate`, `hu-pirate`, `il-pirate`, `lv-pirate`, `pt-pirate`, `si-pirate`, `tr-pirate`, `ve-pirate` minus any existing).

## 15 December 2026 — International Humanist Party (IHP / PHI) Full Membership Audit

- Audited all **19** International Humanist Party (IHP / PHI, Siloist Humanist International) national sections across `data/parties.json`, `data/north-america-parties.json`, `data/territory-parties.json`, and `data/world-parties.json`:
  - Added `"International Humanist Party"` to `internationalAffiliations` on **5 existing parties** (`ao-pha`, `ar-ph`, `cl-ph`, `it-humanist-party`, `es-humanist-party`), avoiding unrelated humanist-named parties (`epm-fr-lfh` La France Humaniste, `Q17624582` Mexican Partido Humanista).
  - Added **13 missing active/unregistered IHP national sections** to `data/world-parties.json` (`be-ph`, `bo-ph`, `br-ph`, `co-ph`, `cr-ph`, `ci-ph`, `ec-ph`, `fr-ph`, `gr-ph`, `is-ph`, `in-ph`, `mx-ph-ihp`, `py-ph`, `uy-ph` minus any existing) with **2 official Wikipedia/Commons logos** (`is-ph`, `py-ph`) and orange `#F26522` SVG monograms for the remaining entries.

## 15 December 2026 — International Alliance of Libertarian Parties (IALP) Full Membership Audit

- Audited all **35** International Alliance of Libertarian Parties (IALP) founding, full, associate, and former member parties across `data/parties.json`, `data/north-america-parties.json`, `data/territory-parties.json`, and `data/world-parties.json`:
  - Added `"International Alliance of Libertarian Parties"` to `internationalAffiliations` on **19 existing parties** (`ar-lla`, `au-lib`, `epm-be-volksliga`, `ca-libertarian`, `epm-cz-voluntia`, `epm-cz-svobodni`, `ci-lider`, `epm-fr-plib`, `ge-girchi-mf`, `epm-de-pdv`, `jm-uic`, `epm-nl-lp`, `epm-no-kap`, `epm-pl-nn`, `es-libertarian-party`, `sr-da91`, `ch-libertarian-party-switzerland`, `gb-scottish-libertarian-party`, `us-lp`).
  - Added **16 missing active/unregistered IALP parties** to `data/world-parties.json` (`ao-pl-ialp`, `am-dzayn`, `co-ml`, `ge-fpp`, `hu-la75`, `hu-lp`, `it-ml`, `ke-nlp-lib`, `mx-ml`, `np-nlp`, `pt-pl`, `ru-lpr` `Q4260867`, `za-lipsa`, `se-klp` `Q3366490`, `ua-vn`, `gb-lpuk` `Q3997368`) with **2 official Wikipedia logos** (`se-klp`, `gb-lpuk`) and gold/black `#F2C200` SVG monograms for the remaining 14.

## 15 December 2026 — International Socialist Network (SOVINTERN) Full Membership Audit

- Audited all **92** International Socialist Network (**SOVINTERN – For Socialism in the 21st Century**) founding, member, signatory, and affiliated parties/movements across `data/parties.json`, `data/north-america-parties.json`, `data/territory-parties.json`, and `data/world-parties.json`:
  - Added `"SOVINTERN"` to `internationalAffiliations` on **57 existing parties** across all four catalogs without creating duplicates.
  - Added **35 missing active/unregistered SOVINTERN parties and movements** to `data/world-parties.json` — including **Authentic Socialist Party** (`ar-psa`, `Q4825877`, official PNG logo), **New Communist Party of Yugoslavia** (`rs-nkpj`, `Q1559430`, official SVG logo), **Communist Party (Switzerland)** (`ch-pc`, `Q16587364`, official logo), **United People for Social Renovation** (`cm-purs`, `Q48809388`), **Romanian Socialist Party** (`ro-psr`), and 30 additional regional/national SOVINTERN movements with crimson `#C8102E` SVG monograms.

## 15 December 2026 — Patriots Network (PN) Full Membership Audit

- Audited all **28** Patriots Network (PN) parties and participating organizations across `data/parties.json`, `data/north-america-parties.json`, and `data/world-parties.json` (distinguishing `"Patriots Network"` from `"Patriots.eu"` / `"Patriots for Europe"`):
  - Added `"Patriots Network"` to `internationalAffiliations` on **27 existing parties** (`be-vb`, `bg-vaz`, `co-cd`, `hr-domino`, `do-fp`, `do-pqdc`, `do-prsc`, `sv-ni`, `fr-rn`, `epm-ge-ppg`, `de-afd`, `hn-pnh`, `in-bjp`, `it-lega`, `jp-sanseito`, `md-ppda`, `nl-fvd`, `py-anr`, `pe-rp`, `pl-pis`, `pt-ch`, `ro-aur`, `sk-republika`, `si-sds`, `es-vox`, `es-salf`, `us-gop`).
  - Added **Republicans for National Renewal** (`us-rnr`, `Q111947549`, `https://rnrenewal.org/`, SVG monogram) to `data/world-parties.json`.

## 15 December 2026 — Progressive International (PI) Full Membership Audit

- Audited all **36** Progressive International (PI) founding, full, associate, and indirectly affiliated (**DiEM25**, **Coalition for Revolution (CORE)**) parties and political movements across `data/parties.json`, `data/north-america-parties.json`, and `data/world-parties.json`:
  - Added `"Progressive International"` (plus `"DiEM25"` / `"Coalition for Revolution"` where applicable) to `internationalAffiliations` on **17 existing parties** (`af-spa`, `al-lb`, `cl-fa`, `co-ph`, `co-tsc`, `cr-fa`, `sz-pudemo`, `epm-de-mera`, `gt-semilla`, `hn-libre`, `ke-cpmk`, `na-lpm`, `ng-aac`, `ng-swl`, `pk-hkp`, `pl-razem`, `tz-act`; 7 were already tagged).
  - Added **12 missing active/unregistered PI organizations** to `data/world-parties.json` (`cl-ukamau`, `co-cdp`, `hn-luchemos`, `it-mera25`, `it-officine`, `ng-core`, `ng-tib`, `pl-as`, `za-abm` `Q644673`, `se-mera25`, `ch-fa` `Q65127119`, `gb-momentum` `Q22079985`) with **5 official Wikipedia logos** (`it-mera25`, `se-mera25`, `za-abm`, `ch-fa`, `gb-momentum`) and SVG monograms for the remaining 7.

## 15 December 2026 — International Peoples' Assembly (IPA / AIP) Full Membership Audit

- Audited all **66** International Peoples' Assembly (IPA / AIP) founding, member, and regional network (**ALBA Movimientos**, **Pan Africanism Today**, **WAPO**) parties and revolutionary movements across `data/parties.json`, `data/north-america-parties.json`, and `data/world-parties.json`:
  - Added `"International Peoples' Assembly"` (and corresponding regional network where applicable) to `internationalAffiliations` on **42 existing parties** across all catalogs without creating duplicates.
  - Added **24 missing active/unregistered IPA organizations** to `data/world-parties.json` — including **Evita Movement** (`ar-evita`, `Q30904600`, official SVG logo), **Landless Workers' Movement** (`br-mst`, `Q852277`, official PNG logo), **Union of Cypriots** (`cy-uoc`, `Q50948162`, official PNG logo), **Russian United Labour Front / ROT Front** (`ru-rotfront`, `Q3753674`, official PNG logo), **All-African People's Revolutionary Party** (`us-aaprp`, `Q4727764`, official PNG logo), **Malcolm X Grassroots Movement** (`us-mxgm`), **Party of Deglobalization** (`fr-pardem`), **Green Party of Venezuela** (`ve-pvv`), and 16 additional ALBA Movimientos / IPA organizations with SVG monograms.

## 15 December 2026 — International League of Peoples' Struggle (ILPS) Full Membership Audit

- Audited all **34** International League of Peoples' Struggle (ILPS) member, observer, and national chapter organizations across `data/parties.json`, `data/north-america-parties.json`, and `data/world-parties.json`:
  - Added `"International League of Peoples' Struggle"` to `internationalAffiliations` on **15 existing parties** (`cy-uoc`, `ec-pcmle`, `gr-koe`, `ke-cpmk`, `mx-pcmlm`, `mx-fpr`, `ps-pflp`, `ph-makabayan`, `ph-bayanmuna`, `ph-gabriela`, `us-frso`, `us-african-people-s-socialist-party`, `us-apl`, `us-fsp`, `us-psl`).
  - Added **19 missing active/unregistered ILPS organizations** to `data/world-parties.json` — including **Bagong Alyansang Makabayan** (`ph-bayan`, `Q4842068`, official SVG logo), **National Democratic Front of the Philippines** (`ph-ndfp`, `Q3707111`, official SVG flag), **Moro Islamic Liberation Front** (`ph-milf`, `Q64611`, official PNG seal), **32 County Sovereignty Movement** (`ie-32csm`, `Q2641332`), **Kurdistan National Congress** (`iq-knk`, `Q5725648`), **Liberation Road** (`us-lr`), **West Papua National Committee** (`id-knpb`), **MOVADEF** (`pe-movadef`), and 11 additional ILPS revolutionary/liberation organizations with SVG monograms.

## 15 December 2026 — World Anti-Imperialist Platform (WAP) Full Membership Audit

- Audited all **84** World Anti-Imperialist Platform (WAP) founding, member, and declaration-signatory parties across `data/parties.json`, `data/north-america-parties.json`, and `data/world-parties.json`:
  - Added `"World Anti-Imperialist Platform"` to `internationalAffiliations` on **43 existing parties** across all catalogs (20 were already tagged, including `fr-urc` Union for Communist Reconstruction; 0 duplicates).
  - Added **20 missing active/unregistered WAP parties** to `data/world-parties.json` — including **Communist Party of Belgium** (`be-pcb-kpb`, `Q1789010`, official SVG logo), **Communist Party of Quebec** (`ca-pcq`, `CA-QC`, `Q3366209`, official PNG logo), **Pole of Communist Revival in France** (`fr-prcf`, `Q1694377`, official PNG logo), **Workers' Party of Ireland** (`ie-wp`, `Q1860218`, official SVG logo), **Communist Party (Italy)** (`it-pc-rizzo`, `Q5154557`, official SVG logo), **Communist Party of the Peoples of Spain** (`es-pcpe`, `Q2386352`, official SVG logo), **Hungarian Workers' Party** (`hu-munkaspart`, `Q584730`), **Italian Communist Party** (`it-pci`, `Q25338960`), and 12 additional WAP parties/movements with SVG monograms.

## 15 December 2026 — International Anti-Imperialist League (AIL / LAI) Full Membership Audit

- Audited all **20** International Anti-Imperialist League (AIL / LAI, founded in Cauca, Colombia, April 2026) organizing-committee, member, and participating political organizations across `data/parties.json`, `data/north-america-parties.json`, and `data/world-parties.json`:
  - Added `"International Anti-Imperialist League"` to `es-pcpe` (Communist Party of the Peoples of Spain).
  - Added **19 missing active/unregistered AIL organizations** to `data/world-parties.json` — including **Communist Party of Norway** (`no-nkp`, `Q587803`, `https://www.nkp.no/`), **FRDDP** (`br-frddp`), **Alvorada do Povo** (`br-adp`), **Corriente del Pueblo – Sol Rojo** (`mx-sol-rojo`), **FDLP** (`ec-fdlp`), **Roter Bund** (`de-roter-bund`), **Kampkomiteen** (`no-kampkomiteen`), **Partizan** (`tr-partizan`), **Ka Ubuntu** (`re-ka-ubuntu`, Réunion), and 10 additional AIL organizations with crimson `#B71C1C` SVG monograms.

## 15 December 2026 — For the Freedom of Nations! (За свободу наций!) Full Membership Audit

- Audited all **30** *For the Freedom of Nations!* (*За свободу наций!*) founding, Standing Committee, and General Assembly member parties across `data/parties.json`, `data/north-america-parties.json`, and `data/world-parties.json`:
  - All **30/30** parties were already present with full metadata, Wikidata QIDs, and official logos (`dz-fln`, `az-yap`, `by-br`, `br-pt`, `bg-abv`, `kh-cpp`, `cf-mcu`, `cn-ccp`, `cu-pcc`, `et-pp`, `gh-ndc`, `id-golkar`, `ir-icp-motalefeh`, `la-lprp`, `lb-fpm`, `mz-frelimo`, `mm-usdp`, `na-swapo`, `np-ncp`, `ni-fsln`, `ng-adp`, `kp-wpk`, `pk-pmln`, `ru-ur`, `epm-rs-snp`, `za-anc`, `tj-pdpt`, `epm-tr-vatan`, `ve-psuv`, `zw-zanupf`); added `"For the Freedom of Nations!"` to `internationalAffiliations` on all 30 records without creating duplicates.

## 15 December 2026 — African Socialist International (ASI) Full Membership Audit

- Audited the **African Socialist International (ASI)** transnational sections and affiliated mass organization:
  - Updated existing `us-african-people-s-socialist-party` in `data/north-america-parties.json` with `"African Socialist International"` and the official Wikipedia APSP logo (`File:African People's Socialist Party logo.png`).
  - Added 5 transnational APSP national sections (`bs-apsp`, `na-apsp`, `sl-apsp`, `za-apsp`, `gb-apsp`, sharing `Q4689879` and the official APSP logo so bordering sections like Namibia and South Africa merge cleanly) plus **International People's Democratic Uhuru Movement** (`us-inpdum`, `https://inpdum.org/`, SVG monogram) to `data/world-parties.json`.

## 15 December 2026 — International Meeting of Communist and Workers' Parties (IMCWP / SolidNet) Full Membership Audit

- Audited all **121** International Meeting of Communist and Workers' Parties (IMCWP / SolidNet) member, working-group, and participating communist/workers' parties across `data/parties.json`, `data/north-america-parties.json`, and `data/world-parties.json`:
  - Added `"IMCWP"` to `internationalAffiliations` on **21 existing parties** that were missing the tag (81 were already tagged, 0 duplicates; excluded defunct 1921–1940 `ch-kps`).
  - Added **18 missing active/banned IMCWP communist parties** to `data/world-parties.json` (`at-pda`, `az-akp`, `ba-rkp`, `dk-kp`, `dk-dkp`, `fi-skp`, `fi-ktp`, `de-dkp`, `lv-lsp`, `nl-ncpn`, `mk-skm`, `pl-kpp`, `ru-cpsu-2001`, `sk-kss`, `es-pcte`, `se-skp`, `tr-tkp`, `ua-sku`) — all 18 with verified Wikidata QIDs, Wikipedia URLs, **10 official Wikipedia logos** (`az-akp`, `dk-kp`, `dk-dkp`, `de-dkp`, `lv-lsp`, `nl-ncpn`, `es-pcte`, `se-skp`, `tr-tkp`, `ua-sku`), and crimson `#C8102E` SVG monograms for the remaining 8.

## 15 December 2026 — International Coordination of Revolutionary Parties and Organizations (ICOR) Full Membership Audit

- Audited all **72** ICOR founding, full, inactive, observer, and former member parties across `data/parties.json`, `data/north-america-parties.json`, and `data/world-parties.json`:
  - Added `"ICOR"` to `internationalAffiliations` on **15 existing parties** that were missing the tag (31 were already tagged, 0 duplicates).
  - Added **26 missing active/underground ICOR organizations** to `data/world-parties.json` — including **Party of Labour (Serbia)** (`rs-pr`, `Q2054928`, official PNG logo), **CPI (ML) Mass Line** (`in-cpiml-mass-line`, `Q135440883`, official PNG logo), **Revolutionary Socialist Party (Peru)** (`pe-psr`, `Q17086663`), **UPC–MANIDEM** (`cm-upc-manidem`), **Communist Party of South Africa (Marxist-Leninist)** (`za-cpsa-ml`), and 21 additional ICOR revolutionary organizations with crimson SVG monograms.

## 15 December 2026 — International affiliation naming normalization

- Merged duplicate international affiliation labels across all four catalogs (108 → 61 distinct `internationalAffiliations` values; 21 → 20 `europeanAffiliations`) and rewrote every label as `ABBREVIATION / Full name` (e.g. `Socialist International`, `SI` → `SI / Socialist International`; `Centrist Democrat International`, `IDC-CDI`, `IDC / …` → `CDI / Centrist Democrat International`; `CIPOML` and `ICMLPO` → `ICMLPO / International Conference of Marxist–Leninist Parties and Organizations`). 1,192 party records updated.
- European party federations previously recorded under `internationalAffiliations` (`ALDE`, `European People's Party`, `European Conservatives and Reformists Party`, `European Green Party`, `European Pirate Party`) now live only in `europeanAffiliations` using the existing canonical labels.
- Updated `scripts/enrich-wikidata-metadata.mjs` so future Wikidata enrichment writes the same canonical labels.

## 15 December 2026 — World League for Freedom and Democracy (WLFD / WACL) Full Membership Audit

- Audited documented political parties affiliated with the **World League for Freedom and Democracy (WLFD)** (formerly **World Anti-Communist League / WACL**) and its regional bodies (**APLFD**, **ECWF**, **AOFD**, **NAFFD**, **FEDAL**, **CAL**, **MESC**, **ABN**) across `data/parties.json`, `data/north-america-parties.json`, and `data/world-parties.json`:
  - Added `"WLFD / World League for Freedom and Democracy"` (canonical `ABBR / Name` format) to `internationalAffiliations` on **25 existing parties** (`ao-unita`, `au-alp`, `au-lp`, `bo-adn`, `cr-pln`, `dk-progress-party`, `sv-arena`, `fr-rn`, `de-cdu`, `in-inc`, `it-msft`, `jp-ldp`, `kr-ppp`, `lb-kataeb`, `mx-pan`, `mz-renamo`, `ni-plc`, `nz-lab`, `py-anr`, `tw-kmt`, `ua-organization-of-ukrainian-nationalists`, `gb-con`, `gb-uup`, `us-gop`, `vn-viettan`).
  - Excluded defunct `gt-mln` (National Liberation Movement, dissolved 1999) and added **4 missing active WLFD/WACL parties** to `data/world-parties.json`: **Croatian Liberation Movement** (`hr-hop`, `Q1287076`, official SVG logo), **Independent Smallholders, Agrarian Workers and Civic Party** (`hu-fkgp`, `Q1006287`, official PNG logo), **National Alliance of Russian Solidarists** (`ru-nts`, `Q523678`, official SVG logo), and **Congress of Ukrainian Nationalists** (`ua-kun`, `Q1519770`, SVG monogram).

## 16 December 2026 — International Conference of Asian Political Parties (ICAPP) Full Membership Audit

- Audited all **256** International Conference of Asian Political Parties (ICAPP) Standing Committee, full, eligible, and participating parties across 40+ Asian, Oceanian, and Eurasian countries/territories in `data/parties.json`, `data/north-america-parties.json`, `data/territory-parties.json`, and `data/world-parties.json`:
  - Added `"ICAPP / International Conference of Asian Political Parties"` (canonical `ABBR / Name` format) to `internationalAffiliations` on **251 existing parties** across all catalogs without creating duplicates.
  - Added **5 missing active ICAPP parties** to `data/world-parties.json`: **Al-Menbar Islamic Society** (`bh-almenbar`, `Q4702888`, official PNG logo), **Front of Followers of the Line of the Imam and the Leader** (`ir-fflil`, `Q5702329`, official SVG logo), **House of Parties of Iran** (`ir-hpi`, SVG monogram), **Armenian Revolutionary Federation in Lebanon** (`lb-tashnag`, `Q4793227`, official PNG logo), and **People's Progressive Party (myPPP)** (`my-myppp`, `Q1002594`, official PNG logo).

## 16 December 2026 — Council of African Political Parties (CAPP) Full Membership Audit

- Audited documented founding, Executive Committee, Standing Committee, and General Assembly member parties of the **Council of African Political Parties (CAPP / CPPA)** across `data/world-parties.json` (distinguishing CAPP from APPI and regional internationals):
  - Added `"CAPP / Council of African Political Parties"` (canonical `ABBR / Name` format) to `internationalAffiliations` on **29 existing African parties** (`dz-fln`, `bi-cnddfdd`, `cd-pprd`, `dj-rpp`, `eg-wafd`, `gq-pdge`, `er-pfdj`, `et-pp`, `gh-ndc`, `gh-npp`, `mr-insaf`, `mr-tewassoul`, `ma-pjd`, `ma-istiqlal`, `mz-frelimo`, `ne-pnds`, `ng-apc`, `ng-pdp`, `rw-rpf`, `sn-apr`, `za-anc`, `ss-splm`, `sd-ncp`, `tz-ccm`, `td-mps`, `tn-ennahda`, `tn-nidaa`, `ug-nrm`, `zm-pf`).
  - Added **Federal Umma Party** (`sd-fup`, Sudan, `حزب الأمة الفيدرالي`, SVG monogram) to `data/world-parties.json`.

## 16 December 2026 — European People's Party (EPP) Full Membership Audit

- Audited all **99** European People's Party (EPP) ordinary, associate, observer, partner, suspended, and former member parties across `data/parties.json` and `data/world-parties.json`:
  - All **99/99** parties were already present with full metadata, Wikidata QIDs, and official logos (92 already tagged with `"EPP / European People's Party"` in `europeanAffiliations`); added `"EPP / European People's Party"` to the remaining **7** current/former EPP partners and members (`epm-hu-fidesz`, `es-pnv`, `tr-ak-parti`, `lb-lf`, `lb-kataeb`, `ma-istiqlal`, `ma-rni`).
  - Recorded `"EPP"` parliamentary group affiliation separately in `epGroups` (without conflating with organizational membership) for `de-familie` (Familien-Partei Deutschlands), `hu-tisza` (TISZA), `nl-bbb` (BoerBurgerBeweging), and `epm-nl-nsc` (Nieuw Sociaal Contract).

## 16 December 2026 — Hizb ut-Tahrir (HT) Transnational Sections Audit

- Audited all documented national and regional sections of **Hizb ut-Tahrir** (`HT / Hizb ut-Tahrir`, `Q493302`) across 38 requested countries (+ Algeria, Kuwait, Sudan already present = 41 total sections):
  - Ensured all 20 existing `Q493302` records carry `"HT / Hizb ut-Tahrir"` cleanly (updated 3 missing the tag).
  - Added **21 missing documented national/regional sections** (`au-ht`, `az-ht`, `be-ht`, `ca-ht`, `cn-ht`, `dk-ht`, `fr-ht`, `de-ht`, `in-ht`, `id-ht`, `my-ht`, `nl-ht`, `ru-ht`, `za-ht`, `se-ht`, `tz-ht`, `tr-ht`, `tm-ht`, `ua-ht`, `gb-ht`, `us-ht`) to `data/world-parties.json`, recording country-specific bans/proscriptions (including UK Jan 2024, India Oct 2024, Indonesia 2017, Germany 2003, Russia 2003) and linking all sections to `Q493302` and the official Wikimedia Commons SVG flag (`File:Flag_of_Hizb_ut-Tahrir.svg`) so bordering sections merge cleanly on the map.

## 16 December 2026 — Alliance of Liberals and Democrats for Europe Party (ALDE) Full Membership Audit

- Audited all **90** Alliance of Liberals and Democrats for Europe Party (**ALDE**, formerly **ELDR**) full, affiliated, associate, observer, suspended, and former member parties across `data/parties.json` and `data/world-parties.json`:
  - Verified **81** existing ALDE parties already carried `"ALDE / Alliance of Liberals and Democrats for Europe"` in `europeanAffiliations` (including 2025 admissions `si-gs` Gibanje Svoboda, `dk-m` Moderaterne, `bg-pp` Продължаваме промяната, as well as `it-pld` Partito Liberaldemocratico and `epm-it-teamk` Team K in `IT-32`).
  - Added `"ALDE / Alliance of Liberals and Democrats for Europe"` to `europeanAffiliations` on **7** additional current/former ALDE members (`by-belarusian-liberal-party-of-freedom-and-`, `epm-fr-prg`, `hu-hungarian-liberal-party`, `lt-dp`, `epm-pl-uc` Unia Centrum admitted Nov 2026, `pt-ppd-psd`, `ro-pnl`).
  - Added **Italy of Values** (`it-idv`, `Italia dei Valori`, `Q47768`, former ELDR/ALDE member, official Wikipedia PNG logo `logos/it-idv.png`) to `data/world-parties.json`.
  - Added `"Anders"` alias to `be-open-vld` (following Open Vld's rename), kept `mt-m` (`Partit Momentum`) strictly under `EDP / European Democratic Party` (joined May 2025), and moved `epm-fr-ren` (`Renaissance`) from organizational `ALDE` membership to `epGroups: ["Renew"]` to distinguish Renew Europe EP group membership from ALDE Party membership.

## 16 December 2026 — European Conservatives and Reformists Party (ECR) Full Membership Audit

- Audited all **62** European Conservatives and Reformists Party (**ECR / ECRP**, formerly **AECR** and **ACRE**) founding, full, global partner, regional partner, associate, and former member parties across `data/parties.json`, `data/north-america-parties.json`, `data/territory-parties.json`, and `data/world-parties.json`:
  - Verified **32** existing European member parties already carried `"ECR / European Conservatives and Reformists"` in `europeanAffiliations` (including 2026 admissions `dk-dd` Danmarksdemokraterne, `fi-ps` Perussuomalaiset, `is-m` Miðflokkurinn, and `ee-k` Eesti Keskerakond, as well as `fo-ff` Fólkaflokkurin, `hr-domino` DOMiNO, `fr-idl` Identité-Libertés, and `de-wir-burger` Wir Bürger).
  - Added `"ECR / European Conservatives and Reformists"` to `europeanAffiliations` on **25** additional current/former ECR Party members and global/regional partners (`au-lp`, `az-hd`, `by-bpf`, `ca-cpc`, `co-cd`, `fr-dlf`, `ge-conservative-party-of-georgia`, `ke-jubilee`, `xk-pdk`, `mv-ppm`, `epm-me-pzp`, `ma-istiqlal`, `nl-fvd`, `nl-ja21`, `nz-nat`, `epm-mk-vmronp`, `cy-nc-ubp`, `sm-dml`, `epm-rs-djb`, `sk-slovakia`, `es-vox`, `tz-chadema`, `tn-afek`, `tr-ak-parti`, `us-gop`).
  - Excluded **5** dissolved/defunct/merged historical affiliates (`Order, Law and Justice` BG, `Reload Bulgaria` BG, `Christian-Democratic Movement` GE, `New Republic` RO, `M10` RO) and preserved predecessor/renaming metadata (`M10` on `epm-ro-ad`, `Allianz für Fortschritt und Aufbruch` & `Liberal-Konservative Reformer` on `de-wir-burger`, `Obyčajní ľudia a nezávislé osobnosti` / `OĽaNO` on `sk-slovakia`).
  - Distinguished organizational ECR Party membership from **ECR Group** parliamentary membership (`epGroups: ["ECR"]`): moved `be-n-va` (N-VA) to `EFA / European Free Alliance` + `epGroups: ["ECR"]`, moved `epm-ro-pncr` (PNCR) to `ECPM` + `epGroups: ["ECR"]`, and recorded `epGroups: ["ECR"]` on `gr-el`, `lv-as`, `nl-sgp`, and `es-salf` without conflating them with organizational ECR Party membership.

## 16 December 2026 — Revolutionary Communist International (RCI / IMT) Full Sections Audit

- Audited all documented national sections, regional sections, and historical split organizations of the **Revolutionary Communist International (`RCI / Revolutionary Communist International`, `Q1666770`, formerly IMT / CMI)** across `data/parties.json`, `data/north-america-parties.json`, and `data/world-parties.json`:
  - Verified **40** existing RCI national sections already tagged with `"RCI / Revolutionary Communist International"`, and added preserved historical names/publications as `aliases` rather than creating duplicates (`Socialist Appeal`, `Socialist Revolution`, `Der Funke`, `Vonk`, `Révolution`, `La Izquierda Socialista`, `Lal Salam`, `Crveni`, `Revolution`, `火花`, `Organització Comunista Revolucionària`, `Organización Comunista Militante`, `Comunistas Revolucionarios`, `Partido Comunista Revolucionario`, `Marxist Alternative`, `Perhimpunan Sosialis Revolusioner`).
  - Accounted for the **November 2025 Brazilian split**: moved `br-oci` (`Organização Comunista Internacionalista`, formerly `Esquerda Marxista`) out of current RCI membership (recording its historical IMT/RCI affiliation in `notes`), and added the refounded Brazilian RCI section **`br-icr`** (`Internacional Comunista Revolucionária – Brasil` / `Brasil Comunista`, `https://brasilcomunista.org/`).
  - Added **12 missing active RCI national sections** (`bo-ldc`, `br-icr`, `sv-rc`, `in-rci`, `jp-rci`, `my-or`, `pe-fis`, `pr-ra`, `ru-oki`, `za-rcsa`, `tl-mr`, `ve-ldc`), all linked to `Q1666770` and the official Wikimedia Commons RCI SVG flag.
  - Added **4 active former IMT split organizations** (`fr-lariposte` La Riposte, `mx-ir` Izquierda Revolucionaria Mexico, `ve-cmr` Corriente Marxista Revolucionaria, `co-cs` Colombia Socialista) and documented historical IMT affiliations separately from current RCI membership on `br-oci`, `pk-struggle`, and `es-ir`.

## 16 December 2026 — All-African People's Revolutionary Party (A-APRP) Full Audit

- Audited all documented national chapters, separate successor/sister organizations, and brother/sister/allied parties of the **All-African People's Revolutionary Party (`A-APRP / All-African People's Revolutionary Party`, `Q4727764`)** across `data/north-america-parties.json` and `data/world-parties.json`:
  - Updated existing `us-aaprp` with `"A-APRP / All-African People's Revolutionary Party"` in `internationalAffiliations` and added **11 missing documented national chapters** (`ca-aaprp`, `tt-aaprp`, `vi-aaprp`, `fr-aaprp`, `gh-aaprp`, `gn-aaprp`, `gw-aaprp`, `ke-aaprp`, `za-aaprp`, `tz-aaprp`, `gb-aaprp`), all linked to `Q4727764` and the official Wikipedia A-APRP logo.
  - Added the separate **All-African People's Revolutionary Party (GC) / Parti de la Révolution Populaire Africaine de Guinée (PRPAG)** (`gn-aaprp-gc`, `https://www.a-aprp-gc.org/`), explicitly distinguishing its independent structures from A-APRP (`aaprp-intl.org`).
  - Verified existing brother/sister/allied parties (`ao-mpla`, `cu-pcc`, `gh-cpp`, `gw-paigc`, `ie-sf`, `ie-irsp`, `mz-frelimo`, `na-swapo`, `kp-wpk`, `za-anc`, `za-azapo`, `za-pac`, `zw-zanupf`) without conflating them with A-APRP national-chapter membership, excluded defunct FNLC (`CD`), and added missing active allied organizations: **Democratic Party of Guinea – African Democratic Rally** (`gn-pdg-rda`, `Q1186265`), **Pan-African Union of Sierra Leone** (`sl-panafu`), and **American Indian Movement** (`us-aim`, `Q465140`, official Wikimedia Commons SVG flag `logos/us-aim.svg`).

## 16 December 2026 — European Green Party (EGP) Full Membership Audit

- Audited all **57** European Green Party (**EGP**, formerly **EFGP**) full, associate, candidate, and former member parties across `data/parties.json` and `data/world-parties.json`:
  - Verified **50** existing EGP parties already carried `"EGP / European Green Party"` in `europeanAffiliations` (including `es-mm` Más Madrid admitted as full member on 13 December 2026, `ax-hi` Hållbart initiativ, `it-verdi-grune-verc` in `IT-32`, `es-ev`, `es-catcomu`, and UK/Scottish/NI Green Parties).
  - Added `"EGP / European Green Party"` to `europeanAffiliations` on **5** additional current/former EGP members (`epm-az-ayp`, `lv-lzp`, `nl-the-greens`, `es-the-greens`, and `es-idpv` Iniciativa del Poble Valencià in `ES-VC` admitted as associate member on 13 December 2026).
  - Added **Belarusian Green Party** (`by-bpz`, `Беларуская партыя «Зялёныя»`, `Q1938537`, active in exile) and **Green Left Party** (`tr-ysp`, `Yeşil Sol Parti`, admitted as associate member on 13 December 2026, distinct from `tr-dem` DEM Parti) to `data/world-parties.json`.
  - Accounted for the July 2026 **GroenLinks–PvdA → Progressief Nederland** merger (`nl-pro`): removed current EGP membership after its 25 September 2026 vote to join PES, preserving GroenLinks' historical affiliation and predecessor names (`Agalev`, `Federazione dei Verdi`, `Alternattiva Demokratika` also preserved on `be-groen`, `it-ev`, `mt-adpd`).
  - Recorded `"Greens/EFA"` separately in `epGroups` (without conflating with organizational EGP membership) on `cz-pirati`, `de-volt`, and `nl-volt`.

## 16 December 2026 — African Political Parties Initiative (APPI) Full Audit

- Audited documented Bureau, Charter (6 November 2026), and African Political Parties Summit (APPS 2025 & Addis Ababa 5–7 November 2026) member parties of the **African Political Parties Initiative (`APPI / African Political Parties Initiative`)** across `data/world-parties.json` (kept distinct from CAPP, SI Africa, and ALN):
  - All **21** documented African member/Bureau parties were already present with full metadata and official logos; added `"APPI / African Political Parties Initiative"` to `internationalAffiliations` on all 21 (`dz-fln`, `dz-fm`, `dz-msp`, `dz-elbina`, `cm-sdf`, `ci-fpi`, `cd-udps`, `cd-afdc`, `et-pp`, `gh-ndc`, `ls-rfp`, `lr-up`, `mr-ufp`, `na-swapo`, `ng-apc`, `sl-apc`, `sl-slpp`, `tz-ccm`, `ug-nrm`, `eh-polisario`, `zw-zanupf`).
  - Verified governmental/institutional/international summit delegations (`st-adi`, `za-anc`, `mx-pri`, `pk-pmln`, `kr-dpk`) are already present in the catalogs and kept separate from formal APPI membership.

## 16 December 2026 — Fourth International (FI / USFI) Full Membership Audit

- Audited all documented national sections, sympathizing organizations, permanent observers, affiliated political currents, and historical split organizations of the **Fourth International (`FI / Fourth International`, reunified Fourth International / USFI)** across `data/parties.json`, `data/north-america-parties.json`, and `data/world-parties.json` (kept distinct from `ICFI`, `FT-CI`, `IWL-FI`, `CRFI`, and `UIT-CI`):
  - Verified **39** existing active FI sections/affiliates, and tagged **14** additional existing organizations with `"FI / Fourth International"` (`ar-marabunta`, `au-salt`, `au-sa`, `br-psol`, `dk-enhedslisten`, `epm-fr-npa`, `jp-jrcl`, `lu-dl`, `mu-lalit`, `mx-mspp`, `pk-awp`, `py-cps`, `za-sopa`, `ve-marea`).
  - Updated `nl-sap` to reflect its November 2026 rename from `Socialistische Alternatieve Politiek` to **`RoodGroene Antikapitalisten`** (preserving `Socialistische Alternatieve Politiek` in `formerNames`), added Catalan (`Anticapitalistes`) and Basque (`Antikapitalistak`) aliases to `es-anticapitalists`, and removed current FI membership from `ie-socialist-democracy` (departed Nov 2022) and `us-socact` (Socialist Action USA, fraternal relations terminated at the Feb 2025 World Congress) while preserving their historical FI affiliation in `notes`.
  - Added **26 missing active FI sections, sympathizing organizations, and permanent observers**: `us-rr` (Reform & Revolution), `us-tempest` (Tempest Collective), `mx-csr`, `pa-mas`, `pr-ds`, `mq-grs`, `fr-ensemble-left` (Ensemble!, distinct from Macron's `fr-epr`), `fr-npa-r`, `gb-ecosoc-scot` (`GB-SCT`), `ua-sr` (Соціальний рух, `Q113482141`, official Commons SVG logo), `hk-pioneer`, `in-rs`, `id-pr`, `id-pm`, `jp-nciw`, `lb-sf`, `ma-almounadila`, `pe-sumate`, `ph-rpm-m`, `lk-spf`, `ec-rfe`, `ar-ds`, `br-insurgencia`, `br-subverta`, `br-mes`, and `ve-luchas`.

## 16 December 2026 — International Paneuropean Union (IPU) Full Audit

- Added all **32 documented national and regional member organizations** of the **International Paneuropean Union (`IPU / International Paneuropean Union`, `Q603388`)** across 30 European countries/regions to `data/world-parties.json` (`al-peu`, `ad-peu`, `at-peu`, `be-peu`, `ba-peu`, `bg-peu`, `hr-peu`, `cz-peu`, `ee-peu`, `fi-peu`, `fr-peu`, `fr-lafederation`, `de-peu`, `hu-peu`, `it-peu`, `it-peu-st` in `IT-32`, `xk-peu`, `lv-peu`, `lu-peu`, `me-peu`, `mk-peu`, `pl-peu`, `pt-peu`, `ro-peu`, `sm-peu`, `rs-peu`, `sk-peu`, `si-peu`, `es-peu`, `se-peu`, `ch-peu`, `ua-peu`), linked to `Q603388` and the official Wikimedia Commons SVG flag (`logos/paneuropa-union.svg`).
- Kept individual politicians' party affiliations (`PD Albania`, `ÖVP`, `NEOS`, `HDZ`, `CDU`, `CSU`, `KDS`, `CSV`, `PNL`, `KDH`, `Kresťanská únia`, `Moderaterna`) separate from formal Paneuropean Union organizational membership.

## 16 December 2026 — Volt Europa Full National Chapters Audit

- Audited all **33** national parties and developing chapters of **Volt Europa (`Volt / Volt Europa`, `Q55229798`)** across `data/parties.json` and `data/world-parties.json`:
  - Verified **14** existing chapters already tagged with `"Volt / Volt Europa"` in `europeanAffiliations`, tagged the remaining **5** existing chapters (`gb-volt-uk`, `gr-volt-greece`, `pl-volt-poland`, `si-volt-slovenia`, `ua-volt-ukraine`), preserved regional subdivision aliases (`Volt Scotland`, `Volt Wales`, `Volt Northern Ireland`, `Volt Catalunya`, `Volt Bruxelles`, `Volt Vlaanderen`, `Volt Wallonie`), and recorded 2026 milestones (`Volt Slovenija` party establishment in April 2026 and `Volt Polska` registration announcement in December 2026).
  - Added **14 missing Volt Europa national parties and chapters** (`al-volt`, `hr-volt`, `ee-volt`, `fi-volt`, `hu-volt`, `ie-volt`, `it-volt`, `xk-volt`, `lv-volt`, `lt-volt`, `no-volt`, `sk-volt`, `se-volt`, `ch-volt`) to `data/world-parties.json`, distinguishing registered national parties from developing associations and linking all chapters to the unified official Volt Europa SVG logo in `data/logo-index.json`.

## 16 December 2026 — Africa Liberal Network (ALN) Full Membership Audit

- Audited all **64** current and former member parties of the **Africa Liberal Network (`ALN / Africa Liberal Network`)** across `data/world-parties.json` (kept distinct from Liberal International, ALF, and Al Hurriya):
  - Verified **18** existing ALN parties already tagged with `"ALN / Africa Liberal Network"`, and tagged **35** additional existing African parties (`ao-pld`, `bw-bmd`, `bf-adf-rda`, `bf-upc`, `ci-rhdp`, `cd-anader`, `cd-arc`, `cd-ensemble`, `et-ezema`, `gh-ppp`, `gn-ufdg`, `ke-odm`, `mg-mfm`, `mw-udf`, `ml-pdes`, `mr-tammam`, `ma-mp`, `ma-uc`, `ma-rni`, `mz-pdd`, `cg-mcddi`, `sn-pds`, `sn-apr`, `sn-rewmi`, `sl-pmdc`, `xs-kulmiye`, `ss-south-sudan-liberal-party`, `sd-liberal`, `sd-sfp`, `tz-cuf`, `tz-udp`, `tn-psl`, `ug-ldtp`, `zm-pac`, `zm-upnd`).
  - Preserved `Rassemblement des républicains` in `formerNames` on `ci-rhdp` and noted the November 2010 disaffiliations of `ao-pld`, `gq-udena`, and `tz-udp`.
  - Added **11 missing ALN member/former-member parties** (`cd-pnr`, `cd-psn`, `cd-umr`, `gq-udena`, `gn-puls`, `mw-fdd`, `ne-mrn-niya`, `sn-plc`, `so-cahdi`, `sd-ftp`, `tg-pt`) with SVG monograms in `data/logo-index.json`.

## 16 December 2026 — Party of European Socialists (PES) Full Membership Audit

- Audited all **67** Party of European Socialists (**PES**, formerly **CSP**) full, associate, observer, suspended, and former member parties across `data/parties.json` and `data/world-parties.json`:
  - Verified **54** existing PES parties already carried `"PES / Party of European Socialists"` in `europeanAffiliations` (including `nl-pro` Progressief Nederland admitted Sept 2026, `fr-pp` Place publique, `rs-ssp` SSP, `xk-vv` Vetëvendosje, and `tr-yeni` YENİ Parti).
  - Tagged **12** additional existing PES associates/observers/former members (`am-arf`, `by-bsdp-h`, `by-bsdp-nh`, `eg-esdp`, `ge-gd` former observer removed June 2023, `hu-mszdp`, `il-democrats`, `lv-lsdsp`, `ma-usfp`, `ps-fatah`, `epm-ro-proro`, `tn-ettakatol`).
  - Added **Party of Bulgarian Social Democrats** (`bg-pbs`, `Партия Български социалдемократи`, `Q127790`) to `data/world-parties.json` with SVG monogram in `data/logo-index.json`.
  - Recorded 2023–2026 suspension/expulsion statuses (`sk-smer` expelled Oct 2025, `sk-hlas` suspended, `tr-chp` suspended 2026, `ge-gd` observer removed June 2023) and preserved predecessor `formerNames` (`sp.a`, `ČSSD`, `Israeli Labor Party`, `Meretz`, `Democratici di Sinistra`, `Partidul Democrat din Moldova`, `SLD`, `Wiosna`) without duplicating dissolved organizations.

## 16 December 2026 — CIPOML / ICMLPO (Unity & Struggle) Full Membership Audit

- Audited all **35** current and former member organizations of the **International Conference of Marxist–Leninist Parties and Organizations (`ICMLPO / International Conference of Marxist–Leninist Parties and Organizations`, CIPOML / Unity & Struggle)** across `data/parties.json`, `data/north-america-parties.json`, and `data/world-parties.json` (kept distinct from Maoist ICMLPO, ICOR, and ICL):
  - Verified **20** existing CIPOML parties already tagged (including `us-apl` admitted Nov 2024, `bj-pcb`, `no-revolution`, and `ir-toufan` whose Dec 25, 2025 termination was documented in `notes`).
  - Tagged **4** additional existing organizations (`bd-cpbml-barua`, `cl-pcap` excluded 2024, `ma-annahj`, `ve-br` excluded 2024).
  - Added **10 missing CIPOML current/former organizations** to `data/world-parties.json` (`dk-apk` Arbejderpartiet Kommunisterne, `gr-anasyntaxi` `Q3866643`, `in-rdo`, `pk-pmm`, `rs-rsrs`, `uy-rc` Reconstrucción Comunista, `bo-pcr`, `de-kpd-rm`, `no-kpml`, `uy-pcmlu`) with SVG monograms in `data/logo-index.json`.

## 16 December 2026 — São Paulo Forum (FSP / Foro de São Paulo) Full Membership Audit

- Audited **118** Latin American, Caribbean, and North American member, associate, and former member parties of the **São Paulo Forum (`FSP / São Paulo Forum`)** across `data/north-america-parties.json` and `data/world-parties.json` (keeping extra-regional international guest delegations separate from formal FSP membership):
  - Verified **49** existing FSP parties already tagged with `"FSP / São Paulo Forum"` and tagged **60** additional existing parties across Central/South America, the Caribbean, and North America (including `cu-pcc`, `sv-fmln`, `mx-morena`, `mx-pt`, `ni-fsln`, `lc-slp` admitted 2019, `us-dsa` associate member admitted 2023, `us-gpus` historical associate member, and `us-psl`).
  - Documented historical withdrawals/disputes in `notes` (`br-cid` withdrew 2004, `br-psb` withdrew 2019, `br-pdt` denied continuing membership in 2023).
  - Added **7 missing active FSP parties/organizations**: `bb-pep` (People's Empowerment Party), `cw-ps` (Pueblo Soberano, `Q2224802`), `do-miu` (Movimiento Izquierda Unida), `pr-pnpr` (Partido Nacionalista de Puerto Rico, `Q1114836`, official Commons SVG), `uy-mlnt` (Tupamaros, `Q826406`, official Commons SVG), `ar-lacampora` (La Cámpora, `Q6462157`, official Commons PNG), and `co-ptc` (Partido del Trabajo de Colombia).

## 16 December 2026 — Christian Democratic Organization of America (ODCA) Full Membership Audit

- Audited **40** member, suspended, and historical parties of the **Christian Democratic Organization of America (`ODCA / Christian Democrat Organization of America`)** across `data/north-america-parties.json` and `data/world-parties.json`:
  - Verified **11** existing ODCA parties already tagged (including `pa-alianza` admitted 12 January 2026) and tagged **26** additional existing parties (`ar-pdc`, `ar-pj`, `aw-avp`, `bo-pdc`, `bo-mds`, `br-dc`, `br-psdb`, `cl-pdc`, `co-pcc-con`, `cr-pusc`, `cu-pdc`, `cu-mcl`, `cw-pnp`, `do-prsc`, `do-pnvc`, `sv-pdc`, `ht-rdnp`, `hn-dc`, `mx-pan`, `pa-pp`, `py-pdc`, `pe-ppc`, `uy-pdc`, `uy-pn`, `uy-uc`, `ve-copei`).
  - Preserved organizational succession and status notes: `cl-pdc` suspended 9 August 2025, `br-uniao` kept untagged with `Democratas` preserved in `formerNames` and notes, `br-dc` (`PSDC`) and `pa-pp` (`PDC`) predecessor names preserved, and `ve-copei` noting ODCA recognition of opposition COPEI legítimo.
  - Added **2 missing ODCA parties**: `ni-udc` (Unión Demócrata Cristiana, Nicaragua, `Q5109525`) and `ec-udc` (Unión Demócrata Cristiana, Ecuador, `Q5255586`) with SVG monograms in `data/logo-index.json`.

## 16 December 2026 — Democracy in Europe Movement 2025 (DiEM25 / MERA25) Full Audit

- Audited all **5** MERA25 national political parties and current/former **European Spring / DiEM25** affiliates across `data/parties.json` and `data/world-parties.json` (keeping electoral coalition/endorsement partners such as NFP, LFI, PCF, LAE, PRC, and Possibile separate from DiEM25 membership):
  - Verified existing `epm-de-mera` (MERA25 Germany, preserving `Demokratie in Europa – DiEM25` alias without duplication), `it-mera25`, and `se-mera25`; tagged `gr-m25` (ΜέΡΑ25 Greece) with `"DiEM25 / Democracy in Europe Movement 2025"`.
  - Added **MERA25 Netherlands** (`nl-mera25`, registered July 2025, launched September 2025, `https://mera25.nl/`) to `data/world-parties.json` with the verified official MERA25 logo in `data/logo-index.json`.
  - Tagged current/former European Spring affiliates (`epm-at-wandel` adding `Keine von denen` alias, `candidate-471520f49035a8446b4b3e38` Alternativet terminated 2023, `fr-g-s` Génération.s, `pl-razem` departed 2022, `pt-l` LIVRE departed 2019) with historical status notes.

## 16 December 2026 — ALBA Movimientos Full Audit

- Audited political parties and party-like movements affiliated with **ALBA Movimientos (`ALBA / ALBA Movimientos`)** across `data/north-america-parties.json` and `data/world-parties.json` (kept distinct from intergovernmental ALBA-TCP, FSP, and IPA):
  - Verified **20** existing organizations already tagged with `"ALBA / ALBA Movimientos"` and tagged **8** additional primary directory-listed organizations (`cl-mir`, `cu-pcc`, `ec-rc`, `mx-morena`, `us-psl`, `uy-fa`, `ve-pvv`, `ve-uc`).
  - Added **2 missing primary ALBA Movimientos organizations**: **Left Alliance for National Democracy and Socialism (LANDS)** (`jm-lands`, Jamaica) and **Movimiento Patriótico Revolucionario Quebracho** (`ar-quebracho`, Argentina, `Q6025204`) with SVG monograms in `data/logo-index.json`.

## 16 December 2026 — Permanent Conference of Political Parties of Latin America and the Caribbean (COPPPAL) Full Membership Audit

- Audited **75** current, observer, cooperation, and former member parties of **COPPPAL (`COPPPAL / Permanent Conference of Political Parties of Latin America and the Caribbean`)** across `data/north-america-parties.json` and `data/world-parties.json`:
  - Verified **19** existing COPPPAL parties already tagged and tagged **51** additional existing parties across Latin America, the Caribbean, North America, Morocco (`ma-usfp`), and Comoros (`km-orange`).
  - Documented 2021–2026 plenary decisions in `notes` (`ni-fsln` withdrew Aug 2021, `ve-psuv` expelled 2025–2026, `gt-cabal` & `ma-usfp` admitted full members at 43rd Plenary 2026, `km-orange` cooperation memorandum 2026, `br-mdb` preserving `PMDB` in `formerNames`).
  - Added **5 missing COPPPAL parties**: `cw-fol` (`Q2541368`), `cw-plkp` (`Q3366475`), `do-pal` (observer May 2024), `do-pp` (Partido País Posible), and `us-sda` (Social Democrats of America, observer 2026) with SVG monograms in `data/logo-index.json`.

## 16 December 2026 — International Eurasian Movement (IEM / МЕД) Audit

- Audited the **International Eurasian Movement (`IEM / International Eurasian Movement`, `Международное общественное движение «Евразийское движение»`, founded 20 November 2003)** across `data/parties.json` and `data/world-parties.json`:
  - Added `ru-iem` (`Q18159431`, official Wikimedia Commons SVG logo `logos/ru-iem.svg`), `ua-bratstvo` (Brotherhood, `Q9178584`, official Wikimedia Commons PNG logo `logos/ua-bratstvo.png`, noting mid-2000s Supreme Council connection), and `ua-pspu` (Progressive Socialist Party of Ukraine, `Q947126`, banned June 2022, noting historical Supreme Council connection).
  - Tagged `epm-tr-vatan` (`Vatan Partisi`, preserving `İşçi Partisi` in `formerNames`) with `"IEM / International Eurasian Movement"`, while keeping historical-contact parties (`FPÖ`, `RN`, `SYRIZA`, `Jobbik`, `Lega`, `LDPR`, `Rodina`, `United Russia`, etc.) separate from formal IEM membership.

## 16 December 2026 — International Socialist Tendency (IST) Full Audit

- Audited all **33** official directory and documented sympathizing organizations of the **International Socialist Tendency (`IST / International Socialist Tendency`)** across `data/parties.json`, `data/north-america-parties.json`, and `data/world-parties.json` (kept distinct from ISA, ISp, ISL, and broader electoral parties such as Enhedslisten, NPA, Die Linke, ANTARSYA, PBP, Rødt, AAC, and DSA):
  - Verified **19** existing IST organizations already tagged and tagged `nz-sa` (Socialist Aotearoa, New Zealand).
  - Added **13 missing IST organizations** to `data/world-parties.json` (`bw-isbo`, `fi-sl`, `fr-quefaire`, `gh-iso`, `pk-rso`, `za-kl`, `se-is`, `th-swt`, `tr-marx21`, `br-revolutas`, `de-marx21` preserving `Linksruck` in `formerNames` and noting 2023 fragmentation, `de-rl`, and `sy-rlcs`) with SVG monograms registered in `data/logo-index.json`.

## 16 December 2026 — Party of the European Left (PEL) Full Membership Audit

- Audited **50** current, associated, observer, partner, and former member parties of the **Party of the European Left (`PEL / Party of the European Left`)** across `data/parties.json` and `data/world-parties.json` (kept distinct from ELA, GUE/NGL, and ECA):
  - Verified **22** existing PEL members already tagged, tagged **6** additional existing PEL members (`epm-at-wandel`, `by-just-world`, `fi-skp`, `ro-psr`, `sk-kss`, `ch-pda`), and moved `pt-be` (Bloco de Esquerda, departed June 2024 to co-found ELA) out of current PEL membership while documenting 2024 ELA departures (`pt-be`, `dk-enhedslisten`, `fi-vas`, `fr-lfi`) in `notes`.
  - Added **12 missing active PEL members/associates/observers/partners** to `data/world-parties.json`: `bg-bl` (`Q804929`), `cz-levice` (`Q97160110`), `cy-ykp`, `cy-bkp`, `es-sortu` (`ES-PV`/`ES-NC`, `Q2740895`), `gb-lu` (`Q15715532`, noting 2026 Your Party affiliation while retaining PEL membership), `gb-dls` (`GB-SCT`), `fr-grs` (`Q58329311`, full member April 2026), `se-fv` (Framtidens Vänster, full member April 2026), `tr-sol` (`Q307890`, official Commons SVG `logos/tr-sol.svg`, preserving `ÖDP`), `hu-eb`, and `be-cwb` (`BE-WAL`/`BE-BRU`).

## 16 December 2026 — African Greens Federation (AGF) Full Membership Audit

- Audited all **42** member and regional-federation parties of the **African Greens Federation (`AGF / African Greens Federation`)** across `data/world-parties.json`:
  - Verified **16** existing AGF parties already tagged and tagged **21** additional existing African Green parties with `"AGF / African Greens Federation"` (plus `"GG / Global Greens"` where absent).
  - Added **5 missing AGF member parties** to `data/world-parties.json`: `cm-pec` (Parti écologique du Cameroun, admitted May 2024 Kinshasa Congress), `gh-ggm` (Ghana Green Movement), `gn-pvg` (Parti vert de Guinée), `ng-ngm` (Nigeria Green Movement), and `za-sasga` (South African Social Green Alliance) with SVG monograms registered in `data/logo-index.json`.

## 16 December 2026 — European Pirate Party (PPEU) Full Membership Audit

- Audited all **25** current, observer, and former member organizations of the **European Pirate Party (`PPEU / European Pirate Party`)** across `data/parties.json` and `data/world-parties.json` (kept distinct from PPI and Greens/EFA):
  - Verified **22** existing PPEU parties already tagged (including both Italian Pirate organizations `Partito Pirata` and `Pirati`, `es-pirata-cat` in `ES-CT`, `hu-mkkp`, `sk-pss`, and `si-pirati`).
  - Tagged `jp-pirate` (Pirate Party Japan, observer since 2015) and `ro-romanian-pirate-party` (readmitted at 19th Council Meeting in 2025) with `"PPEU / European Pirate Party"` in `europeanAffiliations`.
  - Added **Minderheitenliste Österreichs – Donauföderation** (`at-mlo`, admitted as observer at the 21st Council Meeting in 2026) to `data/world-parties.json` with SVG monogram in `data/logo-index.json`.

## 16 December 2026 — European Christian Political Party (ECPP / formerly ECPM) Full Membership Audit

- Audited all **33** current, suspended, and historical member parties of the **European Christian Political Party (`ECPP / European Christian Political Party`, renamed from ECPM on 11 April 2025)** across `data/parties.json` and `data/world-parties.json`:
  - Renamed `"ECPM / European Christian Political Movement"` → `"ECPP / European Christian Political Party"` on **20** existing records, and tagged **11** additional existing ECPP members (`at-christian-party-of-austria` suspended 2019, `epm-by-bcd`, `hr-hs` preserving `Hrast` in `formerNames`, `lv-kds` suspended 2019, `lv-sv`, `lt-christian-union-lithuania-for-all`, `md-christian-democratic-people-s-party`, `epm-ro-pac`, `ro-bulgarian-union-of-banat-romania`, `ua-christian-democratic-union`, `gb-christian-peoples-alliance`).
  - Added **5 missing ECPP parties** to `data/world-parties.json`: `am-cdua` (Christian Democratic Union of Armenia), `mt-abba` (ABBA, admitted June 2023), `mt-ab` (Alleanza Bidla), `es-contigo` (Contigo Más), and `es-valores` (Valores, admitted June 2023) with SVG monograms in `data/logo-index.json`.

## 16 December 2026 — Europe–Democracy–Esperanto (EDE) Full Audit

- Added all **4 documented national sections** of **Europe–Democracy–Esperanto (`EDE / Europe–Democracy–Esperanto`, `Q708392`)** to `data/world-parties.json`: `fr-ede` (Europe Démocratie Espéranto, preserving `Espéranto langue commune` electoral list alias), `de-ede` (Europa – Demokratie – Esperanto), `hu-ede` (Európa–Demokrácia–Eszperantó), and `pl-ede` (Polskie Stowarzyszenie „Europa–Demokracja–Esperanto”), all linked to `Q708392` and the official Wikimedia Commons logo (`logos/ede-logo.png`, `File:Logo_EDE.png`). Kept ordinary Esperanto associations (UEA, EEU) separate from EDE political sections.

## 16 December 2026 — International Socialist Alternative (ISA) Full Audit

- Audited all current and former sections of **International Socialist Alternative (`ISA / International Socialist Alternative`, `Q85769610`)** across `data/parties.json`, `data/north-america-parties.json`, and `data/world-parties.json` (kept distinct from CWI, ISp, PRMI, ISA-R, and broader electoral parties):
  - Verified existing current ISA sections (`br-lsr`, `ca-salt` adding `Alternative socialiste` Quebec alias, `cl-as` adding `Alternativa Socialista Internacional` alias, `de-sav`, `hk-socialist-action`, `ng-msa`, `no-isa`, `se-sav` preserving `Rättvisepartiet Socialisterna` in `formerNames`, `gb-socialist-alternative`, `us-sa`).
  - Accounted for 2024–2025 departures: removed current ISA affiliation from `nl-socialist-alternative` (departed Dec 2024), `be-lsp-psl` (departed 2024, dissolved 2025), and `at-socialist-offensive` (departed Oct 2024, refounded as `vorwärts` Aug 2025), preserving historical affiliation and predecessor names in `notes` and `formerNames`.
  - Added `cn-isa` (`国际社会主义道路`) and `tw-isa` (`國際社會主義道路`) for the unitary China–HK–Taiwan section, plus `us-revworkers` (`Revolutionary Workers` / `Workers Strike Back`, 2024 US split, distinct from current ISA).

## 16 December 2026 — European Free Alliance (EFA) Full Membership Audit

- Audited all **40** current member organizations of the **European Free Alliance (`EFA / European Free Alliance`)** across `data/parties.json`, `data/territory-parties.json`, and `data/world-parties.json` (kept distinct from Greens/EFA EP group and regional electoral coalitions):
  - Verified **24** existing EFA member parties already tagged, tagged **5** additional existing EFA members (`al-macedonian-alliance-for-european-integra`, `epm-az-dpa`, `at-unity-list`, `rs-league-of-social-democrats-of-vojvodina`, `rs-roma-union-of-serbia`), and removed current EFA affiliation from `Süd-Tiroler Freiheit` (withdrew October 2024).
  - Added **11 missing EFA member parties** to `data/world-parties.json`: `bg-omo` (`Q1465830`), `cz-mzh` (`Q55712994`), `fr-uc` (`Q2919002`), `it-oratoscana`, `it-ppa` (`Q55832542`), `it-rumagna`, `it-sl` (`Q48816823`, admitted May 2023), `es-ea-aragon` (candidate May 2023), `es-mxme` (`Q20101172`, admitted May 2023), `es-psm` (`Q2587093`), and `gb-mk` (`Q259150`) with SVG monograms in `data/logo-index.json`.

## 16 December 2026 — Anarkismo Network & ICOA Full Audit

- Added **20** contemporary platformist and especifist political organizations affiliated with the **Anarkismo Network (`Anarkismo / Anarkismo Network`)** and the **International Coordination of Organized Anarchism (`ICOA / International Coordination of Organized Anarchism`, established late 2024)** across `data/north-america-parties.json` (`us-brrn` Black Rose Anarchist Federation, consolidating NEFAC/Four Star/Miami Autonomy & Solidarity) and `data/world-parties.json` (`ar-cafa`, `au-acf`, `be-ucl`, `br-cab`, `cl-fas`, `co-glvl`, `fr-ucl` with official Commons SVG `logos/fr-ucl.svg` and preserving `Alternative Libertaire` & `CGA` in `formerNames`, `de-dieplattform`, `gr-ao`, `it-al-fdca`, `nz-awsm`, `za-zacf`, `kr-ay`, `es-embat`, `es-liza`, `ch-osl`, `ch-midada`, `ch-ucl`, `gb-acg`, `uy-fau`), excluding dissolved predecessors (such as WSM Ireland) and keeping Anarkismo/ICOA distinct from IFA, IWA-AIT, and ICL-CIT.

## 16 December 2026 — International Socialist League (ISL / LIS) Full Membership Audit

- Audited all **28** current national sections of the **International Socialist League (`ISL / International Socialist League`, Liga Internacional Socialista)** across `data/parties.json`, `data/north-america-parties.json`, and `data/world-parties.json` (accounting for the May 2025 ITO and December 2025 L5I integrations and keeping ISL distinct from ISA, IST, RCI, and FI):
  - Verified **10** existing ISL sections already tagged (`ar-mst`, `at-ast`, `de-gam`, `it-pcl`, `ni-aa`, `pt-mas`, `es-sol`, `se-am`, `ch-mas`, `ua-usl`) and tagged **4** additional existing sections (`au-salt`, `ke-rsl` adding `Permanent Revolutionary Congress` alias, `pk-struggle`, `ve-marea`).
  - Added **14 missing ISL national sections**: `cr-prt`, `pa-lis`, `us-sh` (`data/north-america-parties.json`) and `br-rs` (unified 2023 from `Alternativa Socialista` & `Luta Socialista`), `cl-ma`, `co-ust` (uniting `Impulso Socialista` & `GTS`), `ec-mrt`, `fr-lis`, `lb-pps`, `pk-rsm` (integrated from L5I Dec 2025), `py-as`, `pe-as`, `gb-wp` (`Q8034832`, integrated from L5I Dec 2025), and `uy-rs` (`data/world-parties.json`) with SVG monograms in `data/logo-index.json`.

## 16 December 2026 — Democracy Union of Africa (DUA) Full Membership Audit

- Audited all **25** current and historical member/participating parties of the **Democracy Union of Africa (`DUA / Democracy Union of Africa`)** across `data/world-parties.json` (cross-referencing the April 2026 Konrad Adenauer Foundation study and October 2025–2026 DUA Forums):
  - All **25/25** parties were already present with full metadata and official logos (**18** already tagged with `"DUA / Democracy Union of Africa"`).
  - Tagged the remaining **7** parties with `"DUA / Democracy Union of Africa"` and preserved `Democratic Turnhalle Alliance` in `formerNames` on `na-pdm`.

## 16 December 2026 — Liberal Network for Latin America (RELIAL) Full Audit

- Audited all **14** current and active historical political party affiliates of the **Liberal Network for Latin America (`RELIAL / Liberal Network for Latin America`)** across `data/north-america-parties.json` and `data/world-parties.json` (excluding non-party think tanks and foundations, and keeping RELIAL distinct from LI, UPLA, and Atlas Network):
  - All **14/14** political parties/movements were already present with full metadata and logos (**8** already tagged).
  - Tagged the remaining **6** parties (`ar-ru`, `br-novo`, `br-livres`, `cl-evopoli`, `cr-plp`, `cr-ml`, `cu-plnc`, `hn-plh`, `mx-panal`, `ni-cxl`, `ni-rdc`, `py-plra`, `pe-lp`, `ve-vente` now all carrying `"RELIAL / Liberal Network for Latin America"`).

## 16 December 2026 — International Communist Current (ICC) Full Audit

- Added all **18** documented territorial sections of the **International Communist Current (`ICC / International Communist Current`, `Q2404988`, founded January 1975)** across `data/north-america-parties.json` (`mx-icc`, `us-icc`) and `data/world-parties.json` (`be-icc`, `br-icc`, `ec-icc`, `fr-icc`, `de-icc`, `in-icc`, `it-icc`, `nl-icc`, `pe-icc`, `ph-icc`, `es-icc`, `se-icc`, `ch-icc`, `tr-icc`, `gb-icc`, `ve-icc`), preserving territorial publication names (`Révolution Internationale`, `Weltrevolution`, `World Revolution`, `Internationalism`, `Internacionalismo`, `Acción Proletaria`, `Rivoluzione Internazionale`, `Revolución Mundial`, `Wereldrevolutie`, `Internationell Revolution`, `Dünya Devrimi`, `Internasyonalismo`, `Communist Internationalist`), linking all sections to `Q2404988`, and keeping ICC distinct from ICT, ICG, IGCL, IP, and Bordigist ICPs.

## 16 December 2026 — International of Anarchist Federations (IFA / IAF) Full Audit

- Added all **16** current member federations and associated groups of the **International of Anarchist Federations (`IFA / International of Anarchist Federations`, founded 1968; 13th Congress Athens, April 2026)** across `data/north-america-parties.json` (`mx-fam`) and `data/world-parties.json` (`ar-fla` `Q936517`, `br-ifab`, `bg-fakb`, `si-fao`, `fr-fa` `Q3091443` with official Commons SVG `logos/fr-fa.svg`, `de-fda`, `gr-apo`, `it-fai` `Q133813`, `it-fas`, `iq-kaf`, `rs-ks` admitted 2026, `es-fai` `Q952769` with official Commons SVG `logos/es-fai.svg`, `gb-af` `Q516853`, `cz-af`, `cl-falv`), keeping IFA distinct from Anarkismo/ICOA, IWA-AIT, and ICL-CIT, and excluding dissolved Belarus federation.

## 16 December 2026 — Union of Latin American Parties (UPLA) Full Membership Audit

- Audited all **38** current, associate/permanent guest, observer, and former member parties of the **Union of Latin American Parties (`UPLA / Union of Latin American Parties`)** across `data/parties.json`, `data/north-america-parties.json`, and `data/world-parties.json`:
  - All **38/38** parties were already present with full metadata and official logos (11 already tagged, including `cu-arc` admitted observer 2021, `ve-conv` & `do-pqdc` admitted observers 2 Dec 2025).
  - Tagged the remaining **27** UPLA members and permanent guests (`ar-pro`, `ar-ucede`, `bo-adn`, `bo-mds`, `br-uniao`, `cl-rn`, `cl-udi`, `co-cd`, `co-pcc-con`, `ec-creo`, `ec-psc`, `sv-arena`, `fr-lr`, `de-csu`, `gt-unionista`, `gt-valor`, `hn-pnh`, `ni-pc`, `pa-cd`, `py-anr`, `pe-ppc`, `es-pp`, `uy-pc`, `uy-pn`, `ve-ec`, `ve-pvzla`, `ve-copei`), documenting permanent guest/associate statuses (`de-csu`, `es-pp`, `fr-lr`) and `Movimiento Dignidad Republicana` within `py-anr`.


## 16 December 2026 — International Communist Party (ICP / PCI) Separation & Italian Communist Left Audit

- Separated the previously merged **International Communist Party (`ICP / PCI`)** records (`it-icp`, `gb-icp`) and updated deduplication/transnational logic so independent competing parties sharing official names, abbreviations, or Wikidata articles (`Q180435`) are never collapsed:
  - Removed the blanket `transnational:icp` name regex in `web/transnational.js` and added `distinctOrganization: true` support in `web/state.js` (`mergeCatalog`) with unit test coverage in `tests/state.test.mjs`.
  - Maintained **5 distinct active Bordigist International Communist Parties** with publication-based display disambiguators, separate `transnationalId`s, distinct `internationalAffiliations`, separate websites, organizational split histories, and distinct SVG emblems:
    1. **Il Programma Comunista** (`https://www.internationalcommunistparty.org/`, 1952 Bordiga–Maffi continuity): `it-icp-programma-comunista`, `fr-icp-programma-comunista`, `de-icp-programma-comunista`, `us-icp-programma-comunista`.
    2. **Il Comunista / Le Prolétaire** (`https://www.pcint.org/`, 1982–1985 crisis): `it-icp-il-comunista`, `fr-icp-le-proletaire`, `es-icp-el-proletario`.
    3. **Il Partito Comunista Internazionale — Florence** (`https://www.international-communist-party.org/`, 1973–1974 split): updated `it-icp` (removed falsely merged `"Il Programma Comunista"` alias) & `gb-icp`, added `es-icp-florence`, `tr-icp-florence`.
    4. **Il Partito Comunista / The International Communist (`IntCP`)** (`https://intcp.org/`, 2024 split from Florence ICP): `it-intcp`, `gb-intcp`, `us-intcp`.
    5. **El Comunista (`PCI-EC`)** (`https://www.pcielcomunista.org/`, 1982–1983 Spanish section split): `es-pci-el-comunista`, `it-pci-el-comunista`, `ve-pci-el-comunista`, `cl-pci-el-comunista`.
  - Added **3** other active direct Bordigist Italian organizations (`it-rivoluzione-comunista` 1964, `it-quinterna-n1` 1981, `it-sinistra-comunista-internazionale` 2005 with notes on *La Freccia nel Tempo* review).
  - Updated and expanded the **broader Italian Communist Left** while keeping it distinct from strict Bordigism: enriched `it-internationalist-communist-party-battaglia-comun` (`PCInt`, 1943, `Damenism`, `ICT`) and `it-communist-struggle` (`Lotta Comunista`, 1965), added ICT sections `gb-cwo` (`Q5154532`, with official Wikipedia logo), `de-gik-ict`, `fr-gri-ict`, plus `fr-igcl` (`IGCL / GIGC`, 2012) and `us-internationalist-perspective` (`IP`, 1985).


## 16 December 2026 — Worldwide-Selectable International Parties & Comprehensive Bordigist/Damenist Expansion

- Added **worldwide-selectable international party support** (`worldwide: true` / `country: "INT"`):
  - Updated `partyIsAvailable` and party panel ranking/tagging in `web/parties.js` so borderless international organizations are selectable in any country or territory worldwide (tagged `"Worldwide"` and ranked below local country parties by default so they remain searchable without displacing local elections).
  - Updated `territoryNameForParty` in `web/app.js` and added unit test coverage in `tests/parties.test.mjs`.
- Added **15 worldwide-selectable international organization records** in `data/world-parties.json` (`country: "INT"`, `worldwide: true`, `distinctOrganization: true`, each sharing its `transnationalId` with documented national sections where applicable):
  - All **5** independent Bordigist ICPs (`int-icp-programma-comunista`, `int-icp-il-comunista`, `int-icp-florence`, `int-icp-intcp`, `int-icp-el-comunista`).
  - **ICT** (`int-ict`, *Tendenza Comunista Internazionalista*, formerly IBRP 1983–2009) and **Class War (South Asia)** (`int-class-war-south-asia`, formed Jan 2026, ICT prospective section covering IN/BD/PK/NP/LK without fabricating separate national structures).
  - **ICC** (`int-icc`, `French Communist Left`), **IGCL / GIGC** (`int-igcl`), **Internationalist Perspective** (`int-internationalist-perspective`), **Communist Prometheus** (`int-communist-prometheus`), **League of Internationalist Communists** (`int-lic`), **GCI / ICG** (`int-gci-icg`), **Internationalist Voice** (`int-internationalist-voice`), and **Shoraha** (`int-shoraha`, `Council communism` / `Dutch–German Communist Left`).
- Expanded and verified **national sections, ICT sympathizers, and independent Left Communist organizations** with explicit `affiliationStatus` values and separate ideological tendencies (`Bordigism`, `Damenism`, `Post-Bordigism`, `French Communist Left`, `Dutch–German Communist Left`, `Council communism`, `Communization theory`, `Other internationalist communist tendencies`):
  - Added `us-icp-florence`, `ch-icp-le-proletaire`, `fi-vaskom` (Nov 2026 ICT sympathizer), `it-oci-che-fare` (1983), `it-istituto-onorato-damen` (2009 independent Damenist split from *Battaglia Comunista*), `it-prospettiva-marxista`, `it-coalizione-operaia`, `es-barbaria`, `es-balance-y-avante`, `es-coc`, `pt-coletivo-ruptura` (2023, verified in Portugal rather than Brazil), `fr-theorie-communiste`, `gb-endnotes`, `us-sonoran-international`, `ir-iwo-peyke`, `kr-icp-perspective`, and `br-critica-desapiedada`.
  - Preserved required ICT publication aliases (`Battaglia Comunista`, `Prometeo`, `Bilan et Perspectives`, `Germinal`, `Sozialismus oder Barbarei`, `Revolutionary Perspectives`, `Aurora`, `Mutiny`/`Mutinerie`, `Internationalist Notes`, `1919`) and recorded historical/dissolved affiliates (such as GIO Canada dissolved 2016, IWG Canada, GIS Germany, ICG Greece, RPN Colombia, and historical Bordigist splinters like *Invariance*, *Le Fil du Temps*, *Nucleo Comunista Internazionalista*) in metadata without creating active records for dissolved organizations.


## 16 December 2026 — Kommunistiska Partiet (K) & RKU International/Domestic Connections Audit

- Audited all **147** political parties and party-like revolutionary organizations with documented direct, indirect, domestic Swedish, and broader international connections to **Kommunistiska Partiet (K)** and **Revolutionär Kommunistisk Ungdom (RKU)** across `data/parties.json`, `data/curated-left.json`, `data/north-america-parties.json`, and `data/world-parties.json`:
  - Confirmed **139** already present across the catalogs (including `np-ncp` *Nepali Communist Party*, formed 5 November 2025 as the successor to CPN (Maoist Centre), enriched with `formerNames`; `iq-icp` enriched with `اتحاد الشعب` / *Ittihad al-Shaab* / *People's Union* list/organ aliases rather than creating a duplicate; and `ph-ndfp` repaired with missing `nativeName` so it is no longer skipped by `mergeCatalog`).
  - Added **8 missing active organizations** with metadata and sanitized SVG emblems in `data/logo-index.json`: `se-folkets-rost` (*Folkets Röst*, distinct from `Knapptryckarna`), `se-malmolistan` (*Malmölistan*, 2019 local splinter by former K Malmö chair Nils Littorin, `Q111604480`), `ru-venceremos` (*Движение «Венсеремос»*), `ru-cpsu` (*Коммунистическая партия Советского Союза*, post-1992 `Q4229915`), `be-pcb` (*Parti communiste de Belgique*, `BE-WAL`/`BE-BRU`, `Q1120545`), `rs-komunisti-srbije` (*Партија комуниста Србије / Комунисти Србије*, `Q12753978`), `ca-qc-pcq` (*Parti communiste du Québec*, `CA-QC`, `Q3366341`), and `ve-csb` (*Coordinadora Simón Bolívar*, founded 17 Dec 1993, `Q5786365`).
  - Recorded **28** verified `relationships` entries on `se-kommunistiska-partiet` linking its documented sister parties, congress guests, bilateral contacts, 2025–2026 Swedish left alliance negotiations, and domestic splinter history.


## 16 December 2026 — Israel 38th Government (Eisenkot Cabinet) & 26th Knesset Update

- Verified and updated all **17** parliamentary Israeli party records in `data/world-parties.json` following the **10 December 2026** investiture of Israel's **38th government** (Eisenkot Cabinet, approved 58–50 with 12 abstentions):
  - **Formal coalition (54 seats)**: `il-yashar` (**27 seats**, `main-government` — 21 elected on 27 Oct 2026 + 6 defectors from Naftali Bennett's `Bennett 2026` faction who merged into Yashar in early Dec 2026: Keren Terner, Finance Minister Liran Avisar Ben-Horin, Michal Negri, Eitan Ginzburg, Yonatan Shalev, and Bruria Naim Erman; led by PM Gadi Eisenkot), `il-democrats` (**8**, `government`), `il-yb` (**7**, `government`, Defense Minister & Acting PM Avigdor Lieberman), `il-utj` (**7**, `government` — `il-degel` 4, `il-agudat` 3; 2 Agudat Yisrael MKs Meir Porush & Eliakim Stark voted against investiture), and `il-yeshatid` (**5**, `government`, Foreign Minister Yair Lapid, separated from dissolved *Together / Be'Yahad* list).
  - **External support / facilitation**: `il-raam` (**8 seats**, `support` — voted FOR investiture outside the cabinet; warned 14 Dec 2026 that support is conditional), `il-jointlist` (**11 seats**, `support` — `il-hadash` 5, `il-taal` 3 `support`; `il-balad` 3 `opposition` — abstained on 10 Dec 2026 to allow investiture).
  - **Opposition**: `il-likud` (**27 seats**, `main-opposition`, Leader of the Opposition Benjamin Netanyahu — tied with Yashar as joint-largest faction), `il-otzma` (**7**, `opposition`), `il-shas` (**6**, `opposition`), `il-rzp` (**6**, `opposition`), and `il-bennett` (**1 seat**, `opposition`, Naftali Bennett as lone MK after the 6 defections to Yashar).


## 16 December 2026 — Regionalization Audit (Spain & Subdivided Countries)

- Audited all subdivided countries in `data/geography.json` and assigned exact ISO 3166-2 `regions` codes to **28** strictly regional parties that previously had `regions: []` across `data/parties.json` (**12**) and `data/world-parties.json` (**16**):
  - **Spain (`ES`, 15 parties)**: `es-ea-aragon` (`ES-AR`), `es-mxme` & `es-psm` (`ES-IB`), `es-embat`, `es-convergents`, `es-the-greens-green-alternative`, `es-som-alternativa` (`ES-CT`), `es-crv` (`ES-VC`, also repaired missing `nativeName`), `es-andalusian-left` (`ES-AN`), `es-asturian-renewal-union` & `es-bloc-for-asturias` (`ES-AS`), `es-regionalist-party-of-the-leonese-country` (`ES-CL`), `es-galician-people-s-front` & `es-land-party` (`ES-GA`), and `es-batzarre` (`ES-NC`).
  - **Other countries (13 parties)**: `fr-crpcc` (`FR-COR`, repaired `nativeName`), `fr-uc` (`FR-OCC`), `it-sl` & `it-fas` (`IT-82`), `it-oratoscana`, `it-ppa`, `it-rumagna` (`IT-0`), `gb-mk` (`GB-ENG`), `be-ucl` (`BE-WAL`, `BE-BRU`), `pl-silesian-autonomy-movement` (`PL-24`, `PL-16`), `pl-jurassic-silesian-association-european-h` (`PL-24`, repaired corrupted `{{langx` `nativeName`), `iq-knk` (`IQ-KR`, repaired `nativeName`), and `iq-kaf` (`IQ-KR`).


## 16 December 2026 — Contiguous Multinational Party Grouping

- Expanded `web/transnational.js` (`transnationalPartyKey`) so all single-identity multinational parties and centralized transnational organizations render contiguously across borders with merged edges and a single shared marker:
  - Fixed `MERA25 / DiEM25` matching (`(?:\s|$)`) so `nl-mera25` (*MERA25 Nederland*) merges with `DE`, `GR`, `IT`, and `SE` (`transnational:mera25`).
  - Added unified contiguous keys via `AFFILIATION_GROUPS` and `NAME_GROUPS` for **Volt Europa** (`transnational:volt`), **Hizb ut-Tahrir** (`transnational:hizb-ut-tahrir`), **A-APRP** (`transnational:aaprp`), **ICC** (`transnational:icc`), **EDE** (`transnational:ede`), **International Paneuropean Union** (`transnational:paneuropa`), **JNIM** (`transnational:jnim`), and **ISSP** (`transnational:issp`).
  - Added cross-border branch mappings for `ye-nasbp` (`transnational:baath`), `ie-sp` / `gb-nir-sp` (`transnational:irish-sp`), and French national parties across Metropolitan & Overseas France (`Renaissance`, `Les Écologistes`, `LFI`, `LR`, `PS`, `RN`).
  - Added unit test coverage in `tests/state.test.mjs`.


## 16 December 2026 — Unified Highest-Quality Logos & Colors for Multinational Parties

- Unified the exact canonical `color` and highest-quality representative `logo` (preferring official Wikimedia Commons SVGs and high-resolution official emblems, clearing stale `mapLogo` overrides) across all **30** single-identity multinational transnational party groups spanning `data/parties.json`, `data/curated-left.json`, `data/territory-parties.json`, `data/north-america-parties.json`, `data/world-parties.json`, and `data/logo-index.json`:
  - **Volt Europa (`transnational:volt`, 34 chapters)**: unified `#502379` + official Volt Europa SVG (fixing `gr-volt-greece`, `pl-volt-poland`, `si-volt-slovenia`, `ua-volt-ukraine`, `gb-volt-uk`).
  - **MERA25 / DiEM25 (`transnational:mera25`, 5 chapters)**: unified `#E65100` + official MERA25 SVG.
  - **Hizb ut-Tahrir (`transnational:hizb-ut-tahrir`, 41 branches)**: unified `#111111` + official Wikimedia Commons SVG (fixing `af-hut`, `pk-hut`, `bd-hut`).
  - **A-APRP (`#C8102E`), ICC (`#991B1B`), EDE (`#009900`), International Paneuropean Union (`#003399`)**: unified colors and official emblems (`e2ced817...png`, `icc-emblem.svg`, `ede-logo.png`, `paneuropa-union.svg`), and normalized **504** entries in `data/logo-index.json` that previously stored `.url`/`.file` without `.logo`.
  - **French, UK, All-Ireland, and Middle East/Asia/Sahel cross-border parties**: upgraded `fr-ecologistes`, `fr-ps`, `fr-rn`, `fr-lr`, `fr-renaissance`, `uk-conservative`, `uk-labour`, `uk-libdem`, `uk-green-ew`, `ie-cpi`, `ie-green`, `irish-sp`, `baath`, `arf`, `syriac-union`, `islamic-dawa`, and `kdp` to their crispest official SVGs, and `fr-lfi`, `ramgavar`, and `ie-workers-party` to their highest-resolution official PNGs.


## 16 December 2026 — European Communist Party Official Logo Upgrade

- Audited all **420** active European communist parties across `data/parties.json`, `data/curated-left.json`, `data/territory-parties.json`, and `data/world-parties.json` for missing or placeholder monogram logos (preserving the custom `ICP (PC)/(LP)/(IPCI)/(IPC)/(EC)` monograms for the 5 Bordigist ICPs):
  - Fetched and registered **30** official logos in `data/logo-index.json` (**12** from Wikipedia/Wikidata `P154`/infoboxes and **18** from official party websites):
    - **Wikipedia / Wikidata (12)**: `al-pksh` (SVG), `at-pda` (PNG), `be-pcb` (SVG), `cz-ksc` (SVG), `dk-apk` (SVG), `fi-skp` (PNG), `hu-munkaspart` (SVG), `it-pci` (SVG), `no-nkp` (SVG), `pl-kpp` (PNG), `pl-national-radical-camp` (SVG), `sk-kss` (SVG).
    - **Official party websites (18)**: `es-barbaria`, `es-crt` (SVG), `es-fmlp`, `fi-ktp`, `fr-igcl`, `gb-ecosocialist-scot`, `gb-endnotes`, `gb-wrp` (SVG), `gr-aras`, `it-coalizione-operaia`, `it-prospettiva-marxista`, `it-quinterna-n1`, `it-rivoluzione-comunista`, `it-sinistra-comunista-internazionale`, `ro-psr`, `tr-antikapitalist`, `tr-kkp`, `ua-usl` (SVG).
  - Resolved the single completely logo-less European communist record (`gb-communist-league`) so **420/420** active European communist parties now have registered local logos.


## 16 December 2026 — European Communist & Left Duplicate Logo Resolution (Pass 3)

- Fixed `data/logo-index.json` where `world-parties.json` IDs had placeholder monograms shadowing real official logos on matching sibling catalog records, copying the verified official logos onto **10** records: `de-rl` (**Revolutionäre Linke** ← `de-revolinks`), `fr-npa-r`, `bg-bl`, `cy-ykp`, `cy-bkp`, `gb-lu`, `se-fv`, `hu-eb`, `by-bpz`, and `ro-partidul-social-democrat-unit`.
- Fetched and registered **4** additional verified official logos: `hr-workers-struggle` (*Radnička borba*, `hr.wikipedia.org` `File:Radnicka borba.png`), `it-istituto-onorato-damen` (`www.istitutoonoratodamen.it`), `rs-komunisti-srbije` (`www.komunistisrbije.rs`), and `tr-sykp` (`sykp.org.tr`).


## 16 December 2026 — Shoraha & Radencommunisten Correction

- Corrected `int-shoraha` in `data/world-parties.json` to its own website (`https://shoraha.org/`, removing the misattributed `councilist.org` URL/alias) and added `int-radencommunisten` (**Radencommunisten / Council Communist Collective**, `https://councilist.org/`, `worldwide: true`) as its own separate worldwide-selectable council communist organization.


## 16 December 2026 — Remove Shoraha, Retain Enriched Radencommunisten

- Removed `int-shoraha` from `data/world-parties.json` and `data/logo-index.json`, retaining only `int-radencommunisten` (**Radencommunisten**, `https://councilist.org/`, `worldwide: true`) with full metadata and its official PNG logo fetched from `councilist.org`.


## 16 December 2026 — Nordic Resistance Movement (NMR) & Global Ultranationalist/Third-Positionist Niche Audit

- Added the **4** currently active Nordic branches of the **Nordic Resistance Movement (`NMR`, `Q10602460`, founded 1997)** in `data/world-parties.json` (`se-nmr`, `no-nmr`, `dk-nmr`, `is-nmr`), unified contiguously via `transnational:nmr` in `web/transnational.js` with `#005A32` and the Wikimedia Commons SVG `File:Logo of the Nordic Resistance Movement.svg` (documenting the September 2020 Finnish Supreme Court ban on the Finnish branch and the June 2024 US SDGT terrorist designation).
- Added **12** verified active organizations worldwide occupying a similar far-right / neo-fascist / third-positionist / ultranationalist niche across `data/world-parties.json` (`it-casapound`, `pl-nop`, `gb-patriotic-alternative`, `bg-bnu-nd`, `es-dn`, `rs-srbska-akcija`, `ru-rim` [noting 2020 US SDGT designation], `nz-action-zealandia`, `mn-tsagaan-khass`, `cl-msp`) and `data/north-america-parties.json` (`us-patriot-front`, `us-afp`), registering official Wikipedia logos in `data/logo-index.json` and excluding confirmed dissolved/banned groups (*Die Rechte* dissolved March 2025, *DSSS* dissolved Oct 2024, *NSN/White Australia* dissolved Jan 2026 & banned May 2026, *Homeland Party* defunct Sept 2026).


## 16 December 2026 — Add Finnish NMR Branch

- Added `fi-nmr` (**Pohjoismainen vastarintaliike** / *Suomen vastarintaliike*, `PVL`) in `data/world-parties.json` with unified `#005A32`, unified NMR SVG logo in `data/logo-index.json`, and `transnational:nmr` in `web/transnational.js` (preserving its September 2020 Finnish Supreme Court ban and June 2024 US SDGT designation in `notes`).


## 16 December 2026 — Wikitext Template Artifact Cleanup

- Audited all 5 active party catalogs (`data/parties.json`, `data/curated-left.json`, `data/territory-parties.json`, `data/north-america-parties.json`, `data/world-parties.json`) and repaired **50** records containing unparsed Wikipedia wikitext artifacts (`{{lang`, `{{langx`, `{{native name`, `{{nowrap`, `{{Nobold`, `{{ubl`, `{{hlist`, `{{party shortname`, `{{cite ...`, `{{efn`, `[[...`):
  - Replaced **38** corrupted `nativeName` fields with authentic native-language labels fetched from Wikidata (`wbgetentities`).
  - Cleaned **17** corrupted `abbreviation` fields and **19** malformed `secondaryColors` entries (`seats1_title =`, etc.), leaving **0** wikitext template artifacts across all catalogs.


## 16 December 2026 — Remove Class War (South Asia)

- Removed `int-class-war-south-asia` from `data/world-parties.json` and `data/logo-index.json`.


## 16 December 2026 — README, Docs, and Website Metadata Refresh

- Updated `web/index.html` (`<title>`, `<meta name="description">`, `keywords`, `theme-color`, `canonical`, Open Graph & Twitter metadata, and header/autofill/quiz titles), `package.json` (`description`), `README.md`, `docs/geography.md`, and `docs/data-maintenance.md` to reflect worldwide coverage (**238 countries and territories**, **262 regional subdivisions**, **7,500+ active political parties**, **14 worldwide-selectable international organizations**, **8,695+ locally bundled logos**), contiguous multinational party rendering, and `distinctOrganization` / `worldwide` catalog conventions.

## 16 December 2026 — MERA25 Latin-letter logo

- Pinned the official Latin-letter MERA25 SVG for the German, Greek, Italian, Swedish and Dutch chapters. Catalog thumbnails and merged map regions use the same local asset. Recorded the source and license in the logo index and kept the Greek SVG as an alternate for the Greek chapter.
- Filled the required native-name field from the existing names on the Italian and Swedish chapter records so they load in the editor.

## Party autofill review, 17 December 2026

Main government requires one explicit lead party. Largest and runner-up use positive lower-house or unicameral seats and skip unresolved ties. Bavaria retains its local choices and Iraqi Kurdistan uses its regional parliament. Nonparty authorities remain available manually. Missing or conflicting data can leave gaps, including Colombia’s two competing lead-party labels. This review did not independently verify every roster or party role.

The [IPU Syria result](https://data.ipu.org/parliament/SY/SY-LC01/election/SY-LC01-E20251005/) gives no party allocation. Six previously attributed seat counts and results are retained as disputed. Former seats in Burkina Faso, Guinea-Bissau, Kuwait, Mali and Niger follow the [IPU chamber status table](https://data.ipu.org/compare/?field=chamber_status&sort=value_desc&structure=any__lower_chamber). The [Haitian mandates](https://data.ipu.org/parliament/HT/HT-LC01/) and [Palestinian Legislative Council](https://www.un.org/unispal/wp-content/uploads/2019/01/EUSTATE_210119.pdf) are also historical.

The US executive role follows the [presidency](https://www.whitehouse.gov/presidential-actions/2026/12/providing-for-the-closing-of-executive-departments-and-agencies-of-the-federal-government-on-december-24-2026/). The [House Clerk roster](https://clerk.house.gov/Members/ViewMemberList) counted 218 Republicans and 213 Democrats excluding delegates. Refresh when the new Congress convenes. The separate November election results were not reverified.

The six Syria entries supersede the earlier seat attribution in this log. Existing saved selections remain unchanged. Unit tests cover the eight affected legislatures and browser checks exercise both autofill controls.

## Inclusive autofill, 17 December 2026

This supersedes the earlier strict party-only rule.

**Governing group** includes cabinets, royal houses, regimes, armed factions and political parties. **Largest party or group** uses a clear lower-house or unicameral seat lead, including electoral alliances where results are published by list. It uses the governing group on a tie, without usable seats, when recorded independents outnumber organized groups, or in the nonparty and divided systems listed in [the autofill rules](web/autofill.js). Runner-up still requires a distinct result. The bundled map has 248 national-view targets and 450 regional-view targets, including separately governed territories. Both primary fills cover all targets on a blank map. Archived records, user overrides and existing picks can affect coverage.

HTS represents the governing network in Syria in both fills. Its formal dissolution remains recorded. The [EUAA account of the transition](https://www.euaa.europa.eu/country-guidance-syria-2026/1-recent-developments-syria) describes former HTS leadership in the cabinet. The former SDF and [Sweida National Guard](https://www.euaa.europa.eu/country-guidance-syria-2026/332-druze-armed-groups) are also selectable. Legal status and map availability are separate for banned, underground and exiled groups.

Regional choices include the Houthis in North Yemen, the Presidential Leadership Council in South Yemen, Hamas in Gaza and the KDP in Iraqi Kurdistan. These represent political sides within the map’s existing boundaries. They do not delineate front lines or imply exclusive control. In Colombia the presidential movement takes precedence over its allied party. Myanmar uses the USDP with the military council and National Unity Government available separately. Opposition fill requires a recorded opposition role and may leave gaps. Further faction coverage and independent review of every role remain open. New group colors are editorial map swatches.

Added 15 executive records, the Sweida National Guard and three Chilean electoral alliances. Updated the role generator and coverage report. The activity and source fields remain separate from electoral representation. Kazakhstan’s former Mäjilis seats are historical. The Kurultai now supplies the seat ranking.
Verification passed for all 85 unit tests, the offline browser workflow and the Cloudflare Pages build.

## 18 December 2026 — ICP abbreviations

Aligned the five international entries and 20 national sections with their logo initials. Party abbreviations and affiliation labels now agree. Previous codes including PCI-EC, IntCP and ICP-FI remain searchable aliases. IDs and evidence are unchanged.

## 18 December 2026 — Regional borders

Rebuilt seven countries using the pinned Natural Earth 50m admin1 and Eurostat NUTS 2024 sources. Run node scripts/build-geography.mjs --complete-regions admin1.tmp.json nuts1.tmp.json nuts2.tmp.json nuts3.tmp.json with the corresponding cached inputs. US mainland and Australian paths retain shared vertices. Schema 4 expands saved selections, styles and national scopes, preserving explicit child picks. All subdivisions is the default, including for maps using the former political default. Selection changes only remains unchanged. Political filtering can be reselected in settings.

## 21 December 2026 — Logo line endings

Restored CRLF line endings in 98 SVG logos that commit 0b2990c had stored as LF, so their bytes match their filename and `logo-index.json` hashes again. Artwork and hashes are unchanged. The `-text` rule in `.gitattributes`, added for SVG in bdc7fb9, now covers every file in `data/logos` because Git also treated three PNG files there as text.

## 23 December 2026 — Separate-ballot parties and missing profile fields

- **Sámi Parliaments**: Swedish party results for every election since 1993 and Norwegian ones since 2005, with votes, shares and seats, plus abbreviations, founding dates, ideologies and council or opposition roles. Added `no-samenes-folkeforbund`. The nationwide Norwegian parties' Sámi results carry `assembly: "NO-SAMI"`, so they never stand in for a Storting result.
- **Layer behaviour**: in an overlapping parliament, autofill and the Gov/Opp tags ignore roles held in the national government. Before this, Labour could be picked as the governing party of the Norwegian Sámi Parliament.
- **Other separate ballots**: Northern Cyprus (6 December 2026), Isle of Man (September 2026), Guam, Niue and Tokelau 2026, and votes for Abkhazia 2022 and South Ossetia 2024. Amtsakhara's 2022 seats were corrected from 4 to 5. Three Caribbean Netherlands websites that pointed to news or encyclopedia pages were replaced or removed.
- **`scripts/enrich-article-profiles.mjs`** fills empty founding dates, positions, ideologies, abbreviations and websites from the infobox or opening sentence of the article a record links to: 222 fields on 197 profiles. It skips claims tagged as unsourced, and adds a website only if the page names the party.
- **`scripts/enrich-world-results.mjs`** reads the election articles the catalog already cites and adds results for parties missing from them: 245 results for 216 parties, 144 of which had none. A table is used only if it reproduces the results already recorded for other parties. 200 of 284 articles passed.
- **Wikidata**: 4 IDs, 20 websites and 59 aliases from the refreshed cache.
- Remaining gaps are in `COVERAGE.md`.

## 23 December 2026 — Review of possibly dissolved parties

- Reviewed all 132 records in `data/article-dissolution-review.json`: 29 merged, 47 defunct, 11 dissolved by decree, 2 inactive, 1 an earlier name, 1 banned, 20 uncertain, 21 kept active. Each entry now has a decision and reason, and `scripts/enrich-article-profiles.mjs` no longer overwrites judged entries.
- **Decrees**: Burkina Faso (29 January 2026) and Mali (13 May 2025) dissolved every party, so the ten other parties there still marked active, and the duplicate row `bf-rdebf`, got the same status.
- **Wrong articles**: removed links and Wikidata IDs that belonged to another party from `gb-isl`, `cn-sdpc`, `lk-tamil-national-party` and `ao-fpd`. `kr-lup` now points to the party founded in 2016.
- **Colombia**: `co-ph` keeps its ID and now describes the Historic Pact party registered on 3 December 2025, not the earlier coalition.
- **Liberia**: `lr-nudp`, `lr-ldp` and `lr-nrp` had seats from the 2011 election recorded as current. These are now historical.
- Seats of parties that merged or dissolved moved to `historicalRepresentation`. Successors are in `successors`, because `mergedInto` folds duplicate records together.

## 23 December 2026 — The 20 uncertain parties settled

- Rechecked the 20 records left uncertain by the review above against election results, official party lists and court rulings: 4 active, 6 inactive, 10 defunct. `data/article-dissolution-review.json` has each reason.
- **Active**: `lk-socialist-party-of-sri-lanka` (no. 71 on the July 2026 Election Commission list), `pg-nsb-bpc` (registered for the 2025 Bougainville election), `gw-pun` (stood in 2019 and 2023), `us-citizens-party-of-the-united-states` (website notice from July 2025).
- **Official end or deregistration**: `ao-pajoca` (Constitutional Court ruling 102/2009), `ng-unpp` (deregistered 6 December 2012), `pa-pst` (deregistered November 1984).
- **Inactive** is used where a party has stopped appearing but no source records its end. `ht-verite` is absent from the official Haitian list of 320 parties dated 7 July 2026.
- `pa-pst` no longer shows IWL-FI membership, because the current Panamanian section is the Liga de Trabajadores hacia el Socialismo. The roster evidence is kept in `data/curated-left.json`.
- Removed the alias "Nathan Averty" from `ng-unpp`. It is a person's name from Wikidata and `scripts/enrich-catalog-profiles.mjs` could add it again.

## 24 December 2026 — One pattern for similar parts of the interface

- **Party panel**: its buttons, filters and editor fields use the same text size, height, corners and focus outline as the rest of the app.
- **Wording**: "unpicked" replaces "unselected" and "empty". A territory's style is "Customize territory" everywhere, and removing a regional pick is "Remove override". Result messages of auto-fill rules use the names on their buttons. European Parliament groups are written `ABBR / Full Name`.
- **Destructive actions** share one red, and the button that confirms deleting or clearing a map is red.
- Positions keep their hyphen (`Centre-left`) in the party list, and numbers there use English separators whatever the browser language.
- The page description and `package.json` now give the README's counts.

## 24 December 2026 — Groups that hold territory

- 31 groups in 15 countries have a sourced `territorialControl` field. They show **Holds territory**, are listed right after the government when sorted by election result, and have a filter and a color in the Role view. A group holding territory is not nested inside a party or front that does not. The rule, sources and exclusions are in `docs/territorial-control.md`.
- Added `cd-frn`, the front that absorbed the Congo River Alliance on 14 October 2026. It has no logo yet.
- `et-tplf` is active again: it lost its registration in 2025 but still fights and holds towns in northern Tigray.
- Autofill is unchanged.

## 24 December 2026 — Full English names

- About 300 records whose English name only repeated an abbreviation or a short name now have the full English name, for example `sd-splmn-hilu`. A one-word name keeps its form with the meaning after it, such as "Razam (Together)". Earlier English names stay searchable as aliases.
- The party list leaves out the abbreviation when the title or English name already shows it.
- No source with a full name was found for `co-unios`, `ar-tbt`, `ar-olp`, `ec-puede`, `ht-pont`, `pg-som`, `hk-message`, `gr-org-476`, `ve-org-1866`, `hr-hsp-hb-hdss` and `hr-uz-su-buz-dsu`.

## 24 December 2026 — Games and a founding-year timeline

- **Logo quiz** became **Games**: the quiz, a daily mystery party, "Older or newer" and "Find the country". Rules without any interface are in `web/game-rules.js`, the dialog in `web/games.js`, and the map game in `web/map-game.js`.
- The mystery party is chosen from the two largest parties of each country with at least 15 seats and a complete record. The choice depends only on the date and the party IDs, so a data update that changes the pool can change that day's party for people who have not started.
- "Find the country" draws a blank copy of the map. Any edit, undo or map switch ends the game first, so picks are never touched. It leaves out countries too small to tap and parties whose name gives the country away; native names in other scripts are not caught by that check.
- **Play timeline** dims parties until their founding year. It uses the highlight, so exports are unaffected. Parties without a known founding year stay dimmed.

## 24 December 2026 — Party lists always show every party

- The party list no longer has "Show more parties" or "Show … more in …" buttons. It holds every party of the territory or database filter, and every caucus, wing and member party under its own party, while browsing and while searching. This replaces the shortened families of 23 December.
- Families can still be closed by hand or with "Collapse all". That lasts until the page is reloaded, so the list always starts complete.
- Rows are drawn in groups of 20 as they come near the screen, because the database with all countries lists over 23,000 parties. Row heights are remembered, so redrawing the list does not move it.
- In a search, a party whose name or abbreviation was typed in full comes first, so the longer families do not push it down.
- A party's details show all of its linked organizations instead of the first 14, and an organization shows every organization its members also belong to instead of 12.

## European logo search, 26 December 2026

Added 146 local images across 34 countries, starting with direct chamber links in descending seat order. The Romanian Chamber of Deputies publishes the [United for Romania mark](https://www.cdep.ro/ords/pls/parlam/structura2015.gp?cam=2&idg=9&idl=1&leg=2024). The broader search used party sites, parliamentary archives, multilingual infoboxes, Wikidata and election material. Examples include the [Federazione Laburista archive](https://archivio.camera.it/resources/pu01/allegati/Federazione%20Laburista%2C%201994-2000.pdf#page=1) and the [Contigo Más municipal ballot](https://commons.wikimedia.org/wiki/File:CNTG%2B_(elecciones_locales_2019_-_Madrid).jpg). Contigo Navarra retains separate artwork.

The index preserves replaced artwork, records the source and reuse evidence for each image, and gives crop coordinates for the three ballot emblems. An image match establishes neither current activity nor current representation. The UK Crossbenchers and Corsica's Un’Altra Strada still need independently verifiable marks. A coat of arms shared by a chamber and a photograph of candidates were excluded.

## United States catalog review, 26 December 2026

Added 11 organizations, including five state parties, and 275 election results. Distinguished the surviving Michigan Natural Law Party from its dissolved national organization. Preserved the Covenant Party and PRTP IDs under MP and PR. Reviewed activity, affiliations, party names and leadership, including the US Pirate Party's withdrawal from Pirate Parties International. Workers Action remains uncertain after a review of the historical roster.

The US regression tests cover regional codes, territory assignments, presidential vote totals, House seats and election dates. The North American rebuild must preserve the reviewed snapshot. Remaining gaps include municipal lists, older minor-party tickets and organizations without recent evidence.

## United States returns and organization review, 26 December 2026

The catalog now includes 114 major-party US Senate results and 1,105 state legislative and DC Council results. There are 1,218 net additional party results after updating existing entries and adding the Veterans Party presidential ticket. Party details retain recent national returns and expose the longer series by office or state. The offline statewide ballot viewer loads on demand. Search by candidate or ballot label, switch cycles and compare fusion lines, special elections and separate rounds without importing state votes into national rankings.

Added 18 organizations and reviewed 28 earlier profiles, including two formerly unverified organizations. Republicans for National Renewal issued a dated Senate endorsement. The New Afrikan Black Panther Party merged into the Revolutionary Intercommunal Black Panther Party. Distinguished Alaska’s Veterans Party from the later national organization. Recorded 10 additional local images with source, creator and license metadata.

Tests exercise Senate seat definitions, regional scope, statewide search, fusion ballots, separate rounds, missing counts, the national House ranking and historical identities. See COVERAGE.md for outstanding activity, vote and artwork gaps.

## North American party profiles and artwork

Updated 49 records, including Guatemalan abbreviations, organization sources, US platform evidence and Caribbean founding or leadership details. Added displayable local artwork to 30 records across Canada, the US, Mexico, Central America and the Caribbean. The audit in `scripts/audit-north-america.mjs` lists the remaining 1,077 artwork gaps and six missing links. Founding dates, ideologies and other fields also remain incomplete.

Retained the ID `ms-plm` for saved maps and marked it unverified. The [2024 Montserrat returns](https://en.wikipedia.org/wiki/2024_Montserratian_general_election#Results) list Positive Progression for People at 0.19%. They do not support the previous 2.81% claim for Positive Leadership Movement. The two names have not been merged.

### Second North America review

Updated 229 profiles and added 228 results, including 171 Central American legislative observations, 55 US presidential results and two New York gubernatorial results. State elections retain their regional scope. Canadian registration history, Haitian recognition dates and Trinidad and Tobago ballot symbol assignments are separate from evidence of current activity.

Added artwork for 60 more records across Canada (17), the Caribbean (25), Mexico and Central America (14) and the United States (4). Historical campaign material is identified in the index. The former Workers Party of the United States has a proposed design on file, but adoption could not be established. Its profile links to the proposal without displaying it as an adopted mark.

The expanded profile audit still finds 1,017 missing images and five missing source links. Namesakes, low-quality scans and images carrying only a Wikipedia-specific reuse rationale remain research leads. See the [directory audit](COVERAGE.md#north-american-directory-audit) for the field inventory and limitations.

### Third North America review

Added sourced local artwork for 33 active records across the United States (10), Canada (3), Mexico and Central America (16) and the Caribbean (4). The index records the source and reuse evidence for each image, including printed ballot symbols and publication mastheads. Several have no documented open license. Seven more records entered the directory upstream, including Alternative socialiste in Quebec with its own artwork.

Updated 431 profiles, including 221 active ones. Added 1,393 election results for 395 organizations, of which 258 previously had no returns. These include 426 US gubernatorial results, 300 Canadian results, 593 Caribbean results and 74 from Mexico and Central America. Regional returns retain their geographic scope. The review kept registration changes separate from dissolution and left activity classifications unchanged.

The [directory audit](COVERAGE.md#north-american-directory-audit) lists the remaining field gaps. Of the 990 records without artwork, 177 are active. Five organizations still need source links.
