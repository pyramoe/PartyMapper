import assert from 'node:assert/strict';
import test from 'node:test';
import { importJson, partyRecordsCsv, territoriesCsv, territoryRecords, territoryTable } from '../web/export.js';

test('filtered territory data keeps unresolved IDs and escapes Markdown cells', () => {
  const country = { id: 'ES' };
  const units = [
    { country, id: 'ES-GA', name: 'Galicia', partyId: 'old', customLabel: 'A|B\n<tag>' },
    { country, id: 'ES-CT', name: 'Catalonia', partyId: 'missing' },
    { country, id: 'ES-MD', name: 'Madrid' },
    { country, partyId: 'old', hideMarker: true },
  ];
  const lookup = id => id === 'old' ? { id: 'new', nativeName: 'É' } : undefined;
  const rows = territoryRecords(units, lookup, true);
  assert.deepEqual(rows.map(row => row.partyId), ['new', 'missing']);
  assert.doesNotMatch(territoriesCsv(units, lookup, true), /Madrid/);
  assert.deepEqual(territoryTable(rows).trim().split('\n').slice(2), [
    '| ES-GA | Galicia | É | picked | A&#124;B &#60;tag&#62; |',
    '| ES-CT | Catalonia | missing | unresolved |  |',
  ]);
});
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

test('territory CSV keeps regional geography, picks and unresolved IDs separate and skips insets', () => {
  const country = { id: 'ES' };
  const csv = territoriesCsv([
    { country, id: 'ES-GA', name: 'Galicia', selectionId: 'ES', partyId: 'old-id', customLabel: '=1+2' },
    { country, id: 'ES-CT', name: 'Catalonia', selectionId: 'ES-CT', partyId: 'missing' },
    { country, id: 'ES-MD', name: 'Madrid', selectionId: 'ES' },
    { country, hideMarker: true },
  ], id => id === 'old-id' ? { id: 'sample', nativeName: 'É, "test"' } : undefined);
  const lines = csv.trim().split('\r\n');
  assert.equal(lines.length, 4);
  assert.equal(lines[1], `"ES-GA","Galicia","ES","ES","sample","picked",,"É, ""test""",,"'=1+2"`);
  assert.match(lines[2], /"ES-CT","missing","unresolved"/);
  assert.match(lines[3], /"Madrid","ES","ES",,"unpicked"/);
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
