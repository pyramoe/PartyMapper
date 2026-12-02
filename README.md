# PartyMapper

**An interactive European political party map editor — create, customize, and export high-resolution political maps across Europe.**

🌐 **Live app:** [partymapper.pyramoe.com](https://partymapper.pyramoe.com) · 📄 **License:** [GNU AGPL-3.0](LICENSE) · 👤 **Author:** Moaaz Saadsson

---

## Features

- **Complete European coverage**: All European countries, microstates, dependencies, and major regional subdivisions (`BE`, `DE`, `ES`, `FR`, `GB`, `IT`), with separate-ballot autonomous and disputed territories (**Greenland**, **Faroe Islands**, **Åland**, **Northern Cyprus**, **Transnistria**) kept independent so parent national parties never bleed into them.
- **Comprehensive party catalog**: 1,850+ active European political parties with native and English names, abbreviations, aliases, ideologies, founding dates, parliamentary representation, European & international affiliations, verified party colors, and **100% local logos**.
- **Smart border-fitted logos**: Logos automatically scale to fill their territory cleanly within exact polygon borders, stay zoom-invariant, auto-adjust contrast against party colors, and rotate elongated wordmarks to fit tall or angled territories.
- **Cross-border & regional merging**: Contiguous regions sharing the same party (and transnational parties like Volt, Sinn Féin, or UK national branches across borders) merge into a single seamless area with one centered logo, while islands and exclaves avoid duplicate logos when matching the mainland.
- **Flexible map modes**:
  - **National**, **Regional**, and **Custom** (per-country subdivision) modes.
  - **Party color** and **European Parliament group** coloring.
  - **Consolidate matching regions**, custom territory colors/labels, undo/redo, keyboard shortcuts (`/` to search, `N` for next unpicked), and light/dark themes.
- **Offline-first & portable**: Maps, custom parties, and overrides are saved locally in IndexedDB. Export crisp vector **SVG** or raster **PNG / JPEG / WebP / PDF** (up to 8K, with optional transparent background), plus portable **JSON** maps and **CSV / JSON** party tables.

---

## Use Online

Open **[partymapper.pyramoe.com](https://partymapper.pyramoe.com)** directly in any modern browser — no account or server-side storage required. All maps stay in your browser's local storage.

---

## Run Locally (Offline)

PartyMapper runs completely offline on loopback (`127.0.0.1:4173`) with Node.js 22+.

### Windows
1. Install [Node.js 22+](https://nodejs.org/).
2. Run `setup.bat` once.
3. Run `start.bat` and open [http://127.0.0.1:4173](http://127.0.0.1:4173).

### macOS / Linux / Cross-platform
```bash
npm ci --ignore-scripts
npm start
```
Then open [http://127.0.0.1:4173](http://127.0.0.1:4173).

---

## Static Build (Cloudflare Pages)

To build the self-contained static bundle (HTML, JS, CSS, runtime data, referenced logos, and `_headers`) into `dist/`:

```bash
npm run build:pages
```

---

## Maintaining Data & Running Tests

- `npm test` — Run all Node.js unit tests.
- `npm run test:browser` — Run the integrated offline Chromium workflow test (set `PARTYMAPPER_BROWSER` for a custom browser path, or `PARTYMAPPER_TEST_NO_SANDBOX=1` in restricted sandboxes).
- `npm run update:parties` — Rebuild local catalog snapshots and regenerate [COVERAGE.md](COVERAGE.md), `data/import-report.json`, and [data/SOURCE-RECONCILIATION.md](data/SOURCE-RECONCILIATION.md).
- `npm run fetch:wikidata` / `npm run fetch:references` / `npm run update:logos` — Optional online data & logo refresh scripts (see [docs/wikidata.md](docs/wikidata.md), [docs/references.md](docs/references.md), [docs/logos.md](docs/logos.md), and [docs/geography.md](docs/geography.md)).
- See [WORK.md](WORK.md) for the full changelog and validation log.

---

## Copyright & License

Copyright © 2026 **Moaaz Saadsson**.

The PartyMapper source code is free software licensed under the **GNU Affero General Public License v3.0 or later (`AGPL-3.0-or-later`)** — see [LICENSE](LICENSE) for details. If you modify and host PartyMapper as a network service, you must make the corresponding source code available under the same license.

Third-party political party logos, geographic boundary datasets (Natural Earth, Eurostat/EuroGeographics NUTS), and reference metadata (Wikidata CC0, Wikipedia, PPDB, EuropePartyMap) remain subject to their respective licenses and attributions documented in `data/logo-index.json` and `docs/`.
