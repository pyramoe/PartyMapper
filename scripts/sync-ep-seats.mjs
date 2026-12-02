import fs from 'node:fs';

const UA = 'PartyMapper/1.0 (https://partymapper.pyramoe.com)';
const EP_GROUPS = ['EPP', 'S&D', 'PfE', 'ECR', 'Renew', 'Greens/EFA', 'The Left', 'ESN', 'NI'];
const COUNTRY_MAP = {
  Austria: 'AT', Belgium: 'BE', Bulgaria: 'BG', Croatia: 'HR', Cyprus: 'CY',
  'Czech Republic': 'CZ', Czechia: 'CZ', Denmark: 'DK', Estonia: 'EE', Finland: 'FI',
  France: 'FR', Germany: 'DE', Greece: 'GR', Hungary: 'HU', Ireland: 'IE',
  Italy: 'IT', Latvia: 'LV', Lithuania: 'LT', Luxembourg: 'LU', Malta: 'MT',
  Netherlands: 'NL', Poland: 'PL', Portugal: 'PT', Romania: 'RO', Slovakia: 'SK',
  Slovenia: 'SI', Spain: 'ES', Sweden: 'SE'
};
const EP_URL = 'https://en.wikipedia.org/wiki/2024_European_Parliament_election';

function norm(s) {
  return String(s || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

const u = 'https://en.wikipedia.org/w/api.php?action=parse&page=2024_European_Parliament_election&section=48&prop=wikitext&format=json';
const res = await (await fetch(u, { headers: { 'User-Agent': UA } })).json();
const wikitext = res.parse?.wikitext?.['*'] || '';

// Parse rows from the wikitable
const rows = wikitext.split(/\n\|-/).slice(3);
const entries = [];

for (const row of rows) {
  const flagM = /\{\{flagicon\|([^|}]+)\}\}/i.exec(row);
  if (!flagM) continue;
  const countryName = flagM[1].trim();
  const country = COUNTRY_MAP[countryName];
  if (!country) continue;

  // Split cells starting with newline + |
  const rawCells = row.split(/\n\|/).slice(1);
  // First cell is country, then 9 pairs of (party_cell, change_cell)
  for (let g = 0; g < 9; g++) {
    const cell = rawCells[1 + g * 2];
    if (!cell) continue;
    const epGroup = EP_GROUPS[g];
    // Strip leading style="..." |
    const content = cell.replace(/^[^|\n]*\|/, '').replace(/<!--[\s\S]*?-->/g, '').replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '').replace(/<ref[^>]*\/>/gi, '');
    const items = content.split(/<br\s*\/?>/gi);
    for (const item of items) {
      const m = /(\d+)\s*\((.+)\)/.exec(item);
      if (!m) continue;
      const seats = Number(m[1]);
      if (!Number.isInteger(seats) || seats <= 0) continue;
      const inner = m[2];
      // Extract all wikilinks [[Target|Label]] or [[Target]]
      const links = [...inner.matchAll(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g)].map(x => ({
        title: x[1].trim(),
        label: (x[2] || x[1]).trim()
      }));
      if (!links.length) continue;
      // Prefer the last wikilink when formatted as "[[Coalition]]: [[Party]]"
      const pick = inner.includes(':') && links.length > 1 ? links[links.length - 1] : links[0];
      entries.push({ country, epGroup, seats, title: pick.title, label: pick.label, allLinks: links });
    }
  }
}

console.log(`Parsed ${entries.length} EP party-group entries totaling ${entries.reduce((s, e) => s + e.seats, 0)} MEPs across ${new Set(entries.map(e => e.country)).size} EU states.`);

// Batch-resolve Wikidata QIDs for all parsed Wikipedia titles
const uniqueTitles = [...new Set(entries.flatMap(e => e.allLinks.map(l => l.title)))];
const titleToQid = new Map();
for (let i = 0; i < uniqueTitles.length; i += 50) {
  const batch = uniqueTitles.slice(i, i + 50);
  const api = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(batch.join('|'))}&redirects=1&prop=pageprops&ppprop=wikibase_item&format=json&formatversion=2`;
  const j = await (await fetch(api, { headers: { 'User-Agent': UA } })).json();
  const normMap = new Map((j.query?.normalized || []).map(n => [n.to, n.from]));
  const redirMap = new Map((j.query?.redirects || []).map(r => [r.to, r.from]));
  for (const pg of j.query?.pages || []) {
    const qid = pg.pageprops?.wikibase_item;
    if (!qid) continue;
    titleToQid.set(pg.title, qid);
    let orig = pg.title;
    if (redirMap.has(orig)) { orig = redirMap.get(orig); titleToQid.set(orig, qid); }
    if (normMap.has(orig)) { orig = normMap.get(orig); titleToQid.set(orig, qid); }
  }
}

const FILES = ['data/parties.json', 'data/curated-left.json'];
const datasets = FILES.map(file => {
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  const list = Array.isArray(raw) ? raw : (raw.records || raw.parties || []);
  return { file, raw, list };
});
const allParties = datasets.flatMap(d => d.list).filter(p => p.status === 'active');

function findMatches(entry) {
  const byCountry = allParties.filter(p => p.country === entry.country);
  // 1. Exact QID match
  const qid = titleToQid.get(entry.title);
  if (qid) {
    const qHits = byCountry.filter(p => p.qid === qid);
    if (qHits.length) return qHits;
  }
  // 2. Exact enwiki title match
  const nTitle = norm(entry.title);
  const wHits = byCountry.filter(p => {
    const urls = Array.isArray(p.wikipedia) ? p.wikipedia.map(x => typeof x === 'string' ? x : x?.url) : [];
    return urls.some(u => {
      const m = /^https?:\/\/en\.wikipedia\.org\/wiki\/(.+)$/i.exec(u || '');
      return m && norm(decodeURIComponent(m[1]).replace(/_/g, ' ')) === nTitle;
    });
  });
  if (wHits.length) return wHits;
  // 3. Exact abbreviation or name match within country
  const nLabel = norm(entry.label);
  const nameHits = byCountry.filter(p =>
    norm(p.abbreviation) === nLabel ||
    norm(p.nativeName) === nLabel ||
    norm(p.englishName) === nLabel ||
    norm(p.nativeName) === nTitle ||
    norm(p.englishName) === nTitle ||
    (p.aliases || []).some(a => norm(a) === nLabel || norm(a) === nTitle)
  );
  if (nameHits.length) return nameHits;
  // 4. Try coalition link if present
  if (entry.allLinks.length > 1) {
    const cq = titleToQid.get(entry.allLinks[0].title);
    if (cq) {
      const cHits = byCountry.filter(p => p.qid === cq);
      if (cHits.length) return cHits;
    }
  }
  return [];
}

// Aggregate seats per matched party ID (in case a party splits seats or has multiple rows)
const partyEpMap = new Map();
const unmatched = [];
for (const entry of entries) {
  const matches = findMatches(entry);
  if (!matches.length) {
    unmatched.push(`${entry.country} ${entry.epGroup} ${entry.seats} (${entry.title} | ${entry.label})`);
    continue;
  }
  for (const p of matches) {
    const prev = partyEpMap.get(p.id) || { party: p, seats: 0, epGroup: entry.epGroup };
    prev.seats += entry.seats;
    if (entry.seats >= prev.seats / 2) prev.epGroup = entry.epGroup;
    partyEpMap.set(p.id, prev);
  }
}

const today = new Date().toISOString().slice(0, 10);
let updatedCount = 0;
for (const { party, seats, epGroup } of partyEpMap.values()) {
  party.epGroup = epGroup;
  const reps = Array.isArray(party.parliamentaryRepresentation) ? party.parliamentaryRepresentation : [];
  const filtered = reps.filter(r => !/^european parliament$/i.test(String(r.chamber || '').trim()));
  party.parliamentaryRepresentation = [
    ...filtered,
    { chamber: 'European Parliament', seats, checkedAt: today, url: EP_URL }
  ];
  updatedCount++;
}

for (const { file, raw } of datasets) {
  fs.writeFileSync(file, JSON.stringify(raw, null, 2) + '\n');
}

const matchedMeps = [...partyEpMap.values()].reduce((s, x) => s + x.seats, 0);
console.log(`Updated ${updatedCount} party records (${matchedMeps} MEPs matched). Unmatched entries (${unmatched.length}):`);
for (const u of unmatched) console.log('  UNMATCHED:', u);
