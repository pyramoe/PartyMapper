import fs from 'node:fs';

const UA = 'PartyMapper/1.0 (local offline political map editor)';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const FILES = [
  'data/parties.json',
  'data/curated-left.json',
  'data/territory-parties.json',
];

const EP_CANONICAL = new Map([
  ['epp', 'EPP'],
  ['european people\'s party group', 'EPP'],
  ['european people\'s party', 'EPP'],
  ['s&d', 'S&D'],
  ['progressive alliance of socialists and democrats', 'S&D'],
  ['pfe', 'PfE'],
  ['patriots for europe', 'PfE'],
  ['ecr', 'ECR'],
  ['european conservatives and reformists', 'ECR'],
  ['renew', 'Renew'],
  ['renew europe', 'Renew'],
  ['greens/efa', 'Greens/EFA'],
  ['greens–european free alliance', 'Greens/EFA'],
  ['the left', 'The Left'],
  ['the left in the european parliament – gue/ngl', 'The Left'],
  ['esn', 'ESN'],
  ['europe of sovereign nations', 'ESN'],
  ['ni', 'NI'],
  ['non-inscrits', 'NI'],
]);

function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

function stripWiki(raw) {
  if (!raw) return '';
  let s = String(raw);
  s = s.replace(/<!--[\s\S]*?-->/g, '');
  s = s.replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '');
  s = s.replace(/<ref[^>]*\/>/gi, '');
  s = s.replace(/<br\s*\/?>/gi, ', ');
  s = s.replace(/<[^>]+>/g, '');
  // Replace [[Target|Label]] -> Label, [[Target]] -> Target
  s = s.replace(/\[\[[^\]|]+\|([^\]]+)\]\]/g, '$1');
  s = s.replace(/\[\[([^\]]+)\]\]/g, '$1');
  // Unwrap simple templates like {{nowrap|...}}, {{small|...}}, {{lang|...|...}}
  s = s.replace(/\{\{(?:nowrap|small|abbr|ill|lang\|[^|]+)\|([^}|]+)[^}]*\}\}/gi, '$1');
  // Remove remaining templates
  for (let i = 0; i < 3; i++) s = s.replace(/\{\{[^{}]*\}\}/g, '');
  s = s.replace(/''+/g, '');
  s = s.replace(/&nbsp;/gi, ' ').replace(/&ndash;/gi, '–').replace(/&mdash;/gi, '—').replace(/&amp;/gi, '&');
  return s.replace(/\s+/g, ' ').trim();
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
  // Split top-level | key = value lines inside the infobox
  const fields = new Map();
  let curKey = null, curVal = '';
  let d = 0, b = 0;
  for (let i = 0; i < box.length; i++) {
    const ch = box[i], nxt = box[i + 1];
    if (ch === '{' && nxt === '{') { d++; curVal += '{{'; i++; continue; }
    if (ch === '}' && nxt === '}') { d--; curVal += '}}'; i++; continue; }
    if (ch === '[' && nxt === '[') { b++; curVal += '[['; i++; continue; }
    if (ch === ']' && nxt === ']') { b--; curVal += ']]'; i++; continue; }
    if (ch === '|' && d === 1 && b === 0) {
      if (curKey) fields.set(curKey, curVal.trim());
      const rest = box.slice(i + 1);
      const eq = rest.match(/^\s*([a-zA-Z0-9_ -]+?)\s*=/);
      if (eq) {
        curKey = eq[1].trim().toLowerCase().replace(/\s+/g, '_');
        curVal = '';
        i += eq[0].length;
        continue;
      } else {
        curKey = null;
        curVal = '';
      }
    } else if (curKey) {
      curVal += ch;
    }
  }
  if (curKey) fields.set(curKey, curVal.trim());
  return fields;
}

function parseListField(raw) {
  if (!raw) return [];
  let s = String(raw)
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '')
    .replace(/<ref[^>]*\/>/gi, '');
  // Unwrap flatlist / ubl / plainlist / hlist
  s = s.replace(/\{\{\s*(?:ubl|unbulleted list|plainlist|flatlist|hlist|collapsible list)\s*\|/gi, '\n');
  s = s.replace(/<br\s*\/?>/gi, '\n');
  const parts = s.split(/\n|\*|•|\|(?![^\[]*\])/g);
  const out = [];
  for (const part of parts) {
    const clean = stripWiki(part).replace(/^[,;:\-–—\s]+|[,;:\-–—\s]+$/g, '').trim();
    if (!clean || clean.length < 3 || clean.length > 60) continue;
    if (/^(?:title|list|style|class|collapsed|frameless|width|height|hex)=/i.test(clean)) continue;
    if (/^(?:de facto|historically|factions|formerly|until|since|none|unknown|n\/a)/i.test(clean)) continue;
    out.push(clean[0].toUpperCase() + clean.slice(1));
  }
  const seen = new Set();
  return out.filter(x => {
    const k = x.toLowerCase();
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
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
  const clean = stripWiki(raw);
  const ym = /\b(1[89]\d{2}|20[0-2]\d)\b/.exec(clean);
  return ym ? ym[1] : null;
}

function parseSeats(fields, wikiUrl) {
  const entries = [];
  const today = new Date().toISOString().slice(0, 10);
  for (let i = 1; i <= 6; i++) {
    const titleRaw = fields.get(`seats${i}_title`);
    const valRaw = fields.get(`seats${i}`);
    if (!titleRaw || !valRaw) continue;
    const chamber = stripWiki(titleRaw);
    if (!chamber || chamber.length > 80) continue;
    const bar = /\{\{\s*Composition bar\s*\|\s*(\d+)\s*\|\s*(\d+)/i.exec(valRaw);
    if (!bar) continue;
    const seats = Number(bar[1]);
    const total = Number(bar[2]);
    if (!Number.isFinite(seats) || !Number.isFinite(total) || total <= 0 || seats > total) continue;
    entries.push({ chamber, seats, total, checkedAt: today, url: wikiUrl });
  }
  return entries;
}

function parseWebsite(raw) {
  if (!raw) return null;
  const urlTpl = /\{\{\s*(?:URL|official website)\s*\|\s*(?:1=)?([^|}\s]+)/i.exec(raw);
  if (urlTpl) {
    const u = urlTpl[1].trim();
    return /^https?:\/\//i.test(u) ? u : `https://${u}`;
  }
  const http = /(https?:\/\/[^\s\]}|<>"']+)/i.exec(raw);
  return http ? http[1] : null;
}

function extractEnWikiTitle(party) {
  const urls = Array.isArray(party.wikipedia)
    ? party.wikipedia.map(x => typeof x === 'string' ? x : x?.url)
    : Object.values(party.wikipedia || {});
  for (const u of urls) {
    if (typeof u !== 'string') continue;
    const m = /^https?:\/\/en\.wikipedia\.org\/wiki\/(.+)$/i.exec(u);
    if (m) return { title: decodeURIComponent(m[1]).replace(/_/g, ' '), url: u };
  }
  return null;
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

const datasets = FILES.map(file => ({ file, data: JSON.parse(fs.readFileSync(file, 'utf8')) }));
const allParties = datasets.flatMap(d => d.data).filter(p => p.status !== 'dissolved');

const titleToParties = new Map();
for (const p of allParties) {
  const info = extractEnWikiTitle(p);
  if (!info) continue;
  // Only fetch if party is missing at least one valuable field
  if (p.founded && p.position && p.ideologies?.length && p.website && p.parliamentaryRepresentation?.length && p.epGroup) continue;
  if (!titleToParties.has(info.title)) titleToParties.set(info.title, []);
  titleToParties.get(info.title).push({ party: p, url: info.url });
}

const titles = [...titleToParties.keys()];
console.log(`Fetching lead infoboxes for ${titles.length} English Wikipedia pages in ${Math.ceil(titles.length / 50)} batches...`);

const counts = { founded: 0, position: 0, ideologies: 0, website: 0, epGroup: 0, parlRep: 0 };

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
    const wikitext = page.revisions?.[0]?.slots?.main?.content;
    if (!wikitext) continue;
    const fields = parseInfoboxFields(wikitext);
    if (!fields) continue;

    let origTitle = page.title;
    if (redirMap.has(origTitle)) origTitle = redirMap.get(origTitle);
    if (normMap.has(origTitle)) origTitle = normMap.get(origTitle);
    const targets = titleToParties.get(origTitle) || titleToParties.get(page.title) || [];

    for (const { party: p, url: wikiUrl } of targets) {
      if (!p.founded) {
        const f = parseFounded(fields.get('founded'));
        if (f) { p.founded = f; counts.founded++; }
      }
      if (!p.position) {
        const pos = stripWiki(fields.get('position')).replace(/\(.*?\)/g, '').trim();
        if (pos && pos.length >= 4 && pos.length <= 45) {
          p.position = pos[0].toUpperCase() + pos.slice(1);
          counts.position++;
        }
      }
      if (!p.ideologies?.length) {
        const ideos = parseListField(fields.get('ideology'));
        if (ideos.length) {
          p.ideologies = ideos.slice(0, 8);
          counts.ideologies++;
        }
      }
      if (!p.website) {
        const site = parseWebsite(fields.get('website'));
        if (site && /^https?:\/\//i.test(site)) { p.website = site; counts.website++; }
      }
      if (!p.epGroup) {
        const rawEp = stripWiki(fields.get('europarl'));
        const canon = EP_CANONICAL.get(rawEp.toLowerCase());
        if (canon) { p.epGroup = canon; counts.epGroup++; }
      }
      if (!p.parliamentaryRepresentation?.length) {
        const seats = parseSeats(fields, wikiUrl).filter(s => s.seats > 0);
        if (seats.length) {
          p.parliamentaryRepresentation = seats.map(({ chamber, seats: n, checkedAt, url: u }) => ({
            chamber, seats: n, checkedAt, url: u
          }));
          counts.parlRep++;
        }
      }
    }
  }
  await sleep(220);
}

for (const { file, data } of datasets) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
}
console.log('Wikipedia infobox enrichment summary:', JSON.stringify(counts, null, 2));
