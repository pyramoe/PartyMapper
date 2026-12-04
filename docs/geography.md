# Geographic coverage

The bundled map is transatlantic. Worldwide coverage is the long-term goal. Each release can expand the selectable map and party catalog independently, so the presence of a boundary alone says little about available party data. Neighbouring land can also appear as unselectable map context.

## Current inventory

The 4 December 2026 geography snapshot has **91 country-level entries** and **152 nested region shapes**. The first count includes dependencies, and the second includes separate-ballot territories and mainland carrier shapes used to connect regional rendering with national selections.

| Dataset group | Country-level entries | Nested shapes | Regional detail |
| --- | ---: | ---: | --- |
| Europe | 55 | 85 | Belgium, Cyprus, Denmark, Finland, France, Germany, Italy, Moldova, Spain, and the United Kingdom |
| North America | 36 | 67 | Canada's 13 provinces and territories, the 50 US states plus Washington, DC, and the three islands of the Caribbean Netherlands |

The North America view includes Canada, the US, Mexico, the 13 sovereign Caribbean countries, Caribbean and North Atlantic dependencies, Belize, Costa Rica, and Panama. It also shows Greenland, which is stored under Denmark and counted in the Europe group above. The **All** view combines the current map areas. The definitive list of bundled entries is in [the geography snapshot](../data/geography.json).

## Geographic modes and territorial conventions

**National** uses country-level assignments. **Regional** shows supported subdivisions, and **Custom** lets you choose which countries to subdivide. Regional overrides remain saved when a map returns to National mode. Most subdivisions can inherit their parent country's selection until given a regional assignment.

- Greenland (`DK-GL`), the Faroe Islands (`DK-FO`), Åland (`FI-AX`), Northern Cyprus (`CY-NC`), Transnistria (`MD-PMR`), Bonaire (`BQ-BO`), Sint Eustatius (`BQ-SE`), and Saba (`BQ-SA`) have separate selections and do not inherit mainland party choices. Their nested geometry keeps them connected to the appropriate map view and preserves their own ballot eligibility.
- The map uses ISO alpha-2 territory IDs and ISO 3166-2 region IDs where available. `XK`, `CY-NC`, and `MD-PMR` are project conventions. Kosovo is a country-level selection.
- Wallonia and the German-speaking Community divide the same regional area for selection purposes. This is a mutually exclusive display convention for a community within Wallonia.
- Map windows clip parts of some countries. Russia and Kazakhstan extend beyond the Europe view, and microstate markers supplement boundaries that are difficult to click at default zoom. The territory list gives another way to select them.

Boundaries are generalized and reflect the source datasets and editor conventions. They carry no position on diplomatic recognition and do not describe current military control.

## Sources and regeneration

- Natural Earth 1:50 million release 5.1.2 supplies national outlines, subunits, disputed-area inputs, microstate locations, and North American administrative boundaries used in the map. [Natural Earth terms](https://www.naturalearthdata.com/about/terms-of-use/)
- Eurostat/GISCO NUTS 2024 at 1:20 million supplies German states, metropolitan French regions, Italian regions, Spanish autonomous communities, and Belgian regional shapes. The Canary Islands and UK regions use Natural Earth. Selected NUTS polygons are dissolved into national outlines so the edges line up across geographic modes. © EuroGeographics for the administrative boundaries. [GISCO terms](https://ec.europa.eu/eurostat/web/gisco/geodata/statistical-units)

Run `node scripts/build-geography.mjs` to retrieve the pinned source versions and write `data/geography.json`. To regenerate offline, pass the path to one JSON object with the downloaded source documents under `countries`, `subunits`, `tiny`, `disputed`, `admin1`, `nuts1`, `nuts2`, and `nuts3`. The output records the source URLs. The editor uses the resulting local snapshot in ordinary use. See [data maintenance](data-maintenance.md) for the party data and verification steps that accompany new map coverage.
