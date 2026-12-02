import fs from 'node:fs';
import crypto from 'node:crypto';
import { sanitizedSvgBytes } from './logos.mjs';

const UA = 'PartyMapper/1.0 (local offline political map editor)';
const sleep = ms => new Promise(r => setTimeout(r, ms));

const ORG_PAGES = [
  // European organizations
  ["European People's Party", 'europeanAffiliations', "EPP / European People's Party"],
  ['Party of European Socialists', 'europeanAffiliations', 'PES / Party of European Socialists'],
  ['Alliance of Liberals and Democrats for Europe Party', 'europeanAffiliations', 'ALDE / Alliance of Liberals and Democrats for Europe'],
  ['European Green Party', 'europeanAffiliations', 'EGP / European Green Party'],
  ['Party of the European Left', 'europeanAffiliations', 'PEL / Party of the European Left'],
  ['European Conservatives and Reformists Party', 'europeanAffiliations', 'ECR / European Conservatives and Reformists'],
  ['Patriots.eu', 'europeanAffiliations', 'PfE / Patriots for Europe'],
  ['European Free Alliance', 'europeanAffiliations', 'EFA / European Free Alliance'],
  ['European Democratic Party', 'europeanAffiliations', 'EDP / European Democratic Party'],
  ['European Christian Political Movement', 'europeanAffiliations', 'ECPM / European Christian Political Movement'],
  ['Volt Europa', 'europeanAffiliations', 'Volt / Volt Europa'],
  ['Europe of Sovereign Nations (political party)', 'europeanAffiliations', 'ESN / Europe of Sovereign Nations'],
  ['European Left Alliance for the People and the Planet', 'europeanAffiliations', 'ELA / European Left Alliance for the People and the Planet'],
  ['European Pirate Party', 'europeanAffiliations', 'PPEU / European Pirate Party'],
  ['Animal Politics EU', 'europeanAffiliations', 'APEU / Animal Politics EU'],
  ['European Communist Action', 'europeanAffiliations', 'ECA / European Communist Action'],
  // International organizations
  ['Socialist International', 'internationalAffiliations', 'SI / Socialist International'],
  ['Progressive Alliance', 'internationalAffiliations', 'PA / Progressive Alliance'],
  ['Liberal International', 'internationalAffiliations', 'LI / Liberal International'],
  ['International Democracy Union', 'internationalAffiliations', 'IDU / International Democracy Union'],
  ['Centrist Democrat International', 'internationalAffiliations', 'CDI / Centrist Democrat International'],
  ['Global Greens', 'internationalAffiliations', 'GG / Global Greens'],
  ["International Meeting of Communist and Workers' Parties", 'internationalAffiliations', "IMCWP / International Meeting of Communist and Workers' Parties"],
  ['Fourth International (post-reunification)', 'internationalAffiliations', 'FI / Fourth International'],
  ["Committee for a Workers' International (2019)", 'internationalAffiliations', "CWI / Committee for a Workers' International"],
  ['Revolutionary Communist International', 'internationalAffiliations', 'RCI / Revolutionary Communist International'],
  ['International Socialist Tendency', 'internationalAffiliations', 'IST / International Socialist Tendency'],
  ['Pirate Parties International', 'internationalAffiliations', 'PPI / Pirate Parties International'],
  ['Progressive International', 'internationalAffiliations', 'PI / Progressive International'],
  ['International Coordination of Revolutionary Parties and Organizations', 'internationalAffiliations', 'ICOR / International Coordination of Revolutionary Parties and Organizations'],
  ['International Conference of Marxist–Leninist Parties and Organizations (Unity & Struggle)', 'internationalAffiliations', 'CIPOML / International Conference of Marxist–Leninist Parties and Organizations'],
];

const COUNTRY_QID_TO_CC = new Map([
  ['Q222','AL'],['Q228','AD'],['Q399','AM'],['Q40','AT'],['Q227','AZ'],['Q184','BY'],['Q31','BE'],
  ['Q225','BA'],['Q219','BG'],['Q224','HR'],['Q229','CY'],['Q213','CZ'],['Q35','DK'],['Q191','EE'],
  ['Q33','FI'],['Q142','FR'],['Q230','GE'],['Q183','DE'],['Q41','GR'],['Q28','HU'],['Q189','IS'],
  ['Q27','IE'],['Q38','IT'],['Q232','KZ'],['Q1246','XK'],['Q211','LV'],['Q347','LI'],['Q37','LT'],
  ['Q32','LU'],['Q233','MT'],['Q217','MD'],['Q235','MC'],['Q236','ME'],['Q55','NL'],['Q29999','NL'],
  ['Q221','MK'],['Q20','NO'],['Q36','PL'],['Q45','PT'],['Q218','RO'],['Q159','RU'],['Q238','SM'],
  ['Q403','RS'],['Q214','SK'],['Q215','SI'],['Q29','ES'],['Q34','SE'],['Q39','CH'],['Q43','TR'],
  ['Q212','UA'],['Q145','GB'],['Q237','VA'],['Q1410','GI'],['Q785','JE'],['Q25230','GG'],
  ['Q9676','IM'],['Q5689','AX'],['Q4628','FO'],['Q223','GL'],
]);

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

async function fetchJson(url) {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(25000) });
      if (r.status === 429 || r.status >= 500) { await sleep(1500 * (i + 1)); continue; }
      if (!r.ok) return null;
      return await r.json();
    } catch { await sleep(1000 * (i + 1)); }
  }
  return null;
}

// Extract member wikilinks from Member/Section/Affiliate tables (skipping "Former members" sections!)
function extractMemberLinks(wikitext) {
  const links = new Set();
  // Split into sections by == Heading ==
  const sections = wikitext.split(/(?=^==+[^=].*?==+\s*$)/m);
  for (const sec of sections) {
    const head = sec.match(/^==+\s*([^=\n]+?)\s*==+/m)?.[1] || '';
    if (/former|past|historical|expelled|suspended|withdrawn|defunct|dissolved|youth|observer/i.test(head)) continue;
    if (!/member|section|affiliate|parties|participat|full|europe|national|current/i.test(head) && sections.length > 3) continue;
    // Extract [[Target]] or [[Target|Label]] inside tables or bullet lists
    for (const line of sec.split('\n')) {
      if (!/^[|*]/.test(line.trim())) continue;
      for (const m of line.matchAll(/\[\[([^\]|#]+?)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]/g)) {
        const target = m[1].trim();
        if (!target || /^(?:File|Image|Category|Help|Template|Wikipedia|Portal|Special|List of):/i.test(target)) continue;
        if (/^(?:Flag|Europe|European Parliament|European Union|\d{4})/i.test(target)) continue;
        links.add(target);
      }
    }
  }
  return [...links];
}

// Step 1: Fetch all 31 organization Wikipedia pages in 2 batches
const titleToOrgs = new Map(); // wikiTitle -> Set<{ field, label }>
console.log(`Step 1: Fetching ${ORG_PAGES.length} organization Wikipedia pages...`);
for (const batch of chunk(ORG_PAGES, 16)) {
  const titles = batch.map(x => x[0]);
  const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(titles.join('|'))}&redirects=1&prop=revisions&rvprop=content&rvslots=main&format=json&formatversion=2`;
  const j = await fetchJson(url);
  if (!j?.query?.pages) continue;
  const pageByTitle = new Map(j.query.pages.filter(p => !p.missing).map(p => [p.title, p]));
  const normMap = new Map((j.query.normalized || []).map(x => [x.from, x.to]));
  const redirMap = new Map((j.query.redirects || []).map(x => [x.from, x.to]));

  for (const [origTitle, field, label] of batch) {
    let t = normMap.get(origTitle) || origTitle;
    t = redirMap.get(t) || t;
    const page = pageByTitle.get(t);
    const wt = page?.revisions?.[0]?.slots?.main?.content;
    if (!wt) { console.log('  missing page:', origTitle); continue; }
    const members = extractMemberLinks(wt);
    for (const mTitle of members) {
      if (!titleToOrgs.has(mTitle)) titleToOrgs.set(mTitle, []);
      titleToOrgs.get(mTitle).push({ field, label });
    }
  }
  await sleep(250);
}
console.log(`Extracted ${titleToOrgs.size} unique candidate wikilinks from organization member tables.`);

// Step 2: Resolve candidate wikilinks -> Wikidata QIDs in batches of 50
const qidToOrgs = new Map(); // QID -> Map<label, field>
const allTitles = [...titleToOrgs.keys()];
for (const batch of chunk(allTitles, 50)) {
  const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(batch.join('|'))}&redirects=1&prop=pageprops&ppprop=wikibase_item&format=json&formatversion=2`;
  const j = await fetchJson(url);
  if (!j?.query?.pages) continue;
  const normMap = new Map((j.query.normalized || []).map(x => [x.to, x.from]));
  const redirMap = new Map((j.query.redirects || []).map(x => [x.to, x.from]));
  for (const page of j.query.pages) {
    const qid = page.pageprops?.wikibase_item;
    if (!qid) continue;
    let orig = page.title;
    if (redirMap.has(orig)) orig = redirMap.get(orig);
    if (normMap.has(orig)) orig = normMap.get(orig);
    const orgs = titleToOrgs.get(orig) || titleToOrgs.get(page.title) || [];
    if (!orgs.length) continue;
    if (!qidToOrgs.has(qid)) qidToOrgs.set(qid, new Map());
    for (const { field, label } of orgs) qidToOrgs.get(qid).set(label, field);
  }
  await sleep(180);
}
console.log(`Resolved ${qidToOrgs.size} candidate Wikidata QIDs.`);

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

// Step 3: Enrich existing QIDs directly, collect unknown QIDs to inspect on Wikidata
let enrichedByQid = 0;
const unknownQids = [];
for (const [qid, orgMap] of qidToOrgs) {
  const existing = existingByQid.get(qid);
  if (existing) {
    let changed = false;
    for (const [label, field] of orgMap) {
      existing[field] = Array.isArray(existing[field]) ? existing[field] : [];
      if (!existing[field].includes(label)) { existing[field].push(label); changed = true; }
    }
    if (changed) enrichedByQid++;
  } else {
    unknownQids.push(qid);
  }
}
console.log(`Enriched ${enrichedByQid} existing parties by QID. Inspecting ${unknownQids.length} other QIDs on Wikidata...`);

// Step 4: Fetch Wikidata entities for unknown QIDs to filter to ONLY active political parties in our map countries!
const entities = new Map();
for (const batch of chunk(unknownQids, 50)) {
  const url = `https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${batch.join('|')}&props=labels|claims|sitelinks&format=json`;
  const j = await fetchJson(url);
  if (j?.entities) {
    for (const [id, ent] of Object.entries(j.entities)) {
      if (ent && !ent.missing) entities.set(id, ent);
    }
  }
  await sleep(200);
}

// Filter to genuine active political parties in our 55 map countries
const validPartyQids = [];
const ideoQids = new Set();
for (const qid of unknownQids) {
  const ent = entities.get(qid);
  if (!ent) continue;
  // Must NOT have a dissolution date (P576) or end time (P582)
  if ((ent.claims?.P576 || []).some(c => c.rank !== 'deprecated')) continue;
  // Must be a political party (Q7278) or political coalition (Q24649 / Q62969952) or communist/socialist/political org (Q7210356 / Q1725430)
  const p31 = new Set(claimIds(ent, 'P31'));
  const isParty = p31.has('Q7278') || p31.has('Q24649') || p31.has('Q62969952') || p31.has('Q7210356') || p31.has('Q1725430');
  if (!isParty) continue;
  if (p31.has('Q21530879') || p31.has('Q710051') || p31.has('Q1297822')) continue;
  // Must have country (P17) in our map countries
  const countryQids = claimIds(ent, 'P17');
  const cc = countryQids.map(c => COUNTRY_QID_TO_CC.get(c)).find(Boolean);
  if (!cc) continue;
  // Skip youth/student/women's wings by name
  const enName = ent.labels?.en?.value || '';
  if (/\b(?:youth|young|student|women's|parliamentary group|delegation)\b/i.test(enName)) continue;

  validPartyQids.push({ qid, cc, ent });
  for (const id of claimIds(ent, 'P1142')) ideoQids.add(id);
}
console.log(`Filtered to ${validPartyQids.length} active European political parties (excluding countries/people/dissolved/non-European).`);

// Resolve ideology labels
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
  await sleep(180);
}

// Step 5: Match by name OR add new record with complete metadata
let matchedByName = 0, addedNew = 0;
const newlyAdded = [];
const today = new Date().toISOString().slice(0, 10);

for (const { qid, cc, ent } of validPartyQids) {
  const orgMap = qidToOrgs.get(qid);
  const nativeName = getNativeLabel(ent, cc);
  const englishName = ent.labels?.en?.value?.trim() || null;
  if (!nativeName && !englishName) continue;

  const existing = existingByCountryName.get(`${cc}|${norm(nativeName)}`)
    || (englishName ? existingByCountryName.get(`${cc}|${norm(englishName)}`) : null);
  if (existing) {
    if (!existing.qid) existing.qid = qid;
    for (const [label, field] of orgMap) {
      existing[field] = Array.isArray(existing[field]) ? existing[field] : [];
      if (!existing[field].includes(label)) existing[field].push(label);
    }
    matchedByName++;
    continue;
  }

  const baseSlug = slug(englishName || nativeName) || qid.toLowerCase();
  let id = `${cc.toLowerCase()}-${baseSlug}`;
  if (existingIds.has(id)) id = `${id}-${qid.toLowerCase()}`;
  existingIds.add(id);

  const euAff = [], intlAff = [];
  for (const [label, field] of orgMap) {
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
  existingByCountryName.set(`${cc}|${norm(record.nativeName)}`, record);
  newlyAdded.push({ record, logoFile: claimStr(ent, 'P154') });
  addedNew++;
}

// Step 6: Download Commons P154 logos for newly added parties
let logosAdded = 0;
const now = new Date().toISOString();
for (const { record, logoFile } of newlyAdded) {
  if (!logoFile || logos[record.id]?.logo) continue;
  try {
    await sleep(250);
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

console.log(`SYNC COMPLETE: enrichedByQid=${enrichedByQid}, matchedByName=${matchedByName}, addedNew=${addedNew}, logosAdded=${logosAdded}`);
