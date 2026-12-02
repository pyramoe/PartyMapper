import assert from 'node:assert/strict';
import test from 'node:test';
import { createHash } from 'node:crypto';
import { mkdtemp, mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { acquireReference, createReferenceClient, updateReferences } from '../scripts/fetch-references.mjs';
import { parseEuropeVote, parsePpdbWorkbook } from '../scripts/import-parse.mjs';

const script = "globalThis.referenceExecuted = true;\nconst PARTY_DB = {\n Sweden: [\n {id:'a', name:'Workers\\' Party', color:'#112233'},\n ],\n NIreland: [\n {id:'b', name:'Native \\u00c5', color:'#223344'},\n ],\n};";
const hash = bytes => createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex');
const revision = 'a'.repeat(40);
const metadata = { retrievedAt: '2026-12-02T10:00:00Z' };
function repositoryRequest({ bytes = Buffer.from(script), blob = hash(bytes) } = {}) {
  return async url => ({ meta: metadata, bytes: Buffer.from(url.includes('/commits/') ? JSON.stringify({ sha: revision })
    : url.includes('/contents?') ? '[]' : url.includes('/contents/') ? JSON.stringify({ path: 'script.js', sha: blob }) : bytes) });
}

// Small, uncompressed XLSX ZIP fixture. No spreadsheet runtime or downloaded code executes.
function workbook(sheet) {
  const name = Buffer.from('xl/worksheets/sheet1.xml'), xml = Buffer.from(sheet);
  const local = Buffer.alloc(30), central = Buffer.alloc(46), end = Buffer.alloc(22);
  local.writeUInt32LE(0x04034b50); local.writeUInt16LE(20,4);
  local.writeUInt32LE(xml.length,18); local.writeUInt32LE(xml.length,22); local.writeUInt16LE(name.length,26);
  central.writeUInt32LE(0x02014b50); central.writeUInt16LE(20,6);
  central.writeUInt32LE(xml.length,20); central.writeUInt32LE(xml.length,24); central.writeUInt16LE(name.length,28);
  end.writeUInt32LE(0x06054b50); end.writeUInt16LE(1,8); end.writeUInt16LE(1,10);
  end.writeUInt32LE(central.length + name.length,12); end.writeUInt32LE(local.length + name.length + xml.length,16);
  return Buffer.concat([local,name,xml,central,name,end]);
}

test('reference JavaScript is parsed without execution and escaped names retain their text', () => {
  const rows = parseEuropeVote(script);
  assert.equal(globalThis.referenceExecuted, undefined);
  assert.equal(rows[0].nativeName, "Workers' Party");
  assert.equal(rows[0].country, 'SE');
  assert.equal(rows[1].nativeName, 'Native Å');
  assert.deepEqual(rows[1].regions, ['GB-NIR']);
  assert.throws(() => parseEuropeVote('globalThis.referenceExecuted = true'), /missing/);
});

test('PPDB workbook extraction preserves original country labels and unverified status claims', () => {
  const cell = (col,row,text) => `<c r="${col}${row}" t="inlineStr"><is><t>${text}</t></is></c>`;
  const sheet = '<worksheet><sheetData><row r="1">' + ['ID','NAME','COUNTRY','NATIVE_NAME','STATUS'].map((value,index)=>cell(String.fromCharCode(65+index),1,value)).join('')
    + '</row><row r="2">' + ['test','English name','Sweden','Native &amp; Name','Active'].map((value,index)=>cell(String.fromCharCode(65+index),2,value)).join('') + '</row></sheetData></worksheet>';
  const [row] = parsePpdbWorkbook(workbook(sheet));
  assert.equal(row.nativeName, 'Native & Name');
  assert.equal(row.countryLabel, 'Sweden');
  assert.equal(row.country, 'SE');
  assert.equal(row.sourceStatus, 'Active');
  assert.equal(row.status, undefined);
  assert.throws(() => parsePpdbWorkbook(Buffer.from('not a workbook')), /ZIP directory/);
});

test('source acquisition pins revisions and rejects content whose Git hash does not match', async () => {
  const result = await acquireReference('europe-vote', repositoryRequest());
  assert.equal(result.records.length, 2);
  assert.equal(result.records[0].sourceRevision, revision);
  assert.ok(result.records[0].sourceUrl.includes('/blob/' + revision));
  assert.equal(result.evidence.license.status, 'no-root-license-found');
  await assert.rejects(acquireReference('europe-vote', repositoryRequest({ blob: 'b'.repeat(40) })), /Git blob hash/);
});

test('reference caches validate hashes, resume offline and persist rate-limit cooldowns', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'partymapper-reference-cache-'));
  try {
    let attempts = 0;
    const request = await createReferenceClient(directory, { wait: async () => {}, fetchImpl: async () => {
      attempts++;
      return attempts === 1 ? new Response('cached') : new Response('', { status: 429, headers: { 'Retry-After': '120' } });
    } });
    const first = await request('https://api.github.com/repos/example/project/contents');
    await assert.rejects(request('https://api.github.com/repos/example/project/commits/main'), error => error.httpStatus === 429 && Boolean(error.retryAt));
    const resumed = await createReferenceClient(directory, { fetchImpl: () => { throw new Error('Network should not be used.'); } });
    assert.equal((await resumed(first.meta.url)).bytes.toString(), 'cached');
    await assert.rejects(resumed('https://api.github.com/repos/example/project/other'), /cooling down/);
    await writeFile(join(directory, first.meta.cacheKey + '.bin'), 'tampered');
    await assert.rejects(resumed(first.meta.url), /Invalid reference cache/);
    await assert.rejects(resumed('http://127.0.0.1/private'), /Unsupported/);
    assert.equal(attempts, 2);
  } finally { await rm(directory, { recursive: true, force: true }); }
});

test('failed reference refresh preserves the snapshot and archives the preceding report', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'partymapper-reference-update-'));
  try {
    await mkdir(join(directory, 'data'));
    const options = { directory, selected: ['europe-vote'], request: repositoryRequest() };
    const first = await updateReferences(options);
    const path = join(directory, 'data/europe-vote-snapshot.jsonl');
    const snapshot = await readFile(path, 'utf8');
    const failed = await updateReferences({ ...options, request: async () => { throw new Error('Offline'); } });
    assert.equal(failed.failures.length, 1);
    assert.equal(await readFile(path, 'utf8'), snapshot);
    const history = JSON.parse(await readFile(join(directory, 'data', failed.previousReport), 'utf8'));
    assert.deepEqual(history, first);
  } finally { await rm(directory, { recursive: true, force: true }); }
});
