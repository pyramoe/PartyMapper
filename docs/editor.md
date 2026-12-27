# Using the map editor

[Home](../README.md) · [Party database](party-database.md) · [Export and restore](exports-and-backups.md) · [Geography](geography.md)

Start with [the first-map exercise](../README.md#make-your-first-map) if you want to try one national party and one regional exception. For an existing map, choose **Duplicate** under **Saved maps** before experimenting with a new rule.

## Find your way around

On a wide screen, the left panel holds saved maps, geography controls, the territory list and **Party database**. The map is in the middle. Select an area to open its parties and current choice on the right. Expand the map to hide the side panels temporarily. Press **Esc** to bring them back.

On a phone or small tablet, switch between **Map**, **Territories** and **Parties**. **Find a territory** opens the list. Tap a result, choose a party and return to the map. Pinch to zoom, drag to pan and double-tap to zoom in. Look under **More** for tools that do not fit on the toolbar.

Use the search that fits the question.

| If you know… | Try |
| --- | --- |
| A country, region or code | **Find a territory**. Enter `ES-CT` for Catalonia or `DE-BY` for Bavaria. Press Enter for the exact or first match. |
| A party, legislator, caucus, saved map or action | **Ctrl+K** or **⌘K**. Move through results with the arrow keys. Enter opens a result. Ctrl+Enter or ⌘Enter picks a party on the map where available. |
| The area but only part of a party name | Select the area first. Search within the party list by name, abbreviation or alias. |
| A profile field or a specific source | Open **Party database**. Use [column filters](party-database.md#search-sort-and-filter) to test exact values, ranges and missing fields. |

To finish a partly filled map, switch on **Unpicked** in the territory list and use **Next unpicked**. Switch off the filter to see completed areas again.

## Choose the area you mean

Three decisions affect what you see. **Map region** chooses the part of the world. **Map detail** chooses the level of subdivision. The **selection area** above the party list identifies the place your next choice will change.

| Map detail | Display and use |
| --- | --- |
| **National** | Use country defaults. You can still choose a particular region through the dropdown or **Pick a region on the map**. |
| **Regional** | Show the supported subdivisions across the current view. An ordinary region without an override can show its national choice. |
| **Custom** | Use **Show all regions** for selected countries while leaving others at national detail. |

Changing detail keeps regional choices in the saved map. A national view can hide a difference that is still present in the regional view. Switch back to **Regional** to inspect the assignments. **Consolidate matching regions** can show a country as one area when its regions have matching choices and styles. Turn it off when you need individual territory rows.

### National choices and exceptions

1. Select the country and choose **National** above the party list. Pick a nationwide party to set a default.
2. Select one region. An inherited choice comes from the country's default. Pick another party to create an explicit override.
3. Return to **National** and change the default. Inspect the map in **Regional** detail. Ordinary regions without an override follow the new default.
4. Choose **Remove override** on a region to let it follow the national choice again. If there is no national choice, it becomes unpicked.

A strictly regional party can appear when you browse the entire country. Selecting it at that level assigns it to the regions it covers. For example, Germany's CSU applies to Bavaria, while the CDU covers the other German states. Select one eligible region first if you only want to change that region.

**Clear selection** removes the explicit choice for the selected area. **Clear map** removes picks and territory styles from the whole current map, including areas outside the view. It asks for confirmation. Use **Undo** to reverse the operation.

### Separate ballots and overlapping parliaments

Greenland and the Faroe Islands have independent choices even when shown with Denmark. They do not inherit Denmark's national party. The same principle applies to Åland and other [separate-ballot areas](geography.md#geographic-modes-and-territorial-conventions).

For a community parliament such as a Sámi Parliament, enable **Show overlapping parliaments**, select the layer and choose a party from its own list. Stripes let you see the underlying ordinary choice. Hiding the layer keeps its assignment. Its seats and results belong to that layer. Check the [layer notes](geography.md#overlapping-parliaments) before interpreting the outline as a precise boundary.

## Choose a party

**Sort & filter** narrows the choices. Depending on the area, you can filter by ideology, affiliation, political position, role, regional scope, ban history, historical status and favorites. **Nationwide parties** and **Regional parties** separate broad eligibility from restricted lists. **National contests & self-rule** helps find regional parties with national election records or autonomy and independence goals.

- Use the star to save a favorite. Favorites are shared between maps in this browser workspace.
- In **Election result** order, **Show hierarchy** is on by default. Expand a party or alliance to inspect affiliated groups. Left and right arrow keys close and open a family in the list. A group can have less profile information than its parent and still appear under it. A defunct wing stays in the historical group. [Other conditions](party-database.md#why-a-party-is-missing) can also affect which relatives appear.
- For a flat list, uncheck **Show hierarchy** under **Sort & filter**. Even members of collapsed groups get their own rows. Searching returns only matches. The browser remembers this choice for both the picker and **Parliament → Organizations**.
- Other sort modes always list organizations separately. Choose **Membership** to compare reported member counts, largest first, with missing counts last. Switch back to **Election result** to use your hierarchy setting again.
- Check the name and date as well as the abbreviation. The same initials can refer to an active party and a historical organization.
- Use **Clear filters** and clear the search field before concluding that a party is missing. For the underlying record, see [Why a party is missing](party-database.md#why-a-party-is-missing).

## Fill many territories

### Start from a rule

On a blank map, **Who governs**, **Largest parties**, **Main opposition** and **Oldest parties** fill unpicked territories in the current view. Choose the map region and detail level first. To review each proposed change, start with **Preview auto-fill** instead.

For more control, open **Auto-fill**.

1. Select **Only fill unpicked territories** to retain existing choices. An inherited national choice can already count as a pick.
2. Select **Only parties with seats in parliament** if you need national representation. This can leave more areas blank.
3. Enable **Review changes before applying**, then choose a preset or criterion. Inspect the proposed assignments. **Back** discards the preview. **Apply changes** keeps the displayed choices, including random draws.
4. Inspect the result with **Unpicked** and **Stats**. One **Undo** reverses the bulk fill.

| Rule or criterion | How to interpret the result |
| --- | --- |
| **Largest party or group** | Uses parliamentary strength where meaningful. It can fall back to the governing group where there is no clear winner or parties play little role. |
| **Governing group** and **Main opposition group** | Use recorded roles. A governing authority can be a nonparty group or faction. |
| **Runner-up**, **Third largest**, **Smallest in parliament**, **Largest coalition partner** | Depend on eligible candidates and the relevant comparison. A one-party chamber cannot supply a distinct runner-up. |
| **Most left-wing** and **Most right-wing in parliament** | Require evidence of position and a meaningful contrast among represented parties. |
| **Most members** | Uses reported membership. Compare the count, reporting date and definition in the database. Missing reports limit the comparison. |
| **Oldest party**, **Newest party**, founding period | Depend on recorded founding dates. Registration and founding dates can differ. |
| EP group, affiliation, ideology, position, role or color family | Match the chosen category. Use **Pick randomly among matches** for a different scenario where more than one candidate qualifies. |

The manual picker includes historical parties and country-specific sections of international organizations. To include worldwide organizations too, open **Sort & filter** and check **Show worldwide organizations**. This choice lasts until you reload the editor.

A missing match leaves an area without a new assignment. The EP group **color mode** is specific to Europe. The group criteria in Auto-fill and the statistics are separate controls.

### Paint only the areas you click

Check **Paint** in **Auto-fill**, choose the rule and click individual areas. A click can replace an existing pick. This is useful for applying a different rule to a small group of countries after a general fill. Press **Esc** to stop painting before selecting another area for inspection.

## Compare two scenarios

Try comparing governing groups with the largest parties.

1. Create a blank map, choose a view, fill by **Governing group** and name the map *Government*.
2. Duplicate it as *Largest*. Open **Auto-fill**, turn off **Only fill unpicked territories**, preview **Largest party or group**, and apply. Areas without a replacement can retain their earlier choice.
3. Open **Compare** on *Largest* and choose *Government*. Read each row from the current choice on the left to the other map's choice on the right.
4. Use **Highlight on map** to inspect differences. **Copy** takes the other map's choice for one row. **Fill my unpicked territories** takes only missing choices. Use **Undo** to reverse a copy.

Comparison uses the current geographic view and resolves party aliases. If both maps are internally uniform across a country's ordinary regions, the comparison can show a single country row. Copying that whole-country row replaces its ordinary regional choices. Separate ballots remain distinct. A hidden parliamentary layer contributes no visible choice on that map.

## Style and examine the map

**Map settings** controls the background and border colors, border widths, Lambert or equirectangular projection, labels, logo fitting and legend. **Customize territory** sets a label and color for one area on this map. **Use map defaults** removes those local styling choices. Edit the party profile only if you intend to change how that party appears across your workspace.

| Color mode | What it shows |
| --- | --- |
| **Party** | Each selected party's color, with any territory-specific styles |
| **EP group** | European Parliament group colors in the Europe view. Leaving Europe switches this mode back to Party. |
| **Spectrum** | Recorded political position |
| **Role** | Government and opposition roles, including [groups that hold territory](territorial-control.md) where recorded |
| **Era** | A grouping by founding period |

Use the color key or a **Stats** entry to highlight matching areas. Right-click a territory for actions including highlighting the selected party elsewhere. **Esc** clears a highlight. Highlights are temporary and stay out of exports.

**Stats** summarizes selected areas in the view. Use **Copy summary** for text. For a table that retains the geography and party IDs, choose [Territories CSV or JSON](exports-and-backups.md#read-a-territory-table). To inspect a country's actual legislature, use [Parliament](party-database.md#explore-a-parliament).

In **Era** or **Stats**, start **Play timeline** and drag the slider to a year. The timeline dims choices founded later. It does not reconstruct historical elections, borders or changes of government.

### Make a crowded map readable

- Start with **Avoid overlapping labels** and **Fit logos to territories**. Zoom in to inspect small territories. Try abbreviations if artwork competes with the boundaries.
- New maps use **All subdivisions** for regional borders. Set **Regional borders** to **Selection changes only** to emphasize changes in party or **National contests & self-rule** to simplify boundaries on unfilled areas.
- Move the legend left, right or below the map. Group it by country, ideology or affiliation. A flag and country code take less room than a full name.
- Adjacent branches of a single transnational organization can share a logo and color. The branch records still retain their own election data and eligibility.

## Play without editing the map

**Games** keeps scores in the browser. The games leave the saved map untouched.

| Game | How it works |
| --- | --- |
| **Mystery party** | A daily party shared by players on the same version. Eight guesses reveal clues and sharpen the logo. **Copy result** shares a summary without the answer. |
| **Logo quiz** | Identify a party by its artwork. |
| **Older or newer** | Compare the founding years of two parties. |
| **Find the country** | Place ten parties on a blank map of the current region. Nearby guesses can earn points. |

## Keyboard reference

Map shortcuts work outside text fields and open dialogs. On macOS, use ⌘ for the Ctrl shortcuts below.

| Keys | Action |
| --- | --- |
| **Ctrl+K** | Search territories, parties, legislators, maps and actions |
| **/** | Focus party or territory search |
| **↑ / ↓**, **Enter** | Navigate and open a search result |
| **← / →** | Close or expand a family in the party list |
| **N** | Go to the next unpicked area |
| **R** | Choose a random party for the active area |
| **Delete** or **Backspace** | Clear an explicit choice or remove the regional override |
| **+**, **−**, **0** | Zoom in, zoom out, fit the map |
| **Ctrl+Z**, **Ctrl+Shift+Z** | Undo or redo a map change |
| **Esc** | Stop painting, leave an expanded view or clear a highlight, depending on context |
| **?** | Open Help |

The editor keeps up to 100 undo steps per map during the session. For durable copies, [export a map or workspace backup](exports-and-backups.md).
