import assert from 'node:assert/strict';
import test from 'node:test';
import { importJson, partyRecordsCsv } from '../web/export.js';
import { isReusableLicense, selectWikidataLogo, validatedRasterExtension } from '../scripts/logos.mjs';

test('CSV preserves native names, delimiters and quotes', () => {
  const output = partyRecordsCsv([{
    id: 'fr-sample',
    nativeName: 'Écologie, « Vauban »',
    abbreviation: '"É"',
    aliases: ['Écologie verte'],
    website: '=1+2',
  }]);
  assert.ok(output.startsWith('\uFEFFid,qid,country,'));
  assert.match(output, /"Écologie, « Vauban »"/u);
  assert.match(output, /"""É"""/u);
  assert.match(output, /"\[""Écologie verte""\]"/u);
  assert.match(output, /"'=1\+2"/u);
});

test('JSON import accepts a saved map and rejects invalid data', async () => {
  const saved = { version: 1, selections: { ES: 'es-pce', 'ES-CT': 'es-cup' } };
  assert.deepEqual(await importJson(new Blob(['\uFEFF', JSON.stringify(saved)])), saved);
  await assert.rejects(importJson(new Blob(['null'])), /valid PartyMapper JSON/);
  await assert.rejects(importJson(new Blob(['{broken'])), /valid PartyMapper JSON/);
  await assert.rejects(importJson({ size: 65 * 1024 * 1024, text: () => {} }), /64 MiB/);
});

test('Wikidata candidate selection requires a non-ambiguous preferred or normal image', () => {
  const claim = (rank, value) => ({ rank, mainsnak: { snaktype: 'value', datavalue: { value } } });
  assert.equal(selectWikidataLogo([
    claim('normal', 'Previous.svg'), claim('preferred', 'Contemporary.svg'),
  ]), 'Contemporary.svg');
  assert.equal(selectWikidataLogo([
    claim('normal', 'First.svg'), claim('normal', 'Second.svg'),
  ]), null);
  assert.equal(selectWikidataLogo([claim('deprecated', 'Unrelated.svg')]), null);
});

test('logo importer accepts licensed raster assets and rejects mismatched content', () => {
  const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jR1cAAAAASUVORK5CYII=', 'base64');
  assert.equal(validatedRasterExtension(png, 'image/png'), 'png');
  assert.throws(() => validatedRasterExtension(png, 'image/jpeg'), /supported raster image/);
  assert.throws(() => validatedRasterExtension(Buffer.from('<svg></svg>'), 'image/svg+xml'), /supported raster image/);
  assert.ok(isReusableLicense('CC BY-SA 4.0'));
  assert.ok(isReusableLicense('Public domain'));
  assert.equal(isReusableLicense('CC BY-NC 4.0'), false);
  assert.equal(isReusableLicense(null), false);
});
