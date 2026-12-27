# Logo artwork and map presentation

PartyMapper keeps source artwork separate from its display treatment. The logo updater prefers genuine SVG originals from documented Commons sources, validates the license evidence, and sanitizes static SVG shapes, attributes and simple stylesheets. Unsupported SVG features fall back to a raster thumbnail. No fictional or unrelated replacement logos are generated.

## Reference behavior

The live [EuropePartyMap](https://europepartymap.app/) was inspected on 2 December 2026 after the user identified it as the desired reference. Its rendered map places unframed logos directly over party-colored territories. Its publicly accessible `app.js` and `logo-tweaks.js` describe separate original/sidebar and processed/map assets, background removal, color replacement, retained secondary colors, cropping and territory-dependent sizing. Source files were read as text for reference; no code was executed or incorporated into PartyMapper.

PartyMapper implements that presentation independently: map artwork has no default tile behind it, and an interior placement search fits logos to the principal landmass. Logos grow with the map while zooming. Existing collision handling still prioritizes active regions and explicit regional choices. Initials are used when no logo exists; showing them beneath existing logos is optional. The map's neutral sea/canvas settings are independent of party colors.

## Originals and variants

- `data/logo-index.json` records local assets, attribution, author/license metadata, retrieval time and hashes. Previous raster assets remain available as variants when upgraded.
- The hosted build packages artwork referenced by the local index. Missing artwork uses the party abbreviation on the map. Source rights and attribution are recorded per asset as available. [Logo index](../data/logo-index.json)
- SVG source bytes are preserved under `data/logo-originals/<hash>.bin`, which the local server does not serve as an image. The rendering asset is a sanitized SVG with its own hash. External DTD declarations without internal subsets are removed without fetching them; entity declarations remain rejected.
- Imported and uploaded SVGs share an allowlist sanitizer. Scripts, event handlers, external references and unsupported elements cannot enter the rendering asset. Simple static class/ID styles are flattened into attributes so their colors survive sanitization.
- SVG is preferred among default variants. An explicitly chosen variant or a pinned primary asset can use raster artwork.

## Parties without a logo

For a party without artwork the editor uses its abbreviation, then documented ballot letters, then initials. Israeli ballot letters refer to a particular election recorded in the profile. They are text and do not count as artwork. The index keeps a drawn stand-in for these records (a monogram or a name card with evidence beginning "Generated" or "Unofficial", credited to PartyMapper), but `isStandInLogo` in `web/logo-style.js` holds it back from the map, party list and quiz. Published PPDB artwork replaces a stand-in. A record that once held another organization's image keeps it under `previousArtwork` and has no logo.

## Index format

`node scripts/normalize-logo-index.mjs` brings every record to one form. Files are named by the SHA-256 of their bytes and are SVG, PNG, JPG or WebP; a GIF is stored as a PNG of its first frame, with the original's hash. Every record has the same fields: `logo`, `sha256`, `format`, `sanitized`, `logoSource` (the page that shows or documents the file), `author`, `license`, `licenseUrl`, `evidence`, `acquiredAt` and `logoVariants`. A field nobody recorded is null. Run it after adding logos. It needs ImageMagick only when a GIF was added.

## Contrast and backgrounds

Catalog and quiz thumbnails keep the original colors by default. A sample of visible pixels helps select a party-colored, white or dark background. Generated placeholders give way to live abbreviations or initials. The quiz skips placeholders and known generic symbols.

Map markers can use prepared artwork. Automatic treatment removes recognizable full-canvas white or matching-color SVG rectangles and flat raster backgrounds connected to the border. Enclosed white artwork is preserved. Low-contrast marks can receive contrasting ink or an outline that follows the visible edges. Solid flags keep their field color and a contrasting border.

The editor offers **Automatic**, **Original colors**, **White** and **Black**, plus **Party color**, **Transparent** and **Custom color** background choices. A custom map-logo background is drawn only when explicitly selected. Unknown colors use the fallback palette.

SVG display derivatives retain vector paths; raster originals produce raster derivatives. Exports wait for pending logo processing and embed the same display artwork shown on the map. Font/rendering support remains viewer-dependent. Complex baked-in backgrounds, unusual SVG geometry or artist-specific cropping can need manual review; the automatic treatment is not a universal substitute for per-party artwork curation. White/black overrides work best with transparent artwork. Original colors restores unprocessed appearance.

## Updating

Run `node scripts/reconcile-brand-colors.mjs` to preview matches. Add `--write` to save. This requires local Wikidata profiles in `data/wikidata-cache/profiles` and the 2 December 2026 snapshot of [Wikipedia party colors](https://en.wikipedia.org/wiki/Module:Political_party) at `data/reference-inspection/wikipedia-party-colors.json` with source, license, capturedAt and a full dictionary keyed by exact article title. These caches are optional for ordinary use. The [color report](../data/party-color-sources.json) includes the old values and Wikidata identity revisions. A repeated palette value is only a candidate for replacement.

Run `node scripts/upgrade-brand-assets.mjs --discover` to find Wikimedia candidates for generated marks. Review `data/reference-cache/brand-candidates.json` for misleading or generic symbols before using `--apply`. These maintenance commands need network access. The app uses local files.

Run `npm run fetch:europe-party-map` for direct reference artwork. This importer stores separate catalog and prepared map files when both are published. It retains an existing SVG primary when the reference provides a raster. Explicit custom logo or contrast choices override the prepared map file. Source URLs and hashes are recorded in the index.

Run `npm run update:logos` to check the bundled worldwide catalog. Missing artwork, generic monograms and raster assets with documented SVG sources are eligible for updates. Use `--limit=NUMBER` to bound work or `--refresh` for a broader refresh. Verified pinned files remain in place. Failed or unsupported downloads retain existing assets and are recorded in the report. Logo acquisition does not verify party activity or change party IDs and map selections.

Safe XML parsing in the updater uses `@xmldom/xmldom` 0.9.12, MIT licensed; its [license notice](licenses/xmldom.txt) is preserved. Install the pinned dependency with `npm ci --ignore-scripts` or Windows setup. Ordinary browser use remains local and offline.
