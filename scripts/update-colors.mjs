import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { nameKey, countryNames } from './import-parse.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const data = (...parts) => join(root, 'data', ...parts);
const readJson = async path => JSON.parse(await readFile(path, 'utf8'));
const hex6 = value => {
  const m = String(value ?? '').trim().match(/^#?([0-9a-f]{6}|[0-9a-f]{3})$/i);
  if (!m) return null;
  let h = m[1].toUpperCase();
  if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  return '#' + h;
};
const hexToRgb = hex => [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];
const isNeutralHex = hex => {
  const [r, g, b] = hexToRgb(hex);
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const sat = max === 0 ? 0 : (max - min) / max;
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.92 || lum < 0.08 || sat < 0.12;
};

const [wiki, parties, curated, territories, logos] = await Promise.all([
  readJson(data('reference-inspection', 'wikipedia-party-colors.json')),
  readJson(data('parties.json')),
  readJson(data('curated-left.json')),
  readJson(data('territory-parties.json')),
  readJson(data('logo-index.json')),
]);
const epm = (await readFile(data('europe-party-map-snapshot.jsonl'), 'utf8'))
  .split(/\r?\n/).filter(Boolean).map(JSON.parse);
const epmByKey = new Map(epm.map(r => [r.country.toLowerCase() + '/' + r.id, r]));

const wikiMap = new Map();
const resolveWiki = key => {
  let cur = key;
  for (let i = 0; i < 4; i++) {
    if (wiki.full[cur]) return { key: cur, color: hex6(wiki.full[cur]) };
    if (wiki.alternate[cur]) cur = wiki.alternate[cur];
    else break;
  }
  return null;
};
for (const k of [...Object.keys(wiki.full), ...Object.keys(wiki.alternate)]) {
  const res = resolveWiki(k);
  if (res) wikiMap.set(nameKey(k), res);
}

const blockedWikiTargets = new Set(['independent politician', 'independent', 'nonpartisan', 'none', 'other', 'blank', 'invalid']);
const genericNames = new Set([
  'socialist party', 'communist party', 'labour party', 'labor party', 'liberal party', 'green party',
  'democratic party', 'conservative party', 'centre party', 'center party', 'left party', 'pirate party',
  'peoples party', 'people s party', 'social democratic party', 'christian democratic party', 'national party',
  'freedom party', 'progressive party', 'workers party', 'reform party', 'republican party', 'libertarian party',
  'new party', 'the greens', 'the left', 'the democrats', 'greens', 'socialists', 'communists', 'liberals',
  'christian democrats', 'social democrats', 'patriotic party', 'agrarian party', 'peasant party',
  'radicals', 'radical party', 'unity party', 'civic party', 'citizens party', 'humanist party',
  'solidarity', 'alternative', 'alternativa', 'momentum', 'volt', 'alliance', 'forward', 'together',
  'national front', 'popular front', 'left front', 'new left', 'democratic alliance', 'democratic union',
  'socialist alliance', 'communist workers party', 'workers communist party', 'socialist workers party',
  'liberal democratic party', 'national democratic party', 'christian social party', 'independent party',
  'constitutional party', 'pensioners party', 'animal party', 'pirates', 'union', 'democrats',
  'the independents', 'independents', 'nezavisni', 'independent',
]);

const countryAlt = {
  GB: ['UK', 'United Kingdom', 'Great Britain', 'England', 'Scotland', 'Wales', 'Northern Ireland'],
  CZ: ['Czech Republic', 'Czechia'],
  TR: ['Turkey', 'Türkiye'],
  MK: ['North Macedonia', 'Macedonia'],
  BA: ['Bosnia and Herzegovina', 'Bosnia'],
  NL: ['Netherlands', 'the Netherlands'],
  MD: ['Moldova'],
  RU: ['Russia'],
  IE: ['Ireland'],
};

function findWikiColor(party) {
  const accept = (hit, method) => hit && hit.color && !blockedWikiTargets.has(nameKey(hit.key)) ? { ...hit, method } : null;
  for (const s of party.sources ?? []) {
    const u = typeof s === 'string' ? s : s?.url;
    const m = u?.match(/^https:\/\/en\.wikipedia\.org\/wiki\/([^#?]+)/);
    if (m) {
      const title = decodeURIComponent(m[1]).replaceAll('_', ' ');
      const res = accept(resolveWiki(title) ?? wikiMap.get(nameKey(title)), 'enwiki-source');
      if (res) return res;
    }
  }
  const epmKey = logos[party.id]?.europePartyMapLogo?.key;
  const epmRow = epmKey ? epmByKey.get(epmKey) : null;
  if (epmRow?.site === 'enwiki' && epmRow.title) {
    const res = accept(resolveWiki(epmRow.title) ?? wikiMap.get(nameKey(epmRow.title)), 'epm-enwiki');
    if (res) return res;
  }
  const cNames = [countryNames[party.country], ...(countryAlt[party.country] ?? [])].filter(Boolean);
  const rawNames = [...new Set([party.englishName, party.nativeName, ...(party.aliases ?? [])].filter(Boolean))];
  for (const name of rawNames) {
    for (const cn of cNames) {
      for (const candidate of [`${name} (${cn})`, `${name} of ${cn}`, `${name} in ${cn}`]) {
        const res = accept(resolveWiki(candidate) ?? wikiMap.get(nameKey(candidate)), 'country-disambig');
        if (res) return res;
      }
    }
  }
  for (const name of rawNames) {
    const k = nameKey(name);
    if (k.length < 6 || genericNames.has(k)) continue;
    const res = accept(resolveWiki(name) ?? wikiMap.get(k), 'exact-name');
    if (res) return res;
  }
  return null;
}

// Tier 2: Wikidata P465 (sRGB color hex triplet)
async function fetchWikidataColors(qids) {
  const result = new Map();
  const list = [...new Set(qids.filter(q => /^Q\d+$/.test(q ?? '')))];
  for (let i = 0; i < list.length; i += 50) {
    const batch = list.slice(i, i + 50);
    const url = 'https://www.wikidata.org/w/api.php?' + new URLSearchParams({
      action: 'wbgetentities', ids: batch.join('|'), props: 'claims', format: 'json',
    });
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'PartyMapper/1.0 (local offline map editor)' }, signal: AbortSignal.timeout(15000) });
      if (!res.ok) continue;
      const json = await res.json();
      for (const [qid, entity] of Object.entries(json.entities ?? {})) {
        const claims = entity.claims?.P465 ?? [];
        const preferred = claims.find(c => c.rank === 'preferred') ?? claims.find(c => c.rank === 'normal') ?? claims[0];
        const val = preferred?.mainsnak?.datavalue?.value;
        const color = hex6(val);
        if (color) result.set(qid, color);
      }
    } catch {}
  }
  return result;
}

// Tier 3a: Dominant chromatic color from SVG logo
async function extractSvgColor(logoPath) {
  try {
    const text = await readFile(join(root, logoPath.replace(/^\//, '')), 'utf8');
    const counts = new Map();
    for (const m of text.matchAll(/(?:fill|stroke)\s*[:=]\s*["']?(#[0-9a-f]{6}|#[0-9a-f]{3})\b/gi)) {
      const h = hex6(m[1]);
      if (h) counts.set(h, (counts.get(h) ?? 0) + 1);
    }
    const entries = [...counts.entries()].sort((a, b) => b[1] - a[1]);
    const chromatic = entries.find(([h]) => !isNeutralHex(h));
    if (chromatic) return chromatic[0];
    const nonWhite = entries.find(([h]) => {
      const [r, g, b] = hexToRgb(h);
      return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.92;
    });
    return nonWhite?.[0] ?? null;
  } catch { return null; }
}

// Tier 3b: Dominant chromatic color from raster logos via headless Chromium canvas
async function extractRasterColors(logoPaths) {
  const unique = [...new Set(logoPaths.filter(Boolean))];
  if (!unique.length) return new Map();
  const chromePaths = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ].filter(Boolean);
  const exe = chromePaths.find(p => existsSync(p));
  if (!exe) return new Map();

  // Build data URIs for each raster file
  const items = [];
  for (const p of unique) {
    try {
      const buf = await readFile(join(root, p.replace(/^\//, '')));
      const ext = p.split('.').pop().toLowerCase();
      const mime = ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : null;
      if (mime) items.push({ path: p, src: `data:${mime};base64,${buf.toString('base64')}` });
    } catch {}
  }
  if (!items.length) return new Map();

  const html = `<!doctype html><script>
  const items = ${JSON.stringify(items)};
  (async () => {
    const out = {};
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    for (const item of items) {
      try {
        const img = new Image();
        await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = item.src; });
        const w = Math.min(96, img.naturalWidth || 64), h = Math.min(96, img.naturalHeight || 64);
        canvas.width = w; canvas.height = h;
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        const data = ctx.getImageData(0, 0, w, h).data;
        const buckets = new Map();
        for (let i = 0; i < data.length; i += 4) {
          if (data[i + 3] < 160) continue;
          const r = data[i], g = data[i + 1], b = data[i + 2];
          const max = Math.max(r, g, b), min = Math.min(r, g, b);
          const sat = max === 0 ? 0 : (max - min) / max;
          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          if (lum > 0.90 || lum < 0.08 || sat < 0.18) continue;
          const br = (r >> 4) << 4, bg = (g >> 4) << 4, bb = (b >> 4) << 4;
          const k = (br << 16) | (bg << 8) | bb;
          const cur = buckets.get(k) || { n: 0, sr: 0, sg: 0, sb: 0 };
          cur.n++; cur.sr += r; cur.sg += g; cur.sb += b;
          buckets.set(k, cur);
        }
        let best = null;
        for (const cur of buckets.values()) if (!best || cur.n > best.n) best = cur;
        if (best) {
          const hex = v => Math.round(v).toString(16).padStart(2, '0').toUpperCase();
          out[item.path] = '#' + hex(best.sr / best.n) + hex(best.sg / best.n) + hex(best.sb / best.n);
        }
      } catch {}
    }
    document.body.textContent = 'COLOR_JSON:' + JSON.stringify(out);
  })();
  </script><body></body>`;

  const htmlPath = data('reference-inspection', 'extract-raster-colors.tmp.html');
  await writeFile(htmlPath, html);
  const stdout = await new Promise((resolve, reject) => {
    const proc = spawn(exe, ['--headless', '--no-sandbox', '--disable-gpu', '--virtual-time-budget=15000', '--dump-dom', 'file:///' + htmlPath.replaceAll('\\', '/')], { stdio: ['ignore', 'pipe', 'ignore'] });
    const chunks = [];
    proc.stdout.on('data', c => chunks.push(c));
    proc.on('close', () => resolve(Buffer.concat(chunks).toString('utf8')));
    proc.on('error', reject);
  });
  const m = stdout.match(/COLOR_JSON:(\{[\s\S]*?\})<\/body>/);
  return new Map(Object.entries(m ? JSON.parse(m[1]) : {}));
}

const datasets = [
  ['parties.json', parties],
  ['curated-left.json', curated],
  ['territory-parties.json', territories],
];
const allActive = datasets.flatMap(([, list]) => list.filter(p => p.status === 'active'));

// Pass 1: Wikipedia
const wikiHits = new Map();
const remainingAfterWiki = [];
for (const p of allActive) {
  const hit = findWikiColor(p);
  if (hit) wikiHits.set(p.id, hit);
  else remainingAfterWiki.push(p);
}

// Pass 2: Wikidata P465 for remaining with QIDs
const wdColors = await fetchWikidataColors(remainingAfterWiki.map(p => p.qid));
const remainingAfterWd = [];
const wdHits = new Map();
for (const p of remainingAfterWiki) {
  if (p.qid && wdColors.has(p.qid)) wdHits.set(p.id, wdColors.get(p.qid));
  else remainingAfterWd.push(p);
}

// Pass 3: Logo extraction for remaining without Wikipedia/Wikidata color
const svgHits = new Map();
const rasterNeeded = [];
for (const p of remainingAfterWd) {
  const logo = logos[p.id]?.logo;
  if (!logo) continue;
  if (/\.svg$/i.test(logo)) {
    const c = await extractSvgColor(logo);
    if (c) svgHits.set(p.id, c);
  } else {
    rasterNeeded.push({ id: p.id, logo });
  }
}
const rasterMap = await extractRasterColors(rasterNeeded.map(x => x.logo));
const rasterHits = new Map();
for (const { id, logo } of rasterNeeded) {
  if (rasterMap.has(logo)) rasterHits.set(id, rasterMap.get(logo));
}

const summary = { wikipedia: 0, wikidata: 0, logoSvg: 0, logoRaster: 0, preserved: 0, stillMissing: 0, updatedCount: 0, filledCount: 0 };
const audit = {};
for (const [filename, list] of datasets) {
  for (const p of list) {
    if (p.status !== 'active') continue;
    const oldColor = hex6(p.color);
    let newColor = null, source = null;
    if (oldColor && p.colorSource) {
      newColor = oldColor;
      source = p.colorSource;
      summary.preserved++;
    } else if (wikiHits.has(p.id)) {
      newColor = wikiHits.get(p.id).color;
      source = 'wikipedia:' + wikiHits.get(p.id).key;
      summary.wikipedia++;
    } else if (wdHits.has(p.id)) {
      newColor = wdHits.get(p.id);
      source = 'wikidata:' + p.qid;
      summary.wikidata++;
    } else if (svgHits.has(p.id)) {
      newColor = svgHits.get(p.id);
      source = 'logo-svg';
      summary.logoSvg++;
    } else if (rasterHits.has(p.id)) {
      newColor = rasterHits.get(p.id);
      source = 'logo-raster';
      summary.logoRaster++;
    } else if (oldColor) {
      newColor = oldColor;
      source = 'preserved';
      summary.preserved++;
    } else {
      summary.stillMissing++;
    }
    if (newColor) {
      if (!oldColor) summary.filledCount++;
      else if (oldColor !== newColor) summary.updatedCount++;
      p.color = newColor;
      audit[p.id] = { color: newColor, source };
    }
  }
  await writeFile(data(filename), JSON.stringify(list, null, 2) + '\n');
}
await writeFile(data('color-report.json'), JSON.stringify({ capturedAt: new Date().toISOString(), summary, entries: audit }, null, 2) + '\n');
console.log('Color update summary:', summary);
