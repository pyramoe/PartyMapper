// Browser checks for the Parliament window: seats, members and organizations.
import assert from 'node:assert/strict';
import { eventually, withPage } from './browser-harness.mjs';

await withPage(async ({ call, run, query, text, click, change, reload, errors }) => {
  const count = selector => run(selector => document.querySelectorAll(selector).length, selector);
  const clickText = (selector, words) => run((selector, words) => [...document.querySelectorAll(selector)].find(item => item.textContent.includes(words)).click(), selector, words);

  // The selected territory offers its own legislature.
  await click('#territory-list [data-territory="US"]');
  await eventually(() => query('.parliament-card'), 'parliament card');
  assert.match(await text('.parliament-card'), /House of Representatives.*435 seats/);
  await click('.parliament-card');
  assert.ok(await query('#parliament-dialog[open]'));
  assert.equal(await count('.seat-figure circle'), 435);
  assert.match(await text('.majority'), /218 seats make a majority/);

  // The European Parliament is listed next to the countries.
  const country = await run(() => [...document.querySelectorAll('.parliament-body select, #parliament-dialog select')].find(item => [...item.options].some(option => option.value === 'EU'))?.id);
  assert.ok(country, 'European Union in the country list');
  await change('#' + country, 'EU');
  assert.equal(await count('.seat-figure circle'), 720);
  await change('#' + country, 'US');
  assert.equal(await count('.seat-figure circle'), 435);

  // Coalition arithmetic, then an organization highlighted inside its party.
  // The newly elected House opens first; the sitting one stays available.
  await click('[data-seat-group="Democratic"] input');
  assert.match(await text('.majority'), /260 of 435 seats.*Majority of 218 reached/);
  assert.match(await text('.parliament-foot'), /Newly elected/);
  await click('#parliament-tab-members');
  assert.match(await text('.parliament-body'), /This is the outgoing chamber/);
  assert.ok(await count('.person-row') > 5);
  await click('#parliament-tab-seats');
  await change('#parliament-chamber', 'us:house-of-representatives');
  await click('[data-seat-group="Democratic"] input');
  assert.match(await text('.majority'), /213 of 435 seats.*5 short of a majority/);
  await clickText('.majority button', 'Clear');
  await clickText('.majority button', 'Add up the government');
  assert.match(await text('.majority'), /Majority of 218 reached/);
  await change('#parliament-highlight-members-of', 'us-dsa');
  assert.match(await text('.majority'), /Democratic Socialists of America: 2 members of 435/);
  assert.equal(await count('.seat-figure circle:not([opacity])'), 2);
  await change('#parliament-arrange-seats-by', 'side');
  assert.ok(await count('.side-row') >= 2);

  // Members show each affiliation, and each one leads to its organization.
  await click('#parliament-tab-members');
  await run(() => { const input = document.querySelector('.parliament-body input[type=search]'); input.value = 'ocasio'; input.dispatchEvent(new Event('input', { bubbles: true })); });
  assert.equal(await count('.person-row'), 1);
  for (const label of ['DEM', 'CPC', 'DSA']) assert.ok((await text('.person-row')).includes(label), label);
  await clickText('.person-row .affiliation-chip', 'DSA');
  assert.equal(await text('.organization-head h3'), 'Democratic Socialists of America');
  assert.match(await text('.organization-facts'), /Works alongside.*Includes.*In parliament/s);
  assert.match(await text('.parliament-body'), /takes office 2027-01-03/);
  await click('.organization-back');
  assert.ok(await count('.organization-tree ul ul .organization-card') > 5);
  const hierarchy = '#parliament-view [name=showHierarchy]';
  assert.ok(await query(hierarchy + ':checked'));
  const organizations = () => run(() => [...document.querySelectorAll('.organization-card strong')].map(node => node.textContent).sort());
  const names = await organizations();
  await click(hierarchy);
  assert.equal(await count('.organization-tree ul'), 0);
  assert.deepEqual(await organizations(), [...new Set(names)]);
  assert.ok(await query('.pm-party-panel [name=showHierarchy]:not(:checked)'));
  assert.ok(!await query('.pm-party-results [data-family]'));
  await clickText('.organization-card', 'Democratic Socialists of America');
  assert.match(await text('.organization-facts'), /Works alongside.*Includes/);
  await click('.organization-back');
  await click(hierarchy);
  assert.ok(await query('.pm-party-panel [name=showHierarchy]:checked'));

  // A tree starts at the topmost alliance, and a profile names every level above.
  await change('#parliament-country', 'IL');
  const nested = await run(() => [...document.querySelectorAll('.organization-tree > li')].map(function read(item) {
    return [item.querySelector(':scope > .organization-card strong').textContent, ...[...item.querySelectorAll(':scope > ul > li')].map(read)];
  }).find(([, ...parts]) => parts.some(part => part.length > 1)));
  assert.equal(nested.length, 4, JSON.stringify(nested));
  assert.ok(nested.slice(1).some(part => part.length === 2), JSON.stringify(nested));
  await run(() => document.querySelector('.organization-tree ul ul .organization-card').click());
  assert.equal(await run(() => document.querySelectorAll('.organization-facts .host-path .affiliation-chip').length), 2);
  await click('.organization-back');

  // Another country, a chamber without member lists, and the party profile.
  await change('#parliament-country', 'PT');
  await click('#parliament-tab-members');
  assert.match(await text('.empty-note'), /no member list/);
  await change('#parliament-country', 'FR');
  await change('#parliament-show', 'several');
  assert.ok(await count('.person-row') > 5);
  await click('#parliament-dialog [data-close]');
  await run(() => document.activeElement?.blur());
  await click('#open-search');
  await run(() => { const input = document.querySelector('#command-search'); input.value = 'Republican Study Committee'; input.dispatchEvent(new Event('input', { bubbles: true })); });
  await run(() => document.querySelector('#command-search').dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })));
  await eventually(() => query('.pm-party-row-details'), 'caucus profile opened from search');
  assert.match(await text('.pm-party-row-details'), /Conservatism/);
  // A caucus sorts by its seats, below its party, and is picked like any party.
  await run(() => [...document.querySelectorAll('.pm-party-panel button')].find(item => item.textContent === 'Clear filters' && !item.hidden)?.click());
  const order = await run(() => [...document.querySelectorAll('[data-party-choice]')].map(row => row.dataset.partyChoice));
  const inOrder = ['us-dem', 'us-gop', 'us-rsc', 'us-freedom-caucus'].map(id => order.indexOf(id));
  assert.ok(inOrder.every((at, i) => at >= 0 && (!i || at > inOrder[i - 1])), 'order ' + inOrder + ' ' + order.slice(0, 12));
  assert.match(await text('[data-party-choice="us-rsc"]'), /Caucus in GOP/);
  await click('[data-party-choice="us-rsc"]');
  await eventually(async () => (await text('.pm-party-selection strong')) === 'Republican Study Committee', 'caucus picked');
  await click('#open-parliament');
  await click('#parliament-tab-organizations');
  await clickText('.organization-card button, .organization-card', 'Republican Study Committee');
  assert.equal(await text('.organization-head h3'), 'Republican Study Committee');
  await clickText('.organization-facts .affiliation-chip', 'GOP');
  await clickText('.organization-head button', 'Party profile');
  await eventually(() => query('.pm-party-row-details .party-affiliations'), 'linked organizations in the party profile');
  assert.match(await text('.party-affiliations'), /Includes.*legislators with several affiliations/);

  // Everything fits a phone.
  await call('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  for (const tab of ['seats', 'members', 'organizations']) {
    if (!await query('#parliament-dialog[open]')) await click('#open-parliament');
    await click('#parliament-tab-' + tab);
    assert.ok(await run(() => { const body = document.querySelector('.parliament-body'); return body.scrollWidth <= body.clientWidth && body.getBoundingClientRect().right <= innerWidth; }), tab + ' fits');
  }
  await click(hierarchy);
  await reload('flat organization preference after reload');
  await click('#open-parliament');
  await click('#parliament-tab-organizations');
  assert.ok(await query(hierarchy + ':not(:checked)'));
  assert.equal(await count('.organization-tree ul'), 0);
  assert.deepEqual(errors, []);
  console.log('Parliament seats, members and organizations passed.');
});
