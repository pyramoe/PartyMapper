// Browser checks for parliaments drawn as a layer over ordinary territory.
import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { eventually, withPage } from './browser-harness.mjs';

await withPage(async ({ call, run, query, click, change, errors }) => {
  const choose = id => change('#region-picker', id);
  const saved = (check, description) => eventually(async () => check(await run(async () => {
    const { openWorkspace } = await import('/web/state.js');
    const { state } = await openWorkspace();
    return state.maps.find(item => item.id === state.activeId);
  })), description);
  // SHOTS=<prefix> keeps screenshots for a visual check.
  const shot = async name => {
    if (!process.env.SHOTS) return;
    await new Promise(resolve => setTimeout(resolve, 900));
    const { data } = await call('Page.captureScreenshot', { format: 'png' });
    await writeFile(process.env.SHOTS + name + '.png', Buffer.from(data, 'base64'));
  };
  const layer = '#map-canvas [data-geometry-id="SE-SAMI"]';

  await click('[data-region-choice="europe"]');
  await click('[data-territory="GB"]');
  await click('[data-party-detail="gb-lab"]');
  await click('.pm-uk-register summary');
  await eventually(() => query('.pm-uk-register tbody tr'), 'offline UK register');
  const registrationRows = () => run(() => document.querySelectorAll('.pm-uk-register tbody tr').length);
  assert.equal(await registrationRows(), 388);
  await change('.pm-uk-register select[aria-label="Registration status"]', 'Deregistered');
  assert.equal(await registrationRows(), 1375);
  await run(() => {
    const search = document.querySelector('.pm-uk-register input');
    search.value = 'PP14009';
    search.dispatchEvent(new Event('input'));
  });
  assert.equal(await registrationRows(), 1);
  assert.match(await run(() => document.querySelector('.pm-uk-register tbody').textContent), /Resume Party.*2026-11-04/);
  await click('[data-party-detail="gb-lab"]');
  await click('[data-territory="IT"]');
  await click('[data-party-detail="it-pd"]');
  await click('.pm-italy-history summary');
  await change('.pm-italy-history select', 'European Parliament');
  await eventually(() => run(() => document.querySelector('.pm-italy-history').textContent.includes('2009-06-07')),
    'earlier European Parliament results in Italian party history');
  await click('[data-party-detail="it-pd"]');
  await click('[data-party-detail="it-fdi"]');
  await click('.pm-italy-results summary');
  await eventually(() => query('.pm-italy-results tbody tr'), 'offline Italian regional election results');
  await change('.pm-italy-results select', 'Veneto');
  await change('.pm-italy-results select[aria-label="Election year"]', '1970');
  await change('.pm-italy-results input', 'democrazia cristiana', 'input');
  assert.deepEqual(await run(() => [...document.querySelector('.pm-italy-results tbody tr').cells]
    .map(cell => cell.textContent).filter((_, i) => i !== 2)), ['Democrazia Cristiana (DC)', '1,287,167', '28']);
  await click('[data-party-detail="it-fdi"]');
  await click('[data-territory="FI"]');
  await click('[data-party-detail="fi-kok"]');
  await click('.pm-nordic-results summary');
  await eventually(() => query('.pm-nordic-results tbody tr'), 'offline Finnish election results');
  await change('.pm-nordic-results select[aria-label="Council"]', 'Helsinki');
  assert.deepEqual(await run(() => [...document.querySelector('.pm-nordic-results tbody tr').cells]
    .map(cell => cell.textContent).filter((_, i) => i !== 2)), ['KOK', '81,879', '21']);
  await click('[data-party-detail="fi-kok"]');
  await click('[data-territory="SE"]');
  assert.ok(await query('[data-party-choice="se-s"]'));
  assert.ok(!await query('[data-party-choice="se-samelandspartiet"]'), 'Sámi parties are not national Swedish parties.');
  await click('[data-party-detail="se-s"]');
  await click('.pm-sweden-results summary');
  await eventually(() => query('.pm-sweden-results tbody tr'), 'offline Swedish election results');
  await change('.pm-sweden-results select', 'Municipal councils 2026');
  await change('.pm-sweden-results select[aria-label="Council"]', 'Malmö');
  await change('.pm-sweden-results input', 'malmolistan', 'input');
  assert.deepEqual(await run(() => [...document.querySelectorAll('.pm-sweden-results tbody tr')]
    .map(row => [row.cells[0].textContent, row.cells[1].textContent, row.cells[3].textContent])),
    [['Malmölistan', '8,617', '2']]);
  await click('[data-party-detail="se-s"]');
  await click('[data-party-choice="se-s"]');
  await saved(map => map.selections.SE === 'se-s', 'national pick');
  assert.ok(!await query(layer), 'The layer is off by default.');

  // The layer is reached from its country, previewed, and shown by the first pick.
  await choose('SE-SAMI');
  assert.equal(await run(() => document.querySelector('#territory-kind').textContent), 'Overlapping parliament');
  assert.ok(await query('[data-preview="SE-SAMI"]'));
  assert.ok(!await query('[data-party-choice="se-s"]'));
  await click('[data-party-choice="se-jakt-och-fiskesamerna"]');
  await saved(map => map.selections.SE === 'se-s' && map.selections['SE-SAMI'] === 'se-jakt-och-fiskesamerna' && map.settings.assemblies, 'layer pick');
  assert.ok(await query(layer + '[data-party="se-jakt-och-fiskesamerna"]'));
  assert.ok(await query('#map-canvas [data-geometry-id="SE"][data-party="se-s"]'));
  assert.ok(await query('[data-map-label="SE"]') && await query('[data-map-label="SE-SAMI"]'), 'Both logos stay visible.');

  // Norway: a nationwide party can hold the layer, and Finnmark keeps its own ballot.
  await click('[data-territory="NO"]');
  await choose('NO-SAMI');
  assert.ok(await query('[data-party-choice="no-ap"]') && await query('[data-party-choice="no-nkf"]'));
  await click('[data-party-choice="no-nsr"]');
  await saved(map => map.selections['NO-SAMI'] === 'no-nsr' && !map.selections.NO, 'Norwegian layer pick');
  await choose('NO-56');
  assert.ok(!await query('[data-party-choice="no-nsr"]'));
  await click('[data-territory="NO"]');
  await click('[data-party-choice="no-ap"]');
  await shot('europe');
  await click('[data-mode-choice="regional"]');
  await shot('regional');
  await click('[data-mode-choice="national"]');

  // Exports carry the layer; hiding it keeps the picks.
  const exported = () => run(async () => {
    const { buildMapExport } = await import('/web/export.js');
    return (await (await buildMapExport(document.querySelector('#map-canvas svg'), { format: 'svg', width: 800, height: 600 })).text()).includes('SE-SAMI');
  });
  assert.ok(await exported());
  await click('#assemblies');
  await saved(map => !map.settings.assemblies && map.selections['SE-SAMI'] && map.selections['NO-SAMI'], 'hidden layer');
  assert.ok(!await query(layer));
  assert.ok(!await exported());
  await click('#assemblies');
  await run(() => { for (const id of ['SE-SAMI', 'NO-SAMI']) document.querySelector(`#map-canvas [data-geometry-id="${id}"]`).dispatchEvent(new MouseEvent('click', { bubbles: true })); });
  assert.match(await run(() => document.querySelector('#territory-name').textContent), /Norway/);

  // Councils that share land: each appears once picked, with its own logo.
  await click('[data-territory="RS"]');
  assert.ok(!await query('#map-canvas [data-geometry-id="RS-HUN"]'), 'Unpicked councils draw no outline.');
  for (const [id, party] of [['RS-HUN', 'rs-magyar-osszefogas'], ['RS-CRO', 'rs-hrvatska-nacionalna-vizija'], ['RS-BOS', 'rs-sda-sandzaka'], ['RS-SVK', 'rs-matica-slovacka']]) {
    await choose(id);
    await click(`[data-party-choice="${party}"]`);
    await saved(map => map.selections[id] === party && !map.selections.RS, id);
    assert.ok(await query(`#map-canvas [data-geometry-id="${id}"][data-party="${party}"]`), id);
  }
  for (const [id, party, country] of [['HU-GER', 'hu-emnosz', 'HU'], ['BE-FWB', 'be-mr', 'BE'], ['BE-COCOF', 'be-ps', 'BE'], ['ES-ARAN', 'es-unitat-d-aran', 'ES'], ['FI-SWE', 'fi-sfp', 'FI']]) {
    await click(`[data-territory="${country}"]`);
    await choose(id);
    await click(`[data-party-choice="${party}"]`);
    await saved(map => map.selections[id] === party && !map.selections[country], id);
  }
  await shot('shared');
  await click('[data-region-choice="world"]');
  await click('[data-territory="UA"]');
  const ukraine = await run(() => {
    window.drawWholeList();
    return [...document.querySelectorAll('[data-party-choice]')].map(row =>
      [row.dataset.partyChoice, row.querySelector('.is-result')?.textContent ?? null]);
  });
  const kmksz = ukraine.findIndex(([id]) => id === 'ua-party-of-hungarians-of-ukraine-kmksz');
  assert.ok(kmksz >= 0);
  assert.equal(ukraine[kmksz][1], null, 'Zakarpattia votes and seats are local.');
  for (const id of ['ua-sn', 'ua-batkivshchyna', 'ua-yes', 'ua-holos']) {
    assert.ok(ukraine.slice(0, kmksz).some(([party]) => party === id), id);
  }
  await click('[data-territory="IN"]');
  const badge = () => run(() => document.querySelector('[data-party-choice="in-bjp"] .is-result').textContent);
  assert.equal(await badge(), '36.56%', 'A council result never replaces the national one.');
  await choose('IN-TTADC');
  assert.equal(await badge(), '27.44%');
  await choose('IN-BTC');
  await click('[data-party-choice="in-bpf"]');
  await saved(map => map.selections['IN-BTC'] === 'in-bpf' && !map.selections.IN, 'IN-BTC');
  await shot('world');
  assert.deepEqual(errors, []);
  console.log('Overlapping parliament layers passed.');
});
