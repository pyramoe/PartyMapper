import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { DOMParser, XMLSerializer } from '@xmldom/xmldom';
import { sanitizeLogoSVG } from '../web/svg-sanitize.js';

const UA = 'PartyMapper/1.0 (https://partymapper.pyramoe.com)';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const FILES = ['data/parties.json', 'data/curated-left.json', 'data/territory-parties.json'];

function chunk(arr, n) {
  const out = [];
  for (let i = 0; i < arr.length; i += n) out.push(arr.slice(i, i + n));
  return out;
}

async function fetchJson(url) {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(20000) });
      if (r.status === 429 || r.status >= 500) { await sleep(1500 * (i + 1)); continue; }
      if (!r.ok) return null;
      return await r.json();
    } catch { await sleep(1000 * (i + 1)); }
  }
  return null;
}

function normalizePosition(raw) {
  if (!raw) return null;
  const s = String(raw).toLowerCase().replace(/[–—]/g, '-').replace(/\s+/g, ' ').trim();
  if (['far-left', 'left', 'centre-left', 'centre', 'centre-right', 'right', 'far-right', 'syncretic'].includes(s)) return s;
  if (/far-?left|extreme left|ultra-?left/.test(s)) return 'far-left';
  if (/far-?right|extreme right|ultra-?right/.test(s)) return 'far-right';
  if (/centre-?left to left|center-?left to left/.test(s)) return 'left';
  if (/centre to centre-?left|center to center-?left|centre-?left|center-?left/.test(s)) return 'centre-left';
  if (/centre-?right to right|center-?right to right/.test(s)) return 'right';
  if (/centre to centre-?right|center to center-?right|centre-?right|center-?right/.test(s)) return 'centre-right';
  if (/right-?wing/.test(s)) return 'right';
  if (/left-?wing/.test(s)) return 'left';
  if (/^centr(?:e|ist|ism)|^center/.test(s)) return 'centre';
  if (/big tent|syncretic|single-issue|catch-all|transversal|populist|non-ideological/.test(s)) return 'syncretic';
  return null;
}

function stripWiki(raw) {
  if (!raw) return '';
  return String(raw)
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '')
    .replace(/<ref[^>]*\/>/gi, '')
    .replace(/<br\s*\/?>/gi, ', ')
    .replace(/<[^>]+>/g, '')
    .replace(/\[\[[^\]|]+\|([^\]]+)\]\]/g, '$1')
    .replace(/\[\[([^\]]+)\]\]/g, '$1')
    .replace(/\{\{(?:nowrap|small|abbr|ill|lang\|[^|]+)\|([^}|]+)[^}]*\}\}/gi, '$1')
    .replace(/\{\{[^{}]*\}\}/g, '')
    .replace(/\{\{[^{}]*\}\}/g, '')
    .replace(/''+/g, '')
    .replace(/&nbsp;/gi, ' ').replace(/&ndash;/gi, '–').replace(/&mdash;/gi, '—').replace(/&amp;/gi, '&')
    .replace(/\s+/g, ' ').trim();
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
  let curKey = null, curVal = '', d = 0, b = 0;
  for (let i = 0; i < box.length; i++) {
    const ch = box[i], nxt = box[i + 1];
    if (ch === '{' && nxt === '{') { d++; curVal += '{{'; i++; continue; }
    if (ch === '}' && nxt === '}') { d--; curVal += '}}'; i++; continue; }
    if (ch === '[' && nxt === '[') { b++; curVal += '[['; i++; continue; }
    if (ch === ']' && nxt === ']') { b--; curVal += ']]'; i++; continue; }
    if (ch === '|' && d === 1 && b === 0) {
      if (curKey) fields.set(curKey, curVal.trim());
      const eq = box.slice(i + 1).match(/^\s*([a-zA-Z0-9_ -]+?)\s*=/);
      if (eq) { curKey = eq[1].trim().toLowerCase().replace(/\s+/g, '_'); curVal = ''; i += eq[0].length; continue; }
      curKey = null; curVal = '';
    } else if (curKey) curVal += ch;
  }
  if (curKey) fields.set(curKey, curVal.trim());
  return fields;
}

function parseFounded(raw) {
  if (!raw) return null;
  const tpl = /\{\{\s*(?:start date(?: and age)?|date)\s*\|(?:\s*df=\w+\s*\||\s*mf=\w+\s*\|)*\s*(\d{4})(?:\s*\|\s*(\d{1,2}))?(?:\s*\|\s*(\d{1,2}))?/i.exec(raw);
  if (tpl) {
    const [, y, m, d] = tpl;
    if (m && d) return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
    if (m) return `${y}-${m.padStart(2, '0')}`;
    return y;
  }
  const ym = /\b(1[89]\d{2}|20[0-2]\d)\b/.exec(stripWiki(raw));
  return ym ? ym[1] : null;
}

function parseWebsite(raw) {
  if (!raw) return null;
  const u = /\{\{\s*(?:URL|official website)\s*\|\s*(?:1=)?([^|}\s]+)/i.exec(raw);
  if (u) return /^https?:\/\//i.test(u[1].trim()) ? u[1].trim() : `https://${u[1].trim()}`;
  const h = /(https?:\/\/[^\s\]}|<>"']+)/i.exec(raw);
  return h ? h[1] : null;
}

function parseIdeologies(raw) {
  if (!raw) return [];
  const s = String(raw).replace(/<!--[\s\S]*?-->/g, '').replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '').replace(/<ref[^>]*\/>/gi, '')
    .replace(/\{\{\s*(?:ubl|unbulleted list|plainlist|flatlist|hlist|collapsible list)\s*\|/gi, '\n')
    .replace(/<br\s*\/?>/gi, '\n');
  const out = [];
  for (const part of s.split(/\n|\*|•|\|(?![^\[]*\])/g)) {
    const clean = stripWiki(part).replace(/^[,;:\-–—\s]+|[,;:\-–—\s]+$/g, '').trim();
    if (!clean || clean.length < 3 || clean.length > 55) continue;
    if (/^(?:title|list|style|class|collapsed|frameless|width|height|hex)=/i.test(clean)) continue;
    if (/^(?:de facto|historically|factions|formerly|until|since|none|unknown|n\/a)/i.test(clean)) continue;
    out.push(clean[0].toUpperCase() + clean.slice(1));
  }
  return [...new Map(out.map(x => [x.toLowerCase(), x])).values()].slice(0, 8);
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

const datasets = FILES.map(file => {
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  const list = Array.isArray(raw) ? raw : (raw.records || raw.parties || []);
  return { file, raw, list };
});

const cohort = datasets.flatMap(d => d.list).filter(p => p.status === 'active' && (
  (Array.isArray(p.parliamentaryRepresentation) && p.parliamentaryRepresentation.some(r => r.seats > 0)) ||
  (Array.isArray(p.results) && p.results.length > 0) ||
  Boolean(p.epGroup)
));

const stats = { wdFounded: 0, wdWeb: 0, wdAbbr: 0, wdEn: 0, wdWiki: 0, wikiFounded: 0, wikiPos: 0, wikiIdeo: 0, wikiWeb: 0, wikiAbbr: 0, wikiEn: 0, logosUpgraded: 0 };

// 1. Wikidata batch enrichment for cohort parties with QIDs missing any metadata
const qidParties = cohort.filter(p => p.qid && (!p.founded || !p.website || !p.abbreviation || !p.englishName || !extractEnWikiTitle(p)));
const qids = [...new Set(qidParties.map(p => p.qid))];
console.log(`Fetching Wikidata entities for ${qids.length} parliamentary/EP QIDs...`);
const wdEntities = new Map();
for (const batch of chunk(qids, 50)) {
  const j = await fetchJson(`https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${batch.join('|')}&props=claims|labels|sitelinks&languages=en&sitefilter=enwiki&format=json`);
  for (const [qid, ent] of Object.entries(j?.entities || {})) wdEntities.set(qid, ent);
  await sleep(160);
}

for (const p of qidParties) {
  const ent = wdEntities.get(p.qid);
  if (!ent) continue;
  const claims = ent.claims || {};
  if (!p.englishName && ent.labels?.en?.value) {
    p.englishName = ent.labels.en.value.trim();
    stats.wdEn++;
  }
  if (!p.founded && claims.P571?.[0]?.mainsnak?.datavalue?.value?.time) {
    const t = claims.P571[0].mainsnak.datavalue.value.time;
    const m = /^\+?(\d{4})-(\d{2})-(\d{2})/.exec(t);
    if (m) {
      p.founded = m[2] === '00' ? m[1] : m[3] === '00' ? `${m[1]}-${m[2]}` : `${m[1]}-${m[2]}-${m[3]}`;
      stats.wdFounded++;
    }
  }
  if (!p.website && claims.P856?.[0]?.mainsnak?.datavalue?.value) {
    const w = claims.P856[0].mainsnak.datavalue.value;
    if (/^https?:\/\//i.test(w)) { p.website = w; stats.wdWeb++; }
  }
  if (!p.abbreviation && claims.P1813?.[0]?.mainsnak?.datavalue?.value?.text) {
    const a = claims.P1813[0].mainsnak.datavalue.value.text.trim();
    if (a.length >= 1 && a.length <= 16) { p.abbreviation = a; stats.wdAbbr++; }
  }
  if (!extractEnWikiTitle(p) && ent.sitelinks?.enwiki?.title) {
    const url = `https://en.wikipedia.org/wiki/${encodeURIComponent(ent.sitelinks.enwiki.title.replace(/ /g, '_'))}`;
    if (!Array.isArray(p.wikipedia)) p.wikipedia = [];
    p.wikipedia.push(url);
    stats.wdWiki++;
  }
}

// 2. Wikipedia infobox pass for cohort parties missing any field
const wikiTargets = cohort.filter(p => extractEnWikiTitle(p) && (!p.founded || !p.position || !p.ideologies?.length || !p.website || !p.abbreviation || !p.englishName));
const titleMap = new Map();
for (const p of wikiTargets) {
  const t = extractEnWikiTitle(p);
  if (!titleMap.has(t)) titleMap.set(t, []);
  titleMap.get(t).push(p);
}
const titles = [...titleMap.keys()];
console.log(`Fetching Wikipedia infoboxes for ${titles.length} parliamentary/EP articles...`);
for (const batch of chunk(titles, 50)) {
  const j = await fetchJson(`https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(batch.join('|'))}&redirects=1&prop=revisions&rvprop=content&rvslots=main&rvsection=0&format=json&formatversion=2`);
  if (!j?.query?.pages) continue;
  const normMap = new Map((j.query.normalized || []).map(n => [n.to, n.from]));
  const redirMap = new Map((j.query.redirects || []).map(r => [r.to, r.from]));
  for (const pg of j.query.pages) {
    if (pg.missing) continue;
    const text = pg.revisions?.[0]?.slots?.main?.content;
    if (!text) continue;
    const fields = parseInfoboxFields(text);
    let orig = pg.title;
    if (redirMap.has(orig)) orig = redirMap.get(orig);
    if (normMap.has(orig)) orig = normMap.get(orig);
    const list = titleMap.get(orig) || titleMap.get(pg.title) || [];
    for (const p of list) {
      if (!p.englishName && pg.title) { p.englishName = pg.title.replace(/\s*\([^)]*\)$/, '').trim(); stats.wikiEn++; }
      if (!fields) continue;
      if (!p.founded) { const f = parseFounded(fields.get('founded')); if (f) { p.founded = f; stats.wikiFounded++; } }
      if (!p.position) { const pos = normalizePosition(stripWiki(fields.get('position'))); if (pos) { p.position = pos; stats.wikiPos++; } }
      if (!p.ideologies?.length) { const ideos = parseIdeologies(fields.get('ideology')); if (ideos.length) { p.ideologies = ideos; stats.wikiIdeo++; } }
      if (!p.website) { const w = parseWebsite(fields.get('website')); if (w && /^https?:\/\//i.test(w)) { p.website = w; stats.wikiWeb++; } }
      if (!p.abbreviation) {
        const abbr = stripWiki(fields.get('abbreviation') || fields.get('abbr') || '').split(/[,;]/)[0].trim();
        if (abbr && abbr.length >= 1 && abbr.length <= 14 && !/\s{2,}/.test(abbr)) { p.abbreviation = abbr; stats.wikiAbbr++; }
      }
    }
  }
  await sleep(160);
}

// 3. Upgrade any of the 33 fallback logos on cohort parties via Wikidata P154 or official website
const logoIndex = JSON.parse(fs.readFileSync('data/logo-index.json', 'utf8'));
const fallbackCohort = cohort.filter(p => (logoIndex[p.id]?.evidence || '').includes('Generated vector monogram'));
const fbQids = [...new Set(fallbackCohort.filter(p => p.qid).map(p => p.qid))];
if (fbQids.length) {
  const j = await fetchJson(`https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${fbQids.join('|')}&props=claims&format=json`);
  for (const p of fallbackCohort) {
    const file = j?.entities?.[p.qid]?.claims?.P154?.[0]?.mainsnak?.datavalue?.value;
    if (!file) continue;
    const cm = await fetchJson(`https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent('File:' + file)}&prop=imageinfo&iiprop=url|mime|extmetadata&iiurlwidth=512&format=json`);
    const ii = Object.values(cm?.query?.pages || {})[0]?.imageinfo?.[0];
    const dlUrl = ii?.mime === 'image/svg+xml' ? ii.url : (ii?.thumburl || ii?.url);
    if (!dlUrl) continue;
    try {
      const r = await fetch(dlUrl, { headers: { 'User-Agent': UA }, redirect: 'follow', signal: AbortSignal.timeout(15000) });
      if (!r.ok) continue;
      let buf = Buffer.from(await r.arrayBuffer());
      if (buf.length < 150) continue;
      const isSvg = ii?.mime === 'image/svg+xml';
      const origHash = crypto.createHash('sha256').update(buf).digest('hex');
      if (isSvg) {
        const clean = sanitizeLogoSVG(buf.toString('utf8'), { DOMParser, XMLSerializer });
        if (!clean) continue;
        buf = Buffer.from(clean, 'utf8');
      }
      const hash = crypto.createHash('sha256').update(buf).digest('hex');
      const ext = isSvg ? 'svg' : ((r.headers.get('content-type') || '').includes('png') ? 'png' : 'jpg');
      const filename = `${hash}.${ext}`;
      fs.writeFileSync(path.resolve('data/logos', filename), buf);
      logoIndex[p.id] = {
        logo: `/data/logos/${filename}`,
        logoSource: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, '_'))}`,
        license: ii?.extmetadata?.LicenseShortName?.value || 'Wikimedia Commons',
        licenseUrl: null,
        author: p.nativeName,
        acquiredAt: new Date().toISOString(),
        evidence: 'Wikimedia Commons P154 logo',
        sha256: hash,
        logoVariants: [],
        format: ext,
        originalSha256: origHash,
        sanitized: isSvg
      };
      stats.logosUpgraded++;
      console.log('Upgraded logo:', p.country, p.id, '->', filename);
    } catch { /* skip rate-limited */ }
    await sleep(300);
  }
}

for (const { file, raw } of datasets) fs.writeFileSync(file, JSON.stringify(raw, null, 2) + '\n');
fs.writeFileSync('data/logo-index.json', JSON.stringify(logoIndex, null, 2) + '\n');
console.log('Summary:', JSON.stringify(stats, null, 2));
