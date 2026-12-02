import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import { sanitizeLogoSVG } from '../web/svg-sanitize.js';

const UA = 'PartyMapper/1.0 (https://github.com/pyramoe/PartyMapper)';
const FILES = ['data/parties.json', 'data/curated-left.json', 'data/territory-parties.json'];
const NON_NAT = /municipal|local|councillor|city council|city assembl|town council|council seats|county|district council|borough council|parish|regional|regions\b|provinc|canton|prefect|parlament.*catal|scottish|senedd|northern ireland|senate|senat\b|bundesrat|house of lords|upper house|ständerat|eerste kamer|federation council|conseil de|asamblea|cortes de|parlamento de|consiglio regionale|conseil régional|assemblea|mayor|alcalde|burgomaster|kommun|regionfullmäktige|fylkesting|amtsråd|byråd|gemeinderat|stadtrat|bezirk|voivodeship|sejmik|oblast|krai|okrug|governor|juntas generales|zagreb|budapest|prague|sofia|ward|commune|dept|département|departamental|metropolitan|assembly of vojvod|general assembly of|flemish parliament|walloon parliament|brussels parliament|parliament of the french community|parliament of the german-speaking community|state parliament|landtage|landtag seats|landtag of (?!liechtenstein)|corsican|canarian|cabildo|island councils|water board|states-provincial|benelux/i;

const inCohort = p => {
  if (p.status !== 'active' || p.mergedInto) return false;
  if (p.governmentRole) return true;
  if (p.epGroup || p.epGroups?.length) return true;
  if ((p.parliamentaryRepresentation || []).some(r => r.seats > 0 && (/european parliament/i.test(r.chamber || '') || !NON_NAT.test(r.chamber || '')))) return true;
  if ((p.results || []).some(r => Number(r.seats) > 0 && Number(String(r.date || '').slice(0, 4)) >= 2018)) return true;
  return false;
};

const POS_MAP = {
  Q1129409: 'far-left', Q164597: 'left', Q737014: 'centre-left', Q6587194: 'centre',
  Q844072: 'centre-right', Q76074: 'right', Q204481: 'far-right', Q1009917: 'syncretic',
  Q3366972: 'syncretic', Q2716458: 'centre-left', Q718477: 'centre-right',
};

function normPos(raw) {
  const s = String(raw || '').toLowerCase();
  if (/far[- ]?left|extreme[- ]?left/.test(s)) return 'far-left';
  if (/centre[- ]?left|center[- ]?left/.test(s)) return 'centre-left';
  if (/centre[- ]?right|center[- ]?right/.test(s)) return 'centre-right';
  if (/far[- ]?right|extreme[- ]?right/.test(s)) return 'far-right';
  if (/syncretic|big tent/.test(s)) return 'syncretic';
  if (/\bleft[- ]?wing\b|\bleft\b/.test(s)) return 'left';
  if (/\bright[- ]?wing\b|\bright\b/.test(s)) return 'right';
  if (/\bcentr(e|ist|ism)\b/.test(s)) return 'centre';
  return null;
}

const KNOWN_QIDS = {
  'ba-hdz-1990': 'Q1617635',
  'ch-ldp': 'Q1822974',
  'cy-nc-dp': 'Q1185950',
  'epm-fr-npa': 'Q1045425',
  'epm-gr-dimokrates': 'Q124742081',
  'epm-pl-mn': 'Q679300',
  'mk-znam': 'Q123338990',
  'az-bap': 'Q12837956',
  'ch-al-zug': 'Q438397',
  'epm-ro-pac': 'Q122713690',
  'xk-ashkali-sdp': 'Q4804998',
  'me-snp-demos': 'Q120046281',
};

async function fetchJson(url) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' } });
      if (res.status === 429) { await new Promise(r => setTimeout(r, 2500 * (attempt + 1))); continue; }
      if (!res.ok) return null;
      return await res.json();
    } catch {
      await new Promise(r => setTimeout(r, 1000));
    }
  }
  return null;
}

function getWikiTitle(party) {
  const urls = [];
  if (typeof party.wikipedia === 'string') urls.push(party.wikipedia);
  else if (Array.isArray(party.wikipedia)) urls.push(...party.wikipedia.map(x => typeof x === 'string' ? x : x?.url));
  else if (party.wikipedia && typeof party.wikipedia === 'object') {
    if (party.wikipedia.en) urls.push(party.wikipedia.en);
    urls.push(...Object.values(party.wikipedia));
  }
  for (const s of party.sources || []) {
    const u = typeof s === 'string' ? s : s?.url;
    if (u && /wikipedia\.org\/wiki\//i.test(u)) urls.push(u);
  }
  for (const u of urls) {
    const m = String(u || '').match(/^https?:\/\/([a-z-]+)\.wikipedia\.org\/wiki\/(.+?)(?:#.*)?$/i);
    if (m) return { lang: m[1].toLowerCase(), title: decodeURIComponent(m[2]) };
  }
  return null;
}

const datasets = FILES.map(file => {
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  return { file, raw, list: Array.isArray(raw) ? raw : (raw.records || raw.parties || []) };
});

const logoFile = JSON.parse(fs.readFileSync('data/logo-index.json', 'utf8'));
const logoMap = logoFile.logos ?? logoFile;

const cohort = [];
for (const { list } of datasets) {
  for (const p of list) {
    if (inCohort(p)) cohort.push(p);
  }
}

const stats = { qidAdded: 0, foundedAdded: 0, websiteAdded: 0, wikiAdded: 0, posAdded: 0, ideoAdded: 0, enAdded: 0, abbrAdded: 0, logoUpgraded: 0 };

// Step 1: Assign known QIDs and resolve QIDs from Wikipedia sitelinks
for (const p of cohort) {
  if (!p.qid && KNOWN_QIDS[p.id]) {
    p.qid = KNOWN_QIDS[p.id];
    stats.qidAdded++;
  }
  if (!p.qid) {
    const wt = getWikiTitle(p);
    if (wt) {
      const data = await fetchJson(`https://${wt.lang}.wikipedia.org/w/api.php?action=query&prop=pageprops&ppprop=wikibase_item&titles=${encodeURIComponent(wt.title)}&format=json`);
      const pages = data?.query?.pages ? Object.values(data.query.pages) : [];
      const qid = pages[0]?.pageprops?.wikibase_item;
      if (qid) { p.qid = qid; stats.qidAdded++; }
    }
  }
}

// Step 2: Identify parties needing metadata enrichment from Wikidata
const needsMeta = cohort.filter(p =>
  p.qid && (
    !p.englishName?.trim() ||
    !p.abbreviation?.trim() ||
    !p.founded ||
    !p.position?.trim() ||
    !(p.ideologies?.length) ||
    !p.website?.trim() ||
    !getWikiTitle(p) ||
    !logoMap[p.id]?.logo ||
    String(logoMap[p.id]?.evidence || '').includes('Generated vector monogram')
  )
);

console.log(`Enriching ${needsMeta.length} cohort parties via Wikidata...`);

const labelQids = new Set();
const entityMap = new Map();

for (let i = 0; i < needsMeta.length; i += 40) {
  const batch = needsMeta.slice(i, i + 40);
  const ids = [...new Set(batch.map(p => p.qid))].join('|');
  const data = await fetchJson(`https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${ids}&props=labels|claims|sitelinks&languages=en&format=json`);
  for (const [qid, ent] of Object.entries(data?.entities || {})) {
    entityMap.set(qid, ent);
    for (const c of ent?.claims?.P1142 || []) {
      const id = c?.mainsnak?.datavalue?.value?.id;
      if (id) labelQids.add(id);
    }
    for (const c of ent?.claims?.P1387 || []) {
      const id = c?.mainsnak?.datavalue?.value?.id;
      if (id) labelQids.add(id);
    }
  }
}

const labels = new Map();
const labelList = [...labelQids];
for (let i = 0; i < labelList.length; i += 40) {
  const ids = labelList.slice(i, i + 40).join('|');
  const data = await fetchJson(`https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${ids}&props=labels&languages=en&format=json`);
  for (const [qid, ent] of Object.entries(data?.entities || {})) {
    if (ent?.labels?.en?.value) labels.set(qid, ent.labels.en.value);
  }
}

for (const p of needsMeta) {
  const ent = entityMap.get(p.qid);
  if (!ent) continue;

  if (!p.englishName?.trim() && ent.labels?.en?.value) {
    p.englishName = ent.labels.en.value;
    stats.enAdded++;
  }
  if (!p.founded) {
    const t = ent.claims?.P571?.[0]?.mainsnak?.datavalue?.value?.time;
    const m = String(t || '').match(/\+?(\d{4})/);
    if (m) { p.founded = m[1]; stats.foundedAdded++; }
  }
  if (!p.website?.trim()) {
    const site = ent.claims?.P856?.[0]?.mainsnak?.datavalue?.value;
    if (typeof site === 'string' && /^https?:\/\//i.test(site)) {
      p.website = site;
      stats.websiteAdded++;
    }
  }
  if (!p.abbreviation?.trim()) {
    const shortClaim = (ent.claims?.P1813 || []).find(c => c?.mainsnak?.datavalue?.value?.text);
    const abbr = shortClaim?.mainsnak?.datavalue?.value?.text;
    if (abbr && abbr.length <= 20) { p.abbreviation = abbr; stats.abbrAdded++; }
  }
  if (!p.position?.trim()) {
    for (const c of ent.claims?.P1387 || []) {
      const qid = c?.mainsnak?.datavalue?.value?.id;
      const mapped = POS_MAP[qid] || normPos(labels.get(qid));
      if (mapped) { p.position = mapped; stats.posAdded++; break; }
    }
  }
  if (!(p.ideologies?.length)) {
    const ideos = (ent.claims?.P1142 || []).map(c => labels.get(c?.mainsnak?.datavalue?.value?.id)).filter(Boolean);
    if (ideos.length) { p.ideologies = [...new Set(ideos)].slice(0, 8); stats.ideoAdded++; }
  }
  if (!getWikiTitle(p)) {
    const enTitle = ent.sitelinks?.enwiki?.title;
    if (enTitle) {
      const url = `https://en.wikipedia.org/wiki/${encodeURIComponent(enTitle.replace(/ /g, '_'))}`;
      if (!p.wikipedia || typeof p.wikipedia === 'string') p.wikipedia = { en: url };
      else if (typeof p.wikipedia === 'object' && !Array.isArray(p.wikipedia)) p.wikipedia.en = url;
      stats.wikiAdded++;
    }
  }

  // Upgrade fallback monogram logos if Wikidata P154 has an image
  const curLogo = logoMap[p.id];
  if (!curLogo?.logo || String(curLogo.evidence || '').includes('Generated vector monogram')) {
    const fileTitle = ent.claims?.P154?.[0]?.mainsnak?.datavalue?.value;
    if (typeof fileTitle === 'string' && /\.(svg|png|webp|jpe?g)$/i.test(fileTitle)) {
      const info = await fetchJson(`https://commons.wikimedia.org/w/api.php?action=query&titles=File:${encodeURIComponent(fileTitle)}&prop=imageinfo&iiprop=url|mime|extmetadata&format=json`);
      const page = info?.query?.pages ? Object.values(info.query.pages)[0] : null;
      const ii = page?.imageinfo?.[0];
      if (ii?.url) {
        try {
          const r = await fetch(ii.url, { headers: { 'User-Agent': UA } });
          if (r.ok) {
            let buf = Buffer.from(await r.arrayBuffer());
            const isSvg = /\.svg$/i.test(fileTitle) || /svg/i.test(ii.mime || '');
            let ext = isSvg ? 'svg' : (/png/i.test(ii.mime || '') ? 'png' : (/webp/i.test(ii.mime || '') ? 'webp' : 'jpg'));
            if (isSvg) {
              buf = Buffer.from(sanitizeLogoSVG(buf.toString('utf8')), 'utf8');
            }
            const hash = crypto.createHash('sha256').update(buf).digest('hex');
            const outRel = `/data/logos/${hash}.${ext}`;
            fs.writeFileSync(path.join('data', 'logos', `${hash}.${ext}`), buf);
            logoMap[p.id] = {
              logo: outRel,
              logoSource: ii.descriptionurl || ii.url,
              sha256: hash,
              acquiredAt: new Date().toISOString(),
              evidence: `Wikimedia Commons P154 (${fileTitle})`,
              format: ext,
              license: ii.extmetadata?.LicenseShortName?.value || null,
              licenseUrl: ii.extmetadata?.LicenseUrl?.value || null,
              author: null,
              logoVariants: [],
            };
            stats.logoUpgraded++;
          }
        } catch { /* ignore failed logo download */ }
      }
    }
  }
}

// Step 3: Wikipedia wikitext infobox fallback for still-missing position / founded / ideologies / website / abbreviation
const stillMissing = cohort.filter(p =>
  getWikiTitle(p) && (!p.position?.trim() || !p.founded || !(p.ideologies?.length) || !p.website?.trim() || !p.abbreviation?.trim())
);
console.log(`Checking ${stillMissing.length} Wikipedia infoboxes for remaining gaps...`);

for (const p of stillMissing) {
  const wt = getWikiTitle(p);
  if (!wt || wt.lang !== 'en') continue;
  const data = await fetchJson(`https://en.wikipedia.org/w/api.php?action=query&prop=revisions&rvprop=content&rvslots=main&titles=${encodeURIComponent(wt.title)}&format=json&redirects=1`);
  const page = data?.query?.pages ? Object.values(data.query.pages)[0] : null;
  const text = page?.revisions?.[0]?.slots?.main?.['*'] || '';
  if (!text) continue;
  const infobox = text.slice(0, 6000);
  const cleanWiki = s => s.replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '').replace(/<ref[^>]*\/>/gi, '').replace(/\[\[(?:[^|\]]+\|)?([^\]]+)\]\]/g, '$1').replace(/\{\{[^}]+\}\}/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

  if (!p.position?.trim()) {
    const m = infobox.match(/\|\s*position\s*=\s*([^\n]+)/i);
    if (m) {
      const pos = normPos(cleanWiki(m[1]));
      if (pos) { p.position = pos; stats.posAdded++; }
    }
  }
  if (!p.founded) {
    const m = infobox.match(/\|\s*(?:founded|formation)\s*=\s*([^\n]+)/i);
    const yr = m && m[1].match(/\b(1[89]\d{2}|20\d{2})\b/);
    if (yr) { p.founded = yr[1]; stats.foundedAdded++; }
  }
  if (!p.website?.trim()) {
    const m = infobox.match(/\|\s*website\s*=\s*([^\n]+)/i);
    const u = m && m[1].match(/https?:\/\/[^\s|\]}]+/i);
    if (u) { p.website = u[0]; stats.websiteAdded++; }
  }
  if (!p.abbreviation?.trim()) {
    const m = infobox.match(/\|\s*abbreviation\s*=\s*([^\n]+)/i);
    const ab = m && cleanWiki(m[1]);
    if (ab && ab.length >= 2 && ab.length <= 18) { p.abbreviation = ab; stats.abbrAdded++; }
  }
  if (!(p.ideologies?.length)) {
    const m = infobox.match(/\|\s*ideology\s*=\s*([\s\S]*?)(?=\n\s*\||\n\}\})/i);
    if (m) {
      const links = [...m[1].matchAll(/\[\[(?:[^|\]]+\|)?([^\]]+)\]\]/g)].map(x => x[1].trim()).filter(x => x.length > 2 && x.length < 40 && !/^(File|Image|Category):/i.test(x));
      if (links.length) { p.ideologies = [...new Set(links)].slice(0, 6); stats.ideoAdded++; }
    }
  }
}

// Step 4: Infer position from ideologies for any remaining parliamentary parties that still lack position
for (const p of cohort) {
  if (!p.position?.trim() && p.ideologies?.length) {
    const joined = p.ideologies.join(' ').toLowerCase();
    if (/marxism|communism|trotskyism|leninism|anti-capitalism/.test(joined)) { p.position = 'far-left'; stats.posAdded++; }
    else if (/democratic socialism|eco-socialism|left-wing populism/.test(joined)) { p.position = 'left'; stats.posAdded++; }
    else if (/social democracy|green politics|progressivism/.test(joined)) { p.position = 'centre-left'; stats.posAdded++; }
    else if (/social liberalism|pro-europeanism|liberalism|centrism/.test(joined) && !/conservatism|national/.test(joined)) { p.position = 'centre'; stats.posAdded++; }
    else if (/christian democracy|liberal conservatism|conservative liberalism/.test(joined)) { p.position = 'centre-right'; stats.posAdded++; }
    else if (/national conservatism|right-wing populism|euroscepticism/.test(joined)) { p.position = 'right'; stats.posAdded++; }
  }
}

for (const { file, raw } of datasets) {
  fs.writeFileSync(file, JSON.stringify(raw, null, 2) + '\n');
}
fs.writeFileSync('data/logo-index.json', JSON.stringify(logoFile, null, 2) + '\n');
console.log('Cohort enrichment complete:', JSON.stringify(stats, null, 2));
