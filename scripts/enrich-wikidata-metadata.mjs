import fs from 'node:fs';

const UA = 'PartyMapper/1.0 (local offline political map editor)';
const sleep = ms => new Promise(r => setTimeout(r, ms));

const FILES = [
  'data/parties.json',
  'data/curated-left.json',
  'data/territory-parties.json',
];

const EP_GROUP_QIDS = new Map([
  ['Q635616', 'EPP'],
  ['Q507343', 'S&D'],
  ['Q126956455', 'PfE'],
  ['Q1345559', 'ECR'],
  ['Q64590784', 'Renew'],
  ['Q751731', 'Greens/EFA'],
  ['Q753751', 'The Left'],
  ['Q127325505', 'ESN'],
  ['Q1440626', 'NI'],
]);

const EU_AFFILIATIONS = new Map([
  ['Q208242', "European People's Party"],
  ['Q220945', 'Party of European Socialists'],
  ['Q212198', 'Alliance of Liberals and Democrats for Europe Party'],
  ['Q950179', 'European Green Party'],
  ['Q202649', 'Party of the European Left'],
  ['Q1577483', 'European Conservatives and Reformists Party'],
  ['Q126956455', 'Patriots.eu'],
  ['Q20856862', 'Patriots.eu'],
  ['Q639430', 'European Free Alliance'],
  ['Q753827', 'European Democratic Party'],
  ['Q1434124', 'European Christian Political Movement'],
  ['Q55637269', 'Volt Europa'],
  ['Q127325505', 'Europe of Sovereign Nations'],
  ['Q128000909', 'Europe of Sovereign Nations'],
  ['Q130222177', 'European Left Alliance for the People and the Planet'],
  ['Q2892203', 'European Pirate Party'],
  ['Q20987654', 'Animal Politics EU'],
  ['Q1656565', 'European Communist Action'],
  ['Q113537949', 'Now the People'],
  ['Q22675803', 'DiEM25'],
]);

const INTL_AFFILIATIONS = new Map([
  ['Q159454', 'SI / Socialist International'],
  ['Q13361001', 'PA / Progressive Alliance'],
  ['Q159841', 'LI / Liberal International'],
  ['Q841190', 'IDU / International Democracy Union'],
  ['Q242006', 'CDI / Centrist Democrat International'],
  ['Q1191944', 'GG / Global Greens'],
  ['Q1848883', 'IMCWP / International Meeting of Communist and Workers\' Parties'],
  ['Q463506', 'FI / Fourth International'],
  ['Q219428', 'FI / Fourth International'],
  ['Q126114328', 'RCI / Revolutionary Communist International'],
  ['Q1518229', 'IST / International Socialist Tendency'],
  ['Q957054', 'ISA / International Socialist Alternative'],
  // CWI membership is checked against the section directory. Q158073 spans the 2019 split.
  ['Q742560', 'PPI / Pirate Parties International'],
  ['Q48797023', 'PI / Progressive International'],
]);

const POSITION_MAP = new Map([
  ['Q1129409', 'Far-left'],
  ['Q164597', 'Left-wing'],
  ['Q737014', 'Centre-left'],
  ['Q6587194', 'Centre'],
  ['Q844090', 'Centre-right'],
  ['Q76074', 'Right-wing'],
  ['Q204481', 'Far-right'],
  ['Q1546396', 'Big tent'],
  ['Q1423107', 'Syncretic'],
  ['Q1881964', 'Centre-left to left-wing'],
  ['Q25410862', 'Centre-right to right-wing'],
]);

const COUNTRY_WIKI = {
  SE: 'svwiki', NO: 'nowiki', DK: 'dawiki', FI: 'fiwiki', IS: 'iswiki',
  EE: 'etwiki', LV: 'lvwiki', LT: 'ltwiki', DE: 'dewiki', AT: 'dewiki',
  CH: 'dewiki', LI: 'dewiki', FR: 'frwiki', BE: 'nlwiki', NL: 'nlwiki',
  LU: 'lbwiki', ES: 'eswiki', PT: 'ptwiki', IT: 'itwiki', SM: 'itwiki',
  PL: 'plwiki', CZ: 'cswiki', SK: 'skwiki', HU: 'huwiki', RO: 'rowiki',
  MD: 'rowiki', BG: 'bgwiki', GR: 'elwiki', CY: 'elwiki', HR: 'hrwiki',
  SI: 'slwiki', RS: 'srwiki', BA: 'bswiki', ME: 'srwiki', MK: 'mkwiki',
  AL: 'sqwiki', XK: 'sqwiki', UA: 'ukwiki', BY: 'bewiki', RU: 'ruwiki',
  TR: 'trwiki', GE: 'kawiki', AM: 'hywiki', AZ: 'azwiki', KZ: 'kkwiki',
  AD: 'cawiki', MT: 'mtwiki', FO: 'fowiki', GL: 'klwiki',
};

function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

function normalizeTag(tag) {
  const s = String(tag || '').trim().replace(/\s+/g, ' ');
  if (!s) return null;
  return s[0].toUpperCase() + s.slice(1);
}

function dedupeCI(arr, transform = s => s) {
  const seen = new Set();
  const out = [];
  for (const item of (Array.isArray(arr) ? arr : [])) {
    const val = transform(String(item || '').trim().replace(/\s+/g, ' '));
    if (!val) continue;
    const key = val.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(val);
  }
  return out;
}

function claimIds(entity, prop) {
  const list = entity?.claims?.[prop] || [];
  const ids = [];
  for (const claim of list) {
    if (claim.rank === 'deprecated') continue;
    // Skip ended memberships if P582 (end time) is present
    if (claim.qualifiers?.P582?.length) continue;
    const id = claim.mainsnak?.datavalue?.value?.id;
    if (id) ids.push(id);
  }
  return ids;
}

function claimString(entity, prop) {
  const list = entity?.claims?.[prop] || [];
  const preferred = list.find(c => c.rank === 'preferred' && !c.qualifiers?.P582?.length);
  const chosen = preferred || list.find(c => c.rank !== 'deprecated' && !c.qualifiers?.P582?.length) || list[0];
  const val = chosen?.mainsnak?.datavalue?.value;
  if (typeof val === 'string') return val.trim();
  if (val && typeof val.text === 'string') return val.text.trim();
  return null;
}

function claimFounded(entity) {
  const list = entity?.claims?.P571 || [];
  const chosen = list.find(c => c.rank === 'preferred') || list.find(c => c.rank !== 'deprecated');
  const val = chosen?.mainsnak?.datavalue?.value;
  if (!val?.time) return null;
  const m = /^\+?(\d{4})-(\d{2})-(\d{2})/.exec(val.time);
  if (!m) return null;
  const [, y, mo, d] = m;
  if (val.precision >= 11 && mo !== '00' && d !== '00') return `${y}-${mo}-${d}`;
  if (val.precision === 10 && mo !== '00') return `${y}-${mo}`;
  return y;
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
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(20000) });
      if (r.status === 429 || r.status >= 500) {
        await sleep(1500 * (attempt + 1));
        continue;
      }
      if (!r.ok) return null;
      return await r.json();
    } catch {
      await sleep(1000 * (attempt + 1));
    }
  }
  return null;
}

const datasets = FILES.map(file => ({ file, data: JSON.parse(fs.readFileSync(file, 'utf8')) }));
const allParties = datasets.flatMap(d => d.data).filter(p => p.status !== 'dissolved');

// Step 1: Resolve missing QIDs from English Wikipedia URLs
const wikiTitleToParties = new Map();
for (const p of allParties) {
  if (p.qid) continue;
  const title = extractEnWikiTitle(p);
  if (!title) continue;
  if (!wikiTitleToParties.has(title)) wikiTitleToParties.set(title, []);
  wikiTitleToParties.get(title).push(p);
}

let resolvedQids = 0;
if (wikiTitleToParties.size > 0) {
  for (const batch of chunk([...wikiTitleToParties.keys()], 50)) {
    const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(batch.join('|'))}&redirects=1&prop=pageprops&ppprop=wikibase_item&format=json`;
    const j = await fetchJson(url);
    if (!j?.query?.pages) continue;
    const normMap = new Map();
    for (const n of (j.query.normalized || [])) normMap.set(n.to, n.from);
    const redirMap = new Map();
    for (const r of (j.query.redirects || [])) redirMap.set(r.to, r.from);
    for (const page of Object.values(j.query.pages)) {
      const qid = page.pageprops?.wikibase_item;
      if (!qid) continue;
      let title = page.title;
      if (redirMap.has(title)) title = redirMap.get(title);
      if (normMap.has(title)) title = normMap.get(title);
      for (const p of (wikiTitleToParties.get(title) || [])) {
        p.qid = qid;
        resolvedQids++;
      }
    }
    await sleep(200);
  }
}
console.log(`Step 1: Resolved ${resolvedQids} missing QIDs from Wikipedia links.`);

// Step 2: Fetch all Wikidata entities in batches of 50
const qids = [...new Set(allParties.map(p => p.qid).filter(q => /^Q\d+$/.test(q || '')))];
console.log(`Step 2: Fetching ${qids.length} Wikidata entities in ${Math.ceil(qids.length / 50)} batches...`);
const entities = new Map();
for (const batch of chunk(qids, 50)) {
  const url = `https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${batch.join('|')}&props=labels|claims|sitelinks&languages=en&format=json`;
  const j = await fetchJson(url);
  if (j?.entities) {
    for (const [id, ent] of Object.entries(j.entities)) {
      if (ent && !ent.missing) entities.set(id, ent);
    }
  }
  await sleep(220);
}
console.log(`Fetched ${entities.size} Wikidata entities.`);

// Step 3: Collect all referenced ideology QIDs (P1142) and unknown position QIDs (P1387)
const labelQids = new Set();
for (const ent of entities.values()) {
  for (const id of claimIds(ent, 'P1142')) labelQids.add(id);
  for (const id of claimIds(ent, 'P1387')) {
    if (!POSITION_MAP.has(id)) labelQids.add(id);
  }
}
console.log(`Step 3: Resolving ${labelQids.size} ideology/position labels...`);
const labels = new Map();
for (const batch of chunk([...labelQids], 50)) {
  const url = `https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${batch.join('|')}&props=labels&languages=en&format=json`;
  const j = await fetchJson(url);
  if (j?.entities) {
    for (const [id, ent] of Object.entries(j.entities)) {
      const lbl = ent?.labels?.en?.value;
      if (lbl) labels.set(id, lbl);
    }
  }
  await sleep(200);
}

// Step 4: Enrich missing fields across all active parties
const counts = {
  founded: 0, ideologies: 0, position: 0, website: 0, wikipedia: 0,
  englishName: 0, abbreviation: 0, epGroup: 0, euAff: 0, intlAff: 0, color: 0,
};

for (const p of allParties) {
  const ent = p.qid ? entities.get(p.qid) : null;
  if (!ent) continue;

  // Founded (P571)
  if (!p.founded) {
    const founded = claimFounded(ent);
    if (founded) { p.founded = founded; counts.founded++; }
  }

  // English name
  if (!p.englishName && ent.labels?.en?.value) {
    p.englishName = ent.labels.en.value.trim();
    counts.englishName++;
  }

  // Abbreviation (P1813)
  if (!p.abbreviation) {
    const abbr = claimString(ent, 'P1813');
    if (abbr && abbr.length <= 20) { p.abbreviation = abbr; counts.abbreviation++; }
  }

  // Official website (P856)
  if (!p.website) {
    const site = claimString(ent, 'P856');
    if (site && /^https?:\/\//i.test(site)) { p.website = site; counts.website++; }
  }

  // Wikipedia sitelinks
  const hasWiki = p.wikipedia && (Array.isArray(p.wikipedia) ? p.wikipedia.length > 0 : Object.keys(p.wikipedia).length > 0);
  if (!hasWiki && ent.sitelinks) {
    const links = {};
    if (ent.sitelinks.enwiki?.title) {
      links.en = 'https://en.wikipedia.org/wiki/' + encodeURIComponent(ent.sitelinks.enwiki.title.replace(/ /g, '_'));
    }
    const nativeWiki = COUNTRY_WIKI[p.country];
    if (nativeWiki && ent.sitelinks[nativeWiki]?.title) {
      const lang = nativeWiki.replace(/wiki$/, '');
      links[lang] = `https://${lang}.wikipedia.org/wiki/` + encodeURIComponent(ent.sitelinks[nativeWiki].title.replace(/ /g, '_'));
    }
    if (Object.keys(links).length) {
      p.wikipedia = links;
      counts.wikipedia++;
    }
  }

  // Political ideologies (P1142)
  const wdIdeologies = claimIds(ent, 'P1142').map(id => labels.get(id)).filter(Boolean);
  if (wdIdeologies.length) {
    const before = (p.ideologies || []).length;
    p.ideologies = dedupeCI([...(p.ideologies || []), ...wdIdeologies], normalizeTag);
    if (p.ideologies.length > before) counts.ideologies++;
  }

  // Political position (P1387)
  if (!p.position) {
    const posIds = claimIds(ent, 'P1387');
    const posLabels = posIds.map(id => POSITION_MAP.get(id) || normalizeTag(labels.get(id))).filter(Boolean);
    if (posLabels.length) {
      p.position = posLabels.slice(0, 2).join(' to ');
      counts.position++;
    }
  }

  // EP Group (P4100) & Memberships (P463)
  const groupIds = claimIds(ent, 'P4100');
  if (!p.epGroup) {
    for (const gid of groupIds) {
      if (EP_GROUP_QIDS.has(gid)) {
        p.epGroup = EP_GROUP_QIDS.get(gid);
        counts.epGroup++;
        break;
      }
    }
  }
  const memberIds = [...claimIds(ent, 'P463'), ...groupIds];
  const euAdded = memberIds.map(id => EU_AFFILIATIONS.get(id)).filter(Boolean);
  if (euAdded.length) {
    const before = (p.europeanAffiliations || []).length;
    p.europeanAffiliations = dedupeCI([...(p.europeanAffiliations || []), ...euAdded]);
    if (p.europeanAffiliations.length > before) counts.euAff++;
  }
  const intlAdded = memberIds.map(id => INTL_AFFILIATIONS.get(id)).filter(Boolean);
  if (intlAdded.length) {
    const before = (p.internationalAffiliations || []).length;
    p.internationalAffiliations = dedupeCI([...(p.internationalAffiliations || []), ...intlAdded]);
    if (p.internationalAffiliations.length > before) counts.intlAff++;
  }

  // Color (P465) if missing
  if (!p.color) {
    const hex = claimString(ent, 'P465');
    if (hex && /^[0-9a-f]{6}$/i.test(hex)) {
      p.color = '#' + hex.toUpperCase();
      counts.color++;
    }
  }
}

for (const { file, data } of datasets) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
}
console.log('Enrichment summary:', JSON.stringify(counts, null, 2));
