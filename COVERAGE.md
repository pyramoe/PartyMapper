# Party data coverage

## International profile and artwork review, 27 December 2026

The international profile audit counts a record as complete when its audited fields and local artwork are present. This is a presence check. It cannot certify current affiliation, activity or reuse rights. Affiliate counts are relationships and may count one organization more than once.

| Linked records | Total | Complete before | Complete now | Artwork added | Still missing artwork |
| --- | ---: | ---: | ---: | ---: | ---: |
| Parties | 3,574 | 2,051 | 2,058 | 28 | 470 |
| Internationals | 232 | 140 | 143 | 9 | 60 |
| Affiliates | 1,653 | 129 | 145 | 60 | 1,145 |

Of the 115 parties initially active and missing artwork, 20 gained artwork. Angola’s PNEA was dissolved in 2009 and still lacks artwork, leaving 94 currently active and 376 other party records to research. Those totals include historical groups for which a website or a separate emblem may never have existed. Published flags, ballot symbols, campaign graphics and publication mastheads are counted and identified in the evidence. Generated stand-ins do not count.

The audit still finds 996 linked parties, 67 internationals and 1,269 affiliate relationships without websites. Founding dates are absent on 513, 15 and 1,392 records respectively. Run `node scripts/international-profile-coverage.mjs --artwork` for the remaining artwork records or omit the option to see all audited gaps.

## Active party review, round six, 27 December 2026

Of the 1,464 profiles missing one field after round five, 50 now pass the full check. Three profiles that needed two fields also passed. Another 18 now need just one field, bringing the current one-field queue to 1,432. The editor counts 4,621 complete and 4,288 incomplete profiles across 8,909 active parties.

| Missing field | Original one-field list still open | All active profiles missing the field |
| --- | ---: | ---: |
| Website | 830 | 3,394 |
| Position | 275 | 1,608 |
| Founding date | 118 | 1,333 |
| Activity check | 83 | 399 |
| Artwork | 65 | 1,909 |
| Ideologies | 42 | 1,438 |
| Source link | 1 | 6 |
| Color | 0 | 712 |

The last column counts overlapping gaps. The 33 web links include 20 sites or organization pages, 12 social accounts and a Linktree page. Some social accounts require sign-in. Field presence does not guarantee continued access or party control. The historical domains for Forward Guernsey and Partitu di a Nazione Corsa led to unrelated content and were excluded.

All 6,700 distinct preferred artwork files for active parties passed path and hash checks. The 14 new references use 13 additional files, including six Mauritian election symbols. One image carries CC BY-SA 3.0 attribution, two are marked non-free on Arabic Wikipedia and reuse terms remain unverified for the other 11 references. The index retains the prior artwork and source evidence.

## Active party review, round five, 27 December 2026

Of the 1,548 profiles that needed a single field at the end of round four, 134 now pass the full check. Four other profiles that needed two fields also passed in this update. The editor now counts 4,568 complete and 4,341 incomplete profiles across 8,909 active parties. There are 1,464 current one-field profiles, including 50 outside the original priority list.

| Missing field | Original one-field list still open | All active profiles missing the field |
| --- | ---: | ---: |
| Website | 834 | 3,427 |
| Position | 285 | 1,623 |
| Founding date | 116 | 1,340 |
| Activity check | 80 | 402 |
| Artwork | 62 | 1,923 |
| Ideologies | 36 | 1,446 |
| Source link | 1 | 6 |
| Color | 0 | 726 |

The last column counts overlapping gaps. Of the 111 new web links, 26 lead to sites including party publications and membership portals. The other 85 lead to social profiles. Of these, 61 are attributed to revision-pinned Wikidata records and 24 to account evidence in the artwork index. The sources identify the platform. Access may require signing in, and ongoing control of those accounts has not been independently confirmed. The website count measures field presence.

All 6,687 distinct preferred artwork files for active parties passed path and hash checks. The new references include election symbols, a party flag, an organization site icon and a publication masthead. Reuse permissions remain unverified. Reports of dissolution or merger for `st-msd`, `jo-sharaka` and `jo-tayar` need further review. Their activity checks remain open.

## International artwork follow-up, 27 December 2026

Run `node scripts/international-profile-coverage.mjs --artwork` to see which profiles still lack published images. Omit the option for all field gaps. The audit uses the editor’s preferred image and checks the local file hash. Initials and generated wordmarks are excluded.

| Records missing artwork at 23806351 | Starting count | Gained artwork | Still missing | Now have every checked field |
| --- | ---: | ---: | ---: | ---: |
| Initially active parties | 143 | 26 | 117 | 7 |
| Other parties | 392 | 9 | 383 | 0 |
| International organizations | 101 | 32 | 69 | 23 |
| Affiliate relationships | 1,365 | 160 | 1,205 | 74 |

The rows describe the original group, so the Thai dissolution does not count as filling a gap. The combined directory has published images for 3,074 of 3,574 linked parties, 163 of 232 internationals and 448 of 1,653 other affiliate relationships. Seven parties in this review now meet the full check. Across all linked parties, 1,020 websites, 632 verification dates, 522 founding dates, 227 colors, 158 positions, 135 ideology lists and six source links remain missing. Counts overlap. Meetings and some historical groups have no documented independent emblem or website.

The [artwork index](data/logo-index.json) and [directory profiles](data/international-roster-review.json) identify the source for each image. Including the concurrent 664ce55d update, the 227 additional references include flags, electoral marks, publication mastheads, site artwork and historical emblems. Sources include [Morocco’s government party directory](https://maroc.ma/fr/le-maroc/les-partis-politiques-et-syndicats), [Liberal International](https://liberal-international.org/members/aafd/), [IDU](https://idu.org/members/), [WFTU](https://www.wftucentral.org/trade-union-internationals/), Wikidata (CC0), and Wikipedia contributors (CC BY-SA 4.0 for text). Image licenses vary. Some Wikipedia files have non-free notices, trademarks can apply, and many reuse rights are unverified. The restricted MFM flag and an ambiguous Brazilian namesake were excluded.

The [Jordanian organization](https://awo.org.jo/en/about-us/) reports 1970 as its founding year. The [Dominican university](https://uasd.edu.do/) dates its origins to 1538. Both entries retain the earlier date discrepancy in their notes.

## Active party review, round four, 27 December 2026

Of the 1,707 parties missing one field in round three, 13 were complete on arrival at `23806351` and 174 more passed all checks this round. The original list still has 1,520 open profiles. Across all 8,910 active parties, 4,426 pass every field and artwork check and 4,484 have at least one gap. The 1,548 current one-field profiles include records that previously needed more than one field.

| Missing field | Original one-field list still open | All active profiles missing the field |
| --- | ---: | ---: |
| Website | 916 | 3,546 |
| Position | 275 | 1,626 |
| Founding date | 116 | 1,353 |
| Activity check | 102 | 452 |
| Artwork | 67 | 1,972 |
| Ideologies | 43 | 1,454 |
| Source link | 1 | 6 |
| Color | 0 | 726 |

The last column counts overlapping gaps. The editor found 6,639 distinct local artwork files for active parties, all with matching SHA-256 digests. The 23 additions include 13 organization website marks, seven publication marks, two profile images and one ballot symbol. Reuse permissions remain unverified. Website checks measure presence, and the India Greens site responded intermittently. The Mexican Socialist Equality Group still lacks a source specific to that organization.

## International profile coverage, 27 December 2026

The [profile audit](scripts/international-profile-coverage.mjs) uses the editor catalog, including historical records, participation, uncertain ties and label-only links. The counts measure field presence. Websites can be defunct or inapplicable and the verification date is separate from the date of research.

| Records | Total | With published artwork | Missing artwork | With every checked field |
| --- | ---: | ---: | ---: | ---: |
| Linked parties, distinct IDs | 3,574 | 3,039 | 535 | 1,950 |
| International organizations | 232 | 131 | 101 | 117 |
| Other affiliates, counted per international | 1,653 | 288 | 1,365 | 55 |

Including the concurrent active profile review at 40900de2, party coverage rose from 2,970 images and 1,911 profiles with all checked fields. Of 535 remaining artwork gaps, 143 are active. Other party gaps include 1,031 websites, 670 verification dates, 531 founding dates, 244 colors, 161 positions, 136 ideology lists and six source links. These overlap. The party additions include 749 Wikidata classifications, 32 social contacts with evidence labels and 62 colors, of which five were independently added in the concurrent review. Five swatches come from [Wikipedia contributors’ political party module](https://en.wikipedia.org/wiki/Module:Political_party) under CC BY-SA 4.0. The other 57 are display estimates sampled from published artwork.

The [directory data](data/international-roster-review.json) retain the Organizations register IDs and article sources. The supplemental entries cover 142 internationals and 1,210 affiliate relationships. Register classifications, directory locations, undated reported membership and cited profile fields do not establish active status. Suspected namesakes and conflicting parent or successor matches were excluded. Among the affiliates, 1,415 lack websites and 1,471 lack founding dates. No organization was invented for an unnamed delegation.

Published images include flags, electoral marks, mastheads and site icons. See the [party index](data/logo-index.json) and individual directory records for sources, including [IFLRY](https://iflry.org/en/members) and [LYMEC](https://www.lymec.eu/full-members). Three new party images have English Wikipedia non-free notices. Many directory images have no verified reuse license. The database shows initials where artwork is unavailable.

## Active party review, round three, 27 December 2026

The editor has 8,910 active parties. Of these, 4,235 pass the field and local artwork checks and 4,675 still have gaps. Run `node scripts/active-coverage.mjs` to list missing fields by ID. The editor includes coalition and other runtime records beyond the base catalog.

| Missing field | Active parties |
| --- | ---: |
| Website | 3,584 |
| Artwork | 2,009 |
| Position | 1,661 |
| Ideologies | 1,455 |
| Founding date | 1,370 |
| Color | 754 |
| Activity check | 536 |
| Source link | 6 |

Counts overlap. All 6,602 distinct preferred artwork files referenced by active parties passed the local path and hash checks. Artwork includes shared organizational marks and publication mastheads. For example, five records share the [El Comunista masthead](https://www.pcielcomunista.org/attachments/article/1279/El%20comunista%20n%C2%BA77%20%28castellano%29.pdf). Individual branch usage remains unconfirmed. Reuse permissions remain unverified for newly acquired marks. Colors sampled from artwork are map estimates.

Six records still lack a matching source link (`mx-sep`, `mx-nci`, `mx-ls`, `mx-pcr`, `cu-pro`, `py-pnr`). Similar names in other countries, periods or political currents make attribution uncertain. The website check measures field presence. Eight existing links appeared parked or unrelated during review and need replacements or further checks (`za-blf`, `za-agang`, `lb-green`, `lb-ldp`, `ir-ecp`, `sy-snda`, `lb-mourabitoun`, `sy-ncc`).

## Reconciliation of 79 international rosters, 27 December 2026

All 2,925 source rows have a recorded outcome in the [roster audit](docs/international-roster-review.md). The database now contains 5,768 party–international pairs and 1,653 other organization–international pairs. Of the party pairs, 5,581 have a roster or research source. The other 187 labels still need party-specific evidence. These figures count documented connections, including historical participation and negative findings.

The [World Peace Council](https://www.wpc-in.org/members-wpc) distinguishes full, friendly and associate relationships. The [lawyers’ association](https://iadllaw.org/member-organizations/) lists 49 members and two regional partners. We also checked the [scientific workers](https://fmts-wfsw.org/organisations-affiliees/?lang=en), [resistance veterans](https://www.fir.at/liste-der-verbande/) and [sectoral unions](https://www.wftucentral.org/trade-union-internationals/) against their own directories.

In 37 cases the workbook still counts more named IDs than the catalog has distinct linked profiles. For example, 34 ECI names resolve to 32 party profiles. The register also assigned IDs to statements about unidentified organizations. A complete match to the workbook cannot establish complete current membership. [ILPS](https://peoplesstruggle.org/en/organizations/) expressly limits its list to assembly participation. The [United Front](https://www.united-front.info/) does not identify every member in a public roll. Historical and undated records retain their qualifications.

## European artwork and profile review, 27 December 2026

Of the 424 active European records previously showing initials, 42 now display published artwork. Four of these came from the concurrent review at 68c38a69, including Waltham Forest Independent Socialists. The editor selects local artwork for 3,022 of 3,404 active records and 5,276 of 7,798 across all statuses. This scope includes Åland, the Faroe Islands and Transnistria. The 382 remaining active gaps span 39 territories, led by Georgia (52), the UK (47) and Serbia (38). Among those 382, 332 lack websites, 263 lack political positions, 194 lack founding dates and 130 lack ideologies. Counts overlap. Active is a catalog classification, including organizations and alliances. Reports of dissolution or a future closure need separate status review.

The 38 additional matches use 37 distinct files, including 29 new files. They include [Andorra’s joint campaign mark](https://www.psa.ad/recursos/programa-eg2023.pdf#page=1), Moldovan ballot symbols, a Belarusian party flag and assets matched by full names in the [party directory](https://platelru.github.io/ppdb/party/czMourek/). Some Moldovan symbols are only 24 or 32 pixels wide. Check the [artwork index](data/logo-index.json) for provenance and rights. Some reuse terms remain unverified. The Polish White-Red Movement file has conflicting rights information and is recorded as non-free.

The worldwide [active audit](scripts/active-coverage.mjs) now finds 4,149 complete records among 8,910 and 2,072 missing artwork. It verified 6,546 distinct files. The following entries describe earlier snapshots.

## Follow-up on active party gaps, 27 December 2026

The [editor audit](scripts/active-coverage.mjs) started with 4,880 incomplete active records at ae8e355c. Of those, 531 gained at least one field and 114 now have every checked field. The 590 additions comprise 312 map colors, 76 websites, 72 verification dates, 57 images, 37 founding dates, 26 ideology fields and 10 positions. The [Jordanian election commission](https://www.iec.jo/ar/archive/news/المستقلة-للانتخاب-حل-حزب-الغد-الأردني) reported the judicial dissolution of Al-Ghad on 30 September 2026. Its ID remains in history. This accounts for one fewer active entry and is excluded from the additions.

Of 8,910 active records, 4,145 have all audited fields and 4,765 have gaps. Missing counts overlap. They include 3,629 websites, 2,110 images, 1,666 positions, 1,463 ideology fields, 1,410 founding dates, 822 map colors, 592 verification dates and six source links. Website gaps include four withdrawn addresses. The former domains of vc-gp, ht-batay-ouvriye and iq-idu carry gambling content, and ng-ann linked to a different campaign. Earlier links remain in Git history.

The 57 offline images come from 26 organization sites, [Kenya's registrar](https://orpp.or.ke/wp-content/uploads/2025/08/Fully-registered-political-parties-November-2026.pdf), [Sierra Leone's Electoral Commission](https://ec.gov.sl/registered-parties/), [Liberia's National Elections Commission](https://www.nec.gov.lr/political-parties-list/) and [South Africa's PAdRe directory](https://padre.org.za/parties). Some are ballot symbols, flags, publication marks or site icons. The index identifies their sources. Reuse permissions remain unverified. All 6,511 distinct preferred images passed the offline file and hash check.

Map colors include 117 reference swatches from [Wikipedia contributors' Political party module](https://en.wikipedia.org/wiki/Module:Political_party) (CC BY-SA 4.0, snapshot of 2 December 2026), matched by article or reviewed party name. Another 195 are estimates sampled from the named artwork files. Raster estimates use the most frequent color in the largest group of similar non-gray pixels. SVG estimates use colors found in the drawing. These are display colors, with no claim to official brand specifications.

Activity evidence includes the [South African municipal results](https://esp.info/elections/local/2026), official party communications and dated observations of representation and membership. Verification dates refer to source checks. Localism reflects explicit programs for local decision-making. Positions on cross-border branches follow the cited organization-wide profiles. A missing field can reflect an inapplicable category or unavailable evidence.

## Active profiles and offline artwork, 27 December 2026

With an empty personal workspace, 4,031 of 8,911 canonical active entries have all the fields checked by [the active profile audit](scripts/active-coverage.mjs). These include organizations and alliances. Of the 4,880 entries with gaps, 3,702 lack a website, 2,168 lack artwork, 1,676 lack position, 1,489 lack ideology, 1,447 lack a founding date, 1,134 lack a color, 665 lack a verification date and six lack a source link. Counts overlap. Field presence does not establish accuracy, recent activity or applicability. The base catalog report counts a different stage of merging.

The [Sri Lankan electoral symbols](https://commons.wikimedia.org/wiki/Category:Symbols_of_political_parties_in_Sri_Lanka) cover 23 active IDs. They are ballot symbols, which may differ from organizational logos. The index credits Geoarthouse1124 and records each file's license. Two Mawbima Janatha Pakshaya entries retain separate IDs. The audit excludes generated monograms and checks all 6,454 distinct preferred files against their SHA-256 filenames.

UK additions draw on party sites and histories. Localism reflects explicit support for local decisions. Registration alone does not establish formation. [New Youth Forum](https://www.nyforum.hk/) dates its formation to 2000. [TNTV](https://www.tntvnews.pf/polynesie/politique/territoriales/territoriales-hau-maohi-se-lance-sans-te-nati-et-here-aia/) documents Hau Ma'ohi leadership in March 2023. Eight Guatemalan map colors approximate [registered symbols](https://tse.org.gt/images/descargas/LPP16112026.pdf). Leadership observation dates record when sources were checked or published.

The six active records without source links are mx-sep, mx-nci, mx-ls, mx-pcr, cu-pro and py-pnr. Similar names and foreign affiliates do not establish identity. Current activity needs individual review.

## International roster comparison, 27 December 2026

Across 232 organizations, 5,525 of 5,712 party pairs have some roster or source evidence. The 187 labels without party-specific evidence remain open. There are also 189 separate affiliate records. These figures include historical, disputed and indirect links. They cannot establish that all current members are present.

| Directory | Comparison with this catalog |
| --- | --- |
| [European Liberal Youth full members](https://www.lymec.eu/full-members) and [associates](https://www.lymec.eu/associate-members) | 51 distinct full and six associate entries. Counted Vesna once. |
| [IFLRY](https://iflry.org/en/members) | 58 full, 43 associate, ten observer and four regional entries. Five use existing party profiles. Acronyms without a reliable expansion retain the source label. |
| [European Left Alliance](https://leftalliance.eu/), [Party of the European Left](https://www.european-left.org/about-us/our-parties/) and [Nordic Green Left](https://nordicgreenleft.com/en/info-3/) | The 11, 40 and ten named entries respectively already had links. |
| [London Bureau](https://en.wikipedia.org/wiki/International_Revolutionary_Marxist_Centre#Member_parties) and [Labour and Socialist International](https://en.wikipedia.org/wiki/Labour_and_Socialist_International#List_of_members_of_the_LSI) | Historical roster matches, including parties in exile. Some short-lived factions, unions and ambiguous predecessors still lack a confirmed match. No membership dates inferred from a successor. |
| [WFDY](https://www.yclsa.org.za/yclsa-political-statement-on-the-outcomes-of-the-21-st-general-assembly-of-the-world-federation-of-youth-from-the-20-to-25-may-2025-windhoek-namibia/) | Added 12 organizations named in council and headquarters election results. The wider membership remains open. |

Run `node scripts/international-coverage.mjs` to compare each organization's workbook figure with catalog connections. In 79 cases the workbook figure exceeds the combined party and other affiliate counts. The workbook can include participants, aliases and non-party bodies. A higher catalog count also cannot rule out omissions. IMCWP participation, the full CIPOML roster, historical Posadist sections and the identities behind some student and civic listings still need review. The [2024 EFA rules](https://e-f-a.org/wp-content/uploads/2024/09/RIO_OF_EFA_24_REVISED_EN.pdf#page=25) support a historical listing for South Tyrolean Freedom. Panama’s LTS and Pakistan’s Women Democratic Front remain manually available with uncertain current activity.

## France — LFI and the New Popular Front

France has one fewer selectable record. LFI keeps its party results and the group’s source links. Nouveau Front populaire (NFP) remains a separate electoral alliance. The original group profile is retained for attribution.

## European register and election artwork review, 27 December 2026

This pass checked the 472 active records still showing initials. Of those, 45 gained local artwork, three German parties moved to historical status and 424 remain active without verified artwork. The editor displays local marks for **2,981 of 3,405 active European records** and **5,235 of 7,790 across all statuses**. These counts supersede the earlier European reviews. Of the 424 remaining gaps, 203 lack founding dates, 375 lack websites, 143 lack ideology labels and 290 lack a political position. The largest artwork gaps are Georgia (53), the UK (50), Serbia (39), Denmark (26) and Spain (25).

The [artwork index](data/logo-index.json) documents the source for every new mark. Examples include the [Irish party register](https://www.electoralcommission.ie/app/uploads/2026/12/Register-of-Political-Parties-December-26-Short.docx), [Belarusian Coordination Council factions](https://coordinationcouncil.org/factions-4), Italian ballot lists and party websites. Some images represent an election campaign, a past name or a website icon. Published artwork carries no presumption of permission to redistribute. The [RSP name change](https://rsp.nu/posts/de-socialisten-gaat-verder-als-rsp/) supports sharing the earlier Socialisten mark while keeping the existing Dutch IDs.

The [German federal collection](https://www.bundeswahlleiterin.de/dam/jcr/a9f8dd9d-8cde-48ad-9915-4cdf030636b5/ausgewaehlte_daten_politischer_vereinigungen.pdf) gives dissolution as the reason for removing AGsD, BWUnion and DHD (table 1.1, entries 56, 111 and 135, footnote 1). The removal dates appear in the histories. Exact dissolution dates remain unknown. Other filing removals and two Cypriot deregistrations alone do not establish dissolution.

The [2022 Danish register](https://www.valg.im.dk/partier-og-kandidater/partinavne/webtilgaengelig-kronologisk-oversigt) and [2024 register](https://www.valg.im.dk/Media/638701418656456767/Samlet%20fortegnelse%20alfabetisk%2018.12.2024.pdf) date name approvals. [Lilla Front](https://www.lillafront.dk/hjem) gives 2022 as its founding year, correcting the catalog's earlier 2021. Georgian registration dates and Serbian council nomination declarations are recorded separately from founding dates and votes. Possible duplicate Georgian profiles for Tribune and Tribuna, and Georgian Unity and Unity of Georgian Nationalists, still need identity review.

## Israel, 27 December 2026

The two party catalogs contain 288 Israeli entries, including historical lists and parliamentary factions. This count excludes additional organization and affiliation records. Among these entries, 280 have a leader or list head, 256 have election results, 184 have a founding date, 160 have a color, 154 have ideology tags and 124 have a political position. A recorded list head describes the cited election. Election dates do not establish founding dates.

| Catalog status | Entries | Offline artwork | Ballot letters only | Neither |
| --- | ---: | ---: | ---: | ---: |
| Active | 60 | 35 | 25 | 0 |
| Other | 228 | 98 | 110 | 20 |
| Total | 288 | 133 | 135 | 20 |

Artwork counts use the catalog report after PPDB enrichment. The 46 new Wikimedia Commons records overlap existing PPDB coverage. Two unrelated images were removed from display. Ballot letters are searchable text, can recur across elections and are excluded from artwork counts. Where several symbols are documented the fallback uses the latest recorded one. Explicit abbreviations take precedence. Twenty historical entries still use ordinary name or initials fallbacks.

Sources include the [2026 Central Elections Committee results](https://cdn-votes26.bechirot.gov.il/nationalresults?lang=he), [2022 results](https://votes25.bechirot.gov.il/nationalresults), [Israel Democracy Institute](https://en.idi.org.il/israeli-elections-and-parties/) and the election tables and article revisions linked on individual records. Source and license metadata for artwork are in the logo index.

## Active European artwork follow-up, 27 December 2026

Of the 743 active European records that previously showed initials, 271 now display sourced artwork offline. The editor shows local marks for **2,936 of 3,408 active records** and **5,190 of 7,790 across all statuses**. These figures supersede the review below. The largest remaining active gaps are the UK (55), Georgia (53), Serbia (39), Denmark (29), Spain (27), Italy (23) and Germany (21). The 472 active gaps and 2,128 gaps in other statuses retain initials.

The [UK register](web/uk-register.js) provides 316 ballot emblems for 227 of those profiles. Each match requires the same registration number and catalog ID in the December 26 snapshot. The newest approval is the default, with the larger emblem number breaking ties. The index retains all 89 additional emblem records. Four repeat the same artwork for the same party, leaving 85 distinct alternatives. An approved ballot emblem need not be the party's everyday brand. Registration [does not establish copyright clearance](https://www.electoralcommission.org.uk/how-register-your-political-party/how-we-assess-your-identity-marks/copyright-and-trade-marks). This pass bundles those public emblems for identification, replacing the earlier link-only treatment. The [artwork index](data/logo-index.json) records the source, approval, hashes and conversion details. It also documents 44 marks from organization websites, including site icons. Reuse permissions remain unverified. No Wikipedia-only fair-use files were imported.

Party details now show the register's candidate permissions separately from local map restrictions. The profiles record 58 name-change approvals and 14 website references including one Czech link in Sources. [Residents of Wilmslow](https://residentsofwilmslow.com/about-us/) dates its community group to 2011, before the electoral registration. Three Slovak profiles gained aliases and office cities from party and registry sources. No status or selection eligibility changed.

## International affiliations, 27 December 2026

Across 232 organizations, 5,456 of 5,643 pairs have a source or roster entry (96.7%). The [coverage report](scripts/international-coverage.mjs) identifies 187 labels without party-specific evidence and 130 inconclusive records. These sets are separate. Of the original 869 labels, 552 have a specific finding, including negative findings and personal links.

| Network | Pairs | Without evidence | Inconclusive |
| --- | ---: | ---: | ---: |
| International Peoples’ Assembly | 68 | 6 | 0 |
| Africa Liberal Network | 80 | 13 | 1 |
| IDC.Africa | 26 | 5 | 3 |
| IMCWP | 152 | 6 | 2 |
| World League for Freedom and Democracy | 31 | 7 | 0 |

The [Lisbon admissions](https://idc-cdi.com/archive-events/executive-committee-idc-africa/) establish three historical memberships. The Botswana name conflicts with the [2019 registration report](https://dailynews.gov.bw/news-detail/50496). The [Paris declaration](https://idc-cdi.com/staging/wp-content/uploads/2024/09/20240620110612514.pdf#page=2) groups participants and members together. Its signatures establish endorsement only.

Founding years remain open for 15 organizations. Eight histories now include additional evidence, among them the [2002 ANC conference report](https://anc.co.za/documents/Reports/51st-national-conference-report-of-the-secretary-general.html), a [Greek communiqué from 2006](https://www.rizospastis.gr/story.do?id=3506950) and an [Arabic account of a 2012 meeting](https://alnnour.com/archives/70244). None identifies a founding event for the corresponding body.

## Individual regions in previously split countries

All 58 previously subdivided entries use named units, with no remaining catch-all IDs. The other 180 entries remain national. [Source details and regeneration](docs/geography.md) cover the boundary snapshots. The catalog retains original evidence and applies the earlier regional eligibility to the constituent units.

The map reflects the source dates. Algeria uses the 58-wilaya dataset. São Tomé and Príncipe and Palestine retain their two existing first-level areas. Halabja follows its earlier district boundary. Disputed ballots in Georgia and Moldova overlay nearby administrative boundaries. The Negros Island Region combines parts of former Philippine regions, so its initial saved choice follows the old general Philippine area. Check that choice when reopening a map with different Visayas picks.

## Worldwide organizations in the sidebar

Country sections remain visible by default. The checkbox adds eligible worldwide records and respects existing country exclusions. It leaves the database, saved picks and auto-fill unchanged. No catalog records changed.

## European profiles and artwork, 27 December 2026

The assembled editor catalog contains 7,790 European records, including historical organizations, coalition additions, Åland, the Faroe Islands and Transnistria. This count uses each canonical ID once. It supersedes the December 21 artwork count, which predated the expanded lists and included unofficial wordmarks.

| Scope | Records | Local artwork displayed | Initials |
| --- | ---: | ---: | ---: |
| Active | 3,408 | 2,665 | 743 |
| All statuses | 7,790 | 4,919 | 2,871 |

The artwork count uses the editor's preferred logo and includes shared marks, historic emblems and organizational icons. It does not certify current official branding. The [index](data/logo-index.json) preserves sources, credit, rights notes and earlier artwork. The British Anti-Imperialist Front site icon and shared organization marks have no explicit reuse license. For 244 records still showing initials, profile sources link to 318 UK Electoral Commission ballot emblems and 43 non-free Wikipedia file pages. Some profiles have both kinds of links. Viewing them requires a connection. Generic flags, unrelated symbols and mismatched periods were excluded.

Every profile now has a source or provenance link. HAQİQAT has only its original catalog submission and lacks independent corroboration. The 1999 Greek reference concerns representation at a meeting. It cannot confirm present activity. Of the 7,790 records, 1,210 lack founding dates, 4,774 lack websites, 1,672 lack Wikipedia links, 1,018 lack ideology labels and 2,497 lack political positions. The 11 new archived site links come from Wikidata and their availability could not be verified due to rate limiting.

## ICAPP and Global Greens archive review, 26 December 2026

All 374 ICAPP pairs and all 173 Global Greens pairs now have a citation or roster entry. Of these, 70 ICAPP and six Global Greens records remain inconclusive. Sources include negative findings, regional rosters and personal contacts. They do not all establish party membership.

Across 232 organizations, 5,386 of 5,614 pairs have evidence. The latest review covered 44 previously unsupported labels, revised 26 inconclusive records and added 21 pairs. Eight of the newly sourced labels remain inconclusive. The [live report](scripts/international-coverage.mjs) lists the parties behind each count.

| Original 869 labels after archive review | Pairs |
| --- | ---: |
| Member, associate, observer, affiliate or former status | 59 |
| Applicant | 1 |
| Listing without precise grade | 172 |
| Participation, representation, signature, cooperation or informal contact | 100 |
| Lineage or alignment | 13 |
| Individual or indirect connection | 160 |
| Negative evidence during the period covered | 2 |
| Same organization recorded in both catalogs | 1 |
| Inconclusive | 133 |
| Label only | 228 |

### ICAPP

The [Moscow volume’s participant and observer section](http://www.theicapp.org/upload/icapp_new/content/15919265621.pdf#page=23) spans PDF pages 23–34. The [eligibility appendix](http://www.theicapp.org/upload/icapp_new/content/15919265621.pdf#page=281) spans pages 281–292. The archive server refused HTTPS and some transfers timed out. Both sections were recovered using byte ranges. Page numbers refer to the PDF viewer, not the printed pagination.

* 298 pairs record event participation or a roster entry. This includes observers. The [2004 Beijing roster](https://news.sina.com.cn/c/2004-09-04/12313582751s.shtml) and [Kathmandu workshop report](https://gpkf.org.np/icapp-workshop-on-human-trafficking-held-in-nepal-january-2014/) account for ten additions.
* Six are personal or indirect. For example, the [Seoul speech](https://cald.org/news-articles/cald-participates-in-fourth-icapp-general-assembly-in-seoul/) identifies the Taiwan DPP and Singapore SDP as members of CALD, an observer. The speech does not identify separate party delegations.
* Of the 68 cases with eligibility evidence only, 44 cite 2018 alone, 15 cite the [2014 appendix](https://doczz.net/doc/608128/here---international-conference-of-asian-political-parties) alone and nine have both. Some are named only within coalitions.
* The remaining two concern Taiwan’s KMT and People First Party. The [Chinese host’s briefing](https://news.sina.com.cn/c/2004-08-19/11483437174s.shtml) rules out invitations to the 2004 assembly only.

### Global Greens

The [admission rule](https://globalgreens.org/wp-content/uploads/2021/06/GlobalGreens_Rulebook_210602.pdf) requires federation notification and payment for the year. The [worldwide directory](https://globalgreens.org/member-parties/) refers to regional rosters. Fifty-one pairs record indirect or individual ties. For example, the [2002 FPVA report](https://gpus.org/fpva-report-2002/) establishes provisional non-voting status for Nicaragua’s PVEN in the Americas federation. [Green Forum Uganda](https://greenforumug.org/) separately claims both regional and global membership.

| Unresolved party | What remains unclear |
| --- | --- |
| Congolese REC | A party profile lists a global link and a regional observer role without an admission record. |
| Czech Pirates | The [electoral memorandum](https://www.zeleni.cz/demokracie-potrebuje-spojence-pirati-a-zeleni-uzaviraji-memorandum-o-spolupraci-do-voleb/) concerns domestic cooperation. |
| Greens of Serbia | The [European federation report](https://www.datocms-assets.com/87481/1699127911-egp-activity-report-2014.pdf#page=5) records a pending application in 2014. The worldwide grade is unclear. |
| Green Party of Nigeria | Secondary sources disagree on the grade. The Nigerian Green Movement is a distinct organization. |
| Partido Verde del Perú | The FPVA member was a different Peruvian party. The global claim lacks independent confirmation. |
| South African Green Alliance | A secondary listing does not establish a date or grade. The South African Socialist Green Alliance has its own record. |

### Other gaps

The largest remaining groups of unsupported labels are the International Peoples’ Assembly (15), Africa Liberal Network (14) and IDC.Africa (14). Fifteen founding years remain unresolved. The [2009 WIN document](https://oaklandsocialist.com/2013/07/08/preparing-for-revolution/), [Socialismo o Barbarie proposal](https://socialismoobarbarie.org/webanterior/vida_mov/00_bases_politicas_corriente_sob.htm) and [Windhoek gathering](https://neweralive.na/former-liberation-movements-leaders-congregate-in-windhoek/) document activity without dating formation. Earlier reviews below retain their original totals and individual founding timelines.

## International review of party and conference records, 26 December 2026

Of 5,593 party–international pairs, 5,321 have at least one source or roster entry. All 232 organizations have links. For 166 organizations every pair has some evidence. For 159 of those, no pair is classified as uncertain. These counts include indirect connections, historical events and evidence against an affiliation. They do not measure verified current membership.

The latest review added 105 observations for 104 pairs. Of 338 previously unsupported labels, 66 gained sources. Two of those sources remain inconclusive. Another 29 observations replaced an uncertain classification with a more specific finding, retaining the original source. Nine connections are new to the catalog. For the Kenyan party, two observations document separate contacts with Pan Africanism Today.

| Outcome for the original 869 labels | Pairs |
| --- | ---: |
| Member, associate, observer, affiliate or former status, including historical records | 56 |
| Listing without precise grade | 172 |
| Attendance, representation, signature, cooperation or informal contact | 95 |
| Lineage or alignment | 12 |
| Individual or indirect connection | 108 |
| Negative evidence during the period covered | 2 |
| Same organization recorded in both catalogs | 1 |
| Inconclusive | 151 |
| Label only | 272 |

[Mexico’s Chamber of Deputies](https://www.diputados.gob.mx/sedia/sia/spe/SPE-CI-A-11-09.pdf#page=50) lists Movimiento Bolivia Libre and Partido Roldosista Ecuatoriano in its COPPPAL membership register. The [ILPS guest list](https://peoplesstruggle.org/en/list-of-guest-delegations/) identifies a guest delegation. [Patriots Network event reports](https://patriots.network/event-medell-n-2025) distinguish conference support from membership. A listed speaker may not have attended. Individual links to WACL, the predecessor of WLFD, may predate the person’s party. Historical activity in a country does not establish a current national chapter.

The largest unresolved groups are ICAPP (68 inconclusive and six labels) and Global Greens (28 inconclusive and 32 labels). Patriots Network has three inconclusive pairs and two labels left. All six remaining country labels for Hizb ut-Tahrir have sources, including one contested attribution in Azerbaijan. Three of its country records remain inconclusive. Run `node scripts/international-coverage.mjs` for current IDs.

### Founding dates

Fifteen profiles still have no verified founding year. The Greek and Finnish sources discussed below now appear in the relevant profiles. [Norway’s register](https://virksomhet.brreg.no/nb/oppslag/enheter/914248000) identifies the Conservative Group’s legal association. [Proff](https://www.proff.no/selskap/den-konservative-gruppen-i-nordisk-r%C3%A5d/oslo/medlemsorganisasjoner/IF4BI9S10PU) reports formation on 24 September 2013 and registration on 11 December 2014. The [2012 Nordic Council guide](https://norden.diva-portal.org/smash/get/diva2%3A702424/FULLTEXT01.pdf#page=20) already names the parliamentary group, so neither legal date establishes when it began.

Earlier reviews below preserve their original totals.

## International sources and remaining gaps, 26 December 2026

The catalog covers 232 internationals and 5,584 party–international pairs. Of these, 5,246 have a roster entry or a sourced observation. This includes negative evidence and reports of contact. The remaining 338 have only a label. The [coverage report script](scripts/international-coverage.mjs) lists the affected party IDs for each organization.

| Original 869 labels after the second review | Pairs |
| --- | ---: |
| Membership, associate, observer, affiliate or former status, including historical records | 48 |
| Directory or other listing without a precise grade | 164 |
| Attendance, representation, signature, cooperation or informal contact | 71 |
| Lineage or alignment | 11 |
| Individual or indirect connection | 58 |
| Historical evidence of non-membership | 1 |
| Inconclusive | 178 |
| Label only | 338 |

The four-agent review added observations for 63 of 401 labels. Three describe proposals only. Of the 207 previously inconclusive cases, 32 now have more specific evidence. One additional tentative delegation from the original documented roster also has a stronger source. Six newly linked pairs include the Québec party with observer rights and the Armenian party that signed the S&D memorandum. The corresponding records for other parties remain separate.

The [Turkish account of Saadet’s speech](https://www.milligazete.com.tr/saadet-partisi-icappa-katildi) and the [ICAPP conference roster](http://www.theicapp.org/upload/icapp_new/content/16058513101.pdf) document specific events. The [Sofia Declaration](https://fvd.nl/international/the-sofia-declaration) establishes signatures. The [Nepal Liberal Party announcement](https://liberal.org.np/?p=602) describes associate status. The [evidence file](data/ideology-evidence.json) keeps replaced source records in `previousObservation`. The designation applies to the event or status described in each note. A party can have documented contact while its membership remains unknown.

The largest inconclusive groups are ICAPP (68), Global Greens (30) and Patriots Network (23). Global Greens (34) and the World League for Freedom and Democracy (27) have the most label-only cases. Some conference documents were inaccessible. Regional directories alone do not establish global membership.

Fifteen profiles still lack a defensible founding year. Eight [profile notes](data/internationals.json) now include additional chronology. For example, [Rizospastis reported a Balkan meeting in 1999](https://www.rizospastis.gr/story.do?id=3773548), without identifying it as the first.

### Other seven founding-year cases

| Profile | What the sources date |
| --- | --- |
| Nordic Council Social Democrats and Conservatives | A [Finnish council guide](https://norden.diva-portal.org/smash/get/diva2%3A702424/FULLTEXT01.pdf#page=20) dates the right to form party groups to 1973. The [Swedish delegation](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/framstallning-redogorelse/redog-1982836_g6046/html/) records the first allocation of offices by group strength at the 30th session. Neither dates either group’s formation. |
| Middle East, Eastern Mediterranean and Persian Gulf meeting | The [Greek report of 26 November 2017](https://www.rizospastis.gr/story.do?id=9615817) covers the wider Mediterranean. Continuity with the narrower 2026 meeting remains unclear. |
| Socialismo o Barbarie | An [issue from April 2004](https://izquierdaweb.com/publicaciones-socialismo-o-barbarie-16/) carries the name. A [proposal later that year](https://www.socialismoobarbarie.org/?p=4070) does not identify a constituent meeting. |
| Maoist Road | The [publication archive](https://bannedthought.net/International/MaoistRoad/) dates the journal’s debut to 2011. The coordination may have a separate history. |
| Pathfinder tendency | The [British newspaper archive](https://www.marxists.org/history/etol/newspape/socialist-action-uk-last/index.htm) documents a national split in 1988. The international tendency developed across several parties. |
| Axis of Resistance | [Chatham House](https://www.chathamhouse.org/sites/default/files/2025-03/2025-03-06-shape-shifting-axis-resistance-mansour-shakeri-haid.pdf#page=11) traces an evolving network. The dates of its earliest bilateral ties and the name’s first use describe different milestones. |

The earlier totals below describe the preceding review.

## International affiliation follow-up, 26 December 2026

All 232 international profiles now have a catalog connection. The [directory](docs/party-database.md#check-an-international-affiliation) covers 5,578 pairs, including 5,177 with some evidence and 401 supported only by a label. A documented connection can be a meeting, a public statement or a shared leader. It does not necessarily mean membership.

### Review of the 869 labels

The [December review](data/international-roster-review.json) preserves the original 869 cases and the earlier reasons for uncertainty. New observations in [ideology evidence](data/ideology-evidence.json) cover 468 pairs. Of these, 278 use Wikipedia party profiles or rosters and 11 rely on PPDB listings alone. Secondary reports may repeat the source of the original label. They require independent confirmation before being treated as verified current membership.

| Outcome | Pairs |
| --- | ---: |
| Historical listing without a confirmed grade | 157 |
| Historical member, observer, associate, affiliate or former member | 26 |
| Attendance, representation, lineage or alignment | 29 |
| Current member | 3 |
| Indirect or individual connection only | 46 |
| Uncertain, including 82 ICAPP eligibility entries and 23 Patriots Network map listings | 207 |
| Label only | 401 |

The [2018 ICAPP eligibility list](http://www.theicapp.org/upload/icapp_new/content/15919265621.pdf) accounts for 54 item references already recorded in the review. The [2014 appendix](https://doczz.net/doc/608128/here---international-conference-of-asian-political-parties) supplies 28 others. Neither establishes attendance. The [Patriots Network map](https://patriots.network/map) disclaims membership. The [ALBA chapter declaration](https://albamovimientos.net/declaracion-de-la-brigada-internacionalista-de-juventudes-fidel-castro/) identifies two Venezuelan organizations. [Metro Libre](https://www.metrolibre.com/politica/organizacion-democrata-cristiana-acoge-al-partido-politico-alianza-JJ19104049) reports Panama’s Alianza admission. The [Nicaraguan party reorganization](https://www.laprensani.com/2022/03/31/politica/2975473-social-cristianos-se-transforman-en-el-partido-humanista-social-cristiano-phsc) explains the successor qualification for VHSC.

### Missing links and dates

Added 43 historical observations for the 30 previously unlinked organizations. Another 15 describe the [Christian democratic secretariat](https://idc-cdi.com/history/) founded in 1925. Its nickname overlaps with a [different 1920 project](https://real.mtak.hu/71040/1/PUGW_Vol_XV_David_Turbucz_u.pdf#page=13). Both have separate identifiers and historical entries.

All 23 previously missing dates now have source notes. Eight have years for formation, formal organization or the start of a distinct organization. They cover CERCI, ILTT, El Comunista, CE-IOR, REVOLUTION, MECYO, IDC.Africa and the 1920 White International. Check the founding note for the specific milestone, particularly IDC.Africa’s [statutory registration](https://idc-cdi.com/organization/africa/) after earlier meetings.

Fifteen remain undated. They include Pathfinder, Socialismo o Barbarie, Maoist Road, the Arab, Middle Eastern, South American, Pan-African and Balkan meeting series, Workers’ International Network, European Left Youth Network, African Socialist International, Axis of Resistance, the southern African liberation movements forum and two Nordic Council groups. A first known publication, precursor or meeting does not always determine a founding year.

## International organizations and affiliations, 26 December 2026

The [directory](docs/party-database.md#check-an-international-affiliation) covers 207 registry profiles and 24 historical profiles. There are 5,520 distinct party–organization pairs, up from 5,133. Of these, 4,651 have roster, research or archival evidence. The remaining 869 show the source and reason from the [review](data/international-roster-review.json). Evidence can document a non-member or historical contact. Thirty organizations have no linked party profile, and 23 have no recorded founding year.

- [NCTC](https://archive.dni.gov/nctc/terrorist_groups.html) and [UN monitoring](https://digitallibrary.un.org/record/4124567/files/S_2026_651-EN.pdf) support the Islamic State and Al-Qaeda profiles. Twelve territorial records cover nine branches. Five further ties are historical and one records public support. Eighteen additional observations describe core presence, branches and related networks outside the party catalog. Changes in recognition, splits and uncertain activity limit completeness.
- The [European Parliament directory](https://www.europarl.europa.eu/meps/en/full-list/all) supplies 200 party–group observations for 196 parties or alliances across all eight groups. These cover 673 of 717 MEPs. The rest were 25 non-attached members, 15 independents, three without a national party label and one ambiguous Bulgarian listing. The older Bulgarian PP–DB label is historical. Parliamentary representation does not establish Europarty membership.
- The [archive](data/international-history.json) holds 170 observations for 169 pairs, including 64 Comintern profiles and all nine founding Cominform parties. It reuses sourced historical records from revision `3f12dc39` and adds reviewed matches from the linked membership lists. It excludes a collective placeholder for several sectoral bodies. Coverage remains incomplete where predecessors, splits or territorial branches could not be matched reliably.

## Largest political parties, 26 December 2026

The [December list revision](https://en.wikipedia.org/w/index.php?oldid=1392520625) covers 230 distinct parties and organizations. All have a Wikipedia link, Wikidata ID, founding information, leader, ideology and list figure. Of these, 188 are active in PartyMapper. The list also places Kazakhstan’s merged Amanat and Iraq’s former Ba’ath organization in its active tables. The current-membership field remains separate, with 166 recent counts across these records. The remaining list observations include old counts and registration figures that should not drive rankings.

- All 188 active profiles have local artwork. Historical artwork is missing for the Agricultural League, Iran’s Muslim People’s Republic Party and Japan’s Rikken Minseitō. The Dominican Party uses a palm illustration and Albania’s Party of Labour uses its flag. Existing non-free labels still apply.
- 186 active parties have a website field. No verified official site was found for Bolivia’s MAS-IPSP or Nepal’s Pragatisheel Loktantrik Party. The English article’s MAS link led to unrelated content. The electoral authority is included as a source. Historical websites are often unavailable.
- 221 profiles have a structured result or chamber entry. Bolivia’s MDS contested the 2025 election in Libre. The alliance total is not an individual result. Eight historical organizations lack separate structured results or seats. This includes the Cần Lao Party, whose 1963 representation appears in its history. No single left–right position was assigned to Iran’s Rastakhiz Party. Affiliation coverage depends on documented ties and does not imply membership from ideology.

## UK party registers and island histories, 26 December 2026

The [Electoral Commission export](https://search.electoralcommission.org.uk/api/csv/Registrations?start=0&rows=10000&et=pp&et=ppm&register=gb&register=ni&register=none&regStatus=registered&regStatus=deregistered&regStatus=lapsed&sort=RegulatedEntityName&order=asc) and [register search](https://search.electoralcommission.org.uk/api/search/Registrations?start=0&rows=10000&et=pp&et=ppm&register=gb&register=ni&register=none&regStatus=registered&regStatus=deregistered&regStatus=lapsed&sort=RegulatedEntityName&order=asc) returned the same 1,763 references. The search returned at most 50 records per page. Matching by EC reference across 36 pages preserved all 349 registered Great Britain parties, 29 Northern Ireland registrations, ten minor parties and 1,375 deregistered records. The offline snapshot in [web/uk-register.js](web/uk-register.js) retains names, registration areas, approval dates, deregistration dates, alternative labels and emblem references. Addresses and officer details are excluded. The query includes lapsed registrations but returned none. Recheck both feeds when updating. Names can change and a registration can outlive a merger or closure.

- Each current registration links to a catalog identity. Multiple references may represent one party. The full historical register remains searchable even when a former electoral label cannot be identified as a separate organization. The register does not cover every earlier party, informal alliance or independent candidate. Fielding permissions identify the nations where a party can contest elections. Local groups use the closest existing map region where their narrower area is known. Council boundaries are not separate map choices.
- The [ARK election archive](https://www.ark.ac.uk/elections/) and [Northern Ireland Assembly tables](https://education.niassembly.gov.uk/sites/default/files/2023-12/The%20Performance%20of%20Parties%20in%20Elections%20Since%201998.pdf) inform the Convention, Forum, Assembly and local series. The 1996 Forum returns account for all 110 seats. The 2019 council party totals exclude 24 independents. Profile citations identify additional sources for Irish Free State, British municipal, Jersey and Manx history. These municipal returns are selective.
- Across new and existing records, 112 previously absent founding dates, 160 ideology lists, 42 political positions and 39 websites were populated. Registration alone does not establish a founding date, ongoing political activity or ideology. Many residents' groups lack independent histories or policy classifications. The Commission deregistered Resume NI and Party of Women on 4 November 2026. Registration status alone does not establish dissolution.
- [Ballot emblems](https://www.electoralcommission.org.uk/how-maintain-your-registered-political-party/changing-your-party-name-descriptions-or-emblems/party-emblems-ballot-papers) are optional and [registration does not establish copyright](https://www.electoralcommission.org.uk/how-maintain-your-registered-political-party/changing-your-party-name-descriptions-or-emblems/how-we-assess-your-identity-your-marks/copyright-and-trade-marks). The directory links to all 1,549 Commission emblem records, including 518 across 333 current registrations. Those links require a connection. Separately, 31 Commons files with reuse evidence were added locally, including 20 public-domain works, two CC0 works and nine attribution-licensed works. The logo index records credit and provenance. Missing or unlicensed artwork continues to use the normal fallback.

## Italian election history and emblems, 26 December 2026

The merged catalog contains 708 Italian records. Of 240 marked active, 34 lack a named leader and 23 have no preferred artwork. These counts include leaderless groups and coalitions without a single emblem. The underlying catalogs gained 445 net result entries, 298 of them regional. The ballot browser overlaps those profiles.

- **Regional and provincial elections** span 1947–2025. All 21 selectable areas have offline tables, with 3,826 list rows across 281 ballots in [italy-results.js](web/italy-results.js). Italian Wikipedia contributors supplied the linked election tables under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The two autonomous provinces use their separate returns. Candidate and bonus seats are separate from the list allocations. The [annulled Molise elections](https://tg24.sky.it/cronaca/2012/05/17/molise_annullate_elezioni_regionali_2011_tar) remain available as historical observations.
- **Reconciliation** uses [66,262 list votes in Aosta Valley in 2020](https://www.cittametropolitana.mi.it/export/sites/default/statistica/doc/Annuario-Elettorale-2020.pdf#page=41) and the [revised 2025 Aosta allocation](https://www.regione.vda.it/amministrazione/Elezioni/Dati_e_risultati/elezioni/VotiLista_i.aspx?idele=190&ord=1&setcar=n). The [2003 Friuli-Venezia Giulia return](https://it.wikipedia.org/wiki/Elezioni_regionali_in_Friuli-Venezia_Giulia_del_2003) reports 497,492 votes but its list entries sum to 497,460. The browser notes the difference. Piedmont in 2000 reports no separate list vote for Partito Umanista.
- **National elections** reach back to 1861. Count the Chamber or Constituent Assembly tickets once per election. Component parties can carry their own seat notes and coalitions can report combined totals. The [1929 and 1934 single-list plebiscites](https://storia.camera.it/legislature/sistema-sistema-plebiscitario-1929-1934) are labelled separately. The 2001 figures describe seats allocated, some of which went unfilled. Pre-1897 vote counts, independents, invalidated seats, unsuccessful lists, Senate and municipal returns remain incomplete.
- **Profiles and artwork** distinguish group chairs from party leaders and retain observation dates. New ballot-specific records without evidence of continued activity are historical selections. Some organizations have collective leadership or no verified officer. Official emblems include the [Interior Ministry register](https://dait.interno.gov.it/elezioni/trasparenza/elezioni-europee-2024), [Turin ballot](https://www.cr.piemonte.it/dwd/speciale_elezioni_2024/facsimile/torino.pdf), [Padua ballot](https://doc989.consiglioveneto.it/oe/resources/VENETO_scheda_regionale_PADOVA_410x330.pdf) and [Naples ballot](https://elezioni.regione.campania.it/node/43). Rights remain with the owners. No open licence was identified for the new emblems. Unverified matches retain the existing fallback.

## Spain follow-up, 26 December 2026

These figures supersede the first Spain audit below. They count 559 distinct profiles in the assembled editor, including historical organizations, alliances and non-electoral groups.

| Field | Before | After | Still missing |
| --- | ---: | ---: | ---: |
| Founding year or more precise date | 473 | 521 | 38 |
| At least one ideology | 515 | 550 | 9 |
| Displayable artwork | 369 | 404 | 155 |
| Dated membership | 25 | 36 | 523 |
| At least one election result | 316 | 375 | 184 |

The 2,919 observations include 1,808 net additions. The historical series now includes Second Republic elections, earlier regional and foral elections, selected Madrid and Barcelona council returns, and additional unsuccessful Congress and European lists. City councils use regional scope and name the city in the election field. The 1936 Popular Front seats reflect the May allocation. Compare returns within one election and level. Member parties, alliances and overlapping constituencies can otherwise double count seats.

Historical returns remain partial, especially before 1931, for independent and joint lists and for the two Canarian ballots in 2019. An electoral appearance alone does not date a party's foundation. The [February 2023 Aragón agreement](https://www.europapress.es/aragon/noticia-aragon-existe-teruel-existe-acuerdan-concurrir-coalicion-elecciones-autonomicas-28-mayo-20230223140626.html) predates the 2026 election filing. The [Identidade Galega agreement](https://www.galiciadigital.com/nota.2185.php) documents Galeguismo. The nine remaining ideology gaps include Los Parados, United Ceuta and SOMOS España.

Of the artwork gaps, 133 lack files and 22 have only stand-ins. New files carry Commons attribution and reuse terms in the logo index. Membership dates and qualifications matter. [Més per Mallorca](https://media.timtul.com/media/web_mespermallorca/G57910457_Memoria%202024_20250630122854.pdf#page=19) counts direct affiliates, while [Soria ¡Ya!](https://www.europapress.es/castilla-y-leon/noticia-soria-ya-presenta-cuatro-perfiles-elegir-primarias-cabezas-lista-congreso-senado-20261016131718.html) reports an approximate count. Missing membership and result fields do not imply zero.

## Germany, 26 December 2026

The assembled catalog has 377 German profiles, up from 349, with 1,191 result rows. All 377 have sources. Of those profiles, 333 have founding dates, 334 have ideology labels, 104 have membership figures and 195 have election results. These counts include historical organizations, lists and caucuses. A missing result or membership figure does not mean zero.

The new reconciliation covers 739 result rows in 32 elections.

- All ten [European elections from 1979 through 2024](https://bundeswahlleiterin.de/europawahlen/2024/publikationen.html) account for 251 party and list results. The first three seat totals include the Berlin delegates. The 1979 Green electoral association, the later party, the historical PDS and the similarly named current organizations retain separate identities. The [official name index, pp. 44–46](https://bundeswahlleiterin.de/dam/jcr/0872e1f8-935a-45d6-a0f1-a3352fb4bc69/ew_ergebnisse_gesamt.pdf#page=44) links former labels to the appropriate elections.
- Six [Bundestag elections from 2005 through 2025](https://www.bundeswahlleiterin.de/bundestagswahlen/2025/ergebnisse/bund-99.html) account for 211 party results, including 26 constituency-only entries without second votes. The [2021 results](https://www.bundeswahlleiterin.de/bundestagswahlen/2021/ergebnisse/bund-99.html) reflect the 2024 partial repeat in Berlin. Election-day seats stay separate from later faction counts. The 2005 Left list is counted once, and Freie Wähler Deutschland in 2009 is distinct from FREIE WÄHLER.
- The most recent [state elections](https://www.bundeswahlleiterin.de/service/landtagswahlen.html) supply 277 statewide results in all 16 Länder. The final state reports for [Berlin](https://www.wahlen-berlin.de/wahlen/BE2026/Afspraes/agh/ergebnisse.html), [Baden-Württemberg](https://www.baden-wuerttemberg.de/de/service/presse/pressemitteilung/pid/endgueltiges-ergebnis-der-landtagswahl-2026) and [Rhineland-Palatinate](https://www.wahlen.rlp.de/fileadmin/wahlen.rlp.de/dokumente-wahlen/ltw/PDF/Bekanntmachung_Endergebnis_2026/LW2026_Bekanntmachung_Endergebnis_UEbersicht_1c.pdf) take precedence over conflicting summaries. Multiple votes per elector can contribute to the totals in Bavaria, Bremen and Hamburg.

[Committee minutes](https://www.bundeswahlleiterin.de/dam/jcr/56ccdebe-6026-4259-9606-a72e45764f2a/20250114_niederschrift_1bwa.pdf) and the [federal register](https://www.bundeswahlleiterin.de/dam/jcr/a9f8dd9d-8cde-48ad-9915-4cdf030636b5/ausgewaehlte_daten_politischer_vereinigungen.pdf) support dated membership observations, name changes and status decisions. Removal from the register alone does not establish dissolution. Activity remains uncertain for several lists, including Plus Brandenburg and neo. Earlier Bundestag and state cycles, individual constituency returns, municipal lists and profile metadata remain incomplete.

## Swedish Socialist Party hammer, 26 December 2026

Socialistiska partiet (se-socialist-party) uses the white hammer from the existing PPDB flag on its party red. Artwork attribution and party coverage are unchanged.

## Swedish map artwork, 26 December 2026

Nationaldemokraterna (`se-nd`) uses the existing PPDB flower. The contrast fix changes map presentation only. Artwork sources and coverage counts are unchanged. Very small accents below the 3% threshold can still be recolored in automatic mode.

## Spain, 26 December 2026

The editor resolves 559 Spanish profiles and 1,111 election observations, up from 499 and 551 after deduplicating aliases. Results include national lists and regional or member-party observations that can overlap. Sum only the returns for a single ballot at the same level.

- **Congress.** Expanded 1977–2023 coverage using election-specific tables and the [Interior Ministry's historical series](https://interior.gob.es/opencms/pdf/archivos-y-documentacion/documentacion-y-publicaciones/publicaciones-descargables/elecciones-y-partidos-politicos/Las_elecciones_generales_en_Espana_1977-2016_126170281.pdf). The [2026 return](https://en.wikipedia.org/wiki/2026_Spanish_general_election) covers 48 lists, 27,931,307 list votes and 350 seats. The [proclaimed candidacies](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-23103) distinguish UPN–PP in Navarre. Its two seats split between the parties in the chamber. Vote totals reflect the available count and may change with final overseas returns.
- **European Parliament.** All nine elections from 1987 through 2024 account for the original Spanish seat allocations. The [Junta Electoral Central](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2024-13092) reports 34 lists, 17,402,783 list votes and 61 seats in 2024. Percentages include blank ballots in the valid-vote denominator.
- **Regional elections.** The most recent recorded ballots for 17 autonomous communities and both autonomous cities have 200 list returns covering all seats. Canary Islands figures pair island-constituency votes with total seats across both tiers. Chamber snapshots can show subsequent changes. PNV covers the Basque Country and Navarre. Nafarroa Bai is confined to Navarre.
- **Gaps.** Pre-1977 elections, independents, historical losing lists, earlier regional cycles and some recent non-winning regional lists remain incomplete. Of the 559 profiles, 243 have no election observation, 44 lack ideology, 86 lack a founding date, 167 lack a logo and 534 have no recent membership figure. These counts include alliances and non-electoral organizations. The 2026 PANCAL–URCI candidacy remains separate from the historical record pending evidence of continuity. BNG's January 2020 membership is a dated lower bound excluding supporters.

## Danish directory cleanup, 26 December 2026

The Danish picker omits 127 active-labelled entries and five historical entries supported only by the general party list (English Wikipedia revision 1392306984). Some had an organizer or a founding year. None had election results, policy information, a website or a separate party history. Ny Retning remains because it has separate artwork evidence. The earlier records remain in Git history if better sources emerge. This cleanup does not establish that the omitted groups ceased operating.

## United Kingdom, Ireland and Crown Dependencies, 26 December 2026

- Great Britain. Added minor-party [2024 Commons returns](https://electionresults.parliament.uk/general-elections/6/political-parties) and checked all 129 [Holyrood](https://www.parliament.scot/msps/elections/2026-election-results) and 96 [Senedd](https://vote.wales/election-results/) seats won in 2026. Scottish list votes and constituency-only returns are marked separately. The Alliance to Liberate Scotland and Sovereignty joint vote is not assigned to either component. The UK register, historical results and local lists remain incomplete. New map colours are estimates.
- Northern Ireland. The 17 party labels in the [2022 Assembly election](https://www.niassembly.gov.uk/globalassets/documents/raise/publications/2017-2022/2022/2422.pdf) and 15 in the [2023 council election](https://en.wikipedia.org/wiki/2023_Northern_Ireland_local_elections) account for 88 and 443 seats. Independents won the other two and 19. Resume NI remains uncertain pending newer registration evidence.
- Ireland. All 30 entries in the [December register](https://www.electoralcommission.ie/app/uploads/2026/12/Register-of-Political-Parties-December-26-Short.docx) have profiles. The 2024 Dáil first preferences total 1,911,705 for party labels plus 290,748 non-party votes. Count the joint PBP–Solidarity label once. Kerry Independent Alliance and Rabharta have election-specific limits in their sources and at least one nationwide scope. IRB Home Affairs has no verified founding date, ideology or logo here.
- Crown Dependencies. Added 2020 Guernsey returns and corrected 2022 Jersey results and 2021 Manx vote totals. Guernsey had [four Forward deputies in September](https://guernseypress.com/news/2026/09/02/deputy-rochester-joins-forward-guernsey-party) after three were elected. Recheck after the [December resignation announcement](https://www.itv.com/news/channel/2026-12-19/deputy-janyne-ozanne-resigns-from-states-of-guernsey). [Advance Jersey was deregistered](https://jerseyeveningpost.com/news/2026/12/06/advance-jersey-struck-off-political-parties-register/). Value Jersey and the Manx Positive Action Group are campaign groups. Some historical dates, positions and licensed logos remain unknown.

## National election order, 26 December 2026

KMKSZ's 11.6% and eight seats refer to Zakarpattia Oblast Council in 2020. They remain in election history. National comparisons exclude regional returns, older local council records without scope and additional subnational chambers. Explicit parliamentary layers retain their own returns. For ordinary subdivisions, a regional result can match a party's sole region. This remains an approximation where results lack geographic IDs. Untagged ballots and chambers with unfamiliar names still need review.

## Italy, 26 December 2026

The two national chambers and all 21 mapped regional areas have charts. Trento uses the [October 2023 election allocation](https://en.wikipedia.org/wiki/2023_Trentino-Alto_Adige/S%C3%BCdtirol_provincial_elections), including three individual seats. Other charts retain their own observation dates. Mixed groups, vacancies and individual mandates do not imply party membership. Historical local movements use the containing map area where finer boundaries are unavailable.

European Parliament results cover all Italian seats at each election from 1979 through 2024. The earlier tables cite the election articles. The [2014](https://results.elections.europa.eu/en/national-results/italy/2014-2019/constitutive-session/), [2019](https://results.elections.europa.eu/en/national-results/italy/2019-2024/constitutive-session/) and [2024](https://results.elections.europa.eu/en/national-results/italy/2024-2029/) tables use Parliament’s opening allocations. Count only vote-bearing list results when summing seats. Existing constituent-party seat notes can overlap them. Some unsuccessful tickets and raw vote counts remain missing.

Coverage remains incomplete for municipal lists, past regional elections, membership changes since the snapshots, leadership and founding dates of smaller organizations, ideological classifications and licensed artwork. New historical tickets are recorded as inactive where only election participation is documented. Neutral fallback colors do not establish official branding.

## Nordic ballot and council results, 26 December 2026

The offline ballot tables retain a source for votes and seats. Counts include separate nationwide totals where available. Rows are party or list results, including published aggregate categories, and do not represent individual candidates.

- Finland uses Statistics Finland StatFin tables 14yj/14yl, 14y4/153i, 13sw/13t4 and 14gv, plus the European Parliament's 2024 seat allocation. Includes all 292 mainland municipalities and 21 wellbeing services counties in 2025 and all 13 Eduskunta constituencies in 2023. Constituency associations and other combined returns remain grouped. The Finnish Nordic Resistance Movement branch is recorded as dissolved under Supreme Court decision HD 2020:68.
- Norway includes Storting returns for 2017, 2021 and 2025 and seven Sámi Parliament elections from 2001 through 2025. The 2005 result uses Statistics Norway's 444 votes for Samenes Folkeforbund (8,928 total). Labour's four 2025 electoral seats are separate from the later two-member Min Sápmi group. Historical list continuity, early elections, leadership and current activity remain incomplete.
- Denmark includes Statistics Denmark returns for the 2026 Folketing and all 98 municipalities and four regions in 2025. Separate Faroese and Greenlandic views include their Folketing seats and domestic legislatures. Municipal coverage includes all five Greenlandic municipalities (Wikipedia contributors, revision 1352391108, CC BY-SA 4.0) and only Klaksvík and Tórshavn in the Faroes.
- ÅSUB supplies Åland's twelve Lagting elections from 1979 to 2023 and five rounds of municipal returns since 2007. Ungrouped lists remain combined. Iceland includes all 25 Reykjavík elections from 1930 to 2026 and national and constituency results in 2021 and 2024. The Reykjavík series does not cover other councils. Adapted from Statistics Iceland via [Karp](https://karp.is/kosningar/borgarstjornarkosningar/) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). The 2021 constituency split separates Ábyrg framtíð's 144 Reykjavík North votes from the combined smaller parties.
- Historical election summaries adapted from Wikipedia contributors retain their article links and [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) attribution. Regional officer lists, unverified activity, missing artwork and undocumented ideologies remain open where there is insufficient evidence.

## France, 26 December 2026

The merged editor catalog has 318 distinct FR profiles, including 179 marked active. All 318 have a source and a display name. Of the 179 active records, six lack a founding date, seven an ideology, 24 a position, 47 a leader, 29 a website, 22 a color and 21 preferred logos. Two lack a verification date. There are 128 without an election result, including groups that do not contest elections independently. These counts describe field presence, not independent confirmation of every entry. The six missing dates concern Les Écolos Solidaires, Citizens’ Left, CRPCC, ADES, Force de Rassemblement et d’Alliance pour le Progrès and Union de la gauche.

The [National Assembly](https://www2.assemblee-nationale.fr/instances/liste/groupes_politiques/effectif) reports 562 grouped members, 12 non-attached members and three vacancies. The [Senate](https://www.senat.fr/senateurs/grp.html) reports 345 grouped members and three non-attached senators. These totals include attached members. Group counts do not measure party membership. The individual legislator files retain their own snapshot dates.

The historical additions include the MRP, UNR, UDR, Independent Republicans and the 1936 Popular Front. Election records cite the individual tables by revision. They use first-round votes and the seats covered by each table. For example, [June 1946](https://en.wikipedia.org/w/index.php?oldid=1295153013) counts 522 seats and [November 1946](https://en.wikipedia.org/w/index.php?oldid=1384065169) counts 544. Wider totals that include additional territories differ. The 1967 and 1968 FGDS seat counts belong to the federation. We did not apportion joint-list votes across member parties. Results remain partial, especially for joint lists, regional elections and smaller parties. New historical colors are display choices. Entries without verified artwork use initials.

[Corsica Libera joined Nazione](https://www.alta-frequenza.corsica/actu/nazione_nouvelle_structure_independantiste_dans_laquelle_se_fondent_corsica_libera_et_patriotti_s_est_lancee_118774). [Unitat Catalana](https://pais-nostre.eu/2026/02/22/unitat-catalana-presente-aux-elections-municipales/) is restricted to Pyrénées-Orientales. The map units for Savoy, Grenoble, Seine-Saint-Denis, Gironde and the French Basque area extend beyond the movements’ local scope. Lorraine still needs review. Ten local records moved to Réunion, French Guiana, Guadeloupe, New Caledonia and Mayotte, including [MRGS in Bouéni](https://www.archives-resultats-elections.interieur.gouv.fr/resultats/municipales-2020/976/C2976604L002.php). Other possible overlaps between national and overseas records remain unresolved.

Bretagne Écologie and Occitanie Écologie have uncertain activity. The identities of Citizens’ Left and Les Écolos Solidaires, namesakes of France Réunion Avenir, current leaders of several small organizations and some founding dates remain open. The [Fédération progressiste](https://federationprogressiste.com/notre-federation/) now cites its French officers instead of the Spanish namesake.

## Oman and the Arabian Gulf, 26 December 2026

The [historical catalog](data/transnational-parties.json) has 19 choices for five movements. A choice can represent a political program even where a local branch has not been verified. None of the 19 qualifies for automatic fills.

| Movement | Present-day map choices | Evidence and limits |
| --- | --- | --- |
| Popular Front for the Liberation of the Occupied Arabian Gulf (PFLOAG) | Oman, UAE, Bahrain, Kuwait, Qatar | The [December 1971 merger](https://humanities-collections.exeter.ac.uk/dame/s/en/item/2762) changed the name to the Popular Front for the Liberation of Oman and the Arabian Gulf. Kuwait belongs to the united front’s organization. [Takriti, pp. 277–279](https://academic.oup.com/book/26393) |
| Popular Revolutionary Movement (PRM) | Oman, UAE, Bahrain, Kuwait, Qatar | [Gulf congress and branch history](https://www.vob.org/wp-content/uploads/BOOKS/book_127.pdf#page=73) and [leadership account](https://taqadoom.com/9024/) supersede the earlier single-source note. The Saudi organization was separate. |
| National Democratic Front (NDFLOAG) | Oman, UAE, Bahrain, Kuwait, Qatar | The [founding statement](https://humanities-collections.exeter.ac.uk/dame/files/original/ad0a637ca4b297b8ef7ebe99fe796bcdfea6680f.pdf#page=4) provides the wider program. [Documented cells](https://doi.org/10.1177/0095327X231182719) centered on northern Oman and the Trucial States. [New Left Review in 1971](https://newleftreview.org/issues/i66/articles/nlr-editors-introduction-to-interview-on-oman-and-dhofar) supports Marxism–Leninism alongside the previously recorded Ba’athist influence. |
| Popular Front for the Liberation of Oman (PFLO) | Oman, UAE | The [1974 reorganization](https://www.vob.org/wp-content/uploads/BOOKS/book_127.pdf#page=91) included the federation. The Kuwait office served Omanis abroad. The Bahraini front became independent. The final Omani name from 1992 remains searchable. No formal end date is known. |
| Arab Action Party in Oman (AAP) | Oman, UAE | The [Greater Oman program](https://www.vob.org/wp-content/uploads/BOOKS/book_127.pdf#page=143) distinguished it from the Gulf-wide movement. The reported 1969 founding precedes the [1970 congress](https://humanities-collections.exeter.ac.uk/dame/files/original/6d66c5c4ba166fefe311b9ad4a4ec52d5081cee6.pdf#page=18). No dissolution date was found. |

The Dhofar Liberation Front stays in Oman. Kuwait’s [People’s Union Party](https://www.vob.org/wp-content/uploads/BOOKS/book_127.pdf#page=56) has a historical choice linked to the [Kuwaiti Progressive Movement](https://www.taqadomi.com/en/about). Its end date is unknown. The [artwork index](data/logo-index.json) credits the united front emblem, flags, the Aden office seal, Kuwait’s historical emblem and the Bahraini National Liberation Front pin design. The National Democratic Front, Arab Action Party, Popular Front in Bahrain and Saudi communist newspaper are represented by period publication marks. Their status as official party emblems is unverified. Several archival images lack explicit reuse licenses. No authenticated PRM logo was found. A typeset signature in a later reprint was excluded.

## Optional organization hierarchy, 26 December 2026

The [party picker](docs/editor.md#choose-a-party) and [Parliament](docs/party-database.md#explore-a-parliament) now offer a flat list alongside the default hierarchy. Checked that the unique organization IDs in each country’s Parliament tree match its flat list in the bundled catalog. A single row can still have multiple affiliations. Profiles retain those links, and the change leaves eligibility, historical status and gaps in membership evidence unchanged.

## Egypt, 26 December 2026

The [world catalog](data/world-parties.json), [country lists](data/listed-parties.json) and [curated left](data/curated-left.json) now cover 209 domestic organizations, separate from the transnational Ba’ath branch. All have Arabic names, transliterations, histories and evidence links. The 32 additions include distinct generations of the Egyptian Communist Party, the original Young Egypt movement, Kefaya, Tamarod, two youth coalitions, the Support Egypt parliamentary bloc and [Kayan Masr](https://www.almasryalyoum.com/news/details/4150747). The [Young Egypt flag](https://commons.wikimedia.org/wiki/File:Flag_of_the_Young_Egypt_Party.svg) and [alternate emblem](https://commons.wikimedia.org/wiki/File:Logo_del_partido_joven_egipto.png) have separate credits in the logo index. Artwork remains incomplete.

The [2024 directory](https://future-studies-forum.com/wp-content/uploads/2024/12/سمات-وفعاليات-الظاهرة-الحزبية-في-مصر-2024.pdf#page=11) helped distinguish proposed organizations, name changes and registered parties. The National Liberal Party and National Liberation Front rely on this directory alone. The Egyptians Party retains its earlier Revolution Egypt ID. [Contemporary research](https://studies.aljazeera.net/ar/reports/2012/07/201271103413876925.html) identifies two separate Reform parties on the Democratic Alliance slate. Egyptian Reform won one Menoufia seat and Reform and Renaissance won none.

There are 231 results on 75 domestic records, including 92 vote counts. The historical Chamber of Deputies series starts with the 1923–24 election. Indirect ballots are labeled. For 1936 the valid vote total includes the unidentified Popular Unionist vote, which remains unassigned. The 1938 Qawmiyyun result stays with the alliance. Later additions cover the Shura Council, Senate and House. The 1984 and 1987 joint votes lack reliable member splits. The eight Egyptian Bloc seats in the 2012 Shura Council remain on the bloc.

The 27 lineups stored in the domestic catalogs record 169 links. Some lineups are partial or describe the founding roster. The [2025 National List](https://www.almasryalyoum.com/news/details/3561085) includes twelve parties and the youth coordination platform. Party results overlap alliance results. A list-only result also overlaps the overall election tally. Summing them would count seats twice.

The [Popular Current merger](https://gate.ahram.org.eg/daily/news/202257/60/592965/%D8%A7%D9%84%D9%85%D8%B4%D9%87%D8%AF-%D8%A7%D9%84%D8%B3%D9%8A%D8%A7%D8%B3%D9%8A/%D8%A7%D9%86%D8%AF%D9%85%D8%A7%D8%AC-%C2%AB%D8%A7%D9%84%D9%83%D8%B1%D8%A7%D9%85%D8%A9%C2%BB-%D9%88%C2%AB%D8%A7%D9%84%D8%AA%D9%8A%D8%A7%D8%B1-%D8%A7%D9%84%D8%B4%D8%B9%D8%A8%D9%89%C2%BB-%D9%88%D9%85%D8%AD%D9%85%D8%AF-%D8%B3%D8%A7%D9%85%D9%89-%D8%B1%D8%A6%D9%8A%D8%B3%D8%A7.aspx) leaves its historical ID available. The [Nubian Nile organizers sought support nationally](https://english.ahram.org.eg/NewsPrint/65291.aspx) and [failed to complete registration](https://www.tandfonline.com/doi/full/10.1080/19436149.2016.1148859). No geographic restriction was established.

Thirty-eight domestic records labeled active still lack a verification date. Activity evidence does not establish legal registration. The founding years of the Revolutionary Communist Party, Socialist Revolution Current and Technocrats of Egypt remain unknown. The Liberal Socialists’ legal continuity and the conflicting 2020 Nation’s Future counts remain unresolved. Historical membership estimates are dated in the profiles. No current figure is inferred from them.

## International affiliations, 26 December 2026

The [December review](data/international-roster-review.json) covers all 3,060 party–international pairs previously supported only by a label. Of these, 580 have current member or section records (570 from directories and 10 from the organizations themselves), 540 have other current roles, 1,071 have historical evidence only and 869 remain unresolved. The other current roles include 50 associates, 59 observers and three suspensions. A shared section or territorial profile does not mean a separate seat.

The 2,191 sourced records include 83 based on secondary Wikipedia lists, all historical. For ICAPP, 273 records cite delegate or speaker lists from assemblies held between 2006 and 2026. A tentative listing does not prove attendance. Among the 88 unresolved ICAPP labels, 54 have explicit item numbers in the [2018 eligibility register](http://www.theicapp.org/upload/icapp_new/content/15919265621.pdf). Eligibility alone does not establish participation. The [Global Greens directory](https://globalgreens.org/member-parties/) refers to regional federations. A regional entry alone leaves global membership open. Missing directory entries also cannot establish resignation or dissolution.

Across 201 registry profiles, 24 founding dates, 40 websites, 62 Wikipedia links and 64 Wikidata IDs remain blank. Some coalitions, historical bodies and recurring meetings may have no independent site or article. Use dated organization records to resolve the outstanding cases and keep the December review as a snapshot.

## Parliamentary artwork, 26 December 2026

Of 1,883 distinct profiles directly linked to positive seat counts in the chamber file, 1,833 display artwork and 50 show initials. This includes regional chambers, caucuses and alliances. It counts existing borrowed artwork and PPDB images where displayed. It excludes unaffiliated seats and indirect alliance membership. A nonempty logo field can still contain a hidden stand-in.

Newly visible artwork covers New Era in Armenia, UNPR in Côte d’Ivoire, Nouveau Départ and Osons in Guinea, Kerala Democratic Party in India, Diyala First in Iraq, Kôlektifa an’ny Malagasy in Madagascar, Freedom Party in Malawi, Danu National Democracy Party and Naga National Party in Myanmar, Melanesian Liberal Party and Our Development Party in Papua New Guinea, Partido Navoteño in the Philippines and Union pour la démocratie in Saint-Martin. Navarre’s C/Z now points to the coalition with its own artwork. The [Kerala party flag](https://commons.wikimedia.org/wiki/File:Kerala_Democratic_Party_Flag.png) bears the party wordmark and is marked CC0. The remaining 14 files have no confirmed open reuse license. See the [logo index](data/logo-index.json) for each source and scan.

Remaining direct chamber links showing initials, by country code

- AR — Adelante Buenos Aires, Argentina Federal, Cambia Tucumán, Coherencia, Convicción Federal, Elijo Catamarca, Encuentro Federal, Independencia and Justicia Social Federal
- CA — Senate Centrist Coalition
- CD — A24, AB and ANB
- CF — Békou, Émergence and Kelemba KPS
- CG — CPR, MDP, RC, UDLC and URDC
- CI — Le Buffle. CM — ADD. DJ — PND. EG — Sadat. FR — Un’Altra Strada. GB — Crossbenchers. GM — NRP. GN — ADC-BOC. KG — Ala-Too. KM — PRI
- LB — Independent Consultative Gathering and National Moderation
- MG — GJMP. MM — Kayin SPP. MU — FMP. PG — NUP, OUR and PTP. RO — UPR. SS — SPLM-FD. SX — NOW
- TD — National Democratic and Social Convention and UDT
- TN — Al Ahrar, For the People to Triumph, Honesty and Work, National Independent Bloc and Voice of the Republic
- YT — NEMA

## Communist party review, 26 December 2026

Run `node scripts/audit-communist-parties.mjs` for a JSON review queue of canonical profiles across all statuses. The queue includes records identified by an English name, a Communist, Marxist–Leninist or Maoist ideology tag, or an IMCWP affiliation. It includes movements, international organizations and historical parties. It can miss untagged organizations and parties absent from the source catalogs. Meeting participation alone cannot establish ideology.

The queue checks for website gaps only on active profiles and ignores generated stand-ins when checking artwork. A missing field may be inapplicable. A Wikipedia link can lead to a parent organization, and a recorded membership figure may be historical or estimated. A missing direct seat record does not imply zero seats, especially for members elected through coalitions.

The new Argentine PCA still lacks verified artwork, a dedicated Wikipedia article, a founding date, membership and seat figures. The 2023 name announcement does not resolve competing claims to the 1918 founding. Leave these fields open pending independent evidence.

The two new Nepalese election profiles lack dedicated articles, verified websites and licensed artwork. The 2025 registration of CPN (United) is recorded separately from its unknown founding date. The membership totals reported for the Egyptian party of 1921 conflict, so the historical note preserves the estimates.

## Sweden, 26 December 2026

The [offline ballot tables](web/sweden-results.js) contain the 2022 and 2026 Riksdag elections, the 2024 European Parliament election and all 2026 regional and municipal councils. Each table links to Valmyndigheten’s vote and seat workbooks. Use the [corrected 2026 municipal workbook](https://www.val.se/valresultat-och-statistik/statistik-och-data/radata-val-2026.html). Sum district vote counts by ballot name for the nationwide elections, excluding invalid votes, electorate and turnout. The 2022 residual category contains 26 valid votes. For councils, use the regional and municipal count sheets and match mandates by area code and case-insensitive ballot name. Only positive vote counts appear. The data preserves ballot names even where no party profile exists.

All 1,720 regional seats have matching party profiles. All 12,536 municipal seats appear in the results browser. Municipal-only lists do not all have map profiles. Skåne approximates Malmölistan’s scope. The Arbetarpartiet profile includes Västerbotten and Uppsala where it received votes. Liberalt Initiativ’s Uppsala list stays separate from similarly named local initiatives.

The [Sámi election archive](https://sametinget.se/2628) and [October 2025 rerun](https://resultat.val.se/protokoll/protokoll_Omval_Sameting_2025_00_S.pdf#page=7) support the series. All nine elections since 1993 reconcile to 31 seats each. Historical electoral lists marked inactive may have continuing associations. The 52-vote Sameland List mentioned below was Norwegian.

Active Swedish profiles now have founding information, websites, source links and ideology labels. The coverage report still flags 16 missing position labels, 37 missing artwork entries across statuses, and two outstanding activity checks (Solidaritet and Hizb ut-Tahrir Skandinavien). A party name alone was insufficient to assign an ideology to Marxisterna. Some historical leadership, dates, organizational continuity and older returns remain unresolved. Regional map colors may be editorial. Election results do not establish current membership or continued activity.

## Parliamentary vote totals and profile evidence, 26 December 2026

Updated 728 catalog records in 109 countries and territories. Added 721 vote totals to existing results, including 684 that record elected seats. These represent 686 distinct combinations of canonical party, election date and vote count. Multiple catalog sources can describe the same ballot. Filled 663 missing shares and revised 112. Added six August 2026 Zambian National Assembly results and the New Zealand Women's Rights Party's 2026 result. The changes also cover 15 founding dates, 15 leaders, one founder and Wikipedia links on 11 profiles.

Among active profiles directly linked to positive seats in nonregional chambers, 516 positive-seat result rows on 365 profiles still lack vote totals. This check searches election names for parliament, assembly, legislat or house, including earlier results and repeated observations. Some ballots report only a joint list, constituency winners or seat allocations. The count includes rows where a party total may be unavailable.

## International membership categories and parliamentary profiles, 26 December 2026

Updated 248 profiles across 114 territories. Of these, 215 have recorded seats and 201 link directly to nonregional chambers. Added 229 dated directory roles for 223 parties across LI (62), EPP (50), COPPPAL (34), SI (27), ECR Party (21), APGF (17), CALD (9) and IDU (9). The 23 observer listings no longer imply full membership for ideology inheritance.

The other 25 profiles gained or corrected basic data including dates, founders, offices, aliases, prior names, leadership, a website and a parliamentary bloc's ideology. Regenerated the coverage report. No seat or vote totals changed.

Open questions include conflicting Liberal International listings for Mongolia's Civil Will–Green Party, Cameroon's SDF versus Cameroon Front, the current CCM office in Nevis, the founding date of Farlu and the leadership of two Philippine lists whose filings identify signers without a precise title. The 2009 Abang Lingkod registration does not establish its formation date.

## Nordic election and profile coverage, 26 December 2026

The merged catalog accounts for every European Parliament seat in Denmark proper since 1979, Finland since 1996 and Sweden since 1995 through 2024. The 1979 and 1984 Danish figures exclude Greenland’s separate seat. The 2019 totals include seats assigned when the UK left the EU. Some unsuccessful lists remain missing.

Åland’s 30 seats reconcile at each election from 1979 through 2023. [ÅSUB’s historical table](https://www.asub.ax/sites/default/files/statistics/val_2015.pdf#page=36) groups Ålandic Left votes with write-ins. The party figures exclude seven write-ins in 1979 and three in 1983. Its end date is unresolved. The 2015 sustainability list is not attributed to the organization founded in 2019.

The Faroese and Greenlandic histories include the latest local elections and separate 2022 and 2026 Folketing constituency results. Early Faroese partial elections and the 1946 joint list remain gaps. Greenland’s two 2025 observations use all ballots and valid votes respectively. Count the seats once. [Statistics Iceland](https://hagstofas3bucket.hagstofa.is/hagstofan/media/public/2022/39bf591f-a2ac-4c74-a230-d8c805722cae.pdf) confirms the 2021 winners’ votes.

Coverage remains partial for municipal lists, minor Danish initiatives, historical organizations and leadership changes. Two Norwegian 2025 lists (Partiet DNI and Redd Ullevål sykehus) and the later Sámi group Samisk Arbeiderfellesskap still need separate profiles. The Swedish FKF and Revolutionary Workers’ League founding dates have conflicting evidence. Missing fields are not evidence of inactivity.

## International directory audit, 26 December 2026

Added 94 [Socialist International](https://www.socialistinternational.org/about-us/members/) directory records, a separate [CHP suspension](https://ankahaber.net/haber/sosyalist-enternasyonal-yeni-parti-nin-uyelik-basvurusunu-kabul-etti-efd7a29e), 26 [Liberal International](https://liberal-international.org/our-members/regions/) and 68 [International Democracy Union](https://idu.org/members/) records. The Libyan Future Movement still needs identity verification. Ten LI listings, including international federations and support groups, lack matching party records. Directory listings for ended parties do not establish continued activity. Absence from a list alone does not establish a departure.

The [Centre Group](https://mittengruppen.org/en/about-us/parties/) lists Sambandsflokkurin twice. Recorded 30 distinct parties, with no inference about seats. The [Nordic Council annual report](https://pub.norden.org/politiknord2025-715/partigrupper-i-nordisk-rad.html) supports eight Social Democratic, seven Conservative and three Nordic Freedom affiliations for 2024.

The registry gained seven founding years, eleven websites, seven Wikipedia articles and thirteen Wikidata IDs. Still unset are 31 founding dates, 53 websites and 72 each of Wikipedia links and Wikidata IDs. The [Asia Pacific Democracy Union](https://apdemocracy.com/) gives 1983 while the existing record dates formation to June 1982. Retained the original date pending reconciliation. Some networks have no independent article or website. Seventeen bodies have no direct party link in the merged catalog, including trade union, peace and youth organizations. Membership of a related organization is insufficient to identify a party as a member.

## Founding dates, locations and party histories, 26 December 2026

Updated 91 profiles across 46 countries, all with recorded seats and 82 directly linked to nonregional chambers. Added four previously missing founding dates, refined 60 dates and corrected three years. Added 45 formation locations, four founder lists or additions, three French Wikipedia links and predecessor, successor and name information. No election totals, seat counts or geographic restrictions changed.

The loaded catalog has 1,650 active organizations directly linked to positive seat counts in nonregional chambers. Among these, 72 lack founding dates, 335 websites, 76 ideologies, 136 positions, 88 Wikipedia links, 65 leaders, 15 logos and 1,079 membership counts. This count includes parliamentary groups and electoral alliances. Some fields do not apply to all of them. The 8,471 active base profiles still have 1,246 missing founding dates.

## Parliamentary platforms and membership, 26 December 2026

Enriched 70 profiles across 27 countries, including 63 linked directly to national seats and 69 with seats at any level. Expanded 35 ideology and issue lists, 26 founder lists, eight dated membership records, five official websites, three office locations, three founding locations, two alias lists and one predecessor list. Some founder lists are partial.

Four active base profiles gained their first ideology tags and five gained their first website. Of 8,472 active base profiles, 1,568 still lack ideologies and 3,656 lack websites. The former Bharat Adivasi Party domain redirected to gambling content. Historical or unreachable sites for PNA and Rezistans ek Alternativ were excluded.

## Parliamentary vote records and founding histories, 26 December 2026

Updated 184 profiles across 38 countries and territories, including 112 linked directly to national seats and 115 with seats at any level. Added 165 parliamentary vote totals across 157 organizations in 29 countries and territories. Of those results, 109 include elected seats. Filled 147 existing vote counts and added 18 zero-seat results in Nepal and Thailand. Filled 38 missing shares including the new rows and corrected nine shares in Bhutan, the Dominican Republic and Japan.

Added founding locations for 20 parties and founding organizations for seven. The active base catalog’s tracked field gaps are unchanged. Japan’s proportional counts do not represent constituency votes. Coalition results must be kept separate from those of individual members.

## Parliamentary ballots and party origins, 26 December 2026

Updated 223 profiles across 40 countries and territories. Of these, 146 are directly linked to national seats and 171 have seats at some level. Added 171 parliamentary vote totals across 16 countries and territories. Multiple source observations can describe a single ballot. Corrections cover election seat counts in Spain, New Zealand, Thailand and the Dominican Republic.

Added 43 founder lists, six recent membership figures and the Botswana Alliance for Progressives head office. Some founder lists are partial or identify founding organizations. Two earlier membership figures are retained as historical notes. The decline in missing websites and ideology lists reflects the reclassification of two Jalisco parties. Among 8,472 active base profiles, 3,661 lack a website and 1,572 lack ideology tags.

## Party lists, organizations and membership, 26 December 2026

Updated 153 profiles across 29 countries, including 88 directly tied to national seats and 103 with seats at any level. Added 113 parliamentary vote totals across nine countries and corrected four Taiwanese vote shares. One result appears in two underlying records. Seat counts and territorial restrictions are unchanged.

Added 20 founder lists, four Brazilian predecessor lists, 13 office locations, six leaders, nine sets of issue or ideology tags and one alias. Founder lists can be partial. Updated three website fields and corrected one founding year. Added five dated membership figures for gy-pncr, sr-vhp, ke-jubilee, mw-utm and ma-rni. These are reported counts or lower bounds. UTM includes minors. The active base catalog still has 3,662 missing websites and 1,574 missing ideology lists.

## Parliamentary vote totals and party registers, 26 December 2026

Updated 225 profiles across 34 countries and territories, including 75 linked directly to national seats and 122 with seats at any level. Added 142 new vote totals and made eight existing totals visible in the editor. German CSU, Greens, AfD and SPD observations still need list and total seats reconciled. Luxembourg needs separate treatment for its voting system.

Added 36 dated leaders, 49 office locations, 16 websites, five founder lists, three founding dates, one Wikipedia link, ten aliases, eleven organization types and three abbreviations. Among 8,474 active base profiles, 1,250 still lack founding dates, 3,664 websites, 1,583 ideologies and 1,444 positions.

## Parliamentary records and profile research, 26 December 2026

Updated 169 profiles in 28 countries and territories, including 122 linked directly to national seats and 144 with seats at any level. Added raw vote totals for 119 parties and vote shares for seven. Some elections appear in more than one source observation. The loaded catalog still takes eight results from a separate curated record and needs the same vote totals there.

The profile changes include 14 founder lists, 12 office locations, six leaders, four founding dates and one Wikipedia page. Added eight web links and replaced three social links with official pages, retaining the previous links as evidence. Campaign and parliamentary pages are labeled. Dates for AIMCoop and Manila Teachers refer to the founding of the savings institutions.

## Parliamentary votes and membership rolls, 26 December 2026

This pass fills 198 vote totals and five vote shares across 12 countries. The new totals include 47 Indian Lok Sabha results, 27 Vanuatu results, 18 Indonesian legislative results, 17 Philippine district results and nine Japanese proportional ballot results. The 57 membership additions include 29 Peruvian primary rolls and five parliamentary caucuses. Of the 57, 39 are lower bounds, six are estimates or approximations and five are marked as claims. Caucus members may overlap and are counted separately from the parent party.

There are 252 distinct updated profiles, including 144 linked to national seats and 171 with representation at any level. Together with the preceding profile pass, this covers 437 IDs across 71 country and territory codes, including 278 active profiles linked to national seats. Where the source and recorded results disagree, including Bharat Adivasi Party's percentage and Revolution for Prosperity's seat count, this pass leaves the conflicting records unchanged.

Among 1,650 active profiles linked directly to positive seats in national chamber groups, 920 now have all eight fields checked, up from 863. The check looks for founding date, website or registered campaign page, Wikipedia, ideology, position, leader, headquarters and founders in the loaded editor. The number missing five or more fell from 104 to 82. Some parliamentary groups have no meaningful founding date, headquarters or common ideology.

## Parliamentary profile gaps, 26 December 2026

Compared eight basic fields on active profiles linked to national chambers. The 195 profiles updated in this pass span 64 countries and territories. Of these, 142 have national seats and 154 have positive representation at some level in the editor. Added 95 founder lists, 59 office locations, 13 founding dates and 30 web links, including 25 Facebook campaign pages identified by the Philippine Commission on Elections. Founder lists can be partial. Registered offices and contact locations are distinguished in the sources.

The base catalog still lacks 1,257 founding dates, 3,688 websites, 1,587 ideology lists and 1,444 positions among active profiles. Coalition and roster records can supply additional fields. A campaign page is evidence of a registered link for that election. It need not remain the party’s current homepage.

## Parliamentary profiles and Nordic Council groups, 26 December 2026

Updated 186 more profiles in this pass, including 159 with a positive seat count after the editor applies chamber records. Of these 186, 25 were also in the preceding Wikidata pass. The two passes cover 3,285 distinct IDs across 201 country and territory codes. Of these, 1,574 are active and 449 have a positive seat count in the editor. The second pass added 55 Philippine party-list election results, filled 22 vote totals and 21 vote shares in Senegal and Liberia, and linked 48 parties to four Nordic Council groups. A roster entry describes an affiliation and does not assign a seat or transmit ideology.

Added 28 dated membership figures. The 15 Dominican totals are disputed party submissions to the electoral authority. They may overlap and should not be summed. Restricted internal voter rolls are lower bounds. Other additions include websites, headquarters, leaders, founders, earlier names, ideology and issue labels. Among active base profiles, 1,266 still lack founding dates, 3,716 websites, 1,592 ideologies and 1,444 positions. Separate evidence can supplement what appears in the editor. The organization view uses the broader category “Party” for ph-list-ml. No new logo licenses were established in this pass.

## Party types, article links and dates, 26 December 2026

Of 3,124 profiles updated, 1,416 are active and 299 have a positive seat count in at least one representation record. Added 2,666 organization types and expanded Wikipedia links on 561 profiles. Replaced year-only entries with exact dates for 258 foundings and 19 dissolutions. These dates refine existing years. They do not fill unknown years. Items without a matching article or with ambiguous dates were left out of the corresponding updates.

## Further membership coverage, 25 December 2026

The catalog now has figures for 1,108 of 8,476 active profiles and 1,163 across all statuses. This pass filled 22 profiles with national seats and one additional profile with regional seats. Of the 1,603 active profiles linked to national seats, 537 have figures and 1,066 remain blank.

Of the 39 additions, 17 are approximate, 12 give lower bounds and three are marked as party claims. Source labels preserve both ends of the reported ranges for One Nation and Serbia’s SNS. Restricted internal election rolls count eligible members only. Turnout, recruitment targets and undated figures were excluded. The 2023 Salvadoran report reuses a 2018 figure for Nuevas Ideas, and the Swiss FDP’s published total includes supporters. Both profiles remain blank.

## Party database result count

The matching party count includes all pages of the current search and filters. Other collections count records. Catalog coverage and evidence are unchanged.

## Independent party rows outside election sorting, 25 December 2026

German picker checks cover nested election results and flat Name, Frequently used and Membership lists. Latest contact uses the same flat rendering path when available. No catalog changes.

## Membership sources and remaining gaps, 25 December 2026

Of 1,603 active profiles linked to seats in current national chambers, 515 now have membership figures and 1,088 remain blank. This pass added 42 national and six additional regional parliamentary profiles. Overall, 1,069 of 8,476 active profiles have counts, with 1,124 across all statuses.

These totals count profiles. The Irish and UK Sinn Féin entries share one all-island estimate. The Paraguayan party rolls identify registered affiliates eligible for internal elections, so those figures are lower bounds. Japan’s DPFP count covers registered ordinary and special members and excludes supporters. Source labels describe the scope of narrower counts. No figures were inferred from voter turnout or combined member and supporter totals. Remaining gaps include parties that publish only those combined figures and groups without separate membership rolls.

## Party picker hierarchy and browser checks, 25 December 2026

The organization check covers 358 affiliation rows across 53 countries, including 336 eligible selection attempts in this snapshot. Existing exclusions for inactive organizations and groups without dated activity evidence are unchanged. The check compares eligible groups with their visible hosts and verifies the relative order of selected families in the United States, Canada and Portugal.

In Sudan, `sd-gslf` now appears under `sd-srf` within `sd-tasis` despite differences in profile completeness. The browser test checks the full path and keeps the existing government and territorial-control checks. This corrects presentation only. Missing activity evidence and profile fields still require research. No party ID, alias, status, source or territorial assignment changed in this fix.

## Parliamentary membership coverage, 25 December 2026

Membership is recorded for 999 of 8,476 active organizations and 1,054 profiles overall. This pass filled 45 of the 1,175 gaps among active organizations linked to seats in current national chambers. The remaining 1,130 include parliamentary groups and electoral alliances without a separate published roll.

Dates refer to the membership period where available. Source labels identify narrower rolls such as sworn members, active members or digital registrations. Lower bounds, estimates and party claims are qualified. Excluded voter registrations, conference attendance, recruitment goals, undated totals and older figures repeated in newer reports.

## Party list membership, 25 December 2026

The list uses existing membership reports. Hover over a count for its date and qualifier when available. Reporting years and definitions vary. Membership sorting labels missing figures as unknown and places them last. No counts were added or inferred.

## Using the coverage reports, 25 December 2026

Use the [party database guide](docs/party-database.md#understand-the-counts) to choose the right total. The [catalog report](data/catalog-coverage.json) measures combined records and field gaps. [Import coverage](data/IMPORT-COVERAGE.md) describes the last written main-file rebuild. The [source audit](data/SOURCE-RECONCILIATION.md) counts input observations. An organization can have several sources and several saved IDs.

The entries below record evidence at the time of each review. Later research can resolve earlier gaps without rewriting the old entry. Blank membership and seat fields remain unknown. For a particular map, [territory rows and selected-party files](docs/exports-and-backups.md#read-a-territory-table) count different things. Map views overlap and their totals cannot be added to reproduce the worldwide inventory.

## Multilingual profile review, 25 December 2026

The review filled 317 fields across 286 profiles, including 124 headquarters, 83 founder lists, 40 websites, 31 leaders, 20 political positions, 15 activity dates and four founding dates. Separate ideology evidence covers 18 organizations, bringing the combined total to 293 distinct IDs. For leaders sourced from Wikipedia, the revision date records when the source listed that person. It does not establish a term of office.

Among 8,476 active records, the [catalog audit](data/catalog-coverage.json) still lists 689 missing verification dates, nine missing source links, 1,288 missing founding dates, 3,710 missing websites, 1,606 missing base ideology fields and 1,452 missing positions. These counts overlap. The app applies reviewed ideology evidence separately. The roster also has gaps in artwork, Wikipedia links and Wikidata identifiers.

## Party list ties, 25 December 2026

The party list uses existing membership counts to break ranking ties. Missing counts follow reported counts. No membership data changed in this sorting update.

## Additional active organization membership, 25 December 2026

110 previously blank active profiles in 29 territories now have a count. Of 8,476 active organizations, 938 have a dated figure and 7,538 remain blank. Across all statuses, 993 profiles in 101 territories have a figure. The earlier review below records its own snapshot.

Sources include [Swedish Social Democrats’ annual accounts](https://www.socialdemokraterna.se/download/18.7af0222b19dd26d5524d714/1779104711924/A%CC%8Arsredovisning%202025.pdf#page=22), [German Pirate Party branch statistics](https://finanzen.piratenpartei.de/statistik.php), [DAP Malaysia’s committee report](https://dapmalaysia.org/wordpress/wp-content/uploads/2025/06/cec-report-2025-bm-updated-_ss.pdf#page=1), [Thailand’s Election Commission](https://party.ect.go.th/party-info) and [Mongolia’s party reports](https://e-election.mn/storage/uploads/process/306389cf-cef6-46f0-ae1f-bd7bb3967212.pdf#page=10). The 27 Guatemalan entries use the [14 December electoral tribunal list as reproduced by Living in Guatemala](https://livinginguatemala.com/guides/political-parties-in-guatemala/). Direct access to the tribunal PDF was blocked.

The figures reflect the latest dated totals located for these organizations. Sources vary in how they define a member. Where a source distinguishes total members from dues-paying members, the total takes precedence. A minimum or an estimate is labeled in the profile.

## Registry and profile checks, 25 December 2026

The [catalog report](data/catalog-coverage.json) now lists 8,476 active records. Among them 704 have no activity date, 9 no source link, 1,292 no founding date, 3,750 no website, 1,606 no base ideology and 1,472 no recorded position. The editor also applies reviewed ideology evidence separately. The [ideology review](docs/ideology-review.md) includes those claims.

The [Maldives Elections Commission](https://elections.gov.mv/en/parties) lists seven registered parties. The register gives the MDP count for 23 December. Individual party pages give the other six counts for 24 December. These replace six year-only figures and add the [People's National Front](https://elections.gov.mv/en/parties/details/13). The [Third Way Democrats](https://elections.gov.mv/en/parties/details/7) dissolved on 2 September 2025. Their historical results and sources remain available. Earlier dates of political mergers and legal deregistration can differ.

The [Fijian Elections Office](https://www.feo.org.fj/feo-registered-parties/) and Jordan's [first](https://www.iec.jo/index.php/ar/party-registry/political) and [second](https://www.iec.jo/index.php/ar/party-registry/political?page=1) register pages support 18 additional activity checks. Fiji office locations refer to registered addresses. For Volt Slovenia the date is its formation as an association. For the Federal Renewal Party it is the original founding, before national expansion.

The nine identities listed under Profile evidence still lack a confirmed match. Montserrat's [Positive Progression for People](https://elections.gov.ms/parties/positive-progression-for-people) received 0.2% in 2024. The record for Positive Leadership Movement gives 2.81%. No alias was added. The sites returned for Ukrainian Right Sector, Bolivia's MAS and Belarusian Revolutionary Action showed gambling content and were excluded. The [Alberta register](https://www.elections.ab.ca/political-participants/parties/) lists the Wildrose Independence leadership as vacant, conflicting with the existing named leader.

## EP group colors, 25 December 2026

Only the Europe view offers EP group coloring. Group memberships, statistics and auto-fill criteria remain available as before.

## Organization membership, 25 December 2026

882 organizations across 99 territories have a reported count from 2021 onward. Of these, 828 are marked active. In the party database, filter **Membership / Count** for a value and compare **Membership / Date**. Each record keeps one figure, with the date precision the source supports.

The review found 280 organizations without a previous post-2020 figure and moved 140 to a later reporting period or a more precise date. It removed nine recent entries based on voter rolls, a disputed figure or a different organization. Older and undated figures are excluded. Blank means no qualifying figure was retained. Membership definitions differ, and a newer report may exist outside the sources checked.

Sources include [Mexico’s INE](https://ine.mx/actores-politicos/partidos-politicos-nacionales/padron-afiliados/), [Brazil’s Chamber of Deputies](https://www2.camara.leg.br/a-camara/estruturaadm/secretarias/secretaria-da-mulher/observatorio-nacional-da-mulher-na-politica/mulheres-no-poder-camara-dos-deputados-senado-federal-assembleias-legislativas-governadoras-e-vices-prefeitas-e-vereadora-e-o-brasil-no-mundo#page=10), [Turkey’s registry via Anadolu](https://www.aa.com.tr/tr/gundem/turkiyede-189-siyasi-parti-faaliyet-gosteriyor/3983319), individual reports, Wikidata (CC0) and linked Wikipedia revisions (CC BY-SA). Follow the profile sources for attribution and original references.

## Regional views, 25 December 2026

Africa, Asia, Oceania and MENA reuse the existing territories and party records. The Caucasus in MENA covers Armenia, Azerbaijan and Georgia. The North Caucasus cannot be selected separately from Russia. These views add no new party or activity evidence.

## Profile evidence, 25 December 2026

The [catalog report](data/catalog-coverage.json) covers 18,417 organizations including 8,477 marked active. Gaps overlap.

| Missing from active profiles | Before | After |
|---|---:|---:|
| Source link | 50 | 9 |
| Activity date | 1,015 | 725 |
| Website | 3,772 | 3,771 |
| Founding date | 1,300 | 1,300 |
| Ideologies | 1,606 | 1,606 |
| Position | 1,474 | 1,474 |

The Irish [Electoral Commission](https://www.electoralcommission.ie/latest-news-and-research/the-irish-people-party-registered-to-stand-candidates/) and [Internationalist Standpoint](https://www.internationaliststandpoint.org/contact-us/) supply the two missing main-profile citations flagged by the prior import. The import report describes that earlier snapshot. The Danish and Swedish QID conflicts remain open.

Nine active IDs still need a reliable identity match. These are `az-haqiqat`, `cu-pro`, `ms-plm`, `mx-ls`, `mx-nci`, `mx-pcr`, `mx-sep`, `pf-hau-maohi` and `py-pnr`. In particular, check the Montserrat ballot name, distinguish the Polynesian platform from its constituent parties, and confirm whether the Paraguayan movement and party are the same organization. Earlier reports predate the recorded founding years of `bb-ncp`, `dm-app` and `py-pj`. Those dates need reconciliation.

The 183 parliamentary checks use the cited chamber snapshot date. For 107 other profiles, the activity date records participation on election day in 2025 or 2026. Neither establishes ongoing registration. Historical reports, directory entries and ideology citations support specific claims only. PPDB leadership dates retain the precision of the directory's last edit. Its reuse terms remain unresolved.

## Export coverage, 25 December 2026

Territory downloads reflect the current view and omit duplicate insets. Skipping unpicked areas retains unresolved IDs. JSON and CSV keep territory and selection IDs separate. Markdown summarizes the display names and labels. Selected-party files cover known picks across the map. No catalog or geography changes are required for these exports.

## Database browsing, 25 December 2026

The database covers the runtime party catalog, review candidates, linked data and local workspace. Use the collection menu for individual results, sources, legislative data and local records. The record viewer shows nested data in full. Development caches and import reports are outside the runtime catalog.

Seats uses linked lower or single chamber groups and falls back to the party profile's national representation. Vote % uses the profile's preferred election, which can differ by party and year. Enable Election and Election date for context. A dash indicates missing data. Review candidates retain their recorded status.

## Party profiles, 25 December 2026

In every country, parties without a website, Wikipedia page or logo need at least three distinct ideologies to stay in the regular list. Those with one or two follow worldwide parties, ahead of empty profiles. Fallback initials do not count as logos. This ordering makes no judgment about activity or source quality.

## Text-only map markers, 25 December 2026

Party abbreviations fit the mapped outline when artwork is absent or switched off. Tiny territories may require zooming to read the text. The full party name remains available in the territory tooltip. Party records, logo coverage and boundaries are unchanged.

## Party importer, 25 December 2026

This file is the maintained history of coverage, sources, licensing and unresolved research. The importer writes [current import tables](data/IMPORT-COVERAGE.md), [source reconciliation](data/SOURCE-RECONCILIATION.md) and a [change summary](data/IMPORT-CHANGELOG.md) separately. Earlier tables here describe the snapshots available when those notes were written.

The corrected rebuild retained all 2,291 main profiles, including 2,189 marked active. All 22,125 IDs in the combined editor catalog still resolve to the same targets, covering 18,417 organizations and 3,708 additional IDs. The 5,182 review entries include redirects. The 34 excluded records remain separate. The older Bulgarian `bg-volya` review entry supplied the name Воля and an ATLAS citation to the published profile. Its verification date and status were preserved.

The [import report](data/import-report.json) records 2,043 warnings, including 1,105 observations of possible inactivity and 846 inputs with missing names or unrecognized jurisdictions. These are counts of observations. Several can describe one party. The two main active profiles with no source in their stored list are `ie-the-irish-people` and `tr-socialist-alternative`. Earlier Wikidata links for `dk-b` and `se-c` conflict with the reviewed QIDs. The rebuild kept the recorded decisions. These four cases still need source review.

## Combined catalog, 25 December 2026

The [ideology review](docs/ideology-review.md) now counts 18,417 organizations after two duplicate records became supplements. It lists 349 organizations with labels still awaiting a source. The [catalog report](data/catalog-coverage.json) lists 1,015 active records without a verification date and 50 without a source link. These counts can overlap.

The Belgian and Swiss UCL entries (`be-ucl` and `ch-ucl`) share the artwork of `fr-ucl`. The logo index records its source but still lacks a license for that image.

## NATO, OECD and EU countries, 25 December 2026

6,859 parties, alliances and caucuses in 46 countries, without the communist parties. Entries still without a value, with the number before this work in brackets:

| Field | 849 with seats | 2,121 others without a recorded end (2,183 before) | 3,888 ended (3,829 before) |
|---|---|---|---|
| Leader | 36 (63) | 622 (892) | 1,474 (1,981) |
| Founded | 29 (30) | 356 (448) | 400 (456) |
| Founders | 390 (435) | 1,617 (1,803) | 2,875 (3,060) |
| Headquarters | 86 (149) | 959 (1,340) | 2,101 (2,441) |
| Website | 71 (64) | 838 (971) | 3,573 (3,713) |
| Position | 50 (51) | 759 (828) | 1,542 (1,793) |
| Election results | 153 (196) | 1,482 (1,832) | 2,073 (2,686) |
| Logo | 10 (11) | 715 (781) | 2,057 (2,119) |
| End date | | | 760 (861) |

With seats and still incomplete:

- **No leader**: `au-lib-moderates`, `au-lib-national-right`, `de-sozialistische-linke`, `epm-be-uf`, `epm-fr-lapres`, `epm-gb-nild`, `epm-ie-il`, `epm-it-adc`, `epm-mk-zhg`, `es-sa-unio-de-formentera`, `fi-for-aland`, `gb-new-conservatives`, `gb-nrg`, `hr-restart-coalition`, `hu-csongradi-ukranok`, `hu-horue`, `hu-hrvati-horvatok`, `hu-krug`, `hu-muke-egyseg`, `hu-nova-hvylja`, `hu-ormeny-kulturalis-kozpont`, `hu-osszefogas-romanokert`, `hu-roma-polgarjogi-mozgalom-baz`, `hu-romanok-kozos-lista`, `hu-szegedi-szerb-kozosseg`, `hu-szent-adalbert`, `hu-szerb-kultura-sport`, `hu-szlovakok-kozos-lista`, `hu-zora`, `it-fedriga-presidente`, `it-open-fvg`, `it-uniti-per-todde`, `me-snp-demos`, `no-flyttsamelista`, `si-nsf`, `us-squad`.
- **No founding date**: `au-labor-left`, `au-labor-right`, `au-lib-centre-right`, `au-lib-moderates`, `au-lib-national-right`, `gb-crossbenchers`, `hu-cikosz`, `hu-csongradi-ukranok`, `hu-gorog-beloiannisz-diaspora`, `hu-gorog-ifjusagi-egyesulet`, `hu-hrvati-horvatok`, `hu-krug`, `hu-mrosz`, `hu-muke-egyseg`, `hu-nova-hvylja`, `hu-ormeny-kulturalis-kozpont`, `hu-osszefogas-romanokert`, `hu-polonia-nova-bem-derenk`, `hu-roma-polgarjogi-mozgalom-baz`, `hu-romanok-kozos-lista`, `hu-syllogos-csongrad`, `hu-szegedi-szerb-kozosseg`, `hu-szent-adalbert`, `hu-szerb-kultura-sport`, `hu-szlovakok-kozos-lista`, `it-fedriga-presidente`, `it-open-fvg`, `me-snp-demos`, `mk-for-a-european-future`.
- **No position**: `epm-gb-pow`, `epm-me-sep`, `es-pirates-of-catalonia`, `fr-un-altra-strada`, `gb-crossbenchers`, `hu-bolgarok-egyesulete`, `hu-cikosz`, `hu-csongradi-ukranok`, `hu-emnosz`, `hu-gorog-beloiannisz-diaspora`, `hu-gorog-ifjusagi-egyesulet`, `hu-horue`, `hu-horvatok-szovetsege`, `hu-hrvati-horvatok`, `hu-krug`, `hu-mrosz`, `hu-muke-egyseg`, `hu-nova-hvylja`, `hu-ormeny-kulturalis-kozpont`, `hu-osszefogas-romanokert`, `hu-polonia-nova-bem-derenk`, `hu-roma-polgarjogi-mozgalom-baz`, `hu-romanok-kozos-lista`, `hu-syllogos-csongrad`, `hu-szegedi-szerb-kozosseg`, `hu-szent-adalbert`, `hu-szerb-kultura-sport`, `hu-szlovakok-kozos-lista`, `hu-szlovenek-szovetsege`, `hu-zora`, `it-controcorrente-sicilia`, `it-fedriga-presidente`, `it-onda`, `it-open-fvg`, `it-uniti-per-todde`, `jp-okinawa-no-kaze`, `me-snp-demos`, `mk-lsh`, `no-flyttsamelista`, `no-nkf`, `no-nsr`, `no-samealbmot`, `ro-upr`, `se-guovssonasti`, `se-jakt-och-fiskesamerna`, `se-landspartiet-svenska-samer`, `se-min-geaidnu`, `se-samelandspartiet`, `se-samerna`, `se-vuovdega`.
- **No website**: `au-labor-left`, `au-labor-right`, `au-lib-centre-right`, `au-lib-moderates`, `au-lib-national-right`, `bg-gerb-sds`, `ca-senate-centrist-coalition`, `co-creemos`, `cr-cac`, `epm-al-nsb`, `epm-fr-ccb`, `epm-fr-pnc`, `epm-it-civicatn`, `epm-it-vdaaperta`, `epm-it-vita`, `epm-me-civis`, `epm-me-udsh`, `epm-mt-floriana`, `epm-mt-gharb`, `es-comuns-sumar`, `fi-for-aland`, `fr-peyi-a`, `fr-rezistans-egalite`, `fr-un-altra-strada`, `gb-campaign-group`, `gb-common-sense`, `gb-crossbenchers`, `gb-erg`, `gb-new-conservatives`, `gb-nrg`, `gb-one-nation`, `gb-tulo-mps`, `hr-restart-coalition`, `hu-bolgarok-egyesulete`, `hu-cikosz`, `hu-csongradi-ukranok`, `hu-fidesz-kdnp`, `hu-gorog-beloiannisz-diaspora`, `hu-gorog-ifjusagi-egyesulet`, `hu-hrvati-horvatok`, `hu-krug`, `hu-muke-egyseg`, `hu-nova-hvylja`, `hu-ormeny-kulturalis-kozpont`, `hu-osszefogas-romanokert`, `hu-roma-polgarjogi-mozgalom-baz`, `hu-romanok-kozos-lista`, `hu-syllogos-csongrad`, `hu-szegedi-szerb-kozosseg`, `hu-szerb-kultura-sport`, `hu-szlovakok-kozos-lista`, `il-homat-torat-yisrael`, `il-utj`, `it-alleanza-sardegna`, `it-onda`, `it-open-fvg`, `it-sardegna-20venti`, `it-uniti-per-todde`, `jp-okinawa-no-kaze`, `jp-shikokai`, `me-albanian-forum`, `me-snp-demos`, `me-zbcg`, `mk-european-front`, `mk-for-a-european-future`, `mk-lsh`, `mk-your-macedonia`, `no-flyttsamelista`, `ro-upr`, `tr-yeni-yol`, `us-squad`.
- **No logo**: `ca-senate-centrist-coalition`, `epm-ie-wua`, `fr-un-altra-strada`, `gb-crossbenchers`, `hu-horue`, `hu-krug`, `hu-roma-polgarjogi-mozgalom-baz`, `hu-szegedi-szerb-kozosseg`, `no-flyttsamelista`, `ro-upr`.
- **Why**: about half are Hungarian minority associations, Italian regional lists, or factions inside a party, which publish little and often have no leader or office of their own.
- **Used up**: Wikipedia in about 50 languages, Wikidata, the websites of the parties with seats, and the party registers of Germany, Norway, Ireland, Canada (federal), France, Czechia, Slovakia, Turkey, Croatia, Latvia, Estonia, Slovenia, Australia and Romania. The websites of 370 parties were read for addresses and leaders.
- **Registers out of reach from the cloud**: the United Kingdom (browser check), Hungary, Finland, Lithuania, Bulgaria, Denmark, Spain, New Zealand, Costa Rica and the Australian Capital Territory. The Polish register gave no usable answer.
- **To review**: `tr-ysp` covers the party founded in 2012, while the Turkish register lists a new Yeşil Sol Parti founded on 24 November 2023, so its new leaders were not entered. `ie-np` has two rival leaders and the register accepted neither.
- **Links removed**: 20 entries linked to a news article, a list or a register as their website. The link is now a source, so more entries have no website than before.
- **Not added**: 644 website addresses that did not answer from the cloud, and 68 small logos that only Wikimedia's blocked server for originals has.

These figures are newer than the ones for the same countries in the sections below.

## Communist parties, 25 December 2026

Coverage of 1,999 communist records, before and after:

| Field | Before | After |
| --- | ---: | ---: |
| Logo | 1,238 | 1,332 |
| Website | 1,003 | 1,034 |
| Leader | 652 | 857 |
| Headquarters | 595 | 759 |
| Founding date | 1,566 | 1,575 |
| Abbreviation | 1,491 | 1,527 |
| Position | 1,752 | 1,777 |
| Wikipedia article | 1,450 | 1,475 |
| Membership | 132 | 154 |

- **Shared logos**: these sections show the logo of their international, because none of their own was found. International Communist League (Spartacist): `au-spartacist`; International Socialist League: `ch-mas`, `es-sol`, `cr-prt`, `pa-lis`, `co-ust`, `ec-mrt`, `fr-lis`, `lb-pps`, `py-as`; International Workers League: `ec-mas`, `bo-ls`, `tr-marxism-now`, `mx-cst-lit`, `pk-mehnat-kash-tehreek`, `sn-org-688`; International Socialist Alternative: `cn-isa`, `nz-sv`; TRCI: `ar-org-1054`, `br-org-1055`, `cl-org-1056`; International Socialist Tendency: `cy-workers-democracy`, `pl-workers-democracy`, `zw-iso`, `gh-iso`, `pk-rso`, `tr-marx21`, `bw-international-socialist-organization`; UIT-CI: `pe-us`, `br-cst`, `mx-pos`, `it-mlmr`. `be-ucl` and `ch-ucl` borrow the logo of `fr-ucl`, and `gb-nir-red-network-ireland` that of `ie-red-network-ireland`.
- **Active, banned or underground groups without a logo** (166): `af-mloa`, `af-rtsa`, `af-settam`, `al-communist-party-of-albania-8-november`, `al-reorganised-party-of-labour-of-albania`, `am-united-communist-party-of-armenia`, `ar-org-892`, `au-ara`, `au-cl`, `az-azerbaijan-communist-party-marxism-leninism-plat`, `az-united-communist-party-of-azerbaijan`, `ba-communist-party-of-bosnia-and-herzegovina`, `ba-party-of-labour-of-bosnia-and-herzegovina`, `bd-cpbm`, `bd-cpbml-dutta`, `bd-cpbml-umar`, `bd-duf`, `bd-lda`, `bd-rclb`, `bd-sksd`, `bg-bulgarian-communist-party-marxists`, `bg-bulgarian-workers-party-communists`, `bg-bulgarian-workers-party`, `br-org-1035`, `br-org-1049`, `br-org-1266`, `br-org-894`, `br-psol-ecossocialistas`, `by-national-bolshevik-party-of-belarus`, `by-red-wedge`, `ca-cl`, `cd-pcc`, `cd-ptc`, `ch-icp-le-proletaire`, `ch-pda`, `ci-pci`, `cl-org-1089`, `cl-pci-el-comunista`, `cn-cc-mlm`, `cn-cpc-ml`, `cn-cppdmz`, `cn-zhixian`, `co-emc`, `co-sm`, `cr-ppc`, `de-svu`, `dk-revolutionary-socialists`, `do-mpd`, `do-pacoredo`, `dz-eyet`, `ee-communist-party-of-estonia`, `eg-wpp`, `es-balance-y-avante`, `es-coc`, `es-icp-el-proletario`, `es-icp-florence`, `es-movimiento-socialista`, `es-national-bolshevik-party`, `es-pci-el-comunista`, `fr-a2c`, `fr-crpcc`, `fr-pcf-mlm`, `fr-reconstruction-communiste`, `fr-theorie-communiste`, `gb-communist-league`, `gb-icp`, `gb-nir-socialist-democracy`, `gb-srp`, `ge-socialist-workers-party`, `ge-xx-century`, `hk-april-fifth`, `hn-pcmlh`, `hn-pst`, `ht-npch-ml`, `ht-org-955`, `ie-socialist-democracy`, `in-cprm`, `in-kcp`, `in-mcpm`, `in-mfb`, `int-gci-icg`, `int-icp-el-comunista`, `int-icp-florence`, `int-icp-il-comunista`, `int-igcl`, `int-internationalist-perspective`, `int-internationalist-voice`, `int-itc`, `ir-iwo-peyke`, `ir-oipfg-85`, `ir-oipfg-id`, `it-communia-network`, `it-fourth-network`, `it-oci-che-fare`, `it-org-736`, `it-pci-el-comunista`, `it-popular-resistance`, `it-sinistra-comunista-internazionale`, `jp-cwp`, `jp-jcp-af`, `jp-jcp-lf`, `jp-kakurokyo`, `jp-wcp`, `kg-cpk`, `kr-icp-perspective`, `lb-pdp`, `lk-revolutionary-workers-party`, `lu-kol`, `lv-league-of-communists-of-latvia`, `me-new-communist-party-of-montenegro`, `mx-as`, `mx-fpr`, `mx-lct`, `mx-ls`, `mx-lus`, `mx-mcm`, `mx-nci`, `mx-org-838`, `mx-pcr`, `ng-rsm`, `ng-spn`, `ni-prt`, `nl-communist-platform`, `np-communist-party-of-nepal-nationalist`, `np-cpn-rev`, `np-org-1260`, `nz-cl`, `nz-cpa`, `nz-cwg`, `nz-oa`, `pa-pcml`, `pe-pcml-icor`, `ph-anti-communist-action-philippines`, `pk-jkawp`, `pk-pmm`, `pk-ptudc`, `ro-mdl`, `ro-pcn`, `rs-ks`, `ru-cwi`, `ru-marxist-leninist-platform`, `ru-npsr`, `ru-rkp-b`, `ru-venceremos`, `sk-dawn`, `sn-african-party-for-the-independence-of-th`, `sv-org-970`, `sv-psoca`, `sy-mla`, `sy-ndr`, `tr-dhp`, `tr-icp-florence`, `tr-sgb`, `ua-rpu-ml`, `us-icp-florence`, `us-internationalist-perspective`, `us-natlfed`, `us-org-1027`, `us-org-1051`, `us-rol`, `us-workers-action`, `ve-csb`, `ve-pci-el-comunista`, `ve-pcmlv`, `zw-org-1052`, `zw-org-1093`.
- **Images left out**: plain hammer-and-sickle or independence flags (`np-org-2969`, `de-spartacus-league`, `es-marxist-unification-movement`), logos of a newspaper or front (`mx-org-838`), and files of another organization with a similar name.
- **Lapsed domains that now show other content**, not to be linked: pcdecml.org, pstu.com.ar, nazbol.ru, kommunist.biz, lcr-rouge.org, vsp-vernetzt.de, farc-ep.net, dkp-ml.dk, ehak.org, akoa.gr, manca-indipendentzia.org, birlesikhaziranhareketi.org, nssp.info, pc-ge.org, gci-icg.org, apruebochiledigno.cl and lalistadelpueblo.cl.
- **Sources disagree**: the leader of `ua-kpu` (English Wikipedia names Igor Alekseyev, 13 other languages Petro Symonenko) stays empty.
- **Possible duplicates**, not merged: `pr-pcp` and `pr-pcpr`, `bo-org-2956` and `bo-pcb-mlm`, `sv-org-970` and `cr-pt`.
- **Read in full**: infoboxes in all Wikipedia languages, Wikidata, and the websites on record. Commons text search answered "too busy" and was read for 17 names only. Facebook and Instagram pages need a login.

## Significant parties outside NATO, the OECD and the EU, 25 December 2026

This covers 1,854 parties, current and ended, that governed, held or hold national or territorial seats, won a notable share of the vote, control territory, or have an article in at least 12 Wikipedia languages. Communist parties and the 46 NATO, OECD and EU countries are handled separately. Fields that are still empty:

| Field | Empty | Of these, active |
|---|---|---|
| Logo | 199 | 32 |
| Leader | 170 | 79 |
| Founders | 648 | 354 |
| Headquarters | 494 | 301 |
| Founded | 51 | 41 |
| Position | 172 | 70 |
| Abbreviation | 169 | 20 |
| Website | 818 | 303 |

- **Used up**: Wikidata, English Wikipedia and up to four other Wikipedia languages for each party, a Wikimedia Commons search by English and native name, and the country pages of Flags of the World.
- **Not applicable**: nonpartisan governments have no leader, founder or headquarters. French overseas branches of national parties have no founders of their own; their local head is the leader. Philippine party-list representatives and secretaries-general are not recorded as leaders, only presidents and chairpersons.
- **Websites**: 235 addresses from Wikipedia and Wikidata were opened. Most did not answer, and many now show gambling, shops or a parked domain. Only 12 clearly belong to the party and were added.
- **Images rejected**: `ax-freeminded-co-operation` (logo of its successor), `lk-slpfa` (a cup used by another alliance), `sv-uno` (flag of Nicaragua's UNO), `sy-national-party` (a Balochistan party), `uz-islamic-movement-of-uzbekistan` (a generic flag).
- **To review**: other Wikipedia languages say `ye-stc` dissolved on 9 January 2026, while the catalog lists it as active. `gh-cpp` has a leadership dispute and `zm-mmd` was renamed the New Nation Party by one faction, which another rejects, so both leaders stay empty.
- **Good sources found in the second round**: the party registers of Jordan (iec.jo), the Republic of the Congo (Official Journal, 2025), Thailand (party.ect.go.th, with logos) and Kenya (orpp.or.ke). Registers of other countries are the best place to continue.
- **Registers read in the third round**: the Philippines (nomination certificates of 2024 on comelec.gov.ph, signed by an officer of each party-list), Lesotho (iec.org.ls), Sierra Leone (ec.gov.sl, undated), and the federation pages of Rassemblement National and Les Républicains. Papua New Guinea's gazette, Sint Maarten's register and Iraq's candidate lists gave nothing new. Three party-lists left the certificate unmarked or were signed by a secretary: `ph-list-agap`, `ph-list-senior-citizens`, `ph-list-tucp`.
- **Leaders with an older date**: `leaderAsOf` gives the date of the source where the only one found is old, such as `iq-nineveh-union` (2023), `mq-lme` (2021) and `mf-alt` (2022).
- **Fourth round, news search**: about 60 searches in local news gave 14 leaders and 3 logos, and the later searches almost nothing. `mu-mmm` has had no leader since Paul Bérenger left in April 2026 and runs collectively, so its secretary general is named. No current leader found: `lr-twp` (its committee suspended the chairman in June 2026), `mq-rn` (the delegate resigned in 2026), `ng-iswap` (succession unclear), `af-rawa` (no source names a formal leader), `ge-republican-party-of-georgia` (the last chair left in August 2024). `sy-sna` was formally merged into the Syrian army, but its factions still act on their own, so it stays active.
- **Fifth round, founders and headquarters**: 235 party websites and about 150 news searches, most prominent parties first, gave 34 founder lists and 6 headquarters. Founders turned up often for well-known parties, headquarters rarely. Many lists name only the founders that the source mentions, not everyone. For alliances, the leaders who signed the founding agreement are listed (`ci-rhdp`, `ss-ssoa`). Good sources: ispmyanmar.com, lex.dk, snl.no, ecoi.net and abidjan.net. First leaders whom no source calls a founder were left out, such as `mm-karenni-national-progressive-party`.
- **Sixth round, founders**: 96 more news searches gave 29 founder lists, about one in three at first and few at the end. Several name only the founders that the source mentions. `cv-ucid` lists the people at its founding meeting, `ml-fla` those who signed its founding pact, and `hk-few` its first president, who helped to set it up. Sources and catalog disagree on the founding year of `cg-rc` (1998 or 2001), `mm-pno` (1946 or 1949) and `yt-mdm` (its founders left their old party before 2013), so those years are worth checking. Left out as unclear: `ph-list-tucp`, `ph-onecebu`, `sx-na`, `vc-ulp`, and parties whose source names only a leader.
- **No logo found**: `af-dawah`, `af-haq`, `af-harakat`, `af-mellat`, `af-nap`, `af-niupa`, `af-nma`, `af-nsma`, `af-unit`, `ai-anguilla-democratic-party`, `ar-adelante-buenos-aires`, `ax-freeminded-co-operation`, `ax-greens-on-aland`, `az-muslim-social-democratic-party`, `bb-bnp`, `bb-ndp`, `bd-grand-alliance`, `bf-african-democratic-rally`, `br-change-brazil`, `bs-ubp`, `bt-bhutan-national-party`, `bw-botswana-independence-party`, `cd-ab`, `cd-congolese-national-convention`, `cd-mnc`, `cg-cpr`, `cg-rc`, `cg-urdc`, `cn-first-united-front`, `cn-gang-of-four`, `cn-second-united-front`, `dj-pnd`, `do-pd`, `eg-aeup`, `eg-apm`, `eg-dfp`, `eg-ecp`, `eg-fscp`, `eg-islamist-bloc`, `eg-national-union`, `eg-udep`, `et-somali-democratic-party`, `et-united-ethiopian-democratic-forces`, `fj-fijian-association-party`, `fj-fijian-nationalist-party`, `fj-soqosoqo-ni-vakavulewa-ni-taukei`, `fo-workers-union`, `gd-gnp`, `ge-tavisupleba`, `ge-united-national-council`, `gh-acp`, `gh-nal`, `gh-ncp`, `gh-ugcc`, `gi-association-for-the-advancement-of-civil`, `gl-centre-party`, `gm-nrp`, `gm-united-party`, `gn-nouveau-depart`, `gn-pup`, `gq-ci`, `gt-institutional-democratic-party`, `ht-bouclier`, `ht-consortium`, `ht-ede`, `ht-lespwa`, `ht-pont`, `ht-transitional-presidential-council`, `ht-verite`, `ht-viv-ansanm`, `in-aiml`, `iq-diyala-first`, `kh-buddhist-liberal-democratic-party`, `kh-prs`, `kh-sangkum`, `ki-mtm`, `ki-united-coalition-party`, `km-dialogue-proposition-action`, `km-maecha-bora`, `km-realising-freedom-s-capability`, `km-udzima`, `kw-taalof`, `kz-alash-1917`, `lb-anm`, `lb-independent-consultative-gathering`, `lb-national-moderation`, `lc-plp`, `li-csp`, `li-vdbl`, `li-vp`, `lk-slpfa`, `ma-national-popular-movement`, `ma-ud`, `md-fpm`, `md-party-of-democratic-forces`, `mf-alt`, `ml-fare`, `ml-social-democratic-convention`, `ml-udd`, `mm-dawei-nationalities-party`, `mm-democracy-and-peace-party`, `mm-national-democratic-party-for-developmen`, `mn-mdc`, `mr-ppm`, `ms-movement-for-national-reconstruction`, `ms-national-progressive-party`, `ms-people-s-liberation-movement`, `ms-people-s-progressive-alliance`, `mu-alliance-sociale`, `mv-pa`, `my-harakah-keadilan-rakyat`, `na-national-party-of-south-west-africa`, `nc-bdh`, `ne-alliance-of-movements-for-the-emergence`, `ne-andp`, `ne-cds`, `ne-mpn`, `ne-national-union-of-independents`, `ne-ppn-rda`, `ne-rsd`, `ne-udr`, `ne-union-for-democracy-and-social-progress`, `ne-union-of-democratic-and-progressive-patr`, `ng-all-nigeria-peoples-party`, `ng-npn`, `np-nepal-rashtrabadi-gorkha-parishad`, `np-samyukta-prajatantra-party`, `pg-mlp`, `pg-nup`, `pg-our`, `pg-ptp`, `ph-butil-farmers-party`, `ph-democratic-party`, `ph-navoteno`, `ph-progresista-party`, `ph-progressive-party`, `pk-pakistan-democratic-alliance`, `pk-pakistan-muslim-league-qayyum`, `py-liberal-party`, `rs-aleksandar-vucic-ujedinjena-srbija`, `rs-democratic-party`, `rs-jmo`, `rs-peasants-party-of-serbia`, `rs-social-liberal-party-of-sandzak`, `rs-ssdp`, `rs-uos`, `ru-emancipation-of-labour`, `ru-left-socialist-revolutionaries`, `ru-mezhraiontsy`, `ru-petrashevsky-circle`, `ru-progressive-party`, `ru-right-opposition`, `ru-trudoviks`, `ru-union-of-the-muslims-of-russia`, `sb-np`, `sb-silp`, `sb-solomon-islands-labour-party`, `sb-udp`, `sg-dp`, `sg-pp`, `sg-slp`, `sm-new-socialist-party`, `sm-popular-alliance`, `sm-sammarinese-independent-democratic-socialist`, `sm-union-for-the-republic`, `sr-v7`, `sv-uno`, `sx-now`, `sx-smcp`, `sy-national-party`, `sy-ngf`, `sy-people-s-party`, `sz-inm`, `td-national-union-for-independence`, `tg-mpt`, `tg-rally-of-the-togolese-people`, `th-khana-ratsadon`, `tn-neo-destour`, `tn-socialist-destourian-party`, `to-pdp`, `uy-cofa`, `uy-pcom`, `uz-islamic-movement-of-uzbekistan`, `uz-vtp`, `vc-movement-for-national-unity`, `vc-ppp`, `vc-saint-vincent-labour-party`, `vc-upm`, `vg-bvi`, `vg-dp`, `ws-samoan-national-development-party`, `ws-sdup`, `za-labour-party`, `za-south-african-party-1911`, `za-unionist-party`, `zm-lm`, `zm-united-democratic-alliance`, `zw-movement-for-democratic-change-ncube`, `zw-ufp`.

## Parties from Wikipedia's country lists, 24 December 2026

`data/listed-parties.json` holds 8,309 parties. 5,717 have a Wikipedia article in some language. 2,592 are only named in a country list, so little is known about them. These fields are still empty after reading Wikidata and the articles in other languages:

| Field | Entries without it |
|---|---|
| Leader | 4,634 |
| Founders | 6,786 |
| Founded | 2,312 |
| Headquarters | 6,014 |
| Position | 5,345 |
| Ideologies | 3,617 |
| Abbreviation | 4,617 |
| Election results | 7,224 |
| End date, of the 6,369 that have ended | 2,345 |

Logos: 2,089 parties have one from Wikipedia or Wikimedia Commons. Each image was looked at before it was added. 6,220 parties have none on Wikipedia, or only a national flag, photo, poster, ballot icon or another party's logo, so they show their initials. About 310 of the logos are small copies, 120 pixels wide or less, because Wikipedia only has a small original or its server for originals was too slow.

Not added from the lists:

- Bare abbreviations, table headings, people, governments and electoral pacts written as "A–B".
- Strictly local parties, regional branches, youth and women's wings, and earlier versions of current parties.
- Names that match a party already in the catalog.
- Nine Egyptian names given only in Arabic or with spelling errors, because their party could not be identified, and transliterated names that could not be matched.

## Parties in national parliaments, 24 December 2026

1,660 parties, alliances and caucuses have seats in one of the 305 national chambers with a seat chart. These fields are still empty, because the election articles, Wikipedia in 19 languages, Wikidata and the news pages checked do not give them:

| Field | Entries without it |
|---|---|
| Leader | 126 |
| Founded | 90 |
| Position | 138 |
| Ideologies | 67 |
| Website | 393 |
| Headquarters | 405 |
| Founders | 788 |

- **No leader**: `am-araj`, `ar-justicia-social-federal`, `ar-la-neuquinidad`, `au-ca`, `au-community-strong`, `ba-crvene-linije`, `bo-bia-yuqui`, `cd-aac`, `cd-aac-alt`, `cf-bekou`, `cf-emergence`, `cf-kelemba-kps`, `cf-mouni`, `ci-unpr`, `cl-cambio`, `et-cud`, `et-gnm`, `et-udj`, `et-wpdm`, `gn-adcboc`, `gn-agn`, `gn-arp`, `gn-nouveau-depart`, `gn-osons`, `iq-nineveh-union`, `iq-saladin-partnership`, `iq-saladin-unified`, `iq-sumeriyoon`, `jo-blp`, `jo-youth`, `ke-kup`, `ke-movement-for-democracy-and-growth`, `ke-napk`, `ke-udp`, `ke-united-progressive-alliance-kenya`, `ke-upia`, `km-pri`, `lb-forces-of-change`, `lb-independent-consultative-gathering`, `lb-independent-national-bloc`, `lb-khatt-ahmar`, `lb-national-moderation`, `lb-relebanon`, `lb-renewal-bloc`, `lr-cpp`, `lr-ndc`, `ls-lpc`, `ma-fdt`, `ma-pud`, `ma-untm`, `mg-fivoi`, `mg-gjmp`, `mg-kol`, `mm-dndp`, `mm-inlp`, `mm-karen-ndp`, `mm-kayin-spp`, `mm-kspp`, `mm-nidp`, `mm-nnp`, `mm-pnup`, `mm-rnp`, `mm-ssp`, `mm-wnp`, `mm-znp`, `mo-agmm`, `mo-umg`, `mr-hiwar`, `mu-al`, `mu-mmm`, `mw-fp`, `na-swanu`, `ncl-loyalistes`, `ni-yatama`, `ph-list-1tahanan`, `ph-list-4k`, `ph-list-abamin`, `ph-list-abang-lingkod`, `ph-list-abono`, `ph-list-agap`, `ph-list-agimat`, `ph-list-ako-bisaya`, `ph-list-ako-ilocano-ako`, `ph-list-alona`, `ph-list-ang-probinsyano`, `ph-list-apec`, `ph-list-asenso-pinoy`, `ph-list-bicol-saro`, `ph-list-dumper-ptda`, `ph-list-fpj-panday-bayanihan`, `ph-list-gp`, `ph-list-kamalayan`, `ph-list-kapuso-pm`, `ph-list-km-ngayon-na`, `ph-list-kusug-tausug`, `ph-list-magbubukid`, `ph-list-manila-teachers`, `ph-list-murang-kuryente`, `ph-list-nanay`, `ph-list-one-coop`, `ph-list-philreca`, `ph-list-pinoy-workers`, `ph-list-pusong-pinoy`, `ph-list-senior-citizens`, `ph-list-solid-north`, `ph-list-sss-gsis-pensyonado`, `ph-list-swerte`, `ph-list-tgp`, `ph-list-tucp`, `ph-list-united-senior-citizens`, `ph-list-uswag-ilonggo`, `rs-sdp`, `sb-kadere`, `sb-u4c`, `ss-splm-fd`, `td-national-democratic-and-social-conventio`, `td-udt`, `td-viva-rndp`, `tn-al-ahrar`, `tn-national-independent-bloc`, `vg-pu`, `wf-ps`, `ye-asbp`, `yt-mdm`, `yt-nema`, `yt-re`.
- **No founding date**: `am-araj`, `am-new-era`, `ar-cambia-tucuman`, `ar-encuentro-federal`, `bo-bia-yuqui`, `cf-bekou`, `cf-emergence`, `cf-kelemba-kps`, `cf-mouni`, `cg-cpr`, `do-first-the-people-party-dominican-republic`, `et-pec`, `et-sfp`, `et-wpdm`, `gb-crossbenchers`, `gn-adcboc`, `gn-agn`, `gn-arp`, `gn-fan`, `gn-fidel`, `gn-ngr`, `gn-nouveau-depart`, `gn-osons`, `gn-pact`, `gn-rga`, `gn-rgp`, `gn-rgt`, `gn-rrd`, `gn-udd`, `gn-ufc`, `gn-ump`, `iq-uitf`, `ir-iranian-principlists`, `ir-iranian-reformists`, `lr-ltp`, `lr-mpc`, `mk-for-a-european-future`, `mm-dndp`, `mm-inlp`, `mm-karen-ndp`, `mm-kayin-spp`, `mm-nidp`, `mm-nnp`, `mm-pnup`, `mm-rnp`, `mm-ssp`, `mm-znp`, `ph-list-1-rider`, `ph-list-4k`, `ph-list-abamin`, `ph-list-abang-lingkod`, `ph-list-abono`, `ph-list-ako-ilocano-ako`, `ph-list-alona`, `ph-list-ang-probinsyano`, `ph-list-apec`, `ph-list-bicol-saro`, `ph-list-cws`, `ph-list-dumper-ptda`, `ph-list-gp`, `ph-list-kamalayan`, `ph-list-kapuso-pm`, `ph-list-km-ngayon-na`, `ph-list-kusug-tausug`, `ph-list-magbubukid`, `ph-list-malasakit-bayanihan`, `ph-list-manila-teachers`, `ph-list-murang-kuryente`, `ph-list-one-coop`, `ph-list-philreca`, `ph-list-pinoy-workers`, `ph-list-pusong-pinoy`, `ph-list-sagip`, `ph-list-solid-north`, `ph-list-sss-gsis-pensyonado`, `ph-list-swerte`, `ph-list-tgp`, `ph-list-trabaho`, `ph-list-tucp`, `ph-list-united-senior-citizens`, `sn-and-beesal`, `sn-and-ci-koolute`, `sn-farlu`, `sn-jel-linu-moom`, `sn-kiraay`, `sn-senegaal-kese`, `sn-sopi`, `sn-the-march-of-the-territories-andu-nawle`, `td-national-democratic-and-social-conventio`, `td-udt`.
- **No position**: `am-araj`, `am-new-era`, `ar-adelante-buenos-aires`, `ar-argentina-federal`, `ar-cambia-tucuman`, `ar-conviccion-federal`, `ar-despierta-chubut`, `ar-elijo-catamarca`, `ar-encuentro-federal`, `ar-justicia-social-federal`, `ar-la-neuquinidad`, `ar-primero-los-saltenos`, `ba-crvene-linije`, `bo-bia-yuqui`, `br-up-federation`, `cf-bekou`, `cf-emergence`, `cf-kelemba-kps`, `cg-udlc`, `do-first-the-people-party-dominican-republic`, `et-pec`, `et-sfp`, `et-udj`, `et-wpdm`, `gb-crossbenchers`, `gn-agn`, `gn-arp`, `gn-fan`, `gn-fidel`, `gn-nouveau-depart`, `gn-osons`, `gn-rdn`, `gn-rga`, `gn-rgt`, `gn-udd`, `gn-ump`, `hk-positive-synergy`, `iq-uitf`, `jp-okinawa-no-kaze`, `ke-chama-cha-kazi`, `ke-grand-dream-development-party`, `ke-movement-for-democracy-and-growth`, `ke-national-ordinary-people-empowerment-union`, `ke-tua`, `ke-udp`, `ke-united-progressive-alliance-kenya`, `lb-independent-consultative-gathering`, `lb-independent-national-bloc`, `lb-national-moderation`, `lb-project-watan`, `lb-renewal-bloc`, `ls-basotho-patriotic-party`, `ma-cdt`, `ma-cgem`, `ma-fdt`, `ma-umt`, `ma-untm`, `mg-kol`, `mk-lsh`, `mm-dndp`, `mm-inlp`, `mm-karen-ndp`, `mm-kayin-spp`, `mm-nidp`, `mm-nnp`, `mm-pnup`, `mm-rnp`, `mm-ssp`, `mm-znp`, `mr-democratic-alternation-pole`, `mu-fmp`, `pg-nup`, `pg-our`, `pg-ptp`, `ph-list-1-rider`, `ph-list-1tahanan`, `ph-list-4k`, `ph-list-abamin`, `ph-list-abang-lingkod`, `ph-list-abono`, `ph-list-agap`, `ph-list-agimat`, `ph-list-ako-bisaya`, `ph-list-ako-ilocano-ako`, `ph-list-alona`, `ph-list-ang-probinsyano`, `ph-list-apec`, `ph-list-asenso-pinoy`, `ph-list-bh`, `ph-list-bicol-saro`, `ph-list-coop-natcco`, `ph-list-cws`, `ph-list-dumper-ptda`, `ph-list-fpj-panday-bayanihan`, `ph-list-gp`, `ph-list-kamalayan`, `ph-list-kapuso-pm`, `ph-list-km-ngayon-na`, `ph-list-kusug-tausug`, `ph-list-lpgma`, `ph-list-magbubukid`, `ph-list-malasakit-bayanihan`, `ph-list-manila-teachers`, `ph-list-ml`, `ph-list-murang-kuryente`, `ph-list-nanay`, `ph-list-one-coop`, `ph-list-philreca`, `ph-list-pinoy-workers`, `ph-list-ppp`, `ph-list-pusong-pinoy`, `ph-list-sagip`, `ph-list-senior-citizens`, `ph-list-solid-north`, `ph-list-sss-gsis-pensyonado`, `ph-list-swerte`, `ph-list-tgp`, `ph-list-trabaho`, `ph-list-tucp`, `ph-list-united-senior-citizens`, `ph-list-uswag-ilonggo`, `ro-upr`, `rs-alternative-for-changes`, `rs-sdp`, `sn-and-beesal`, `sn-and-ci-koolute`, `sn-farlu`, `sn-jel-linu-moom`, `sn-kiraay`, `sn-senegaal-kese`, `sn-sopi`, `sn-the-march-of-the-territories-andu-nawle`, `td-udt`, `tn-al-ahrar`, `tn-for-the-people-to-triumph`, `tn-honesty-and-work`, `tn-national-independent-bloc`, `tn-voice-of-the-republic-bloc`.
- **No ideology**: `am-araj`, `am-new-era`, `ar-adelante-buenos-aires`, `ar-cambia-tucuman`, `ar-justicia-social-federal`, `ba-crvene-linije`, `br-up-federation`, `cf-bekou`, `cf-emergence`, `cf-kelemba-kps`, `do-first-the-people-party-dominican-republic`, `et-pec`, `gb-crossbenchers`, `gn-agn`, `gn-arp`, `gn-fidel`, `gn-nouveau-depart`, `gn-osons`, `gn-rdn`, `gn-rga`, `gn-rgt`, `gn-udd`, `gn-ump`, `il-together`, `jp-okinawa-no-kaze`, `ke-chama-cha-kazi`, `ke-grand-dream-development-party`, `ke-kenya-kwanza`, `ke-movement-for-democracy-and-growth`, `ke-national-ordinary-people-empowerment-union`, `ke-tua`, `ke-udp`, `ke-united-progressive-alliance-kenya`, `lb-independent-consultative-gathering`, `lb-independent-national-bloc`, `lb-national-moderation`, `lb-project-watan`, `ls-basotho-patriotic-party`, `mm-nidp`, `ph-list-ako-ilocano-ako`, `ph-list-alona`, `ph-list-asenso-pinoy`, `ph-list-bh`, `ph-list-fpj-panday-bayanihan`, `ph-list-gp`, `ph-list-kamalayan`, `ph-list-kamanggagawa`, `ph-list-kapuso-pm`, `ph-list-km-ngayon-na`, `ph-list-magbubukid`, `ph-list-malasakit-bayanihan`, `ph-list-one-coop`, `ph-list-pusong-pinoy`, `ph-list-swerte`, `ro-upr`, `sn-and-beesal`, `sn-and-ci-koolute`, `sn-farlu`, `sn-kiraay`, `sn-senegaal-kese`, `sn-sopi`, `sn-the-march-of-the-territories-andu-nawle`, `tn-al-ahrar`, `tn-for-the-people-to-triumph`, `tn-honesty-and-work`, `tn-national-independent-bloc`, `tn-voice-of-the-republic-bloc`.
- **Philippine party-lists**: sources name the sitting representative but not the party's president, so the leader stays empty unless a source names the president or chairperson.
- **Vacant leaders**: `sb-u4c` (Daniel Suidani died in October 2025 and no successor was found), `mu-mmm` (vacant since April 2026) and `na-swanu`.
- **Myanmar**: the election reports and party lists checked in English and Burmese name no chairperson for the smaller ethnic parties.
- **Websites**: 25 of about 45 addresses found on Wikipedia and Wikidata were opened, and the three that showed the party were added. Four now lead to gambling sites (`gt-urng`, `me-zbcg`, `ph-list-tgp`, `iq-kjg`), and most of the rest did not answer.
- **Charts that keep an ended list's name**: `cl-grande`, `cl-cambio`, `cl-unidad`, `jo-blp`, `jo-youth`, `ni-yatama`, `gt-semilla`, `lr-cpp` and `vg-pvim` elected the sitting members but have since dissolved, merged or lost registration.
- **Not checked further**: `fj-pfp`, the Georgian coalitions whose seats the chart shows as vacant, and Central African parties whose seats date from 2021. The British caucuses `gb-one-nation` and `gb-common-sense` have member counts from 2020.
- **Seat counts left as they are**: a few records cover more than the chart's group, such as `fr-epr`, `fr-pcf`, `it-pd` in the Senate and Croatian parties counted with independents.
- **Groups without a record**: Japan's Association of Patriots and Kosovo's Multiethnic group, because no reliable native name or membership was found.
- **Groups in government, support or opposition**: of the parties and administrations recorded as governing or supporting a government, 87 of 860 have no leader, 36 no founding date, 73 no position, 215 no website and 241 no headquarters.
- **Guinea's new Senate**: the published results give only the initials of 12 of the parties that won a seat, so these have no record: RDK, GE, UMPG, DMM, SAD, AGIR, UMSD, MKA, RK, M5, MCPS/PMD and Mid Guinée. The president has not yet appointed the other 27 members.
- **Governments still being formed**: a new government is shown once it is confirmed or extremely likely. Serbia's Student List (140 of 250 seats, prime minister named), Spain's PP (Vox has committed its votes) and Northern Cyprus's CTP (25 of 50 seats, asked to form the government, and no majority is possible without it) are therefore shown as governing, although none is confirmed yet. Vox is shown as supporting, because it decides in January whether to join. CTP's partners are not known. New Zealand's coalition talks are open, so the current government stays.

## Parties that ended since 1990, 24 December 2026

The catalog has 912 more parties that merged or dissolved since 1990, in 136 countries and territories. 849 of them have national or autonomous-territory election results. The rest were added because their Wikipedia article reports seats or government office. 463 ended parties already in the catalog gained results, leaders, headquarters, predecessors or successors.

- **Source**: each record cites a fixed revision of its English Wikipedia article, its Wikidata item where there is one, and the revision of the article each result comes from. Results come from the national election tables. A table was used only when its seats fit the chamber.
- **Empty fields among the 912**: leader 278, founders 651, headquarters 440, position 262, ideologies 89, results 57, abbreviation 563, color 66, founding date 29, end date 1. The article states none, or states it in a form that could not be read safely.
- **Logos**: 665 of the 912 show a logo. 34 more have a file that Wikimedia's server for small originals did not deliver in time: `al-new-democratic-party`, `ax-aland-progress-group`, `be-sociaal-liberale-partij`, `bo-plan-progress-for-bolivia-national`, `cy-neo`, `ee-res-publica-party`, `fi-young-finns`, `gb-uk-unionist-party`, `gt-solidarity-action-movement`, `hr-social-democratic-action-of-croatia`, `in-rlsp`, `it-eviva`, `it-sdi`, `lk-national-unity-alliance`, `lv-jc`, `lv-popular-front-of-latvia`, `lv-tsp`, `me-serb-people-s-party`, `nc-freedom-and-reform-party`, `nz-newlabour-party`, `pk-tehreek-e-tahaffuz-e-pakistan`, `pl-polish-union`, `ro-psm`, `ro-right-romania-alliance`, `ru-pef`, `ru-spiritual-heritage`, `sk-party-of-civic-understanding`, `sk-sdk`, `sm-new-socialist-party`, `sm-popular-alliance`, `sm-sammarinese-national-alliance`, `sm-sammarineses-for-freedom`, `tr-ntp`, `zw-movement-for-democratic-change-ncube`.
- **Files left out**: plain flags, state emblems, a photo, an unreadable file and marks of another party for `ax-freeminded-co-operation`, `bo-condepa`, `cl-chilean-social-democracy-party`, `es-agreement-of-nationalist-unity`, `es-galician-coalition`, `ge-communist-party-of-georgia`, `iq-national-progressive-front`, `kg-communist-party-of-kirghizia`, `kz-qkp`, `lt-jewish-labour-bund`, `lv-dpp`, `md-communist-party-of-moldavia`, `md-fpm`, `mn-mdc`, `mn-mndp`, `np-ncd`, `np-org-2969`, `np-spn`, `pa-national-liberal-party`, `pk-pakistan-muslim-league-qayyum`, `pl-jewish-labour-bund`, `py-liberal-party`, `ru-jewish-labour-bund`, `rw-national-revolutionary-movement`, `uz-communist-party-of-uzbekistan`. The other new parties without a logo have no logo file in their English Wikipedia article or on Wikidata.
- **Second search, 24 December**: Wikipedia in 24 other languages and Wikidata were read for the ended parties outside NATO, OECD and EU countries that no other review covers (347 records). 148 of them gained leaders, founders, headquarters, positions or results. News sites and archives then gave leaders or founders for 20. A third search on 25 December read 2,113 other Wikipedia articles that mention these parties, and more newspapers. It gave leaders or founders for 55. Still empty among the 346: leader 54, founders 195, headquarters 187, position 117, results 65, logo 171. Values on which the languages disagree were left out, such as the leaders of `br-ptr` and `ma-environment-and-development-party`.
- **Seat conflicts**: where the election table and the party's own table differed, the larger figure was kept, because the smaller one usually left out constituency seats. Results before a party's founding year were left out.
- **Not added, still existing or unclear end**: Communist Party of Nepal (United), Democratic Alliance (Venezuela), Democratic Party of Russia, Democratic Unity Roundtable, Janata Party, Party for Democratic Prosperity, Self-Defence of the Republic of Poland, Ukrainian People's Party, We Sammarineses, Sąjūdis and National Unification Party (Costa Rica).
- **To review**: Wikipedia says `bj-prd` merged on 22 August 2022, but the catalog lists it as active. `gt-pc` and `gt-fg` are on Guatemala's register of 14 December 2026 while Wikipedia describes earlier parties of the same names as ended.
- **Not covered**: parties that ended before 1990.

## Historical left-wing organizations, 24 December 2026

The owner listed 114 organizations, most of them defunct. 75 were added, and the others were already in the catalog. The new ones are in `data/world-parties.json`. Many ended before 1990, which the section above does not cover.

- **Sources**: 48 of the 75 have a Wikipedia article, cited by revision. The rest rest on academic papers, press archives, court records and local history sites, named on each record.
- **Empty fields among the 75**: leader 22, founders 44, headquarters 58, results 66, abbreviation 7, founding date 7, end date 21, position 5, ideologies 3.
- **No independent source**: `km-cnpac` is marked unverified. **One short mention only**: `mc-pcm`, `gm-sp`, `fj-cpf`, `om-prm`, `my-mnll`.
- **Ideologies that differ from the owner's list**, because the sources read say otherwise: `om-ndfloag` (Ba'athist, not Marxist–Leninist), `kh-cnup` (professed liberal democracy, its Khmer Rouge lineage is recorded as former), `lr-moja` (social democratic), `er-elm` (Eritrean nationalism), `sr-vp` (communist, Maoism not found), `ye-pvp` (Neo-Ba'athist). `lr-ppp` and `fj-btcp` have none stated.
- **Same organization**: the Gambia Underground Socialist Revolutionary Workers Party is the later name of `gm-gsp`. The Revolutionary Action Movement of Belize is `bz-ram`, whose own name was Revolitical Action Movement.
- **Logos**: 14 have a logo or their own flag. `km-pasoco` shows the flag on Flags of the World. White paper was removed around those of `gt-egp`, `om-pflo` and `gt-orpa`. The file on the French article about `sa-cpsa` shows the emblem of its youth union and was left out, as was the flag of an army on the Chinese article about `my-mnlf`.
- **Corrected**: `gd-mbpm` merged in 2002, and `tt-cptt` and `bb-wpb` are inactive. All three were shown as active. `ye-ndfp` no longer carries the ideologies of the front of 1976 to 1982, which is now `ye-ndf`.
- **Approximate dates** are explained in the notes of each record.
- **Second search**: archives, theses, newspapers, Flags of the World and digitized periodicals filled 18 records and gave two logos. No usable logo was found for the other groups. A photo of the 1981 congress of `jm-wpj` shows its emblem, a cogwheel, too small and at an angle. The text search of Wikimedia Commons was overloaded and is not finished.

## Logos on 24 December 2026

The index holds 13,482 records. 2,155 have only a drawn stand-in and 17 have no artwork, and all of these show initials unless PPDB supplies published artwork. Sections below that say a party "uses an unofficial wordmark" describe the stand-in in the index; the editor shows initials for it.

- **Searched**: the Wikipedia articles of parties without a logo in every language the record links, their Wikidata items, and Commons categories. The Commons text search was often unavailable and is incomplete.
- **Found but not added**: six tiny Wikimedia files (`Partido Patria Libre.png` and five others under 150 pixels), which only its slow server offers. Eight downloads were rejected on sight: photos, or logos of another party with a similar name (`bg-bulgarian-communist-party-marxists`, `eg-dfp`, `hn-vamos`, `hr-stranka-nezavisni`, `id-rakyat`, `it-radicals`, `ly-nda`, `pl-workers-democracy`).
- **Wrong image removed, no replacement yet**: `au-cl`, `bw-rap`, `co-uoc`, `cw-pin`, `in-aihcp`, `iq-idu`, `ir-cpi-mlm`, `lk-mawbima-janatha-pakshaya`, `mw-uip`, `mx-hagamos`, `mx-pos`, `my-phm`, `us-md-bcp`, `vc-gp`, `ve-pcmlv`.
- **In parliament without a logo on 24 December 2026**: 84 parties and groups with national seats, or in an alliance that holds them. Many are alliances, caucuses and one-seat parties for which searches of the web, Wikipedia and party websites showed no logo. The Gambian register has only a placeholder for `gm-nrp`. The site of `td-party-for-integral-democracy-and-indepen` did not answer. A third search on 24 December covered news sites, election commissions and the Flags of the World archive. A fourth search the same day covered election guides, national encyclopedias and party websites again. `sx-now` and `td-udt` have a logo that was only seen in photographs. For the other alliances in DR Congo no page shows a logo or a party to borrow from. By country: AM: `am-araj`, `am-new-era`; AR: `ar-adelante-buenos-aires`, `ar-argentina-federal`, `ar-cambia-tucuman`, `ar-coherencia`, `ar-conviccion-federal`, `ar-elijo-catamarca`, `ar-encuentro-federal`, `ar-independence`, `ar-justicia-social-federal`; CA: `ca-senate-centrist-coalition`; CD: `cd-a24`, `cd-a25`, `cd-aacrd`, `cd-aada`, `cd-ab`, `cd-allied-actions`, `cd-amsc`, `cd-an`, `cd-anb`, `cd-av`; CF: `cf-bekou`, `cf-emergence`, `cf-kelemba-kps`; CG: `cg-cpr`, `cg-mdp`, `cg-rc`, `cg-udlc`, `cg-urdc`; CI: `ci-buffle`, `ci-unpr`; CM: `cm-add`; DJ: `dj-pnd`; EG: `eg-sadat`; GB: `gb-crossbenchers`; GM: `gm-nrp`; GN: `gn-adcboc`, `gn-nouveau-depart`, `gn-osons`; IQ: `iq-diyala-first`; KG: `kg-alatoo`; KM: `km-pri`; LB: `lb-independent-consultative-gathering`, `lb-national-moderation`; MF: `mf-ud`; MG: `mg-gjmp`, `mg-kol`; MM: `mm-dndp`, `mm-kayin-spp`, `mm-nnp`; MR: `mr-pmm`; MU: `mu-fmp`; MW: `mw-fp`; NCL: `ncl-kanak-socialist-liberation`; PG: `pg-mlp`, `pg-nup`, `pg-odp`, `pg-our`, `pg-ptp`; PH: `ph-navoteno`; RO: `ro-upr`; SS: `ss-splm-fd`; SX: `sx-now`; TD: `td-and`, `td-ard`, `td-fpl`, `td-mdst`, `td-merci`, `td-mptr`, `td-national-democratic-and-social-conventio`, `td-party-for-integral-democracy-and-indepen`, `td-pds`, `td-udt`, `td-ufd`, `td-ufdr`; TN: `tn-al-ahrar`, `tn-for-the-people-to-triumph`, `tn-honesty-and-work`, `tn-national-independent-bloc`, `tn-voice-of-the-republic-bloc`; VU: `vu-laverwo`, `vu-ncm`; YT: `yt-nema`.
- **Governing groups without a logo**: `kp-chongryon`, `kw-taalof`, `uy-cofa` and `uy-pcom`. Web searches found none, and the site of `kp-chongryon` did not answer. Wikimedia had none when the catalog was built; it refused a new check on 24 December for all but `kp-chongryon`.
- **Borrowed logos**: 38 caucuses and coalitions in parliament have no logo of their own and show the logos of their parties: `au-labor-left`, `au-labor-right`, `au-lib-centre-right`, `au-lib-moderates`, `au-lib-national-right`, `br-psdb-cid`, `br-psol-mrb`, `br-psol-rede`, `br-renovacao`, `gb-common-sense`, `gb-lrc`, `gb-nrg`, `gb-one-nation`, `il-homat-torat-yisrael`, `iq-uitf`, `ir-iranian-principlists`, `ir-iranian-reformists`, `it-autonomies-group`, `jp-okinawa-no-kaze`, `jp-shikokai`, `lb-forces-of-change`, `lb-independent-national-bloc`, `me-snp-demos`, `mr-apf`, `mr-democratic-alternation-pole`, `rs-albanian-coalition-of-presevo-valley`, `tn-national-sovereign-line`, `ve-gpp`, `iq-saladin-unified` and nine alliances in DR Congo. Each record names the lenders in `borrowedFrom`. The two Iranian camps and `ve-gpp` show six members each, and `me-snp-demos` and `lb-forces-of-change` only the members whose logo is on file.
- **Alliances in DR Congo**: `cd-a3a`, `cd-aac`, `cd-aac-alt`, `cd-2atdc`, `cd-afcf`, `cd-atdc` and `cd-atua` show the logo of `cd-udps`, and `cd-apamlc` that of `cd-mlc`, because talatala.cd lists them in the parliamentary group those parties lead. `cd-avk` shows the logo of `cd-unc`, as mediacongo.net does.
- **Rights**: many files are fair use on Wikipedia, which is not a general license. Each record states what its file page says.

## Regional legislatures and leaders, 23 December 2026

- **Leaders**: about 3,300 active profiles still have no leader, including roughly 330 of the 1,700 parties with seats. Most have no article, share one, or are led collectively. Leaders come from Wikipedia and can be out of date: for seven parties in Papua New Guinea they disagreed with the electoral commission, whose names were kept.
- **Headquarters and founders** are empty for about 4,050 and 5,500 active profiles.
- **Regional charts left out**: Hauts-de-France, Sindh and Punjab (India), because the article's groups do not add up to the chamber. Trento, Friesland, Zug, Rodrigues, Príncipe, Brčko, Aichi and Bougainville have no readable breakdown. Subdivisions of most other countries were not looked for.
- **Groups without a record**: about 145 groups in seat charts are shown by name only. Most are personal lists in Italian regions and small state parties.
- **European Parliament**: the chart shows political groups. It does not link them to national parties.
- **Uncertain**: ten parties whose article gives an end date without describing or citing it, among them the Union of Centrists (GR) and Independents 4 Change (IE). Harmony (LV) voted in November 2026 to begin dissolving and stays active until that is finished.
- **Government formation**: Spain, Serbia and Northern Cyprus had no new government on this date, so their roles follow the latest election.

## Ideology gaps, 24 December 2026

- 1,293 of 10,113 organizations have no current ideology. For 198 the linked pages were read and state none, 885 lost their only labels because no source names them, 208 have no linked page with an ideology, and 2 have only former ones. `docs/ideology-review.md` lists them by country.
- 414 organizations still have at least one more specific label, such as Social democracy or Regionalism, that no source found so far names. They are listed under `unconfirmed` in `data/ideology-review.json`. Many are plausible, but they need a source or removal.
- Most of the labels added on 24 December rest on Wikipedia articles that cite them, so they carry medium confidence. 1,597 organizations have labels that were left out as uncertain, listed in `data/ideology-review.json`.
- Anarkismo and ICOA members other than `fr-ucl`, `de-dieplattform` and `uy-fau` carry both Platformism and Especifismo without a source that separates them.
- 42 roster-only groups lost the label of a forum, meeting or uncertain connection, and no other source was found, among them `fr-org-1021` (Groupe bolchevik), whose website could not be reached.
- `cw-pin` and `mw-uip` lost labels that no linked source supported. `bw-rap` lost them too and now shows only its PPDB labels.
- `gr-eko` keeps both Trotskyism and Marxism–Leninism, as does `co-org-1570`, because no source checked settles it.
- `me-snp` is recorded as centre-left. Its Wikipedia infobox says centre-left on economic and centre-right on social questions, and a record holds only one position.

## Profile and separate-ballot gaps, 23 December 2026

Empty fields among the 7,665 active profiles: results 4,624, website 2,986, Wikidata ID 1,656, Wikipedia article 1,095, founding date 1,019, position 706, abbreviation 634, ideology 326. Where a linked article has the information in a readable form it has now been used; most of the rest have no article of their own.

- **Sámi parties**: no source used here gives a left–right position for the Swedish and Norwegian Sámi parties, so `position` stays empty where it was not already sourced. The Swedish 2009, 2013 and 2017 results add up to 30, 30 and 29 of 31 seats, and 1993–2001 to fewer, because parties that no longer exist are not in the catalog. nsr.no and guovssonasti.se refuse automated requests and were not read. The Sameland List (52 votes in 2025) has no record.
- **Northern Cyprus**: seats and shares follow the 6 December 2026 election. The article names the CTP leader as prime minister, but the coalition partners were not confirmed, so only the CTP has a governing role.
- **Not yet seated**: Guam's November 2026 result is recorded, while current seats stay as they were until the new legislature convenes in January 2027. The 2026 elections in the US Virgin Islands, the Northern Mariana Islands and American Samoa have not been entered.
- **No party-level result found** for several parties in Abkhazia, South Ossetia, Transnistria, Bougainville and the Caribbean Netherlands that did not stand or were not listed separately.
- **Possibly dissolved**: all 132 records flagged by their linked article were reviewed on 23 December 2026. 98 had ended, 8 are inactive, 1 is banned and 25 stay active. `data/article-dissolution-review.json` has the decision and reason for each. Most decisions rest on Wikipedia, not on an official register.
- **Inactive without a recorded end**: `epm-az-cpa`, `epm-az-uap`, `ht-verite`, `sb-udp`, `km-udzima` and `kh-upc` stopped appearing in elections or on registers, but no source records a dissolution. The names of the 22 parties Cambodia removed in October 2017 and of those the Solomon Islands deregistered in 2023 were not found. The six older Solomon Islands and Bougainville parties are marked defunct because they are missing from every later election, not because of a formal notice.
- **No profile yet**: the Liga de Trabajadores hacia el Socialismo, current Panamanian section of the IWL-FI.
- **Ethiopian seats**: `et-ando`, `et-gpdp` and `et-udj` are reported as former or banned but credited with a seat each in the 2026 election article. They stay active until an official result settles it.
- **No profile yet**: the Front for the Refoundation of the Nation (DR Congo), which absorbed the Congo River Alliance in October 2026. The March 23 Movement also joined it and is still listed separately.
- **Websites**: 143 addresses found in infoboxes were left out because the page did not load or did not name the party.

## Seat charts, organizations and missing roles

Party profiles carry overlapping seat counts where a party and its alliance are both listed, so they are never summed. Seat charts use `data/parliaments.json` instead, checked on 23 December 2026.

- **French Assembly**: party seats are parliamentary group sizes, including associated members, so they differ slightly from party membership. Ensemble’s 159 seats in 2024 use the Interior Ministry’s labels; Le Monde counts 168. Renaissance’s 98 seats that year rest on party counts, because the Ministry published none. The 13 seats and 14.6% shown for its 2024 European result belong to the joint list.
- **Chambers without a chart**: about 35, mostly appointed, dissolved or non-partisan. `node scripts/build-parliaments.mjs --report` prints each with its reason, along with groups that have no party record.
- **Alliances**: some sources give only alliance totals, for example in the Chilean Senate.
- **American state legislatures**: most new terms begin in January 2027, so most charts show the outgoing members. Refresh them then. The check of 23 December 2026 used Wikipedia, not each legislature's own site.
- **American caucuses**: seats count named members only. The Republican Study Committee has 147, from a list of May 2025, while Wikipedia's tally says 188. The tally also differs by one or two for the Progressive, Hispanic, New Democrat, Blue Dog and Freedom caucuses. The Main Street Partnership's House members are not listed.
- **Member lists**: 163 of 338 chambers in 117 countries and territories have one. Each list was accepted only after its party counts, or for a Wikidata term its number of holders, were compared with the seats in the chart. `data/member-sources.json` names the page for each. The other chambers have no current list that could be read; old terms were rejected.
- **Partial or loose lists**: the Members tab says when a list names more or fewer people than there are seats. Lists that keep members who left run over, for example in Poland, Austria, Kenya and South Korea. Mexico's deputies, Uganda and Pakistan are incomplete.
- **Parties missing in a list**: Peru's two chambers, Montenegro, Costa Rica and Angola come from Wikidata, which names every holder but records only some parties.
- **Organization membership** is recorded only where a published list or article names the member. No source names a member of Congress in a DSA caucus, so none is recorded; the caucuses show their seats on DSA's National Political Committee instead.
- **Dated lists**: One Nation Conservatives (2020), Common Sense Group (2020) and the Republican Study Committee (May 2025) are limited to people who still hold a seat.
- **Seats that rest on inference**: every chart now adds up. Montenegro’s 81st seat is shown as vacant because the parliament’s roster has 80 members and closed one term on 8 December 2026. Ethiopia’s 61 vacant seats are those without a declared winner in June 2026. IPU Parline has since counted 496 members, 10 more than the published results, without naming their parties.
- **Checked only against Wikipedia**: most day-to-day changes such as defections and vacancies, and these regional chambers, whose own sites were unreachable or give no counts: Catalonia, the Basque Country, Galicia, Navarre, Valencia, the Balearic Islands, Madrid, Asturias, Sardinia, South Tyrol (both only the list of groups matched), Aosta Valley, Madeira, Greenland, the Faroe Islands, Abkhazia (Russian Wikipedia counts one more independent and one fewer Amtsakhara member), South Ossetia, Transnistria, Wales, Ontario, British Columbia (its site still shows the house dissolved in September 2026) and Kurdistan. Most of the others show the same seats in a second language edition of Wikipedia. The French overseas councils follow French Wikipedia. Ukraine’s factions are as of 25 November 2026 and Nigeria’s smaller parties as of May 2026.
- **Papua New Guinea**: the registry still names three MPs as leaders of parties that the member database of 7 December 2026 lists elsewhere (Destiny, Liberal and People First), and one of the new Youth Empowerment Party. The seats follow the database.
- **No seat chart**: chambers that are dissolved, appointed or have no published party breakdown, such as those of Haiti, Mali, Burkina Faso, Niger, Kuwait and Afghanistan, and the senates of Rwanda, Gabon, Lesotho and Uzbekistan.
- **Labels without a party record** stay as text, including Agir, Archipel demain, PLR, PPDG, MDES, Tapura, Tavini and FLNKS in France, Más País in Spain, and small provincial lists in Argentina. In the seat charts, five Tunisian blocs, two Lebanese ones, two groups in the Central African Republic and four single-member Argentine blocs have no record either, because no source describes them beyond a name and a seat count. Appointed, ex officio and mixed groups are not parties and never get one.
- **Wikidata IDs and article links**: every ID and Wikipedia link in the catalog was checked on 23 December 2026. IDs that pointed to something else were corrected or removed. `data/link-corrections.json` lists 174 links that led to no page or to a disambiguation page, with the replacement where one exists. Profiles left without an article have none on record.

### Parties added from the seat charts

31 records were added on 23 December 2026. What could not be found:

- **Emblem** (unofficial wordmark instead): all of them except Vooruit CVN, the Albanian League, Partido Demócrata Colombiano and Bia-Yuqui.
- **Wikipedia article**: only Vooruit CVN, Partido Demócrata Colombiano, Bia-Yuqui, Eivissa i Formentera al Senat and Union pour la démocratie have one.
- **Website**: only Vooruit CVN, Partido Demócrata Colombiano and Union pour la démocratie have a known one, and the last did not respond.
- **International affiliation**: no source names one for any of them.
- **Position or ideology**: missing for the nine smaller parties of Papua New Guinea, New Era, Al-Islah and United for Romania. Position is also missing for most of the others.
- **Identity**: Al-Islah (Jordan) may or may not continue the Reform Party founded in 2012, so that article is not linked.
- **Saint Barthélemy**: the 13 seats of the joint list Union–Équilibre are linked to Unis pour Saint-Barthélemy, because no source splits them.

### Linked organizations

Every caucus, faction, wing and parliamentary group is a full party record, in the catalog or in `data/affiliate-parties.json`, and can be picked on the map. It never sorts above the party or list it works in, and is labelled with that party. A joint group of several parties can sort above each of them. Auto-fill ignores these records except in the affiliation and ideology rules, so a caucus never replaces its party.

- **Inherited values**: a color or position taken from the host party is named in the record's source notes.
- **Activity**: Momentum, Marx21, La Cámpora and Movimiento Evita have no list of members in parliament. They count as active on dated evidence from 2026, kept in `data/affiliate-sources.json`. The recorded site of Movimiento Evita no longer resolves.
- **Upper houses**: a party or group with seats only in a national upper house shows them, and sorts after those with a lower-house result and before those with neither.
- **Reviewed**: the figures below cover the 345 organizations recorded before the 18 small Bosnian Croat, Sudanese and Iraqi groups were added on 23 December 2026. Nearly all of those have no Wikipedia article and still lack a leader, website and logo.
- **Logos**: 32 of the 345 records use an unofficial wordmark because no logo was found. Logos taken from an organization's own site carry no stated reuse license, which `data/logo-index.json` records.
- **Leaders**: 63 have none. Most are informal currents, or run by a committee whose members no source names. Leaders are left out where the only source is old or contradictory: the FDT and UNTM (Morocco), the Kuwaiti Youth Association, the Liberal Democrats in Northern Ireland, Unitat Catalana and the Union of Poles of Romania.
- **Websites**: 53 have none. Labor Left has only branch sites, Herrerismo's page says it is under construction, and several recorded domains no longer resolve or now show unrelated content (Barrios de Pie, One Nation Conservatives, Sterk Lokaal Drenthe, the TNLA's old site).
- **Wikipedia**: 3 have no article (Tribune Group, Pakistan Mazdoor Mahaz, Rumâgna Unida). The caucuses of the DSA and the currents of PSOL and PT link to the article that lists them, so they have no Wikidata item; 22 records lack one.
- **Other fields**: 55 have no abbreviation in any source. The position is missing for 28, mostly Romania's minority organizations and Moroccan trade unions, which no source places on a left–right scale. The founding date is missing for 11.
- **Lucha de Clases** (Venezuela) links to the article on its international, whose leader, founding date and Wikidata item are not used for the party.

#### Hierarchies

Every alliance, member party and inner organization has one tree per country, starting at the topmost alliance. The members of an alliance are those its page lists as current, so a list is as complete as that page.

- **Left out, no longer operating as far as sources show**: Sudan's National Consensus Forces, Algeria's Forces of the Democratic Alternative (nothing after 2021), Paraguay's Concertación (its 2023 presidential list; the 2026 municipal alliances were local) and the Coalition for a Solidary Europe (lists for the 2019 and 2024 European elections).
- **Ended or succeeded**: Mauritius' Alliance Lepep ended when the PMSD left in [November 2024](https://www.lemauricien.com/actualites/politique/defaite-aux-elections-generales-le-pmsd-se-separe-de-lalliance-lepep/656870/). Albania's Together We Win became the Alliance for a Great Albania, which is recorded. Malaysia's Gerakan Tanah Air ended when its main party left; that party joined Perikatan Nasional in June 2026.
- **Not formed yet**: Puerto Rico has no alliance in force. Victoria Ciudadana [voted on 13 December 2026](https://www.metro.pr/noticias/2026/12/14/victoria-ciudadana-apuesta-por-la-alianza.md) to seek one with the PIP for 2028. Chile's opposition [had no coalition in December 2026](https://eldiariosantiago.cl/2026/12/12/oposicion-chilena-boric-bachelet-sin-coalicion/); the 2025 pacts are historical, so their members are not placed under them.
- **Partial**: Congo's Sacred Union names 43 of several hundred signatories. All groupings its article names are now matched, AAC/PALU through PALU. Iraq's Kata'ib Hezbollah and Kata'ib Sayyid al-Shuhada appear through their parliamentary wings, Huqooq and the Muntasirun Bloc, and Asa'ib Ahl al-Haq through Al-Sadiqoun.
- **Sudan**: the members of the Revolutionary Front are those listed in January 2025, and the front's current activity is unconfirmed. The Sudan Founding Alliance also claims breakaway factions of the National Umma Party and the Democratic Unionist Party; the parties themselves deny it, so they are not placed under it.
- **Not in the catalog**: small member parties without an article or record of their own are still missing from their alliance.
- **Unconfirmed activity**: these can be picked by hand but not by auto-fill, because no dated evidence shows that they are active: Pirate Party Australia (now a branch of Fusion), the Philippines' Suara Bangsamoro and the records marked `uncertain` in `data/affiliate-sources.json`.
- **Weak evidence**: Russia's National Liberation Movement is active on the strength of one regional article of March 2026.
- **Approximate area**: Izaugsme is active around Cēsis and is offered in all of Latvia outside Courland. Emprende Mendoza is offered in the rest of Argentina, because Mendoza is not a region of its own.
- **Separate seats**: Homat Torat Yisrael belongs to United Torah Judaism but sits as its own Knesset faction, so its 2 seats are not in the alliance's 5.
- **Logos**: the 43 new alliances and the parties added with them use unofficial wordmarks.

In the Role and Era colour modes, parties without a recorded government role or founding year appear in their own group. That is a data gap, not evidence that a party is outside parliament.

#### Spain, 23 December 2026

- Both chambers show the Cortes constituted on 23 December. Its parliamentary groups were not registered yet, so the Congress is shown by party and no side is given. Check again after the groups are formed (about 28 December) and after an investiture.
- Three senators (Idurre Bideguren, José Manuel Rey, Eva Redondo) are listed both as elected and as regional appointees, and one seat is vacant. The chart therefore counts 266 filled seats and the member list names 263 people.
- The government roles of the PP and Vox in `data/parties.json` date from the election, before any investiture. No new government has been formed.
- The article does not name the parties inside EH Bildu, so the seats of Sortu, EA and Alternatiba in the new Congress are not confirmed.
- Left out: the Senate alliance between the PSOE and others (a pact for one chamber), Verdes Equo as a member of the Comuns, the unofficial members of the Broad Front (Foro, Somos Asturies, SPP), and the smaller members of España Vaciada.
- No source confirmed or denied that Soria ¡Ya! has left España Vaciada.

## Parliamentary party coverage 2026-12-23

This review covers parties with seats in a national chamber, or in the legislature of an autonomous, devolved or dependent territory. Federal states and German Länder are outside it. Lapsed, suspended or dissolved chambers (Mali, Niger, Burkina Faso, Haiti, Sudan, Libya, Yemen and Kuwait) do not count as current representation.

- **Result**: 2209 active profiles have recorded seats. 2129 have a sourced logo or emblem, 80 do not.
- **Seats** come from Wikipedia's election and legislature articles, and each row was read before use. Mongolian candidate counts, Rwandan and Bulgarian coalition totals and Zambian, Peruvian and Taiwanese rows were not applied.
- **Status**: 30 uncertain profiles and `it-ppa` became active because they hold seats in a current chamber.
- **Empty fields among the 2209**: website 484, results 183, Wikidata ID 205, position 169, founding date 129, Wikipedia article 96, ideology 86, abbreviation 43. Most are Philippine party lists, Myanmar ethnic parties, DR Congo groupings, and Chadian and Guinean parties for which no source states them. They were left empty.
- **Results from joint lists**: where a party won its seats on a joint list, only its seats are recorded and the list's vote share is left out. Parties whose seats come from later defections have no result.
- **Logo copies**: some emblems come from the Bing image index's copy of a public party page, because the page itself does not serve the file. The record says so and links to the page.

### No logo found

These 55 profiles show an unofficial wordmark or the editor's initials. An earlier version of this list named 232 parties. That was too many, because text searches had been used where an image search was needed. Each remaining party was searched for by name in an image index, most of them two or three times, and in the Africa Elects and Oceania Elects pages and the election registers that could be read.

- **CD**: `cd-ab`, `cd-a24`, `cd-anb`, `cd-aacrd`, `cd-aada`, `cd-av`, `cd-an`, `cd-amsc`, `cd-a25`, `cd-art`, `cd-cfc`, `cd-allied-actions`
- **CG**: `cg-urdc`, `cg-rc`, `cg-mdp`, `cg-cpr`, `cg-udlc`
- **CI**: `ci-unpr`, `ci-buffle`
- **GM**: `gm-nrp`
- **GN**: `gn-adcboc`, `gn-nouveau-depart`, `gn-osons`
- **IE**: `epm-ie-wua`
- **IN**: `in-gnc`
- **IQ**: `iq-diyala-first`
- **KG**: `kg-alatoo`
- **KM**: `km-pri`
- **LR**: `lr-nrp`, `lr-ldp`
- **MG**: `mg-gjmp`
- **MM**: `mm-nnp`, `mm-dndp`, `mm-kayin-spp`
- **MR**: `mr-pmm`
- **MW**: `mw-fp`
- **NCL**: `ncl-kanak-socialist-liberation`
- **NO**: `no-flyttsamelista`
- **PG**: `pg-odp`
- **PH**: `ph-navoteno`
- **SX**: `sx-now`
- **TD**: `td-party-for-integral-democracy-and-indepen`, `td-national-democratic-and-social-conventio`, `td-mptr`, `td-udt`, `td-and`, `td-mdst`, `td-ufdr`, `td-ufd`, `td-merci`, `td-pds`, `td-fpl`, `td-ard`
- **VU**: `vu-laverwo`, `vu-ncm`

Rejected as not the party's logo: a Wolaita National Movement image for `et-wpdm`, an Iraqi party's for `mr-pmm`, a French party's for `cg-rc`, a differently named party's for `kg-alatoo`, a candidate poster for `epm-ie-wua`, an election commission placeholder for `gm-nrp`, and member logos for `br-psol-rede` and `br-psdb-cid`. `cd-acpa`, `mu-alliance-rodriguais` and `mu-upr-mir-mmr` show their lead party's emblem.

The registers of Liberia, Myanmar and the Philippines block automated reading and were not opened.

### Websites removed

The recorded addresses of these 32 parties had expired, were for sale, or now served gambling, loan, pornographic or other unrelated pages: `epm-it-vdaaperta`, `epm-ua-strong`, `me-zbcg`, `ua-ps`, `do-pqdc`, `pa-rm`, `hn-pinu`, `bo-un`, `bo-mas`, `bo-pdc`, `sv-pdc`, `gg-forward`, `ve-unt`, `th-ndp`, `lk-jathika-nidahas-peramuna`, `pk-anp`, `bd-gsa`, `in-jds`, `ss-splm`, `na-rp`, `xs-waddani`, `xs-ucid`, `cm-sdf`, `ge-os-ppso`, `bt-btp`, `epm-hr-orah`, `epm-it-vita`, `iq-kjg`, `sy-sta`, `ir-cca`, `kn-nrp`, `gt-nosotros`. The links, including ten "Official website" source links, were removed. `gt-nosotros` has a new address. A site that merely timed out was kept.

Removed later for the same reason: `pl-td`, `ru-rost` and `cy-birlesik-kibris-partisi`.

### To review

- `et-udj` won a seat in 2026, but Wikidata records its dissolution in 2019. The seat may belong to a successor using the name.
- `ga-rpm` is marked dissolved, although Wikipedia credits it with three seats in 2025.
- `td-udt` shares its name with a party dissolved in 1960 and is not linked to that party's article.
- `iq-uitf` won two seats as a joint list. `iq-itf` keeps its own profile.
- The current compositions checked do not show `pk-ajkmc`, `pk-bnf-naji`, `es-gxf`, `it-fortza-paris`, `it-progetto-fvg`, `it-autonomia-responsabile` or `in-jkanc` with seats, so they were not added.
- `rs-ak` and `rs-albanian-coalition-of-presevo-valley` described the same 2026 list, so its two seats were counted twice. They are now recorded on the second profile only.
- Rodrigues seats are recorded on the two 2022 electoral alliances, because the sources do not divide them between member parties.
- Príncipe's 2026 figures are the electoral commission's provisional results.
- The Sámi Parliament layers cover whole northern counties. This is an approximation: Sápmi has no official boundary, also reaches parts of counties further south, and Sámi voters are registered nationwide. Finland's Sámi Parliament elects individuals, so it has no layer. Other parliaments of this kind are listed [below](#overlapping-parliaments-23-december-2026).
- Bougainville's 2025 seat totals by party were not found. The Finnish Sámi Parliament and Puntland elect individuals or clan delegates rather than parties.

## Overlapping parliaments, 23 December 2026

57 layers in eight countries. Every party or list holding a seat is recorded, and a test checks that seats add up. Members without a party profile are 20 independents in Brussels and India and the seven Åland members of the Swedish Assembly of Finland. Nominated members are not counted.

| Country | Layers | Results |
| --- | --- | --- |
| Belgium | French Community Parliament, French-speaking Brussels Parliament, Flemish Community Commission council | 2024 |
| Finland | Swedish Assembly | 2025 |
| Hungary | 13 national minority self-governments | 9 June 2024 |
| India | 14 autonomous councils in Assam, Meghalaya, Mizoram and Tripura | 2020 to 2026 |
| Norway, Sweden | Sámi Parliaments | 2025 |
| Serbia | 23 national minority councils | 8 November 2026 |
| Spain | General Council of Aran | 28 May 2023 |

**Areas are approximate** unless the layer note says otherwise. Serbian and Hungarian minorities vote wherever they live, so their layers cover the main home area. Where a minority has none, the layer sits symbolically over the capital.

**Logos.** 42 of the 74 new parties and lists have a real logo or registered emblem. These 32 use an unofficial wordmark because the election registers, the organizations' own pages and two rounds of image search showed no logo that could be tied to them:

- **Serbia (28)**: `rs-ujedinjene-askalije`, `rs-za-napredak-askalija`, `rs-askalije-ali-zajedno`, `rs-nas-glas-nasa-buducnost`, `rs-to-smo-mi`, `rs-demokratska-partija-bugara`, `rs-nek-se-znade`, `rs-egipcani-srbije`, `rs-zajednicka-lista-podunavskih-nemaca`, `rs-amir-kajkus`, `rs-grci-zajedno-rodifcis`, `rs-grci-zajedno-srcem`, `rs-ujedinjeni-grci`, `rs-makedonci-zajedno`, `rs-za-makedonce-pre-svega`, `rs-makedonci-u-srbiji`, `rs-crnogorski-elektori`, `rs-poljska-sloga`, `rs-ujedinjeni-romi`, `rs-rumuni-zajedno`, `rs-na-talasu-promena`, `rs-rusini-zajedno`, `rs-iskreno-za-rusine`, `rs-milovan-curcic`, `rs-slovaci-zajedno`, `rs-senjuk`, `rs-ujedinjeni-ukrajinci`, `rs-ujedinjeni-vlasi`. Most exist only as a ballot name filed by a voters' group.
- **Hungary (4)**: `hu-roma-polgarjogi-mozgalom-baz`, `hu-horue`, `hu-krug`, `hu-szegedi-szerb-kozosseg`. The registry holds no emblem for them. A Budapest gallery called KRUG was not used because no link to the association was found.

**Colors.** Serbian lists without a published color use one marked `PartyMapper display color`. Hungarian colors come from the election office.

`in-gnc` and `no-flyttsamelista` also use wordmarks. Emblems of similarly named bodies were rejected: Assam's Garo National Council, a Swedish *Goce Delčev* club, the Kautokeino reindeer herders' association, a Belgrade Serbian-Greek society and the Roma Parliament in Budapest. Six Serbian logos are 600-pixel copies of Facebook images, and the Bulgarian party's is cropped from a photo of its office door.

**Facts.** All 125 seated parties name a leader or list leader. Still missing: founders for 105, position for 77, Wikidata ID for 75, Wikipedia article for 65, headquarters for 62, website for 59 and founding date for 56. Most of these are associations or ballot names that publish none of this, so the fields are empty. Leaders from Serbia's register are as of October 2024, and those of two Swedish Sámi parties as of July 2025. Conflicting founding dates for Syllogos (1950 or 1982) and Češka beseda Beograd (1869 or 1885) were left out. Hungarian vote shares are recorded for the Roma lists only.

**To review**

- `be-open-vld` keeps its ID after the 19 January 2026 rename to Anders.
- The register and Wikipedia name different leaders for `rs-alternative-for-changes` and `rs-democratic-party-of-macedonians`. The Wikipedia name is used.
- The Rabha Hasong results rest on a Wikipedia article flagged as possibly machine-written.
- The Tiwa council was elected in 2020 and its term has passed. The Garo Hills council was elected in 2021; its seats reflect later defections, and the next election is due on 29 January 2027.
- Joint Hungarian lists are one record each, with member associations as aliases and one member's registered emblem.
- `rs-magyar-osszefogas` is a joint list led by `rs-svm`. Seats of *Čuvari Sandžaka* are recorded on `rs-sda-sandzaka`, and those of Usame Zukorlić's list on `rs-spp`.
- `rs-sandzacka-demokratska-partija` also belongs to the national list `rs-sdp`, whose National Assembly seat is not repeated.

**Left out**: the Mising and Sonowal Kachari councils (no party results found), the Gorkhaland Territorial Administration (run by an administrator since September 2026), the Ladakh hill councils (they govern ordinary districts), Croatian minority councils (local bodies), and bodies that elect individuals, such as the Finnish Sámi Parliament, the First Peoples' Assembly of Victoria, Slovenia's community councils and the Qurultay of the Crimean Tatar People.

## Leading and governing parties on 22 December 2026

The review of 976 leading, governing and main-opposition profiles leaves 13 without a verified logo. The [gap list](docs/leading-party-gaps.md) names them. Every largest group now has one. Nonpartisan cabinets, royal houses and military authorities have no party ideology or position, so those fields stay empty. 209 of the profiles have no website and 81 no Wikidata ID. Government roles were not independently rechecked.

## Election result sources on 24 December 2026

The party files hold 4,885 election rows. Of these, 57 have no result-level source URL, down from 685 at the start of the day. The [gap list](docs/election-source-gaps.md) names each one and says why it is open: usually two sources disagree, or parties ran on a shared list.

Most new links go to a fixed revision of the election's English Wikipedia article. 44 rows link to the Inter-Parliamentary Union's election data, three to a press report, and 23 repeat the source already recorded for the same result under another profile. A row received a link only where its share and seats match the source, or after it was corrected to the source. The gap list records 111 such corrections, mostly small changes in vote share.

The first batch, on 21 December, covered 58 rows in Namibia, Sri Lanka, Macau, Bhutan, Angola and Grenada, mainly from election authorities and gazettes. Seven of them were corrected.

## Duplicates and status words, 24 December 2026

The whole catalog was compared by name, abbreviation, Wikidata ID, article, website and logo. 22 duplicates were merged, which leaves 9,101 records. Old IDs still open the kept record. Pairs without proof that they are one organization stay separate:

- `br-semear` (listed by ALBA Movimientos) and `br-psol-semear` (a PSOL tendency founded in March 2026).
- `za-org-662` (International Socialists) and `za-kl` (Keep Left). Another South African group, the International Socialist Movement, is an equally possible match.
- `co-org-1563` (Unidad Democrática) and Esperanza Democrática.

`bg-pp-db` is shown as defunct from 30 April 2026, although the [review](docs/ppdb-dissolved-review.md) found that its members kept the electoral alliance. This is open. `bg-volya` has two different leaders in the English and Bulgarian Wikipedia.

Status words: active, banned, exiled and underground for parties that still operate; inactive, defunct and merged for those that ended; uncertain and unverified where activity is not established. `scripts/normalize-catalog.mjs` applies these and the matching words for government roles, positions and dates.

## Parties marked dissolved in PPDB

The [21 December 2026 review](docs/ppdb-dissolved-review.md) checked 55 active records that PPDB lists as dissolved. It corrected 38 and found two still active. A second check on 24 December settled four of the 15 uncertain ones, which leaves 11, mostly because no source for an end was found. They keep their active status, which is not evidence of current activity. Deregistered parties are marked inactive because losing registration does not establish dissolution.

## Communist organization rosters

The 21 December 2026 import initially added 304 profiles and 836 supplements. Research consolidated eight entries and separated the two International Socialist Groups, leaving 297 standalone profiles and 844 supplements. It uses the Organizations, Affiliations and Internationals sheets in the supplied communist-organizations-and-affiliations.xlsx. The catalog retains 1,937 distinct AFF references across 96 international profiles. The 2025 Argentine Fourth International delegation has two organizations on one reference. The Italian party founded in 2014 has no Comintern link. The roster describes its earlier namesake.

The import includes parties, political fronts, sections and identifiable political currents with evidence of a presence since 2000, including historical organizations. It excludes youth, student, labor, sectoral and single-issue bodies, publications and unnamed contacts. Some undated historical listings have only indirect evidence from a roster covering the period. Their dates and continuity need further review. Ambiguous territory assignments such as ORG-1159 and ORG-1165, international-only records such as ORG-1235 and unresolved collective entries remain gaps. The map uses existing territory IDs and subdivisions.

On 24 December four of the 298 standalone profiles were merged into other records of the same organization. The counts below include them. After the 24 December activity review, the 298 standalone profiles include 122 active, 47 dissolved, 14 historical and 115 uncertain organizations. Of these, 165 have a website, section or contact link, 89 have Wikipedia articles, 95 have Wikidata IDs and 165 have sourced artwork. The remaining 133 use unofficial PartyMapper wordmarks. See the [profile gap list](docs/organization-profile-gaps.md) and the [activity review](docs/organization-activity-review.md) of the 142 organizations previously marked uncertain. Artwork includes published logos, shared party emblems, section cards, mastheads, publication icons and identified site icons. Each has source and rights information. A site icon or non-free logo carries no presumption of a free license.

Dated releases, congress reports and organizational publications support activity findings. National contact listings, undated websites and international bulletins alone do not establish national activity. In particular, the CoReP directory points to Octubre Rojo in Argentina, and the Colombian UIT-CI link names UNIR. Continuity with ORG-1015 and ORG-0779 respectively remains unconfirmed. The roster evidence stays searchable without a current membership label.

The profile displays roster roles separately from affiliations. A conference appearance, signature, directory listing or supporting faction alone cannot establish continuing membership. The original source column, roster IDs and organization IDs allow review against the supplied workbook. Where labels conflict, check the linked register and the organization's own records. For example, the [ICL contacts](https://iclfi.org/contact/en) identify its sections and the [Fourth International congress report](https://fourth.international/fr/congres-mondiaux/874/676) records changes in 2025. Wikimedia article references retain their source links, Wikidata revisions use CC0 and the workbook itself is outside the distribution.

## Communist parties added on 22 December 2026

54 profiles were added. Their activity rests on the dated source listed first in each profile.

- **Unverified**, because no dated activity from 2025 or 2026 was found: `ar-pl-liberacion`, `bj-pcmlb`, `ec-pce-2012`, `es-cut`, `es-pcpg`, `in-mlpi-red-flag`, `it-pciml`, `ph-mlpp`, `ph-pmlp`, `ph-pmp-manggagawa`, `tn-lgo` and `us-nabpp`. No activity from those years was found for the banned `in-mcpm` either, and for `es-pcer` only the release of its former leader.
- **Weak activity evidence**: `ro-pcn` (a Facebook post of May 2025), `br-pcml` (reports in the newspaper Inverta) and `in-rspl` and `in-rmpi` (Wikipedia's article on the 2026 Kerala election).
- **Affiliations**, reviewed on 23 December 2026: two profiles have one. `tn-lgo` is tagged with the Fourth International, on the word of the International's own magazine, although its current directory lists no Tunisian organization. `ec-pce-2012` is tagged with the São Paulo Forum, from Spanish Wikipedia's member table.
- **Weaker ties, noted but not tagged**: `br-pcbr` and `ru-rkp-i` (associated with European Communist Action, not members), `ru-rkp-i` (working relations with ICOR), `fr-rocml` (guest at an ICOR conference in 2015), `it-rete-dei-comunisti` (speaker at World Anti-Imperialist Platform conferences), `hr-crvena-akcija` and `rs-crvena-inicijativa` (signed the Buenos Aires appeal of June 2024) and `in-rcpi` (unity process with a Fourth International section).
- **Rejected**: Wikipedia's World Anti-Imperialist Platform affiliation for `es-pcpg`. The cited list names `es-pcrg`.
- **No affiliation found** for the other 43 profiles. Many of these groups may belong to no international. Solidnet's member page returned no readable names, so attendance at its meetings was checked in Wikipedia's participant lists only. The French, Russian and Swedish Wikipedia articles could not be read because of rate limits.
- **No Wikipedia article found**: `br-pcbr`, `es-red-roja`, `fr-pcf-mlm`, `fr-reconstruction-communiste`, `fr-rocml`, `no-rk`, `ru-mlpb`, `ru-rpr` and `us-mcu`.
- **No website found**, or only one that no longer responds: `bj-pcmlb`, `es-pcer`, `ph-mlpp`, `ph-pmlp`, `ph-pmp-manggagawa`, `ro-pcn`, `tn-lgo`, `us-nabpp` and the Indian parties except `in-cgpi`, `in-cpiml-class-struggle` and `in-rcpi`.
- **Founding date not confirmed**: `es-movimiento-socialista`, `no-rk` and `us-mcu`.
- **Not added, no recent activity found**: Organisation communiste de France, Futur rouge, US Marxist–Leninist Organization, Bolivia's FRP (mlm), Workers' Front of Latvia, CPI(ML) Mahadev Mukherjee, Communist Revolutionary League of India, Workers Party of India, United Communist Party of India, Communist Party of Turkey (İşçinin Sesi), Worker-communism Unity Party of Iran, Socialist Party of Aotearoa, Kommunistisk Enhet and the Communist Party of Nepal (2013).
- **Not added, out of scope**: youth organizations, and regional or provincial branches of parties already in the catalog. On 24 December 2026 the fourteen youth and women's wings still in the catalog were removed; the [work log](WORK.md) names them.

## Generic roster ideologies on 22 December 2026

Sixteen workbook-linked profiles still have only broad ideology labels after review: ro-pcr-xxi, be-pc-wb, ch-pcg, ar-org-1338, br-org-463, ca-org-467, sv-org-1369, fr-org-347, in-org-1370, it-org-94, np-org-1260, za-org-1371, gb-org-3145, kr-org-1273, br-org-1334 and us-org-1368. Their links are conferences, signatures, observer status or the International Communist Workers Party, which describes itself only as communist. Many of the 67 enriched profiles rely on their international's tendency because no program of their own was found. Their source notes say so.

## Membership gaps of internationals on 22 December 2026

- The FSP, ALN and ISA websites could not be read, and the ALDE, EGP and Global Greens pages do not give usable names. These rest on Wikipedia lists.
- A second pass read the member pages of UPLA, ODCA, RELIAL, COPPPAL and the APGF, and removed the tags they contradict. The ODCA page carries a 2024 copyright line. Panama's Alliance Party (admitted in January 2026) and Chile's PDC (suspended in August 2025) keep their tags on earlier evidence.
- 16 Global Greens tags were removed from parties with no tag for any of its four regional federations and no place on Wikipedia's list. The Global Greens page itself only refers to the federations.
- Still unconfirmed, because the list found is partial: AGF (an undated list of 22 parties, older than the 2024 congress), ILPS (participants of its 6th assembly only), IPA (selected organizations), ALBA Movimientos (92 of a stated 400 or more) and Sovintern (a directory still being filled).
- Still unconfirmed, because no current official list could be read: ALN (its archived member page names no parties, and its site did not respond), APDU (its site names board members but no member list), APPI (its bureau named in November 2026 is fully tagged), FFN, FSP and UNPO (their sites refuse automated requests), the Humanist International and the smaller communist tendencies.
- PPI follows the member page on its own site. That page still lists the United States Pirate Party, which voted to leave in February 2026, and the Pirate Party of Norway, which the January 2026 assembly minutes mark as having left. Both keep their tags. PPEU follows its register of 28 December 2025. The Austrian Minorities List is not on it and keeps its tag from Wikipedia, which may reflect a later admission.
- IALP: its own page names six member parties. The others follow Wikipedia's table of members and associated members.
- AHLN: the list on its site is used. Its assembly on 10–11 December 2026 admitted new members without naming them. Its Jordanian observer, listed as Ittihad Party, is the National Union (`jo-num`), according to a report on the September 2025 assembly. The Free Egyptians Party is on Wikipedia's list but not on the network's own, so it is not tagged.
- ADAFP follows the member list on its own site in December 2026: 58 organizations, 34 of them parties or listed as such. The Coalition Tchadienne pour le Changement is left out as a coalition. Civic organizations, individuals and national chapters are not parties. The two other Chadian parties appear in no other source and are unverified.
- Paladins (International Sovereigntist League) has published no member list. The tags rest on Wikipedia party articles and, for `es-fe-jons`, on The Insider's list of participants in the founding congress. The Alternative for Germany and Golden Dawn are on that list too, but only as having delegates there, so they are not tagged.
- FUEN has over 100 members, mostly cultural associations. Only those that are parties, or that hold or contest seats as minority organizations in Romania and Hungary, are tagged. The Hungarian Civic Force (Romania) has no profile. The Breton Party is on Wikipedia's list but not on FUEN's own.
- CSL (Coordinación Socialista Latinoamericana) follows the 12 parties on its own site. Spanish Wikipedia also lists Brazil's PDT, Venezuela's MEP and MAS, Peru's Nuevo Perú and Colombia's Pacto Histórico, and calls Mexico's PRD a former member. CSL's own page does not support that, so its list is used.
- APDU: `bd-bnp` was tagged from a 2019 report of its admission as a full member. No later list confirms it. Spanish Wikipedia also lists Chile's RN, El Salvador's ARENA, India's BJP and Indonesia's PKB, but its page names a chair who left office by 2024 and English Wikipedia omits them, so they are not tagged.
- The Movement (Steve Bannon's network) was removed as defunct at the user's request on 23 December 2026: no activity after 2019 was found. No source confirms a formal dissolution.
- KCK (Kurdistan Communities Union) follows Wikipedia, which names four parties. `ir-pjak` and `sy-pyd` are tagged. The Kurdistan Workers' Party has no profile and has announced its dissolution. The Kurdistan Democratic Solution Party disbanded in 2015. No source was found that either tagged party has left.
- The International Workers Committee (Paris) is not added: its follow-up committee consists of individuals. The European Feminist Parties Coordination Board is not added either: no sign of activity after 2014 was found. E2D International is defunct.
- Burkina Faso dissolved all political parties by decree on 29 January 2026. `bf-rdeb`, `bf-pai` and several untagged registered parties are still marked active, and `bf-fa` unverified.
- Not added: the Madrid Forum (its charter is signed by politicians, not joined by parties), the World National-Conservative Movement (no sign of current activity was found) and the African Liberal Parliamentary Alliance (its members are legislators).
- CAPP follows the member list its own site showed in December 2016. Its July 2019 page still gave the same number of parties for each region. No later list or any assembly after 2017 was found, so current membership is unconfirmed. Not matched: the Somalia Islamic Party and the Peace and Equality Party (Somalia). Left out as coalitions: the Alliance of the Future and Alliance of the Heart (Mauritius), Union Makes the Nation (Benin) and Save Togo Collective. A second, shorter list on the same page also names ADEMA (Mali), MODEN/FA Lumana (Niger), the Union of Forces for Change (Togo), two Comorian parties and one from Djibouti; the fuller list omits them, so they are not tagged. "Building and Development Party" (Libya) is read as the Justice and Construction Party.
- ALF was checked against the member list its own site showed in November 2017. Tags not on that list rest on Wikipedia.
- FLMSA, CEEGLA, LIBSEEN and FPP rest on Wikipedia member lists. LIBSEEN's article is marked as needing an update.
- DUA: all 18 parties in the directory on its own site are tagged. The site speaks of over 25 members, so seven further tags (`ls-bnp`, `mw-pp`, `sl-ngc`, `sl-pmdc`, `sl-slpp`, `tg-fdr`, `tn-third-rep`) rest on older lists.
- ICAPP tags cover parties that took part in its assemblies. It has no published membership roll. The official participant lists of the 4th (2006), 5th (2009), 7th (2012), 8th (2014), 9th (2016), 10th (2018), 11th (2022), 12th (2024) and 13th (2026) assemblies were compared in full. For the 6th (2010) only a list of speakers is published, and for the 1st to 3rd only declarations, which name no parties. The parties under each country on its site are those "eligible" through seats in parliament, which is not evidence of membership.
- ICAPP participants left out because the name does not settle which party is meant, or no other source was found: the Russian Socialist Party, the Islamic Iran Independent Association Party, Ahal Al Iraq, Sri Lanka's "Joint Opposition", Samoa's National Democratic Party (2006) and Timor-Leste's "Partido Nacional". The Muttahida Majlis-e-Amal is an alliance whose main parties are tagged. The Mongolian People's Revolutionary Party of 2006 is today's `mn-mpp`, not `mn-mprp`, which was founded in 2010. "National Solidarity Movement Party of Afghanistan (Hezb-e Mahaz Milli Islami)" combines the names of two Afghan parties; only `af-nifa` is tagged.
- ICOR: every party on its official list of 63 members is tagged, including three it calls inactive (`gr-koe`, `tr-tikb`, `pa-pcml`). Not added because they are not parties: the Sympathisers of the PFLP in Germany, the Karl Marx Institute in Poland and the MIKSZ youth community in Hungary.
- UNPO rests on Wikipedia's member table, which is marked as possibly outdated, and on news of single admissions. Most members are peoples, territories or movements. Not added: the Barotse National Freedom Alliance (a statehood movement), the Gilgit Baltistan Democratic Alliance (an umbrella alliance), the NSCN and the Acheh-Sumatra National Liberation Front.
- FSP: every member on Wikipedia's English list that is in the catalog is tagged. A 2025 study by the Fundação Perseu Abramo lists the participants of each meeting. Parties at three or more meetings since 2001, or on a Wikipedia member table, were tagged. Left untagged: the Unity Labour Party (one meeting), the Working People's Alliance (none since 2001), the Clement Payne Movement (two), MOVER, formerly Alianza PAIS (recorded as a former member), and small Uruguayan and Argentine groups without another source.
- Short forms were made up where an organization has none, for example "Resistance Axis", "Paris Meetings" and "Arab CPs".
- Not added: the World Socialist Party (Ireland) and the Communist League (Iceland), which no longer exist; armed groups listed under the Axis of Resistance that are not parties; and provincial branches and municipal parties under Canada on the Global Greens list.

- A later pass on the same day read the SI, PA, PES, EDP, LI, IDU, CDI, EPP, ECR, ECPP, EFA, ELA, PEL, Patriots, ESN, COPPPAL, CALD, IST, CWI, RCI, ICT, UIT-CI, IWL-FI, Fourth International and IFA lists directly. The EGP page shows countries only, and the Authority for European Political Parties refuses automated requests.

- The Estonian Left Alliance (`ee-vl`) is tagged with the European Left Alliance because its own website names the ELA as its European party. The ELA's page does not list it yet.
- International seminars and conferences, such as the International Communist Seminar and the ICMLPO (International Newsletter), keep their participants as roster evidence without tags.

### Members that are listed but not in the catalog

- World Ecological Parties: its six missing members were added as unverified. Its page was last changed in August 2020. Its network partners, Asol (Togo) and the Nuclear Disarmament Party (Australia), are not members and were not added.
- Added with weak evidence: Vlaanderen Identitair (`be-vli`, a 2016 partner notice), Peru's Partido del Pueblo (`pe-pueblo`), Paraguay's Partido Patria Libre (`py-ppl`) and Georgia's Christian-Democratic Movement (`ge-cdm`). All are unverified.
- White and Red Movement (`pl-rbc`): its founder sits in the Patriots group but says they remain in Confederation.
- Internationalist Standpoint gives contacts in Belgium and Ireland without naming a group.
- Members of defunct internationals, which are no longer tagged.
- Most UNPO members, which are governments in exile, councils and movements rather than parties.
- Trade unions, youth, women's and peace organizations of the WFTU, WFDY, WIDF, WPC and similar bodies, which are not parties.
- The European Parliament website refused automated requests, so group membership follows Wikipedia.

## International registry on 22 December 2026

data/internationals.json categorizes 114 of the 129 workbook internationals by tendency and gives each one ideologies and, where applicable, a position. Profiles show inherited ideology or position with the source international. Inherited values are derived when the catalog is built and are never stored on the party. Mass and front organizations such as the WFTU, WFDY and WPC pass nothing on. The registry also covers the other political internationals, European parties, regional party forums, European Parliament groups and transnational parties that catalog parties belong to. The Coalition for Revolution stays outside it because it is a Nigerian coalition. Conference participation and joint signatures remain roster evidence, not affiliation tags: Maoist Road, the Arab, Middle Eastern and South American communist party meetings, the Pan-African left meeting, the Paris Internationalist Meetings and the current around NPA-Révolutionnaires. APF, WUNS and IWC tags rest partly on Wikidata or older profiles, so current membership is unconfirmed. SAMAK tags follow its 2014 congress declaration. European Party for Individual Liberty tags follow Wikidata and the 2013 Utrecht Declaration, because the party's own site names no members. Now the People tags follow its 2023 declaration, plus Wikipedia for Die Linke and Sinistra Italiana. Defunct internationals are not affiliations: they have no tags and do not appear in autofill. Eleven of them remain in the registry only because dated roster evidence refers to them (WIRFI, L5I, ITO, ECI, RIM, CRFI, ICS, the ICMLPO newsletter conference, TSN, the Balkan Meeting and EACL). The other 24, including the First and Second Internationals and the Comintern, were removed. The Ba'ath entry stays because its national factions are separate parties.

On 22 December the 61 requested internationals were rechecked. All have a website or article and at least one linked party. Founding years remain unverified for ILTT, CERCI, LCFI, COFI, NTI-CI, the Pathfinder tendency and two of the ICP groups. The FSP, IPA, ILPS, IMCWP and Anarkismo publish no complete current member list, so their existing tags were not removed. The FSP and Anarkismo sites could not be read. ci-ic.org has an expired certificate and La Marx's former domain is offline. RCI tags for South Korea, Ecuador, Indonesia, Bolivia, Peru and Timor-Leste are absent from its public directory, which is not exhaustive. FI-P and La Marx have no confirmed active section and do not appear in autofill. Twelve internationals have no verified Wikipedia article: CIPOML, ICL (Maoist), ICOR, WAP, RCIT, ICT, OCRFI, Anarkismo, ECI, the ICMLPO newsletter, UCI and BCF. Founding dates and websites for several small Trotskyist and left-communist tendencies come only from the workbook. Nine roster profiles still have no position because their only links are to broad or mass internationals.

The 22 December Wikidata passes added 30 IDs to standalone roster profiles and five sourced logos, each recorded with its licence. 203 of the 298 standalone profiles still lack a Wikidata ID and 173 still use PartyMapper wordmarks. None of the 41 wordmark profiles with a Wikidata ID or article had a further usable logo. The remaining wordmarks need organization sites or publications. A website sweep on 22 December replaced 11 more marks with site artwork. The other 63 workbook-linked sites offered no image that identifies the organization. A full Wikipedia and Wikidata title sweep on 22 December added 22 more IDs, one to a standalone profile and 21 to primary records through their roster supplements. Of the 1,138 workbook-linked parties, 679 now have a Wikidata ID and 721 a Wikipedia link. The remaining search hits were namesakes, list articles or section records that deliberately link their international. A wider logo search on 22 December covered all 411 workbook-linked profiles with generated artwork, primary records included, and replaced 13 more marks. Five come from Commons or Wikipedia infoboxes, two of them non-free. Eight come from organization websites, four of them publication mastheads or icons. 398 workbook-linked profiles, 179 of them standalone, still use generated artwork. Of these, 195 have no website or Wikipedia article to search, and most of the others link only to their international's roster page or article. A social media pass on 22 December then replaced 73 more generated marks with public profile images. 32 of those accounts are linked by the organization or its international, and 41 are identified by name and description only. None states a reuse license. 325 workbook-linked profiles, 169 of them standalone, now use generated artwork. A further pass that day replaced 37 more, from member directories, archived sites, section mastheads and social media. Another 16 came from other Wikipedia editions, archived and live organization websites, and two social accounts. Another 23 came from organization websites at newly found domains and from newspaper mastheads. 248 workbook-linked profiles, 121 of them standalone, now use generated artwork. Only 19 standalone profiles have a reference color. The rest use the hashed display palette. The coverage check found no further qualifying parties absent from the catalog. The South Korean Revolutionary Committee to Transform Hell Joseon (ORG-1911) was added. The Ukrainian half of ORG-1333 resolves to the Ukrainian Socialist League. Novij Prometei, LLCO (ORG-1235/2232, international only), Revindo (ORG-2964, no post-2000 or territory evidence), Circoli Operai Internazionalisti (ORG-1225, a clubs network) and DiEM25 (ORG-1479, a movement already shown through MERA25 and affiliations) remain outside the map. Wikidata matched three Argentine roster entries to foreign namesakes. All three remain in Argentina. The Paris delegation list names the Organisation socialiste des Travailleurs (ORG-1338) as an Argentine delegation separate from MST–LIS, so the Senegalese OST is a different organization. The Spanish name of the Argentine OST and its activity outside the conference are unconfirmed. Partido Socialismo y Libertad (ORG-1028) is the Argentine CRIR participant whose site is titled Partido Socialismo y Libertad de Argentina, not the Venezuelan PSL. The CE-IOR roster marks Partido de la Causa Obrera (ORG-1254) as distinct from the Brazilian PCO, and its site reports on Argentine national politics. Unmapped workbook rows are otherwise unions, youth or student bodies, NGOs, pre-2000 parties or aggregate rows.

## Gibraltar on 21 December 2026

GI now has a land outline for fitted party logos in addition to the selection dot. Artwork can occupy less than a pixel at overview scale. Hover or focus the dot for a readable preview. The map uses the generalized Natural Earth outline documented in [geographic coverage](docs/geography.md). Party records and assignments are unchanged.

## Logo scaling during navigation on 21 December 2026

Fitted standalone logos use the available land and screen space without a zoom-dependent size cap. Zooming toward an edge can leave less visible land and require a smaller fit to keep the artwork intact. The browser test measures the logo along its own axis so rotation counts correctly. No source artwork or territory data changed in this update.

## Banned political parties

The [21 December 2026 review](docs/banned-parties.md) maps 148 qualifying entries to 149 selectable records because one entry names two organizations. An additional record covers the proposed ban in Japan. The index also identifies 77 earlier entries for which continuation into 2000 was not established. The review includes named movements and alliances and distinguishes electoral exclusions, dissolved parties and lifted bans. Latvia's underground continuity is particularly uncertain.

Of the 150 records across 37 territories, 140 have a Wikidata ID, 144 have a founding or registration date, 145 have ideology tags, 125 have a political position, 97 have a website, 45 have founder details and 40 have election results. All have Wikipedia links and 120 link to multiple language editions. Ten rely on related articles. Some short labels and colors are display choices. Websites, mandates, present-day activity and current legal status were not universally verified.

All 150 have offline artwork. Of 76 new records, 58 use published images including historical flags or emblems and 18 use unofficial PartyMapper wordmarks. Four earlier records also use PartyMapper artwork. Original wordmark layouts are [CC0](https://creativecommons.org/publicdomain/zero/1.0/). The [index](data/logo-index.json) identifies 23 new images with Wikipedia-specific non-free rationales. Those rationales do not grant general reuse rights. Ten existing EuropePartyMap images have unconfirmed terms. More work is needed to verify rights and find missing party marks.

No countries were added. Russia and Ukraine still have country-level selection only. Regional associations such as Bashkortostan, Donetsk and Kherson are documented in the relevant profiles. Existing Basque and Navarre selection limits remain in place.

## European profiles on 21 December 2026

The [offline profile additions](data/europe-profiles.json) cover 2,770 picker records, including Åland, the Faroe Islands, Transnistria, coalition additions and historical organizations. Of these, 2,262 include a revisioned Wikidata reference. The other 508 use catalog evidence, editorial classifications, translations, cross-border links or additional sources. For 601 records the only field added by the profile file is a category. Categories describe the catalog entry and do not establish legal registration. Search translations are editorial aids.

| Field | Records with additions or refinements |
| --- | ---: |
| Reported headquarters | 1,373 |
| Wikipedia links | 1,284 |
| Aliases | 1,227 |
| Founders | 490 |
| Dated member counts | 363 |
| Founding dates | 274 |
| Places of formation | 216 |
| Organizations replaced | 119 |
| Splits from other organizations | 92 |
| Other European territories in the catalog | 79 |

Wikidata statements use [CC0](https://www.wikidata.org/wiki/Wikidata:Licensing). Each item and revision resolves to a source link in party details. Founder lists may be incomplete. Member counts show the statement date and may be historical. A headquarters can be a city, street or building. Different sources may date an organization from its founding, registration, merger or relaunch. The import retains existing years when they disagree and excludes ambiguous dates. Directory links labeled as background do not confirm individual membership. A listed website may be stale.

The current Moldovan PNM uses [its own programme](https://www.pnm.md/program), separate from the 1917 namesake. The Macedonian League of Communists entry remains unverified and separate from the [1992 Communist Party](https://en.wikipedia.org/wiki/Communist_Party_of_Macedonia_(1992)). The Irish People is linked to the [2024 electoral register](https://cdn.electoralcommission.ie/app/uploads/2024/11/08150949/Register-of-Political-Parties-5-November-2024-ACT-Website_accessible.pdf#page=11).

After enrichment, 501 records lack a website, 408 lack a political position, 324 lack a Wikipedia link, 300 lack a founding date and 164 lack ideology labels. Seven still lack a structured source link (`ro-rmkdm`, `al-pal`, `gr-ph`, `tr-mb`, `es-s21`, `gb-aif`, `az-haqiqat`). Verification dates and activity classifications did not change.

## Partially visible territories on 21 December 2026

Viewport fitting uses the existing boundaries for individual territories and merged regions. Fixed insets, point-only markers and labels with captions retain their original layout. The search approximates the largest fit on irregular borders. Narrow fragments can still leave too little room for legible text.

## Small territory display on 21 December 2026

World map regression checks cover square and 3:1 marks in Luxembourg. The change uses existing geography and artwork. Very small islands can still have limited space for lettering, and deliberate custom crops or offsets can clip artwork.

## European party artwork

All 2,770 records in the European picker have offline artwork as of 21 December 2026. This includes coalition additions, historical parties, Åland, the Faroe Islands and Transnistria. Unresolved review candidates and user-created parties are outside this count.

Of the 387 gaps filled, 27 use files from Wikimedia or organization websites, six use historical PPDB artwork and six use a shared organization mark. File descriptions, source links, available credits, rights notes and earlier entries are preserved in [the logo index](data/logo-index.json). Some files have unverified reuse terms or a non-free rationale specific to Wikipedia. Check the original terms before redistribution.

The other 348 entries use **unofficial wordmarks** based on catalog names, abbreviations and display colors. PartyMapper releases its original layouts under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The artwork details and SVG titles identify them as unofficial. Matching published marks remain an open research task. The coverage count measures whether artwork displays offline. It does not certify party endorsement, current branding or activity.

## Map logo display on 20 December 2026

Zoom scaling and territory previews use existing local artwork. No party records, geography, sources or licences changed. Territories without artwork still use the existing abbreviation fallback when enabled. Touch-only layouts retain pinch zoom without a hover preview.

## Historical organizations reviewed on 20 December 2026

The [numbered index](docs/historical-organizations.md) covers 100 requests. Each has a manually selectable defunct record, local artwork, a Wikidata ID, a Wikipedia article and a history note. Of the 100 principal records, 83 link to more than one Wikipedia edition, 53 have election results and 37 have structured founder details. Election histories, founders and affiliations remain incomplete. Dates and classifications draw partly on Wikipedia contributors under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Secondary references identified through articles are labeled as such.

Nine websites returned relevant party material. Another 21 links point to historical captures listed by Wikipedia. Archive playback and continuing domain ownership are unverified. The remaining 70 records have no website button. Former addresses may remain in source records. A surviving site does not establish current political activity.

Five unofficial wordmarks identify Guatemala’s Patriotic Party, Guinea’s PUP, Kenya’s 2002 LDP, Kazakhstan’s Communist Party and Slovakia’s ANO. Ecuador’s UDC uses its Popular Democracy predecessor’s mark. Some other entries use flags, election symbols or later names. The [artwork index](data/logo-index.json) preserves credits and earlier artwork. For 31 principal records the file description gives a Wikipedia fair-use rationale only. Open licenses were also unconfirmed for the US Labor Party header and Sweden’s New Democracy artwork.

The end date can refer to a ban, split, cancellation or the last documented political activity. The [US Socialist Labor Party](https://en.wikipedia.org/wiki/Socialist_Labor_Party_of_America) closed its national office in 2008 and its paper ended in 2011. Formal dissolution is unverified. Kenya’s LDP left government in 2005 and lost registration in 2008. June List’s inactivity and NADECO’s approximate end year remain less certain. The [Internet Party decision](https://elections.nz/media-and-news/2018/cancellation-of-party-registration) establishes deregistration only.

The New Zealand Alliance has separate records for the [2015 cancellation](https://elections.nz/media-and-news/2015/amendments-to-the-register-of-political-parties-3) and [2026 registration](https://elections.nz/democracy-in-nz/political-parties-in-new-zealand/register-of-political-parties). FijiFirst’s [2024 deregistration](https://www.feo.org.fj/fijifirst-deregistered/) preceded its [2025 winding-up order](https://www.fijitimes.com.fj/fijifirst-party-is-no-more/). Batasuna covers the Basque Country and Navarre in Spain and Pyrénées-Atlantiques in France. The French department extends beyond the French Basque Country.

## Egyptian profiles and elections

The 20 December 2026 review covers 105 [domestic profiles](data/world-parties.json) and the [Egyptian branch of the Iraqi-led Ba’ath faction](data/transnational-parties.json). All 106 have Arabic names, searchable Latin spellings, historical context and linked evidence. The Latin spellings are search aids. The domestic catalog has 104 founding dates, 97 Wikidata IDs, 97 Wikipedia links and 38 website or social links. Older domains may have changed hands.

The 52 domestic profiles with results contain 126 election entries, including 35 with vote counts. The [2011–12 parliamentary table](https://en.wikipedia.org/w/index.php?oldid=1384365240) gives list votes and overall seats. For the FJP and Al-Nour, votes cover the whole alliance while seats count only the named party. Presidential figures draw on [2005 results](https://en.wikipedia.org/w/index.php?oldid=1379328522), the [Carter Center’s 2012 report](https://www.cartercenter.org/resources/pdfs/news/peace_publications/election_reports/egypt-final-presidential-elections-2012.pdf#page=67), [2014](https://en.wikipedia.org/w/index.php?oldid=1379328637), [2018](https://en.wikipedia.org/w/index.php?oldid=1379328686) and [National Election Authority totals for December 2023](https://www.elections.eg/archive/pres-2024/pres-2024-result).

The [2025 Senate results](https://en.wikipedia.org/w/index.php?oldid=1379344255) cover 200 elected seats. The [House election concluded on 10 January 2026](https://sis.gov.eg/en/media-center/news/nea-reports-3241-voter-turnout-as-egypt-completes-longest-parliamentary-election/). Parties won 463 seats and independents won 105. The [House delegation totals](https://en.wikipedia.org/w/index.php?oldid=1379344091) also include presidential appointments. For Nation’s Future in 2020, the [election table](https://en.wikipedia.org/w/index.php?oldid=1381186961) gives 317 and [Al-Ahram Weekly](https://english.ahram.org.eg/UI/Front/Inner.aspx?NewsContentID=560462) gives 314. The earlier total remains flagged.

The January House results document activity for 15 parties. Of the other domestic entries, 76 retain an active label without a verification date. Current registration remains unconfirmed for these entries. The [ICOR archive](https://archive.icor.info/icor-documents/africa/egypt/revolutionary-communist-party-of-egypt-rcp) identifies the Revolutionary Communist Party but supplies no founding date. The Arabic name of the Egyptian Reform Party remains disputed. The Egyptian Ba’ath entry uses the parent faction’s founding year and retains uncertain local status.

Party histories use revision links in each profile. English Wikipedia material is credited to Wikipedia contributors under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Wikidata identifiers are CC0. Existing artwork credits remain in the logo index.

## Egyptian opposition groups, 24 December 2026

Eleven groups and three factions of the Muslim Brotherhood were added, and thirteen existing records were completed. The domestic catalog now has 121 Egyptian profiles, 82 of them with sourced or borrowed artwork.

- **No Wikipedia article found**: `eg-democratic-front`, `eg-src`, `eg-genz002`, `eg-erc`, `eg-maydan`, `eg-amal-misr`, `eg-technocrats`, `eg-popular-front` and `eg-peoples-right`. The three Brotherhood factions link the article on the Brotherhood in Egypt.
- **Logos cut from pictures**: `eg-ncp` (only 68 pixels wide), `eg-democratic-front` and `eg-cdm`. Larger originals would be better.
- **Borrowed artwork**: the London Front and Change Current show the Brotherhood's emblem. The Popular Front and the People's Right alliance show the logos of their members.
- **Websites not opened**: the X and Facebook pages of `eg-genz002`, `eg-erc` and `eg-amal-misr`, because those sites refuse automated reading. `ikhwan.site` answered only with a browser check.
- **Weak evidence**: no activity of `eg-amal-misr` was found after 2021, and none of `eg-april-6` in 2026. `eg-peoples-right` is shown as ended because nothing was found after the 2025 election.
- **Labels from the maintainer's list**: the Nasserist label of `eg-hope-current` and the Marxist ones of `eg-src`. Hope Current calls itself open to all ideologies.
- **Conflicting sources**: a Veto Gate report counts seven founding parties of the Popular Front, Al Manassa counts six, without `eg-adnp`.

## Egyptian party artwork

As of 20 December 2026, all 105 Egyptian profiles have distinct offline artwork. **65 use sourced artwork and 40 use unofficial Arabic wordmarks.** All 15 Egyptian entries in the ruling list have sourced artwork. These counts include historical and unverified profiles and do not establish party activity.

The [logo index](data/logo-index.json) records the source pages, original image URLs and hashes for 14 additions. The [Democratic Generation Party](https://dgparty.org/) supplies its own emblem. Press and archival sources include [Knights of Egypt](https://www.elbalad.news/1281315) and the [Egyptian Popular Current](https://www.alborsaanews.com/2013/03/04/369379). No open license was verified for the 14 additions. Some press thumbnails crop the edges of the emblems, especially New Independents and Young Egypt.

Where an emblem could not be verified, PartyMapper uses the catalog's Arabic name and party color. These CC0 wordmarks use outlined Noto Kufi Arabic lettering and are identified as unofficial in the artwork field. To find the 40 remaining sourcing gaps, filter Egyptian entries in the logo index by author `PartyMapper`. The catalog's missing artwork count measures display coverage, not official logo verification.

## 2026-12-20 Map logo contrast

Added browser coverage for the bundled US Republican Party and Angolan MPLA logos on their default red fills. Other custom backgrounds and variants remain untested for these two parties. No catalog or source changes.

## 2026-12-20 Ruling and other parties

The [source edition](https://en.wikipedia.org/w/index.php?oldid=1392180484) maps to 1,804 profiles across the sovereign, dependent, subnational and disputed territory tables. Of those, 1,659 use existing records and 145 are additions. The [snapshot](data/ruling-list.json) preserves 2,113 distinct placements. “Other” includes groups that support the government. A listing alone does not establish a current opposition or cabinet role.

| Field | Present | Missing |
|---|---:|---:|
| Wikipedia links | 1,762 | 42 |
| Website or social links | 1,482 | 322 |
| Local artwork | 1,746 | 58 |
| Wikidata ID | 1,734 | 70 |
| Founding year | 1,755 | 49 |
| Ideology | 1,746 | 58 |
| Political position | 1,716 | 88 |

These are populated fields in the merged catalog before local edits. Some existing Wikipedia links lead to related articles. The 170 added web links include 30 social pages, nine archived pages and 47 reported sites whose availability remains unconfirmed. Several domains redirected to unrelated content and were excluded. Existing links were not all rechecked. The [coverage report](data/catalog-coverage.json) lists missing IDs under `rosterGaps`. Some electoral labels, cabinets and temporary blocs have no confirmed separate site or symbol.

Of the additions, 127 have uncertain activity, 16 have dissolution evidence and two appear on Lesotho’s [current register](https://iec.org.ls/political-parties/). The map retains historical choices. The French UXD electoral classification is directory-only. The TBT abbreviation remains unresolved. Geographic limits include Kaah’s approximate Puntland scope in Bari and Nugaal, which omits northern Mudug, and province-level parties represented at the existing Spanish autonomous community scale.

Wikipedia contributors supplied the roster and article metadata under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Names, jurisdictions and roles were reconciled with local records. Wikidata facts are CC0. The [artwork index](data/logo-index.json) records per-file evidence, including non-free marks, campaign imagery and shared symbols. A Wikipedia fair-use rationale does not establish reuse rights elsewhere.

## 2026-12-20 Map footer

Restoring the author and repository links leaves party coverage and outstanding data gaps unchanged.

## 2026-12-20 Swedish Enhet logo

Sweden’s Enhet uses the [Election Authority](https://data.val.se/val2026/partier/anmalda) symbol for party 189. Reuse rights remain unverified.

## 2026-12-20 Joint election lists

The [ballot audit](docs/joint-lists.md) records 55 selectable lists in 22 countries with 174 membership links. SPOLU remains historical. [Israel’s 2026 Joint List](https://en.idi.org.il/israeli-elections-and-parties/parties/the-joint-list) includes Hadash, Ta’al and Balad. Ra’am ran separately. The [Brazilian register](https://www.tse.jus.br/partidos/federacoes-registradas-no-tse) includes Avante in Renovação Solidária. The Bulgarian rows follow the commission’s [BSP registration](https://www.cik.bg/bg/decisions/4526/2026-03-03) and [Progressive Bulgaria registration](https://www.cik.bg/bg/decisions/4528/2026-03-03).

Election lineups describe a particular ballot. They can differ from current parliamentary groups. Coverage is incomplete worldwide, especially for regional elections, smaller partners and disputed party identities. New profiles without verified artwork use initials. Existing vote and seat records remain on their original profiles and can include list totals.

## 2026-12-20 Nordic artwork

196 of 198 merged Nordic profiles display local artwork. Denmark has 39 of 41, Finland 31 of 31, Norway 35 of 35, Sweden 53 of 53, Iceland 15 of 15, Åland 10 of 10, the Faroe Islands 7 of 7 and Greenland 6 of 6. Denmark also carries some territory-linked entries. These are counts of editor profiles.

Denmark’s Social Balance and Folkebevægelsen Ret- & Velfærd retain initials. No attributable artwork was recovered from the available records. Archive.org identified historical captures, but the replay service returned HTTP 429. Arquivo.pt returned no captures for either domain.

Coverage includes shared movement symbols for Denmark’s former Pirate Party, Finland’s CWI contact and Norway’s Forbundet Internasjonalen. Both Norwegian platform records use KPML branding. För Åland uses its campaign heading. Pro Åland uses a photographed badge. Distinct local originals for the shared marks and a standalone coalition emblem remain unverified. The [logo index](data/logo-index.json) records rights evidence per file. Most organization sites did not specify reuse terms.

## 2026-12-20 International Communist Seminar

The requested set covers 55 profiles, including the Belgian organizer and two successors. The [roster](https://en.wikipedia.org/w/index.php?oldid=1392122764) is secondary evidence and does not establish attendance at individual sessions or present activity. All 55 have offline artwork, dates, political labels, notes and sources. 53 have party articles and Wikidata IDs. Afghanistan and Belarus link to the seminar article for context. The Afghan entry uses the merger year and the short name Abadi.

Lithuania’s Socialist People’s Front remains selectable for historical maps. Its [registry history](https://rekvizitai.vz.lt/imone/socialistinis_liaudies_frontas/juridinis-asmuo/) records conversion to an association on 3 January 2018 and deregistration on 12 July 2023. The website preserves 2016 material. No current activity is inferred for the dissolved organization.

51 profiles have website links, including the [associated organization listed for Belarus](https://www.initiative-cwpe.org/en/participating-parties/). Website coverage includes existing links whose current availability has not been rechecked. The former Azerbaijani and Genevan domains serve unrelated material. Tunisia’s former domain did not resolve. No separate site or dedicated artwork was confirmed for [South Sudan](https://ppc.gov.ss/list-of-registered-political-parties/). Its shared hammer and sickle remains labeled as such. Belarus uses a party flag and the Russian 2001 organization uses shared Soviet arms. Local storage does not establish unrestricted reuse rights.

Recent activity for [Les Communistes](https://fr.wikipedia.org/wiki/Parti_communiste_genevois) remains uncertain. The profile is selectable in Geneva. The Afghan activity source documents organizing abroad. The evidence does not establish domestic registration.

## 2026-12-20 Swedish profile coverage

All 53 existing Swedish profiles have notes, sources, political positions, ideology tags and local artwork. The catalog includes political associations and historical records. It covers a subset of Swedish ballot names. No unreviewed ballot names were promoted to active party records.

| Valmyndigheten election | Matched profiles | Votes on matched lists | Valid votes | Seats accounted for |
| --- | ---: | ---: | ---: | ---: |
| 2022 Riksdag | 26 | 6,475,366 | 6,477,970 | 349 of 349 |
| 2024 European Parliament | 23 | 4,166,383 | 4,198,011 | 21 of 21 |
| 2026 Riksdag | 27 | 6,765,998 | 6,767,429 | 349 of 349 |

The [2026 returns](https://www.val.se/valresultat-och-statistik/statistik-och-data/radata-val-2026.html) provide 431 regional and 4,194 municipal results for 32 profiles. Tables include areas with positive votes for the matched ballot. A missing row does not establish a boycott, inactivity or zero votes. Mandates describe the election outcome. Joint national votes for [Enad Röst](https://solidariteten.se/) appear once. Liberalt Initiativ covers the Uppsala list. Separate Habo and Ulricehamn lists and regional health care parties are excluded from those profiles’ totals.

The founding dates of Internationella Socialister and MERA25 Sverige remain unconfirmed. The [DiEM25 vote](https://i.diem25.org/eo/vote/467/public) approved the proposal for a party. Current national registration remains unclear. No current website was verified for Nordiska motståndsrörelsen. Folkets Röst links to the account listed by its [conference host](https://rattvisaforalla.se/events/valet-fore-valet-2026). PPDB remains a separate historical source and can differ from the main profile, including dates for Socialdemokraterna and Vänsterpartiet. Local electoral results do not impose new map boundaries.

## Sidebar selection

The scroll position fix affects only the editor. Party availability, geography and existing data gaps are unchanged.

## 2026-12-19 Sweden

All 53 Swedish profiles in the merged editor catalog have local artwork. Internationella Socialister uses the [red fist](data/logos/62552142902955cdd190ecd3e0e0ffe259dbc8908d3c5e8c1cf0189b2b5facf1.png) from a user-supplied archived Swedish website banner. The archive URL and capture date remain unknown. Djurens parti uses archived PPDB artwork because its listed domain now serves unrelated content. The [Enighetspartiet file](https://en.wikipedia.org/wiki/File:Logo_of_the_Unity_Party_(Sweden).png) is marked non-free. No open license was established for the other four updated marks.

## 2026-12-19 Committee for a Workers' International

All 18 entries in the [CWI directory](https://www.socialistworld.net/sections-of-cwi/) have profiles. The main table lists 17 entries and a separate card lists Romania. Militant Left has separate Ireland and Northern Ireland records, giving 19 active map profiles. The directory describes Russia as a supporters group. Directory inclusion establishes a public CWI connection, without establishing electoral registration, seats or recent independent activity in every country.

| Directory coverage | Entries | Evidence and gaps |
| --- | ---: | --- |
| Section site and local artwork | 14 | Austria, Chile, England and Wales, France, Germany, India, Ireland, Malaysia, Nigeria, Romania, Scotland, South Africa, Sri Lanka and the US |
| Directory social link and initials | 3 | Algeria and Japan use Facebook links. Russia uses the directory's VK post. Access may require signing in. |
| Direct contact through directory and initials | 1 | Finland has a [section report](https://www.socialistworld.net/2026/11/23/finland-country-wide-protest-wave-against-data-centres/) but no verified separate site. |

Founding dates remain unresolved for Algeria, Chile, Finland, India, Japan, Malaysia, Romania, Russia and Scotland. Scotland's 2010 name change and earlier CWI activity in India and Malaysia do not establish formation dates. The Russian display name is translated. New map colors are approximate. The logo index records source URLs and hashes. Public display on a section website does not establish an open reuse license.

## 2026-12-19 Socialist Movement Pakistan

The map uses SMP initials pending verified local artwork. A dedicated website, Wikipedia article, Wikidata item and end date remain unconfirmed. The existing Pakistan review still governs historical availability.

## 2026-12-19 Pirate Party duplicates

The 7,994 source rows now resolve to 7,869 profiles. Germany, Greece, Luxembourg, Norway, Poland, Romania and Slovenia each keep the national party in place of the generic international movement entry. Denmark keeps its historical national party in the database. [Pirate Parties International](https://pp-international.net/pirate-parties/) lists Denmark as dissolved in 2017. The [Danish profile](https://wiki.pp-international.net/wiki/index.php?title=Pirate_Party_of_Denmark) supplies the national name.

The Netherlands already used this redirect. Bosnia and Herzegovina, Kazakhstan and the United Kingdom have no separate national record to merge with the generic one. Those entries and independently listed regional branches remain unchanged.

## 2026-12-19 International and European affiliation review

The 7,993 source rows resolve to 7,876 profiles. The update adds 19 profiles and 96 distinct party–organization links across 90 profiles after merging. Sources and notes distinguish party membership, consultation, observation, association, partnership, suspension and former membership where documented. Affiliation autofill still uses the shared tag. An existing tag can therefore still select a former member.

The review matched the following published lists to profiles. Counts refer to entries in those lists, including inactive records. They do not measure active selectable parties.

| Directory | Entries matched | Scope |
| --- | ---: | --- |
| [Socialist International](https://www.socialistinternational.org/about-us/members/) | 120 | Full, consultative and observer parties |
| [Progressive Alliance](https://progressive-alliance.info/network/parties-and-organisations/) | 119 | Political parties, including PvdA under its successor’s former names |
| [European People's Party](https://www.epp.eu/parties-and-partners) | 86 | Includes partners, a suspension and a listing without a category |
| [International Democracy Union](https://idu.org/members/) | 77 | Full, associate and observer parties. Paraguay is listed as MDR – Partido Colorado |
| [Party of the European Left](https://www.european-left.org/about-us/our-parties/) | 40 | Members, observers, partners and associated members |
| [European Conservatives and Reformists](https://ecrparty.eu/about-us/) | 27 | EU parties and global partners |
| [African Greens Federation](https://africangreens.org/african-greens-federation-members/) | 22 | Includes two associates |
| [Council of Asian Liberals and Democrats](https://cald.org/members/) | 9 | Eight listed parties and one observer |

This is a partial worldwide review. The inventory includes 105 raw labels, including aliases and parliamentary groups. Other directories have gaps. In particular, [PPI](https://pp-international.net/pirate-parties/) distinguishes older and newer organizations in Japan and Türkiye. Matching each to a separate party remains unresolved. The [Asia Pacific Greens directory](https://en.wikipedia.org/w/index.php?oldid=1383363988) names a National Green Party of Iraq whose identity needs confirmation. Some regional lists rely on secondary sources. Event attendees, individuals, publications and nonparty institutional partners were not automatically classified as political parties.

Activity is separate from listing. Eleven new profiles have active status. Current activity is unverified for the Internet Party of New Zealand, Pokret Napred, the La Rioja and New York Pirates and Zimbabwe’s MDC Alliance. The Azerbaijani Social Democrats, Russia’s Union of Right Forces and Hungary’s Táncsics remain historical entries. Regional records use existing areas. The Potsdam observer is limited to DE-BB, which is broader than the city. New colors are editorial swatches and artwork remains outstanding.

## 2026-12-19 Belgium

The 7,974 rows now resolve to 7,857 profiles. [PCB-CPB](https://www.pcb-cpb.com/) is selectable throughout Belgium based on its national bilingual identity. This does not imply it fields candidates in every constituency. [Communistes de Wallonie-Bruxelles](https://communisteswalloniebruxelles.org/) is selectable in BE-WAL and BE-BRU and retains the [European Left membership](https://www.appf.europa.eu/cmsdata/305287/European%20Left%20List%20of%20Full%20Members%202026-02-25.pdf). Its artwork remains a monogram. No separate election result was verified for this group.

## 2026-12-19 Profile consistency

All five party files and the transnational groups follow the same profile formatting rules. Removed 38 membership directory links from Wikipedia fields while keeping their source entries. Reclassified three Wikipedia pages and four PDFs listed as websites. The [coverage report](data/catalog-coverage.json) now counts 3,015 active profiles without a website before PPDB enrichment. Some remaining sites represent umbrella organizations.

No activity was reverified. Of 7,136 active profiles, 806 lack a founding date, 304 lack ideology tags and 509 lack a political position. Shared Wikidata references and parliamentary labels used as statuses still need individual review. The date, source and election gaps below remain open.

## 2026-12-18 Data verification

The [catalog report](data/catalog-coverage.json) now lists 7,136 active and 216 unverified records. Rastriya Pariwartan's independent status needs confirmation. Its previous artwork belongs to Ujyaalo Nepal. The logo scan below predates that correction.

Of the active records, 1,109 lack a verification date and 75 lack a source link before PPDB enrichment. Seven lack both fields (`mh-upp`, `ncl-tc`, `pf-hau-maohi`, `pf-hotuatau`, `pf-tahoe-tatou`, `fr-crpcc`, `es-crv`). Six groups of International Communist Party branches still share identifiers within their respective scopes. They were kept distinct.

On 18 December, 750 of 3,838 election rows lacked a result-level source URL. See the [21 December recount](#election-result-sources-on-21-december-2026). Seven election groups received [targeted checks](WORK.md). The remaining rows passed numeric range checks only. Party sources and link syntax do not establish current activity or verify each result.

## 2026-12-18 Logo integrity

All 5,114 distinct images selected for 5,510 core records decoded in Chromium. The index references 8,778 distinct files including variants and prepared map artwork. Two solid-color flags (`ir-komala-cpi` and `ly-pfll`) were retained pending identity review. A blank directory image for `yuSKPJ` was repaired separately.

Outside the current index selections, five files failed decoding, one SVG blocked canvas readback and three other files sampled as blank or uniform. These historical or unused files remain available for provenance. Rendering and hash checks do not establish current party identity or license terms. The 2,349 core records without selected artwork remain unchanged.

## 2026-12-18 Rote Jugend Deutschland logo rendering

Cleaned `de-rjd` artwork from the [official website SVG](https://rotejugend.net/wp-content/uploads/2026/07/logo_symbol.svg), removing the hidden embedded raster and hidden path while retaining the visible vector artwork. Removed the prepared-map override so the normal contrast treatment applies on the red party background. The prior SVG and source evidence remain indexed.

## 2026-12-18 Portugal PS logo

Pinned the official vertical transparent red fist-and-PS artwork for `pt-ps` from the [party graphic resources](https://ps.pt/elementos-graficos/). The local PNG retains its SHA-256 and source ZIP; the previous EuropePartyMap artwork is retained in the index. Reuse terms remain unverified.

## Party profiles and artwork, 18 December 2026

Of 7,859 core records, 5,509 display artwork after shared logos and PPDB overrides. The [remaining 2,350 IDs](data/catalog-coverage.json) include 1,969 active records. This audit excludes review-only and directory-only candidates. It measures whether the app selects an image. It cannot certify that every existing image is current or correctly attributed.

Among 7,136 active records, 806 lack founding dates, 3,008 lack websites, 304 lack ideology lists, 509 lack positions and 75 lack source links before PPDB enrichment. Wikipedia and Wikidata revisions are linked in individual profiles. Website links may be stale. Political labels reflect the cited articles. Neither establishes current activity.

### Electoral registers and ballot results

The [Kenyan party register](https://orpp.or.ke/wp-content/uploads/2025/08/Fully-registered-political-parties-November-2026.pdf) supplies certificate details for 44 records and 28 symbols. Dates refer to certificate issuance. The [Dominican electoral directory](https://jce.gob.do/DesktopModules/Bring2mind/DMX/Download.aspx?Command=Core_Download&EntryId=27328&PortalId=1&TabId=657&language=es-ES) supplies 16 historical logos, and [Aruba's certified results](https://www.gobierno.aw/en/certification-election-results-2024) supply six. Reuse terms for these 50 images remain unverified. Eleven further images from Wikimedia have individual license records. No activity status was inferred from a symbol or election result.

The [Philippine ballot list](https://www.comelec.gov.ph/php-tpls-attachments/2025NLE/COC_2025NLE/CLC2025_Partylist.pdf) identifies 59 matched groups. The [dated results table](https://en.wikipedia.org/w/index.php?oldid=1388341136) uses 39,611,775 valid votes after disqualifications and includes the [October proclamations](https://www.pna.gov.ph/index.php/articles/1260124). The matched groups account for all 64 party-list seats. The [South African national ballot](https://results.elections.org.za/home/NPEPublicReports/1334/National%20Ballot/Results%20Report/National.pdf) supplies vote totals for 34 parties. Neither set includes all unsuccessful lists.

The [Bermuda registry](https://elections.gov.bm/results/GE-2025-01) and [OAS island council report](https://www.eerstekamer.nl/overig/20230925/bijlage_20_island_council_and/document#page=27) include votes for lists or independents outside the catalog. Historical council seats and current representation are separate. Bonaire's current caucus breakdown still needs review. Boneiru Awor could not be matched to the 2023 results.

The [logo index](data/logo-index.json) distinguishes the earlier 27 Commons images from 38 additional organization-site images covering 56 records. Website artwork has source URLs and hashes. Reuse terms remain unverified. The International Communist Current and 18 territorial sections use the same mark found on nine language editions. A site icon can differ from a registered ballot symbol. Some listed domains returned unrelated material, including es-dn and mx-pos. Their website links need review before reuse.

The August 2024 Sint Maarten results use the [final vote and seat calculation](https://www.sintmaartengov.org/Election/Documents/Final%20Results%20District%20per%20List%20%2B%20Seat%20Calc%20-%20Sint%20Maarten%20Parliamentary%20Snap%20Elections%20-%2019%20Aug%2024.pdf). The nine lists account for 13,696 valid votes and 15 seats.

## Regional and rendering notes

Iran's eight selection areas follow [Natural Earth 5.1.2 province boundaries](https://github.com/nvkelso/natural-earth-vector/blob/v5.1.2/geojson/ne_10m_admin_1_states_provinces.geojson) inland and the bundled national outline along the coast and international borders. IR-AZ includes East Azerbaijan, Ardabil and Zanjan. IR-KR retains West Azerbaijan, Kurdistan, Kermanshah and Ilam. IR-KZ is Khuzestan and IR-SB is Sistan and Baluchestan. These groupings approximate party availability. Small offshore islands omitted from the national outline are also absent in regional mode. Selection IDs and party records are unchanged.

National mode's map picker uses the same selectable regions as the party panel. Merged areas remain a single choice. Countries without mapped subdivisions have no region picker on the map. Separate ballots remain independent. No geography, party eligibility or source data changed.

Iraq uses the [Natural Earth 5.1.2 land outline](https://github.com/nvkelso/natural-earth-vector/blob/v5.1.2/geojson/ne_50m_admin_0_countries.geojson) along the Persian Gulf and international borders. The inland divider uses [OpenStreetMap contributors’ data](https://www.openstreetmap.org/copyright) under the ODbL. It retains [the Kurdistan Region](https://www.openstreetmap.org/relation/5392650) plus Akre, Bardarash, Shekhan and Kifri, excluding Makhmur. This simplified district grouping does not resolve disputed areas or show current lines of control. Party eligibility and saved selection IDs are unchanged.

The shared map renderer now protects fine lettering and multicolor details. Visual checks covered eight Egyptian logos, including Al-Wasat and SPAP. Other logos have not all been inspected individually. Small lettering remains limited by source resolution and marker size. No source artwork or attribution changed.

Ukraine's Народний фронт uses [the public-domain party logo](https://commons.wikimedia.org/wiki/File:Popular_Front_Ukraine_logo.svg). Other website-sourced logos remain unaudited in this correction.

## PPDB directory, 18 December 2026

The [PPDB index](https://platelru.github.io/ppdb/) and PartyMapper share all 2,739 PPDB IDs. Select **PPDB** in the database with **All countries** selected. Of these, 2,169 link to existing records and 570 are additional database entries. Open **PPDB record** in party details for the dated source material. The [workbook audit](docs/ppdb-fields.json) records the source IDs with data in each of 37 columns as a count and SHA-256 digest. The tests check the same IDs for each column, covering 50,009 populated cells. The source claims still require independent verification.

The [primary field audit](docs/ppdb-coverage.csv) counts 2,510 profiles with non-generated artwork, 2,487 with Wikipedia references, 2,053 with Wikidata IDs, 1,460 with non-archive websites and 1,911 with a website or archive. Founding years cover 2,738 and primary ideology labels cover 2,732. These counts exclude some source-only material. The [dissolution review](docs/ppdb-dissolved-review.md) covers the records PPDB reports as dissolved. The 17 that remain active are still active or uncertain. Pending records are searchable without automatically qualifying for map selection.

Local source images cover 2,510 of 2,512 current and 988 of 1,001 former artwork entries. PPDB gives no logo for 227 records. The [15 unavailable files](docs/ppdb-missing-artwork.csv) retain their URLs. Some Wikipedia references cover related organizations, lists or historical versions. Website availability, ownership, article identity and artwork licensing are not independently verified throughout.

## Worldwide selection, 18 December 2026

Hizb ut-Tahrir can be mapped worldwide, including through banned local branches. Map availability does not establish legal status, local activity or electoral eligibility. Existing geographic limits still apply to national and regional parties.

## Worldwide coalition review, 18 December 2026

The [membership audit](docs/coalitions.md) covers 77 coalitions in 37 countries, with 309 membership links to 293 distinct records. The review adds 26 selectable coalitions, one historical coalition and 40 separate member entries. Another existing member, Malaysia’s People's Progressive Party, is selectable following [confirmation of its admission](https://www.bernama.com/en/news.php?id=2513797). Search for **Coalition** in the picker. **Coalition (PPDB)** identifies a directory classification without independently establishing membership or activity.

Coverage remains partial. Some lists describe a specific election. The audit identifies artwork gaps, conflicting reports and regional limits. Membership never changes saved selections.

## France, 18 December 2026

The picker labels Ensemble pour la République (fr-epr) as a coalition and uses its [2024 campaign logo](https://commons.wikimedia.org/wiki/File:Ensemble_2024_B.png) credited to Parti Renaissance under CC0 on Commons. The manual logo manifest pins this choice. Renaissance (epm-fr-ren) keeps its party logo. Both still share yellow on the map.

## Ban history, 18 December 2026

Use **Ban history** in the party picker or database. The [worldwide register](docs/party-restrictions.md) links 167 records in 22 countries and territories to the available evidence. It separates bans, forced dissolutions, registration decisions, closures under pressure and a lifted ban. The review runs from 18 December 2011 to 18 December 2026 and includes military-influenced governments. Nationwide decrees do not establish which groups remained active on the date of the order. Smaller parties and later registrations remain incompletely covered.

All entries have local artwork and Wikipedia references. 61 use generated initials, 10 link to a list or election page, 10 lack an established party Wikidata ID and six lack a founding year. Historical website ownership and some artwork reuse rights remain unverified.

## National chamber additions, 18 December 2026

The [Philippine 20th Congress](https://en.wikipedia.org/w/index.php?oldid=1392031510) accounts for 57 party lists and 64 House seats, including 48 newly catalogued lists. Replacement members count once. The lists are selectable nationally unless an existing scope applies.

[Myanmar's election tables](https://en.wikipedia.org/wiki/2025%E2%80%9326_Myanmar_general_election) identify 22 parties with 419 elected seats across both houses, including ten new entries. The [upper house summary](https://en.wikipedia.org/wiki/Amyotha_Hluttaw) lists four Naga seats. The election table gives one upper and four lower, so the catalog uses one upper pending verification. Military appointments and the independent seat are excluded. The USDP retains its combined count.

[Community Strong Australia](https://www.communitystrong.org.au/) and [Friends of Democracy in Barbados](https://nationnews.com/2026/02/20/walters-goodridge-sworn-in-as-opposition-senators/) are included. Appointed senators count for representation. Profile details, local names, regional scope and artwork remain incomplete. The worldwide scan could miss unlinked parties, recent changes, coalition members and chambers lacking party breakdowns. No worldwide completeness claim is warranted.

## Map appearance, 18 December 2026

Dark defaults leave party and geographic coverage unchanged. Existing workspaces retain their saved theme and map colors.

## Cabinet parties, 18 December 2026

Governing group prefers the head of government’s party, then the head of state’s party, then the cabinet party with the most lower-house or unicameral seats. Outside supporters and independent blocs are excluded from this last comparison. Ties stay unresolved. Regional authorities and ballot restrictions still apply. The existing main role supplies the leadership choice where office-by-office records are incomplete.

[Lebanon](https://en.wikipedia.org/wiki/Nawaf_Salam_cabinet), [Jersey](https://www.gov.je/News/2026/Pages/FirstCouncilMeeting.aspx), the [Isle of Man](https://www.gov.im/news/2026/oct/16/council-of-ministers-unveiled) and [Hong Kong](https://www.ceo.gov.hk/exco/eng/Gary-Chan.html) now use Lebanese Forces, Reform Jersey, Manx Labour and DAB respectively. The old cabinet IDs remain readable for saved maps. [Yemen’s prime minister](https://sanaacenter.org/files/Can_the_New_Government_Seize_A_Critical_Opportunity_for_Success_en.pdf#page=6) supplies the GPC choice. In [Iraq](https://commonslibrary.parliament.uk/research-briefings/cbp-10829/) the [president’s PUK](https://en.wikipedia.org/wiki/Nizar_Amidi) is restricted to Kurdistan. National autofill respects that restriction and uses the RDC elsewhere. Regional mode retains the KDP in Kurdistan.

Nonparty administrations remain where no current eligible party is established. The review did not confirm a current eligible party for the Libyan, Haitian or Guatemalan executive. Macao’s electoral lists and the Tunisian People’s Movement have no verified ministerial role in these records.

## Restored profiles, 18 December 2026

The seven Ukrainian entries use [parliamentary survey labels](https://1tv.com.ua/ukrayina/yaki-kandydaty-u-prezydenty-ta-partiyi-matymut-najbilshu-pidtrymku-ukrayincziv-na-mozhlyvyh-vyborah-rezultaty-opytuvannya/). Poll figures stay in the profile notes. Party registration, ideology and official artwork remain unverified. The map keeps the generated monograms.

For the six Guatemalan parties, [TSE agreement 1361-2023](https://www.tse.org.gt/images/Acuerdos2023/1361-2023.pdf#page=2) supplies the national-list votes. Seats include district mandates. Semilla received 488,323 of 4,172,070 valid list votes (11.70%), replacing the earlier 14.61%. Egypt’s FJP profile separates the [two presidential rounds](https://www.cartercenter.org/resources/pdfs/news/peace_publications/election_reports/egypt-final-presidential-elections-2012.pdf#page=67). Syria’s HTS profile explains why a dissolved group represents the transitional leadership on the map.

## Mobile map and party selection, 18 December 2026

The split editor uses the same territory and party records as desktop. Map credits are in Help. The map and exported images omit the credit line. Geography, licensing records and party availability are unchanged by this layout update.

## Historical map choices, 18 December 2026

Manual selection also includes Egypt’s dissolved Freedom and Justice Party, six inactive Guatemalan parties and seven unverified Ukrainian entries from the [17 December review](https://github.com/pyramoe/PartyMapper/commit/5aae8d9). The Ukrainian directory links identified people and did not establish party activity. These 14 choices are excluded from autofill.

The catalog now includes 7,785 records. All 28 marked defunct are available for manual selection and excluded from current-party autofill. They include 20 restored transnational branches, six Pakistani parties and two previously hidden records for Syria and Honduras. The [Pakistan review](https://github.com/pyramoe/PartyMapper/commit/72438ae) groups mergers and dissolutions together. Individual end dates remain unverified.

The legend lists selected parties in the current map region. Filtering or collapsing it leaves the selections and exported list intact. Large legends expand the exported artwork to fit all entries within the requested image dimensions. Use SVG for zooming or choose a larger raster size for densely filled maps.

The editor uses the bundled flag artwork where available and shows territory codes on unpicked rows. Flag availability is independent of party coverage. The interface refresh adds no catalog records or activity evidence.

## Governing group artwork, 18 December 2026

All 251 lead governing records have artwork. Institutional markers use documented arms, seals or territorial emblems. Jordan’s Hashemites use the [coat of arms described by the Royal Hashemite Court](https://rhc.jo/en/coat-of-arms), with a [public-domain vector](https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_Jordan.svg). Institutional emblems stay upright in their original colors by default and are excluded from the party logo quiz. User-selected artwork takes priority.

One lead, Unis pour Saint-Barthélemy, uses its jurisdiction’s arms as a government marker while party artwork remains unverified. The arms identify the jurisdiction only. Les Loyalistes and the Progressive Labour Party in Sint Eustatius have used their own marks since 22 December 2026. Seven other nonpartisan records use the state emblems already bundled for their royal houses.

Apna Dal (Soneylal) and NISHAD use their [cup and saucer](https://commons.wikimedia.org/wiki/File:Indian_Election_Symbol_Cup_and_Saucer.jpg) and [thali](https://commons.wikimedia.org/wiki/File:Indian_Election_Symbol_Thali.jpg) ballot symbols. The new files include Lebanese Forces, Reform Jersey, Manx Labour, GPC, [Parti Bangsa Malaysia](https://www.partibangsamalaysia.com/), [MCI-PS](https://fr.wikipedia.org/wiki/Fichier:MCI-PS_Logo.jpg), Pheu Chart Thai and [Kla Tham](https://commons.wikimedia.org/wiki/File:KlaTham_Party.png). Some source files are marked fair use or have disputed or unconfirmed rights. 49 coalition partners still lack verified artwork. Attribution, license, checksums and prior artwork are preserved in the logo index.

The Syria HTS marker displays the center of the [bundled flag](data/logos/93f552b05ec794ba6c58802f6c8b4301d23d8b6f2f74157323d8d8d9adcd34b8.svg) at its original proportions. The catalog retains the full flag and the [artwork index](data/logo-index.json) retains source and license information.

## Regional parties and borders, 17 December 2026

**National contests & self-rule** finds 281 selectable records across 40 countries and territories in the bundled catalog. Search by the region name or code, such as Yorkshire or IT-BZ. The broader regional filter keeps smaller lists available and puts focused records first under election sorting.

Use a separate area when a territorial party contests a national legislature, including through an alliance or without winning a seat, or when an organized movement seeks autonomy, independence or self-determination. Keep separate ballot systems distinct. Use the smallest reliable combination of source areas and merge areas with the same choices. City lists, strong local vote shares and generic regionalism alone do not justify new lines. A mapped footprint is an editorial approximation of political scope, not a claim about territorial control or legal ballot access.

The [filter](web/regional.js) uses recorded election labels, selected national chamber names with positive seats, explicit movement ideologies and the reviewed examples below. It does not infer activity, current mandates or independence from nationalism alone. Incomplete results and inconsistent labels still cause omissions. In particular, some Argentine provincial alliances, Asian regional movements and Iraqi governorate lists need closer review.

In map settings, **Regional borders** defaults to showing differences in these parties on unfilled land. Identical picks can share a marker. **All subdivisions** retains internal lines even for matching picks when consolidation is off. **Selection changes only** suppresses unfilled seams. Different picks, colors and disputed boundaries remain distinct. All three settings preserve the underlying selectable areas, including older local splits. Hover or use the region menu to locate them.

### Regional evidence

- The [Yorkshire Party](https://members.parliament.uk/member/4031/electionresult) and [North East Party](https://members.parliament.uk/constituency/4026/election/422) ran for Westminster in 2024. [Mebyon Kernow contested South East Cornwall](https://members.parliament.uk/constituency/3743/election/369) and [published a 2026 devolution statement](https://mebyonkernow.org/news/devolution-and-spatial-development-strategies/). It is selectable while retaining its extra-parliamentary classification. GB-YKS excludes northern Lincolnshire. GB-NE follows North East England, including South Teesside. GB-CON uses the combined Cornwall and Isles of Scilly source unit. These are geographic approximations, not historical county boundaries.
- [Unser Land](https://www.unserland.org/2024/06/23/unser-land-se-lance-dans-la-campagne-des-legislative/) maps to Alsace. [UDB](https://www.udb.bzh/bzg/legislatives-2022/) and Parti breton cover Brittany and Loire-Atlantique. Territoires44 uses Loire-Atlantique alone. [EH Bai](https://www.ehbai.eus/2024/07/08/resultats-des-elections-legislatives/) uses [Pyrénées-Atlantiques](https://www.assemblee-nationale.fr/dyn/deputes/PA841633), which also includes Béarn. [Partit Occitan](https://partitoccitan.org/archivas/article934.html?lang=fr) advocates autonomy.
- The [EuropePartyMap snapshot](data/europe-party-map-snapshot.jsonl) distinguishes Bolzano and Trento in the source IDs and lists SVP in both. [Trentino results](https://elezioni.provincia.tn.it/content/download/1554/12290/file/SIE2023-LADINO1-Liste.pdf) and [PATT’s platform](https://patt.tn.it/programma/) support a separate Trentino footprint. Provincial lists are assigned within this split.
- Other reviewed legislative records include [CUP](https://www.congreso.es/es/busqueda-de-diputados?_diputadomodule_mostrarFicha=true&codParlamentario=87&idLegislatura=XIV&p_p_id=diputadomodule&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal), [German Minority in Opole](https://sejmsenat2023.pkw.gov.pl/sejmsenat2023/pl/komitet/29643?elections=sejm&obszar=160900) and [FNP](https://www.verkiezingsuitslagen.nl/verkiezingen/detail/TK20251029/745612). Independence examples include the [California National Party](https://votecnp.org/wp-content/uploads/2025/05/CNP_2025_HANDBOOK_DIGITAL_FINAL-1.pdf#page=13) and [Texas Nationalist Movement](https://business.tnm.me/).

Boundaries © EuroGeographics via [Eurostat Nuts2json](https://github.com/eurostat/Nuts2json/tree/8186be451525164ea24b43560cb943fda7c5520c), 2024 for France and Italy, 2016 for the UK. The UK outline now shares its subdivisions’ topology. Adjacent countries may use different boundary vintages. Source URLs remain in geography.json. Existing reuse conditions apply.

## Party autofill review, 17 December 2026

**Governing group** includes cabinets, royal houses, regimes, armed factions and political parties. **Largest party or group** uses a clear lower-house or unicameral seat lead, including electoral alliances where results are published by list. It uses the governing group on a tie, without usable seats, when recorded independents outnumber organized groups, or in the nonparty and divided systems listed in [the autofill rules](web/autofill.js). Runner-up still requires a distinct result. The bundled map has 248 national-view targets and 456 regional-view targets, including separately governed territories. Both primary fills cover all targets on a blank map. Archived records, user overrides and existing picks can affect coverage.

HTS represents the governing network in Syria in both fills. Its formal dissolution remains recorded. The [EUAA account of the transition](https://www.euaa.europa.eu/country-guidance-syria-2026/1-recent-developments-syria) describes former HTS leadership in the cabinet. The former SDF and [Sweida National Guard](https://www.euaa.europa.eu/country-guidance-syria-2026/332-druze-armed-groups) are also selectable. Legal status and map availability are separate for banned, underground and exiled groups.

Regional choices include the Houthis in North Yemen, the General People’s Congress in South Yemen, Hamas in Gaza and the KDP in Iraqi Kurdistan. These represent political sides within the map’s existing boundaries. They do not delineate front lines or imply exclusive control. In Colombia the presidential movement takes precedence over its allied party. Myanmar uses the USDP with the military council and National Unity Government available separately. Opposition fill requires a recorded opposition role and may leave gaps. Further faction coverage and independent review of every role remain open. New group colors are editorial map swatches.

The [IPU Syria result](https://data.ipu.org/parliament/SY/SY-LC01/election/SY-LC01-E20251005/) gives no party allocation. Six previously attributed seat counts and results are retained as disputed. Former seats in Burkina Faso, Guinea-Bissau, Kuwait, Mali and Niger follow the [IPU chamber status table](https://data.ipu.org/compare/?field=chamber_status&sort=value_desc&structure=any__lower_chamber). The [Haitian mandates](https://data.ipu.org/parliament/HT/HT-LC01/) and [Palestinian Legislative Council](https://www.un.org/unispal/wp-content/uploads/2019/01/EUSTATE_210119.pdf) are also historical.

The US executive role follows the [presidency](https://www.whitehouse.gov/presidential-actions/2026/12/providing-for-the-closing-of-executive-departments-and-agencies-of-the-federal-government-on-december-24-2026/). The [House Clerk roster](https://clerk.house.gov/Members/ViewMemberList) counted 218 Republicans and 213 Democrats excluding delegates. Refresh when the new Congress convenes. The separate November election results were not reverified.

## Worldwide catalog audit

On 17 December 2026, 1,539 party colors changed. The [color records](data/party-color-sources.json) preserve prior values for 1,537 exact Wikipedia article matches and two artwork samples. Repeated palette values were treated as possible defaults. These references do not establish official brand specifications.

Chromium decoded all 8,718 referenced artwork files and found visible content in each. This checks rendering only. Of 7,199 active entries, 2,133 use initials. Shared symbols can still appear in the catalog. Guatemala’s electoral register was inaccessible during review and reuse terms for the Zug artwork remain unconfirmed.

On small screens, open **Sort & filter** in Parties to check which filters are active. **Clear filters** clears the search and filters while preserving the sort order. A filtered list can omit eligible parties, and clearing filters still respects territorial eligibility in the picker.

The territory CSV follows the map region, detail level and consolidation settings. It skips duplicate inset drawings. An unpicked area has no displayed selection. An unresolved ID has no matching local party record. Neither status establishes whether a party is active.

The [offline coverage report](data/catalog-coverage.json) counts the five bundled catalogs after merging and adding transnational branches. It excludes the separate review queue and personal edits. Run `node scripts/catalog-coverage.mjs` after catalog changes. Each gap lists the affected party IDs. A source link can document a name or an election without confirming current activity.

On 17 December 2026 the editor resolved 7,875 input rows into 7,740 records including transnational branches. Of 7,199 marked active, 1,124 lacked a verification date, 102 lacked an HTTP(S) link in the sources field, 353 lacked ideologies and 668 lacked a position. These gaps overlap. The database includes 217 unverified entries excluded from active choices.

The [profile review](data/profile-review.json) records 93 references to people, lists or disambiguation pages separated from party identity. Of these, 25 received replacement identifiers. Another 123 records have a dissolution statement on a linked entity that needs review. The date may refer to a predecessor or a different organization. The enrichment process leaves activity and verification dates alone. Individual records cite [CC0 Wikidata](https://www.wikidata.org/wiki/Wikidata:Licensing) revisions. Website links are reported addresses and may be outdated.

The [14 December Guatemala register](https://tse.org.gt/images/descargas/LPP14122026.pdf) supports 29 catalog entries, including 11 additions. Three other active entries (PGT, Movimiento Verde and Los Verdes) need separate review. Their absence from the register alone cannot establish inactivity. The new entries have no inferred ideologies, colors, founding years or electoral results.

The [alias enrichment script](scripts/enrich-search-aliases.mjs) uses the local CC0 Wikidata snapshot. It requires a unique country and entity match plus a matching name. Individual source links record the revisions. Shared list, election and umbrella references can describe several organizations. Remaining shared identifiers and reported affiliations need individual review.

## Earlier import snapshot

The 17 December 2026 editor update preserves the existing catalog, geography and activity evidence. Auto-fill previews list proposed selections in the current map region. A missing match can reflect an existing pick, geographic eligibility or missing catalog information. It does not establish that a territory has no qualifying parties.

The following archived figures were generated by an earlier `npm run update:parties` from local snapshots. This rebuild made **no live requests** and did not reverify activity dates. For the latest run, see [import coverage](data/IMPORT-COVERAGE.md).

1834 active catalog entries in the main rebuild after deduplication; 5183 candidates awaiting review; 32 excluded records. The rebuild combines the main import and curated datasets. The editor also loads the separate [Americas catalog](data/north-america-parties.json), which is outside these totals, country tables, and source audits. See the [map inventory](docs/geography.md) and [maintenance guide](docs/data-maintenance.md). Imported active records require an existing verification date and source. The rebuild does not independently validate the cited evidence.

## Sources and licensing gaps

- Automatic logo treatment preserves fields with edge-to-edge stripes, including Syria's HTS flag and the Liberal Party of Honduras flag. Complex backgrounds still need individual artwork review.

- All five MERA25 chapters use the official Latin-letter SVG. Wikimedia Commons records it as public domain under PD-textlogo. The Greek artwork remains available as an alternate for the Greek chapter. [Artwork source and license](https://commons.wikimedia.org/wiki/File:MERA25_2024_logo_%28Latin_alphabet%29.svg)

- The local artwork audit resolved six broken references. Five catalog entries gained sourced artwork, including two that previously pointed to missing files. Som Alternativa, the British and New Zealand Communist Leagues and Japan's Socialist Association use initials. Generic monograms elsewhere still need artwork research. Source and license evidence appears in the [logo index](data/logo-index.json).

- ATLAS: preserved base-seed records and citations; reuse license and country completeness still need review.
- EuropeVote: 513 local reference rows. The opt-in reference adapter downloads the table from a pinned repository revision and parses it as text without executing third-party JavaScript. No application code or logos are incorporated into PartyMapper. Root license inspection and acquisition evidence are in [the reference report](data/references-report.json); reuse rights remain unresolved.
- PPDB: 2628 local workbook rows, including historical organizations and records worldwide. The full workbook adapter replaces the old 100-row page sample when a successful snapshot exists. Original country labels are preserved; unrecognized geography is explicitly accounted for in the audit. Source status claims do not verify activity. Reuse rights remain unresolved after root-directory license inspection. See [reference acquisition](docs/references.md).
- Political Party Picker: 727 bundled rows. Featured lists can be incomplete; license clearance remains unresolved.
- EuropePartyMap: 1297 listings under recognized territories imported from the public party table. The original and prepared artwork URLs are recorded in the local index. Unverified listings remain in review. See [the acquisition report](data/europe-party-map-report.json).
- Wikidata: 1333 locally acquired records. The opt-in `npm run fetch:wikidata` command implements cached, paginated discovery and entity retrieval. Acquisition never verifies activity. [Structured data is CC0](https://www.wikidata.org/wiki/Wikidata:Licensing). Failed territories retain their previous snapshot. See [acquisition scope and cache behavior](docs/wikidata.md) and [latest acquisition report](data/wikidata-report.json).
- Curated left-wing and territory records: separately preserved with their existing citations and dates. Their current activity requires periodic human verification.
- Local logo license evidence lives in `data/logo-index.json`. Parties without a local logo use an abbreviation fallback. SVG originals are preferred when available and safely supported. Map display derivatives use unframed artwork with background removal and contrast treatment, preserving original sources. See [logo handling and remaining limits](docs/logos.md).

## Transnational party coverage

The [offline supplement](data/transnational-parties.json) uses the current transnational party section of the [reviewed Wikipedia revision](https://en.wikipedia.org/w/index.php?title=Transnational_political_party&oldid=1381656283). The organization records carry source links and share branding across documented branches. The international Hizb ut-Tahrir and Progressive Labor Party choices represent their global organizations, with country-specific records shown where available.

The French map uses Pyrénées-Atlantiques and Pyrénées-Orientales as administrative approximations for Iparralde and Northern Catalonia. The existing Italian geography shows Die Freiheitlichen within Trentino-Alto Adige/Südtirol. Independently registered counterparts, including the EFF parties and post-Partition Jamaat organizations, retain separate identities. AUR Moldova is selectable under its former name, and former LDPR, SDA, and Serbian Radical Party footprints have an inactive status. [Moldovan public broadcaster on the AUR rebrand](https://www.moldova1.md/p/79047/aur-rebrands-as-european-national-conservative-party-keeping-its-ideals)

Lesotho Economic Freedom Fighters still uses an abbreviation. Several minor branches lack a verified official website. The Saoradh and Progressive Labor Party artwork comes from their official sites, with reuse terms unconfirmed. The [logo index](data/logo-index.json) records the source and available license evidence.

The **By European or international affiliation** autofill list includes catalogued affiliations, recognized international organizations such as Volt Europa and DiEM25, and worldwide organization records. Each organization appears once as abbreviation, name and party count, with the largest first. DiEM25 includes the MERA25 parties. The Iraqi- and Syrian-dominated Ba’ath factions are separate choices that replace the shared Ba’ath tag. Their coverage includes the article’s Western Sahara entries, where a local branch remains unverified. The Iraqi record carries banned status, and the Syria record documents the dissolution of the former ruling party in January 2025. Other choices use active branch records. [Western Sahara country report](https://freedomhouse.org/country/western-sahara/freedom-world/2024) [Iraqi constitution](https://www.constituteproject.org/constitution/Iraq_2005) [EUAA Syria country report](https://www.ecoi.net/en/file/local/2142493/2026_07_EUAA_COI_Report_Syria_Country_Focus.pdf#page=14)

The twelve Europarties use the same affiliation autofill as other political internationals. The app reads affiliation tags on active member parties, picks eligible members, and displays their own names, colors, and logos. Removing the temporary Europarty records restored the original membership-based behavior. Older maps and imported map packages resolve those temporary selections to eligible member parties where available. The [previous catalog revision](https://github.com/pyramoe/PartyMapper/blob/a63e7ff/data/transnational-parties.json) retains the directory references for the removed records.

## Update conventions

The editor applies explicit ID redirects across its bundled catalogs for Piratenpartij and other verified duplicates. The Dutch Party Picker candidate now resolves to the same entry. The editor uses separate ballots for the consolidated records in Abkhazia, South Ossetia and Northern Cyprus. The tables below reflect the last main source rebuild. Shared names and coalition websites still require individual identity review. See the [duplicate reconciliation work log](WORK.md#16-december-2026--duplicate-party-records).

The party panel can open any supported map subdivision directly. Regional selections and separate ballots follow the catalog's existing availability rules. Subdivision research and unresolved availability gaps are tracked in the [geography guide](docs/geography.md).

UK Labour is selectable as one entry. Scottish Labour, Welsh Labour, Labour Party in Northern Ireland and the joint Labour Co-operative label resolve to the national ID in the editor. Source records retain regional activity and representation evidence. The national rose and wordmark is marked non-free at its source, with attribution recorded in the [logo index](data/logo-index.json).

The generator preserves existing IDs and status decisions. Source IDs and country-scoped QIDs preserve identity across source renames; conflicting QIDs remain separate for review. A unique full-name/country/region match can add citations. Acronyms alone never merge organizations. Differently named duplicates can remain in review; resolution needs an explicit identity decision. Previously imported parties remain when absent from a snapshot. Browser edits, custom parties, logos, and saved maps are separate and untouched.

Party Picker live retrieval, party activity verification, minor-party research, and wider logo coverage remain open. PartyMapper currently maps Europe and parts of North America, the Caribbean, and Central America. Coverage across the rest of the world, more regional boundaries, and source reconciliation for the supplemental Americas catalog remain open. See [geographic conventions](docs/geography.md) and [Belize's national party coverage, website evidence, and artwork gaps](docs/belize.md).

## National parliamentary representation

29 national chamber sources checked across 23 countries. Party details show source-linked chamber counts and the date checked. Sources can report affiliations, groups and independent seats. The roster notes identify cases that still need member-by-member reconciliation. See [parliamentary evidence and update procedure](docs/parliament.md).

| ID | Chamber | Catalog entries | Seats recorded | Seats without a party link | Checked |
| --- | --- | ---: | ---: | ---: | --- |
| AT | [Nationalrat](https://www.parlament.gv.at/recherchieren/ausschuesse/ausschussmaterialien-nr/berechnung-dhondt) | 5 | 183 | 1 | 2026-12-02 |
| AT | [Bundesrat](https://www.parlament.gv.at/dokument/unterlagen/BR-Sitzplan_mit_Namen_Wappen.pdf) | 5 | 60 | 0 | 2026-12-02 |
| CH | [Nationalrat](https://ws.parlament.ch/odata.svc/MemberCouncil?$filter=Active%20eq%20true%20and%20Language%20eq%20%27DE%27&$select=Council,Party,PartyName,PartyAbbreviation&$format=json) | 12 | 200 | 0 | 2026-12-02 |
| CH | [Ständerat](https://ws.parlament.ch/odata.svc/MemberCouncil?$filter=Active%20eq%20true%20and%20Language%20eq%20%27DE%27&$select=Council,Party,PartyName,PartyAbbreviation&$format=json) | 7 | 46 | 1 | 2026-12-02 |
| CY | [House of Representatives](https://www.parliament.cy/el/general-information/composition/members-of-the-house/%CF%84%CE%B1-%CE%B5%CE%BD-%CF%84%CE%B7-%CE%B2%CE%BF%CF%85%CE%BB%CE%AE-%CE%BA%CF%8C%CE%BC%CE%BC%CE%B1%CF%84%CE%B1) | 6 | 56 | 0 | 2026-12-02 |
| DE | [Bundestag](https://www.bundestag.de/parlament/plenum/abstimmung/abstimmung?id=1048) | 7 | 630 | 2 | 2026-12-02 |
| DK | [Folketing](https://www.ft.dk/da/medlemmer/mandatfordelingen) | 16 | 179 | 5 | 2026-12-02 |
| FI | [Eduskunta](https://www.eduskunta.fi/en/members-and-parliamentary-bodies/parliamentary-groups) | 10 | 200 | 1 | 2026-12-02 |
| GB | [House of Commons](https://members-api.parliament.uk/api/Parties/StateOfTheParties/1/2026-12-02) | 15 | 650 | 13 | 2026-12-02 |
| GB | [House of Lords](https://members-api.parliament.uk/api/Parties/StateOfTheParties/2/2026-12-02) | 7 | 795 | 226 | 2026-12-02 |
| GR | [Hellenic Parliament](https://www.hellenicparliament.gr/vouleftes/ana-koinovouleftiki-omada/) | 7 | 296 | 45 | 2026-12-02 |
| IE | [Dáil Éireann](https://api.oireachtas.ie/v1/members?chamber=dail&house_no=34&limit=250) | 10 | 174 | 15 | 2026-12-02 |
| IE | [Seanad Éireann](https://api.oireachtas.ie/v1/members?chamber=seanad&house_no=27&limit=100) | 7 | 60 | 13 | 2026-12-02 |
| IS | [Alþingi](https://www.althingi.is/thingmenn/thingflokkar/thingflokkar/) | 6 | 63 | 1 | 2026-12-02 |
| LI | [Landtag](https://landtag.li/mitglieder) | 4 | 25 | 0 | 2026-12-02 |
| LU | [Chambre des députés](https://www.chd.lu/fr/groupes-et-sensibilites-politiques) | 7 | 60 | 0 | 2026-12-02 |
| LV | [Saeima](https://www.saeima.lv/lv/sasaukumi/15-saeima/frakcijas/) | 6 | 100 | 0 | 2026-12-02 |
| MC | [Conseil National](https://www.conseil-national.mc/elus-et-commissions/les-elus/?siege=01) | 1 | 24 | 0 | 2026-12-02 |
| MD | [Parlamentul Republicii Moldova](https://www.parlament.md/news/parliamentary-factions.nspx) | 5 | 99 | 7 | 2026-12-02 |
| MT | [House of Representatives](https://www.parlament.mt/15th-leg/political-groups/) | 2 | 79 | 0 | 2026-12-02 |
| NL | [Tweede Kamer](https://www.tweedekamer.nl/kamerleden_en_commissies/fracties) | 16 | 150 | 1 | 2026-12-02 |
| NL | [Eerste Kamer](https://www.eerstekamer.nl/fracties) | 15 | 75 | 5 | 2026-12-02 |
| NO | [Storting](https://data.stortinget.no/eksport/dagensrepresentanter) | 9 | 169 | 0 | 2026-12-02 |
| PL | [Sejm](https://api.sejm.gov.pl/sejm/term10/clubs) | 9 | 460 | 26 | 2026-12-02 |
| PT | [Assembleia da República](https://espacojovem.parlamento.pt/glossario) | 10 | 230 | 0 | 2026-12-02 |
| RO | [Camera Deputaților](https://www.cdep.ro/ords/pls/parlam/structura.fp?leg=2024&idl=1&cam=2) | 7 | 329 | 55 | 2026-12-02 |
| RO | [Senatul](https://www.cdep.ro/ords/pls/parlam/structura.fp?leg=2024&idl=1&cam=1) | 7 | 135 | 5 | 2026-12-02 |
| SE | [Riksdag](https://data.riksdagen.se/personlista/?utformat=json) | 8 | 349 | 0 | 2026-12-02 |
| TR | [Türkiye Büyük Millet Meclisi](https://www.tbmm.gov.tr/SandalyeDagilimi) | 15 | 592 | 13 | 2026-12-02 |

Countries still missing a current national chamber snapshot: AL, AD, AM, AZ, BY, BE, BA, BG, HR, CZ, EE, FR, GE, HU, IT, KZ, XK, LT, ME, MK, RU, SM, RS, SK, SI, ES, UA. Upper-house and coalition coverage can be incomplete even where a chamber appears above.

## Acquired Wikidata snapshots

Counts include historical and unverified organizations. Other territories have not been successfully acquired in the local snapshot. Retrieval dates belong to individual raw responses; they are not activity verification dates. Empty successful territories are recorded in the acquisition report.

| ID | Records |
| --- | ---: |
| AD | 44 |
| AL | 95 |
| DK | 153 |
| FI | 107 |
| IS | 60 |
| NO | 243 |
| SE | 631 |

## Country and territory counts

Dependency records can appear under their parent country in national mode. Zero counts indicate gaps, except that no-party systems may legitimately have no entries. Counts include regional parties.

| ID | Territory | Active | Review | Local logos |
| --- | --- | ---: | ---: | ---: |
| AL | Albania | 22 | 157 | 22 |
| AD | Andorra | 15 | 81 | 15 |
| AM | Armenia | 32 | 127 | 32 |
| AT | Austria | 23 | 83 | 23 |
| AZ | Azerbaijan | 30 | 47 | 30 |
| BY | Belarus | 11 | 52 | 11 |
| BE | Belgium | 36 | 94 | 36 |
| BA | Bosnia and Herzegovina | 49 | 111 | 49 |
| BG | Bulgaria | 40 | 197 | 40 |
| HR | Croatia | 54 | 73 | 54 |
| CY | Cyprus | 25 | 38 | 25 |
| CZ | Czechia | 43 | 177 | 43 |
| DK | Denmark | 38 | 177 | 38 |
| EE | Estonia | 13 | 27 | 13 |
| FI | Finland | 22 | 139 | 22 |
| FR | France | 109 | 200 | 109 |
| GE | Georgia | 51 | 54 | 51 |
| DE | Germany | 49 | 60 | 49 |
| GR | Greece | 48 | 344 | 48 |
| HU | Hungary | 22 | 34 | 22 |
| IS | Iceland | 13 | 85 | 13 |
| IE | Ireland | 35 | 29 | 35 |
| IT | Italy | 89 | 67 | 89 |
| KZ | Kazakhstan | 13 | 21 | 13 |
| XK | Kosovo | 25 | 32 | 25 |
| LV | Latvia | 29 | 50 | 29 |
| LI | Liechtenstein | 6 | 8 | 6 |
| LT | Lithuania | 19 | 57 | 19 |
| LU | Luxembourg | 15 | 22 | 15 |
| MT | Malta | 11 | 57 | 11 |
| MD | Moldova | 28 | 37 | 28 |
| MC | Monaco | 6 | 10 | 6 |
| ME | Montenegro | 40 | 56 | 40 |
| NL | Netherlands | 36 | 53 | 36 |
| MK | North Macedonia | 37 | 38 | 37 |
| NO | Norway | 29 | 266 | 29 |
| PL | Poland | 54 | 58 | 54 |
| PT | Portugal | 31 | 134 | 31 |
| RO | Romania | 39 | 54 | 39 |
| RU | Russia | 28 | 72 | 28 |
| SM | San Marino | 15 | 14 | 15 |
| RS | Serbia | 66 | 263 | 66 |
| SK | Slovakia | 26 | 71 | 26 |
| SI | Slovenia | 29 | 38 | 29 |
| ES | Spain | 91 | 182 | 91 |
| SE | Sweden | 30 | 689 | 30 |
| CH | Switzerland | 28 | 35 | 28 |
| TR | Turkey | 50 | 41 | 50 |
| UA | Ukraine | 46 | 235 | 46 |
| GB | United Kingdom | 87 | 107 | 87 |
| VA | Vatican City | 0 | 0 | 0 |
| AX | Åland | 10 | 8 | 10 |
| FO | Faroe Islands | 7 | 7 | 7 |
| GL | Greenland | 6 | 8 | 6 |
| GI | Gibraltar | 4 | 0 | 4 |
| GG | Guernsey | 3 | 2 | 3 |
| JE | Jersey | 4 | 2 | 4 |
| IM | Isle of Man | 7 | 3 | 7 |
| NC | Northern Cyprus | 9 | 0 | 9 |
| PMR | Transnistria | 1 | 0 | 1 |

## Source reconciliation and metadata gaps

[Source reconciliation](data/SOURCE-RECONCILIATION.md) summarizes all 7571 input outcomes. The [machine-readable audit](data/source-audit.json) records every row, linked identity, per-country source count, potential duplicate and source non-observation. Zero means no row was observed in the available local input; it does not prove that the live source omits an organization.

| ID | EPM | Picker | PPDB | EuropeVote | Wikidata | Base seed |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| AL | 13 | 18 | 45 | 11 | 95 | 7 |
| AD | 11 | 8 | 55 | 0 | 44 | 7 |
| AM | 24 | 18 | 80 | 8 | 0 | 6 |
| AT | 12 | 12 | 61 | 7 | 0 | 10 |
| AZ | 26 | 10 | 16 | 0 | 0 | 4 |
| BY | 14 | 3 | 38 | 0 | 0 | 4 |
| BE | 40 | 18 | 29 | 11 | 0 | 13 |
| BA | 40 | 28 | 38 | 13 | 0 | 10 |
| BG | 26 | 35 | 124 | 12 | 0 | 18 |
| HR | 35 | 30 | 0 | 15 | 0 | 28 |
| CY | 21 | 9 | 0 | 11 | 0 | 21 |
| CZ | 33 | 21 | 139 | 11 | 0 | 17 |
| DK | 17 | 21 | 0 | 11 | 153 | 24 |
| EE | 12 | 8 | 0 | 10 | 0 | 12 |
| FI | 19 | 11 | 0 | 9 | 107 | 10 |
| FR | 97 | 29 | 1 | 68 | 0 | 16 |
| GE | 35 | 15 | 0 | 8 | 0 | 6 |
| DE | 36 | 20 | 5 | 7 | 0 | 21 |
| GR | 34 | 25 | 270 | 12 | 0 | 22 |
| HU | 17 | 13 | 0 | 11 | 0 | 9 |
| IS | 13 | 16 | 0 | 9 | 60 | 9 |
| IE | 21 | 16 | 0 | 9 | 0 | 12 |
| IT | 50 | 8 | 0 | 11 | 0 | 32 |
| KZ | 8 | 6 | 9 | 0 | 0 | 7 |
| XK | 9 | 19 | 0 | 8 | 0 | 16 |
| LV | 19 | 19 | 0 | 13 | 0 | 15 |
| LI | 6 | 4 | 0 | 0 | 0 | 4 |
| LT | 17 | 17 | 3 | 13 | 0 | 33 |
| LU | 13 | 8 | 0 | 10 | 0 | 12 |
| MT | 9 | 6 | 49 | 4 | 0 | 9 |
| MD | 20 | 8 | 0 | 8 | 0 | 16 |
| MC | 6 | 4 | 0 | 0 | 0 | 2 |
| ME | 28 | 19 | 0 | 10 | 0 | 9 |
| NL | 25 | 31 | 0 | 14 | 0 | 20 |
| MK | 18 | 17 | 0 | 8 | 0 | 6 |
| NO | 18 | 8 | 0 | 9 | 243 | 9 |
| PL | 42 | 8 | 1 | 12 | 0 | 13 |
| PT | 21 | 8 | 127 | 11 | 0 | 25 |
| RO | 30 | 19 | 0 | 12 | 0 | 18 |
| RU | 16 | 15 | 43 | 0 | 0 | 10 |
| SM | 9 | 9 | 0 | 0 | 0 | 8 |
| RS | 41 | 8 | 203 | 11 | 0 | 15 |
| SK | 21 | 16 | 39 | 12 | 0 | 16 |
| SI | 20 | 8 | 1 | 12 | 0 | 20 |
| ES | 52 | 26 | 115 | 14 | 0 | 30 |
| SE | 19 | 8 | 103 | 8 | 631 | 8 |
| CH | 17 | 12 | 0 | 8 | 0 | 11 |
| TR | 31 | 0 | 1 | 9 | 0 | 14 |
| UA | 32 | 8 | 187 | 9 | 0 | 11 |
| GB | 66 | 24 | 0 | 28 | 0 | 26 |
| VA | 0 | 0 | 0 | 0 | 0 | 0 |
| AX | 8 | 0 | 0 | 0 | 0 | 0 |
| FO | 7 | 0 | 0 | 0 | 0 | 0 |
| GL | 6 | 0 | 0 | 6 | 0 | 0 |
| GI | 4 | 0 | 0 | 0 | 0 | 0 |
| GG | 3 | 0 | 0 | 0 | 0 | 0 |
| JE | 4 | 0 | 0 | 0 | 0 | 0 |
| IM | 6 | 0 | 0 | 0 | 0 | 0 |
| NC | 0 | 0 | 0 | 0 | 0 | 0 |
| PMR | 0 | 0 | 0 | 0 | 0 | 0 |

Ideology counts use existing explicit tags and need country-by-country research. Recorded zero seats is a narrow metadata count and does not establish extra-parliamentary status across all legislatures. Unknowns are reported separately. Verification dates below are existing record dates, not checks performed by this rebuild.

| ID | Communist tags | Other socialist/left tags | Unknown ideology | Recorded zero seats | Unknown seats | Missing logos | Missing sources | Excluded defunct | Duplicate groups | Latest recorded verification |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| AL | 2 | 4 | 1 | 0 | 11 | 0 | 0 | 0 | 11 | 2026-12-02 |
| AD | 0 | 3 | 0 | 0 | 8 | 0 | 0 | 0 | 9 | 2026-12-02 |
| AM | 2 | 4 | 1 | 0 | 25 | 0 | 0 | 0 | 6 | 2026-12-02 |
| AT | 9 | 2 | 1 | 0 | 14 | 0 | 0 | 1 | 9 | 2026-12-02 |
| AZ | 2 | 5 | 4 | 0 | 15 | 0 | 0 | 0 | 15 | 2026-12-02 |
| BY | 3 | 1 | 0 | 0 | 7 | 0 | 0 | 0 | 0 | 2026-12-02 |
| BE | 5 | 3 | 2 | 0 | 17 | 0 | 0 | 0 | 9 | 2026-12-02 |
| BA | 3 | 8 | 6 | 0 | 27 | 0 | 0 | 0 | 24 | 2026-12-02 |
| BG | 4 | 5 | 3 | 0 | 26 | 0 | 0 | 0 | 14 | 2026-12-02 |
| HR | 3 | 9 | 2 | 0 | 30 | 0 | 0 | 1 | 10 | 2026-12-02 |
| CY | 3 | 6 | 2 | 0 | 10 | 0 | 0 | 0 | 3 | 2026-12-02 |
| CZ | 6 | 5 | 1 | 0 | 24 | 0 | 0 | 0 | 22 | 2026-12-02 |
| DK | 7 | 7 | 1 | 0 | 10 | 0 | 0 | 0 | 16 | 2026-12-02 |
| EE | 0 | 2 | 0 | 0 | 5 | 0 | 0 | 0 | 4 | 2026-12-02 |
| FI | 5 | 2 | 0 | 0 | 10 | 0 | 0 | 0 | 7 | 2026-12-02 |
| FR | 19 | 23 | 10 | 0 | 73 | 0 | 0 | 0 | 37 | 2026-12-02 |
| GE | 4 | 5 | 7 | 0 | 37 | 0 | 0 | 0 | 5 | 2026-12-02 |
| DE | 13 | 3 | 2 | 0 | 32 | 0 | 0 | 0 | 11 | 2026-12-02 |
| GR | 15 | 7 | 4 | 0 | 39 | 0 | 0 | 1 | 22 | 2026-12-02 |
| HU | 3 | 5 | 0 | 1 | 10 | 0 | 0 | 0 | 5 | 2026-12-02 |
| IS | 0 | 4 | 0 | 0 | 6 | 0 | 0 | 0 | 9 | 2026-12-02 |
| IE | 11 | 11 | 1 | 0 | 19 | 0 | 0 | 0 | 12 | 2026-12-02 |
| IT | 21 | 8 | 9 | 1 | 53 | 0 | 0 | 0 | 12 | 2026-12-02 |
| KZ | 1 | 2 | 1 | 1 | 6 | 0 | 0 | 0 | 2 | 2026-12-02 |
| XK | 0 | 4 | 1 | 0 | 5 | 0 | 0 | 0 | 1 | 2026-12-02 |
| LV | 2 | 3 | 1 | 0 | 23 | 0 | 0 | 0 | 4 | 2026-12-02 |
| LI | 0 | 1 | 0 | 0 | 2 | 0 | 0 | 0 | 1 | 2026-12-02 |
| LT | 0 | 2 | 2 | 0 | 10 | 0 | 0 | 6 | 3 | 2026-12-02 |
| LU | 2 | 2 | 1 | 0 | 8 | 0 | 0 | 0 | 3 | 2026-12-02 |
| MT | 1 | 1 | 0 | 0 | 7 | 0 | 0 | 0 | 7 | 2026-12-02 |
| MD | 2 | 9 | 4 | 0 | 21 | 0 | 0 | 0 | 1 | 2026-12-02 |
| MC | 0 | 0 | 1 | 0 | 2 | 0 | 0 | 0 | 5 | 2026-12-02 |
| ME | 2 | 5 | 9 | 0 | 24 | 0 | 0 | 0 | 12 | 2026-12-02 |
| NL | 8 | 6 | 1 | 0 | 17 | 0 | 0 | 2 | 6 | 2026-12-02 |
| MK | 2 | 4 | 7 | 0 | 22 | 0 | 0 | 0 | 7 | 2026-12-02 |
| NO | 9 | 5 | 1 | 1 | 14 | 0 | 0 | 0 | 21 | 2026-12-02 |
| PL | 7 | 10 | 5 | 0 | 34 | 0 | 0 | 0 | 6 | 2026-12-02 |
| PT | 10 | 5 | 0 | 0 | 18 | 0 | 0 | 0 | 6 | 2026-12-02 |
| RO | 4 | 8 | 2 | 0 | 20 | 0 | 0 | 0 | 8 | 2026-12-02 |
| RU | 11 | 3 | 1 | 0 | 21 | 0 | 0 | 0 | 4 | 2026-12-02 |
| SM | 0 | 4 | 1 | 0 | 7 | 0 | 0 | 0 | 3 | 2026-12-02 |
| RS | 5 | 11 | 7 | 1 | 43 | 0 | 0 | 0 | 13 | 2026-12-02 |
| SK | 3 | 2 | 2 | 0 | 14 | 0 | 0 | 0 | 8 | 2026-12-02 |
| SI | 1 | 3 | 1 | 0 | 21 | 0 | 0 | 1 | 4 | 2026-12-02 |
| ES | 26 | 30 | 4 | 0 | 42 | 0 | 0 | 0 | 22 | 2026-12-02 |
| SE | 9 | 3 | 1 | 0 | 16 | 0 | 0 | 0 | 36 | 2026-12-02 |
| CH | 8 | 4 | 2 | 0 | 13 | 0 | 0 | 0 | 5 | 2026-12-02 |
| TR | 21 | 9 | 1 | 0 | 27 | 0 | 0 | 0 | 0 | 2026-12-02 |
| UA | 5 | 4 | 9 | 0 | 18 | 0 | 0 | 0 | 10 | 2026-12-02 |
| GB | 19 | 22 | 10 | 0 | 50 | 0 | 0 | 0 | 42 | 2026-12-02 |
| VA | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | unknown |
| AX | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 2026-12-02 |
| FO | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-12-02 |
| GL | 0 | 2 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 2026-12-02 |
| GI | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 2026-12-02 |
| GG | 0 | 0 | 1 | 0 | 2 | 0 | 0 | 0 | 2 | 2026-12-02 |
| JE | 0 | 1 | 2 | 1 | 1 | 0 | 0 | 0 | 2 | 2026-12-02 |
| IM | 0 | 2 | 2 | 0 | 5 | 0 | 0 | 0 | 2 | 2026-12-02 |
| NC | 0 | 4 | 2 | 3 | 1 | 0 | 0 | 0 | 0 | 2026-12-02 |
| PMR | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-12-02 |

Latest available acquisition failures: none recorded. See acquisition reports for errors, retained snapshots and retry times. This is not a live audit of every mandatory source.

## Map label visibility

Map settings enables **Avoid overlapping labels** by default. Text and logo bounds determine which markers fit at the current zoom, prioritizing the active territory, custom labels and explicit regional choices. Text remains a constant size; fitted logos grow with their territory while zooming. The setting can be disabled. Hidden markers do not change territory selections, source counts, colors, tooltips or legend entries. Exports preserve the visible layout. Very large markers can still be clipped at the viewport edge; markers remain on their territories rather than moving to callouts.

## Picker snapshot discrepancies

These are reported source list counts, not a census of all parties.

| ID | Advertised | Retrieved | Snapshot status |
| --- | ---: | ---: | --- |
| AL | 19 | 18 | snapshot |
| AD | 10 | 8 | snapshot |
| AM | 19 | 18 | snapshot |
| AT | 13 | 12 | snapshot |
| AZ | 12 | 10 | snapshot |
| BA | 35 | 28 | snapshot |
| BG | 36 | 35 | snapshot |
| GR | 26 | 25 | snapshot |
| IT | 34 | 8 | snapshot |
| LI | 6 | 4 | snapshot |
| LU | 13 | 8 | snapshot |
| MD | 13 | 8 | snapshot |
| ME | 20 | 19 | snapshot |
| NL | 36 | 31 | snapshot |
| NO | 13 | 8 | snapshot |
| PL | 22 | 8 | snapshot |
| PT | 19 | 8 | snapshot |
| RU | 16 | 15 | snapshot |
| SM | 10 | 9 | snapshot |
| RS | 20 | 8 | snapshot |
| SI | 10 | 8 | snapshot |
| ES | 28 | 26 | snapshot |
| SE | 15 | 8 | snapshot |
| CH | 14 | 12 | snapshot |
| TR | unknown | 0 | unavailable |
| UA | 44 | 8 | snapshot |
| VA | unknown | 0 | unavailable |
| GI | unknown | 0 | unavailable |
| JE | unknown | 0 | unavailable |
| GG | unknown | 0 | unavailable |
| IM | unknown | 0 | unavailable |
| FO | 7 | 0 | no party list parsed |
| GL | unknown | 0 | unavailable |
| AX | unknown | 0 | unavailable |

## 18 December 2026 — International Communist Party labels

All 25 records across the five organizations use publication initials after ICP. ICP-PC identifies Il Programma Comunista, ICP-LP Le Prolétaire, ICP-IPCI Il Partito Comunista Internazionale (Florence), ICP-IPC Il Partito Comunista and ICP-EC El Comunista. These are editorial labels. The unrelated Iraqi Communist Party retains ICP.

## Regional coverage, 18 December 2026

361 subdivisions and 57 overlapping parliament layers. US includes all 50 states and DC, Australia has six states and two mainland territories, Germany 16 states, Czechia 14 regions and Spain 17 communities plus Ceuta and Melilla. Metropolitan France retains four finer party areas and Italy retains separate Trentino and South Tyrol. Italian regional parties formerly assigned to the entire north and centre now use Tuscany, Friuli-Venezia Giulia or Emilia-Romagna as applicable. Romagna is approximated by Emilia-Romagna. Two-region countries are unchanged. Other grouped areas including Philippine and Ethiopian regions remain incomplete.

## European artwork inventory, 26 December 2026

The European picker includes the Europe view plus Åland, the Faroe Islands and Transnistria. Counting distinct loaded records after alias resolution, coalition additions and PPDB enrichment, **4,798 of 7,330** have display artwork. **2,532** still show initials, including historical organizations. Of **574** organizations directly linked to positive seat counts in the bundled chambers, **572** have artwork. The gaps are the UK Crossbenchers (154) and Corsica’s Un’Altra Strada (2). The count uses each organization's largest linked chamber count, without summing across chambers or attributing a coalition’s seats to its members.

This search added 146 distinct images. Of those, 35 carry CC or public-domain evidence for the artwork. The other 111 need separate reuse review, including Wikipedia-specific non-free rationales and three emblems extracted from public-domain ballot scans. See the [logo index](data/logo-index.json) for file-level sources, authors where recorded and license details. The base catalog coverage report omits some runtime coalitions and uses a different denominator.

## United States, 26 December 2026

The merged US catalog contains 348 records across all statuses. All 175 active records have a verification date and a source link. Four unverified and 14 uncertain records remain. Some profiles still lack a founding date, website, ideology, position or licensed artwork. Absence from a ballot does not establish dissolution. The two Hawaii lines absent from the 2026 primary list remain uncertain.

- Added 169 presidential popular-vote results. The [American Presidency Project](https://www.presidency.ucsb.edu/statistics/elections/1828) supplies selected tickets from 1828 through 1996. Split fields use individual tickets, including Harrison in 1836 and Douglas in 1860. Earlier multi-day elections have year precision. [FEC returns](https://www.fec.gov/introduction-campaign-finance/election-results-and-voting-information/) supply national nominee totals for 2000 through 2024. These can include multiple ballot labels and write-ins. No electoral votes are counted as legislative seats.
- Added 106 House results for 1976 through 2022 and refined the 2024 major-party percentages. Each record links to its election article by English Wikipedia contributors (CC BY-SA 4.0). Major-party figures use the election summary through 2010 and the detailed national results table from 2012 through 2024. Minor-party coverage is selective. No state line is assigned a national ticket total.
- The 50 states and DC retain their existing geography. The [Working Class Party slate](https://workingclassfight.com/elections/wcp-2026/) covers Michigan, Maryland and Illinois. The [Michigan Natural Law Party](https://nlpmi.weebly.com/about.html) has its own identity and no single platform assigned to its candidates. Local lists, all historical ballot lines, Senate cycles and complete state election histories remain outside this review.

## US Senate, statewide ballots and state legislatures, 26 December 2026

The merged US catalog has 366 organizations, including 188 active, 115 defunct, 40 merged, six inactive, 15 uncertain and two unverified. A [current US directory entry](https://uspirates.org/states/new-york/) and [historical US forums](https://en.internationalism.org/files/en/ism-162_0.pdf#page=19) do not establish recent activity for the New York Pirate Party or Internationalism. The [RIBPP account](https://www.ribpp.com/about-us) and [September agreement](https://rashidmod.com/?p=4111) document the NABPP merger. Registrations and ballot designations are separate from continued operations. Florida and Alaska additions draw on [Florida’s directory](https://dos.fl.gov/elections/candidates-committees/political-parties) and [Alaska’s official register](https://www.elections.alaska.gov/political-parties/).

- National Senate results cover Democrats and Republicans every two years from 1914 through 2026. Seats count races won in the election summaries, excluding holdovers. National vote totals and shares begin in 1940. The November date identifies the general election cycle, which may include specials and later runoffs. See each linked English Wikipedia election article (CC BY-SA 4.0).
- The offline ballot browser contains 9,426 candidate and ballot lines in 1,687 state contests or rounds. [FiveThirtyEight’s archive](https://github.com/fivethirtyeight/election-results/tree/d7a7cff101da28f4ff77114450a964874800ca54) supplies Senate results from 1976, governor results from 1996 and presidential results from 2000 through 2024. The archive is selective for off-year races. Individual state election articles from English Wikipedia contributors (CC BY-SA 4.0) supply the two 2025 governor races and 35 Senate and 36 governor races in 2026. Each contest links to its underlying source. Shares use the sum of displayed ballot lines before filtering, excluding blank, invalid and inseparable blank/scattered counts. Write-ins and cross-endorsements retain separate lines. Two unopposed Senate races in 1976 have no reported counts. No result is inferred from a missing return.
- The 2019–2026 legislative series covers 367 state chamber elections and four DC Council cycles on 45 party profiles. Of 1,105 entries, 1,057 have votes and 48 have only seats. Staggered chamber composition includes holdovers where labeled. Nebraska’s nonpartisan chamber is shown by affiliation. Multi-member elections can report more votes than voters. [New Hampshire’s 2026 House composition](https://ballotpedia.org/New_Hampshire_House_of_Representatives_elections%2C_2026) has a separate seat citation. These tables omit primaries and legislative special elections. Minor-party, independent and municipal results remain incomplete.
- Missing major-party vote totals include both Louisiana and Mississippi lower chambers in 2019, Connecticut Senate in 2020, Kansas and Oregon lower chambers and Montana, Ohio and South Carolina Senates in 2024. In 2026 the gaps include both chambers in Illinois, New York, South Dakota, Washington and Wisconsin, the Kansas and New Mexico lower chambers and Montana Senate. Nebraska has no official party vote totals.
- Ten Commons images are credited in the logo index, including four previews for ROL, Black Socialists in America, New American Movement and Democratic Socialist Organizing Committee. The coverage report still flags 143 US profiles without artwork, including 37 active ones. No logo was inferred from a similar name or an unverified reuse claim.

## North American directory audit

The North America view covers 40 countries and territories. Of 2,002 directory records, 1,012 resolve to local artwork after excluding generated stand-ins. The 990 without artwork include 177 active, 591 defunct, 86 uncertain, 73 merged, 35 inactive, 24 unverified and four exiled organizations. Some predate modern logos. The index identifies ballot symbols, flags, publication mastheads and historical campaign material separately from current party marks.

Source URLs are present for 1,997 records. Five still need links (`mx-sep`, `mx-nci`, `mx-ls`, `mx-pcr` and `cu-pro`). Four of those also lack artwork. A link alone cannot certify every claim or establish current activity. The International Humanist Party's Mexican coordination page documents internal candidacies. It does not establish electoral registration.

Run `node scripts/audit-north-america.mjs` for counts by territory or add `--details` to list outstanding IDs and their status. Use `--profiles` for all records and absent fields. The audit finds 418 records without a founding date, 676 without an abbreviation, 681 without ideology tags, 842 without political position, 1,068 without a leader, 1,101 without election results and 1,350 without a website. These counts overlap. Some fields do not apply, such as a website for a nineteenth-century party. The audit follows the map's continent assignment, which puts Greenland in the Europe view.

The [Elections Canada register](https://www.elections.ca/content.aspx?dir=par&document=index&lang=e&section=pol) includes deregistered parties. The [Nicaraguan ballot archive](https://www.enriquebolanos.org/data/docs/Boleta%20Elecciones%201990.pdf) preserves marks as printed on ballots. Some scans are low resolution, and a number of official sites and registers give no open reuse license. Check the index for source and rights information before reuse.
