import { createHash, randomUUID } from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout as sleep } from 'node:timers/promises';

const root = fileURLToPath(new URL('../', import.meta.url));
const QUERY = 'https://query.wikidata.org/sparql';
const API = 'https://www.wikidata.org/w/api.php';
const license = { name: 'CC0-1.0', url: 'https://www.wikidata.org/wiki/Wikidata:Licensing' };
const languages = {
  AL:['sq'], AD:['ca'], AM:['hy'], AT:['de'], AZ:['az'], BY:['be','ru'], BE:['nl','fr','de'],
  BA:['bs','hr','sr'], BG:['bg'], HR:['hr'], CY:['el','tr'], CZ:['cs'], DK:['da'], EE:['et'],
  FI:['fi','sv'], FR:['fr'], GE:['ka'], DE:['de'], GR:['el'], HU:['hu'], IS:['is'], IE:['ga','en'],
  IT:['it'], KZ:['kk','ru'], XK:['sq','sr'], LV:['lv'], LI:['de'], LT:['lt'], LU:['lb','fr','de'],
  MT:['mt','en'], MD:['ro'], MC:['fr'], ME:['cnr','sr'], NL:['nl'], MK:['mk','sq'], NO:['nb','nn','no'],
  PL:['pl'], PT:['pt'], RO:['ro'], RU:['ru'], SM:['it'], RS:['sr'], SK:['sk'], SI:['sl'], ES:['es','ca','eu','gl'],
  SE:['sv'], CH:['de','fr','it','rm'], TR:['tr'], UA:['uk'], GB:['en','cy','gd'], VA:['it','la'],
  AX:['sv'], FO:['fo'], GL:['kl','da'], GI:['en'], GG:['en','fr'], JE:['en','fr'], IM:['en','gv'],
};
const qidPattern = /^Q[1-9]\d*$/;
const entityUri = /^https?:\/\/www\.wikidata\.org\/entity\/(Q[1-9]\d*)$/;

export function partyQuery(country, cursor = '', limit = 100, countryQid = null) {
  if (!languages[country]) throw new Error('Unsupported Wikidata territory: ' + country);
  if (cursor && !entityUri.test(cursor)) throw new Error('Invalid Wikidata page cursor.');
  if (!Number.isInteger(limit) || limit < 1 || limit > 100) throw new Error('Page size must be 1–100.');
  if (countryQid !== null && !qidPattern.test(countryQid)) throw new Error('Invalid territory QID.');
  // XK is an internal code; Kosovo does not have an official ISO alpha-2 code.
  const territory = countryQid ? `VALUES ?country { wd:${countryQid} }`
    : country === 'XK' ? 'VALUES ?country { wd:Q1246 }' : `?country wdt:P297 "${country}" .`;
  return `# PartyMapper Wikidata discovery v2
PREFIX wd: <http://www.wikidata.org/entity/>
PREFIX wdt: <http://www.wikidata.org/prop/direct/>
SELECT DISTINCT ?party WHERE {
  { SELECT DISTINCT ?party WHERE {
  ${territory}
  { ?party wdt:P17 ?country }
  UNION { ?party wdt:P1001 ?country }
  UNION { ?party wdt:P1001/wdt:P17 ?country }
  UNION { ?party wdt:P1001/wdt:P131/wdt:P17 ?country }
  UNION { ?party wdt:P131/wdt:P17 ?country }
  UNION { ?party wdt:P131/wdt:P131/wdt:P17 ?country }
  } }
  ?party wdt:P31/wdt:P279* wd:Q7278 .
  ${cursor ? `FILTER(STR(?party) > ${JSON.stringify(cursor)})` : ''}
}
ORDER BY STR(?party)
LIMIT ${limit}`;
}

function statements(entity, property) {
  const claims = (entity.claims?.[property] ?? []).filter(claim => claim.rank !== 'deprecated'
    && claim.mainsnak?.snaktype === 'value');
  const preferred = claims.filter(claim => claim.rank === 'preferred');
  return (preferred.length ? preferred : claims).map(claim => claim.mainsnak.datavalue?.value).filter(value => value != null);
}
const texts = values => values.map(value => typeof value === 'string' ? value : value.text).filter(value => typeof value === 'string');
const distinct = values => [...new Set(values.filter(Boolean))];

export function normalizeEntity(entity, country, retrievedAt) {
  if (!qidPattern.test(entity?.id) || entity.missing !== undefined || !languages[country]) throw new Error('Invalid or missing Wikidata entity.');
  const preferred = [...languages[country], 'en'];
  const official = statements(entity, 'P1448');
  const labels = Object.values(entity.labels ?? {}).map(item => item.value).filter(Boolean);
  const nativeName = preferred.map(language => official.find(value => value.language === language)?.text
    ?? entity.labels?.[language]?.value).find(Boolean) ?? texts(official)[0] ?? labels[0];
  if (!nativeName) throw new Error('Wikidata entity ' + entity.id + ' has no usable name.');
  const aliases = distinct([...labels, ...texts(official), ...Object.values(entity.aliases ?? {}).flat().map(item => item.value)]).filter(value => value !== nativeName);
  const abbreviation = statements(entity, 'P1813');
  const nativeAbbreviation = preferred.map(language => abbreviation.find(value => value.language === language)?.text).find(Boolean)
    ?? texts(abbreviation)[0] ?? null;
  const date = property => statements(entity, property).map(value => value.time).filter(Boolean);
  return {
    source: 'wikidata', sourceId: `${country}:${entity.id}`, qid: entity.id, country, regions: [],
    nativeName, englishName: entity.labels?.en?.value ?? null, abbreviation: nativeAbbreviation,
    aliases, website: statements(entity, 'P856').find(value => typeof value === 'string' && /^https?:\/\//i.test(value)) ?? null,
    founded: date('P571')[0] ?? null, dissolved: date('P576')[0] ?? null,
    reportedIdeologyQids: statements(entity, 'P1142').map(value => value.id).filter(value => qidPattern.test(value)),
    logoCandidates: texts(statements(entity, 'P154')),
    sourceUrl: `https://www.wikidata.org/wiki/${entity.id}`, sourceLabel: 'Wikidata entity (activity unverified)',
    retrievedAt, revision: entity.lastrevid ?? null, license,
  };
}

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

export function retryDelay(value, attempt, now = Date.now()) {
  if (!value) return 1000 * (2 ** attempt);
  if (/^\d+(?:\.\d+)?$/.test(value)) return Number(value) * 1000;
  const date = Date.parse(value);
  return Number.isNaN(date) ? 1000 * (2 ** attempt) : Math.max(0, date - now);
}

// Persist successful requests individually, so a failed country resumes at the failed page.
export async function createClient(directory, { fetchImpl = fetch, wait = sleep, refresh = false } = {}) {
  await mkdir(directory, { recursive: true });
  let lastRequest = 0;
  const unavailableHosts = new Set();
  const cooldownPath = join(directory, 'cooldowns.json');
  const cooldowns = await load(cooldownPath, {});
  return async function request(url, validate) {
    const key = createHash('sha256').update(url).digest('hex');
    const path = join(directory, key + '.json');
    if (!refresh) {
      const cached = await load(path, null);
      if (cached) {
        if (cached.url !== url || !cached.retrievedAt) throw new Error('Invalid Wikidata cache metadata.');
        validate(cached.payload); return cached;
      }
    }
    const host = new URL(url).hostname;
    if (unavailableHosts.has(host)) throw new Error('Previously unreachable Wikidata host: ' + host);
    if (Number(cooldowns[host]) > Date.now()) {
      throw Object.assign(new Error('Wikidata host is cooling down until ' + new Date(cooldowns[host]).toISOString()),
        { retryAt: new Date(cooldowns[host]).toISOString(), httpStatus: 429 });
    }
    for (let attempt = 0; attempt < 3; attempt++) {
      const pause = Math.max(0, 1000 - (Date.now() - lastRequest));
      if (pause) await wait(pause);
      lastRequest = Date.now();
      try {
        const response = await fetchImpl(url, {
          headers: { Accept: 'application/sparql-results+json, application/json',
            'User-Agent': process.env.PARTYMAPPER_USER_AGENT || 'PartyMapper/1.0 (local personal political map editor)' },
          signal: AbortSignal.timeout(30_000),
        });
        if (!response.ok) {
          await response.body?.cancel();
          const delay = retryDelay(response.headers.get('retry-after'), attempt);
          if ([429, 500, 502, 503, 504].includes(response.status) && attempt < 2 && delay <= 30_000) {
            await wait(delay); continue;
          }
          let retryAt = null;
          if (response.status === 429 || (response.headers.get('retry-after') && delay > 30_000)) {
            cooldowns[host] = Date.now() + Math.max(1000, delay);
            retryAt = new Date(cooldowns[host]).toISOString();
            await json(cooldownPath, cooldowns);
          }
          throw Object.assign(new Error(`Wikidata HTTP ${response.status}; cached snapshot retained.`),
            { permanent: true, httpStatus: response.status, retryAt });
        }
        let size = 0;
        const chunks = [];
        for await (const chunk of response.body) {
          size += chunk.byteLength;
          if (size > 16 * 1024 * 1024) { await response.body.cancel().catch(() => {}); throw new Error('Wikidata response exceeds 16 MB.'); }
          chunks.push(chunk);
        }
        const payload = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        if (payload.error) {
          if (['maxlag', 'ratelimited'].includes(payload.error.code) && attempt < 2) { await wait(5000); continue; }
          throw new Error('Wikidata API error: ' + (payload.error.code ?? 'unknown'));
        }
        validate(payload);
        const cached = { url, retrievedAt: new Date().toISOString(), license, payload };
        await json(path, cached);
        return cached;
      } catch (error) {
        if (attempt === 2 && ['EACCES', 'ENOTFOUND', 'ECONNREFUSED'].includes(error.cause?.code)) unavailableHosts.add(host);
        if (error.permanent || attempt === 2) throw error;
        await wait(retryDelay(null, attempt));
      }
    }
    throw new Error('Wikidata retry limit exceeded.');
  };
}

function queryRows(payload) {
  const rows = payload?.results?.bindings;
  if (!Array.isArray(rows) || rows.some(row => !entityUri.test(row.party?.value))) throw new Error('Invalid SPARQL result.');
  return rows;
}
function entities(payload) {
  if (!payload?.entities || typeof payload.entities !== 'object' || Array.isArray(payload.entities)) throw new Error('Invalid entity API result.');
  return payload.entities;
}

export async function fetchCountry(country, request, pageSize = 100) {
  let countryQid = 'Q1246';
  if (country !== 'XK') {
    if (!languages[country]) throw new Error('Unsupported Wikidata territory: ' + country);
    const lookup = new URL(QUERY);
    lookup.search = new URLSearchParams({ query: `SELECT DISTINCT ?party WHERE { ?party <http://www.wikidata.org/prop/direct/P297> "${country}" } ORDER BY STR(?party)`, format: 'json' });
    const result = await request(lookup.href, queryRows);
    const matches = queryRows(result.payload);
    if (matches.length !== 1) throw new Error('ISO territory lookup was missing or ambiguous: ' + country);
    countryQid = matches[0].party.value.match(entityUri)[1];
  }
  const records = new Map();
  let cursor = '';
  for (let page = 0; page < 1000; page++) {
    const url = new URL(QUERY);
    url.search = new URLSearchParams({ query: partyQuery(country, cursor, pageSize, countryQid), format: 'json' });
    const result = await request(url.href, queryRows);
    const rows = queryRows(result.payload);
    const uris = rows.map(row => row.party.value);
    if (uris.length > pageSize || uris.some((uri, index) => uri <= (index ? uris[index - 1] : cursor))) {
      throw new Error('SPARQL pagination did not advance in order.');
    }
    for (let start = 0; start < uris.length; start += 50) {
      const ids = uris.slice(start, start + 50).map(uri => uri.match(entityUri)[1]);
      const api = new URL(API);
      api.search = new URLSearchParams({ action: 'wbgetentities', ids: ids.join('|'),
        props: 'labels|aliases|claims|info', format: 'json', maxlag: '5' });
      const response = await request(api.href, payload => {
        const items = entities(payload);
        for (const id of ids) {
          if (items[id]?.id !== id) throw new Error('Entity API returned a missing or mismatched ID: ' + id);
          normalizeEntity(items[id], country, 'validation');
        }
      });
      for (const id of ids) records.set(id, normalizeEntity(entities(response.payload)[id], country, response.retrievedAt));
    }
    if (rows.length < pageSize) return [...records.values()];
    cursor = uris.at(-1);
  }
  throw new Error('Wikidata pagination safety limit reached; previous country snapshot retained.');
}

export async function updateWikidata({ directory = root, countries = Object.keys(languages), refresh = false, request } = {}) {
  if (!countries.length || countries.some(country => !languages[country])) throw new Error('Choose supported alpha-2 territory codes.');
  const data = name => join(directory, 'data', name);
  await mkdir(data('wikidata-cache'), { recursive: true });
  const client = request ?? await createClient(data('wikidata-cache'), { refresh });
  let previous;
  try { previous = (await readFile(data('wikidata-snapshot.jsonl'), 'utf8')).split(/\r?\n/).filter(Boolean).map(line => JSON.parse(line)); }
  catch (error) { if (error.code === 'ENOENT') previous = []; else throw error; }
  const report = { runAt: new Date().toISOString(), license, refresh, countries: {}, failures: [], activityVerified: false };
  let snapshot = previous;
  for (const country of distinct(countries)) {
    try {
      const records = await fetchCountry(country, client);
      snapshot = [...snapshot.filter(row => row.country !== country), ...records].sort((a, b) => a.sourceId.localeCompare(b.sourceId, 'en'));
      await atomic(data('wikidata-snapshot.jsonl'), snapshot.map(row => JSON.stringify(row)).join('\n') + (snapshot.length ? '\n' : ''));
      report.countries[country] = { status: 'complete', records: records.length };
    } catch (error) {
      report.countries[country] = { status: 'failed', retained: snapshot.filter(row => row.country === country).length };
      report.failures.push({ country, error: error.message, cause: error.cause?.code ?? null,
        httpStatus: error.httpStatus ?? null, retryAt: error.retryAt ?? null });
    }
    // Checkpoint the report even when a later country fails or the process is interrupted.
    await json(data('wikidata-report.json'), report);
  }
  return report;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const args = process.argv.slice(2);
    if (args.some(arg => arg !== '--refresh' && !/^--countries=[A-Z]{2}(?:,[A-Z]{2})*$/.test(arg))) throw new Error('Usage: npm run fetch:wikidata -- [--countries=SE,DK] [--refresh]');
    const countries = args.find(arg => arg.startsWith('--countries='))?.slice(12).split(',');
    const report = await updateWikidata({ countries, refresh: args.includes('--refresh') });
    console.log(`Wikidata acquisition: ${Object.values(report.countries).filter(row => row.status === 'complete').length} territories complete; ${report.failures.length} failures. Run npm run update:parties to rebuild review records.`);
    if (report.failures.length) process.exitCode = 1;
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
