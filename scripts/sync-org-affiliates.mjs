import fs from 'node:fs';
import crypto from 'node:crypto';
import { sanitizedSvgBytes } from './logos.mjs';

const UA = 'PartyMapper/1.0 (local offline political map editor)';
const sleep = ms => new Promise(r => setTimeout(r, ms));

const ORG_MAP = {
  // European organizations
  Q208242: { field: 'europeanAffiliations', label: "EPP / European People's Party" },
  Q220945: { field: 'europeanAffiliations', label: 'PES / Party of European Socialists' },
  Q212198: { field: 'europeanAffiliations', label: 'ALDE / Alliance of Liberals and Democrats for Europe' },
  Q950179: { field: 'europeanAffiliations', label: 'EGP / European Green Party' },
  Q202649: { field: 'europeanAffiliations', label: 'PEL / Party of the European Left' },
  Q1577483: { field: 'europeanAffiliations', label: 'ECR / European Conservatives and Reformists' },
  Q20856862: { field: 'europeanAffiliations', label: 'PfE / Patriots for Europe' },
  Q126956455: { field: 'europeanAffiliations', label: 'PfE / Patriots for Europe' },
  Q639430: { field: 'europeanAffiliations', label: 'EFA / European Free Alliance' },
  Q753827: { field: 'europeanAffiliations', label: 'EDP / European Democratic Party' },
  Q1434124: { field: 'europeanAffiliations', label: 'ECPM / European Christian Political Movement' },
  Q55637269: { field: 'europeanAffiliations', label: 'Volt / Volt Europa' },
  Q128000909: { field: 'europeanAffiliations', label: 'ESN / Europe of Sovereign Nations' },
  Q127325505: { field: 'europeanAffiliations', label: 'ESN / Europe of Sovereign Nations' },
  Q130222177: { field: 'europeanAffiliations', label: 'ELA / European Left Alliance for the People and the Planet' },
  Q2892203: { field: 'europeanAffiliations', label: 'PPEU / European Pirate Party' },
  Q20987654: { field: 'europeanAffiliations', label: 'APEU / Animal Politics EU' },
  Q1656565: { field: 'europeanAffiliations', label: 'ECA / European Communist Action' },
  // International organizations
  Q159454: { field: 'internationalAffiliations', label: 'SI / Socialist International' },
  Q13361001: { field: 'internationalAffiliations', label: 'PA / Progressive Alliance' },
  Q159841: { field: 'internationalAffiliations', label: 'LI / Liberal International' },
  Q841190: { field: 'internationalAffiliations', label: 'IDU / International Democracy Union' },
  Q242006: { field: 'internationalAffiliations', label: 'CDI / Centrist Democrat International' },
  Q1191944: { field: 'internationalAffiliations', label: 'GG / Global Greens' },
  Q1848883: { field: 'internationalAffiliations', label: "IMCWP / International Meeting of Communist and Workers' Parties" },
  Q463506: { field: 'internationalAffiliations', label: 'FI / Fourth International' },
  Q219428: { field: 'internationalAffiliations', label: 'FI / Fourth International' },
  Q957054: { field: 'internationalAffiliations', label: 'ISA / International Socialist Alternative' },
  Q1144139: { field: 'internationalAffiliations', label: "CWI / Committee for a Workers' International" },
  Q126114328: { field: 'internationalAffiliations', label: 'RCI / Revolutionary Communist International' },
  Q1518229: { field: 'internationalAffiliations', label: 'IST / International Socialist Tendency' },
  Q742560: { field: 'internationalAffiliations', label: 'PPI / Pirate Parties International' },
  Q48797023: { field: 'internationalAffiliations', label: 'PI / Progressive International' },
  Q1666341: { field: 'internationalAffiliations', label: 'ICOR / International Coordination of Revolutionary Parties and Organizations' },
  Q2992710: { field: 'internationalAffiliations', label: 'CIPOML / International Conference of Marxist–Leninist Parties and Organizations' },
  Q107556746: { field: 'internationalAffiliations', label: 'ISL / International Socialist League' },
  Q2528846: { field: 'internationalAffiliations', label: 'IWL-FI / International Workers League – Fourth International' },
  Q1414184: { field: 'internationalAffiliations', label: 'FT-CI / Trotskyist Fraction – Fourth International' },
  Q1666742: { field: 'internationalAffiliations', label: 'ICFI / International Committee of the Fourth International' },
  Q2664667: { field: 'internationalAffiliations', label: 'WSM / World Socialist Movement' },
  Q3517992: { field: 'internationalAffiliations', label: 'ICT / Internationalist Communist Tendency' },
};

const EP_GROUP_QIDS = new Map([
  ['Q635616', 'EPP'], ['Q507343', 'S&D'], ['Q126956455', 'PfE'],
  ['Q1345559', 'ECR'], ['Q64590784', 'Renew'], ['Q751731', 'Greens/EFA'],
  ['Q753751', 'The Left'], ['Q127325505', 'ESN'], ['Q1440626', 'NI'],
]);

const POSITION_MAP = new Map([
  ['Q1129409', 'Far-left'], ['Q164597', 'Left-wing'], ['Q737014', 'Centre-left'],
  ['Q6587194', 'Centre'], ['Q844090', 'Centre-right'], ['Q76074', 'Right-wing'],
  ['Q204481', 'Far-right'], ['Q1546396', 'Big tent'], ['Q1423107', 'Syncretic'],
]);

const COUNTRY_LANGS = {
  SE: ['sv'], NO: ['nb', 'nn'], DK: ['da'], FI: ['fi', 'sv'], IS: ['is'],
  AX: ['sv'], FO: ['fo', 'da'], GL: ['kl', 'da'],
  EE: ['et'], LV: ['lv'], LT: ['lt'],
  DE: ['de'], AT: ['de'], CH: ['de', 'fr', 'it'], LI: ['de'],
  FR: ['fr'], BE: ['nl', 'fr', 'de'], NL: ['nl'], LU: ['lb', 'fr', 'de'],
  ES: ['es', 'ca', 'eu', 'gl'], PT: ['pt'], IT: ['it', 'de'], SM: ['it'],
  AD: ['ca'], MT: ['mt', 'en'], GB: ['en'], IE: ['en', 'ga'],
  PL: ['pl'], CZ: ['cs'], SK: ['sk'], HU: ['hu'], RO: ['ro'], MD: ['ro'],
  BG: ['bg'], GR: ['el'], CY: ['el', 'tr'],
  HR: ['hr'], SI: ['sl'], RS: ['sr'], BA: ['bs', 'hr', 'sr'],
  ME: ['sr', 'bs'], MK: ['mk'], AL: ['sq'], XK: ['sq', 'sr'],
  UA: ['uk'], BY: ['be', 'ru'], RU: ['ru'],
  TR: ['tr'], GE: ['ka'], AM: ['hy'], AZ: ['az'], KZ: ['kk', 'ru'],
};

const LANG_TO_WIKI = {
  sv: 'svwiki', nb: 'nowiki', nn: 'nnwiki', da: 'dawiki', fi: 'fiwiki', is: 'iswiki',
  et: 'etwiki', lv: 'lvwiki', lt: 'ltwiki', de: 'dewiki', fr: 'frwiki', nl: 'nlwiki',
  lb: 'lbwiki', es: 'eswiki', ca: 'cawiki', pt: 'ptwiki', it: 'itwiki', mt: 'mtwiki',
  pl: 'plwiki', cs: 'cswiki', sk: 'skwiki', hu: 'huwiki', ro: 'rowiki', bg: 'bgwiki',
  el: 'elwiki', tr: 'trwiki', hr: 'hrwiki', sl: 'slwiki', sr: 'srwiki', bs: 'bswiki',
  mk: 'mkwiki', sq: 'sqwiki', uk: 'ukwiki', be: 'bewiki', ru: 'ruwiki', ka: 'kawiki',
  hy: 'hywiki', az: 'azwiki', kk: 'kkwiki',
};

const geo = JSON.parse(fs.readFileSync('data/geography.json', 'utf8'));
const MAP_COUNTRIES = new Set(geo.countries.map(c => c.id));

function norm(s) {
  return String(s || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9\u0400-\u04ff\u0370-\u03ff]+/g, ' ').trim();
}
function slug(s) {
  return String(s || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48);
}
function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}
function claimIds(ent, prop) {
  return (ent?.claims?.[prop] || [])
    .filter(c => c.rank !== 'deprecated' && !c.qualifiers?.P582?.length)
    .map(c => c.mainsnak?.datavalue?.value?.id)
    .filter(Boolean);
}
function claimStr(ent, prop) {
  const list = (ent?.claims?.[prop] || []).filter(c => c.rank !== 'deprecated' && !c.qualifiers?.P582?.length);
  const chosen = list.find(c => c.rank === 'preferred') || list[0];
  const v = chosen?.mainsnak?.datavalue?.value;
  if (typeof v === 'string') return v.trim();
  if (v && typeof v.text === 'string') return v.text.trim();
  return null;
}
function claimFounded(ent) {
  const list = (ent?.claims?.P571 || []).filter(c => c.rank !== 'deprecated');
  const chosen = list.find(c => c.rank === 'preferred') || list[0];
  const v = chosen?.mainsnak?.datavalue?.value;
  const m = /^\+?(\d{4})-(\d{2})-(\d{2})/.exec(v?.time || '');
  if (!m) return null;
  if (v.precision >= 11 && m[2] !== '00' && m[3] !== '00') return `${m[1]}-${m[2]}-${m[3]}`;
  if (v.precision === 10 && m[2] !== '00') return `${m[1]}-${m[2]}`;
  return m[1];
}
function getNativeLabel(ent, country) {
  const langs = COUNTRY_LANGS[country] || ['en'];
  const p1705 = (ent?.claims?.P1705 || []).filter(c => c.rank !== 'deprecated');
  for (const lang of langs) {
    const hit = p1705.find(c => c.mainsnak?.datavalue?.value?.language === lang);
    if (hit?.mainsnak?.datavalue?.value?.text?.trim()) return hit.mainsnak.datavalue.value.text.trim();
  }
  for (const lang of langs) {
    if (ent?.labels?.[lang]?.value?.trim()) return ent.labels[lang].value.trim();
  }
  for (const lang of langs) {
    const wk = LANG_TO_WIKI[lang];
    if (ent?.sitelinks?.[wk]?.title) return ent.sitelinks[wk].title.replace(/\s*\([^)]*\)\s*$/, '').trim();
  }
  return ent?.labels?.en?.value?.trim() || null;
}

async function fetchJson(url, accept = 'application/json') {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: accept }, signal: AbortSignal.timeout(30000) });
      if (r.status === 429 || r.status >= 500) { await sleep(2000 * (i + 1)); continue; }
      if (!r.ok) return null;
      return await r.json();
    } catch { await sleep(1500 * (i + 1)); }
  }
  return null;
}

// Step 1: Query Wikidata SPARQL in fast chunks of 8 orgs (avoiding slow P31/P279* traversal)
const orgQids = Object.keys(ORG_MAP);
const byQidOrgs = new Map(); // partyQid -> { cc, orgs: Set<orgQid> }
console.log(`Running ${Math.ceil(orgQids.length / 8)} fast Wikidata SPARQL chunks across ${orgQids.length} organizations...`);
for (const orgBatch of chunk(orgQids, 8)) {
  const orgValues = orgBatch.map(q => `wd:${q}`).join(' ');
  const sparql = `
SELECT DISTINCT ?party ?org ?cc WHERE {
  VALUES ?org { ${orgValues} }
  ?party p:P463 ?stmt .
  ?stmt ps:P463 ?org .
  FILTER NOT EXISTS { ?stmt pq:P582 ?end . }
  FILTER NOT EXISTS { ?party wdt:P576 ?dissolved . }
  ?party wdt:P17 ?country .
  ?country wdt:P297 ?cc .
}
`;
  const sp = await fetchJson('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(sparql), 'application/sparql-results+json');
  if (!sp?.results?.bindings) {
    console.log('  chunk failed for:', orgBatch.join(','));
    continue;
  }
  for (const row of sp.results.bindings) {
    const cc = row.cc?.value?.toUpperCase();
    if (!MAP_COUNTRIES.has(cc)) continue;
    const partyQid = row.party.value.split('/').pop();
    const orgQid = row.org.value.split('/').pop();
    if (!ORG_MAP[orgQid]) continue;
    if (!byQidOrgs.has(partyQid)) byQidOrgs.set(partyQid, { cc, orgs: new Set() });
    byQidOrgs.get(partyQid).orgs.add(orgQid);
  }
  await sleep(600);
}
console.log(`SPARQL returned ${byQidOrgs.size} unique active European member entities across ${orgQids.length} organizations.`);

// Load existing catalog
const partiesPath = 'data/parties.json';
const curatedPath = 'data/curated-left.json';
const territoryPath = 'data/territory-parties.json';
const logosPath = 'data/logo-index.json';
const parties = JSON.parse(fs.readFileSync(partiesPath, 'utf8'));
const curated = JSON.parse(fs.readFileSync(curatedPath, 'utf8'));
const territory = JSON.parse(fs.readFileSync(territoryPath, 'utf8'));
const logos = JSON.parse(fs.readFileSync(logosPath, 'utf8'));

const existingByQid = new Map();
const existingByCountryName = new Map();
const existingIds = new Set();
for (const p of [...parties, ...curated, ...territory]) {
  existingIds.add(p.id);
  if (p.qid) existingByQid.set(p.qid, p);
  for (const name of [p.nativeName, p.englishName, ...(p.aliases || [])]) {
    const k = `${p.country}|${norm(name)}`;
    if (norm(name).length >= 3 && !existingByCountryName.has(k)) existingByCountryName.set(k, p);
  }
}

// Separate already-known QIDs from candidate new QIDs
let enrichedExisting = 0;
const toFetchQids = [];
for (const [qid, info] of byQidOrgs) {
  const existing = existingByQid.get(qid);
  if (existing) {
    let changed = false;
    for (const orgQid of info.orgs) {
      const { field, label } = ORG_MAP[orgQid];
      existing[field] = Array.isArray(existing[field]) ? existing[field] : [];
      if (!existing[field].includes(label)) {
        existing[field].push(label);
        changed = true;
      }
    }
    if (changed) enrichedExisting++;
  } else {
    toFetchQids.push(qid);
  }
}
console.log(`Enriched ${enrichedExisting} existing parties directly by QID. Fetching ${toFetchQids.length} remaining QIDs...`);

// Step 2: Fetch full Wikidata entities for remaining QIDs
const entities = new Map();
for (const batch of chunk(toFetchQids, 50)) {
  const url = `https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${batch.join('|')}&props=labels|claims|sitelinks&format=json`;
  const j = await fetchJson(url);
  if (j?.entities) {
    for (const [id, ent] of Object.entries(j.entities)) {
      if (ent && !ent.missing) entities.set(id, ent);
    }
  }
  await sleep(220);
}

// Resolve ideology labels for new entities
const ideoQids = new Set();
for (const ent of entities.values()) {
  for (const id of claimIds(ent, 'P1142')) ideoQids.add(id);
}
const ideoLabels = new Map();
for (const batch of chunk([...ideoQids], 50)) {
  const url = `https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${batch.join('|')}&props=labels&languages=en&format=json`;
  const j = await fetchJson(url);
  if (j?.entities) {
    for (const [id, ent] of Object.entries(j.entities)) {
      if (ent?.labels?.en?.value) {
        const s = ent.labels.en.value.trim();
        ideoLabels.set(id, s[0].toUpperCase() + s.slice(1));
      }
    }
  }
  await sleep(200);
}

// Step 3: Match by name against existing catalog OR add as new party with complete metadata
let matchedByName = 0, addedNew = 0;
const newlyAdded = [];
const today = new Date().toISOString().slice(0, 10);

for (const qid of toFetchQids) {
  const ent = entities.get(qid);
  if (!ent) continue;
  // Must be a political party / political organization / coalition (filter out humans Q5, newspapers, unions, youth wings)
  const p31 = new Set(claimIds(ent, 'P31'));
  if (p31.has('Q5') || p31.has('Q21530879') || p31.has('Q710051') || p31.has('Q1297822') || p31.has('Q11032') || p31.has('Q178790')) continue;
  const isPartyLike = p31.has('Q7278') || p31.has('Q24649') || p31.has('Q7210356') || p31.has('Q1725430') || p31.has('Q43229') || p31.has('Q62969952') || p31.has('Q130222177') || claimIds(ent, 'P1142').length > 0 || claimIds(ent, 'P1387').length > 0;
  if (!isPartyLike) continue;
  const { cc, orgs } = byQidOrgs.get(qid);
  const nativeName = getNativeLabel(ent, cc);
  const englishName = ent.labels?.en?.value?.trim() || null;
  if (!nativeName && !englishName) continue;
  // Skip youth wings by name
  if (/\b(?:youth|young|jung|ungdom|jeunes|juventud|giovani|mládež|młodzież)\b/i.test(englishName || nativeName)) continue;

  // Check if matches an existing party by normalized name in same country
  const existing = existingByCountryName.get(`${cc}|${norm(nativeName)}`)
    || (englishName ? existingByCountryName.get(`${cc}|${norm(englishName)}`) : null);
  if (existing) {
    if (!existing.qid) existing.qid = qid;
    for (const orgQid of orgs) {
      const { field, label } = ORG_MAP[orgQid];
      existing[field] = Array.isArray(existing[field]) ? existing[field] : [];
      if (!existing[field].includes(label)) existing[field].push(label);
    }
    matchedByName++;
    continue;
  }

  // Create new complete party record
  const baseSlug = slug(englishName || nativeName) || qid.toLowerCase();
  let id = `${cc.toLowerCase()}-${baseSlug}`;
  if (existingIds.has(id)) id = `${id}-${qid.toLowerCase()}`;
  existingIds.add(id);

  const euAff = [], intlAff = [];
  for (const orgQid of orgs) {
    const { field, label } = ORG_MAP[orgQid];
    if (field === 'europeanAffiliations') euAff.push(label);
    else intlAff.push(label);
  }

  const epGroup = claimIds(ent, 'P4100').map(g => EP_GROUP_QIDS.get(g)).find(Boolean) || null;
  const position = claimIds(ent, 'P1387').map(p => POSITION_MAP.get(p)).filter(Boolean).slice(0, 2).join(' to ') || null;
  const ideologies = [...new Set(claimIds(ent, 'P1142').map(i => ideoLabels.get(i)).filter(Boolean))];
  const abbr = claimStr(ent, 'P1813');
  const website = claimStr(ent, 'P856');
  const hex = claimStr(ent, 'P465');
  const wiki = {};
  if (ent.sitelinks?.enwiki?.title) wiki.en = 'https://en.wikipedia.org/wiki/' + encodeURIComponent(ent.sitelinks.enwiki.title.replace(/ /g, '_'));
  for (const lang of (COUNTRY_LANGS[cc] || [])) {
    const wk = LANG_TO_WIKI[lang];
    if (wk && ent.sitelinks?.[wk]?.title) {
      wiki[lang] = `https://${lang}.wikipedia.org/wiki/` + encodeURIComponent(ent.sitelinks[wk].title.replace(/ /g, '_'));
      break;
    }
  }

  const record = {
    id,
    qid,
    country: cc,
    regions: [],
    nativeName: nativeName || englishName,
    englishName: englishName || nativeName,
    abbreviation: abbr && abbr.length <= 20 ? abbr : null,
    aliases: [],
    formerNames: [],
    founded: claimFounded(ent),
    status: 'active',
    position,
    ideologies,
    epGroup,
    europeanAffiliations: [...new Set(euAff)],
    internationalAffiliations: [...new Set(intlAff)],
    website: website && /^https?:\/\//i.test(website) ? website : null,
    wikipedia: wiki,
    color: hex && /^[0-9a-f]{6}$/i.test(hex) ? '#' + hex.toUpperCase() : null,
    sources: [`https://www.wikidata.org/wiki/${qid}`],
    verifiedAt: today,
    quality: 'wikidata',
  };
  parties.push(record);
  newlyAdded.push({ record, logoFile: claimStr(ent, 'P154') });
  addedNew++;
}

// Step 4: Download Commons P154 logos for newly added parties
let logosAdded = 0;
const now = new Date().toISOString();
for (const { record, logoFile } of newlyAdded) {
  if (!logoFile || logos[record.id]?.logo) continue;
  try {
    await sleep(300);
    const title = logoFile.startsWith('File:') ? logoFile : `File:${logoFile}`;
    const j = await fetchJson(`https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=imageinfo&iiprop=url|mime|extmetadata&format=json`);
    const page = Object.values(j?.query?.pages || {})[0];
    const info = page?.imageinfo?.[0];
    if (!info?.url) continue;
    const ir = await fetch(info.url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(10000) });
    if (!ir.ok) continue;
    let bytes = Buffer.from(await ir.arrayBuffer());
    const mime = info.mime || ir.headers.get('content-type') || '';
    const ext = mime.includes('svg') ? 'svg' : (mime.includes('png') ? 'png' : 'jpg');
    if (ext === 'svg') bytes = Buffer.from(sanitizedSvgBytes(bytes));
    const sha256 = crypto.createHash('sha256').update(bytes).digest('hex');
    const localPath = `data/logos/${sha256}.${ext}`;
    fs.writeFileSync(localPath, bytes);
    logos[record.id] = {
      logo: `/data/logos/${sha256}.${ext}`,
      logoSource: info.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`,
      sha256,
      acquiredAt: now,
      evidence: `Wikimedia Commons (${title})`,
      format: ext,
      license: info.extmetadata?.LicenseShortName?.value || 'Wikimedia Commons',
      licenseUrl: info.extmetadata?.LicenseUrl?.value || null,
      author: null,
      logoVariants: []
    };
    logosAdded++;
  } catch {}
}

fs.writeFileSync(partiesPath, JSON.stringify(parties, null, 2) + '\n');
fs.writeFileSync(curatedPath, JSON.stringify(curated, null, 2) + '\n');
fs.writeFileSync(territoryPath, JSON.stringify(territory, null, 2) + '\n');
fs.writeFileSync(logosPath, JSON.stringify(logos, null, 2) + '\n');

console.log(`DONE: enrichedExisting=${enrichedExisting}, matchedByName=${matchedByName}, addedNew=${addedNew}, logosAdded=${logosAdded}`);
