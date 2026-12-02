import fs from 'node:fs';

const UA = 'PartyMapper/1.0 (https://partymapper.pyramoe.com)';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const FILES = [
  'data/parties.json',
  'data/curated-left.json',
  'data/territory-parties.json',
];

function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

function stripWiki(raw) {
  if (!raw) return '';
  let s = String(raw);
  s = s.replace(/<!--[\s\S]*?-->/g, '');
  s = s.replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '');
  s = s.replace(/<ref[^>]*\/>/gi, '');
  s = s.replace(/<br\s*\/?>/gi, ' ');
  s = s.replace(/<[^>]+>/g, '');
  s = s.replace(/\[\[[^\]|]+\|([^\]]+)\]\]/g, '$1');
  s = s.replace(/\[\[([^\]]+)\]\]/g, '$1');
  s = s.replace(/\{\{(?:nowrap|small|abbr|ill|lang\|[^|]+)\|([^}|]+)[^}]*\}\}/gi, '$1');
  for (let i = 0; i < 3; i++) s = s.replace(/\{\{[^{}]*\}\}/g, '');
  s = s.replace(/''+/g, '');
  s = s.replace(/&nbsp;/gi, ' ').replace(/&ndash;/gi, '–').replace(/&mdash;/gi, '—').replace(/&amp;/gi, '&');
  return s.replace(/\s+/g, ' ').trim();
}

function parseInfoboxFields(wikitext) {
  const start = wikitext.search(/\{\{\s*Infobox\s+political\s+party\b/i);
  if (start < 0) return null;
  let depth = 0, end = start;
  for (let i = start; i < wikitext.length - 1; i++) {
    if (wikitext[i] === '{' && wikitext[i + 1] === '{') { depth++; i++; }
    else if (wikitext[i] === '}' && wikitext[i + 1] === '}') {
      depth--; i++;
      if (depth === 0) { end = i + 1; break; }
    }
  }
  const box = wikitext.slice(start, end);
  const fields = new Map();
  let curKey = null, curVal = '';
  let d = 0, b = 0;
  for (let i = 0; i < box.length; i++) {
    const ch = box[i], nxt = box[i + 1];
    if (ch === '{' && nxt === '{') { d++; curVal += '{{'; i++; continue; }
    if (ch === '}' && nxt === '}') { d--; curVal += '}}'; i++; continue; }
    if (ch === '[' && nxt === '[') { b++; curVal += '[['; i++; continue; }
    if (ch === ']' && nxt === ']') { b--; curVal += ']]'; i++; continue; }
    if (ch === '|' && d === 1 && b === 0) {
      if (curKey) fields.set(curKey, curVal.trim());
      const rest = box.slice(i + 1);
      const eq = rest.match(/^\s*([a-zA-Z0-9_ -]+?)\s*=/);
      if (eq) {
        curKey = eq[1].trim().toLowerCase().replace(/\s+/g, '_');
        curVal = '';
        i += eq[0].length;
        continue;
      } else {
        curKey = null;
        curVal = '';
      }
    } else if (curKey) {
      curVal += ch;
    }
  }
  if (curKey) fields.set(curKey, curVal.trim());
  return fields;
}

function parseSeats(fields, wikiUrl) {
  const entries = [];
  const today = new Date().toISOString().slice(0, 10);
  for (let i = 1; i <= 10; i++) {
    const titleRaw = fields.get(`seats${i}_title`);
    const valRaw = fields.get(`seats${i}`);
    if (!titleRaw || !valRaw) continue;
    const chamber = stripWiki(titleRaw).replace(/\}\}+$/g, '').trim();
    if (!chamber || chamber.length > 85) continue;
    const cleanedVal = valRaw.replace(/<!--[\s\S]*?-->/g, '').replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '');
    let seats = null, total = null;
    const bar = /\{\{\s*Composition\s+bar(?:\s+compact)?\s*\|\s*(?:1=)?([\d,]+)\s*\|\s*(?:2=)?([\d,]+)/i.exec(cleanedVal);
    if (bar) {
      seats = Number(bar[1].replace(/,/g, ''));
      total = Number(bar[2].replace(/,/g, ''));
    } else {
      const slash = /\b([\d,]+)\s*(?:\/|of)\s*([\d,]+)\b/i.exec(stripWiki(cleanedVal));
      if (slash) {
        seats = Number(slash[1].replace(/,/g, ''));
        total = Number(slash[2].replace(/,/g, ''));
      }
    }
    if (!Number.isInteger(seats) || !Number.isInteger(total) || total <= 0 || seats <= 0 || seats > total) continue;
    entries.push({ chamber, seats, checkedAt: today, url: wikiUrl });
  }
  return entries;
}

function extractEnWikiTitle(party) {
  const urls = Array.isArray(party.wikipedia)
    ? party.wikipedia.map(x => typeof x === 'string' ? x : x?.url)
    : Object.values(party.wikipedia || {});
  for (const u of urls) {
    if (typeof u !== 'string') continue;
    const m = /^https?:\/\/en\.wikipedia\.org\/wiki\/(.+)$/i.exec(u);
    if (m) return { title: decodeURIComponent(m[1]).replace(/_/g, ' '), url: u };
  }
  return null;
}

async function fetchJson(url) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(25000) });
      if (r.status === 429 || r.status >= 500) { await sleep(1500 * (attempt + 1)); continue; }
      if (!r.ok) return null;
      return await r.json();
    } catch { await sleep(1000 * (attempt + 1)); }
  }
  return null;
}

const datasets = FILES.map(file => {
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  const list = Array.isArray(raw) ? raw : (raw.records || raw.parties || []);
  return { file, raw, list };
});

const activeParties = datasets.flatMap(d => d.list).filter(p => p.status === 'active');

// Step 1: Resolve missing enwiki sitelinks from Wikidata for parties with QIDs
const missingWikiQids = [...new Set(activeParties.filter(p => p.qid && !extractEnWikiTitle(p)).map(p => p.qid))];
console.log(`Resolving missing enwiki sitelinks for ${missingWikiQids.length} QIDs...`);
const qidToEnWiki = new Map();
for (const batch of chunk(missingWikiQids, 50)) {
  const url = `https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${batch.join('|')}&props=sitelinks&sitefilter=enwiki&format=json`;
  const j = await fetchJson(url);
  for (const [qid, ent] of Object.entries(j?.entities || {})) {
    const title = ent?.sitelinks?.enwiki?.title;
    if (title) qidToEnWiki.set(qid, { title, url: `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}` });
  }
  await sleep(180);
}
let addedSitelinks = 0;
for (const p of activeParties) {
  if (p.qid && !extractEnWikiTitle(p) && qidToEnWiki.has(p.qid)) {
    const info = qidToEnWiki.get(p.qid);
    if (!Array.isArray(p.wikipedia)) p.wikipedia = [];
    if (!p.wikipedia.some(x => (typeof x === 'string' ? x : x?.url) === info.url)) {
      p.wikipedia.push(info.url);
      addedSitelinks++;
    }
  }
}
console.log(`Added ${addedSitelinks} enwiki sitelinks from Wikidata.`);

// Step 2: Fetch lead infoboxes for ALL active parties with enwiki articles
const titleToParties = new Map();
for (const p of activeParties) {
  const info = extractEnWikiTitle(p);
  if (!info) continue;
  if (!titleToParties.has(info.title)) titleToParties.set(info.title, []);
  titleToParties.get(info.title).push({ party: p, url: info.url });
}

const titles = [...titleToParties.keys()];
console.log(`Refreshing parliamentary seats from ${titles.length} English Wikipedia pages (${Math.ceil(titles.length / 50)} batches)...`);

let updated = 0, newlyAdded = 0, clearedZero = 0;
for (const batch of chunk(titles, 50)) {
  const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(batch.join('|'))}&redirects=1&prop=revisions&rvprop=content&rvslots=main&rvsection=0&format=json&formatversion=2`;
  const j = await fetchJson(url);
  if (!j?.query?.pages) continue;
  const normMap = new Map();
  for (const n of (j.query.normalized || [])) normMap.set(n.to, n.from);
  const redirMap = new Map();
  for (const r of (j.query.redirects || [])) redirMap.set(r.to, r.from);

  for (const page of j.query.pages) {
    if (page.missing) continue;
    const wikitext = page.revisions?.[0]?.slots?.main?.content;
    if (!wikitext) continue;
    const fields = parseInfoboxFields(wikitext);
    if (!fields) continue;

    let origTitle = page.title;
    if (redirMap.has(origTitle)) origTitle = redirMap.get(origTitle);
    if (normMap.has(origTitle)) origTitle = normMap.get(origTitle);
    const targets = titleToParties.get(origTitle) || titleToParties.get(page.title) || [];

    for (const { party: p, url: wikiUrl } of targets) {
      const hasAnySeatField = [1, 2, 3, 4, 5, 6].some(i => fields.has(`seats${i}`));
      if (!hasAnySeatField) continue;
      const fresh = parseSeats(fields, wikiUrl);
      if (!fresh.length) continue;
      const prev = Array.isArray(p.parliamentaryRepresentation) ? p.parliamentaryRepresentation : [];
      if (!prev.length) {
        p.parliamentaryRepresentation = fresh;
        newlyAdded++;
      } else {
        // Merge by normalized chamber name: update existing chambers & add missing ones without erasing prior verified chambers
        const byChamber = new Map();
        for (const entry of prev) {
          const k = String(entry.chamber || '').toLowerCase().replace(/\s+/g, ' ').trim();
          byChamber.set(k, entry);
        }
        let changed = false;
        for (const entry of fresh) {
          const k = String(entry.chamber || '').toLowerCase().replace(/\s+/g, ' ').trim();
          const old = byChamber.get(k);
          if (!old || old.seats !== entry.seats) {
            byChamber.set(k, entry);
            changed = true;
          }
        }
        if (changed) {
          p.parliamentaryRepresentation = [...byChamber.values()];
          updated++;
        }
      }
    }
  }
  await sleep(180);
}

for (const { file, raw } of datasets) {
  fs.writeFileSync(file, JSON.stringify(raw, null, 2) + '\n');
}
console.log(JSON.stringify({ addedSitelinks, newlyAdded, updated, clearedZero }, null, 2));
