import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { applyIdeologies, canonicalIdeologies, completeIdeologies, ideologiesOf, ideologyOrigin, ideologyParents, IDEOLOGY_PARENTS, namedIdeology, positionFromLabels, splitIdeologies } from '../web/ideologies.js';
import { partyFiles } from '../scripts/normalize-catalog.mjs';
import { appCatalog } from './app-catalog.mjs';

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

test('tendencies on the left sit under their own tradition', () => {
  for (const [tag, ...above] of [
    ['Grantism', 'Trotskyism', 'Revolutionary Marxism', 'Communism'], ['Cannonism', 'Orthodox Trotskyism', 'Trotskyism'], ['Third camp Trotskyism', 'Trotskyism', 'Third camp socialism'],
    ['Hoxhaism', 'Anti-revisionism', 'Marxism–Leninism'], ['Bordigism', 'Italian Communist Left', 'Left communism'], ['Platformism', 'Anarchist communism', 'Social anarchism', 'Anarchism'],
    ['Nkrumahism–Toureism', 'Nkrumaism', 'Pan-Africanism', 'Scientific socialism'],
  ]) for (const parent of above) assert.ok(completeIdeologies([tag]).includes(parent), `${tag} → ${parent}`);
  // Where a current came from is history, not a broader ideology it still belongs to.
  assert.equal(ideologyOrigin('Post-Morenism'), 'Morenism');
  assert.ok(!completeIdeologies(['Post-Morenism']).includes('Morenism'));
  // A profile shows the most specific labels first and counts each party once per broader label.
  const { specific, broader } = splitIdeologies(['Marxism', 'Grantism', 'Trotskyism', 'Republicanism', 'Socialism', 'Communism']);
  assert.deepEqual(specific, ['Grantism', 'Republicanism']);
  assert.ok(broader.includes('Trotskyism') && !broader.includes('Grantism'));
});

test('names of adherents and translations lead to one tag', () => {
  for (const [variant, name] of [
    ['Grantite', 'Grantism'], ['Cliffite Trotskyism', 'Cliffism'], ['Morenist', 'Morenism'], ['Morenite', 'Morenism'], ['Taaffeism', 'Militant tradition'],
    ['Labor Zionism', 'Labour Zionism'], ['Mariáteguism', 'Mariateguism'],
  ]) {
    assert.deepEqual(canonicalIdeologies([variant]), [name]);
    assert.equal(namedIdeology(variant), name);
  }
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

test('one ideology has one name', () => {
  for (const [variant, name] of [
    ['anti‑capitalism', 'Anti-capitalism'], ['Marxism-Leninism', 'Marxism–Leninism'], ['Ba’athism', "Ba'athism"], ['Liberalism (Polish)', 'Liberalism'],
    ['Kurdish minority politics', 'Kurdish minority interests'], ['Kurdish minority rights', 'Kurdish minority interests'], ['National minority interests', 'Minority interests'],
    ['Unionism in the United Kingdom', 'British unionism'], ['Centre', 'Centrism'], ['Agrarianism (Nordic)', 'Nordic agrarianism'],
  ]) assert.deepEqual(canonicalIdeologies([variant]), [name], variant);
  assert.ok(completeIdeologies(['Kurdish minority interests']).includes('Minority interests'));
});

test('positions, list roles and disputed labels are not ideologies', () => {
  assert.deepEqual(canonicalIdeologies(['Centre-left', 'Far-right', 'Opposition', 'Electoral alliance', 'Neo-Nazism (alleged)', 'Socialism (until 2004)', 'Fascism (factions)']), []);
  assert.equal(positionFromLabels(['Centre-left', 'Social democracy']), 'centre-left');
  assert.equal(positionFromLabels(['Left-wing']), 'left');
  assert.equal(positionFromLabels(['Far-left', 'Left-wing']), 'far-left to left-wing');
  assert.equal(positionFromLabels(['Social democracy']), undefined);
  assert.equal(positionFromLabels(undefined), undefined);
});

test('the whole catalog uses one spelling and one name per ideology', () => {
  const names = new Map();
  for (const row of appCatalog().parties.values()) {
    if (!row.ideologies) continue;
    assert.deepEqual(row.ideologies, completeIdeologies(row.ideologies), row.id);
    for (const tag of row.ideologies) {
      const key = tag.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
      assert.equal(names.get(key) ?? tag, tag, row.id);
      names.set(key, tag);
    }
  }
});

test('matching uses the shared names even for ideologies the user typed', () => {
  assert.deepEqual(ideologiesOf({ ideologies: ['trotskyism'] }), ['Trotskyism', 'Revolutionary Marxism', 'Communism', 'Marxism', 'Socialism']);
  assert.deepEqual(ideologiesOf({ ideologies: ['Left-wing'] }), ['Left-wing']);
  assert.deepEqual(ideologiesOf({}), []);
  assert.ok(!ideologiesOf({ ideologies: ['Anti-independence'] }).includes('Separatism'));
});
