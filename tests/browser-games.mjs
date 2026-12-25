// Browser checks for the games and the founding-year timeline.
import assert from 'node:assert/strict';
import { eventually, withPage } from './browser-harness.mjs';

await withPage(async ({ call, run, query, text, click, change, errors }) => {
  const current = () => run(async () => {
    const { openWorkspace } = await import('/web/state.js');
    const { state } = await openWorkspace();
    return state.maps.find(item => item.id === state.activeId);
  });
  const escape = () => run(() => document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })));
  const guess = async name => {
    await change('#mystery-guess', name, 'input');
    await click('.mystery-option');
  };

  // Mystery party: guesses give clues, survive a reload, and end with the answer.
  await click('#open-quiz');
  await click('[data-game="mystery"]');
  await guess('Fidesz');
  assert.equal(await run(() => document.querySelectorAll('.mystery-clue').length), 5);
  await call('Page.reload');
  await eventually(() => run(() => document.querySelector('.workspace')?.getAttribute('aria-busy') === 'false'), 'the reloaded app', 60000);
  await click('#open-quiz');
  assert.match(await text('.mystery-guesses'), /Fidesz/);
  const answer = await run(() => JSON.parse(localStorage.getItem('partymapper-mystery')).answer);
  const name = await run(async id => {
    for (const file of ['parties', 'territory-parties', 'north-america-parties', 'world-parties', 'curated-left', 'listed-parties']) {
      const data = await (await fetch(`/data/${file}.json`)).json();
      const found = (Array.isArray(data) ? data : data.parties).find(party => party.id === id);
      if (found) return found.nativeName;
    }
  }, answer);
  await change('#mystery-guess', name, 'input');
  await click(`[data-guess="${answer}"]`);
  assert.match(await text('.game-result'), /Solved in 2 guesses/);
  assert.equal(await run(() => JSON.parse(localStorage.getItem('partymapper-mystery')).streak), 1);
  assert.ok(!await query('#mystery-guess'));

  // The other games answer once and move on.
  await click('[data-game="dated"]');
  await click('.quiz-footer .button');
  assert.match(await text('.dated-cards'), /\d{4}[^]*\d{4}/);
  await click('.quiz-footer .primary');
  await click('[data-game="logo"]');
  await click('.quiz-option');
  assert.ok(await query('.quiz-option.correct'));
  await run(() => document.querySelector('#quiz-dialog').close());

  // Find the country plays on a blank map and leaves the picks alone.
  await click('[data-starter="governing"]');
  await click('#zoom-in');
  await click('#zoom-in');
  const before = await eventually(async () => {
    const map = await current();
    return Object.keys(map.selections).length > 100 && map.view?.zoom > 1.5 && map;
  }, 'the governing parties');
  assert.ok(await query('#map-canvas [data-party]'));
  await click('#open-quiz');
  await click('[data-game="map"]');
  assert.ok(!await query('#map-canvas [data-party]:not([data-party=""])'), 'no pick is shown during the game');
  assert.match(await text('#map-bar'), /Where is .* from\?.*1 of 10/);
  for (let round = 0; round < 10; round++) {
    await click('#map-canvas [data-territory="BR"]');
    assert.match(await text('#map-bar strong'), /Correct, Brazil|That is Brazil/);
    await click('#map-bar .primary');
  }
  assert.match(await text('#map-bar'), /of 1000 points/);
  await escape();
  assert.ok(await run(() => document.querySelector('#map-bar').hidden && !document.querySelector('.playing')));
  // A later save shows whether the game touched the map or its view.
  await click('#theme');
  await eventually(async () => await text('#save-status') === 'Saved locally', 'the save');
  assert.deepEqual(await current(), before);
  assert.ok(await query('#map-canvas [data-party]:not([data-party=""])'));
  // Editing during a game leaves the game first.
  await click('#open-quiz');
  await click('[data-game="map"]');
  await click('[data-region-choice="europe"]');
  assert.ok(!await query('.playing'));

  // The timeline dims parties that did not exist yet.
  await click('[data-colour-choice="era"]');
  await click('.colour-key .timeline-start');
  await click('.timeline-play');
  const dimmed = () => run(() => document.querySelectorAll('#map-canvas [data-geometry-id][data-dimmed]').length);
  await change('#timeline-year', '1900', 'input');
  const early = await dimmed();
  assert.match(await text('#map-bar strong'), /^1900 · \d+ of \d+$/);
  await change('#timeline-year', '2020', 'input');
  assert.ok(early > await dimmed() && early > 0);
  await escape();
  assert.equal(await dimmed(), 0);
  assert.ok(await run(() => document.querySelector('#map-bar').hidden));
  await click('#open-stats');
  await click('#stats-dialog .timeline-start');
  assert.ok(await query('#timeline-year') && !await query('#stats-dialog[open]'));
  await click('[data-colour-choice="party"]');
  assert.ok(!await query('#timeline-year'));
  assert.deepEqual(errors, []);
});
