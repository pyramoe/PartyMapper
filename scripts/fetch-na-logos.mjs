import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import path from 'node:path';

const UA = 'PartyMapper/1.0 (https://partymapper.pyramoe.com; offline-map-builder)';
const NA_PATH = new URL('../data/north-america-parties.json', import.meta.url);
const LOGO_INDEX_PATH = new URL('../data/logo-index.json', import.meta.url);
const LOGOS_DIR = path.resolve('data/logos');

const parties = JSON.parse(await fs.readFile(NA_PATH, 'utf8'));
const logoIndexRaw = JSON.parse(await fs.readFile(LOGO_INDEX_PATH, 'utf8'));
const logoMap = logoIndexRaw.logos ?? logoIndexRaw;

function wikiTitle(url) {
  if (Array.isArray(url)) return url.map(wikiTitle).find(Boolean);
  if (!url) return null;
  const m = String(url).match(/en\.wikipedia\.org\/wiki\/(.+)$/);
  return m ? decodeURIComponent(m[1]).replace(/_/g, ' ') : null;
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

function sanitizeSvg(text) {
  return text
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/javascript:/gi, '');
}

function extractInfoboxLogo(wikitext) {
  if (!wikitext) return null;
  const m = wikitext.match(/\|\s*logo\s*=\s*(?:\[\[(?:File|Image):)?\s*([^|\[\]\n<{]+?\.(?:svg|png|jpe?g|webp))/i);
  if (!m) return null;
  return m[1].replace(/^(?:File|Image):/i, '').trim();
}

// Find missing logos via Wikipedia lead wikitext infobox
const missing = parties.filter(p => !logoMap[p.id]?.logo && wikiTitle(p.wikipedia));
console.log(`Checking Wikipedia infoboxes for ${missing.length} NA parties without logos...`);

const fileByPartyId = new Map();
for (let i = 0; i < missing.length; i += 20) {
  const batch = missing.slice(i, i + 20);
  const titles = batch.map(p => wikiTitle(p.wikipedia)).join('|');
  try {
    const data = await fetchJson(`https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=revisions&rvprop=content&rvslots=main&rvsection=0&titles=${encodeURIComponent(titles)}`);
    const normMap = new Map((data.query?.normalized ?? []).map(n => [n.from, n.to]));
    const redirMap = new Map((data.query?.redirects ?? []).map(r => [r.from, r.to]));
    const textByTitle = new Map();
    for (const page of Object.values(data.query?.pages ?? {})) {
      const content = page.revisions?.[0]?.slots?.main?.['*'] ?? page.revisions?.[0]?.['*'];
      if (page.title && content) textByTitle.set(page.title, content);
    }
    for (const p of batch) {
      let t = wikiTitle(p.wikipedia);
      t = normMap.get(t) ?? t;
      t = redirMap.get(t) ?? t;
      const logoFile = extractInfoboxLogo(textByTitle.get(t));
      if (logoFile) fileByPartyId.set(p.id, logoFile);
    }
  } catch (err) {
    console.warn('Wiki infobox batch error:', err.message);
  }
  await new Promise(r => setTimeout(r, 150));
}

console.log(`Extracted ${fileByPartyId.size} Wikipedia infobox logos.`);

// Resolve direct image URLs via Wikipedia imageinfo API in batches of 25
const urlByPartyId = new Map();
const fileEntries = [...fileByPartyId.entries()];
for (let i = 0; i < fileEntries.length; i += 25) {
  const batch = fileEntries.slice(i, i + 25);
  const titles = batch.map(([, f]) => 'File:' + f).join('|');
  try {
    const data = await fetchJson(`https://en.wikipedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|mime&iiurlwidth=512&titles=${encodeURIComponent(titles)}`);
    const normMap = new Map((data.query?.normalized ?? []).map(n => [n.from, n.to]));
    const infoByTitle = new Map();
    for (const page of Object.values(data.query?.pages ?? {})) {
      const ii = page.imageinfo?.[0];
      if (page.title && ii?.url) infoByTitle.set(page.title, ii);
    }
    for (const [id, file] of batch) {
      const key = normMap.get('File:' + file) ?? ('File:' + file);
      const ii = infoByTitle.get(key);
      if (ii) {
        const isSvg = ii.mime === 'image/svg+xml' || /\.svg$/i.test(file);
        urlByPartyId.set(id, { url: isSvg ? ii.url : (ii.thumburl || ii.url), file, isSvg });
      }
    }
  } catch (err) {
    console.warn('imageinfo batch error:', err.message);
  }
  await new Promise(r => setTimeout(r, 150));
}

console.log(`Resolved ${urlByPartyId.size} downloadable logo URLs.`);

let downloaded = 0;
let failed = 0;
for (const [id, info] of urlByPartyId.entries()) {
  try {
    let res;
    for (let attempt = 0; attempt < 3; attempt++) {
      res = await fetch(info.url, { headers: { 'User-Agent': UA }, redirect: 'follow', signal: AbortSignal.timeout(20000) });
      if (res.status !== 429 && res.status !== 503) break;
      await new Promise(r => setTimeout(r, 2500 * (attempt + 1)));
    }
    if (!res.ok) { failed++; continue; }
    const ct = (res.headers.get('content-type') || '').toLowerCase();
    let buf = Buffer.from(await res.arrayBuffer());
    let ext = info.isSvg ? 'svg' : 'png';
    if (ct.includes('svg') || (ext === 'svg' && buf.toString('utf8', 0, 250).includes('<svg'))) {
      ext = 'svg';
      const clean = sanitizeSvg(buf.toString('utf8'));
      if (!clean.includes('<svg')) { failed++; continue; }
      buf = Buffer.from(clean, 'utf8');
    } else if (ct.includes('png')) ext = 'png';
    else if (ct.includes('webp')) ext = 'webp';
    else if (ct.includes('jpeg') || ct.includes('jpg')) ext = 'jpg';
    else { failed++; continue; }
    if (buf.length < 80 || buf.length > 750_000) { failed++; continue; }
    const hash = crypto.createHash('sha256').update(buf).digest('hex');
    const rel = `/data/logos/${hash}.${ext}`;
    await fs.writeFile(path.join(LOGOS_DIR, `${hash}.${ext}`), buf);
    logoMap[id] = {
      logo: rel,
      source: `https://en.wikipedia.org/wiki/File:${encodeURIComponent(info.file.replace(/ /g, '_'))}`,
      license: 'Wikipedia / Wikimedia Commons',
    };
    downloaded++;
  } catch {
    failed++;
  }
  await new Promise(r => setTimeout(r, 1100));
}

await fs.writeFile(LOGO_INDEX_PATH, JSON.stringify(logoIndexRaw, null, 2) + '\n');
const withLogo = parties.filter(p => logoMap[p.id]?.logo).length;
console.log(`Infobox pass done! Downloaded: ${downloaded}, failed: ${failed}. Total NA parties with logos: ${withLogo}/${parties.length}`);
