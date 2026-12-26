// Browser checks for search, highlight, paint, comparison and backup.
import assert from 'node:assert/strict';
import { eventually, withPage } from './browser-harness.mjs';

await withPage(async ({ call, run, query, text, click, change, errors }) => {
  const key = (key, modifiers = {}) => run((key, modifiers) =>
    (document.activeElement ?? document.body).dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...modifiers })), key, modifiers);
  const type = value => run(value => {
    const input = document.querySelector('#command-search');
    input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }, value);
  const current = () => run(async () => {
    const { openWorkspace } = await import('/web/state.js');
    const { state } = await openWorkspace();
    return { ...state, map: state.maps.find(item => item.id === state.activeId) };
  });
  const saved = (check, description) => eventually(async () => {
    const state = await current();
    return check(state.map, state) && state;
  }, description);

  // Party families fold by button, for the whole list and by keyboard.
  const choice = id => query('[data-party-choice="' + id + '"]');
  const find = value => run(value => {
    const input = document.querySelector('.pm-party-panel input[type=search]');
    input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }, value);
  // In Sudan the RSF follows the government and says that it holds territory.
  await click('#territory-list [data-territory="SD"]');
  await eventually(() => choice('sd-rsf'), 'the Sudanese party list');
  const listed = () => run(() => [...document.querySelectorAll('.pm-party-choice')].map(item => item.dataset.partyChoice));
  assert.deepEqual((await listed()).slice(0, 2), ['sd-saf', 'sd-rsf']);
  assert.match(await text('[data-party-choice="sd-rsf"]'), /Holds territory/);
  // A sparse profile still belongs below its host in the actual rendered list.
  const sudanPath = await run(() => {
    window.drawWholeList();
    const path = [];
    for (const choice of document.querySelectorAll('[data-party-choice]')) {
      path.length = Number(choice.closest('li').dataset.depth ?? 0);
      path.push(choice.dataset.partyChoice);
      if (choice.dataset.partyChoice === 'sd-gslf') return path;
    }
  });
  assert.deepEqual(sudanPath, ['sd-tasis', 'sd-srf', 'sd-gslf']);
  await click('#territory-list [data-territory="US"]');
  await eventually(() => choice('us-gop'), 'the US party list');
  // Every party is listed at once, parts included, and rows are drawn when they come near.
  assert.ok(await query('.pm-party-results > .is-waiting'));
  await run(() => {
    document.querySelector('.pm-party-choice').focus();
    document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true, cancelable: true }));
  });
  assert.ok(await run(() => document.activeElement === [...document.querySelectorAll('.pm-party-choice')].at(-1) && !document.querySelector('.pm-party-results').lastElementChild.matches('.is-waiting')), 'End goes to the last party');
  await run(() => window.drawWholeList());
  assert.equal(Number((await text('.pm-party-count')).match(/[\d,]+/)[0].replace(',', '')), (await listed()).length);
  await click('[data-party-detail="us-gop"]');
  await click('.pm-us-results:has([aria-label="Party election history"]) summary');
  await change('[aria-label="Party election history"]', 'U.S. Senate');
  assert.match(await text('.pm-us-results .pm-result-list'), /2024 United States Senate elections/);
  await click('.pm-us-results:not(:has([aria-label="Party election history"])) summary');
  await eventually(() => query('.pm-us-results tbody tr'), 'offline US statewide returns');
  await change('select[aria-label="United States election"]', 'U.S. Senate 2024');
  await change('select[aria-label="State and round"]', 'Texas');
  await change('.pm-us-results input', 'ted brown', 'input');
  assert.deepEqual(await run(() => [...document.querySelector('.pm-us-results tbody tr').cells]
    .map(cell => cell.textContent)), ['Ted Brown · LIB', '267,039', '2.36%']);
  await click('[data-party-detail="us-gop"]');
  await run(() => window.drawWholeList());
  assert.match(await text('[data-party-choice="us-dsa"]'), /Movement allied with DEM/);
  assert.ok(await choice('us-dsa-bread-and-roses') && await choice('us-dsa-springs'), 'a long family is shown in full');
  assert.ok(!await run(() => [...document.querySelectorAll('.pm-party-panel button')].some(item => /^Show .*more/.test(item.textContent))));
  // Opening details far down the list does not move it.
  const moved = await run(() => {
    const list = document.querySelector('.pm-party-list'), row = document.querySelectorAll('.pm-party-row')[200];
    row.scrollIntoView({ block: 'center' });
    const id = row.querySelector('[data-party-detail]').dataset.partyDetail, before = row.getBoundingClientRect().top;
    const button = () => document.querySelector(`[data-party-detail="${id}"]`);
    button().click();
    const after = button().closest('.pm-party-row').getBoundingClientRect().top;
    button().click();
    list.scrollTop = 0;
    document.dispatchEvent(new Event('scroll'));
    return after - before;
  });
  assert.ok(Math.abs(moved) < 2, 'the list moved by ' + moved);
  await run(() => window.drawWholeList());
  await click('[data-family="us-dsa"]');
  assert.ok(!await choice('us-dsa-bread-and-roses'));
  assert.equal(await run(() => document.activeElement.dataset.family), 'us-dsa');
  await run(() => document.querySelector('[data-party-choice="us-dsa"]').focus());
  await key('ArrowRight');
  await run(() => window.drawWholeList());
  await run(() => document.querySelector('[data-party-choice="us-dsa-springs"]').focus());
  await key('ArrowLeft');
  assert.equal(await run(() => document.activeElement.dataset.partyChoice), 'us-dsa');
  const hierarchy = '.pm-party-panel [name=showHierarchy]';
  await run(() => window.drawWholeList());
  const grouped = await listed();
  await click('.pm-fold-all');
  assert.ok(!await query('.pm-party-results .is-part'), 'every family is closed');
  // Flat mode restores even collapsed members, each at its own election rank.
  await click('.pm-filter-toggle');
  assert.ok(await run(selector => document.querySelector(selector).checkVisibility() && document.querySelector(selector).checked, hierarchy));
  await click(hierarchy);
  await run(() => window.drawWholeList());
  const flat = await listed();
  assert.deepEqual(flat.toSorted(), grouped.toSorted());
  assert.notDeepEqual(flat, grouped);
  assert.ok(!await query('.pm-party-results [data-depth], [data-family], .pm-fold-all:not([hidden])'));
  await find('Democratic Socialists of America');
  assert.ok(await choice('us-dsa') && !await choice('us-dsa-springs'), 'flat search returns only matches');
  await click('.pm-clear-filters');
  assert.ok(await query(hierarchy + ':not(:checked)'));
  await click(hierarchy);
  await click('.pm-filter-toggle');
  assert.ok(await query('.pm-fold-all[data-fold=open]:not([hidden])'), 'restored the collapsed tree');
  await click('.pm-fold-all');
  await run(() => window.drawWholeList());
  assert.ok(await choice('us-dsa-springs') && await choice('us-nd-demnpl'), 'every family is open');
  // A search for a party also shows its parts, and a search for a part shows just that part.
  await find('Democratic Socialists of America');
  assert.ok(await choice('us-dsa') && await choice('us-dsa-springs'));
  // An exact name comes before larger parties that only match by their description.
  await find('United Utah Party');
  assert.equal((await listed())[0], 'us-ut-uup');
  assert.ok((await listed()).includes('us-dem'));
  await find('Bread & Roses');
  assert.ok(await choice('us-dsa-bread-and-roses') && !await choice('us-dsa-springs'));
  await find('');
  // With the DSA filtered out, its caucus keeps the DSA's place instead of its own low rank.
  const ideology = value => run(value => {
    const select = document.querySelector('.pm-party-panel [name=ideology]');
    select.value = value;
    select.dispatchEvent(new Event('change', { bubbles: true }));
    return [...document.querySelectorAll('[data-party-choice]')].map(row => row.dataset.partyChoice);
  }, value);
  const leninists = await ideology('Marxism–Leninism');
  assert.equal(leninists[0], 'us-dsa-red-star');
  assert.ok(leninists.includes('us-cpusa') && !leninists.includes('us-dsa'));
  await ideology('');

  // Search opens a party in its own country, and Ctrl+Enter picks it.
  await key('k', { ctrlKey: true });
  assert.ok(await query('#search-dialog[open]'));
  await type('uruguay');
  assert.equal(await text('.command-option[aria-selected=true] strong'), 'Uruguay');
  await type('Scottish National Party');
  assert.equal(await text('.command-option[aria-selected=true] strong'), 'Scottish National Party');
  await key('Enter');
  assert.ok(!await query('#search-dialog[open]'));
  assert.ok(await query('.pm-party-row-details .pm-party-details'));
  assert.equal(await run(() => document.activeElement.dataset.partyChoice?.startsWith('gb-')), true);
  await key('k', { ctrlKey: true });
  await type('Socialdemokraterna');
  await key('Enter', { ctrlKey: true });
  await saved(map => map.selections.SE === 'se-s', 'party picked from search');
  // A record that cannot be picked opens in the database instead.
  await key('k', { ctrlKey: true });
  await type('no such thing xyz');
  assert.ok(!await query('.command-option'));
  await type('compare');
  await key('Enter');
  assert.ok(!await query('#compare-dialog[open]'), 'One map has nothing to compare with.');
  assert.match(await text('#toast'), /second map/);

  // Ready-made maps fill only empty territories.
  await click('[data-region-choice="europe"]');
  await click('[data-starter="opposition"]');
  const opposition = await saved(map => map.selections.GB === 'gb-con' || map.selections.GB, 'ready-made map');
  assert.equal(opposition.map.selections.SE, 'se-s');

  // The color key highlights on screen and leaves exports untouched.
  assert.ok(await query('#colour-key[hidden]'));
  await click('[data-colour-choice="role"]');
  await click('#colour-key [data-key="role:main-opposition"]');
  const highlight = await run(async () => {
    const { buildMapExport } = await import('/web/export.js');
    const svg = document.querySelector('#map-canvas svg');
    const opacity = id => getComputedStyle(svg.querySelector(`[data-geometry-id="${id}"] .territory-shape`)).opacity;
    const dimmed = [...svg.querySelectorAll('[data-geometry-id][data-dimmed]')].map(node => node.dataset.geometryId);
    const file = await (await buildMapExport(svg, { format: 'svg', width: 800, height: 600 })).text();
    return { dimmed, opacity: opacity(dimmed.find(id => svg.querySelector(`[data-geometry-id="${id}"] .territory-shape`))),
      lit: opacity('GB'), styled: /opacity:\s*\.13/.test(file), status: document.querySelector('#map-status').innerText };
  });
  assert.ok(highlight.dimmed.length && !highlight.dimmed.includes('GB'));
  assert.equal(highlight.opacity, '0.13');
  assert.equal(highlight.lit, '1');
  assert.equal(highlight.styled, false);
  assert.match(highlight.status, /Main opposition · \d+ territories/);
  await run(() => document.activeElement.blur());
  await key('Escape');
  assert.ok(await query('#map-status[hidden]'));
  assert.ok(!await query('[data-dimmed]'));

  // Stats entries highlight too, and describe the map without assuming Europe.
  await click('#open-stats');
  assert.doesNotMatch(await text('.tilt-meter'), /Europe|Continent/);
  await click('#stats-body .stats-chip');
  assert.ok(!await query('#stats-dialog[open]'));
  assert.ok(await query('#map-status:not([hidden])'));
  await click('#map-status-close');

  // Painting applies the chosen rule to one clicked territory at a time.
  const before = (await current()).map.selections;
  await click('#open-autofill');
  await click('#autofill-paint');
  await click('#autofill-main-gov');
  assert.ok(!await query('#autofill-dialog[open]'));
  assert.deepEqual((await current()).map.selections, before);
  await click('#map-canvas [data-territory="GB"]');
  const painted = await saved(map => map.selections.GB === 'gb-lab', 'painted territory');
  assert.deepEqual({ ...painted.map.selections, GB: before.GB }, before);
  await run(() => document.activeElement.blur());
  await key('Escape');
  await click('#map-canvas [data-territory="GB"]');
  assert.equal(await text('#territory-name'), 'United Kingdom');

  // Comparing a duplicate shows only what changed, and picks can be copied back.
  await click('#duplicate-map');
  await click('#confirm-text');
  await saved((map, state) => state.maps.length === 2, 'duplicate');
  await click('#open-compare');
  assert.match(await text('#compare-summary'), /No differences/);
  await click('#compare-dialog [data-close]');
  await click('#undo');
  await click('#territory-list [data-territory="GB"]');
  await click('[data-party-choice="gb-con"]');
  await click('#open-compare');
  assert.deepEqual(await run(() => [...document.querySelectorAll('[data-compare]')].map(row => row.dataset.compare)), ['GB']);
  await click('#compare-show');
  assert.match(await text('#map-status'), /Differs from “Untitled map” · 1 territory/);
  await click('#open-compare');
  await click('[data-compare="GB"] .button');
  await saved(map => map.selections.GB === 'gb-lab', 'copied pick');
  assert.match(await text('#compare-summary'), /No differences/);
  await click('#compare-dialog [data-close]');

  // A dropped backup adds what is missing and skips what is already here.
  await run(async () => {
    const { openWorkspace } = await import('/web/state.js');
    const { createBackup } = await import('/web/backup.js');
    const backup = createBackup((await openWorkspace()).state);
    backup.maps.push({ name: 'From backup', selections: { FR: 'fr-ps' } });
    const transfer = new DataTransfer();
    transfer.items.add(new File([JSON.stringify(backup)], 'backup.json', { type: 'application/json' }));
    window.dispatchEvent(new DragEvent('drop', { dataTransfer: transfer, bubbles: true, cancelable: true }));
  });
  const restored = await saved(map => map.name === 'From backup', 'restored backup');
  assert.equal(restored.maps.length, 3);
  assert.match(await text('#toast'), /Added 1 map.*2 already here/);

  // The new controls fit a phone.
  await call('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await click('[data-colour-choice="era"]');
  assert.ok(await run(() => document.documentElement.scrollWidth <= innerWidth &&
    ['#colour-segmented', '#colour-key', '#open-search'].every(id => {
      const box = document.querySelector(id).getBoundingClientRect();
      return box.width > 0 && box.left >= 0 && box.right <= innerWidth;
    }) && document.querySelector('.zoom').getBoundingClientRect().bottom <= document.querySelector('#colour-key').getBoundingClientRect().top));
  assert.deepEqual(errors, []);
  console.log('Search, highlight, paint, comparison and backup passed.');
});
