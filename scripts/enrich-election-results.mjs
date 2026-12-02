import fs from 'node:fs';

const UA = 'PartyMapper/1.0 (local offline political map editor)';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const FILES = [
  'data/parties.json',
  'data/curated-left.json',
  'data/territory-parties.json',
];

const ELECTIONS = [
  ['AD', '2023 Andorran parliamentary election', '2023-04-02'],
  ['AL', '2025 Albanian parliamentary election', '2025-05-11'],
  ['AM', '2021 Armenian parliamentary election', '2021-06-20'],
  ['AT', '2024 Austrian legislative election', '2024-09-29'],
  ['AX', '2023 Ålandic legislative election', '2023-10-15'],
  ['AZ', '2024 Azerbaijani parliamentary election', '2024-09-01'],
  ['BA', '2022 Bosnian general election', '2022-10-02'],
  ['BE', '2024 Belgian federal election', '2024-06-09'],
  ['BG', 'October 2024 Bulgarian parliamentary election', '2024-10-27'],
  ['CH', '2023 Swiss federal election', '2023-10-22'],
  ['CY', '2021 Cypriot legislative election', '2021-05-30'],
  ['CZ', '2025 Czech parliamentary election', '2025-10-04'],
  ['CZ', '2021 Czech parliamentary election', '2021-10-09'],
  ['DE', '2025 German federal election', '2025-02-23'],
  ['DK', '2022 Danish general election', '2022-11-01'],
  ['EE', '2023 Estonian parliamentary election', '2023-03-05'],
  ['ES', '2023 Spanish general election', '2023-07-23'],
  ['FI', '2023 Finnish parliamentary election', '2023-04-02'],
  ['FO', '2022 Faroese general election', '2022-12-08'],
  ['FR', '2024 French legislative election', '2024-06-30'],
  ['GB', '2024 United Kingdom general election', '2024-07-04'],
  ['GE', '2024 Georgian parliamentary election', '2024-10-26'],
  ['GI', '2023 Gibraltar general election', '2023-10-12'],
  ['GL', '2025 Greenlandic general election', '2025-03-11'],
  ['GR', 'June 2023 Greek parliamentary election', '2023-06-25'],
  ['HR', '2024 Croatian parliamentary election', '2024-04-17'],
  ['HU', '2022 Hungarian parliamentary election', '2022-04-03'],
  ['IE', '2024 Irish general election', '2024-11-29'],
  ['IS', '2024 Icelandic parliamentary election', '2024-11-30'],
  ['IT', '2022 Italian general election', '2022-09-25'],
  ['JE', '2022 Jersey general election', '2022-06-22'],
  ['KZ', '2023 Kazakh legislative election', '2023-03-19'],
  ['LI', '2025 Liechtenstein general election', '2025-02-09'],
  ['LT', '2024 Lithuanian parliamentary election', '2024-10-13'],
  ['LU', '2023 Luxembourg general election', '2023-10-08'],
  ['LV', '2022 Latvian parliamentary election', '2022-10-01'],
  ['MD', '2025 Moldovan parliamentary election', '2025-09-28'],
  ['MD', '2021 Moldovan parliamentary election', '2021-07-11'],
  ['ME', '2023 Montenegrin parliamentary election', '2023-06-11'],
  ['MK', '2024 North Macedonian parliamentary election', '2024-05-08'],
  ['MT', '2022 Maltese general election', '2022-03-26'],
  ['NL', '2023 Dutch general election', '2023-11-22'],
  ['NO', '2025 Norwegian parliamentary election', '2025-09-08'],
  ['NO', '2021 Norwegian parliamentary election', '2021-09-13'],
  ['PL', '2023 Polish parliamentary election', '2023-10-15'],
  ['PT', '2025 Portuguese legislative election', '2025-05-18'],
  ['PT', '2024 Portuguese legislative election', '2024-03-10'],
  ['RO', '2024 Romanian parliamentary election', '2024-12-01'],
  ['RS', '2023 Serbian parliamentary election', '2023-12-17'],
  ['RU', '2021 Russian legislative election', '2021-09-19'],
  ['SE', '2022 Swedish general election', '2022-09-11'],
  ['SI', '2022 Slovenian parliamentary election', '2022-04-24'],
  ['SK', '2023 Slovak parliamentary election', '2023-09-30'],
  ['SM', '2024 San Marino general election', '2024-06-09'],
  ['TR', '2023 Turkish parliamentary election', '2023-05-14'],
  ['UA', '2019 Ukrainian parliamentary election', '2019-07-21'],
  ['XK', '2025 Kosovan parliamentary election', '2025-02-09'],
];

function norm(s) {
  return String(s || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .replace(/['’`\-–—/.,()]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripWiki(raw) {
  return String(raw || '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '')
    .replace(/<ref[^>]*\/>/gi, '')
    .replace(/\[\[[^\]|]+\|([^\]]+)\]\]/g, '$1')
    .replace(/\[\[([^\]]+)\]\]/g, '$1')
    .replace(/\{\{[^{}]*\}\}/g, '')
    .replace(/''+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseNum(raw) {
  const s = stripWiki(raw).replace(/,/g, '').replace(/\s+/g, '');
  const m = /^-?\d+(?:\.\d+)?/.exec(s);
  return m ? Number(m[0]) : null;
}

function extractElectionResultTemplates(wikitext) {
  const results = [];
  const rx = /\{\{\s*Election\s+results\b/gi;
  let m;
  while ((m = rx.exec(wikitext)) !== null) {
    let depth = 0, end = m.index;
    for (let i = m.index; i < wikitext.length - 1; i++) {
      if (wikitext[i] === '{' && wikitext[i + 1] === '{') { depth++; i++; }
      else if (wikitext[i] === '}' && wikitext[i + 1] === '}') {
        depth--; i++;
        if (depth === 0) { end = i + 1; break; }
      }
    }
    const tpl = wikitext.slice(m.index, end);
    const fields = new Map();
    let curKey = null, curVal = '';
    let d = 0, b = 0;
    for (let i = 0; i < tpl.length; i++) {
      const ch = tpl[i], nxt = tpl[i + 1];
      if (ch === '{' && nxt === '{') { d++; curVal += '{{'; i++; continue; }
      if (ch === '}' && nxt === '}') { d--; curVal += '}}'; i++; continue; }
      if (ch === '[' && nxt === '[') { b++; curVal += '[['; i++; continue; }
      if (ch === ']' && nxt === ']') { b--; curVal += ']]'; i++; continue; }
      if (ch === '|' && d === 1 && b === 0) {
        if (curKey) fields.set(curKey, curVal.trim());
        const rest = tpl.slice(i + 1);
        const eq = rest.match(/^\s*([a-zA-Z0-9_ -]+?)\s*=/);
        if (eq) {
          curKey = eq[1].trim().toLowerCase().replace(/\s+/g, '');
          curVal = '';
          i += eq[0].length;
          continue;
        } else { curKey = null; curVal = ''; }
      } else if (curKey) {
        curVal += ch;
      }
    }
    if (curKey) fields.set(curKey, curVal.trim());

    // Collect partyN, votesN, seatsN
    const rows = [];
    let totalVotes = 0;
    for (let n = 1; n <= 120; n++) {
      const partyRaw = fields.get(`party${n}`);
      if (!partyRaw) continue;
      const party = stripWiki(partyRaw);
      // Prefer PR / list votes (votesN or prvotesN or listvotesN)
      const votes = parseNum(fields.get(`votes${n}`) ?? fields.get(`prvotes${n}`) ?? fields.get(`listvotes${n}`) ?? fields.get(`votes1_${n}`));
      const seats = parseNum(fields.get(`seats${n}`) ?? fields.get(`totalseats${n}`) ?? fields.get(`sc${n}`));
      if (votes != null && votes > 0) totalVotes += votes;
      rows.push({ party, votes, seats });
    }
    if (rows.length >= 2 && totalVotes > 0) {
      results.push({ rows, totalVotes });
    }
  }
  // Pick the largest table (most rows)
  results.sort((a, b) => b.rows.length - a.rows.length);
  return results[0] || null;
}

const datasets = FILES.map(file => ({ file, data: JSON.parse(fs.readFileSync(file, 'utf8')) }));
const allParties = datasets.flatMap(d => d.data).filter(p => p.status !== 'dissolved');

// Build lookup map per country: normalized name -> party[]
const lookupByCountry = new Map();
for (const p of allParties) {
  if (!lookupByCountry.has(p.country)) lookupByCountry.set(p.country, new Map());
  const cmap = lookupByCountry.get(p.country);
  const keys = new Set([
    p.nativeName, p.englishName, p.abbreviation, p.englishAbbreviation,
    ...(p.aliases || []),
  ].filter(Boolean).map(norm).filter(k => k.length >= 2));
  // Also add en.wikipedia title
  const urls = Array.isArray(p.wikipedia) ? p.wikipedia.map(x => x?.url || x) : Object.values(p.wikipedia || {});
  for (const u of urls) {
    const wm = /^https?:\/\/en\.wikipedia\.org\/wiki\/(.+)$/i.exec(String(u || ''));
    if (wm) keys.add(norm(decodeURIComponent(wm[1]).replace(/_/g, ' ')));
  }
  for (const k of keys) {
    if (!cmap.has(k)) cmap.set(k, []);
    cmap.get(k).push(p);
  }
}

// Fetch election articles in batches of 20
let addedResults = 0, pagesUsed = 0;
const coveredCountries = new Set();

for (let i = 0; i < ELECTIONS.length; i += 20) {
  const batch = ELECTIONS.slice(i, i + 20);
  const titles = batch.map(e => e[1]);
  const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(titles.join('|'))}&redirects=1&prop=revisions&rvprop=content&rvslots=main&format=json&formatversion=2`;
  const r = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(25000) });
  if (!r.ok) continue;
  const j = await r.json();
  const pageByTitle = new Map();
  const normMap = new Map();
  for (const n of (j.query?.normalized || [])) normMap.set(n.from, n.to);
  const redirMap = new Map();
  for (const rd of (j.query?.redirects || [])) redirMap.set(rd.from, rd.to);
  for (const page of (j.query?.pages || [])) {
    if (!page.missing) pageByTitle.set(page.title, page);
  }

  for (const [country, title, date] of batch) {
    if (coveredCountries.has(country)) continue;
    let resolved = normMap.get(title) || title;
    resolved = redirMap.get(resolved) || resolved;
    const page = pageByTitle.get(resolved);
    const wikitext = page?.revisions?.[0]?.slots?.main?.content;
    if (!wikitext) continue;
    const parsed = extractElectionResultTemplates(wikitext);
    if (!parsed) continue;
    coveredCountries.add(country);
    pagesUsed++;
    const sourceUrl = 'https://en.wikipedia.org/wiki/' + encodeURIComponent(resolved.replace(/ /g, '_'));
    const cmap = lookupByCountry.get(country) || new Map();
    let matchedInCountry = 0;
    for (const row of parsed.rows) {
      const k = norm(row.party);
      if (k.length < 2) continue;
      const hits = cmap.get(k);
      if (!hits || hits.length !== 1) continue; // Only unambiguous 1-to-1 matches!
      const p = hits[0];
      const voteShare = row.votes != null ? Math.round((row.votes / parsed.totalVotes) * 10000) / 100 : null;
      if (voteShare == null && row.seats == null) continue;
      if (!Array.isArray(p.results)) p.results = [];
      // Skip if party already has a result from the same or newer year
      const latestExisting = p.results.reduce((max, r) => (r.date || '') > max ? (r.date || '') : max, '');
      if (latestExisting >= date.slice(0, 4)) continue;
      p.results.push({
        date,
        election: title,
        ...(voteShare != null ? { voteShare } : {}),
        ...(row.seats != null ? { seats: row.seats } : {}),
        source: sourceUrl,
      });
      addedResults++;
      matchedInCountry++;
    }
    if (matchedInCountry > 0) console.log(`  ${country} (${title}): +${matchedInCountry} results`);
  }
  await sleep(300);
}

for (const { file, data } of datasets) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
}
console.log(`Election results enrichment complete: ${pagesUsed} election pages parsed, +${addedResults} party results added.`);
