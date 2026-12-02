import { createHash, randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile, rename } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout as sleep } from 'node:timers/promises';
import { parseEuropeVote, parsePpdbWorkbook } from './import-parse.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const sources = {
  ppdb: { repo: 'PLATELru/ppdb', path: 'data/PPDB database.xlsx', parse: parsePpdbWorkbook },
  'europe-vote': { repo: 'OguHunter/EuropeVote', path: 'script.js', parse: bytes => parseEuropeVote(bytes.toString('utf8')) },
};
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const gitBlobHash = bytes => createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex');
async function load(path, fallback) {
  try { return JSON.parse(await readFile(path, 'utf8')); }
  catch (error) { if (error.code === 'ENOENT') return fallback; throw error; }
}
async function atomic(path, content) {
  const temporary = path + '.' + randomUUID() + '.tmp';
  await writeFile(temporary, content);
  await rename(temporary, path);
}
const json = (path, value) => atomic(path, JSON.stringify(value, null, 2) + '\n');

export async function createReferenceClient(directory, { fetchImpl = fetch, wait = sleep } = {}) {
  await mkdir(directory, { recursive: true });
  const cooldownPath = join(directory, 'cooldowns.json');
  const cooldowns = await load(cooldownPath, {});
  let lastRequest = 0;
  return async (url, { refresh = false, limit = 16 * 1024 * 1024 } = {}) => {
    const target = new URL(url);
    if (target.protocol !== 'https:' || !['api.github.com', 'raw.githubusercontent.com'].includes(target.hostname)
      || target.username || target.password || target.port) throw new Error('Unsupported reference download URL.');
    const key = sha256(url);
    const path = join(directory, key);
    if (!refresh) {
      const meta = await load(path + '.json', null);
      if (meta) {
        const bytes = await readFile(path + '.bin');
        if (meta.url !== url || sha256(bytes) !== meta.sha256 || bytes.length !== meta.bytes
          || !Number.isFinite(Date.parse(meta.retrievedAt)) || bytes.length > limit) throw new Error('Invalid reference cache: ' + key);
        return { bytes, meta };
      }
    }
    if (Number(cooldowns[target.hostname]) > Date.now()) {
      throw Object.assign(new Error('Reference host is cooling down.'), { retryAt: new Date(cooldowns[target.hostname]).toISOString() });
    }
    for (let attempt = 0; attempt < 3; attempt++) {
      await wait(Math.max(0, 1000 - (Date.now() - lastRequest)));
      lastRequest = Date.now();
      try {
        const response = await fetchImpl(url, {
          headers: { Accept: target.hostname === 'api.github.com' ? 'application/vnd.github+json' : '*/*',
            'User-Agent': process.env.PARTYMAPPER_USER_AGENT || 'PartyMapper/1.0 local political map editor' },
          redirect: 'error', signal: AbortSignal.timeout(30_000),
        });
        if (!response.ok) {
          await response.body?.cancel();
          const value = response.headers.get('retry-after');
          const reset = response.headers.get('x-ratelimit-remaining') === '0' ? Number(response.headers.get('x-ratelimit-reset')) * 1000 : 0;
          const delay = value && /^\d+$/.test(value) ? Number(value) * 1000 : value && Number.isFinite(Date.parse(value)) ? Math.max(0, Date.parse(value) - Date.now())
            : reset > Date.now() ? reset - Date.now() : 1000 * (2 ** attempt);
          if ([429, 500, 502, 503, 504].includes(response.status) && attempt < 2 && delay <= 30_000) {
            await wait(delay); continue;
          }
          let retryAt = null;
          if (response.status === 429 || reset || delay > 30_000) {
            cooldowns[target.hostname] = Date.now() + Math.max(1000, delay);
            retryAt = new Date(cooldowns[target.hostname]).toISOString();
            await json(cooldownPath, cooldowns);
          }
          throw Object.assign(new Error(`Reference HTTP ${response.status}; previous snapshot retained.`),
            { permanent: true, httpStatus: response.status, retryAt });
        }
        if (Number(response.headers.get('content-length')) > limit) {
          await response.body?.cancel();
          throw new Error('Reference response exceeds the download limit.');
        }
        const chunks = [];
        let length = 0;
        for await (const chunk of response.body) {
          length += chunk.byteLength;
          if (length > limit) throw new Error('Reference response exceeds the download limit.');
          chunks.push(chunk);
        }
        const bytes = Buffer.concat(chunks);
        const meta = { url, retrievedAt: new Date().toISOString(), sha256: sha256(bytes),
          bytes: bytes.length, contentType: response.headers.get('content-type'), cacheKey: key };
        await atomic(path + '.bin', bytes);
        await json(path + '.json', meta);
        return { bytes, meta };
      } catch (error) {
        if (error.permanent || attempt === 2) throw error;
        await wait(1000 * (2 ** attempt));
      }
    }
    throw new Error('Reference retry limit exceeded.');
  };
}

export async function acquireReference(name, request, refresh = false) {
  const source = sources[name];
  if (!source) throw new Error('Unsupported reference source: ' + name);
  const api = `https://api.github.com/repos/${source.repo}`;
  const commit = await request(api + '/commits/main', { refresh });
  const revision = JSON.parse(commit.bytes.toString('utf8')).sha;
  if (!/^[a-f0-9]{40}$/.test(revision ?? '')) throw new Error('Missing repository revision.');
  const listing = await request(api + '/contents?ref=' + revision);
  const entries = JSON.parse(listing.bytes.toString('utf8'));
  if (!Array.isArray(entries)) throw new Error('Invalid repository contents response.');
  const licenses = [];
  for (const entry of entries.filter(entry => entry.type === 'file' && /^(?:licen[cs]e|copying|notice)(?:[._-]|$)/i.test(entry.name))) {
    // Preserve notices for review, without assuming that finding one grants data/asset rights.
    const licenseUrl = `https://raw.githubusercontent.com/${source.repo}/${revision}/${encodeURIComponent(entry.name)}`;
    const asset = await request(licenseUrl, { limit: 1024 * 1024 });
    licenses.push({ path: entry.name, ...asset.meta });
  }
  const encoded = source.path.split('/').map(encodeURIComponent).join('/');
  const infoResponse = await request(api + '/contents/' + encoded + '?ref=' + revision);
  const info = JSON.parse(infoResponse.bytes.toString('utf8'));
  if (info.path !== source.path || !/^[a-f0-9]{40}$/.test(info.sha ?? '')) throw new Error('Reference file metadata did not match the configured path.');
  const assetUrl = `https://raw.githubusercontent.com/${source.repo}/${revision}/${encoded}`;
  const asset = await request(assetUrl);
  if (gitBlobHash(asset.bytes) !== info.sha) throw new Error('Reference bytes do not match the pinned Git blob hash.');
  const sourceUrl = `https://github.com/${source.repo}/blob/${revision}/${encoded}`;
  const records = source.parse(asset.bytes).map(row => ({ ...row, sourceUrl,
    retrievedAt: asset.meta.retrievedAt, sourceRevision: revision, sourceBlob: info.sha }));
  if (!records.length) throw new Error('Reference parser returned no records.');
  if (new Set(records.map(row => row.sourceId)).size !== records.length) throw new Error('Duplicate source identifiers require review before replacing the snapshot.');
  return { records, evidence: { source: name, status: 'complete', revision, blob: info.sha, records: records.length,
    sourceUrl, asset: asset.meta, repositoryListing: listing.meta,
    license: { status: licenses.length ? 'notice-files-found-needs-review' : 'no-root-license-found',
      scope: 'Root directory inspection only; no reuse permission inferred.', files: licenses } } };
}

export async function updateReferences({ directory = root, selected = Object.keys(sources), refresh = false, request } = {}) {
  if (!selected.length || selected.some(name => !sources[name])) throw new Error('Choose ppdb and/or europe-vote.');
  const data = name => join(directory, 'data', name);
  await mkdir(data('reference-cache'), { recursive: true });
  const client = request ?? await createReferenceClient(data('reference-cache'));
  const previous = await load(data('references-report.json'), null);
  const report = { runAt: new Date().toISOString(), refresh, sources: {}, failures: [], activityVerified: false };
  if (previous) {
    await mkdir(data('reference-reports'), { recursive: true });
    const history = join('reference-reports', randomUUID() + '.json');
    await json(data(history), previous);
    report.previousReport = history.replaceAll('\\', '/');
  }
  for (const name of [...new Set(selected)]) {
    try {
      const { records, evidence } = await acquireReference(name, client, refresh);
      await atomic(data(name + '-snapshot.jsonl'), records.map(row => JSON.stringify(row)).join('\n') + '\n');
      report.sources[name] = evidence;
    } catch (error) {
      let retainedRecords = 0;
      try { retainedRecords = (await readFile(data(name + '-snapshot.jsonl'), 'utf8')).split(/\r?\n/).filter(Boolean).length; }
      catch (readError) { if (readError.code !== 'ENOENT') throw readError; }
      report.sources[name] = { status: 'failed', previousSnapshotRetained: retainedRecords > 0, retainedRecords };
      report.failures.push({ source: name, country: null, error: error.message,
        httpStatus: error.httpStatus ?? null, retryAt: error.retryAt ?? null, cause: error.cause?.code ?? null });
    }
    await json(data('references-report.json'), report);
  }
  return report;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const args = process.argv.slice(2);
    if (args.some(arg => arg !== '--refresh' && !/^--sources=(?:ppdb|europe-vote)(?:,(?:ppdb|europe-vote))*$/.test(arg))) {
      throw new Error('Usage: npm run fetch:references -- [--sources=ppdb,europe-vote] [--refresh]');
    }
    const selected = args.find(arg => arg.startsWith('--sources='))?.slice(10).split(',');
    const report = await updateReferences({ selected, refresh: args.includes('--refresh') });
    console.log(`Reference acquisition: ${Object.values(report.sources).filter(row => row.status === 'complete').length} sources complete; ${report.failures.length} failures. Run npm run update:parties to rebuild review data.`);
    if (report.failures.length) process.exitCode = 1;
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
