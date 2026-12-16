import { createHash, randomUUID } from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout as sleep } from 'node:timers/promises';
import { countryNames, nameKey } from './import-parse.mjs';
import { referenceArticles } from './logo-discovery.mjs';
import { runImport } from './import.mjs';
import { sanitizedSvgBytes, validatedRasterExtension } from './logos.mjs';
import { createClient } from './wikidata.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const data = (...parts) => join(root, 'data', ...parts);
const origin = 'https://europepartymap.app/';
const partiesUrl = origin + 'parties.js?v=391813f35a66';
const logosUrl = origin + 'logo-data.js?v=f0d6f797d5bf';
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
async function atomic(path, content) {
  const temp = path + '.' + randomUUID() + '.tmp';
  await writeFile(temp, content);
  await rename(temp, path);
}
const json = (path, value) => atomic(path, JSON.stringify(value, null, 2) + '\n');
const readJson = async path => JSON.parse(await readFile(path, 'utf8'));
const referencePath = filename => data('reference-inspection', filename);

let retryAt = 0;
async function fetchBytes(url, limit) {
  for (let attempt = 0; attempt < 3; attempt++) {
    if (Date.now() < retryAt) throw new Error('Source cooling down until ' + new Date(retryAt).toISOString());
    const response = await fetch(url, { signal: AbortSignal.timeout(20000), redirect: 'error' });
    if (!response.ok) {
      await response.body?.cancel();
      if (response.status === 429) {
        const header = response.headers.get('retry-after');
        retryAt = Date.now() + 60000;
        if (header) retryAt = /^\d+$/.test(header) ? Date.now() + Number(header) * 1000 : Date.parse(header) || retryAt;
        throw new Error('HTTP 429. Retry after ' + new Date(retryAt).toISOString());
      }
      if (response.status >= 500 && attempt < 2) { await sleep(1000 * (attempt + 1)); continue; }
      throw new Error('HTTP ' + response.status);
    }
    const chunks = [];
    let size = 0;
    for await (const chunk of response.body) {
      size += chunk.length;
      if (size > limit) throw new Error('Response exceeds the size limit');
      chunks.push(chunk);
    }
    return { bytes: Buffer.concat(chunks), mime: response.headers.get('content-type')?.split(';')[0] };
  }
}

await mkdir(referencePath('.'), { recursive: true });
await mkdir(data('logos'), { recursive: true });
await mkdir(data('logo-originals'), { recursive: true });
const cooldownPath = referencePath('logo-cooldown.txt');
try { retryAt = Number(await readFile(cooldownPath, 'utf8')); }
catch (error) { if (error.code !== 'ENOENT') throw error; }
async function source(filename, url) {
  const path = referencePath(filename);
  if (!process.argv.includes('--refresh')) {
    try { return await readFile(path, 'utf8'); }
    catch (error) { if (error.code !== 'ENOENT') throw error; }
  }
  const { bytes } = await fetchBytes(url, 16 * 1024 * 1024);
  await atomic(path, bytes);
  return bytes.toString('utf8');
}
const [partyData, logoData, geography] = await Promise.all([
  source('parties.txt', partiesUrl), source('logo-data.txt', logosUrl), readJson(data('geography.json')),
]);
const assignment = logoData.match(/^window\.LOGO_DATA\s*=\s*(\{[^\r\n]*\});\s*$/m);
if (!assignment) throw new Error('The EuropePartyMap logo index format changed.');
const assets = JSON.parse(assignment[1]);
const regionMap = {
  'CY-N': 'CY-NC', 'MD-TR': 'MD-PMR', 'BE-DG': 'BE-DE',
  'FR-20R': 'FR-COR', 'IT-BZ': 'IT-32', 'IT-TN': 'IT-32',
};
const knownRegions = new Set(geography.countries.flatMap(country => country.regions.map(region => region.id)));
const countryRegionCount = new Map(geography.countries.map(country => [country.id, country.regions.length]));
const rows = new Map();
const grouped = new Map();
for (const row of referenceArticles(partyData)) {
  if (!Object.hasOwn(countryNames, row.country)) continue;
  const mappedRegion = row.region ? (regionMap[row.region] ?? row.region) : null;
  const validRegion = mappedRegion && knownRegions.has(mappedRegion) ? mappedRegion : null;
  const sourceId = row.territory + ':' + row.id;
  rows.set(sourceId, { ...row, sourceId, source: 'europe-party-map', regions: validRegion ? [validRegion] : [],
    sourceUrl: partiesUrl, sourceLabel: 'EuropePartyMap party listing',
    ...(mappedRegion && !validRegion ? { unsupportedRegion: true, sourceRegion: row.region } : {}) });
  const key = row.country.toLowerCase() + '/' + row.id;
  if (!grouped.has(key)) {
    grouped.set(key, {
      ...row, key, sourceId, sourceIds: [sourceId],
      regions: new Set(validRegion ? [validRegion] : []),
      national: !row.region || (mappedRegion && !validRegion),
      territories: new Set([row.territory]),
    });
  } else {
    const entry = grouped.get(key);
    entry.sourceIds.push(sourceId);
    entry.territories.add(row.territory);
    if (validRegion) entry.regions.add(validRegion);
    if (!row.region || (mappedRegion && !validRegion)) entry.national = true;
    if (!entry.epGroup && row.epGroup) entry.epGroup = row.epGroup;
    if (!entry.title && row.title) { entry.title = row.title; entry.site = row.site; }
    if ((!entry.color || entry.color === '#777777') && row.color && row.color !== '#777777') entry.color = row.color;
  }
}
for (const entry of grouped.values()) {
  const totalRegions = countryRegionCount.get(entry.country) ?? 0;
  if (entry.national || (totalRegions > 0 && entry.regions.size >= totalRegions)) entry.resolvedRegions = [];
  else entry.resolvedRegions = [...entry.regions].sort();
}
if (rows.size < 100) throw new Error('The EuropePartyMap party table format changed.');
await atomic(data('europe-party-map-snapshot.jsonl'), [...rows.values()].map(row => JSON.stringify(row)).join('\n') + '\n');
await runImport(root);
const [audit, index, active, curated, territorial] = await Promise.all([
  readJson(data('source-audit.json')), readJson(data('logo-index.json')), readJson(data('parties.json')),
  readJson(data('curated-left.json')), readJson(data('territory-parties.json')),
]);
const report = { sourceUrl: origin, partiesUrl, logosUrl, capturedAt: new Date().toISOString(),
  partiesSha256: hash(partyData), logosSha256: hash(logoData), rows: rows.size, uniqueParties: grouped.size,
  addedParties: [], matchedParties: [], linked: [], missingAssets: [], ambiguous: [], failures: [], partial: [], identityFailures: [] };
const activeRows = [...active, ...curated, ...territorial].filter(party => party.status === 'active');
const articleIdentities = new Map();
if (process.argv.includes('--match-wikidata')) {
  const request = await createClient(data('wikidata-cache'));
  const groups = Map.groupBy([...grouped.values()].filter(row => row.title), row => row.site);
  for (const [site, group] of groups) {
    const titles = [...new Set(group.map(row => row.title))];
    for (let offset = 0; offset < titles.length; offset += 40) {
      const url = new URL('https://www.wikidata.org/w/api.php');
      url.search = new URLSearchParams({ action: 'wbgetentities', sites: site, titles: titles.slice(offset, offset + 40).join('|'),
        props: 'labels|aliases|sitelinks', sitefilter: site, format: 'json', maxlag: '5' });
      try {
        const { payload } = await request(url.href, value => {
          if (!value?.entities) throw new Error('Article lookup returned no entity data.');
        });
        for (const entity of Object.values(payload.entities)) {
          const title = entity.sitelinks?.[site]?.title;
          if (!title) continue;
          const rawLabels = [...Object.values(entity.labels ?? {}), ...Object.values(entity.aliases ?? {}).flat()].map(item => item.value);
          const names = [...new Set(rawLabels.map(nameKey).filter(name => name.length >= 4))];
          articleIdentities.set(site + ':' + nameKey(title), { qid: entity.id, names, rawLabels: [...new Set(rawLabels)] });
        }
      } catch (error) {
        report.identityFailures.push({ site, error: error.message });
      }
    }
  }
}
const destinations = new Map();
const referenceGroups = new Map([...grouped.values()].map(row => [row.key, row.epGroup]));
for (const record of Object.values(index)) {
  const key = record.europePartyMapLogo?.key;
  if (referenceGroups.has(key)) record.referenceEpGroup = referenceGroups.get(key);
}
const existingKeyToActiveIds = new Map();
for (const party of activeRows) {
  const key = index[party.id]?.europePartyMapLogo?.key;
  if (key) {
    if (!existingKeyToActiveIds.has(key)) existingKeyToActiveIds.set(key, new Set());
    existingKeyToActiveIds.get(key).add(party.id);
  }
}
const regionsCompatible = (party, epm) => {
  const a = party.regions ?? [];
  const b = epm.resolvedRegions;
  // Keep Northern Cyprus (CY-NC / NC) and Transnistria (MD-PMR / PMR) separate from CY / MD national parties
  if ((party.country === 'NC' || a.includes('CY-NC')) !== epm.territories.has('CY-N')) return false;
  if ((party.country === 'PMR' || a.includes('MD-PMR')) !== epm.territories.has('MD-TR')) return false;
  return !a.length || !b.length || a.some(r => b.includes(r));
};
const stripDisambiguation = title => {
  if (!title) return null;
  // Only strip geographic/generic disambiguations like "(political party)", "(UK)", "(1990–present)", not "(Marxist–Leninist)"
  return title.replace(/\s*\((?:political party|party|\d{4}[^)]*|[A-Z][a-z]+(?:\s+(?:and|of|the)\s+[A-Z][a-z]+)*\s+political party)\)\s*$/i, '').trim();
};
const today = new Date().toISOString().slice(0, 10);
const addParties = process.argv.includes('--add-parties');
const activeById = new Map(active.map(party => [party.id, party]));
let partiesModified = false;

for (const epm of grouped.values()) {
  const identity = epm.title ? articleIdentities.get(epm.site + ':' + nameKey(epm.title)) : null;
  const strippedTitle = stripDisambiguation(epm.title);
  const names = [...new Set([epm.nativeName, epm.title, strippedTitle].filter(Boolean).map(nameKey))];
  const compatCountries = new Set([epm.country]);
  if (epm.territories.has('CY-N')) compatCountries.add('NC');
  if (epm.territories.has('MD-TR')) compatCountries.add('PMR');

  const priorLinkedIds = [...(existingKeyToActiveIds.get(epm.key) ?? [])];
  const ownEpmId = 'epm-' + epm.country.toLowerCase() + '-' + epm.id.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const nameMatches = activeRows.filter(party => {
    if (party.id.startsWith('epm-')) return party.id === ownEpmId;
    return compatCountries.has(party.country)
      && regionsCompatible(party, epm)
      && (!party.qid || !identity || party.qid === identity.qid)
      && ((party.qid && party.qid === identity?.qid)
        || [party.nativeName, party.englishName, ...(party.aliases ?? []), ...(party.formerNames ?? [])]
          .filter(Boolean).some(name => {
            const k = nameKey(name);
            return names.includes(k) || identity?.names.includes(k);
          }));
  });
  const matchedActiveIds = [...new Set([...priorLinkedIds, ...nameMatches.map(p => p.id)])];
  if (new Set(nameMatches.filter(p => p.qid).map(p => p.qid)).size > 1) {
    report.ambiguous.push({ sourceId: epm.sourceId, key: epm.key, ids: matchedActiveIds });
  }

  let targetIds = [...matchedActiveIds];
  if (matchedActiveIds.length) {
    report.matchedParties.push({ key: epm.key, ids: matchedActiveIds });
    for (const id of matchedActiveIds) {
      const existing = activeById.get(id);
      if (existing && !existing.color && /^#[\da-f]{6}$/i.test(epm.color ?? '') && epm.color.toLowerCase() !== '#777777') {
        existing.color = epm.color;
        partiesModified = true;
      }
    }
  } else if (addParties) {
    const newId = 'epm-' + epm.country.toLowerCase() + '-' + epm.id.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (!activeById.has(newId)) {
      const wikiLang = epm.site.replace(/wiki$/, '').replaceAll('_', '-');
      const wikiUrl = epm.title ? `https://${wikiLang}.wikipedia.org/wiki/${encodeURIComponent(epm.title.replaceAll(' ', '_'))}` : null;
      const sources = [{ url: partiesUrl, label: 'EuropePartyMap party listing' }, ...(wikiUrl ? [{ url: wikiUrl, label: 'Wikipedia reference linked by EuropePartyMap' }] : [])];
      const newParty = {
        id: newId,
        country: epm.country,
        regions: epm.resolvedRegions,
        nativeName: epm.nativeName,
        englishName: epm.nativeName,
        abbreviation: epm.abbreviation ?? null,
        qid: identity?.qid ?? null,
        aliases: [],
        founded: null,
        color: /^#[\da-f]{6}$/i.test(epm.color ?? '') && epm.color.toLowerCase() !== '#777777' ? epm.color : null,
        ideologies: [],
        europeanAffiliations: epm.epGroup ? [epm.epGroup] : [],
        website: null,
        status: 'active',
        verifiedAt: today,
        quality: 'reference-imported',
        sources,
        sourceRecords: epm.sourceIds.map(sid => ({ source: 'europe-party-map', sourceId: sid })),
      };
      active.push(newParty);
      activeById.set(newId, newParty);
      activeRows.push(newParty);
      partiesModified = true;
      report.addedParties.push(newId);
    }
    targetIds.push(newId);
  }

  // Also link any review candidate IDs from audit
  for (const outcome of audit.outcomes) {
    if (outcome.source === 'europe-party-map' && outcome.canonicalId && epm.sourceIds.includes(outcome.sourceId)) {
      targetIds.push(outcome.canonicalId);
    }
  }
  for (const id of new Set(targetIds)) {
    if (!destinations.has(id)) destinations.set(id, new Set());
    destinations.get(id).add(epm.key);
  }
}
if (partiesModified) {
  active.sort((a, b) => a.id.localeCompare(b.id, 'en'));
  await json(data('parties.json'), active);
}
const cachePath = referencePath('logo-cache.json');
let cache;
try { cache = await readJson(cachePath); } catch (error) { if (error.code !== 'ENOENT') throw error; cache = {}; }
const pending = new Map();
function artwork(path) {
  if (!/^img\/[a-f0-9]+\.(?:svg|png|jpg|webp)$/i.test(path ?? '')) return null;
  if (!pending.has(path)) pending.set(path, (async () => {
    const url = new URL(path, origin).href;
    const prior = cache[path];
    if (prior && /^[a-f0-9]{64}\.(?:svg|png|jpg|webp)$/.test(prior.filename)) {
      try {
        if (hash(await readFile(data('logos', prior.filename))) === prior.sha256) return prior;
      } catch (error) { if (error.code !== 'ENOENT') throw error; }
    }
    const { bytes, mime } = await fetchBytes(url, 5 * 1024 * 1024);
    const svg = path.endsWith('.svg');
    const clean = svg ? sanitizedSvgBytes(bytes) : bytes;
    const extension = svg ? 'svg' : validatedRasterExtension(clean, mime);
    const sha256 = hash(clean);
    const filename = sha256 + '.' + extension;
    await atomic(data('logos', filename), clean);
    if (svg) await atomic(data('logo-originals', hash(bytes) + '.bin'), bytes);
    return cache[path] = { filename, sha256, sourceUrl: url, acquiredAt: new Date().toISOString() };
  })());
  return pending.get(path);
}
const queue = [...destinations];
for (let offset = 0; offset < queue.length; offset += 8) {
  await Promise.all(queue.slice(offset, offset + 8).map(async ([id, keys]) => {
    if (index[id]?.pinned) return;
    let key;
    if (keys.size > 1) {
      const priorKey = index[id]?.europePartyMapLogo?.key;
      const sameName = new Set([...keys].map(k => nameKey(grouped.get(k)?.nativeName))).size === 1;
      if (priorKey && keys.has(priorKey)) key = priorKey;
      else if (sameName) key = [...keys].sort((a, b) => a.length - b.length)[0];
      else { report.ambiguous.push({ id, keys: [...keys] }); return; }
    } else [key] = keys;
    const downloads = await Promise.allSettled([artwork(assets['side/' + key]), artwork(assets['map/' + key])]);
    const [side, map] = downloads.map(result => result.status === 'fulfilled' ? result.value : null);
    downloads.forEach(result => {
      if (result.status === 'rejected') (side || map ? report.partial : report.failures).push({ id, key, error: result.reason.message });
    });
    if (!side && !map) { report.missingAssets.push({ id, key }); return; }
    const prior = index[id] ?? {};
    const sourceAsset = side ?? map;
    const referenceLogo = '/data/logos/' + sourceAsset.filename;
    const useExistingSvg = /\.svg$/i.test(prior.logo ?? '') && !/\.svg$/i.test(referenceLogo);
    const primary = useExistingSvg ? prior : { logo: referenceLogo, logoSource: sourceAsset.sourceUrl,
      sha256: sourceAsset.sha256, acquiredAt: sourceAsset.acquiredAt, evidence: 'EuropePartyMap published artwork',
      format: sourceAsset.filename.split('.').at(-1), license: null, licenseUrl: null, author: null };
    const variants = new Map((prior.logoVariants ?? []).map(variant => [variant.src, variant]));
    if (prior.logo && prior.logo !== primary.logo) variants.set(prior.logo, {
      src: prior.logo, source: prior.logoSource, sha256: prior.sha256, license: prior.license,
      licenseUrl: prior.licenseUrl, author: prior.author,
    });
    if (useExistingSvg) variants.set(referenceLogo, { src: referenceLogo, source: sourceAsset.sourceUrl, sha256: sourceAsset.sha256 });
    index[id] = { ...prior, ...primary, logoVariants: [...variants.values()], europePartyMapLogo: { key, side, map },
      referenceEpGroup: referenceGroups.get(key) ?? null,
      ...(map ? { mapLogo: '/data/logos/' + map.filename, mapLogoSource: map.sourceUrl, mapLogoBase: primary.logo } : {}) };
    report.linked.push(id);
  }));
  await json(cachePath, cache);
  await json(data('logo-index.json'), index);
  await json(data('europe-party-map-report.json'), report);
  if (Date.now() < retryAt) {
    await atomic(cooldownPath, String(retryAt));
    break;
  }
}
report.unprocessed = queue.length - new Set([...report.linked, ...report.missingAssets.map(row => row.id), ...report.ambiguous.map(row => row.id)]).size;
await json(data('europe-party-map-report.json'), report);
await runImport(root);
console.log(`EuropePartyMap: ${rows.size} party rows (${grouped.size} unique), ${report.addedParties.length} active parties added, ${report.matchedParties.length} matched existing, ${report.linked.length} local records with artwork, ${report.failures.length} download failures.`);
if (report.failures.length) process.exitCode = 1;
