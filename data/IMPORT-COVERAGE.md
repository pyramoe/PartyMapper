# Party import coverage

Generated offline by `npm run update:parties`. The [maintained coverage notes](../COVERAGE.md) contain worldwide research, licensing evidence and historical counts. See the [import guide](../docs/data-maintenance.md) and [change summary](IMPORT-CHANGELOG.md).

## Scope

- Main file, before merging — 2291 published records, including 2189 marked active.
- Separate queues — 5182 in review and 34 excluded.
- Main file plus the territory and curated left catalogs — 2537 active identities after merging. The country tables below cover the importer’s supported jurisdictions.
- Worldwide compatibility check — 22125 pre-existing runtime IDs and aliases checked against their previous targets. The other catalogs participate in this check only.

A stored status is an earlier decision. This rebuild performs no live verification. See [warnings and changes](import-report.json) for missing evidence, conflicts and individual IDs.

## Local source rows

| Input | Rows |
| --- | ---: |
| Base seed | 701 |
| EuropeVote | 513 |
| PPDB | 2628 |
| EuropePartyMap | 1297 |
| Political Party Picker | 727 |
| Wikidata | 1333 |
| Curated left | 2704 |
| Territory records | 117 |

## Imported parliamentary rosters

29 chamber snapshots across 23 countries. Party details show source-linked chamber counts and the date checked. Sources can report affiliations, groups and independent seats. The roster notes identify cases that still need member-by-member reconciliation. See [parliamentary evidence and update procedure](../docs/parliament.md).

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

Jurisdictions without an imported roster in this set — AL, AD, AM, AZ, BY, BE, BA, BG, HR, CZ, EE, FR, GE, HU, IT, KZ, XK, LT, ME, MK, RU, SM, RS, SK, SI, ES, UA. Upper-house and coalition coverage can be incomplete even where a chamber appears above.

## Acquired Wikidata snapshots

Counts include historical and unverified organizations. Retrieval dates describe when a response was obtained. They do not verify activity. See the acquisition report for empty results and failures.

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
| AL | Albania | 44 | 157 | 46 |
| AD | Andorra | 14 | 81 | 15 |
| AM | Armenia | 55 | 127 | 57 |
| AT | Austria | 32 | 83 | 36 |
| AZ | Azerbaijan | 34 | 47 | 38 |
| BY | Belarus | 17 | 52 | 29 |
| BE | Belgium | 40 | 94 | 45 |
| BA | Bosnia and Herzegovina | 59 | 111 | 60 |
| BG | Bulgaria | 63 | 196 | 65 |
| HR | Croatia | 60 | 73 | 63 |
| CY | Cyprus | 26 | 38 | 27 |
| CZ | Czechia | 55 | 177 | 59 |
| DK | Denmark | 36 | 177 | 42 |
| EE | Estonia | 13 | 27 | 13 |
| FI | Finland | 27 | 139 | 28 |
| FR | France | 127 | 200 | 145 |
| GE | Georgia | 46 | 54 | 49 |
| DE | Germany | 87 | 60 | 94 |
| GR | Greece | 66 | 344 | 75 |
| HU | Hungary | 22 | 34 | 25 |
| IS | Iceland | 13 | 85 | 13 |
| IE | Ireland | 35 | 29 | 40 |
| IT | Italy | 142 | 67 | 156 |
| KZ | Kazakhstan | 12 | 21 | 15 |
| XK | Kosovo | 30 | 32 | 32 |
| LV | Latvia | 29 | 50 | 30 |
| LI | Liechtenstein | 6 | 8 | 6 |
| LT | Lithuania | 24 | 57 | 26 |
| LU | Luxembourg | 15 | 22 | 15 |
| MT | Malta | 9 | 57 | 11 |
| MD | Moldova | 41 | 37 | 43 |
| MC | Monaco | 6 | 10 | 6 |
| ME | Montenegro | 38 | 56 | 42 |
| NL | Netherlands | 48 | 53 | 49 |
| MK | North Macedonia | 48 | 38 | 49 |
| NO | Norway | 32 | 266 | 34 |
| PL | Poland | 73 | 58 | 82 |
| PT | Portugal | 34 | 134 | 36 |
| RO | Romania | 72 | 54 | 72 |
| RU | Russia | 33 | 72 | 48 |
| SM | San Marino | 14 | 14 | 15 |
| RS | Serbia | 91 | 263 | 96 |
| SK | Slovakia | 27 | 71 | 30 |
| SI | Slovenia | 35 | 38 | 38 |
| ES | Spain | 141 | 182 | 155 |
| SE | Sweden | 45 | 689 | 48 |
| CH | Switzerland | 29 | 35 | 33 |
| TR | Turkey | 71 | 41 | 77 |
| UA | Ukraine | 61 | 235 | 71 |
| GB | United Kingdom | 133 | 107 | 145 |
| VA | Vatican City | 0 | 0 | 0 |
| AX | Åland | 10 | 8 | 10 |
| FO | Faroe Islands | 7 | 7 | 7 |
| GL | Greenland | 6 | 8 | 6 |
| GI | Gibraltar | 4 | 0 | 4 |
| GG | Guernsey | 4 | 2 | 4 |
| JE | Jersey | 5 | 2 | 5 |
| IM | Isle of Man | 8 | 3 | 8 |
| NC | Northern Cyprus | 9 | 0 | 9 |
| PMR | Transnistria | 1 | 0 | 1 |

## Source reconciliation and metadata gaps

[Source reconciliation](SOURCE-RECONCILIATION.md) summarizes all 10261 input outcomes. The [machine-readable audit](source-audit.json) records every row, linked identity, per-country source count, potential duplicate and source non-observation. Zero means no row was observed in the available local input. A live source may have other records.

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
| AL | 3 | 4 | 4 | 0 | 31 | 0 | 0 | 0 | 27 | 2026-12-25 |
| AD | 0 | 3 | 2 | 0 | 7 | 0 | 0 | 0 | 9 | 2026-12-02 |
| AM | 3 | 9 | 1 | 0 | 47 | 0 | 0 | 0 | 7 | 2026-12-23 |
| AT | 11 | 2 | 0 | 0 | 23 | 0 | 0 | 1 | 13 | 2026-12-25 |
| AZ | 3 | 6 | 2 | 0 | 22 | 0 | 1 | 0 | 15 | 2026-12-07 |
| BY | 3 | 1 | 6 | 0 | 13 | 0 | 0 | 0 | 9 | 2026-12-20 |
| BE | 8 | 3 | 2 | 0 | 21 | 0 | 0 | 0 | 9 | 2026-12-25 |
| BA | 4 | 10 | 5 | 0 | 34 | 0 | 0 | 0 | 18 | 2026-12-24 |
| BG | 7 | 8 | 2 | 0 | 45 | 0 | 0 | 0 | 14 | 2026-12-25 |
| HR | 4 | 9 | 5 | 0 | 33 | 0 | 0 | 1 | 10 | 2026-12-25 |
| CY | 5 | 4 | 3 | 0 | 15 | 0 | 0 | 0 | 3 | 2026-12-25 |
| CZ | 6 | 7 | 2 | 0 | 36 | 0 | 0 | 0 | 33 | 2026-12-25 |
| DK | 7 | 4 | 2 | 0 | 20 | 0 | 0 | 0 | 27 | 2026-12-25 |
| EE | 0 | 2 | 1 | 0 | 4 | 0 | 0 | 0 | 4 | 2026-12-25 |
| FI | 7 | 2 | 0 | 0 | 15 | 0 | 0 | 0 | 10 | 2026-12-25 |
| FR | 34 | 23 | 2 | 0 | 85 | 0 | 0 | 0 | 38 | 2026-12-25 |
| GE | 1 | 7 | 5 | 0 | 36 | 0 | 0 | 0 | 3 | 2026-12-07 |
| DE | 25 | 7 | 2 | 0 | 66 | 0 | 0 | 0 | 10 | 2026-12-25 |
| GR | 21 | 13 | 6 | 0 | 55 | 0 | 0 | 1 | 22 | 2026-12-25 |
| HU | 3 | 4 | 0 | 1 | 10 | 0 | 0 | 0 | 5 | 2026-12-25 |
| IS | 0 | 4 | 0 | 0 | 6 | 0 | 0 | 0 | 9 | 2026-12-25 |
| IE | 12 | 10 | 0 | 0 | 19 | 0 | 1 | 0 | 12 | 2026-12-25 |
| IT | 40 | 14 | 4 | 1 | 95 | 0 | 0 | 0 | 12 | 2026-12-25 |
| KZ | 1 | 2 | 1 | 1 | 5 | 0 | 0 | 0 | 3 | 2026-12-24 |
| XK | 0 | 5 | 1 | 0 | 10 | 0 | 0 | 0 | 1 | 2026-12-07 |
| LV | 2 | 2 | 1 | 0 | 16 | 0 | 0 | 0 | 4 | 2026-12-25 |
| LI | 0 | 1 | 0 | 0 | 2 | 0 | 0 | 0 | 1 | 2026-12-02 |
| LT | 0 | 4 | 1 | 0 | 10 | 0 | 0 | 6 | 4 | 2026-12-25 |
| LU | 2 | 2 | 1 | 0 | 7 | 0 | 0 | 0 | 3 | 2026-12-25 |
| MT | 1 | 1 | 0 | 0 | 4 | 0 | 0 | 0 | 7 | 2026-12-25 |
| MD | 2 | 15 | 4 | 0 | 28 | 0 | 0 | 0 | 1 | 2026-12-24 |
| MC | 0 | 0 | 1 | 0 | 2 | 0 | 0 | 0 | 5 | 2026-12-02 |
| ME | 3 | 5 | 6 | 0 | 15 | 0 | 0 | 0 | 12 | 2026-12-25 |
| NL | 11 | 6 | 0 | 0 | 26 | 0 | 0 | 2 | 8 | 2026-12-25 |
| MK | 3 | 6 | 9 | 0 | 28 | 0 | 0 | 0 | 7 | 2026-12-25 |
| NO | 10 | 4 | 0 | 1 | 16 | 0 | 0 | 0 | 23 | 2026-12-25 |
| PL | 8 | 15 | 3 | 0 | 45 | 0 | 0 | 0 | 5 | 2026-12-25 |
| PT | 12 | 3 | 0 | 0 | 19 | 0 | 0 | 0 | 7 | 2026-12-25 |
| RO | 6 | 10 | 2 | 0 | 49 | 0 | 0 | 0 | 8 | 2026-12-25 |
| RU | 21 | 3 | 0 | 0 | 20 | 0 | 0 | 0 | 4 | 2026-12-24 |
| SM | 0 | 5 | 2 | 0 | 5 | 0 | 0 | 0 | 3 | 2026-12-24 |
| RS | 6 | 16 | 9 | 0 | 54 | 0 | 0 | 0 | 12 | 2026-12-24 |
| SK | 4 | 3 | 1 | 0 | 9 | 0 | 0 | 0 | 9 | 2026-12-25 |
| SI | 1 | 3 | 3 | 0 | 19 | 0 | 0 | 1 | 4 | 2026-12-25 |
| ES | 44 | 36 | 4 | 0 | 89 | 0 | 0 | 1 | 21 | 2026-12-25 |
| SE | 12 | 6 | 0 | 0 | 29 | 0 | 0 | 0 | 48 | 2026-12-25 |
| CH | 10 | 3 | 1 | 0 | 14 | 0 | 0 | 0 | 4 | 2026-12-25 |
| TR | 34 | 8 | 2 | 0 | 48 | 0 | 0 | 0 | 0 | 2026-12-25 |
| UA | 6 | 8 | 5 | 0 | 33 | 0 | 0 | 0 | 10 | 2026-12-21 |
| GB | 46 | 22 | 4 | 0 | 97 | 0 | 0 | 0 | 30 | 2026-12-25 |
| VA | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | unknown |
| AX | 0 | 1 | 2 | 0 | 1 | 0 | 0 | 0 | 0 | 2026-12-02 |
| FO | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-12-02 |
| GL | 0 | 2 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 2026-12-24 |
| GI | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 2026-12-02 |
| GG | 0 | 0 | 1 | 0 | 3 | 0 | 0 | 0 | 2 | 2026-12-17 |
| JE | 0 | 1 | 3 | 1 | 2 | 0 | 0 | 0 | 2 | 2026-12-17 |
| IM | 0 | 2 | 1 | 0 | 6 | 0 | 0 | 0 | 2 | 2026-12-17 |
| NC | 0 | 4 | 1 | 3 | 1 | 0 | 0 | 0 | 0 | 2026-12-23 |
| PMR | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-12-02 |

Latest available acquisition failures — none recorded. See acquisition reports for errors, retained snapshots and retry times. This is not a live audit of every mandatory source.

## Picker snapshot discrepancies

Counts compare the advertised list size with the retrieved rows.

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
