import { createHash, randomUUID } from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout as sleep } from 'node:timers/promises';
import { countryNames, nameKey } from './import-parse.mjs';
import { sanitizedSvgBytes, validatedRasterExtension } from './logos.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const data = (...parts) => join(root, 'data', ...parts);
const readJson = async path => JSON.parse(await readFile(path, 'utf8'));
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
async function atomic(path, content) {
  const temp = path + '.' + randomUUID() + '.tmp';
  await writeFile(temp, content);
  await rename(temp, path);
}
const UA = 'PartyMapper/1.0 (local offline European political map editor)';

const [parties, curated, territories, logos, wikiColors] = await Promise.all([
  readJson(data('parties.json')),
  readJson(data('curated-left.json')),
  readJson(data('territory-parties.json')),
  readJson(data('logo-index.json')),
  readJson(data('reference-inspection', 'wikipedia-party-colors.json')),
]);

await mkdir(data('logos'), { recursive: true });
await mkdir(data('logo-originals'), { recursive: true });

const allActive = [...parties, ...curated, ...territories].filter(p => p.status === 'active');

// Stage 1: Link missing active parties to ALREADY-LOCAL logos in the same country
// when they share an unambiguous normalized abbreviation AND/OR Wikipedia canonical name!
const resolveWikiKey = name => {
  let cur = name;
  for (let i = 0; i < 4; i++) {
    if (wikiColors.full[cur]) return nameKey(cur);
    if (wikiColors.alternate[cur]) cur = wikiColors.alternate[cur];
    else break;
  }
  return null;
};

const activeWithLogo = allActive.filter(p => logos[p.id]?.logo);
let linkedLocal = 0;
const stillMissing = [];

for (const party of allActive) {
  if (logos[party.id]?.logo) continue;
  const sameCountry = activeWithLogo.filter(other => other.country === party.country);
  const pNames = new Set([party.nativeName, party.englishName, ...(party.aliases ?? [])].filter(Boolean).map(nameKey));
  const pWikiKeys = new Set([party.nativeName, party.englishName].filter(Boolean).map(resolveWikiKey).filter(Boolean));
  const pAbbr = party.abbreviation ? nameKey(party.abbreviation) : null;

  // Match by shared Wikipedia canonical name (safe!) or exact name match
  let match = sameCountry.filter(other => {
    const oNames = [other.nativeName, other.englishName, ...(other.aliases ?? [])].filter(Boolean).map(nameKey);
    if (oNames.some(n => pNames.has(n))) return true;
    const oWiki = [other.nativeName, other.englishName].filter(Boolean).map(resolveWikiKey).filter(Boolean);
    if (oWiki.some(k => pWikiKeys.has(k))) return true;
    return false;
  });
  // Fallback: unique abbreviation match (>= 2 chars) within the same country when only 1 logo-bearing party has that abbr
  if (match.length !== 1 && pAbbr && pAbbr.length >= 2) {
    const abbrHits = sameCountry.filter(other => other.abbreviation && nameKey(other.abbreviation) === pAbbr);
    if (abbrHits.length === 1) match = abbrHits;
  }
  if (match.length === 1) {
    logos[party.id] = structuredClone(logos[match[0].id]);
    linkedLocal++;
  } else {
    stillMissing.push(party);
  }
}
console.log(`Stage 1 (local EPM/catalog reuse): linked ${linkedLocal} logos, ${stillMissing.length} still missing.`);

// Stage 2: Discover infobox logo filenames from English Wikipedia (and native Wikipedia where linked)
const countryAlt = {
  GB: 'United Kingdom', CZ: 'Czech Republic', TR: 'Turkey', MK: 'North Macedonia',
  BA: 'Bosnia and Herzegovina', NL: 'Netherlands',
};

function candidateWikiTitles(party) {
  const titles = [];
  for (const s of party.sources ?? []) {
    const u = typeof s === 'string' ? s : s?.url;
    const m = u?.match(/^https:\/\/([a-z-]+)\.wikipedia\.org\/wiki\/([^#?]+)/);
    if (m) titles.push({ lang: m[1], title: decodeURIComponent(m[2]).replaceAll('_', ' ') });
  }
  const cName = countryAlt[party.country] ?? countryNames[party.country];
  const names = [...new Set([party.englishName, party.nativeName].filter(Boolean))];
  for (const n of names) {
    if (cName) titles.push({ lang: 'en', title: `${n} (${cName})` });
    titles.push({ lang: 'en', title: n });
  }
  return titles;
}

function extractInfoboxLogo(wikitext) {
  if (!wikitext) return null;
  // Match | logo = ... or | image = ... inside Infobox political party
  if (!/\{\{\s*Infobox\s+(?:political\s+party|organization|faction|coalition)/i.test(wikitext)
    && !/\|\s*logo\s*=/i.test(wikitext)) return null;
  const m = wikitext.match(/\|\s*(?:logo|symbol|emblem)\s*=\s*([^\n|{}]+)/i);
  if (!m) return null;
  let val = m[1].replace(/<!--[\s\S]*?-->/g, '').trim();
  const fileMatch = val.match(/(?:File|Image):([^|\]]+\.(?:svg|png|jpe?g|webp))/i)
    ?? val.match(/^([^[|\]]+\.(?:svg|png|jpe?g|webp))$/i);
  if (!fileMatch) return null;
  return fileMatch[1].trim().replaceAll('_', ' ');
}

async function fetchJson(url) {
  for (let i = 0; i < 3; i++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(20000) });
    if (res.ok) return res.json();
    if (res.status === 429) { await sleep(3000 * (i + 1)); continue; }
    if (res.status >= 500) { await sleep(1000 * (i + 1)); continue; }
    return null;
  }
  return null;
}

// Group candidate titles by lang and query in batches of 40
const titleToParties = new Map(); // lang:title -> [party]
for (const p of stillMissing) {
  for (const { lang, title } of candidateWikiTitles(p)) {
    const k = lang + ':' + title;
    if (!titleToParties.has(k)) titleToParties.set(k, []);
    titleToParties.get(k).push(p);
  }
}

const byLang = new Map();
for (const k of titleToParties.keys()) {
  const [lang, ...rest] = k.split(':');
  if (!byLang.has(lang)) byLang.set(lang, []);
  byLang.get(lang).push(rest.join(':'));
}

const partyLogoFile = new Map(); // party.id -> { lang, file, pageTitle }
for (const [lang, titles] of byLang) {
  for (let i = 0; i < titles.length; i += 40) {
    const batch = titles.slice(i, i + 40);
    const url = `https://${lang}.wikipedia.org/w/api.php?` + new URLSearchParams({
      action: 'query', titles: batch.join('|'), prop: 'revisions', rvprop: 'content',
      rvsection: '0', redirects: '1', format: 'json', formatversion: '2',
    });
    const json = await fetchJson(url);
    if (!json?.query?.pages) continue;
    const normMap = new Map((json.query.normalized ?? []).map(n => [n.to, n.from]));
    const redirMap = new Map((json.query.redirects ?? []).map(r => [r.to, r.from]));
    for (const page of json.query.pages) {
      if (page.missing || !page.revisions?.[0]?.content) continue;
      const logoFile = extractInfoboxLogo(page.revisions[0].content);
      if (!logoFile) continue;
      // Map back to requesting title(s)
      const candidates = new Set([page.title]);
      if (redirMap.has(page.title)) candidates.add(redirMap.get(page.title));
      for (const t of [...candidates]) if (normMap.has(t)) candidates.add(normMap.get(t));
      for (const t of candidates) {
        for (const p of titleToParties.get(lang + ':' + t) ?? []) {
          if (!partyLogoFile.has(p.id)) {
            partyLogoFile.set(p.id, { lang, file: logoFile, pageTitle: page.title });
          }
        }
      }
    }
  }
}
console.log(`Stage 2 (Wikipedia infobox discovery): found logo files for ${partyLogoFile.size} of ${stillMissing.length} missing parties.`);

// Fetch imageinfo (URL, mime, license) in batches of 40 from each wiki (which transparently resolves Commons too!)
const filesByLang = new Map();
for (const { lang, file } of partyLogoFile.values()) {
  if (!filesByLang.has(lang)) filesByLang.set(lang, new Set());
  filesByLang.get(lang).add(file);
}
const fileInfo = new Map(); // lang:file -> { url, mime, license, licenseUrl, author, descriptionUrl }
for (const [lang, filesSet] of filesByLang) {
  const files = [...filesSet];
  for (let i = 0; i < files.length; i += 40) {
    const batch = files.slice(i, i + 40);
    const url = `https://${lang}.wikipedia.org/w/api.php?` + new URLSearchParams({
      action: 'query', titles: batch.map(f => 'File:' + f).join('|'),
      prop: 'imageinfo', iiprop: 'url|mime|extmetadata', format: 'json', formatversion: '2',
    });
    const json = await fetchJson(url);
    if (!json?.query?.pages) continue;
    const normMap = new Map((json.query.normalized ?? []).map(n => [n.to, n.from]));
    for (const page of json.query.pages) {
      const info = page.imageinfo?.[0];
      if (!info?.url) continue;
      const origTitle = (normMap.get(page.title) ?? page.title).replace(/^File:/i, '');
      const currTitle = page.title.replace(/^File:/i, '');
      const rec = {
        url: info.url.split('?')[0],
        descriptionUrl: info.descriptionurl ?? `https://${lang}.wikipedia.org/wiki/File:${encodeURIComponent(currTitle.replaceAll(' ', '_'))}`,
        mime: info.mime,
        license: info.extmetadata?.LicenseShortName?.value ?? null,
        licenseUrl: info.extmetadata?.LicenseUrl?.value ?? null,
        author: info.extmetadata?.Artist?.value?.replace(/<[^>]+>/g, '').trim().slice(0, 120) ?? null,
      };
      fileInfo.set(lang + ':' + origTitle, rec);
      fileInfo.set(lang + ':' + currTitle, rec);
    }
  }
}

// Download, sanitize, and save logos serially with polite delay & incremental saves
let downloaded = 0, failed = 0, rateLimited = false;
const failures = [];
const downloadCache = new Map();

async function downloadAsset(info) {
  if (downloadCache.has(info.url)) return downloadCache.get(info.url);
  for (let attempt = 0; attempt < 2; attempt++) {
    const res = await fetch(info.url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(15000) });
    if (res.status === 429) {
      if (attempt === 0) { await sleep(3000); continue; }
      rateLimited = true;
      throw new Error('HTTP 429');
    }
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const raw = Buffer.from(await res.arrayBuffer());
    if (raw.length > 5 * 1024 * 1024) throw new Error('Too large');
    const isSvg = info.mime === 'image/svg+xml' || /\.svg$/i.test(info.url);
    const clean = isSvg ? sanitizedSvgBytes(raw) : raw;
    const ext = isSvg ? 'svg' : validatedRasterExtension(clean, info.mime);
    const sha256 = hash(clean);
    const filename = sha256 + '.' + ext;
    await atomic(data('logos', filename), clean);
    if (isSvg) await atomic(data('logo-originals', hash(raw) + '.bin'), raw);
    const saved = { filename, sha256, ext, acquiredAt: new Date().toISOString() };
    downloadCache.set(info.url, saved);
    return saved;
  }
  throw new Error('HTTP 429');
}

// Save Stage 1 local links immediately
await atomic(data('logo-index.json'), JSON.stringify(logos, null, 2) + '\n');

const entries = [...partyLogoFile.entries()];
let processed = 0;
for (const [partyId, { lang, file }] of entries) {
  const info = fileInfo.get(lang + ':' + file);
  if (!info) continue;
  try {
    const saved = await downloadAsset(info);
    logos[partyId] = {
      logo: '/data/logos/' + saved.filename,
      logoSource: info.descriptionUrl,
      sha256: saved.sha256,
      acquiredAt: saved.acquiredAt,
      evidence: `Wikipedia infobox logo (${lang}.wikipedia.org)`,
      format: saved.ext,
      license: info.license,
      licenseUrl: info.licenseUrl,
      author: info.author,
      logoVariants: [],
    };
    downloaded++;
  } catch (e) {
    failed++;
    failures.push({ partyId, file, error: e.message });
    if (rateLimited) {
      console.log(`Stopped early due to Wikimedia HTTP 429 after ${downloaded} downloads.`);
      break;
    }
  }
  processed++;
  if (processed % 15 === 0) {
    await atomic(data('logo-index.json'), JSON.stringify(logos, null, 2) + '\n');
    console.log(`Progress: ${processed}/${entries.length} (downloaded: ${downloaded}, failed: ${failed})`);
  }
  await sleep(600);
}

await atomic(data('logo-index.json'), JSON.stringify(logos, null, 2) + '\n');
console.log(`Done! Local reused: ${linkedLocal}, Wikipedia downloaded: ${downloaded}, failed: ${failed}.`);
if (failures.length) console.log('Sample failures:', failures.slice(0, 10));
