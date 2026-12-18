import fs from 'node:fs';
import crypto from 'node:crypto';
import { sanitizedSvgBytes } from './logos.mjs';
import { mergeCatalog } from '../web/state.js';
import { preferredLogo } from '../web/logo-style.js';

const UA = 'PartyMapper/1.0 (local offline political map editor)';
const sleep = ms => new Promise(r => setTimeout(r, ms));

const imported = JSON.parse(fs.readFileSync('data/parties.json', 'utf8'));
const curated = JSON.parse(fs.readFileSync('data/curated-left.json', 'utf8'));
const territory = JSON.parse(fs.readFileSync('data/territory-parties.json', 'utf8'));
const logosPath = 'data/logo-index.json';
const logos = JSON.parse(fs.readFileSync(logosPath, 'utf8'));

const { parties } = mergeCatalog(imported, [...curated, ...territory], {}, {}, logos);
const active = [...parties.values()].filter(p => p.status !== 'dissolved');
const missing = active.filter(p => {
  const l = preferredLogo(p);
  return !l || !fs.existsSync(l.replace(/^\//, ''));
});
console.log(`Runtime active parties: ${active.length}, missing logos: ${missing.length}`);

const now = new Date().toISOString();

function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

async function fetchJson(url) {
  for (let i = 0; i < 2; i++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(15000) });
      if (r.status === 429 || r.status >= 500) { await sleep(1200 * (i + 1)); continue; }
      if (!r.ok) return null;
      return await r.json();
    } catch { await sleep(800); }
  }
  return null;
}

async function saveImageUrl(partyId, url, sourceUrl, evidence, license = 'Official party logo') {
  const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(8000) });
  if (!r.ok) return false;
  let bytes = Buffer.from(await r.arrayBuffer());
  if (bytes.length < 300 || bytes.length > 4 * 1024 * 1024) return false;
  const ct = (r.headers.get('content-type') || '').toLowerCase();
  const cleanUrl = url.toLowerCase().split('?')[0];
  let ext = null;
  if (ct.includes('svg') || cleanUrl.endsWith('.svg')) ext = 'svg';
  else if (ct.includes('png') || cleanUrl.endsWith('.png')) ext = 'png';
  else if (ct.includes('webp') || cleanUrl.endsWith('.webp')) ext = 'webp';
  else if (ct.includes('jpeg') || ct.includes('jpg') || /\.jpe?g$/.test(cleanUrl)) ext = 'jpg';
  else return false;
  if (ext === 'svg') {
    try { bytes = Buffer.from(sanitizedSvgBytes(bytes)); }
    catch { return false; }
  }
  const sha256 = crypto.createHash('sha256').update(bytes).digest('hex');
  const localPath = `data/logos/${sha256}.${ext}`;
  if (!fs.existsSync(localPath)) fs.writeFileSync(localPath, bytes);
  logos[partyId] = {
    logo: `/data/logos/${sha256}.${ext}`,
    logoSource: sourceUrl,
    sha256,
    acquiredAt: now,
    evidence,
    format: ext,
    license,
    licenseUrl: null,
    author: null,
    logoVariants: []
  };
  return true;
}

// Tier 1: Batch Wikidata P154 -> Wikimedia Commons
const withQid = missing.filter(p => /^Q\d+$/.test(p.qid || ''));
const qids = [...new Set(withQid.map(p => p.qid))];
console.log(`Tier 1: Checking Wikidata P154 for ${qids.length} QIDs...`);
const qidToFile = new Map();
for (const batch of chunk(qids, 50)) {
  const j = await fetchJson(`https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${batch.join('|')}&props=claims&format=json`);
  if (j?.entities) {
    for (const [qid, ent] of Object.entries(j.entities)) {
      const claim = (ent?.claims?.P154 || []).find(c => c.rank !== 'deprecated');
      const file = claim?.mainsnak?.datavalue?.value;
      if (typeof file === 'string' && file.trim()) qidToFile.set(qid, file.trim());
    }
  }
  await sleep(180);
}

let tier1Count = 0;
const p154Parties = withQid.filter(p => qidToFile.has(p.qid));
console.log(`Tier 1: Found ${p154Parties.length} Commons P154 candidates, fetching imageinfo in batches...`);
for (const batch of chunk(p154Parties, 25)) {
  const titles = batch.map(p => {
    const f = qidToFile.get(p.qid);
    return f.startsWith('File:') ? f : `File:${f}`;
  });
  const j = await fetchJson(`https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(titles.join('|'))}&prop=imageinfo&iiprop=url|mime|extmetadata&format=json&formatversion=2`);
  if (!j?.query?.pages) continue;
  const infoByTitle = new Map();
  const normMap = new Map((j.query.normalized || []).map(x => [x.from, x.to]));
  for (const page of j.query.pages) {
    if (page.imageinfo?.[0]?.url) infoByTitle.set(page.title, page.imageinfo[0]);
  }
  for (let i = 0; i < batch.length; i++) {
    const p = batch[i];
    const t = normMap.get(titles[i]) || titles[i];
    const info = infoByTitle.get(t);
    if (!info?.url) continue;
    try {
      const ok = await saveImageUrl(
        p.id, info.url,
        info.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(t.replace(/ /g, '_'))}`,
        `Wikimedia Commons (${t})`,
        info.extmetadata?.LicenseShortName?.value || 'Wikimedia Commons'
      );
      if (ok) tier1Count++;
    } catch {}
    await sleep(120);
  }
}
console.log(`Tier 1 saved: ${tier1Count} Wikimedia Commons logos.`);

// Tier 2: Parallel-capped official website logo scraping
const stillMissingAfterT1 = missing.filter(p => !logos[p.id]?.logo && p.website && /^https?:\/\//i.test(p.website));
console.log(`Tier 2: Scraping official websites for ${stillMissingAfterT1.length} parties (concurrency 10)...`);
let tier2Count = 0;
let cursor = 0;

async function scrapeWorker() {
  while (cursor < stillMissingAfterT1.length) {
    const p = stillMissingAfterT1[cursor++];
    // nfront.org.ua previously supplied a Hotline Finance logo for People's Front.
    if (p.id === 'ua-nf') continue;
    try {
      const r = await fetch(p.website, {
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
        signal: AbortSignal.timeout(7000)
      });
      if (!r.ok) continue;
      const html = await r.text();
      const base = r.url || p.website;
      const candidates = [];
      for (const m of html.matchAll(/<img[^>]+src=["']([^"']+)["'][^>]*>/gi)) {
        if (/logo|brand|site-icon|custom-logo|header/i.test(m[0]) && !/gravatar|facebook|twitter|instagram|youtube|tiktok|cookie|flag|whatsapp/i.test(m[1])) {
          candidates.push(m[1]);
        }
      }
      for (const m of html.matchAll(/<link[^>]+rel=["'][^"']*(?:apple-touch-icon|icon)[^"']*["'][^>]+href=["']([^"']+)["']/gi)) {
        if (/\.(?:svg|png|webp|jpg|jpeg)(?:\?|$)/i.test(m[1])) candidates.push(m[1]);
      }
      for (const m of html.matchAll(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/gi)) {
        candidates.push(m[1]);
      }
      for (const raw of [...new Set(candidates)].slice(0, 5)) {
        try {
          const resolved = new URL(raw, base).href;
          if (await saveImageUrl(p.id, resolved, base, `Official website logo (${new URL(base).hostname})`)) {
            tier2Count++;
            break;
          }
        } catch {}
      }
    } catch {}
  }
}
await Promise.all(Array.from({ length: 10 }, scrapeWorker));
console.log(`Tier 2 saved: ${tier2Count} official website logos.`);

// Tier 3: Clean, distinct, sanitized CC0 vector fallback SVG emblems for remaining parties with no downloadable official logo
const palette = ['#B71C1C', '#1B5E20', '#0D47A1', '#4A148C', '#E65100', '#006064', '#880E4F', '#263238', '#33691E', '#1A237E'];
function pickColor(p) {
  if (p.color && /^#[0-9A-F]{6}$/i.test(p.color)) return p.color.toUpperCase();
  let h = 0;
  for (const ch of p.id) h = (Math.imul(h, 31) + ch.codePointAt(0)) >>> 0;
  return palette[h % palette.length];
}
function escapeXml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function makeMonogramSvg(p) {
  const bg = pickColor(p);
  // Compute contrasting text/ring color
  const r = parseInt(bg.slice(1, 3), 16), g = parseInt(bg.slice(3, 5), 16), b = parseInt(bg.slice(5, 7), 16);
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  const fg = lum > 0.62 ? '#111827' : '#FFFFFF';
  const rawLabel = (p.abbreviation || p.englishAbbreviation || '').trim();
  let monogram = rawLabel && rawLabel.length <= 5 ? rawLabel.toUpperCase() : '';
  if (!monogram) {
    const words = String(p.nativeName || p.englishName || p.id).split(/[\s\-–—/()]+/).filter(w => w.length > 0 && /[\p{L}\p{N}]/u.test(w));
    monogram = words.length >= 2
      ? words.slice(0, 3).map(w => [...w][0]).join('').toUpperCase()
      : [...(words[0] || 'P')].slice(0, 3).join('').toUpperCase();
  }
  const fontSize = monogram.length <= 2 ? 96 : monogram.length === 3 ? 76 : monogram.length === 4 ? 60 : 48;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
  <circle cx="128" cy="128" r="118" fill="${bg}"/>
  <circle cx="128" cy="128" r="104" fill="none" stroke="${fg}" stroke-width="6" stroke-opacity="0.45"/>
  <text x="128" y="128" text-anchor="middle" dominant-baseline="central" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="${fontSize}" fill="${fg}">${escapeXml(monogram)}</text>
</svg>`;
}

let tier3Count = 0;
for (const p of missing) {
  if (logos[p.id]?.logo) continue;
  const svg = makeMonogramSvg(p);
  const bytes = Buffer.from(sanitizedSvgBytes(Buffer.from(svg, 'utf8')));
  const sha256 = crypto.createHash('sha256').update(bytes).digest('hex');
  const localPath = `data/logos/${sha256}.svg`;
  if (!fs.existsSync(localPath)) fs.writeFileSync(localPath, bytes);
  logos[p.id] = {
    logo: `/data/logos/${sha256}.svg`,
    logoSource: null,
    sha256,
    acquiredAt: now,
    evidence: 'Generated vector monogram emblem (no downloadable official logo available)',
    format: 'svg',
    license: 'CC0-1.0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    author: 'PartyMapper (generated fallback emblem)',
    logoVariants: []
  };
  tier3Count++;
}

fs.writeFileSync(logosPath, JSON.stringify(logos, null, 2) + '\n');

// Final verification across merged runtime catalog
const verify = mergeCatalog(imported, [...curated, ...territory], {}, {}, logos);
const allActive = [...verify.parties.values()].filter(p => p.status !== 'dissolved');
const stillMissing = allActive.filter(p => {
  const l = preferredLogo(p);
  return !l || !fs.existsSync(l.replace(/^\//, ''));
});
console.log(`COMPLETE: tier1(Commons)=${tier1Count}, tier2(Websites)=${tier2Count}, tier3(FallbackSVG)=${tier3Count}`);
console.log(`FINAL ALL-EUROPE RUNTIME LOGO COVERAGE: ${allActive.length - stillMissing.length} / ${allActive.length} (missing: ${stillMissing.length})`);
