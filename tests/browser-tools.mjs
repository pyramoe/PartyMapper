// Browser checks for search, highlight, paint, comparison and backup.
import assert from 'node:assert/strict';
import { eventually, withPage } from './browser-harness.mjs';

await withPage(async ({ call, run, query, errors }) => {
  const text = selector => run(selector => document.querySelector(selector)?.textContent, selector);
  const click = selector => run(selector => {
    const target = document.querySelector(selector);
    if (!target) throw new Error('Missing ' + selector);
    target.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  }, selector);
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
