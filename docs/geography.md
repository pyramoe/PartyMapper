# Geographic coverage

The map offers **World**, **Europe**, **North America**, **Latin America**, **Africa**, **Asia**, **Oceania** and **MENA**. Switching views preserves selections, including those outside the current view. For a practical walkthrough, see [choosing an area](editor.md#choose-the-area-you-mean) and [reading territory exports](exports-and-backups.md#read-a-territory-table).

The editor applies the [same geographic filters](../web/state.js) to the map and its territory list. North America also exposes Greenland through its independent selection `DK-GL`. Latin America includes Mexico, Central America, the Caribbean and South America. A territory shared by two views keeps one selection. Adding the sizes of all views would count it twice.

Africa includes Réunion, Mayotte and Saint Helena. Asia shares Russia, Kazakhstan, Turkey, Cyprus, Armenia, Azerbaijan and Georgia with Europe. Oceania includes the Pacific dependencies. Asia and Oceania wrap longitudes across the date line.

MENA covers the Arab world including Comoros, the Horn of Africa (Djibouti, Eritrea, Ethiopia, Somalia and Somaliland), Western Sahara, Israel, Cyprus, Turkey, Iran and the South Caucasus (Armenia, Azerbaijan and Georgia). Russia has no separate North Caucasus geometry, so it stays outside MENA.

## Current inventory

As of **26 December 2026**, the bundled geography snapshot ([`data/geography.json`](../data/geography.json)) contains **238 country-level entries** and **375 nested region shapes**, including sovereign states, microstates, dependencies, autonomous territories, separate-ballot jurisdictions, and mainland carrier shapes used to connect regional rendering with national selections.

Subdivided countries include:
- **Europe**: Austria, Belgium, Bosnia and Herzegovina, Croatia, Cyprus, Czechia, Denmark, Finland, France, Georgia, Germany, Italy, Latvia, Malta, Moldova, Netherlands, Norway, Poland, Portugal, Romania, Serbia, Spain, Sweden, Switzerland, and the United Kingdom. In Norway, Oslo (NO-03) and Møre og Romsdal (NO-15) have separate ballots and inherit the former NO-0 selection and style. Zug (CH-ZG) is separate for the cantonal Alternative – die Grünen ballot. Existing maps inherit their prior CH-0 pick and style once.
- **Americas**: Antigua and Barbuda, Argentina (including Córdoba and Santiago del Estero), Bolivia, Canada (13 provinces and territories), Caribbean Netherlands (`BQ-BO`, `BQ-SE`, `BQ-SA`), Mexico, Nicaragua, Saint Kitts and Nevis, Trinidad and Tobago, and the United States (50 states + Washington, DC).
- **Asia**: Bangladesh, China, India (36 states and union territories), Indonesia (`ID-AC` Aceh, where local parties contest elections, and `ID-0` for the rest), Iran, Iraq (`IQ-KR` Kurdistan Region), Japan, Malaysia, Pakistan, Palestine, the Philippines, Syria, Tajikistan, and Yemen.
- **Africa**: Algeria, Ethiopia, Mauritius, São Tomé and Príncipe (`ST-P` Príncipe, which elects its own regional assembly, and `ST-0` São Tomé), Somalia, South Africa, and Sudan.
- **Oceania**: Australia (six states and two mainland territories) and Papua New Guinea (`PG-NSB` Bougainville).

Sweden uses eleven county boundaries and one group for the remaining counties. Run `node scripts/build-geography.mjs --swedish-counties <nuts3.json>` with the pinned Eurostat NUTS 3 input. Regional choices follow documented party coverage. Skåne is an approximation for Malmölistan, which contests Malmö municipality. Uppsala includes the Liberalt Initiativ list in that county. Separate initiatives in Habo and Ulricehamn are visible in the election results. The Sámi Parliament remains independent of county selections.

Prioritize distinct national legislative candidacies, self-government or independence movements and separate ballots. Merge adjacent units with the same choices. Municipal lists alone do not justify adding boundaries.

**Map detail** selects which countries show their regions. **Map settings → Regional borders** controls the lines drawn between them. New maps start with **All subdivisions**. **National contests & self-rule** can hide differences limited to lower-priority lists on unfilled areas. **Selection changes only** emphasizes differences in picks. Changing these lines preserves party eligibility and saved choices.

The UK uses GB-CON for Cornwall with the Isles of Scilly, GB-YKS for Yorkshire, GB-NE for North East England and GB-ENG for the remainder of England. France separates FR-6AE and FR-44 from the remainder of Grand Est and Pays de la Loire. Italy replaces IT-32 with IT-BZ and IT-TN. The Netherlands separates Groningen (NL-GR), Drenthe (NL-DR), Zeeland (NL-ZE) and North Brabant (NL-NB), whose provincial parties belong to Independent Politics Netherlands; existing maps keep the NL-0 pick there. See [regional evidence and approximations](../COVERAGE.md#regional-parties-and-borders-17-december-2026).

## Geographic modes and territorial conventions

**National** uses country-level assignments. **Regional** shows supported subdivisions, and **Custom** lets you choose which countries to subdivide. Regional overrides remain saved when a map returns to National mode. Most subdivisions inherit their parent country's selection until given a regional assignment.

- Separate-ballot territories — Greenland (`DK-GL`), Faroe Islands (`DK-FO`), Åland (`FI-AX`), Northern Cyprus (`CY-NC`), Transnistria (`MD-PMR`), Abkhazia (`GE-AB`), South Ossetia (`GE-OS`), Bougainville (`PG-NSB`), Bonaire (`BQ-BO`), Sint Eustatius (`BQ-SE`), and Saba (`BQ-SA`) — maintain independent party systems and do not inherit parent-country selections.
- The map uses ISO 3166-1 alpha-2 territory IDs and ISO 3166-2 region IDs where available, alongside project conventions such as `XK`, `CY-NC`, `MD-PMR`, `GE-AB`, `GE-OS`, `PG-NSB`, and `INT` (for borderless worldwide organizations selectable in any territory).
- Wallonia and the German-speaking Community divide the same regional area for selection purposes in Belgium.
- Microstate markers supplement small territories that are difficult to click at default zoom; the territory list provides direct search and selection for every territory.

Boundaries are generalized and reflect the source datasets and editor conventions. They carry no position on diplomatic recognition and do not describe current military control.

## Overlapping parliaments

Some parliaments represent a people or community inside a country, not one of its regions. They are optional layers, off by default, drawn in stripes so the national or regional pick beneath stays visible. A layer never inherits a party, never changes ordinary picks and does not count as a region. There are 57 layers in Belgium, Finland, Hungary, India, Norway, Serbia, Spain and Sweden; `web/assemblies.js` defines them and [COVERAGE.md](../COVERAGE.md#overlapping-parliaments-23-december-2026) lists results and gaps. Most areas are approximations, explained in each layer's note.

Layers may share land. The build records which ones do in `overlaps`; those are drawn only once picked, in alternating stripes, so empty outlines never pile up.

To add another:

1. Add an entry to `web/assemblies.js` with its ID, country, name, `areas`, note and source. An area is an ISO 3166-2 code, a region ID of the country, or `<ISO3>:<name>` for a geoBoundaries unit.
2. Run `node scripts/build-geography.mjs --party-regions <admin1_10m.json> <IND_ADM2.json> <ESP_ADM3.json>` with the Natural Earth 1:10 million file and the geoBoundaries files listed below.
3. Give its own parties `regions: ["<ID>"]`. A nationwide party that also contests it keeps its scope and gets `assemblies: ["<ID>"]`.
4. Record seats with `chamber` equal to the layer name, and results with `assembly: "<ID>"`, so they stay apart from national ones.

Use a separate-ballot territory instead when the parliament governs its own territory, such as Åland.

## Sources and regeneration

- Natural Earth 1:50 million release 5.1.2 supplies global national outlines, subunits, disputed-area inputs, microstate locations, and administrative boundaries. [Natural Earth terms](https://www.naturalearthdata.com/about/terms-of-use/)
- Gibraltar keeps the 1:50 million selection point and uses the public-domain [Natural Earth 5.1.2 1:10 million administrative layer](https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_10m_admin_1_states_provinces.geojson) for its land outline (`adm0_a3=GIB`). To refresh just this polygon, run `node scripts/build-geography.mjs --gibraltar <admin1_10m.geojson>` using that source.
- Eurostat/GISCO NUTS 2024 at 1:20 million supplies European regional shapes (including Belgium, France, Germany, Italy, Poland, Portugal, Spain, and others). The UK uses NUTS 2016 at the same scale. Selected NUTS polygons are dissolved into national outlines so edges align cleanly across geographic modes. © EuroGeographics for the administrative boundaries. [GISCO terms](https://ec.europa.eu/eurostat/web/gisco/geodata/statistical-units)
- [geoBoundaries](https://www.geoboundaries.org) supplies two sets for overlapping parliaments: Indian districts (IND ADM2, 2021, Pathways Data from lgdirectory.gov.in, [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)) and Spanish municipalities (ESP ADM3, 2018, IGN Spain, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). The Indian council layers in `data/geography.json` derive from the ODbL set and stay under that license.

To refresh only the Dutch regions, run `node scripts/build-geography.mjs --dutch-provinces <nuts3.json>`.

Run `node scripts/build-geography.mjs` to retrieve the pinned source versions and write `data/geography.json`. To regenerate offline, pass the path to one JSON object with the downloaded source documents under `countries`, `subunits`, `tiny`, `disputed`, `admin1`, `admin1_10m`, `osm_iq_krg`, `uk2016`, `nuts1`, `nuts2`, and `nuts3`. See [data maintenance](data-maintenance.md) for the party data and verification steps that accompany new map coverage.
