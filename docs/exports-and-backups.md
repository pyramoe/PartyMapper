# Exports, sharing and recovery

[Home](../README.md) · [Editor guide](editor.md) · [Party database](party-database.md) · [Developer guide](development.md)

For a presentation, save a PNG and an editable map JSON together. For a move to a new browser or machine, use **Back up all maps**. The second choice carries workspace-wide party changes that a single-map import can leave behind.

## Choose an export

Open **Export map** for all downloads. **Copy map link** is a separate toolbar action.

| Desired result | Choose | Coverage |
| --- | --- | --- |
| An image for slides or sharing | **PNG** or **Copy PNG** | Rendered map, including the legend if enabled |
| Scalable outlines and lettering | **SVG** | Vector geometry and text, plus embedded artwork |
| A compressed image or print file | **JPEG**, **WebP** or **PDF** | One image, or one PDF page containing a JPEG |
| A spreadsheet of places and picks | **Territories CSV** | Areas in the current geographic view and detail level |
| Geography and selections for a program | **Territories JSON** | The same area records, with named fields |
| A table for a report or issue | **Markdown table** | Short display names, status, area IDs and custom labels |
| The organizations used in a scenario | **Selected parties CSV** or **Selected parties JSON** | Unique known parties selected anywhere on the saved map |
| A map someone can keep editing | **Save map JSON** | One map and its selected party records |
| All saved work in this browser workspace | **Back up all maps** | Maps, favorites, custom parties and party edits |
| A quick snapshot for someone using the same site | **Copy map link** | Map configuration and IDs encoded in a link |

**Import JSON** opens map files and workspace backups. Territory and selected-party downloads are analysis files, even when their filenames end in `.json`.

## Make an image or PDF

1. Set the geographic view, detail, color mode, territory labels and legend. Search highlights and temporary selection controls stay out of the image.
2. Open **Export map → Image or PDF** and choose a file format.
3. Pick a **Canvas size** or enter whole-number dimensions from **120 to 8,192 pixels** per side. A new map starts at 1,920 × 1,440. The map remembers changes to width and height.
4. Choose transparency or image quality where offered. Download the file and inspect small territories, logo edges and the legend at the intended viewing size.

| Format | Transparent background | Image quality setting | Best use |
| --- | --- | --- | --- |
| PNG | Yes | Lossless | Slides, screenshots and crisp small labels |
| SVG | Yes | Vector | Resizing and editing borders or text. Bitmap logos retain their original resolution. |
| JPEG | No | Adjustable | Smaller opaque images |
| WebP | Yes | Adjustable | Compact images for the web |
| PDF | No | Adjustable | Printing one raster page. Use SVG for scalable geometry. |

The presets are HD (1280 × 720), Full HD (1920 × 1080), 4K (3840 × 2160), 8K (7680 × 4320), Square (1080 × 1080), Portrait (1080 × 1350) and Story (1080 × 1920). Quality choices are 75%, 85%, 95% and 100%. JPEG and PDF fill transparent areas with white. **Copy PNG** uses the chosen dimensions and always puts a PNG on the clipboard where supported.

When a large export fails, try Full HD first. Rendering needs a canvas in browser memory. If the error names a logo, inspect that record's artwork. The exporter embeds local images and rejects a remote logo URL. A local file with an attribution link can supply both the image and its source.

## Read a territory table

Use this export to answer “Which party appears in each area?” Switch the map to the region and detail level you want before downloading. Duplicate insets are omitted. Use **Skip unpicked territories** to drop blank areas. An area with a stored but unresolved ID is retained.

| Field in CSV and JSON | Meaning |
| --- | --- |
| `territoryId`, `territory` | ID and name of the displayed area |
| `countryId` | Country-level entry associated with that area |
| `selectionId` | The selection target used by that map unit. It can differ from the displayed shape's ID. |
| `partyId` | Resolved party ID where known, otherwise the stored ID if present |
| `status` | `picked` for a known choice, `unpicked` for no choice, `unresolved` for an ID the catalog cannot resolve |
| `abbreviation`, `nativeName`, `englishName` | Available party names. Missing fields can be absent in JSON or blank in CSV. |
| `customLabel` | Any label you set for the area |

A territory's `status` describes the selection. For the party's activity status, inspect its profile or selected-party record.

For example, set Germany to the SPD and Bavaria to the CSU. Export **Territories CSV** in Regional detail, then filter `countryId` to `DE`. Several rows can share `de-spd`. **Selected parties CSV** lists that party once, even if it appears in several states. A party selected in a different map region can also appear in the selected-party file.

To join files, match `partyId` in territory rows to `id` in selected-party records. Keep unmatched rows so you can investigate unresolved IDs. Names and abbreviations can change or be shared. The Markdown version is intended for reading and omits the full set of join fields.

In party CSV, lists and nested records appear as JSON text inside cells. The UTF-8 file includes a byte-order mark and quotes text. Some formula-like values have a protective leading apostrophe. Use the JSON version to retain the nested structure directly.

## Send one editable map

### By file

1. Choose **Save map JSON**. The file contains the map's name, assignments, settings, styles and selected records, including selected custom parties.
2. In the receiving editor, choose **Export map → Import JSON** or drop the file onto the window. A single map imports as a new saved map.
3. Check regional overrides, custom parties and any hidden parliamentary layers. Switch back to **World** to inspect areas outside the starting view.

PartyMapper resolves known IDs against the receiving workspace. It can bring in supported fields from a selected party that the recipient lacks. A known profile in the receiving catalog takes precedence. For a complete set of personal profile edits, use a workspace backup. For an exact visual reference alongside editable data, send an image too.

### By link

**Copy map link** places a versioned snapshot in the `#map=` fragment of the current address. Opening it adds a map to the receiving workspace. Subsequent changes to either copy are independent.

- Anyone receiving the link can read the encoded map, including its name, selections and custom labels. Review them before sharing.
- The link carries no custom party definitions or local profile edits. Use a map file if those selections need to travel.
- A link beginning with `http://127.0.0.1` points to the recipient's own computer. To move from a local installation to the hosted editor, export and import the file. You can then copy a hosted link for a map using known party IDs.
- The editor limits the encoded fragment to 120,000 characters. Messaging tools may truncate shorter links. Use a file if the link is too large or damaged.

## Move or restore a workspace

PartyMapper stores maps in IndexedDB for the current browser profile and origin. The hosted site, `http://127.0.0.1:4173`, `http://localhost:4173` and a different port have separate storage. Two browsers on the same machine can show different saved maps.

1. In the original browser and site, wait for **Saved locally**. Choose **Export map → Back up all maps**. Keep the downloaded `partymapper-backup-YYYY-MM-DD.json` somewhere separate from browser storage.
2. If the destination already has work you care about, back it up separately. Use an empty browser profile for a clean restore or for testing a backup without affecting your working maps.
3. Open the destination editor and choose **Import JSON**. Read the counts of added maps, parties, edits and skipped maps.
4. Check a named map, a regional choice, a favorite and an edited or custom party. Wait for **Saved locally** before closing the destination. Keep the original backup until you have checked the result.

### What happens when records already exist

- Maps are added. Equivalent maps can be skipped even if the internal map ID, pan or zoom differs. Two maps with the same name can coexist when their content differs.
- Favorites are combined by ID. A local custom party or local edit already present under the same ID wins. Reimporting an older backup will therefore leave an existing local edit in place.
- Map history, the temporary deleted-map restore action, game scores, theme and database table layouts are outside the backup. A backup also relies on the editor's bundled geography and reference data.
- The editor validates the backup's maps before adding them. The file import limit is **64 MiB**. A newer unsupported format needs a compatible editor.

## Recover your work

| Symptom | What to check first |
| --- | --- |
| The footer shows **Save failed** | Keep the tab open. Download the current map and, if possible, a full backup. Check that the browser permits site storage and has space, then select **Retry save**. Resizing the map preserves the warning and the adjusted view. Wait for **Saved locally** before reloading. |
| A map disappeared after switching address or browser | Return to the original browser profile, scheme, hostname and port. Export a backup there and import it at the destination. |
| You cleared a map | Use **Undo** in that map's current session. Clearing affects all views of the map. |
| You deleted a map | Use **Restore** under **Saved maps** before another deletion, reload or tab close. This can recover the last deleted map and its in-session history. |
| An imported choice is blank or unresolved | Export the territory table and inspect `partyId`. Try the source workspace's map JSON or full backup for custom records. Keep the original ID when reporting a catalog issue. |
| A JSON file will not reopen | Check whether it came from **Save map JSON** or **Back up all maps**, verify the file size and keep the original file unchanged while diagnosing. |
| Copying an image or link fails | Use a downloaded PNG or map JSON if clipboard access is unavailable. |

If site data was removed and the original profile no longer has the map, recovery depends on an exported copy or a previously shared link. Restarting the local server reloads the bundled catalog. It cannot reconstruct personal selections from repository files.

## File format examples

A minimal single-map file can use the following form. Importing it creates an editable example in Regional detail. Current exports also include selected records and other map settings.

```json
{
  "version": 1,
  "map": {
    "name": "Germany with a Bavaria override",
    "mode": "regional",
    "selections": { "DE": "de-spd", "DE-BY": "de-csu" },
    "settings": { "region": "europe" }
  }
}
```

A full backup uses `kind` equal to `partymapper-backup`, `version` equal to `1`, and fields for `createdAt`, `maps`, `favorites`, `overrides` and `custom`. The format version and the map's internal `regionSchema` serve different purposes. Keep exported migration information intact. See [map normalization](../web/state.js), [backup merging](../web/backup.js) and [file serialization](../web/export.js) for implementation details.
