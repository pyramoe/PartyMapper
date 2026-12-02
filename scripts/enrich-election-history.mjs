// Adds current + previous-term national and European Parliament election results,
// and fills missing political positions from Wikidata (P1387), for all parties.
import fs from 'node:fs';

const UA = 'PartyMapper/1.0 (https://partymapper.pyramoe.com)';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const FILES = ['data/parties.json', 'data/curated-left.json', 'data/territory-parties.json'];
const EU = {
  AT: 'Austria', BE: 'Belgium', BG: 'Bulgaria', HR: 'Croatia', CY: 'Cyprus', CZ: 'the Czech Republic',
  DK: 'Denmark', EE: 'Estonia', FI: 'Finland', FR: 'France', DE: 'Germany', GR: 'Greece', HU: 'Hungary',
  IE: 'Ireland', IT: 'Italy', LV: 'Latvia', LT: 'Lithuania', LU: 'Luxembourg', MT: 'Malta', NL: 'the Netherlands',
  PL: 'Poland', PT: 'Portugal', RO: 'Romania', SK: 'Slovakia', SI: 'Slovenia', ES: 'Spain', SE: 'Sweden',
};

const src = fs.readFileSync('scripts/enrich-election-results.mjs', 'utf8');
const NATIONAL = [...src.matchAll(/\['([A-Z]{2,3})',\s*'([^']+)',\s*'(\d{4}-\d{2}-\d{2})'\]/g)].map(m => [m[1], m[2], m[3]]);

const chunk = (a, n) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n));
async function fetchJson(url) {
  for (let i = 0; i < 4; i++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(30000) });
      if (r.status === 429 || r.status >= 500) { await sleep(2000 * (i + 1)); continue; }
      if (!r.ok) return null;
      return await r.json();
    } catch { await sleep(1500 * (i + 1)); }
  }
  return null;
}
const norm = s => String(s || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/\([^)]*\)/g, ' ').replace(/['’`\-–—/.,()]+/g, ' ').replace(/\s+/g, ' ').trim();
const stripWiki = raw => String(raw || '').replace(/<!--[\s\S]*?-->/g, '').replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '')
  .replace(/<ref[^>]*\/>/gi, '').replace(/\[\[[^\]|]+\|([^\]]+)\]\]/g, '$1').replace(/\[\[([^\]]+)\]\]/g, '$1')
  .replace(/\{\{[^{}]*\}\}/g, '').replace(/''+/g, '').replace(/\s+/g, ' ').trim();
const parseNum = raw => {
  const m = /^-?\d+(?:\.\d+)?/.exec(stripWiki(raw).replace(/[,\s]/g, ''));
  return m ? Number(m[0]) : null;
};

function templateFields(text, start) {
  let depth = 0, end = start;
  for (let i = start; i < text.length - 1; i++) {
    if (text[i] === '{' && text[i + 1] === '{') { depth++; i++; }
    else if (text[i] === '}' && text[i + 1] === '}') { depth--; i++; if (depth === 0) { end = i + 1; break; } }
  }
  const tpl = text.slice(start, end);
  const fields = new Map();
  let key = null, val = '', d = 0, b = 0;
  for (let i = 0; i < tpl.length; i++) {
    const ch = tpl[i], nx = tpl[i + 1];
    if (ch === '{' && nx === '{') { d++; val += '{{'; i++; continue; }
    if (ch === '}' && nx === '}') { d--; val += '}}'; i++; continue; }
    if (ch === '[' && nx === '[') { b++; val += '[['; i++; continue; }
    if (ch === ']' && nx === ']') { b--; val += ']]'; i++; continue; }
    if (ch === '|' && d === 1 && b === 0) {
      if (key) fields.set(key, val.trim());
      const eq = tpl.slice(i + 1).match(/^\s*([a-zA-Z0-9_ -]+?)\s*=/);
      if (eq) { key = eq[1].trim().toLowerCase().replace(/\s+/g, ''); val = ''; i += eq[0].length; continue; }
      key = null; val = '';
    } else if (key) val += ch;
  }
  if (key) fields.set(key, val.trim());
  return fields;
}

function parseResults(text) {
  const tables = [];
  for (const m of text.matchAll(/\{\{\s*Election\s+results\b/gi)) {
    const f = templateFields(text, m.index);
    const rows = [];
    let total = 0;
    for (let n = 1; n <= 150; n++) {
      const raw = f.get(`party${n}`);
      if (!raw) continue;
      const link = /\[\[([^\]|#]+)/.exec(raw)?.[1]?.trim() || null;
      const votes = parseNum(f.get(`votes${n}`) ?? f.get(`prvotes${n}`) ?? f.get(`listvotes${n}`) ?? f.get(`votes1_${n}`) ?? '');
      const seats = parseNum(f.get(`seats${n}`) ?? f.get(`totalseats${n}`) ?? f.get(`sc${n}`) ?? f.get(`seats1_${n}`) ?? '');
      if (votes > 0) total += votes;
      rows.push({ name: stripWiki(raw), link, votes, seats });
    }
    if (rows.length >= 2) tables.push({ rows, total });
  }
  tables.sort((a, b) => b.rows.length - a.rows.length);
  return tables[0] || null;
}

function infoboxField(text, name) {
  const m = new RegExp(`\\|\\s*${name}\\s*=\\s*([^\\n]+)`, 'i').exec(text);
  return m ? m[1] : null;
}

async function fetchPages(titles) {
  const out = new Map();
  for (const batch of chunk(titles, 15)) {
    const j = await fetchJson(`https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(batch.join('|'))}&redirects=1&prop=revisions&rvprop=content&rvslots=main&format=json&formatversion=2`);
    const norm2 = new Map((j?.query?.normalized || []).map(n => [n.from, n.to]));
    const redir = new Map((j?.query?.redirects || []).map(r => [r.from, r.to]));
    const pages = new Map((j?.query?.pages || []).filter(p => !p.missing).map(p => [p.title, p]));
    for (const t of batch) {
      let r = norm2.get(t) || t; r = redir.get(r) || r;
      const text = pages.get(r)?.revisions?.[0]?.slots?.main?.content;
      if (text) out.set(t, { title: r, text });
    }
    await sleep(400);
  }
  return out;
}

async function resolveQids(titles) {
  const map = new Map();
  for (const batch of chunk([...new Set(titles)], 50)) {
    const j = await fetchJson(`https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(batch.join('|'))}&redirects=1&prop=pageprops&ppprop=wikibase_item&format=json&formatversion=2`);
    const norm2 = new Map((j?.query?.normalized || []).map(n => [n.from, n.to]));
    const redir = new Map((j?.query?.redirects || []).map(r => [r.from, r.to]));
    const byTitle = new Map((j?.query?.pages || []).map(p => [p.title, p.pageprops?.wikibase_item]));
    for (const t of batch) {
      let r = norm2.get(t) || t; r = redir.get(r) || r;
      if (byTitle.get(r)) map.set(t, byTitle.get(r));
    }
    await sleep(200);
  }
  return map;
}

const datasets = FILES.map(file => {
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  return { file, raw, list: Array.isArray(raw) ? raw : (raw.records || raw.parties || []) };
});
const parties = datasets.flatMap(d => d.list).filter(p => p.status === 'active');
const scopeCountry = p => ({ DK: null }[p.country] === undefined ? p.country : p.country);

// Build the list of elections: latest national, previous national, EP 2024, EP 2019
const latestByCountry = new Map();
for (const [cc, title, date] of NATIONAL) if (!latestByCountry.has(cc) || latestByCountry.get(cc).date < date) latestByCountry.set(cc, { title, date });
const latestPages = await fetchPages([...latestByCountry.values()].map(e => e.title));
const elections = [];
for (const [cc, { title, date }] of latestByCountry) {
  elections.push({ cc, title, date, kind: 'national' });
  const page = latestPages.get(title);
  const prev = page && /\[\[([^\]|]+)/.exec(infoboxField(page.text, 'previous_election') || '')?.[1];
  if (prev) {
    const prevDate = infoboxField(page.text, 'previous_year')?.match(/\d{4}/)?.[0] || prev.match(/\d{4}/)?.[0] || '';
    elections.push({ cc, title: prev.trim(), date: prevDate, kind: 'national-previous' });
  }
}
for (const [cc, name] of Object.entries(EU)) {
  elections.push({ cc, title: `2024 European Parliament election in ${name}`, date: '2024-06-09', kind: 'european' });
  elections.push({ cc, title: `2019 European Parliament election in ${name}`, date: '2019-05-26', kind: 'european-previous' });
}

const pageMap = new Map([...latestPages]);
const missing = elections.map(e => e.title).filter(t => !pageMap.has(t));
for (const [k, v] of await fetchPages(missing)) pageMap.set(k, v);

const parsed = [];
const linkTitles = [];
for (const e of elections) {
  const page = pageMap.get(e.title);
  if (!page) continue;
  const table = parseResults(page.text);
  if (!table) continue;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(e.date)) {
    const dm = /\|\s*election_date\s*=\s*[^\n]*?(\d{4})\s*\|\s*(\d{1,2})\s*\|\s*(\d{1,2})/i.exec(page.text);
    e.date = dm ? `${dm[1]}-${dm[2].padStart(2, '0')}-${dm[3].padStart(2, '0')}` : (e.date || e.title.match(/\d{4}/)?.[0] || '');
  }
  parsed.push({ ...e, source: 'https://en.wikipedia.org/wiki/' + encodeURIComponent(page.title.replace(/ /g, '_')), table });
  for (const r of table.rows) if (r.link) linkTitles.push(r.link);
}
console.log(`Parsed ${parsed.length}/${elections.length} election tables.`);
const qidOf = await resolveQids(linkTitles);

const byCountryQid = new Map(), byCountryName = new Map();
for (const p of parties) {
  const cc = scopeCountry(p);
  if (p.qid) byCountryQid.set(`${cc}:${p.qid}`, p);
  const keys = new Set([p.nativeName, p.englishName, p.abbreviation, ...(p.aliases || [])].filter(Boolean).map(norm).filter(k => k.length >= 2));
  for (const u of (Array.isArray(p.wikipedia) ? p.wikipedia : []).map(x => x?.url || x)) {
    const wm = /en\.wikipedia\.org\/wiki\/(.+)$/i.exec(String(u || ''));
    if (wm) keys.add(norm(decodeURIComponent(wm[1]).replace(/_/g, ' ')));
  }
  for (const k of keys) {
    const key = `${cc}:${k}`;
    byCountryName.set(key, byCountryName.has(key) ? null : p);
  }
}

let added = 0, updated = 0;
const touched = new Set();
for (const e of parsed) {
  const ccList = e.cc === 'GB' ? ['GB'] : [e.cc];
  for (const row of e.table.rows) {
    let party = null;
    for (const cc of ccList) {
      const q = row.link && qidOf.get(row.link);
      party = (q && byCountryQid.get(`${cc}:${q}`))
        || (row.link && byCountryName.get(`${cc}:${norm(row.link)}`))
        || byCountryName.get(`${cc}:${norm(row.name)}`) || null;
      if (party) break;
    }
    if (!party) continue;
    const voteShare = row.votes > 0 && e.table.total > 0 ? Math.round((row.votes / e.table.total) * 10000) / 100 : null;
    if (voteShare == null && row.seats == null) continue;
    const entry = {
      date: e.date, election: e.title,
      ...(voteShare != null ? { voteShare } : {}),
      ...(row.seats != null ? { seats: row.seats } : {}),
      source: e.source,
    };
    if (!Array.isArray(party.results)) party.results = [];
    const idx = party.results.findIndex(r => r.election === e.title || (r.date === e.date && r.source === e.source));
    if (idx >= 0) { party.results[idx] = { ...party.results[idx], ...entry }; updated++; }
    else { party.results.push(entry); added++; }
    party.results.sort((a, b) => String(a.date).localeCompare(String(b.date)));
    touched.add(party.id);
  }
}

// Missing political positions from Wikidata P1387
const posTargets = parties.filter(p => !p.position && p.qid);
const ents = new Map();
for (const batch of chunk([...new Set(posTargets.map(p => p.qid))], 50)) {
  const j = await fetchJson(`https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${batch.join('|')}&props=claims&format=json`);
  for (const [q, ent] of Object.entries(j?.entities || {})) ents.set(q, ent);
  await sleep(200);
}
const posQids = new Set();
for (const ent of ents.values()) for (const c of ent.claims?.P1387 || []) if (c.mainsnak?.datavalue?.value?.id) posQids.add(c.mainsnak.datavalue.value.id);
const posLabel = new Map();
for (const batch of chunk([...posQids], 50)) {
  const j = await fetchJson(`https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${batch.join('|')}&props=labels&languages=en&format=json`);
  for (const [q, ent] of Object.entries(j?.entities || {})) posLabel.set(q, ent.labels?.en?.value || '');
}
const canon = label => {
  const s = label.toLowerCase();
  if (/far-left|far left|radical left/.test(s)) return 'far-left';
  if (/far-right|far right|radical right/.test(s)) return 'far-right';
  if (/centre-left|center-left/.test(s)) return 'centre-left';
  if (/centre-right|center-right/.test(s)) return 'centre-right';
  if (/left-wing/.test(s)) return 'left';
  if (/right-wing/.test(s)) return 'right';
  if (/^cent(re|er)|centrism/.test(s)) return 'centre';
  if (/big tent|syncretic/.test(s)) return 'syncretic';
  return null;
};
let positions = 0;
for (const p of posTargets) {
  const ids = (ents.get(p.qid)?.claims?.P1387 || []).map(c => c.mainsnak?.datavalue?.value?.id).filter(Boolean);
  const vals = [...new Set(ids.map(id => canon(posLabel.get(id) || '')).filter(Boolean))];
  if (vals.length === 1) { p.position = vals[0]; positions++; }
}

for (const { file, raw } of datasets) fs.writeFileSync(file, JSON.stringify(raw, null, 2) + '\n');
console.log(JSON.stringify({ electionsParsed: parsed.length, resultsAdded: added, resultsUpdated: updated, partiesTouched: touched.size, positionsFromWikidata: positions }, null, 2));
