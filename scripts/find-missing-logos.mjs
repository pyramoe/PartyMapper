import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

const UA = 'PartyMapper/1.0 (https://partymapper.pyramoe.com; offline-map-builder)';
const WEB_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';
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

async function fetchJson(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

function extractInfoboxLogo(wikitext) {
  if (!wikitext) return null;
  const m = wikitext.match(/\|\s*(?:logo|logotipo|emblema|sigle|símbolo)\s*=\s*(?:\[\[(?:File|Image|Archivo|Fichier|Bestand):)?\s*([^|\[\]\n<{]+?\.(?:svg|png|jpe?g|webp))/i);
  if (!m) return null;
  const file = m[1].replace(/^(?:File|Image|Archivo|Fichier|Bestand):/i, '').trim();
  if (/flag_of|map_of|coat_of_arms|locator|blank|portrait|president|governor|leader|rally|march|protest/i.test(file)) return null;
  return file;
}

const loaded = [];
for (const file of DATA_FILES) {
  const raw = JSON.parse(await fs.readFile(file, 'utf8'));
  const list = Array.isArray(raw) ? raw : (raw.parties ?? []);
  loaded.push({ file, raw, list });
}
const logoIndexRaw = JSON.parse(await fs.readFile(LOGO_INDEX_PATH, 'utf8'));
const logoMap = logoIndexRaw.logos ?? logoIndexRaw;

const missing = loaded.flatMap(d => d.list).filter(p => p.status === 'active' && !logoMap[p.id]?.logo && !p.logo);
console.log(`Starting logo hunt for ${missing.length} active parties without logos...`);

const fileCandidates = new Map(); // id -> { lang, file }

// 1. Check Wikidata sitelinks (eswiki, frwiki, nlwiki, dewiki, enwiki) for parties with QIDs
const withQid = missing.filter(p => p.qid);
const wikiTargets = new Map(); // lang -> [{ p, title }]
const addWikiTarget = (lang, p, title) => {
  if (!wikiTargets.has(lang)) wikiTargets.set(lang, []);
  wikiTargets.get(lang).push({ p, title });
};

for (let i = 0; i < withQid.length; i += 45) {
  const batch = withQid.slice(i, i + 45);
  const ids = [...new Set(batch.map(p => p.qid))].join('|');
  try {
    const data = await fetchJson(`https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=sitelinks&ids=${ids}`);
    for (const p of batch) {
      const sl = data.entities?.[p.qid]?.sitelinks;
      if (!sl) continue;
      for (const [site, lang] of [['eswiki', 'es'], ['frwiki', 'fr'], ['nlwiki', 'nl'], ['dewiki', 'de'], ['enwiki', 'en']]) {
        if (sl[site]?.title) addWikiTarget(lang, p, sl[site].title);
      }
    }
  } catch {}
  await new Promise(r => setTimeout(r, 120));
}

// 2. For MX / QC / GP / MQ / BL / MF / PM / AW / CW / SX / BQ / PR parties without QID, search local-language Wikipedia by nativeName
const langForCountry = { MX: 'es', PR: 'es', GP: 'fr', MQ: 'fr', BL: 'fr', MF: 'fr', PM: 'fr', AW: 'nl', CW: 'nl', SX: 'nl', BQ: 'nl', US: 'en', CA: 'en' };
for (const p of missing) {
  if (p.qid) continue;
  const lang = p.regions?.includes('CA-QC') ? 'fr' : (langForCountry[p.country] ?? 'en');
  addWikiTarget(lang, p, p.nativeName);
}

console.log('Checking infoboxes across languages:', [...wikiTargets.entries()].map(([l, a]) => `${l}:${a.length}`).join(', '));
for (const [lang, items] of wikiTargets.entries()) {
  for (let i = 0; i < items.length; i += 20) {
    const batch = items.slice(i, i + 20);
    const titles = batch.map(x => x.title).join('|');
    try {
      const data = await fetchJson(`https://${lang}.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=revisions&rvprop=content&rvslots=main&rvsection=0&titles=${encodeURIComponent(titles)}`);
      const norm = new Map((data.query?.normalized ?? []).map(n => [n.from, n.to]));
      const redir = new Map((data.query?.redirects ?? []).map(r => [r.from, r.to]));
      const textByTitle = new Map();
      for (const pg of Object.values(data.query?.pages ?? {})) {
        const content = pg.revisions?.[0]?.slots?.main?.['*'] ?? pg.revisions?.[0]?.['*'];
        if (pg.title && content) textByTitle.set(pg.title, content);
      }
      for (const { p, title } of batch) {
        if (fileCandidates.has(p.id)) continue;
        let t = norm.get(title) ?? title;
        t = redir.get(t) ?? t;
        const file = extractInfoboxLogo(textByTitle.get(t));
        if (file) fileCandidates.set(p.id, { lang, file });
      }
    } catch {}
    await new Promise(r => setTimeout(r, 150));
  }
}

console.log(`Found ${fileCandidates.size} multi-language Wikipedia infobox logo candidates.`);

// 3. Resolve & download Wikipedia/Commons logos
let wikiDownloaded = 0;
const byLang = new Map();
for (const [id, info] of fileCandidates.entries()) {
  if (!byLang.has(info.lang)) byLang.set(info.lang, []);
  byLang.get(info.lang).push([id, info.file]);
}

const resolvedUrls = new Map();
for (const [lang, entries] of byLang.entries()) {
  for (let i = 0; i < entries.length; i += 20) {
    const batch = entries.slice(i, i + 20);
    const titles = batch.map(([, f]) => 'File:' + f).join('|');
    try {
      const data = await fetchJson(`https://${lang}.wikipedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|mime&iiurlwidth=512&titles=${encodeURIComponent(titles)}`);
      const norm = new Map((data.query?.normalized ?? []).map(n => [n.from, n.to]));
      const infoByTitle = new Map();
      for (const pg of Object.values(data.query?.pages ?? {})) {
        const ii = pg.imageinfo?.[0];
        if (pg.title && ii?.url) infoByTitle.set(pg.title, ii);
      }
      for (const [id, file] of batch) {
        const key = norm.get('File:' + file) ?? ('File:' + file);
        const ii = infoByTitle.get(key) ?? [...infoByTitle.entries()].find(([k]) => k.toLowerCase().endsWith(file.toLowerCase()))?.[1];
        if (ii) {
          const isSvg = ii.mime === 'image/svg+xml' || /\.svg$/i.test(file);
          resolvedUrls.set(id, { url: isSvg ? ii.url : (ii.thumburl || ii.url), file, lang, isSvg });
        }
      }
    } catch {}
    await new Promise(r => setTimeout(r, 150));
  }
}

for (const [id, info] of resolvedUrls.entries()) {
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
      source: `https://${info.lang}.wikipedia.org/wiki/File:${encodeURIComponent(info.file.replace(/ /g, '_'))}`,
      license: 'Wikipedia / Wikimedia Commons',
    };
    wikiDownloaded++;
    console.log(`  WIKI (${info.lang}): ${id} -> ${info.file}`);
  } catch {}
  await new Promise(r => setTimeout(r, 1000));
}

// 4. Expanded official-website scrape (with real browser UA, header/nav <img>, twitter:image, og:image, inline <svg>)
const stillMissingWithSite = missing.filter(p => !logoMap[p.id]?.logo && p.website);
console.log(`Trying expanded official-site logo scrape for ${stillMissingWithSite.length} parties...`);
let siteDownloaded = 0;

async function tryWebsite(p) {
  try {
    const res = await fetch(p.website, {
      headers: { 'User-Agent': WEB_UA, 'Accept': 'text/html,application/xhtml+xml,*/*' },
      redirect: 'follow', signal: AbortSignal.timeout(12000),
    });
    if (!res.ok) return;
    const html = await res.text();
    const base = res.url;
    const candidates = [];
    // Prioritize logo images
    for (const m of html.matchAll(/<img[^>]+src=["']([^"']+)["'][^>]*>/gi)) {
      if (/logo|brand|header|navbar|emblem|escudo|simbolo|custom-logo/i.test(m[0])) candidates.push(m[1]);
    }
    // Check first <img> inside <header> or <nav>
    const headerMatch = html.match(/<header[\s\S]{0,6000}?<\/header>/i);
    if (headerMatch) {
      for (const m of headerMatch[0].matchAll(/<img[^>]+src=["']([^"']+)["']/gi)) candidates.push(m[1]);
    }
    for (const m of html.matchAll(/<link[^>]+rel=["'][^"']*(?:apple-touch-icon|icon)[^"']*["'][^>]+href=["']([^"']+)["']/gi)) candidates.push(m[1]);
    for (const m of html.matchAll(/<link[^>]+href=["']([^"']+)["'][^>]+rel=["'][^"']*(?:apple-touch-icon|icon)[^"']*["']/gi)) candidates.push(m[1]);
    for (const m of html.matchAll(/<meta[^>]+(?:property|name)=["'](?:og:image|twitter:image)["'][^>]+content=["']([^"']+)["']/gi)) candidates.push(m[1]);

    for (const raw of [...new Set(candidates)].slice(0, 8)) {
      try {
        if (raw.startsWith('data:')) continue;
        const u = new URL(raw, base).href;
        if (!/^https?:\/\//i.test(u) || /\.ico(?:\?|$)/i.test(u)) continue;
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
        if (!ext || buf.length < 250 || buf.length > 750_000) continue;
        const hash = crypto.createHash('sha256').update(buf).digest('hex');
        await fs.writeFile(path.join(LOGOS_DIR, `${hash}.${ext}`), buf);
        logoMap[p.id] = { logo: `/data/logos/${hash}.${ext}`, source: u, license: 'Official party website' };
        siteDownloaded++;
        console.log(`  SITE: ${p.id} -> ${u} (${ext})`);
        return;
      } catch {}
    }
  } catch {}
}

for (let i = 0; i < stillMissingWithSite.length; i += 6) {
  await Promise.all(stillMissingWithSite.slice(i, i + 6).map(tryWebsite));
}

await fs.writeFile(LOGO_INDEX_PATH, JSON.stringify(logoIndexRaw, null, 2) + '\n');
const remaining = loaded.flatMap(d => d.list).filter(p => p.status === 'active' && !logoMap[p.id]?.logo && !p.logo);
console.log(`Done! Added ${wikiDownloaded} Wikipedia/Commons logos + ${siteDownloaded} official website logos. Remaining without logo: ${remaining.length}/${loaded.flatMap(d => d.list).filter(p => p.status === 'active').length}`);
