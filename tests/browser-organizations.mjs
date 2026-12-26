// Every caucus, faction, wing and parliamentary group is listed, picked and
// sorted like any other party of its country.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { directory } from '../scripts/catalog-coverage.mjs';
import { partyCanBeSelected } from '../web/parties.js';
import { withPage } from './browser-harness.mjs';

// Their place in a hierarchy is known, but nothing dated shows they are active, so
// the picker leaves them out. Rows marked uncertain say so themselves. Add another
// party here only for that reason.
const linked = JSON.parse(readFileSync('data/affiliates.json', 'utf8'));
const unproven = new Set(['au-pirate', 'ph-suara', ...linked.filter(row => row.status === 'uncertain').map(row => row.id)]);
for (const id of unproven) assert.ok(!partyCanBeSelected(directory.lookup(id)), id + ' can be picked again');

const byCountry = Map.groupBy(linked, row => row.country);
const cases = [...byCountry].map(([country, rows]) => ({ country, parties: rows.filter(row => row.status !== 'inactive' && !unproven.has(row.id)).map(row => {
  const party = directory.lookup(row.id);
  // An independent ally and a member of an alliance have their own strength; the
  // alliance may hold no seats of its own.
  const free = host => row.relation === 'alongside' || directory.lookup(host)?.coalition && !directory.lookup(host).coalition.jointList;
  return { id: party.id, name: party.nativeName, // A joint group of several parties can hold more seats than each of them.
    hosts: (row.kind === 'group' && row.within.length > 1 ? [] : row.within).filter(host => !free(host)).map(id => directory.lookup(id)?.id ?? id) };
}) }));

// Retain the three fresh workspaces. Only one browser runs at a time in this
// worker, and each country gets its own CDP request and failure context.
const shards = [0, 1, 2].map(at => cases.filter((_, index) => index % 3 === at));
const report = { times: {}, missing: [], unpicked: [], orders: {}, depths: {} };
for (const shard of shards) {
  await withPage(async ({ run, errors }) => {
    for (const { country, parties } of shard) {
      const result = await run(checkCountry, country, parties).catch(cause => {
        throw new Error('Failed to check organizations in ' + country, { cause });
      });
      report.times[country] = result.elapsed;
      report.orders[country] = result.order;
      report.depths[country] = result.depths;
      report.missing.push(...result.missing);
      report.unpicked.push(...result.unpicked);
    }
    assert.deepEqual(errors, []);
  });
}
assert.equal(Object.keys(report.orders).length, cases.length);

async function checkCountry(country, parties) {
  const wait = () => new Promise(resolve => setTimeout(resolve, 0));
  const rows = () => [...document.querySelectorAll('[data-party-choice]')];
  const search = async value => {
    const input = document.querySelector('.pm-party-panel input[type="search"]');
    input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    await wait();
  };
  const start = performance.now(), missing = [], unpicked = [];
  document.querySelector(`#territory-list [data-territory="${country}"]`).click();
  await wait();
  const all = [...document.querySelectorAll('.pm-party-panel input[type="checkbox"], #party-panel input[type="checkbox"]')].find(box => /Show all regions/.test(box.closest('label')?.textContent ?? ''));
  if (all && !all.checked) { all.click(); await wait(); }
  window.drawWholeList();
  const order = rows().map(row => row.dataset.partyChoice);
  const depths = rows().map(row => Number(row.closest('li').dataset.depth ?? 0));
  for (const { id, name } of parties) {
    await search(name);
    const row = rows().find(item => item.dataset.partyChoice === id);
    if (!row) { missing.push(`${id} (${name})`); await search(''); continue; }
    row.click();
    await wait();
    // A regional organization colours only its own regions, listed as overrides.
    const picked = document.querySelector('.pm-party-selection strong')?.textContent;
    const overrides = [...document.querySelectorAll('[data-open-region-pick]')].map(item => item.textContent);
    if (picked !== name && !overrides.some(text => text.endsWith(': ' + name))) unpicked.push(`${id}: ${picked}`);
  }
  await search('');
  return { elapsed: performance.now() - start, missing, unpicked, order, depths };
}

if (process.env.TIMES) console.log(report.times);
// A part is listed under the closest row above it that is one level less inset.
const listedUnder = (country, id) => {
  const order = report.orders[country], depths = report.depths[country], at = order.indexOf(id);
  return order.slice(0, at).findLast((_, index) => depths[index] < depths[at]);
};
const misplaced = cases.flatMap(({ country, parties }) => parties.filter(({ id }) => report.orders[country].includes(id)).flatMap(({ id, hosts }) => {
  const listed = hosts.filter(host => report.orders[country].includes(host));
  return listed.length && !listed.includes(listedUnder(country, id)) ? [`${id} under ${listedUnder(country, id)}, not ${listed}`] : [];
}));
assert.deepEqual(report.missing, []);
assert.deepEqual(report.unpicked, []);
assert.deepEqual(misplaced, []);
// Canadian parties with 2025 results precede Senate-only groups even with zero seats.
// The RCP still exercises the no-result case after the two Senate groups.
for (const [country, ids] of Object.entries({
  US: ['us-gop', 'us-rsc', 'us-main-street-partnership', 'us-dsa', 'us-dsa-mug'],
  CA: ['ca-ppc', 'ca-mlpc', 'ca-communist', 'ca-senate-centrist-coalition', 'ca-senators-group', 'ca-rcp'],
  PT: ['pt-cdu', 'pt-pcp', 'pt-be'],
})) {
  const order = report.orders[country];
  for (const id of ids) assert.ok(order.includes(id), country + ' missing ' + id);
  assert.deepEqual([...ids].sort((a, b) => order.indexOf(a) - order.indexOf(b)), ids);
}
console.log('Every linked organization is listed, picked and sorted.');
