# Party database and evidence

[Home](../README.md) · [Editor guide](editor.md) · [Data maintenance](data-maintenance.md) · [Coverage history](../COVERAGE.md)

Use the party list when choosing a party for an area. Open **Party database** to ask questions across the catalog, inspect the sources for a single claim or manage records in your browser workspace.

## Choose a collection

Use the collection menu in the full-screen table. A row represents a different thing in each collection.

| Collection | What a row represents |
| --- | --- |
| **Parties** | An assembled party or organization, plus any review candidate whose ID does not already resolve in the catalog |
| **Election results**, **Representation**, **Party sources** | One result, chamber entry or source observation per row, linked by party ID |
| **Parliaments**, **Legislators**, **Rosters**, **Organizations** | Chambers, people, membership lists and the structures linking groups to their hosts |
| **Internationals** | An organization, its aliases, sources, status and counts of linked party profiles and unverified labels |
| **International affiliations** | One party and one international, with the roles, periods and evidence recorded for that pair |
| **Other international affiliates** | Youth organizations, institutes, regional federations and other directory entries without a separate party profile |
| **International roster audit** | Source entries for 79 reviewed internationals, including names, roles, references and the destination of each entry |
| **Ideology evidence** | Research behind ideological labels and relationships |
| **PPDB**, **European profiles**, **Ruling list** | Directory profiles, researched attributes and recorded government observations |
| **Logo records** | Local artwork, variants and attribution where recorded |
| **Imported parties**, **Curated parties**, **Review queue** | Separate inputs to catalog assembly. A row can supplement or redirect to another identity. |
| **Country geography**, **Map context** | Country records, nested areas and supporting map information |
| **Saved maps**, **Local parties**, **Local edits**, **Workspace** | The maps, custom records, changes and other state in this browser profile |

Select a row to inspect the full record, including nested fields. In **Parties**, use **Open profile** to see the party detail view. **Manage parties** opens the editor and review controls.

### Check an international affiliation

In **International affiliations**, search for `Daesh af-isisk` to see the Khorasan connection. Open the row and inspect **Observations** for its source and date. Search for `Cominform fr-pcf` for an archived example. Filter **Evidence** by **Unverified label** to find cases where the source checked could not confirm the link. Choose **Uncertain** for reports that still need confirmation or **Indirect** for a link through another organization or person. Where available, **Earlier review** preserves the previous reason and source. A blank period means the roster did not supply a separate period field. Check the original role for dates.

Search **Other international affiliates** for a name such as `Alliance Youth`. Inspect the role and source to distinguish membership from a directory contact. These entries do not create ballot choices. For a full roster comparison, check both affiliation tables. A group with its own party profile appears in **International affiliations**.

The **Artwork** column in **Internationals**, **International affiliations** and **Other international affiliates** shows the local image or initials. Filter that column for `Monogram` to find missing images. The affiliation view shows the linked party’s image and profile fields. Open a row to inspect the evidence and sources. A directory contact may be a social page. Reported membership figures can be historical or undated.

In **International roster audit**, search for `AFF-03512` to see the historical Australian party, `AFF-02042` for a Canadian assembly delegation or `AFF-03721` for a source limitation. The [review notes](international-roster-review.md) explain the scope and counts for each organization.

**Linked parties** counts distinct catalog profiles with a recorded connection. It includes former members, parliamentary delegations, observers, disputed links and unverified labels. Several territorial profiles may describe the same organization. **Labels only** counts the subset without roster or relationship evidence. A sourced observation can still leave membership uncertain. Check **Founding note** in **Internationals** for date qualifications. In **Internationals**, the Islamic State and Al-Qaeda records also list branches and networks outside the map catalog under **External branches**. These entries do not add selectable parties.

## Search, sort and filter

- **Search** accepts several terms. Each term must match somewhere in the search text. Case and diacritics are folded. In **Parties**, the search covers names, abbreviations, aliases, former names, IDs, country, Wikidata ID, position, status, ideologies and affiliations. Use a field filter for a value such as a membership count. Other collections search their underlying records.
- **Columns** lets you find, show, hide and reorder fields. A field can appear even if few rows contain it. Nested fields use a slash, as in **Membership / Count**.
- **Filters → + Add filter** adds a condition. Choose **Match all** for an intersection or **Match any** for alternatives. Search still applies to the filtered result. Filters can apply to hidden columns. **Clear filters** removes conditions.
- **Sort** by clicking a heading. Successive clicks cycle through ascending, descending and unsorted. Shift-click another heading to break ties. Small numbers show the priority of the sort keys. Missing values sort last.
- **Reset** returns the selected collection to its initial layout and query. Each collection remembers its own settings while the page remains loaded. A reload starts with the defaults.

Text filters include **contains**, **equals**, **starts with** and their alternatives. For a list such as ideologies, an equality test can match one member of the list. Numeric comparisons use numeric values. **Is empty** and **has a value** distinguish missing data from a recorded zero.

### Example 1 — Compare reported membership

1. Open **Parties**. In **Columns**, show **Country**, **Status**, **Membership / Count** and **Membership / Date**.
2. In **Filters**, choose **Match all**. Set **Status** to **equals** `active` and **Membership / Count** to **has a value**.
3. Click **Country** once. Shift-click **Membership / Count** twice for descending counts within each country.
4. Open a row. Check the reporting year, original attribution and whether the source describes an estimate, minimum, claim or precise count.

The membership review retains one dated post-2020 figure per organization where available. Dates can have different precision. A missing count means no qualifying figure was retained. A registration total, a vote count and a dues-paying membership figure measure different things. See the [research notes](../COVERAGE.md#additional-active-organization-membership-25-december-2026).

### Example 2 — Explain a difference between two seat counts

In **Parties**, add **Election**, **Election date**, **Seats won** and **Vote %** beside **Seats**. Open a party with a recorded election. Compare the fields before concluding that a value needs correction.

| Field | What to check |
| --- | --- |
| **Seats** | Linked groups in the current lower or single national chamber, with a fallback to recorded national representation. Check the chamber and date. |
| **Seats won** | Seats credited in the profile's chosen election result. A joint list may have won seats collectively. |
| **Vote %** | The vote share from that result. Compare the election name and date across parties. |
| **Representation** collection | The chamber, number, date checked and source attached to individual observations |
| **Election results** collection | All available results for the party, including ones omitted from the summary columns |

A party can gain or lose members after an election. A parliamentary group can also contain legislators from several parties. The [parliamentary data guide](parliament.md) explains how reviewed corrections and newly elected chambers are applied.

### Example 3 — Trace a profile to a source

Search **Parties** for `de-csu`. Check the native name and region codes against Bavaria (`DE-BY`). Then switch to **Party sources**, add a **Party** filter with **equals** `de-csu` and inspect the links. Use the same ID in **Election results** to inspect dates. A source supporting one field does not automatically verify every field on the profile.

For ideology, compare **Ideologies** with **Ideologies (stored)** and inspect **Ideology evidence**. Current labels can come from the party itself, independent research or a documented affiliation. Former positions and labels the party explicitly rejects need separate treatment. The [evidence rules](data-maintenance.md#other-data-updates) explain how the editor derives labels.

## Why a party is missing

1. **Check the area.** Regional parties have specific eligible codes. A separate ballot or overlapping parliament can have a different party list from its parent country.
2. **Remove filters.** Clear the search, favorites and scope filters. Search the database by native or earlier name if the abbreviation is ambiguous.
3. **Check identity.** A former ID can lead to the present record. A joint electoral list can have its own ID and results. Membership in an alliance does not make the alliance and its members interchangeable.
4. **Check status.** Archived and catalog-only profiles stay out of ordinary selection. Some historical records permit a manual pick. Banned, underground or exiled groups can have their own activity evidence. A review candidate may still await a decision.
5. **Check the rule.** An assignment by hand can be possible even when auto-fill skips the record. Worldwide organizations and defunct parties are excluded from broad automatic fills. Parliament-only rules need evidence of representation.

### How the picker orders organizations

The party picker and database table have separate ordering controls. In the picker, status and profile information affect the initial ranking. A record with no usable website, Wikipedia link or logo and just one or two distinct ideologies ranks near the end, ahead of empty profiles. Ranking ties can use reported membership, then profile completeness and name.

In **Election result** order with **Show hierarchy** enabled (the default), the picker places groups under the closest visible host in the same status tier, even when the host has a more complete profile. For example, in Sudan, `sd-gslf` appears under `sd-srf`, which appears under `sd-tasis`. Filtering out a parent can move its children under a visible ancestor. An independent ally can stand separately. A defunct group stays apart from an active parent, and a group holding territory can nest only under another group holding territory.

A family takes the position of its highest-ranked member. An exact search can promote a matching family. Uncheck **Show hierarchy** in **Sort & filter** to rank each organization separately and return only matches when searching. Other sort modes always show individual rows. **Name** orders records alphabetically within their ranking groups. **Membership** compares organizations across all groups, largest reported count first, with missing counts last.

The picker's **Election result** order can use recorded seat counts to place a party whose vote share is missing. That estimate affects ordering only. Check **Vote %** and the dated result in the database before quoting a percentage.

## Explore a parliament

Select a territory and open **Parliament**. Check the selected chamber and its source date.

- **Seats** shows the chamber breakdown. Select groups to add their seats and compare the total with the majority threshold. This arithmetic does not establish a political agreement.
- **Members** links people to party, parliamentary group and caucus records where member lists exist. Member coverage varies by chamber. An absent person or group can reflect an incomplete list.
- **Organizations** shows parliamentary groups, caucuses, factions and related organizations. A group can work in more than one party or alongside one. Uncheck **Show hierarchy** to list each organization once. Open its profile to inspect all its links. This checkbox also updates the party picker.

For an electoral alliance, compare the [coalition membership notes](coalitions.md) and [joint-list evidence](joint-lists.md). Avoid adding a list's result to the same seats already attributed to its members.

## Make local changes

Choose **Party database → Manage parties**. You can also use **Add party** in a territory's party panel. Back up the workspace before a merge or a large set of corrections.

1. Search for the organization and its former names first. Use **Edit party** for an existing identity and **Add party** for a new one.
2. Enter a native name, select the country and check **Region codes**. Leave it empty for nationwide eligibility. Use comma-separated codes such as `DE-BY` only for the areas the party covers.
3. Record aliases, dates and status as supported. Enter complete HTTP or HTTPS source addresses, one per line. A source can be written as `Label | https://example.org/source`. Check any structured election data before saving.
4. For artwork, choose an SVG, PNG, JPEG, WebP or GIF of at most 768 KiB. Raster images are limited to 16 million pixels. SVG content is sanitized. Keep source information with the image.
5. Select **Save party**. Inspect the profile, try the relevant territory and wait for **Saved locally**. Verify your work in **Local parties** or **Local edits**.

A party edit can affect multiple maps. Color and logo edits for branches with shared transnational branding can affect other branches too. For a one-map exception use **Customize territory**. A local change does not edit the repository's published files.

**Archive** hides the record from ordinary selection. Use the archived status filter and **Restore party** to make it available again where eligible. **Resolve duplicate record** lets you choose another record in the same country. **Merge into selected record** redirects matching choices across saved maps, updates favorites and archives the former record. Restoring the archived profile alone does not move those choices back. Keep the [pre-merge backup](exports-and-backups.md#move-or-restore-a-workspace).

## Understand the counts

| If you are counting… | Use |
| --- | --- |
| Main published records before merging | [Import coverage](../data/IMPORT-COVERAGE.md). The latest written rebuild counted 2,291 main profiles. |
| Source observations | [Source reconciliation](../data/SOURCE-RECONCILIATION.md). Several observations can describe a single party. |
| Combined catalog records and field gaps | [Catalog report](../data/catalog-coverage.json). Check the report's scope and the dated [coverage history](../COVERAGE.md). |
| Organizations in the assembled editor | Count unique resolved party IDs. The editor also applies affiliations, ideology evidence, chamber data and local edits. |
| IDs that a previously saved map can use | Include aliases and redirects. The compatibility check documented in the [import notes](../COVERAGE.md#party-importer-25-december-2026) checked 22,125 IDs for 18,417 organizations. |
| All rows in the **Parties** table | Include unresolved review candidates as well as assembled profiles. Local changes can affect the count. |
| Parties used on your map | [Selected parties JSON](exports-and-backups.md#choose-an-export) lists unique known selections across the saved map. |

Reports describe the inputs at the time they were written. Later research can fill a field that an earlier report flagged. Read the newest dated note for that field before treating a warning as an open issue.
