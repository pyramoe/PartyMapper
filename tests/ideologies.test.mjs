import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { applyIdeologies, canonicalIdeologies, completeIdeologies, ideologyParents, IDEOLOGY_PARENTS } from '../web/ideologies.js';
import { partyFiles } from '../scripts/normalize-catalog.mjs';

const rows = [...partyFiles, 'transnational-parties'].flatMap(name => JSON.parse(readFileSync(`data/${name}.json`, 'utf8')));
const party = id => rows.find(row => row.id === id);

test('specific ideologies imply every broader one', () => {
  assert.deepEqual(completeIdeologies(['Marxism–Leninism']), ['Marxism–Leninism', 'Communism', 'Marxism', 'Socialism']);
  assert.deepEqual(completeIdeologies(['Marxism']), ['Marxism', 'Socialism']);
  assert.ok(completeIdeologies(['Marxism–Leninism–Maoism']).includes('Maoism'));
  assert.ok(completeIdeologies(['Neo-Nazism']).includes('Nationalism'));
  assert.ok(completeIdeologies(['Catalan independence']).includes('Separatism'));
});

test('related but separate ideologies stay independent', () => {
  for (const [tag, wrong] of [
    ['Economic liberalism', 'Liberalism'], ['Neoliberalism', 'Liberalism'], ['Civil libertarianism', 'Libertarianism'], ['Anti-communism', 'Socialism'],
    ['Nazism', 'Socialism'], ['National Socialism', 'Socialism'], ['Nominal social democracy', 'Socialism'], ['Left conservatism', 'Conservatism'],
    ['Popular sovereignty', 'Separatism'], ['Internationalism', 'Nationalism'], ['Post-Islamism', 'Islamism'], ['Trotskyism', 'Marxism–Leninism'],
    ['Left communism', 'Marxism–Leninism'], ['Anarchist communism', 'Marxism'], ['Anti-Zionism', 'Zionism'],
  ]) assert.ok(!completeIdeologies([tag]).includes(wrong), `${tag} → ${wrong}`);
});

test('the hierarchy has no cycles and uses canonical names', () => {
  for (const tag of IDEOLOGY_PARENTS.keys()) {
    assert.deepEqual(canonicalIdeologies([tag]), [tag]);
    const above = new Set(), queue = [...ideologyParents(tag)];
    while (queue.length) {
      const parent = queue.pop();
      assert.notEqual(parent, tag, 'cycle through ' + tag);
      assert.deepEqual(canonicalIdeologies([parent]), [parent]);
      if (!above.has(parent)) { above.add(parent); queue.push(...ideologyParents(parent)); }
    }
  }
});

test('every stored profile includes the broader ideologies', () => {
  for (const row of rows) if (row.ideologies) assert.deepEqual(row.ideologies, completeIdeologies(row.ideologies), row.id);
  for (const tag of ['Marxism–Leninism', 'Communism', 'Marxism', 'Socialism']) assert.ok(party('us-dsa-red-star').ideologies.includes(tag), tag);
  assert.ok(!party('us-gop').ideologies.includes('Liberalism'));
  assert.ok(!party('pt-ppd-psd').ideologies.includes('Socialism'));
});

test('runtime completion leaves edited ideologies as entered', () => {
  const parties = new Map([['a', { id: 'a', ideologies: ['Trotskyism'] }], ['b', { id: 'b', ideologies: ['Trotskyism'] }]]);
  applyIdeologies(parties, { b: { ideologies: ['Trotskyism'] } });
  assert.ok(parties.get('a').ideologies.includes('Socialism'));
  assert.deepEqual(parties.get('b').ideologies, ['Trotskyism']);
});
