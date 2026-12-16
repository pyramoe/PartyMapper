# Logo artwork and map presentation

PartyMapper keeps source artwork separate from its display treatment. The logo updater prefers genuine SVG originals from documented Commons sources, validates the license evidence, and sanitizes static SVG shapes, attributes and simple stylesheets. Unsupported SVG features fall back to a raster thumbnail. No fictional or unrelated replacement logos are generated.

## Reference behavior

The live [EuropePartyMap](https://europepartymap.app/) was inspected on 2 December 2026 after the user identified it as the desired reference. Its rendered map places unframed logos directly over party-colored territories. Its publicly accessible `app.js` and `logo-tweaks.js` describe separate original/sidebar and processed/map assets, background removal, color replacement, retained secondary colors, cropping and territory-dependent sizing. Source files were read as text for reference; no code was executed or incorporated into PartyMapper.

PartyMapper implements that presentation independently: map artwork has no default tile behind it, and an interior placement search fits logos to the principal landmass. Logos grow with the map while zooming. Existing collision handling still prioritizes active regions and explicit regional choices. Abbreviations are used when no logo exists; showing them beneath existing logos is optional. The map's neutral sea/canvas settings are independent of party colors.

## Originals and variants

- `data/logo-index.json` records local assets, attribution, author/license metadata, retrieval time and hashes. Previous raster assets remain available as variants when upgraded.
- The hosted build packages artwork referenced by the local index. Missing artwork uses the party abbreviation on the map. Source rights and attribution are recorded per asset as available. [Logo index](../data/logo-index.json)
- SVG source bytes are preserved under `data/logo-originals/<hash>.bin`, which the local server does not serve as an image. The rendering asset is a sanitized SVG with its own hash. External DTD declarations without internal subsets are removed without fetching them; entity declarations remain rejected.
- Imported and uploaded SVGs share an allowlist sanitizer. Scripts, event handlers, external references and unsupported elements cannot enter the rendering asset. Simple static class/ID styles are flattened into attributes so their colors survive sanitization.
- SVG is preferred among default variants. An explicitly chosen variant or a pinned primary asset can use raster artwork.

## Contrast and backgrounds

Thumbnails and map markers share automatic color and background treatment. The renderer removes recognizable full-canvas white or matching-color SVG rectangles and flat raster backgrounds connected to the border. Enclosed white artwork is preserved. Artwork with poor contrast can be adapted to white or black. Map markers can use a prepared variant when the underlying artwork and party fill match.

The selector and editor preview default to a party-colored tile, with readable monochrome treatment where appropriate. Existing explicit transparent/custom background settings are honored. The editor offers **Automatic**, **Original colors**, **White** and **Black**, plus **Party color**, **Transparent** and **Custom color** background choices. A custom map-logo background is drawn only when explicitly selected. Unknown party colors continue to use the application's existing fallback palette rather than being presented as verified colors.

SVG display derivatives retain vector paths; raster originals produce raster derivatives. Exports wait for pending logo processing and embed the same display artwork shown on the map. Font/rendering support remains viewer-dependent. Complex baked-in backgrounds, unusual SVG geometry or artist-specific cropping can need manual review; the automatic treatment is not a universal substitute for per-party artwork curation. White/black overrides work best with transparent artwork. Original colors restores unprocessed appearance.

## Updating

Run `npm run fetch:europe-party-map` for direct reference artwork. This importer stores separate catalog and prepared map files when both are published. It retains an existing SVG primary when the reference provides a raster. Explicit custom logo or contrast choices override the prepared map file. Source URLs and hashes are recorded in the index.

Run `npm run update:logos` to check the bundled worldwide catalog. Missing artwork, generic monograms and raster assets with documented SVG sources are eligible for updates. Use `--limit=NUMBER` to bound work or `--refresh` for a broader refresh. Verified pinned files remain in place. Failed or unsupported downloads retain existing assets and are recorded in the report. Logo acquisition does not verify party activity or change party IDs and map selections.

Safe XML parsing in the updater uses `@xmldom/xmldom` 0.9.12, MIT licensed; its [license notice](licenses/xmldom.txt) is preserved. Install the pinned dependency with `npm ci --ignore-scripts` or Windows setup. Ordinary browser use remains local and offline.
