import assert from 'node:assert/strict';
import test from 'node:test';
import { mkdtemp, mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { createClient, fetchCountry, normalizeEntity, partyQuery, retryDelay, updateWikidata } from '../scripts/wikidata.mjs';
import { buildImport } from '../scripts/import.mjs';

const claim = (value, rank = 'normal') => ({ rank, mainsnak: { snaktype: 'value', datavalue: { value } } });
const entity = (id = 'Q10') => ({ id,
  labels: { sv: { value: 'Svenskt namn' }, en: { value: 'English name' } },
  aliases: { sv: [{ value: 'Alternativt namn' }] },
  claims: {
    P1448: [claim({ language: 'sv', text: 'Officiellt namn' })],
    P1813: [claim({ language: 'sv', text: 'OP' })],
    P856: [claim('https://old.example/', 'deprecated'), claim('https://party.example/', 'preferred')],
    P576: [claim({ time: '+2020-01-01T00:00:00Z' })], P1142: [claim({ id: 'Q123' })],
  },
});
const bindings = ids => ({ results: { bindings: ids.map(id => ({ party: { type: 'uri', value: 'http://www.wikidata.org/entity/' + id } })) } });

test('discovery includes subclasses and regional jurisdiction paths without requiring English sitelinks', () => {
  const query = partyQuery('SE', 'http://www.wikidata.org/entity/Q10', 2);
  assert.match(query, /P31\/wdt:P279\*/);
  assert.match(query, /P1001/);
  assert.match(query, /P131/);
  assert.match(query, /ORDER BY STR\(\?party\)/);
  assert.doesNotMatch(query, /sitelink|P576|LANG/);
  assert.match(partyQuery('XK'), /wd:Q1246/);
  assert.throws(() => partyQuery('SE" }'), /Unsupported/);
  assert.throws(() => partyQuery('SE', 'injected'), /cursor/);
});

test('normalization retains native names, aliases, QIDs and dissolution evidence without verifying activity', () => {
  const row = normalizeEntity(entity(), 'SE', '2026-12-02T00:00:00Z');
  assert.equal(row.nativeName, 'Officiellt namn');
  assert.ok(row.aliases.includes('Alternativt namn'));
  assert.equal(row.website, 'https://party.example/');
  assert.equal(row.dissolved, '+2020-01-01T00:00:00Z');
  assert.equal(row.qid, 'Q10');
  assert.equal(row.verifiedAt, undefined);
  const built = buildImport({ seed: [], snapshots: [row] });
  assert.equal(built.parties.length, 0);
  assert.equal(built.review[0].qid, 'Q10');
  assert.equal(built.review[0].reportedDissolution, row.dissolved);
  const renamed = buildImport({ seed: [], review: built.review, snapshots: [{ ...row, nativeName: 'Renamed Organization' }] });
  assert.equal(renamed.review.length, 1);
  assert.equal(renamed.review[0].id, built.review[0].id);
});

test('country acquisition pages deterministically and rejects a repeated cursor', async () => {
  let queries = 0;
  const request = async (value, validate) => {
    const url = new URL(value);
    const payload = url.hostname === 'query.wikidata.org'
      ? bindings(url.searchParams.get('query').startsWith('SELECT DISTINCT') ? ['Q34'] : ++queries === 1 ? ['Q10', 'Q11'] : ['Q12'])
      : { entities: Object.fromEntries(url.searchParams.get('ids').split('|').map(id => [id, entity(id)])) };
    validate(payload);
    return { payload, retrievedAt: '2026-12-02T00:00:00Z' };
  };
  const rows = await fetchCountry('SE', request, 2);
  assert.equal(queries, 2);
  assert.deepEqual(rows.map(row => row.qid), ['Q10', 'Q11', 'Q12']);
  await assert.rejects(fetchCountry('SE', async (value, validate) => {
    const url = new URL(value);
    const payload = url.hostname === 'query.wikidata.org' ? bindings(url.searchParams.get('query').startsWith('SELECT DISTINCT') ? ['Q34'] : ['Q10']) : { entities: { Q10: entity() } };
    validate(payload); return { payload };
  }, 1), /did not advance/);
});

test('successful requests resume from disk, honor rate limits and do not cache API errors', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'partymapper-wikidata-cache-'));
  try {
    let attempts = 0;
    const pauses = [];
    const request = await createClient(directory, { wait: async delay => pauses.push(delay), fetchImpl: async () => {
      attempts++;
      return attempts === 1 ? new Response('', { status: 429, headers: { 'Retry-After': '2' } }) : Response.json({ ok: true });
    } });
    const validate = payload => assert.equal(payload.ok, true);
    await request('https://www.wikidata.org/w/api.php?test=1', validate);
    assert.equal(attempts, 2);
    assert.ok(pauses.includes(2000));
    const resumed = await createClient(directory, { fetchImpl: () => { throw new Error('Network should not be used.'); } });
    await resumed('https://www.wikidata.org/w/api.php?test=1', validate);
    let errors = 0;
    const failed = await createClient(directory, { wait: async () => {}, fetchImpl: async () => { errors++; return Response.json({ error: { code: 'maxlag' } }); } });
    await assert.rejects(failed('https://www.wikidata.org/w/api.php?test=2', validate), /maxlag/);
    assert.equal(errors, 3);
    await request('https://www.wikidata.org/w/api.php?test=2', validate);
    assert.equal(attempts, 3);
    assert.equal(retryDelay('Wed, 02 Dec 2026 10:00:05 GMT', 0, Date.parse('2026-12-02T10:00:00Z')), 5000);
  } finally { await rm(directory, { recursive: true, force: true }); }
});

test('failed country acquisition preserves snapshot bytes and records the failure', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'partymapper-wikidata-failure-'));
  try {
    await mkdir(join(directory, 'data'));
    const snapshot = JSON.stringify({ sourceId: 'SE:Q10', country: 'SE', nativeName: 'Preserved' }) + '\n';
    await writeFile(join(directory, 'data/wikidata-snapshot.jsonl'), snapshot);
    const report = await updateWikidata({ directory, countries: ['SE'], request: async () => { throw new Error('Offline'); } });
    assert.equal(report.failures.length, 1);
    assert.equal(report.countries.SE.retained, 1);
    assert.equal(await readFile(join(directory, 'data/wikidata-snapshot.jsonl'), 'utf8'), snapshot);
    assert.equal(JSON.parse(await readFile(join(directory, 'data/wikidata-report.json'), 'utf8')).activityVerified, false);
  } finally { await rm(directory, { recursive: true, force: true }); }
});

test('long Retry-After blocks later requests across runs while cached evidence stays usable', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'partymapper-wikidata-cooldown-'));
  try {
    let attempts = 0;
    const request = await createClient(directory, { wait: async () => {}, fetchImpl: async () => {
      attempts++;
      return attempts === 1 ? Response.json({ ok: true }) : new Response('', { status: 429, headers: { 'Retry-After': '120' } });
    } });
    const validate = payload => assert.equal(payload.ok, true);
    const origin = 'https://query.wikidata.org/sparql?query=';
    await request(origin + 'cached', validate);
    await assert.rejects(request(origin + 'limited', validate), error => error.httpStatus === 429 && Date.parse(error.retryAt) > Date.now());
    await assert.rejects(request(origin + 'later-country', validate), /cooling down/);
    const resumed = await createClient(directory, { fetchImpl: () => { throw new Error('No network during cooldown.'); } });
    await assert.rejects(resumed(origin + 'new-run', validate), /cooling down/);
    await resumed(origin + 'cached', validate);
    assert.equal(attempts, 2);
  } finally { await rm(directory, { recursive: true, force: true }); }
});
