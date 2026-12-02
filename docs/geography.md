# Geographic coverage

PartyMapper uses local, vector boundaries for 55 country-level selectable territories and 85 region shapes across ten countries. The regional total includes four mainland shapes that inherit directly from Denmark, Finland, Cyprus and Moldova. The data intentionally combines a Europe-centered map with a Greenland inset. Geographic IDs use ISO 3166 codes wherever practical. `XK`, `CY-NC` and `MD-PMR` are internal codes for Kosovo, Northern Cyprus and Transnistria.

- National outlines, UK constituent countries, the Greenland inset and microstate point locations come from the public-domain Natural Earth 1:50 million release 5.1.2. [Natural Earth terms](https://www.naturalearthdata.com/about/terms-of-use/)
- German states, metropolitan French regions, Italian regions, Spanish autonomous communities and Belgian regional shapes use Eurostat/GISCO NUTS 2024 at 1:20 million. The Spanish Canary Islands and UK regions use Natural Earth instead. Matching NUTS polygons are dissolved into national outlines so their boundaries line up when switching map modes. © EuroGeographics for the administrative boundaries. [GISCO terms](https://ec.europa.eu/eurostat/web/gisco/geodata/statistical-units)
- Belgian Wallonia and the German-speaking Community divide the same regional area for selection purposes. This is a mutually exclusive display convention for a community within Wallonia.

## Territorial convention

The map follows Natural Earth’s default outlines where GISCO regional data does not supply the outline. Kosovo is a country-level selection. Northern Cyprus and Transnistria can be selected in regional mode for Cyprus and Moldova. National mode groups the Danish, Greenlandic and Faroese territories together and includes Åland with Finland. Transnistria appears over the Moldovan national geometry when subdivisions are enabled. Disputed regions are outlined with dashes in regional mode. These choices do not represent diplomatic recognition. The downloaded sources generalize borders and do not provide a current map of military control.

Outside-European portions of national polygons are clipped to the Europe-centered map window. Russia and Kazakhstan continue beyond that extent. Greenland uses an inset. Microstate markers supplement boundaries that would be difficult to click at default zoom. Political parties can be selected from the territory list as well as on the map.

## Regenerating the snapshot

Run `node scripts/build-geography.mjs` to retrieve the pinned source versions and generate `data/geography.json`. To regenerate from existing downloads offline, pass the path to one JSON object that contains the seven source documents under `countries`, `subunits`, `tiny`, `disputed`, `nuts1`, `nuts2` and `nuts3`. The output contains each pinned source URL. Ordinary use reads only the resulting local snapshot.