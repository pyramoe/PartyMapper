import { nameKey } from './import-parse.mjs';

function parseObjectLiteral(line) {
  const field = name => {
    const match = line.match(new RegExp('\\b' + name + ':\\s*("(?:\\\\.|[^"\\\\])*")'));
    try { return match && JSON.parse(match[1]); } catch { return null; }
  };
  const id = field('id');
  const name = field('name');
  if (!id || !name) return null;
  return { id, name, abbr: field('abbr'), color: field('color'), ep: field('ep'), wiki: field('wiki') };
}

function parseTuple(text) {
  const match = text.match(/\[\s*"([^"]+)"\s*,\s*"((?:\\.|[^"\\])*)"\s*,\s*(?:"((?:\\.|[^"\\])*)"|null)\s*,\s*(?:"((?:\\.|[^"\\])*)"|null)\s*,\s*(?:"((?:\\.|[^"\\])*)"|null)\s*,\s*(?:"((?:\\.|[^"\\])*)"|null)\s*\]/);
  if (!match) return null;
  const unescape = raw => raw == null ? null : JSON.parse('"' + raw + '"');
  return {
    id: match[1], name: unescape(match[2]), abbr: unescape(match[3]),
    wiki: unescape(match[4]), ep: match[5] ?? null, color: match[6] ?? null,
  };
}

function toRow(territory, item) {
  const title = item.wiki;
  const language = title?.match(/^([a-z][a-z-]{1,14}):(.+)$/);
  return {
    country: territory.split('-')[0],
    region: territory.includes('-') ? territory : null,
    nativeName: item.name,
    site: (language?.[1] ?? 'en').replaceAll('-', '_') + 'wiki',
    title: language?.[2] ?? title,
    territory,
    id: item.id,
    abbreviation: item.abbr ?? null,
    color: item.color ?? null,
    epGroup: item.ep ?? null,
    ...(item.logoFolder ? { logoFolder: item.logoFolder } : {}),
  };
}

export function referenceArticles(source) {
  const rows = [];
  const sharedObjects = new Map();
  const sharedTuples = new Map();
  const sharedItems = new Map();
  let territory = null;
  let inSharedObj = null;
  let inSharedArr = null;
  let inAdd = null;

  const pushItem = (target, item) => {
    if (!target || !item?.id || !item?.name) return;
    rows.push(toRow(target, item));
  };

  for (const line of source.split(/\r?\n/)) {
    // Shared object block: const UK = { ... };
    const sharedObjStart = line.match(/^\s*const\s+([A-Z_][A-Z0-9_]*)\s*=\s*\{\s*$/);
    if (sharedObjStart) { inSharedObj = sharedObjStart[1]; sharedObjects.set(inSharedObj, new Map()); territory = null; continue; }
    if (inSharedObj) {
      if (/^\s*\}\s*;/.test(line)) { inSharedObj = null; continue; }
      const prop = line.match(/^\s*([a-zA-Z0-9_]+)\s*:\s*(\{.*\})/);
      if (prop) {
        const parsed = parseObjectLiteral(prop[2]);
        if (parsed) sharedObjects.get(inSharedObj).set(prop[1], parsed);
      }
      continue;
    }

    // Shared tuple array: const baNew = [ ... ];
    const sharedArrStart = line.match(/^\s*const\s+([a-zA-Z0-9_]+)\s*=\s*\[\s*$/);
    if (sharedArrStart) { inSharedArr = sharedArrStart[1]; sharedTuples.set(inSharedArr, []); continue; }
    if (inSharedArr) {
      if (/^\s*\]\s*;/.test(line)) { inSharedArr = null; continue; }
      const tuple = parseTuple(line);
      if (tuple) sharedTuples.get(inSharedArr).push(tuple);
      continue;
    }

    // Single shared object item: const coop = { id: ... };
    const singleItem = line.match(/^\s*const\s+([a-zA-Z0-9_]+)\s*=\s*(\{\s*id:.*\})\s*;/);
    if (singleItem) {
      const parsed = parseObjectLiteral(singleItem[2]);
      if (parsed) sharedItems.set(singleItem[1], parsed);
      continue;
    }

    // Splice loop for shared item (e.g. coop into GB-ENG, GB-SCT, GB-WLS)
    const spliceLoop = line.match(/for\s*\(\s*const\s*\[\s*k\b[^\]]*\]\s*of\s*(\[.*\])\s*\).*\.splice\(.*,\s*([a-zA-Z0-9_]+)\s*\)/);
    if (spliceLoop && sharedItems.has(spliceLoop[2])) {
      const item = sharedItems.get(spliceLoop[2]);
      for (const match of spliceLoop[1].matchAll(/\["([A-Z]{2}(?:-[A-Z0-9]+)?)"/g)) pushItem(match[1], item);
      continue;
    }

    // add("TERRITORY", [ ... ])
    const addStart = line.match(/^\s*add\("([A-Z]{2}(?:-[A-Z0-9]+)?)"\s*,\s*\[(.*)$/);
    if (addStart) {
      inAdd = addStart[1];
      territory = null;
      const rest = addStart[2].replace(/\/\/.*$/, '');
      for (const match of rest.matchAll(/\[\s*"[^"]+"[^\]]*\]/g)) {
        const tuple = parseTuple(match[0]);
        if (tuple) pushItem(inAdd, tuple);
      }
      if (/\]\s*\)\s*;?\s*$/.test(rest)) inAdd = null;
      continue;
    }
    if (inAdd) {
      const spread = line.match(/^\s*\.\.\.([a-zA-Z0-9_]+)/);
      if (spread && sharedTuples.has(spread[1])) {
        for (const tuple of sharedTuples.get(spread[1])) pushItem(inAdd, tuple);
      } else {
        const tuple = parseTuple(line);
        if (tuple) pushItem(inAdd, tuple);
      }
      if (/^\s*\]\s*\)/.test(line)) inAdd = null;
      continue;
    }

    // P["TERRITORY"] = ...
    const header = line.match(/^\s*P\["([A-Z]{2}(?:-[A-Z0-9]+)?)"\]\s*=(.*)$/);
    if (header) {
      territory = header[1];
      const rhs = header[2];
      // Special rename: P["BE-BRU"] = P["BE-BRU"].map(p => p.id === "pvda" ? Object.assign({}, p, { id: "pvdabru" }) : p);
      const renameMatch = rhs.match(/p\.id\s*===\s*"([^"]+)"\s*\?.*\{\s*id:\s*"([^"]+)"\s*\}/);
      if (renameMatch) {
        const sourceRow = rows.find(r => r.country === territory.split('-')[0] && r.id === renameMatch[1]);
        if (sourceRow) rows.push({ ...sourceRow, territory, region: territory.includes('-') ? territory : null, id: renameMatch[2] });
        territory = null;
        continue;
      }
      if (/;\s*$/.test(rhs)) territory = null;
      continue;
    }

    // Inline EP or wiki overrides: P["SI"].find(x => x.id === "pirati").wiki = "...";
    const fieldOverride = line.match(/P\["([A-Z]{2}(?:-[A-Z0-9]+)?)"\][^.]*\.find\([^)]*===\s*"([^"]+)"\)\.(ep|wiki)\s*=\s*("(?:\\.|[^"\\])*")/);
    if (fieldOverride) {
      const [, target, id, prop, rawVal] = fieldOverride;
      const val = JSON.parse(rawVal);
      for (const row of rows) {
        if (row.territory === target && row.id === id) {
          if (prop === 'ep') row.epGroup = val;
          else if (prop === 'wiki') {
            const lang = val.match(/^([a-z][a-z-]{1,14}):(.+)$/);
            row.site = (lang?.[1] ?? 'en').replaceAll('-', '_') + 'wiki';
            row.title = lang?.[2] ?? val;
          }
        }
      }
      continue;
    }

    // Moves via take("SRC", "id") into target territory:
    // e.g. list("ES").push(take("ES-GA", "verdesequo"));
    // e.g. list("FR-20R").push(take("FR", "ccb"));
    const moveMatch = line.match(/list\("([A-Z]{2}(?:-[A-Z0-9]+)?)"\)\.push\(take\("([A-Z]{2}(?:-[A-Z0-9]+)?)"\s*,\s*"([^"]+)"\)\)/);
    if (moveMatch) {
      const [, dest, src, id] = moveMatch;
      const idx = rows.findIndex(r => r.territory === src && r.id === id);
      if (idx >= 0) {
        const [moved] = rows.splice(idx, 1);
        rows.push({ ...moved, territory: dest, country: dest.split('-')[0], region: dest.includes('-') ? dest : null });
      }
      continue;
    }

    // SVP moved from IT to IT-BZ & IT-TN
    if (/const\s+svp\s*=\s*take\("IT"\s*,\s*"svp"\)/.test(line)) {
      const idx = rows.findIndex(r => r.territory === 'IT' && r.id === 'svp');
      if (idx >= 0) {
        const [moved] = rows.splice(idx, 1);
        moved.epGroup = 'EPP';
        rows.push({ ...moved, territory: 'IT-BZ', region: 'IT-BZ' });
        rows.push({ ...moved, territory: 'IT-TN', region: 'IT-TN' });
      }
      continue;
    }

    if (!territory) continue;
    if (/^\s*\]\s*;/.test(line) || /^\s*\}\s*;/.test(line)) { territory = null; continue; }

    // Object literal entry inside P["TERRITORY"] = [ ... ]
    if (/^\s*\{\s*id:/.test(line)) {
      const parsed = parseObjectLiteral(line);
      if (parsed) pushItem(territory, parsed);
    }
    // Shared object references on the line (e.g. UK.lab, UK.reform, BE.pvda, BE.defi, BE.tfa)
    for (const ref of line.matchAll(/\b([A-Z_][A-Z0-9_]*)\.([a-zA-Z0-9_]+)\b/g)) {
      const item = sharedObjects.get(ref[1])?.get(ref[2]);
      if (item) pushItem(territory, item);
    }
  }
  return rows;
}

export function uniqueLogoMatch(party, rows, key) {
  const names = [party.nativeName, party.englishName, ...(party.aliases ?? [])]
    .map(nameKey).filter(name => name.length >= 5 && name !== nameKey(party.abbreviation));
  const matches = rows.filter(row => row.country === party.country && (key === 'qid'
    ? (party.qid ? party.qid === row.qid : [row.nativeName,row.englishName,...(row.labels ?? [])].some(name => names.includes(nameKey(name))))
    : row.title && (!row.region || party.regions?.includes(row.region)) && names.includes(nameKey(row.nativeName))));
  const distinct = new Map(matches.map(row => [key === 'qid' ? row.qid : row.site + ':' + row.title, row]));
  return distinct.size === 1 ? distinct.values().next().value : null;
}
