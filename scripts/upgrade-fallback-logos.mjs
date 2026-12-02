import fs from 'node:fs';
import crypto from 'node:crypto';
import { sanitizedSvgBytes } from './logos.mjs';
import { mergeCatalog } from '../web/state.js';

const UA = 'PartyMapper/1.0 (local offline political map editor; contact: local)';
const sleep = ms => new Promise(r => setTimeout(r, ms));

const imported = JSON.parse(fs.readFileSync('data/parties.json', 'utf8'));
const curated = JSON.parse(fs.readFileSync('data/curated-left.json', 'utf8'));
const territory = JSON.parse(fs.readFileSync('data/territory-parties.json', 'utf8'));
const logosPath = 'data/logo-index.json';
const logos = JSON.parse(fs.readFileSync(logosPath, 'utf8'));

const { parties } = mergeCatalog(imported, [...curated, ...territory], {}, {}, logos);
const fallbacks = [...parties.values()].filter(p => {
  if (p.status === 'dissolved') return false;
  const e = logos[p.id];
  return !e?.logo || e?.author?.includes('generated fallback') || e?.evidence?.includes('Generated vector');
});
console.log(`Targeting ${fallbacks.length} parties currently using fallback monograms...`);

const now = new Date().toISOString();
function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

async function fetchJson(url) {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(20000) });
      if (r.status === 429 || r.status >= 500) { await sleep(1500 * (i + 1)); continue; }
      if (!r.ok) return null;
      return await r.json();
    } catch { await sleep(1000); }
  }
  return null;
}

async function downloadWikiImage(partyId, info, title, host) {
  const urlsToTry = [info.url];
  if (info.thumburl && info.thumburl !== info.url) urlsToTry.push(info.thumburl);

  for (const url of urlsToTry) {
    try {
      await sleep(200);
      const r = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(12000) });
      if (!r.ok) continue;
      let bytes = Buffer.from(await r.arrayBuffer());
      if (bytes.length < 250 || bytes.length > 5 * 1024 * 1024) continue;
      const ct = (r.headers.get('content-type') || info.mime || '').toLowerCase();
      const cleanUrl = url.toLowerCase().split('?')[0];
      let ext = null;
      if (ct.includes('svg') || cleanUrl.endsWith('.svg')) ext = 'svg';
      else if (ct.includes('png') || cleanUrl.endsWith('.png')) ext = 'png';
      else if (ct.includes('webp') || cleanUrl.endsWith('.webp')) ext = 'webp';
      else if (ct.includes('jpeg') || ct.includes('jpg') || /\.jpe?g$/.test(cleanUrl)) ext = 'jpg';
      else continue;
      if (ext === 'svg') {
        try { bytes = Buffer.from(sanitizedSvgBytes(bytes)); }
        catch { continue; } // Fall through to PNG thumburl!
      }
      const sha256 = crypto.createHash('sha256').update(bytes).digest('hex');
      const localPath = `data/logos/${sha256}.${ext}`;
      if (!fs.existsSync(localPath)) fs.writeFileSync(localPath, bytes);
      logos[partyId] = {
        logo: `/data/logos/${sha256}.${ext}`,
        logoSource: info.descriptionurl || `https://${host}/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`,
        sha256,
        acquiredAt: now,
        evidence: `Wikimedia (${host}) ${title}`,
        format: ext,
        license: info.extmetadata?.LicenseShortName?.value || 'Wikimedia',
        licenseUrl: info.extmetadata?.LicenseUrl?.value || null,
        author: null,
        logoVariants: []
      };
      return true;
    } catch {}
  }
  return false;
}

// Pass A: Wikidata P154 -> Commons (with proper UA + thumburl PNG fallback!)
const withQid = fallbacks.filter(p => /^Q\d+$/.test(p.qid || ''));
const qids = [...new Set(withQid.map(p => p.qid))];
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

let upgradedA = 0;
const p154Targets = withQid.filter(p => qidToFile.has(p.qid));
console.log(`Pass A: Found ${p154Targets.length} Commons P154 candidates...`);
for (const batch of chunk(p154Targets, 25)) {
  const titles = batch.map(p => {
    const f = qidToFile.get(p.qid);
    return f.startsWith('File:') ? f : `File:${f}`;
  });
  const j = await fetchJson(`https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(titles.join('|'))}&prop=imageinfo&iiprop=url|mime|extmetadata&iiurlwidth=512&format=json&formatversion=2`);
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
    if (!info) continue;
    if (await downloadWikiImage(p.id, info, t, 'commons.wikimedia.org')) upgradedA++;
  }
}
console.log(`Pass A upgraded: ${upgradedA} parties with real Wikimedia Commons logos.`);

// Pass B: English Wikipedia infobox `| logo =` for remaining fallback parties with en.wikipedia links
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

const stillFallback = fallbacks.filter(p => logos[p.id]?.author?.includes('generated fallback') || logos[p.id]?.evidence?.includes('Generated vector'));
const titleToParties = new Map();
for (const p of stillFallback) {
  const t = extractEnWikiTitle(p);
  if (!t) continue;
  if (!titleToParties.has(t)) titleToParties.set(t, []);
  titleToParties.get(t).push(p);
}

const partyLogoFiles = []; // { party, fileTitle }
console.log(`Pass B: Scanning ${titleToParties.size} English Wikipedia infoboxes for | logo =...`);
for (const batch of chunk([...titleToParties.keys()], 40)) {
  const j = await fetchJson(`https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(batch.join('|'))}&redirects=1&prop=revisions&rvprop=content&rvslots=main&rvsection=0&format=json&formatversion=2`);
  if (!j?.query?.pages) continue;
  const normMap = new Map((j.query.normalized || []).map(x => [x.to, x.from]));
  const redirMap = new Map((j.query.redirects || []).map(x => [x.to, x.from]));
  for (const page of j.query.pages) {
    if (page.missing) continue;
    const wt = page.revisions?.[0]?.slots?.main?.content || '';
    const m = /\|\s*logo\s*=\s*(?:\[\[(?:File|Image):([^\]|]+)|([^|\n{}\[\]]+\.(?:svg|png|jpg|jpeg|webp)))/i.exec(wt);
    const file = (m?.[1] || m?.[2] || '').trim();
    if (!file || /flag|map|coat|portrait|photo/i.test(file)) continue;
    let orig = page.title;
    if (redirMap.has(orig)) orig = redirMap.get(orig);
    if (normMap.has(orig)) orig = normMap.get(orig);
    for (const p of (titleToParties.get(orig) || titleToParties.get(page.title) || [])) {
      partyLogoFiles.push({ party: p, fileTitle: file.startsWith('File:') ? file : `File:${file}` });
    }
  }
  await sleep(200);
}

let upgradedB = 0;
console.log(`Pass B: Found ${partyLogoFiles.length} English Wikipedia infobox logo files...`);
for (const batch of chunk(partyLogoFiles, 25)) {
  const titles = batch.map(x => x.fileTitle);
  const j = await fetchJson(`https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(titles.join('|'))}&prop=imageinfo&iiprop=url|mime|extmetadata&iiurlwidth=512&format=json&formatversion=2`);
  if (!j?.query?.pages) continue;
  const infoByTitle = new Map();
  const normMap = new Map((j.query.normalized || []).map(x => [x.from, x.to]));
  for (const page of j.query.pages) {
    if (page.imageinfo?.[0]?.url) infoByTitle.set(page.title, page.imageinfo[0]);
  }
  for (const { party, fileTitle } of batch) {
    const t = normMap.get(fileTitle) || fileTitle;
    const info = infoByTitle.get(t);
    if (!info) continue;
    if (await downloadWikiImage(party.id, info, t, 'en.wikipedia.org')) upgradedB++;
  }
}

fs.writeFileSync(logosPath, JSON.stringify(logos, null, 2) + '\n');
const remainingFallbacks = fallbacks.filter(p => logos[p.id]?.author?.includes('generated fallback') || logos[p.id]?.evidence?.includes('Generated vector')).length;
console.log(`UPGRADE COMPLETE: Pass A (Commons)=+${upgradedA}, Pass B (en.wikipedia)=+${upgradedB}, remaining fallbacks=${remainingFallbacks}`);
