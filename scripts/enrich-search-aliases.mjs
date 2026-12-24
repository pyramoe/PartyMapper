import { readFileSync, writeFileSync } from 'node:fs';
import { normalizeSearch } from '../web/parties.js';

// Only use the bundled CC0 snapshot. Search aliases do not establish activity.
const snapshot = readFileSync('data/wikidata-snapshot.jsonl', 'utf8').trim().split(/\r?\n/).map(line => JSON.parse(line));
const key = p => p.country + ':' + p.qid;
const entities = Object.groupBy(snapshot, key);
const files = ['parties', 'territory-parties', 'north-america-parties', 'world-parties', 'curated-left', 'listed-parties'];
const catalogs = files.map(name => {
  const path = 'data/' + name + '.json';
  return { path, rows: JSON.parse(readFileSync(path, 'utf8')) };
});
const byEntity = Object.groupBy(catalogs.flatMap(c => c.rows), key);
const names = p => [p.nativeName, p.englishName].filter(Boolean).map(normalizeSearch);
let changed = 0, added = 0;
for (const {path, rows} of catalogs) {
  let dirty = false;
  for (const p of rows) {
    if (!p.qid || p.distinctOrganization || p.mergedInto || p.supplementOf || byEntity[key(p)].length !== 1) continue;
    const matches = entities[key(p)];
    if (matches?.length !== 1) continue;
    const [entity] = matches;
    if (entity.dissolved || entity.license?.name !== 'CC0-1.0' || !entity.revision ||
        !names(entity).some(name => name.length >= 5 && names(p).includes(name))) continue;
    const seen = new Set([...names(p), ...[p.abbreviation, ...(p.aliases ?? []), ...(p.formerNames ?? [])].map(normalizeSearch)]);
    const aliases = [];
    for (const alias of entity.aliases ?? []) {
      const normalized = normalizeSearch(alias);
      if (normalized.length < 3 || seen.has(normalized) || /[<>\r\n]|https?:/i.test(alias)) continue;
      seen.add(normalized);
      aliases.push(alias);
    }
    if (!aliases.length) continue;
    p.aliases = [...(p.aliases ?? []), ...aliases];
    const url = entity.sourceUrl + '?oldid=' + entity.revision;
    p.sources ??= [];
    if (!p.sources.some(s => s.url === url)) p.sources.push({ label: 'Wikidata aliases (CC0)', url });
    dirty = true;
    changed++;
    added += aliases.length;
  }
  if (dirty) writeFileSync(path, JSON.stringify(rows, null, 2) + '\n');
}
console.log('Added %d search aliases to %d records.', added, changed);
