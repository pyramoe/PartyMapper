import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

const UA = 'PartyMapper/1.0 (https://partymapper.pyramoe.com; offline-map-builder)';
const WEB_UA = 'Mozilla/5.0 (compatible; PartyMapper/1.0)';
const LOGOS_DIR = path.resolve('data/logos');
const LOGO_INDEX_PATH = path.resolve('data/logo-index.json');
const DATA_FILES = [
  'data/north-america-parties.json',
  'data/parties.json',
  'data/curated-left.json',
  'data/territory-parties.json',
];

function sanitizeSvg(text) {
  return text
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/javascript:/gi, '');
}

function getWikiUrl(p) {
  if (typeof p.wikipedia === 'string' && p.wikipedia.startsWith('http')) return p.wikipedia;
  if (p.wikipedia && typeof p.wikipedia === 'object') {
    if (p.wikipedia.en) return p.wikipedia.en;
    const first = Object.values(p.wikipedia).find(v => typeof v === 'string' && v.startsWith('http'));
    if (first) return first;
  }
  return null;
}

function parseWikiUrl(url) {
  if (!url) return null;
  const m = String(url).match(/^https?:\/\/([a-z-]+)\.wikipedia\.org\/wiki\/(.+?)(?:#.*)?$/i);
  if (!m) return null;
  return { lang: m[1].toLowerCase(), title: decodeURIComponent(m[2]).replace(/_/g, ' ') };
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

function extractInfoboxWebsite(wikitext) {
  if (!wikitext) return null;
  const m = wikitext.match(/\|\s*(?:website|homepage|url)\s*=\s*([^\n]+)/i);
  if (!m) return null;
  const urlMatch = m[1].match(/https?:\/\/[^\s|\]}<"']+/i);
  if (urlMatch) return urlMatch[0].replace(/[.,;)]+$/, '');
  const tmpl = m[1].match(/\{\{(?:URL|Official website)\s*\|\s*(?:1=)?([^|}\s]+)/i);
  if (tmpl) {
    const raw = tmpl[1].trim();
    return /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  }
  return null;
}

function extractInfoboxLogo(wikitext) {
  if (!wikitext) return null;
  const m = wikitext.match(/\|\s*logo\s*=\s*(?:\[\[(?:File|Image):)?\s*([^|\[\]\n<{]+?\.(?:svg|png|jpe?g|webp))/i);
  return m ? m[1].replace(/^(?:File|Image):/i, '').trim() : null;
}

// Load all files
const loaded = [];
for (const file of DATA_FILES) {
  const raw = JSON.parse(await fs.readFile(file, 'utf8'));
  const list = Array.isArray(raw) ? raw : (raw.parties ?? []);
  loaded.push({ file, raw, list });
}
const logoIndexRaw = JSON.parse(await fs.readFile(LOGO_INDEX_PATH, 'utf8'));
const logoMap = logoIndexRaw.logos ?? logoIndexRaw;

const activeAll = loaded.flatMap(d => d.list.filter(p => p.status === 'active'));
const stats = { qidAdded: 0, webAdded: 0, foundedAdded: 0, wikiLogoAdded: 0, siteLogoAdded: 0 };

// 1. Resolve missing QIDs grouped by Wikipedia language
const needQidByLang = new Map();
for (const p of activeAll) {
  if (p.qid) continue;
  const parsed = parseWikiUrl(getWikiUrl(p));
  if (!parsed) continue;
  if (!needQidByLang.has(parsed.lang)) needQidByLang.set(parsed.lang, []);
  needQidByLang.get(parsed.lang).push({ p, title: parsed.title });
}
console.log(`Phase 1: Resolving QIDs across ${needQidByLang.size} Wikipedia languages...`);
for (const [lang, items] of needQidByLang.entries()) {
  for (let i = 0; i < items.length; i += 30) {
    const batch = items.slice(i, i + 30);
    const titles = batch.map(x => x.title).join('|');
    try {
      const data = await fetchJson(`https://${lang}.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=pageprops&ppprop=wikibase_item&titles=${encodeURIComponent(titles)}`);
      const norm = new Map((data.query?.normalized ?? []).map(n => [n.from, n.to]));
      const redir = new Map((data.query?.redirects ?? []).map(r => [r.from, r.to]));
      const qidByTitle = new Map();
      for (const pg of Object.values(data.query?.pages ?? {})) {
        if (pg.title && pg.pageprops?.wikibase_item) qidByTitle.set(pg.title, pg.pageprops.wikibase_item);
      }
      for (const { p, title } of batch) {
        let t = norm.get(title) ?? title;
        t = redir.get(t) ?? t;
        const qid = qidByTitle.get(t);
        if (qid) { p.qid = qid; stats.qidAdded++; }
      }
    } catch {}
    await new Promise(r => setTimeout(r, 120));
  }
}
console.log(`  Added ${stats.qidAdded} QIDs.`);

// 2. Enrich website (P856), founded (P571), and logo (P154) from Wikidata
const needWd = activeAll.filter(p => p.qid && (!p.website || !p.founded || (!logoMap[p.id]?.logo && !p.logo)));
console.log(`Phase 2: Querying Wikidata for ${needWd.length} active parties...`);
const p154Candidates = new Map();
for (let i = 0; i < needWd.length; i += 45) {
  const batch = needWd.slice(i, i + 45);
  const ids = [...new Set(batch.map(p => p.qid))].join('|');
  try {
    const data = await fetchJson(`https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=claims&ids=${ids}`);
    for (const p of batch) {
      const claims = data.entities?.[p.qid]?.claims;
      if (!claims) continue;
      if (!p.website && claims.P856?.length) {
        const val = claims.P856[0]?.mainsnak?.datavalue?.value;
        if (typeof val === 'string' && /^https?:\/\//i.test(val)) { p.website = val; stats.webAdded++; }
      }
      if (!p.founded && claims.P571?.length) {
        const t = claims.P571[0]?.mainsnak?.datavalue?.value?.time;
        const ym = typeof t === 'string' && t.match(/^\+(\d{4})/);
        if (ym) { p.founded = ym[1]; stats.foundedAdded++; }
      }
      if (!logoMap[p.id]?.logo && !p.logo && claims.P154?.length) {
        const pref = claims.P154.find(c => c.rank === 'preferred') ?? claims.P154.find(c => c.rank === 'normal') ?? claims.P154[0];
        const file = pref?.mainsnak?.datavalue?.value;
        if (typeof file === 'string' && /\.(svg|png|jpe?g|webp)$/i.test(file)) p154Candidates.set(p.id, file);
      }
    }
  } catch {}
  await new Promise(r => setTimeout(r, 120));
}
console.log(`  Wikidata enriched: +${stats.webAdded} websites, +${stats.foundedAdded} founded dates, ${p154Candidates.size} P154 logo candidates.`);

// 3. Extract missing websites and logos from English Wikipedia infoboxes
const needWikiBox = activeAll.filter(p => {
  const parsed = parseWikiUrl(getWikiUrl(p));
  return parsed?.lang === 'en' && (!p.website || (!logoMap[p.id]?.logo && !p.logo && !p154Candidates.has(p.id)));
});
console.log(`Phase 3: Checking English Wikipedia infoboxes for ${needWikiBox.length} parties...`);
const infoboxLogoFiles = new Map();
for (let i = 0; i < needWikiBox.length; i += 20) {
  const batch = needWikiBox.slice(i, i + 20);
  const titles = batch.map(p => parseWikiUrl(getWikiUrl(p)).title).join('|');
  try {
    const data = await fetchJson(`https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=revisions&rvprop=content&rvslots=main&rvsection=0&titles=${encodeURIComponent(titles)}`);
    const norm = new Map((data.query?.normalized ?? []).map(n => [n.from, n.to]));
    const redir = new Map((data.query?.redirects ?? []).map(r => [r.from, r.to]));
    const textByTitle = new Map();
    for (const pg of Object.values(data.query?.pages ?? {})) {
      const content = pg.revisions?.[0]?.slots?.main?.['*'] ?? pg.revisions?.[0]?.['*'];
      if (pg.title && content) textByTitle.set(pg.title, content);
    }
    for (const p of batch) {
      let t = parseWikiUrl(getWikiUrl(p)).title;
      t = norm.get(t) ?? t;
      t = redir.get(t) ?? t;
      const text = textByTitle.get(t);
      if (!text) continue;
      if (!p.website) {
        const site = extractInfoboxWebsite(text);
        if (site) { p.website = site; stats.webAdded++; }
      }
      if (!logoMap[p.id]?.logo && !p.logo && !p154Candidates.has(p.id)) {
        const file = extractInfoboxLogo(text);
        if (file) infoboxLogoFiles.set(p.id, file);
      }
    }
  } catch {}
  await new Promise(r => setTimeout(r, 150));
}

// 4. Resolve imageinfo URLs for all Wikimedia/Wikipedia logo files and download politely
const allWikiFiles = new Map([...infoboxLogoFiles.entries(), ...p154Candidates.entries()]);
console.log(`Phase 4: Resolving ${allWikiFiles.size} Wikimedia/Wikipedia logo URLs...`);
const wikiUrls = new Map();
const fileArr = [...allWikiFiles.entries()];
for (let i = 0; i < fileArr.length; i += 25) {
  const batch = fileArr.slice(i, i + 25);
  const titles = batch.map(([, f]) => 'File:' + f).join('|');
  try {
    const data = await fetchJson(`https://en.wikipedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|mime&iiurlwidth=512&titles=${encodeURIComponent(titles)}`);
    const norm = new Map((data.query?.normalized ?? []).map(n => [n.from, n.to]));
    const infoByTitle = new Map();
    for (const pg of Object.values(data.query?.pages ?? {})) {
      const ii = pg.imageinfo?.[0];
      if (pg.title && ii?.url) infoByTitle.set(pg.title, ii);
    }
    for (const [id, file] of batch) {
      const key = norm.get('File:' + file) ?? ('File:' + file);
      const ii = infoByTitle.get(key);
      if (ii) {
        const isSvg = ii.mime === 'image/svg+xml' || /\.svg$/i.test(file);
        wikiUrls.set(id, { url: isSvg ? ii.url : (ii.thumburl || ii.url), file, isSvg });
      }
    }
  } catch {}
  await new Promise(r => setTimeout(r, 150));
}

for (const [id, info] of wikiUrls.entries()) {
  if (logoMap[id]?.logo) continue;
  try {
    let res;
    for (let attempt = 0; attempt < 3; attempt++) {
      res = await fetch(info.url, { headers: { 'User-Agent': UA }, redirect: 'follow', signal: AbortSignal.timeout(20000) });
      if (res.status !== 429 && res.status !== 503) break;
      await new Promise(r => setTimeout(r, 2500 * (attempt + 1)));
    }
    if (!res?.ok) continue;
    const ct = (res.headers.get('content-type') || '').toLowerCase();
    let buf = Buffer.from(await res.arrayBuffer());
    let ext = info.isSvg ? 'svg' : null;
    if (ct.includes('svg') || (ext === 'svg' && buf.toString('utf8', 0, 250).includes('<svg'))) {
      ext = 'svg';
      const clean = sanitizeSvg(buf.toString('utf8'));
      if (!clean.includes('<svg')) continue;
      buf = Buffer.from(clean, 'utf8');
    } else if (ct.includes('png')) ext = 'png';
    else if (ct.includes('webp')) ext = 'webp';
    else if (ct.includes('jpeg') || ct.includes('jpg')) ext = 'jpg';
    if (!ext || buf.length < 100 || buf.length > 750_000) continue;
    const hash = crypto.createHash('sha256').update(buf).digest('hex');
    await fs.writeFile(path.join(LOGOS_DIR, `${hash}.${ext}`), buf);
    logoMap[id] = {
      logo: `/data/logos/${hash}.${ext}`,
      source: `https://en.wikipedia.org/wiki/File:${encodeURIComponent(info.file.replace(/ /g, '_'))}`,
      license: 'Wikipedia / Wikimedia Commons',
    };
    stats.wikiLogoAdded++;
  } catch {}
  await new Promise(r => setTimeout(r, 1000));
}

// 5. Try official websites for any remaining active parties missing a logo
const needSiteLogo = activeAll.filter(p => !logoMap[p.id]?.logo && !p.logo && p.website);
console.log(`Phase 5: Checking ${needSiteLogo.length} official party websites for logos...`);
async function fetchSiteLogo(p) {
  try {
    const res = await fetch(p.website, { headers: { 'User-Agent': WEB_UA }, redirect: 'follow', signal: AbortSignal.timeout(12000) });
    if (!res.ok) return;
    const html = await res.text();
    const base = res.url;
    const candidates = [];
    for (const m of html.matchAll(/<img[^>]+src=["']([^"']+)["'][^>]*>/gi)) {
      if (/logo|brand|header|site-icon|emblem/i.test(m[0])) candidates.push(m[1]);
    }
    for (const m of html.matchAll(/<link[^>]+rel=["'][^"']*(?:apple-touch-icon|icon)[^"']*["'][^>]+href=["']([^"']+)["']/gi)) candidates.push(m[1]);
    for (const m of html.matchAll(/<link[^>]+href=["']([^"']+)["'][^>]+rel=["'][^"']*(?:apple-touch-icon|icon)[^"']*["']/gi)) candidates.push(m[1]);
    for (const m of html.matchAll(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/gi)) candidates.push(m[1]);
    for (const raw of [...new Set(candidates)].slice(0, 6)) {
      try {
        const u = new URL(raw, base).href;
        if (!/^https?:\/\//i.test(u)) continue;
        const ir = await fetch(u, { headers: { 'User-Agent': WEB_UA }, redirect: 'follow', signal: AbortSignal.timeout(10000) });
        if (!ir.ok) continue;
        const ct = (ir.headers.get('content-type') || '').toLowerCase();
        let buf = Buffer.from(await ir.arrayBuffer());
        let ext = null;
        if (ct.includes('svg') || (u.toLowerCase().includes('.svg') && buf.toString('utf8', 0, 250).includes('<svg'))) {
          ext = 'svg';
          const clean = sanitizeSvg(buf.toString('utf8'));
          if (!clean.includes('<svg')) continue;
          buf = Buffer.from(clean, 'utf8');
        } else if (ct.includes('png')) ext = 'png';
        else if (ct.includes('webp')) ext = 'webp';
        else if (ct.includes('jpeg') || ct.includes('jpg')) ext = 'jpg';
        if (!ext || buf.length < 200 || buf.length > 750_000) continue;
        const hash = crypto.createHash('sha256').update(buf).digest('hex');
        await fs.writeFile(path.join(LOGOS_DIR, `${hash}.${ext}`), buf);
        logoMap[p.id] = { logo: `/data/logos/${hash}.${ext}`, source: u, license: 'Official party website' };
        stats.siteLogoAdded++;
        return;
      } catch {}
    }
  } catch {}
}
for (let i = 0; i < needSiteLogo.length; i += 6) {
  await Promise.all(needSiteLogo.slice(i, i + 6).map(fetchSiteLogo));
}

// Save all files
for (const { file, raw } of loaded) {
  await fs.writeFile(file, JSON.stringify(raw, null, 2) + '\n');
}
await fs.writeFile(LOGO_INDEX_PATH, JSON.stringify(logoIndexRaw, null, 2) + '\n');

console.log('=== ENRICHMENT SUMMARY ===', stats);
for (const { file, list } of loaded) {
  const arr = list.filter(p => p.status === 'active');
  const noLogo = arr.filter(p => !logoMap[p.id]?.logo && !p.logo).length;
  const noQid = arr.filter(p => !p.qid).length;
  const noWeb = arr.filter(p => !p.website).length;
  const noFounded = arr.filter(p => !p.founded).length;
  console.log(file.padEnd(35), 'active:', String(arr.length).padStart(4), '| noLogo:', String(noLogo).padStart(3), '| noQid:', String(noQid).padStart(3), '| noWeb:', String(noWeb).padStart(3), '| noFounded:', String(noFounded).padStart(3));
}
