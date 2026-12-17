import { createHash, randomUUID } from 'node:crypto';
import { readFile, mkdir, rename, stat, writeFile } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { DOMParser, XMLSerializer } from '@xmldom/xmldom';
import { sanitizeLogoSVG } from '../web/svg-sanitize.js';
import { mergeCatalog } from '../web/state.js';
import { referenceArticles, uniqueLogoMatch } from './logo-discovery.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const data = (name) => join(root, 'data', name);
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_API_BYTES = 8 * 1024 * 1024;
const WIKIDATA = 'https://www.wikidata.org/w/api.php';
const COMMONS = 'https://commons.wikimedia.org/w/api.php';
const headers = {
  'User-Agent': process.env.PARTYMAPPER_USER_AGENT || 'PartyMapper/1.0 (local political geography application)',
};
const transient = new Set([429, 500, 502, 503, 504]);
const unavailableHosts = new Set();
const rasterMime = new Map([
  ['image/png', 'png'],
  ['image/jpeg', 'jpg'],
  ['image/webp', 'webp'],
]);

async function readJson(path, fallback) {
  try {
    return JSON.parse((await readFile(path, 'utf8')).replace(/^\uFEFF/u, ''));
  } catch (error) {
    if (error.code === 'ENOENT' && fallback !== undefined) return fallback;
    throw error;
  }
}

async function writeAtomic(path, content) {
  const temporary = path + '.' + randomUUID() + '.tmp';
  await writeFile(temporary, content);
  await rename(temporary, path);
}

function writeJson(path, record) {
  return writeAtomic(path, JSON.stringify(record, null, 2) + '\n');
}

function retryDelay(value, attempt) {
  if (!value) return 1000 * (2 ** attempt);
  if (/^\d+(?:\.\d+)?$/u.test(value)) return Number(value) * 1000;
  const date = Date.parse(value);
  return Number.isNaN(date) ? 1000 * (2 ** attempt) : Math.max(0, date - Date.now());
}

export async function fetchBounded(value, limit, contentType) {
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password) {
    throw new Error('Logo requests require a public HTTPS URL.');
  }
  if (unavailableHosts.has(url.hostname)) throw new Error('Skipped previously unavailable host ' + url.hostname);

  for (let attempt = 0; attempt < 3; attempt += 1) {
    let response;
    try {
      response = await fetch(url, {
        headers: { ...headers, Accept: contentType },
        signal: AbortSignal.timeout(15_000),
      });
    } catch (error) {
      if (attempt === 2) {
        unavailableHosts.add(url.hostname);
        const cause = error.cause?.code || error.name;
        throw new Error('Unable to reach ' + url.hostname + ' (' + cause + ').');
      }
      await sleep(retryDelay(null, attempt));
      continue;
    }

    if (!response.ok) {
      await response.body?.cancel();
      const delay = retryDelay(response.headers.get('retry-after'), attempt);
      if (transient.has(response.status) && attempt < 2 && delay <= 30_000) {
        await sleep(delay);
        continue;
      }
      if (response.status === 429 || delay > 30_000) unavailableHosts.add(url.hostname);
      throw new Error(url.hostname + ' returned HTTP ' + response.status + '.');
    }

    const bytes = [];
    let size = 0;
    if (Number(response.headers.get('content-length')) > limit) {
      await response.body?.cancel();
      throw new Error('Response exceeds the permitted file size.');
    }
    for await (const chunk of response.body) {
      size += chunk.byteLength;
      if (size > limit) throw new Error('Response exceeds the permitted file size.');
      bytes.push(chunk);
    }
    return {
      bytes: Buffer.concat(bytes, size),
      mime: (response.headers.get('content-type') || '').split(';')[0].trim().toLowerCase(),
    };
  }
  throw new Error('Retries exhausted for ' + url.hostname + '.');
}

export async function api(endpoint, parameters) {
  const url = new URL(endpoint);
  url.search = new URLSearchParams({ format: 'json', formatversion: '2', ...parameters });
  const { bytes } = await fetchBounded(url, MAX_API_BYTES, 'application/json');
  const result = JSON.parse(bytes.toString('utf8'));
  if (result.error) throw new Error(result.error.info || 'Wikimedia API error.');
  return result;
}

export function normalizeLogoName(value) {
  return String(value || '').normalize('NFKC').toLowerCase()
    .replace(/[\p{P}\p{Z}\s]+/gu, ' ').trim();
}

function manifestMatch(party, manifest) {
  const matchQid = party.qid && manifest.find((entry) => entry.qid === party.qid);
  if (matchQid) return matchQid;
  const names = [party.nativeName, party.englishName, ...(party.aliases || [])].map(normalizeLogoName);
  return manifest.find((entry) => entry.country === party.country &&
    entry.names.some((name) => names.includes(normalizeLogoName(name))));
}

export function selectWikidataLogo(claims = []) {
  const candidates = claims.filter((claim) => claim.rank !== 'deprecated' && claim.mainsnak?.snaktype === 'value');
  const preferred = candidates.filter((claim) => claim.rank === 'preferred');
  const names = new Set((preferred.length ? preferred : candidates)
    .map((claim) => claim.mainsnak.datavalue?.value).filter((value) => typeof value === 'string'));
  return names.size === 1 ? [...names][0] : null;
}

export function isReusableLicense(license) {
  return /^(?:public domain(?: mark)?|pd(?:-textlogo)?|cc0(?: 1\.0)?|cc by(?:-sa)?(?: [\d.]+)?(?: international)?)$/iu
    .test(String(license || '').trim());
}

function plainMetadata(value) {
  return String(value || '').replace(/<[^>]*>/gu, ' ').replace(/\s+/gu, ' ').trim().slice(0, 600);
}

export async function commonsAsset(file) {
  const result = await api(COMMONS, {
    action: 'query',
    redirects: '1',
    titles: 'File:' + file.replace(/^File:/iu, ''),
    prop: 'imageinfo',
    iiprop: 'url|mime|size|extmetadata',
    iiextmetadatafilter: 'LicenseShortName|LicenseUrl|Artist',
    iiurlwidth: '960',
    iilimit: '1',
  });
  const info = result.query?.pages?.[0]?.imageinfo?.[0];
  if (!info) throw new Error('Commons has no file named ' + file + '.');
  const metadata = info.extmetadata;
  const license = metadata?.LicenseShortName?.value;
  if (!isReusableLicense(license)) throw new Error('No supported reusable license was documented for ' + file + '.');

  return {
    ...chooseCommonsImage(info),
    license,
    licenseUrl: metadata?.LicenseUrl?.value || null,
    logoSource: info.descriptionurl || 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(file),
    author: plainMetadata(metadata?.Artist?.value) || null,
  };
}

export function chooseCommonsImage(info) {
  const original = (info.mime === 'image/svg+xml' || rasterMime.has(info.mime) && Math.max(info.width, info.height) <= 1440) &&
    info.size <= MAX_IMAGE_BYTES;
  const url = new URL(original ? info.url : info.thumburl || info.url);
  if (url.hostname !== 'upload.wikimedia.org' && url.hostname !== 'thumb.wikimedia.org') {
    throw new Error('The Commons image URL is outside the expected hosts.');
  }
  return {
    url,
    svg: original && info.mime === 'image/svg+xml',
    rasterUrl: info.thumburl || null,
  };
}

export function sanitizedSvgBytes(bytes) {
  const source = new TextDecoder('utf-8',{fatal:true}).decode(bytes)
    .replace(/<!DOCTYPE\s+svg\s+(?:PUBLIC\s+["'][^"']*["']\s+["'][^"']*["']|SYSTEM\s+["'][^"']*["'])\s*>/i,'');
  if (/<(?:[\w-]+:)?image\b/i.test(source)) throw new Error('SVG contains raster images; retain the raster fallback.');
  class StrictParser extends DOMParser {
    constructor() { super({ onError(level,message) { throw new Error('Invalid SVG XML: '+message); } }); }
  }
  const clean = sanitizeLogoSVG(source,{DOMParser:StrictParser,XMLSerializer});
  if (!/<(?:path|rect|circle|ellipse|line|polyline|polygon|text|use)\b/.test(clean)) throw new Error('SVG has no supported artwork.');
  return Buffer.from(clean,'utf8');
}

export function validatedRasterExtension(bytes, mime) {
  const extension = rasterMime.get(mime);
  if (extension === 'png' && bytes.length >= 24 &&
    bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) &&
    bytes.toString('ascii', 12, 16) === 'IHDR') {
    const width = bytes.readUInt32BE(16);
    const height = bytes.readUInt32BE(20);
    if (width && height && width <= 4096 && height <= 4096) return extension;
  }
  if (extension === 'jpg' && bytes.length >= 4 &&
    bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255 &&
    bytes.at(-2) === 255 && bytes.at(-1) === 217) return extension;
  if (extension === 'webp' && bytes.length >= 16 &&
    bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP' &&
    bytes.readUInt32LE(4) + 8 === bytes.length) return extension;
  throw new Error('The logo is not a valid, supported raster image.');
}

async function existingLogo(record) {
  if (!record?.logo?.startsWith('/data/logos/')) return false;
  const asset = data(join('logos', basename(record.logo)));
  try {
    const metadata = await stat(asset);
    if (!metadata.isFile() || metadata.size > MAX_IMAGE_BYTES) return false;
    if (record.sha256) {
      const actual = createHash('sha256').update(await readFile(asset)).digest('hex');
      return actual === record.sha256;
    }
    return true;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    return false;
  }
}

function placeholderLogo(record) {
  return /^(?:generated\b|partymapper monogram\b)/i.test(record?.evidence ?? record?.logoSource ?? record?.source ?? '');
}

async function updateLogos(args) {
  const [seedParties, ...supplements] = await Promise.all([
    readJson(data('parties.json')),
    ...['territory-parties.json', 'north-america-parties.json', 'world-parties.json', 'curated-left.json']
      .map(name => readJson(data(name), [])),
  ]);
  const curated = supplements.flatMap(file => Array.isArray(file) ? file : (file.parties || []));
  const manifest = await readJson(data('logo-sources.json'));
  const index = await readJson(data('logo-index.json'), {});
  const readOptional = async name => readFile(data(name), 'utf8').catch(error => {
    if (error.code === 'ENOENT') return '';
    throw error;
  });
  const snapshot = (await readOptional('wikidata-snapshot.jsonl')).split(/\r?\n/).filter(Boolean).map(line => JSON.parse(line));
  const discovered = Object.values(await readJson(data('wikidata-logo-candidates.json'), {})).flatMap(batch => batch.records);
  const articles = referenceArticles(await readOptional('reference-inspection/parties.txt'));
  const review = args.includes('--include-review') ? await readJson(data('review.json'), []) : [];
  const catalog = mergeCatalog(seedParties, curated, {}, {}, index);
  const parties = [...catalog.parties.values()].filter(party => party.status === 'active');
  const planned = [...parties, ...review].map(party => {
    const match = uniqueLogoMatch(party, [...discovered, ...snapshot], 'qid');
    return { party, manual: manifestMatch(party, manifest), match,
      qid: party.qid || match?.qid, article: party.status === 'active' ? uniqueLogoMatch(party, articles, 'article') : null };
  }).filter(({ manual, qid, article }) => manual || /^Q[1-9]\d*$/u.test(qid || '') || article);
  planned.sort((left, right) => Number(right.party.status === 'active') - Number(left.party.status === 'active') ||
    Number(Boolean(right.manual)) - Number(Boolean(left.manual)) ||
    left.party.id.localeCompare(right.party.id, 'en'));
  const doRefresh = args.includes('--refresh');
  const limitArg = args.find((arg) => arg.startsWith('--limit='));
  const limit = limitArg ? Number(limitArg.slice('--limit='.length)) : planned.length;
  if (!Number.isSafeInteger(limit) || limit < 0 ||
    args.some((arg) => !['--refresh', '--include-review', limitArg].includes(arg))) {
    throw new Error('Usage: node scripts/logos.mjs [--refresh] [--include-review] [--limit=NUMBER]');
  }

  const report = {
    runAt: new Date().toISOString(),
    activeParties: parties.length,
    reviewParties: review.length,
    candidates: planned.length,
    downloaded: [],
    failed: [],
    cached: [],
    unresolved: [],
    svgFallbacks: [],
  };

  await mkdir(data('logos'), { recursive: true });
  const pending = [];
  for (const candidate of planned) {
    const current = index[candidate.party.id];
    const placeholder = !candidate.party.distinctOrganization && placeholderLogo(current);
    const upgradeSvg = !/\.svg$/i.test(current?.logo??'')
      && [candidate.manual?.commonsFile,current?.logoSource,current?.licenseSource].some(value=>/\.svg$/i.test(value??''));
    if ((current?.pinned || (!doRefresh && !upgradeSvg && !placeholder)) && await existingLogo(current)) {
      report.cached.push(candidate.party.id);
    } else if (doRefresh || candidate.manual || !candidate.party.logo || current) {
      pending.push(candidate);
    }
  }
  const attempts = pending.slice(0, limit);
  const qids = [...new Set(attempts.filter(({ manual, match, qid }) => !manual && qid && (!match || doRefresh)).map(({ qid }) => qid))];
  const wikidataNames = new Map();
  for (let offset = 0; offset < qids.length; offset += 25) {
    const batch = qids.slice(offset, offset + 25);
    try {
      const result = await api(WIKIDATA, { action: 'wbgetentities', props: 'claims', ids: batch.join('|') });
      for (const qid of batch) wikidataNames.set(qid, selectWikidataLogo(result.entities?.[qid]?.claims?.P154));
    } catch (error) {
      report.failed.push({ qids: batch, error: error.message });
      if (unavailableHosts.has('www.wikidata.org')) break;
    }
    await sleep(250);
  }

  const articleLogos = new Map();
  const articleGroups = Map.groupBy(attempts.filter(row => row.article && !row.manual &&
    !wikidataNames.get(row.qid) && row.match?.logoCandidates?.length !== 1), row => row.article.site);
  for (const [site, rows] of articleGroups) {
    const titles = [...new Set(rows.map(row => row.article.title))];
    for (let offset = 0; offset < titles.length; offset += 25) {
      const batch = titles.slice(offset, offset + 25);
      try {
        const answer = await api(WIKIDATA, { action: 'wbgetentities', sites: site, titles: batch.join('|'),
          props: 'claims|sitelinks', sitefilter: site, redirects: 'no' });
        for (const entity of Object.values(answer.entities ?? {})) {
          const title = entity.sitelinks?.[site]?.title;
          const file = selectWikidataLogo(entity.claims?.P154);
          if (title && file) articleLogos.set(site + ':' + normalizeLogoName(title), { file, qid: entity.id });
        }
      } catch (error) {
        report.failed.push({ site, error: error.message });
        if (unavailableHosts.has('www.wikidata.org')) break;
      }
      await sleep(250);
    }
  }

  for (const { party, manual, match, qid, article } of attempts) {
    const articleLogo = article && articleLogos.get(article.site + ':' + normalizeLogoName(article.title));
    const approvedArticle = articleLogo && (!qid || qid === articleLogo.qid) ? articleLogo : null;
    const file = manual?.commonsFile || wikidataNames.get(qid) ||
      (match?.logoCandidates?.length === 1 ? match.logoCandidates[0] : null) || approvedArticle?.file;
    if (!file) {
      report.unresolved.push(party.id);
      continue;
    }
    try {
      const asset = await commonsAsset(file);
      let { bytes, mime } = await fetchBounded(asset.url, MAX_IMAGE_BYTES, 'image/svg+xml,image/png,image/jpeg,image/webp');
      let extension, originalSha256 = null;
      if (asset.svg) {
        try {
          const clean = sanitizedSvgBytes(bytes);
          originalSha256 = createHash('sha256').update(bytes).digest('hex');
          await mkdir(data('logo-originals'),{recursive:true});
          await writeAtomic(data(join('logo-originals',originalSha256+'.bin')),bytes);
          bytes = clean;
          extension = 'svg';
        } catch (error) {
          if (!asset.rasterUrl) throw error;
          const rasterUrl = new URL(asset.rasterUrl);
          if (!['upload.wikimedia.org','thumb.wikimedia.org'].includes(rasterUrl.hostname)) throw new Error('Unexpected raster fallback host.');
          report.svgFallbacks.push({id:party.id,error:error.message});
          ({bytes,mime} = await fetchBounded(rasterUrl,MAX_IMAGE_BYTES,'image/png,image/jpeg,image/webp'));
        }
      }
      extension ??= validatedRasterExtension(bytes, mime);
      const hash = createHash('sha256').update(bytes).digest('hex');
      const filename = hash + '.' + extension;
      await writeAtomic(data(join('logos', filename)), bytes);
      const prior = index[party.id];
      const logo = '/data/logos/' + filename;
      const keepPrior = prior?.logo !== logo && !placeholderLogo(prior) && await existingLogo(prior);
      const previousVariant = keepPrior ? [{
        src: prior.logo, source: prior.logoSource, sha256: prior.sha256,
        license: prior.license, licenseUrl: prior.licenseUrl ?? prior.licenseSource, author: prior.author,
      }] : [];
      const logoVariants = [...new Map([...(prior?.logoVariants ?? []), ...previousVariant]
        .map(row => [typeof row === 'string' ? row : row.src, row]).filter(([src]) => src !== logo)).values()];
      index[party.id] = {
        ...prior,
        logo,
        logoVariants,
        logoSource: asset.logoSource,
        license: asset.license,
        licenseUrl: asset.licenseUrl,
        author: asset.author,
        acquiredAt: report.runAt,
        evidence: manual ? 'curated Commons file' : 'Wikidata P154',
        ...(manual ? {} : { logoIdentitySource: 'https://www.wikidata.org/wiki/' + (qid || approvedArticle?.qid),
          ...(article && approvedArticle ? { logoArticleMatch: article } : {}) }),
        sha256: hash,
        format:extension,
        originalSha256,
        sanitized:extension==='svg',
      };
      await writeJson(data('logo-index.json'), Object.fromEntries(Object.entries(index).sort(([a], [b]) =>
        a.localeCompare(b, 'en'))));
      report.downloaded.push(party.id);
    } catch (error) {
      report.failed.push({ id: party.id, file, error: error.message });
    }
    if (!unavailableHosts.has('commons.wikimedia.org')) await sleep(250);
  }
  report.unattempted = pending.length - attempts.length;
  report.missing = parties.filter((party) => !index[party.id]?.logo).map((party) => party.id).sort();
  report.reviewMissing = review.filter(party => !index[party.id]?.logo).map(party => party.id).sort();
  await writeJson(data('logo-report.json'), report);
  console.log('Logo refresh: ' + report.downloaded.length + ' downloaded, ' + report.cached.length +
    ' cached, ' + report.failed.length + ' failures. See data/logo-report.json.');
  if (report.failed.length) process.exitCode = 1;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  updateLogos(process.argv.slice(2)).catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
