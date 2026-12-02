import fs from 'node:fs';

const UA = 'PartyMapper/1.0 (local offline political map editor)';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const FILES = [
  'data/parties.json',
  'data/curated-left.json',
  'data/territory-parties.json',
];

const ENGLISH_COUNTRIES = new Set(['GB', 'IE', 'GI', 'IM', 'JE', 'GG']);

const COUNTRY_LANGS = {
  SE: ['sv'], NO: ['nb', 'nn'], DK: ['da'], FI: ['fi', 'sv'], IS: ['is'],
  AX: ['sv'], FO: ['fo', 'da'], GL: ['kl', 'da'],
  EE: ['et'], LV: ['lv'], LT: ['lt'],
  DE: ['de'], AT: ['de'], CH: ['de', 'fr', 'it'], LI: ['de'],
  FR: ['fr'], BE: ['nl', 'fr', 'de'], NL: ['nl'], LU: ['lb', 'fr', 'de'],
  ES: ['es', 'ca', 'eu', 'gl'], PT: ['pt'], IT: ['it', 'de'], SM: ['it'],
  AD: ['ca'], MT: ['mt', 'en'],
  PL: ['pl'], CZ: ['cs'], SK: ['sk'], HU: ['hu'], RO: ['ro'], MD: ['ro'],
  BG: ['bg'], GR: ['el'], CY: ['el', 'tr'],
  HR: ['hr'], SI: ['sl'], RS: ['sr', 'sr-el'], BA: ['bs', 'hr', 'sr'],
  ME: ['sr', 'bs', 'hr'], MK: ['mk'], AL: ['sq'], XK: ['sq', 'sr'],
  UA: ['uk'], BY: ['be', 'ru'], RU: ['ru'],
  TR: ['tr'], GE: ['ka'], AM: ['hy'], AZ: ['az'], KZ: ['kk', 'ru'],
};

const LANG_TO_WIKI = {
  sv: 'svwiki', nb: 'nowiki', nn: 'nnwiki', da: 'dawiki', fi: 'fiwiki', is: 'iswiki',
  fo: 'fowiki', kl: 'klwiki', et: 'etwiki', lv: 'lvwiki', lt: 'ltwiki',
  de: 'dewiki', fr: 'frwiki', nl: 'nlwiki', lb: 'lbwiki', es: 'eswiki', ca: 'cawiki',
  eu: 'euwiki', gl: 'glwiki', pt: 'ptwiki', it: 'itwiki', mt: 'mtwiki',
  pl: 'plwiki', cs: 'cswiki', sk: 'skwiki', hu: 'huwiki', ro: 'rowiki',
  bg: 'bgwiki', el: 'elwiki', tr: 'trwiki', hr: 'hrwiki', sl: 'slwiki',
  sr: 'srwiki', bs: 'bswiki', mk: 'mkwiki', sq: 'sqwiki', uk: 'ukwiki',
  be: 'bewiki', ru: 'ruwiki', ka: 'kawiki', hy: 'hywiki', az: 'azwiki', kk: 'kkwiki',
};

function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

async function fetchJson(url) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(20000) });
      if (r.status === 429 || r.status >= 500) { await sleep(1500 * (attempt + 1)); continue; }
      if (!r.ok) return null;
      return await r.json();
    } catch { await sleep(1000 * (attempt + 1)); }
  }
  return null;
}

function cleanTitle(s) {
  return String(s || '').replace(/\s*\([^)]*\)\s*$/, '').trim();
}

function getNativeLabel(ent, country) {
  const langs = COUNTRY_LANGS[country] || [];
  // 1. P1705 (native label) matching country's native language(s)
  const p1705 = ent?.claims?.P1705 || [];
  for (const lang of langs) {
    for (const c of p1705) {
      if (c.rank === 'deprecated') continue;
      const v = c.mainsnak?.datavalue?.value;
      if (v?.language === lang && v?.text?.trim()) return v.text.trim();
    }
  }
  for (const c of p1705) {
    if (c.rank === 'deprecated') continue;
    const v = c.mainsnak?.datavalue?.value;
    if (v?.language && v.language !== 'en' && v?.text?.trim()) return v.text.trim();
  }
  // 2. Entity label in country's native language(s)
  for (const lang of langs) {
    const lbl = ent?.labels?.[lang]?.value?.trim();
    if (lbl) return lbl;
  }
  // 3. Native-language Wikipedia sitelink title
  for (const lang of langs) {
    const wikiKey = LANG_TO_WIKI[lang];
    const title = ent?.sitelinks?.[wikiKey]?.title;
    if (title) return cleanTitle(title);
  }
  return null;
}

function stripWiki(raw) {
  return String(raw || '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '')
    .replace(/<ref[^>]*\/>/gi, '')
    .replace(/\{\{\s*lang\s*\|[^|]+\|([^}|]+)[^}]*\}\}/gi, '$1')
    .replace(/\[\[[^\]|]+\|([^\]]+)\]\]/g, '$1')
    .replace(/\[\[([^\]]+)\]\]/g, '$1')
    .replace(/\{\{[^{}]*\}\}/g, '')
    .replace(/<br\s*\/?>/gi, ' / ')
    .replace(/<[^>]+>/g, '')
    .replace(/''+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractEnWikiTitle(party) {
  const urls = Array.isArray(party.wikipedia)
    ? party.wikipedia.map(x => typeof x === 'string' ? x : x?.url)
    : Object.values(party.wikipedia || {});
  for (const u of urls) {
    if (typeof u !== 'string') continue;
    const m = /^https?:\/\/en\.wikipedia\.org\/wiki\/(.+)$/i.exec(u);
    if (m) return decodeURIComponent(m[1]).replace(/_/g, ' ');
  }
  return null;
}

const datasets = FILES.map(file => ({ file, data: JSON.parse(fs.readFileSync(file, 'utf8')) }));
const allParties = datasets.flatMap(d => d.data).filter(p => p.status !== 'dissolved');

// Manual fixes for well-known parties without QID/wiki
const manualNative = new Map([
  ['epm-lt-lcp', 'Lietuvos centro partija'],
]);

let fixedManual = 0;
for (const p of allParties) {
  if (manualNative.has(p.id) && p.nativeName !== manualNative.get(p.id)) {
    if (!p.englishName) p.englishName = p.nativeName;
    p.nativeName = manualNative.get(p.id);
    fixedManual++;
  }
}

// Pass 1: Wikidata (without languages truncation, plus sitelinks!)
const wdTargets = allParties.filter(p =>
  !ENGLISH_COUNTRIES.has(p.country) && p.qid && /^Q\d+$/.test(p.qid)
  && p.nativeName && (!p.englishName || p.nativeName.toLowerCase() === p.englishName.toLowerCase())
);
const qids = [...new Set(wdTargets.map(p => p.qid))];
console.log(`Pass 1: Checking ${qids.length} Wikidata entities (all labels + sitelinks)...`);
const entities = new Map();
for (const batch of chunk(qids, 50)) {
  const url = `https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${batch.join('|')}&props=labels|claims|sitelinks&format=json`;
  const j = await fetchJson(url);
  if (j?.entities) {
    for (const [id, ent] of Object.entries(j.entities)) {
      if (ent && !ent.missing) entities.set(id, ent);
    }
  }
  await sleep(220);
}

let fixedWd = 0;
for (const p of wdTargets) {
  const ent = entities.get(p.qid);
  if (!ent) continue;
  const native = getNativeLabel(ent, p.country);
  if (native && native.toLowerCase() !== p.nativeName.toLowerCase()) {
    if (!p.englishName) p.englishName = p.nativeName;
    p.nativeName = native;
    fixedWd++;
  }
}

// Pass 2: English Wikipedia infobox `| native_name =` for any remaining non-English parties where nativeName === englishName
const wikiTargets = allParties.filter(p =>
  !ENGLISH_COUNTRIES.has(p.country) && p.nativeName && p.englishName
  && p.nativeName.toLowerCase() === p.englishName.toLowerCase()
);
const titleToParties = new Map();
for (const p of wikiTargets) {
  const t = extractEnWikiTitle(p);
  if (!t) continue;
  if (!titleToParties.has(t)) titleToParties.set(t, []);
  titleToParties.get(t).push(p);
}

let fixedWiki = 0;
const titles = [...titleToParties.keys()];
console.log(`Pass 2: Checking ${titles.length} English Wikipedia infoboxes for native_name...`);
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
    const wt = page.revisions?.[0]?.slots?.main?.content || '';
    const m = /\|\s*native_name\s*=\s*([^\n]+)/i.exec(wt);
    if (!m) continue;
    const native = stripWiki(m[1]).replace(/^\s*[-–—]\s*|\s*[-–—]\s*$/g, '').trim();
    if (!native || native.length < 2 || native.length > 140) continue;
    let orig = page.title;
    if (redirMap.has(orig)) orig = redirMap.get(orig);
    if (normMap.has(orig)) orig = normMap.get(orig);
    for (const p of (titleToParties.get(orig) || titleToParties.get(page.title) || [])) {
      if (native.toLowerCase() !== p.nativeName.toLowerCase()) {
        p.nativeName = native;
        fixedWiki++;
      }
    }
  }
  await sleep(220);
}

for (const { file, data } of datasets) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
}
console.log(`Fixed nativeName -> manual: ${fixedManual}, Wikidata: ${fixedWd}, Wikipedia infobox: ${fixedWiki}`);
