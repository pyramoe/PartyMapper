# Geographic coverage

The map offers **World**, **Europe**, **North America**, **Latin America**, **Africa**, **Asia**, **Oceania** and **MENA**. Switching views preserves selections, including those outside the current view. For a practical walkthrough, see [choosing an area](editor.md#choose-the-area-you-mean) and [reading territory exports](exports-and-backups.md#read-a-territory-table).

The editor applies the [same geographic filters](../web/state.js) to the map and its territory list. North America also exposes Greenland through its independent selection `DK-GL`. Latin America includes Mexico, Central America, the Caribbean and South America. A territory shared by two views keeps one selection. Adding the sizes of all views would count it twice.

Africa includes Réunion, Mayotte and Saint Helena. Asia shares Russia, Kazakhstan, Turkey, Cyprus, Armenia, Azerbaijan and Georgia with Europe. Oceania includes the Pacific dependencies. Asia and Oceania wrap longitudes across the date line.

MENA covers the Arab world including Comoros, the Horn of Africa (Djibouti, Eritrea, Ethiopia, Somalia and Somaliland), Western Sahara, Israel, Cyprus, Turkey, Iran and the South Caucasus (Armenia, Azerbaijan and Georgia). Russia has no separate North Caucasus geometry, so it stays outside MENA.

## Current inventory

The bundled map has **238 country-level entries**. The same **58** countries and territories with regional choices now have **1,052** individual regions. All other entries remain national. The [regional tests](../tests/regional.test.mjs) list the counts by country.

The editor uses states, provinces, counties or equivalent units at each country's established scale. For example, Sweden has 21 counties, Austria has nine states and Japan has 47 prefectures. England uses Eurostat regions with finer divisions around Cornwall and Yorkshire. In France, departments fill out Grand Est, Pays de la Loire, Occitanie and Nouvelle-Aquitaine around the existing regional ballots. Island pairs such as São Tomé and Príncipe keep their island boundaries.

Opening an older map carries a grouped area's choices, style and national scope to its successors. An existing individual choice takes precedence. The [migration table](../web/region-splits.js) also expands the catalog's former party areas. Separate ballots and optional parliaments stay independent.

**Map detail** selects which countries show their regions. **Map settings → Regional borders** controls the lines drawn between them. New maps start with **All subdivisions**. **National contests & self-rule** can hide differences limited to lower-priority lists on unfilled areas. **Selection changes only** emphasizes differences in picks. Changing these lines preserves party eligibility and saved choices.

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

### Rebuild the individual regions

Use the [schema 6 geography](https://raw.githubusercontent.com/pyramoe/PartyMapper/c3047aa8222db5c017edcff67ba7787e904e8103/data/geography.json) as the base to preserve the earlier manual corrections, island insets and overlapping parliaments. Save the pinned Natural Earth 10m administrative layer as admin.geojson. In a folder named by PM_BOUNDARIES (defaults to the system temporary directory), save the base file's sources.nuts3 and sources.uk2016 as pm-nuts3.json and pm-uk2016.json, plus the inputs below. Run the following from the repository root after installing development dependencies.

```sh
node scripts/build-geography.mjs --all-regions base.json admin.geojson
```

This writes geography.json and region-splits.js together. TopoJSON joins shared edges before simplification. These files are bundled for offline use. The old partial refresh commands build earlier grouped layouts and should only be used to prepare a base.

- [pm-IDN38.geojson](https://raw.githubusercontent.com/denyherianto/indonesia-geojson-topojson-maps-with-38-provinces/80aa4a90ac7eef5136eaa2b551b6aa5d198be27d/GeoJSON/indonesia-38-provinces.geojson) © Deny Herianto, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Simplified and relabelled.
- [pm-other-DZA.geojson](https://raw.githubusercontent.com/namrouche993/algeria-wilayas-geojson/ca64d02ad28fae074b8d8dfa242763606641db78/v58/algeria-cities.geojson) covers 58 wilayas under the [MIT license](algeria-license.txt).
- [pm-other-ETH.geojson](https://raw.githubusercontent.com/HabtamuTesafaye/ethiopia-geo-boundaries/45a50a41114d664074eaf416b1af6c5fbc9fe56e/geojson/eth-adm1-hdx.json) from [HDX Ethiopia](https://data.humdata.org/dataset/cod-ab-eth), CSA, regional BoFED and OCHA FISS, [CC BY 3.0 IGO](https://creativecommons.org/licenses/by/3.0/igo/). Simplified and recoded.
- geoBoundaries gbOpen supplies [pm-BGD.geojson](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/BGD/ADM1/geoBoundaries-BGD-ADM1_simplified.geojson) from Wikimedia Commons under CC0. The remaining three geoBoundaries inputs use [CC BY 3.0 IGO](https://creativecommons.org/licenses/by/3.0/igo/) with simplified boundaries and adjusted codes. [pm-IRQ2.geojson](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/IRQ/ADM2/geoBoundaries-IRQ-ADM2_simplified.geojson) from Iraq Central Statistics Office and OCHA Iraq is aggregated by governorate. [pm-other-PNG.geojson](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/PNG/ADM1/geoBoundaries-PNG-ADM1_simplified.geojson) comes from Papua New Guinea National Statistics Office and OCHA ROAP. [pm-other-SDN.geojson](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/SDN/ADM1/geoBoundaries-SDN-ADM1_simplified.geojson) comes from IMWG and OCHA ROSEA.
