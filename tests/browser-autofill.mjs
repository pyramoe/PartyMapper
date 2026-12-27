// Auto-fill rules, affiliations and review, starting from a blank map.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { visibleTerritories } from '../web/map.js';
import { profileRank } from '../web/parties.js';
import { appCatalog } from './app-catalog.mjs';
import { eventually, withPage } from './browser-harness.mjs';

await withPage(async ({ run, query, click, button, change, persisted, current, reload }) => {
  // Exercise an empty active profile without shipping a directory stub in Denmark.
  const emptyParty = { id: 'dk-test-empty', country: 'DK', nativeName: 'Testliste', regions: [], status: 'active' };
  await run(async party => {
    const { openWorkspace } = await import('/web/state.js');
    const workspace = await openWorkspace();
    workspace.state.custom[party.id] = party;
    await workspace.save(workspace.state);
  }, emptyParty);
  await reload('temporary Danish profile');

  await click('#map-canvas [data-territory="ES"]');
  await change('input[aria-label="Search parties"]', 'Partido Comunista de España', 'input');
  await click('[data-party-choice="es-pce"]');
  await click('#open-autofill');
  assert.ok(!await query('#autofill-affiliation optgroup'));
  const voltOptions = await run(() => [...document.querySelectorAll('#autofill-affiliation option')]
    .filter(option => /Volt Europa/i.test(option.textContent)).map(option => option.value));
  assert.deepEqual(voltOptions, ['Volt / Volt Europa']);
  const ictOptions = await run(() => [...document.querySelectorAll('#autofill-affiliation option')]
    .filter(option => /Internationalist Communist Tendency/i.test(option.textContent)).map(option => option.value));
  assert.deepEqual(ictOptions, ['ICT / Internationalist Communist Tendency']);
  for (const id of ['sinn-fein', 'aontu', 'ie-sp', 'fr-ps', 'fr-rn', 'uk-labour', 'pnv', 'fpo', 'adalat', 'prtc']) {
    assert.ok(!await query(`#autofill-affiliation option[value="organization:transnational:${id}"]`), id);
  }
  assert.ok(await query('#autofill-affiliation option[value="DiEM25 / Democracy in Europe Movement 2025"]'));
  assert.ok(await query('#autofill-affiliation option[value="PLP / Progressive Labor Party"]'));
  const affiliationCounts = await run(() => [...document.querySelectorAll('#autofill-affiliation option')]
    .map(option => Number(option.textContent.match(/ \((\d+)\)$/)?.[1])));
  assert.ok(affiliationCounts.every((count, index) => count > 0 && (!index || affiliationCounts[index - 1] >= count)));
  await change('#autofill-affiliation', 'Volt / Volt Europa');
  await click('#autofill-affiliation-apply');
  const emptyOnly = current(await persisted(saved => current(saved).selections.DE === 'de-volt'));
  assert.equal(emptyOnly.selections.ES, 'es-pce');
  assert.equal(emptyOnly.selections.NL, 'nl-volt');
  await click('#undo');

  await click('#open-autofill');
  await click('#autofill-empty-only');
  await click('#autofill-affiliation-apply');
  const overwrite = current(await persisted(saved => current(saved).selections.ES === 'es-volt'));
  assert.equal(overwrite.selections.FR, 'epm-fr-volt');
  await click('#undo');
  await click('#undo');

  await click('#map-canvas [data-territory="DE"]');
  await change('input[aria-label="Search parties"]', 'European People', 'input');
  assert.ok(!await query('[data-party-choice="de-eu-epp"]'));
  await click('#open-db');
  await click('#database .db-manage');
  await change('select[name="databaseCountry"]', 'DE');
  await change('input[aria-label="Search parties"]', 'European People', 'input');
  assert.ok(!await query('[data-party-choice="de-eu-epp"]'));
  await button('Back to map');

  await click('#open-autofill');
  await click('#autofill-empty-only');
  const abbreviations = await run(() => [...document.querySelector('#autofill-affiliation').options]
    .map(option => option.value.split(' / ')[0]));
  for (const abbreviation of ['ALDE', 'ESN', 'ECPP', 'ECR', 'EDP', 'EFA', 'EGP', 'ELA', 'EPP', 'PES', 'PEL', 'PfE']) {
    assert.ok(abbreviations.includes(abbreviation), abbreviation);
  }
  await change('#autofill-affiliation', "EPP / European People's Party");
  await click('#autofill-preview');
  await click('#autofill-affiliation-apply');
  assert.ok(await query('#fill-review[open] [data-fill-target="DE-BY"]'));
  await click('#fill-review .dialog-actions [data-close]');
  assert.ok(await query('#autofill-dialog[open]'));
  assert.ok(!current(await persisted()).selections['DE-BY']);
  await click('#autofill-affiliation-apply');
  await click('#fill-apply');
  const epp = current(await persisted(saved => current(saved).selections['DE-BW'] === 'de-cdu'));
  assert.equal(epp.selections['DE-BY'], 'de-csu');
  assert.equal(epp.selections.FR, 'fr-lr');
  assert.ok(Object.values(epp.selections).every(id => !/^[a-z]{2,3}-eu-/.test(id)));
  await click('#undo');

  await click('#map-canvas [data-territory="DE"]');
  await change('#region-picker', 'DE-BY');
  await change('input[aria-label="Search parties"]', 'Volt', 'input');
  await click('[data-party-choice="de-volt"]');
  await click('#open-autofill');
  await click('#autofill-affiliation-apply');
  assert.ok(!await query('#fill-review [data-fill-target="DE-BY"]'));
  await click('#fill-apply');
  const protectedMap = current(await persisted(saved => current(saved).selections['DE-BW'] === 'de-cdu'));
  assert.equal(protectedMap.selections['DE-BY'], 'de-volt');
  assert.ok(protectedMap.nationalScopes.DE.includes('DE-BY'));
  await click('#undo');
  await click('#undo');

  await click('#open-autofill');
  await click('#autofill-preview');
  await change('#autofill-affiliation', "Ba'ath (IQ) / Arab Socialist Ba'ath Party (Iraqi-dominated faction)");
  await click('#autofill-affiliation-apply');
  const iraqiBaath = current(await persisted(saved => current(saved).selections.EH === 'eh-iraqi-baath'));
  assert.equal(iraqiBaath.selections.IQ, 'iq-iraqi-baath');
  assert.equal(iraqiBaath.selections.EG, 'eg-iraqi-baath');
  assert.equal(iraqiBaath.selections.JO, 'jo-jasbp');
  await click('#undo');
  await click('#open-autofill');
  await change('#autofill-affiliation', "Ba'ath (SY) / Arab Socialist Ba'ath Party (Syrian-dominated faction)");
  await click('#autofill-affiliation-apply');
  const syrianBaath = current(await persisted(saved => current(saved).selections.EH === 'eh-syrian-baath'));
  assert.equal(syrianBaath.selections.SY, undefined);
  assert.equal(syrianBaath.selections.JO, 'jo-abpp');
  assert.equal(syrianBaath.selections.EG, undefined);
  await click('#undo');
  await click('#open-autofill');
  await change('#autofill-affiliation', 'HT / Hizb ut-Tahrir');
  await click('#autofill-affiliation-apply');
  const ht = current(await persisted(saved => current(saved).selections.US === 'us-ht'));
  for (const code of ['AZ', 'CN', 'DE', 'GB', 'ID', 'IN', 'RU', 'TM', 'TR']) {
    assert.equal(ht.selections[code], code.toLowerCase() + '-ht');
  }
  // No local branch, so the worldwide record is left for manual picks.
  assert.equal(ht.selections.BR, undefined);
  await click('#undo');
  for (const mode of ['main-gov', 'largest']) {
    await click('#open-autofill');
    await click('#autofill-' + mode);
    const filled = current(await persisted(saved => current(saved).selections.US));
    assert.equal(filled.selections.SY, 'sy-transitional-government', mode);
    assert.equal(filled.selections.SA, 'sa-house-of-saud', mode);
    if (mode === 'main-gov') {
      assert.equal(filled.selections.LB, 'lb-lf');
      assert.equal(filled.selections.HK, 'hk-dab');
      assert.equal(filled.selections.JE, 'je-reform');
      assert.equal(filled.selections.IM, 'im-labour');
    }
    const geo = JSON.parse(await readFile('data/geography.json', 'utf8'));
    const gaps = visibleTerritories(geo, filled).filter(unit => !unit.hideMarker && !unit.partyId);
    assert.deepEqual(gaps.map(unit => unit.id), [], mode);
    if (mode === 'main-gov') {
      assert.ok(await query('[data-map-label="SY"] image[data-upright="arms"]'));
      // Check the historical flag's custom framing only after a manual selection.
      await click('#map-canvas [data-territory="SY"]');
      await click('.pm-filter-toggle');
      await button('Defunct');
      await run(() => window.drawWholeList());
      await click('[data-party-choice="sy-hts"]');
      await persisted(saved => current(saved).selections.SY === 'sy-hts');
      const result = await run(async () => {
        const { buildMapExport } = await import('/web/export.js');
        const svg = document.querySelector('#map-canvas svg');
        const blob = await buildMapExport(svg, { format:'svg', width:1920, height:1440 });
        const doc = new DOMParser().parseFromString(await blob.text(), 'image/svg+xml');
        const marker = doc.querySelector('[data-map-label="SY"]');
        const image = marker.querySelector('image[data-upright="emblem"]');
        const circle = marker.querySelector('clipPath circle');
        const diameter = 2 * Number(circle.getAttribute('r'));
        const arms = [...doc.querySelectorAll('image[data-upright="arms"]')];
        const index = await (await fetch('/data/logo-index.json')).json();
        const tokelau = new Image();
        tokelau.src = index['tk-nonpartisan'].logo;
        await tokelau.decode();
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        context.drawImage(tokelau, 0, 0, 64, 64);
        const pixels = context.getImageData(0, 0, 64, 64).data;
        const jordan = doc.querySelector('[data-map-label="JO"] image[data-upright="arms"]');
        const original = await (await fetch(index['jo-hashemites'].logo)).text();
        return {
          embedded: image.getAttribute('href').startsWith('data:image/svg+xml'),
          upright: !marker.getAttribute('transform').includes('rotate('),
          fitted: Math.abs(Number(image.getAttribute('width')) * 440 / 1024 - diameter) < 0.001,
          tokelau: pixels.some((channel,i) => i % 4 === 3 && channel > 128),
          arms: arms.length > 0 && arms.every(node => node.getAttribute('href').startsWith('data:image/svg+xml')),
          jordan: new TextDecoder().decode(Uint8Array.from(atob(jordan.getAttribute('href').split(',')[1]), c => c.charCodeAt(0))) === original &&
            !jordan.closest('[data-map-label]').getAttribute('transform').includes('rotate('),
          guineaBissau: !!doc.querySelector('[data-map-label="GW"] image[data-upright="arms"]'),
        };
      });
      assert.deepEqual(result, { embedded:true, upright:true, fitted:true, tokelau:true, arms:true, jordan:true, guineaBissau:true });
      await click('#undo');
      await persisted(saved => current(saved).selections.SY === 'sy-transitional-government');
    }
    await click('#undo');
  }
  // Sparse profiles follow the regular status groups except when comparing membership.
  const { lookup } = appCatalog();
  await click('#map-canvas [data-territory="DE"]');
  if (!await query('select[name="sort"]')) await click('.pm-filter-toggle');
  const pickerIds = () => run(() => {
    window.drawWholeList();
    return [...document.querySelectorAll('[data-party-choice]')].map(choice => choice.dataset.partyChoice);
  });
  const worldwideToggle = '.pm-party-panel input[name="showWorldwide"]';
  assert.equal(await query(worldwideToggle + ':checked'), false);
  const localIds = await pickerIds();
  assert.ok(localIds.includes('de-ht'));
  assert.ok(localIds.every(id => profileRank(lookup(id)).tier !== 3));
  await click(worldwideToggle);
  assert.ok((await pickerIds()).some(id => profileRank(lookup(id)).tier === 3));
  await click(worldwideToggle);
  assert.deepEqual(await pickerIds(), localIds);
  await click(worldwideToggle);
  const hasHierarchy = () => run(() => ({
    nested: Boolean(document.querySelector('.pm-party-results .is-part')),
    foldable: Boolean(document.querySelector('[data-fold]:not([hidden])')),
  }));
  for (const sort of ['strength', 'name', 'frequent']) {
    await change('select[name="sort"]', sort);
    const ids = await run(() => {
      window.drawWholeList();
      return [...document.querySelectorAll('[data-party-choice]')].map(choice => choice.dataset.partyChoice);
    });
    assert.deepEqual(await hasHierarchy(), { nested: sort === 'strength', foldable: sort === 'strength' }, sort);
    assert.equal(await query('.pm-party-panel label:not([hidden]) > [name=showHierarchy]:checked'), sort === 'strength', sort);
    const tiers = ids.map(id => profileRank(lookup(id)).tier);
    assert.deepEqual([...new Set(tiers.filter(tier => tier < 4))], [0, 1, 2, 3], sort);
    assert.deepEqual(tiers, [...tiers].sort((a, b) => a - b), sort);
  }
  await change('select[name="sort"]', 'membership');
  const membershipRows = await run(() => {
    window.drawWholeList();
    return [...document.querySelectorAll('[data-party-choice]')].map(choice =>
      [choice.dataset.partyChoice, choice.querySelector('.is-membership')?.textContent]);
  });
  assert.deepEqual(await hasHierarchy(), { nested: false, foldable: false }, 'membership');
  const counts = membershipRows.map(([id]) => lookup(id).membership?.count ?? -1);
  assert.ok(counts[0] > 0 && counts.at(-1) === -1);
  assert.deepEqual(counts, [...counts].sort((a, b) => b - a));
  assert.deepEqual(membershipRows.map(([, label]) => label),
    counts.map(n => n < 0 ? 'Members unknown' : `${n.toLocaleString('en')} members`));
  await change('select[name="sort"]', 'strength');
  await click('#map-canvas [data-territory="DK"]');
  const denmark = await run(() => {
    window.drawWholeList();
    return [...document.querySelectorAll('[data-party-choice]')].map(choice => choice.dataset.partyChoice);
  });
  const tied = ['dk-visions-partiet', 'dk-the-synthetic-party', 'dk-kaf', 'dk-social-balance'];
  assert.deepEqual(denmark.filter(id => tied.includes(id)), tied);
  assert.ok(!denmark.includes('dk-a-united-country'));
  const empty = denmark.indexOf(emptyParty.id);
  assert.ok(empty >= 0);
  const worldwide = denmark.findLastIndex(id => profileRank(id === emptyParty.id ? emptyParty : lookup(id)).tier === 3);
  const three = denmark.indexOf('dk-green-liberals');
  assert.ok(three >= 0 && three < worldwide);
  for (const id of ['dk-climate-party', 'dk-conservative-socialists']) {
    assert.ok(worldwide < denmark.indexOf(id) && denmark.indexOf(id) < empty, id);
  }
  console.log('Auto-fill workflow passed.');
});
