// Auto-fill rules by size, position, role and founding period, and the parliament filter.
import assert from 'node:assert/strict';
import { partySeats } from '../web/autofill.js';
import { appCatalog } from './app-catalog.mjs';
import { withPage } from './browser-harness.mjs';

await withPage(async ({ click, change, persisted, current }) => {
  // Each newer rule fills a blank map, and the parliament filter reaches every one of them.
  const { lookup: find } = appCatalog();
  const tryRule = async id => {
    await click('#open-autofill');
    await click('#' + id);
    const { selections } = current(await persisted(saved => Object.keys(current(saved).selections).length));
    await click('#undo');
    await persisted(saved => !Object.keys(current(saved).selections).length);
    return selections;
  };
  const picks = {};
  for (const rule of ['third', 'smallest', 'coalition', 'most-left', 'most-right', 'members']) {
    picks[rule] = await tryRule('autofill-' + rule);
    assert.ok(Object.keys(picks[rule]).length > 50, rule);
  }
  assert.equal(picks['most-right'].US, 'us-gop');
  assert.equal(picks.coalition.TR, 'tr-mhp');
  await click('#open-autofill');
  await change('#autofill-founded', '1917');
  await change('#autofill-position', 'left-side');
  await change('#autofill-role', 'extra');
  await click('#autofill-dialog [data-close]');
  assert.equal((await tryRule('autofill-founded-apply')).ES, 'es-psoe');
  assert.equal((await tryRule('autofill-position-apply')).GB, 'gb-lab');
  assert.ok(Object.values(await tryRule('autofill-role-apply')).every(id => /^extra/.test(find(id).governmentRole)));
  await click('#open-autofill');
  await change('#autofill-role', 'government');
  await change('#autofill-affiliation', "EPP / European People's Party");
  await click('#autofill-parliament-only');
  await click('#autofill-dialog [data-close]');
  for (const rule of ['role-apply', 'random', 'affiliation-apply']) {
    const chosen = Object.values(await tryRule('autofill-' + rule));
    assert.ok(chosen.length && chosen.every(id => partySeats(find(id)) > 0), rule);
  }
  // Paint keeps the filter: Saudi Arabia has no party with seats.
  await click('#open-autofill');
  await click('#autofill-paint');
  await click('#autofill-largest');
  await click('#map-canvas [data-territory="SA"]');
  await click('#map-canvas [data-territory="US"]');
  const painted = current(await persisted(saved => current(saved).selections.US));
  assert.equal(painted.selections.SA, undefined);
  console.log('Auto-fill rules passed.');
});
