import fs from 'node:fs';

const UA = 'PartyMapper/1.0 (https://partymapper.pyramoe.com)';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const FILES = ['data/parties.json', 'data/curated-left.json', 'data/territory-parties.json'];
const EU_COUNTRIES = new Set(['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE']);

const EP_FROM_AFF = new Map([
  ['epp / european people\'s party', 'EPP'],
  ['s&d / progressive alliance of socialists and democrats', 'S&D'],
  ['pfe / patriots for europe', 'PfE'],
  ['ecr / european conservatives and reformists', 'ECR'],
  ['renew / renew europe', 'Renew'],
  ['greens/efa / greens–european free alliance', 'Greens/EFA'],
  ['the left / the left in the european parliament', 'The Left'],
  ['the left / the left in the european parliament – gue/ngl', 'The Left'],
  ['esn / europe of sovereign nations', 'ESN'],
  ['ni / non-inscrits', 'NI'],
]);

const EP_ONLY_AFFS = new Set([
  's&d / progressive alliance of socialists and democrats',
  'greens/efa / greens–european free alliance',
  'renew / renew europe',
  'the left / the left in the european parliament',
  'the left / the left in the european parliament – gue/ngl',
  'ni / non-inscrits',
]);

function normalizePosition(raw) {
  if (!raw) return null;
  const s = String(raw).toLowerCase().replace(/[–—]/g, '-').replace(/\s+/g, ' ').trim();
  if (['far-left', 'left', 'centre-left', 'centre', 'centre-right', 'right', 'far-right', 'syncretic'].includes(s)) return s;
  if (/far-?left|extreme left|ultra-?left/.test(s)) return 'far-left';
  if (/far-?right|extreme right|ultra-?right/.test(s)) return 'far-right';
  if (/centre-?left to left|center-?left to left|left-?wing/.test(s) && !/centre/.test(s)) return 'left';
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

function cleanChamber(name, country) {
  let s = String(name || '').replace(/\}\}+$/g, '').replace(/\{\{.*?\}\}/g, '').replace(/\s+/g, ' ').trim();
  if (/^Seats In Parliament$/i.test(s) && country === 'GE') s = 'Parliament of Georgia';
  return s;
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

const datasets = FILES.map(file => {
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  const list = Array.isArray(raw) ? raw : (raw.records || raw.parties || []);
  return { file, raw, list };
});

const allParties = datasets.flatMap(d => d.list);
const stats = { chambersCleaned: 0, positionsNormalized: 0, epPromoted: 0, wikiFounded: 0, wikiPos: 0, wikiIdeo: 0, wikiWeb: 0, wikiEnName: 0 };

// 1. Clean chambers, normalize positions, and promote EP groups across all active parties
for (const p of allParties) {
  if (p.status !== 'active') continue;
  if (Array.isArray(p.parliamentaryRepresentation) && p.parliamentaryRepresentation.length) {
    const dedup = new Map();
    for (const r of p.parliamentaryRepresentation) {
      const cleaned = cleanChamber(r.chamber, p.country);
      if (cleaned !== r.chamber) stats.chambersCleaned++;
      const key = cleaned.toLowerCase();
      const prev = dedup.get(key);
      if (!prev || (r.checkedAt || '') > (prev.checkedAt || '')) {
        dedup.set(key, { ...r, chamber: cleaned });
      }
    }
    p.parliamentaryRepresentation = [...dedup.values()];
  }
  if (p.position) {
    const norm = normalizePosition(p.position);
    if (norm && norm !== p.position) {
      p.position = norm;
      stats.positionsNormalized++;
    }
  }
  if (EU_COUNTRIES.has(p.country) && Array.isArray(p.europeanAffiliations) && p.europeanAffiliations.length) {
    if (!p.epGroup) {
      for (const aff of p.europeanAffiliations) {
        const ep = EP_FROM_AFF.get(aff.toLowerCase().trim());
        if (ep) { p.epGroup = ep; stats.epPromoted++; break; }
      }
    }
    p.europeanAffiliations = p.europeanAffiliations.filter(a => !EP_ONLY_AFFS.has(a.toLowerCase().trim()));
  }
}

// 2. Targeted Wikipedia infobox enrichment for parliamentary parties missing founded/position/ideologies/website/englishName
const parlNeedsWiki = allParties.filter(p =>
  p.status === 'active'
  && Array.isArray(p.parliamentaryRepresentation) && p.parliamentaryRepresentation.some(r => r.seats > 0)
  && (!p.founded || !p.position || !p.ideologies?.length || !p.website || !p.englishName)
);

const titleMap = new Map();
for (const p of parlNeedsWiki) {
  const title = extractEnWikiTitle(p);
  if (!title) continue;
  if (!titleMap.has(title)) titleMap.set(title, []);
  titleMap.get(title).push(p);
}

const titles = [...titleMap.keys()];
console.log(`Fetching Wikipedia infoboxes for ${titles.length} parliamentary parties needing metadata...`);
for (let i = 0; i < titles.length; i += 50) {
  const batch = titles.slice(i, i + 50);
  const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(batch.join('|'))}&redirects=1&prop=revisions&rvprop=content&rvslots=main&rvsection=0&format=json&formatversion=2`;
  const j = await fetchJson(url);
  if (!j?.query?.pages) continue;
  const normMap = new Map((j.query.normalized || []).map(n => [n.to, n.from]));
  const redirMap = new Map((j.query.redirects || []).map(r => [r.to, r.from]));
  for (const page of j.query.pages) {
    if (page.missing) continue;
    const wikitext = page.revisions?.[0]?.slots?.main?.content;
    if (!wikitext) continue;
    const fields = parseInfoboxFields(wikitext);
    let orig = page.title;
    if (redirMap.has(orig)) orig = redirMap.get(orig);
    if (normMap.has(orig)) orig = normMap.get(orig);
    const targets = titleMap.get(orig) || titleMap.get(page.title) || [];
    for (const p of targets) {
      if (!p.englishName && page.title) {
        p.englishName = page.title.replace(/\s*\([^)]*\)$/, '').trim();
        stats.wikiEnName++;
      }
      if (!fields) continue;
      if (!p.founded) {
        const f = parseFounded(fields.get('founded'));
        if (f) { p.founded = f; stats.wikiFounded++; }
      }
      if (!p.position) {
        const pos = normalizePosition(stripWiki(fields.get('position')));
        if (pos) { p.position = pos; stats.wikiPos++; }
      }
      if (!p.ideologies?.length) {
        const ideos = parseIdeologies(fields.get('ideology'));
        if (ideos.length) { p.ideologies = ideos; stats.wikiIdeo++; }
      }
      if (!p.website) {
        const web = parseWebsite(fields.get('website'));
        if (web && /^https?:\/\//i.test(web)) { p.website = web; stats.wikiWeb++; }
      }
    }
  }
  await sleep(180);
}

for (const { file, raw } of datasets) {
  fs.writeFileSync(file, JSON.stringify(raw, null, 2) + '\n');
}
console.log('Parliamentary metadata polish summary:', JSON.stringify(stats, null, 2));
