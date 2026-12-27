// The main editing workflow, from the first start to export, import and recovery.
import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { eventually, withPage } from './browser-harness.mjs';

await withPage(async ({ call, run, query, click, button, change, persisted, current, reload, restartServer }) => {
  assert.ok(await query('#map-canvas svg path'));
  assert.equal(await run(() => document.documentElement.dataset.theme), 'dark');
  assert.deepEqual(await run(() => Array.from(document.querySelectorAll('#map-canvas [data-export-background]'),
    rect => rect.getAttribute('fill'))), ['#10192b', '#10192b']);
  assert.equal(await run(() => document.querySelector('#map-canvas .territory-shape').getAttribute('fill')), '#394f6b');
  const captureLayout = async name => {
    if (!process.env.PARTYMAPPER_LAYOUT_DIR) return;
    const screenshot = await call('Page.captureScreenshot', { format: 'png' });
    await writeFile(join(process.env.PARTYMAPPER_LAYOUT_DIR, name + '.png'), Buffer.from(screenshot.data, 'base64'));
  };
  await captureLayout('desktop');
  const resize = width => call('Emulation.setDeviceMetricsOverride', {
    width, height: width < 861 ? 844 : 900, deviceScaleFactor: 1, mobile: width < 861,
  });
  const fits = () => run(() => document.documentElement.scrollWidth <= innerWidth &&
    document.querySelector('#open-export').getBoundingClientRect().right <= innerWidth);
  for (const width of [1024, 861, 768, 320, 375, 390]) {
    await resize(width);
    assert.ok(await fits(), 'Toolbar fits at ' + width);
  }
  await captureLayout('phone');
  await click('#more-tools');
  await click('#open-help');
  assert.ok(await query('#help-dialog[open]'));
  await click('#help-dialog [data-close]');
  const splitVisible = () => run(() => {
    const map = document.querySelector('#map-canvas').getBoundingClientRect();
    const picker = document.querySelector('.inspector').getBoundingClientRect();
    return map.height > 150 && picker.height > 150 && picker.bottom <= innerHeight &&
      (map.bottom <= picker.top || map.right <= picker.left);
  });
  assert.ok(await splitVisible());
  assert.ok(await run(() => !document.querySelector('#map-canvas svg').textContent.includes('EuroGeographics')));
  await call('Emulation.setDeviceMetricsOverride', { width: 844, height: 390, deviceScaleFactor: 1, mobile: true });
  assert.ok(await splitVisible());
  for (const [width, height] of [[915, 412], [390, 844]]) {
    await call('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: true });
    assert.ok(await splitVisible(), 'Phone layout at ' + width);
    assert.ok(await run(() => document.querySelector('#colour-segmented').getBoundingClientRect().bottom <=
      document.querySelector('#map-canvas').getBoundingClientRect().top), 'Color modes stay off the map');
    await click('#expand-map');
    assert.ok(await run(() => document.querySelector('#map-canvas').offsetHeight > innerHeight / 2 && !document.querySelector('.inspector').offsetWidth));
    await click('#find-on-map');
    assert.ok(await query('.workspace.finding:not(.expanded)'));
    await click('#find-on-map');
  }
  for (const [button, dialog] of [['#open-autofill', '#autofill-dialog'], ['#open-stats', '#stats-dialog'], ['#open-quiz', '#quiz-dialog'], ['#open-search', '#search-dialog']]) {
    await click(button);
    assert.equal(await run(id => document.querySelector(id).offsetWidth, dialog), 390, dialog + ' fills the phone');
    assert.ok(await run(id => document.querySelector(id + ' [data-close]').offsetWidth >= 36, dialog));
    await click(dialog + ' [data-close]');
  }
  await click('#start-search');
  assert.ok(await run(() => document.querySelector('#territory-search').offsetWidth && document.querySelector('#map-canvas').offsetWidth));
  await change('#territory-search', 'Spain', 'input');
  await captureLayout('finder');
  await click('#territory-list [data-territory="ES"]');
  assert.ok(await splitVisible());
  await persisted(data => current(data).view.zoom > 1);
  const spainOffset = () => run(() => {
    const spain = document.querySelector('#map-canvas [data-territory="ES"]').getBoundingClientRect();
    const map = document.querySelector('#map-canvas').getBoundingClientRect();
    return Math.hypot(spain.x + spain.width / 2 - map.x - map.width / 2, spain.y + spain.height / 2 - map.y - map.height / 2);
  });
  await eventually(async () => await spainOffset() < 12, 'Spain in the middle');
  await click('#expand-map');
  await eventually(async () => await run(() => document.querySelector('#map-canvas').offsetHeight > innerHeight / 2) && await spainOffset() < 40, 'Spain in the middle of the expanded map');
  await click('#expand-map');
  await eventually(async () => await run(() => document.querySelector('#map-canvas').offsetHeight < innerHeight / 2) && await spainOffset() < 12, 'Spain in the middle again');
  await click('#reset-view');
  await click('.pm-filter-toggle');
  assert.ok(await run(() => document.querySelector('.pm-party-options').offsetWidth > 0));
  await click('.pm-filter-toggle');
  await change('input[aria-label="Search parties"]', 'nothing-matches-xyz', 'input');
  await click('.pm-clear-filters');
  assert.ok(await query('.pm-party-choice'));
  await captureLayout('picker');
  assert.ok(await run(() => document.querySelector('.pm-party-choice').getBoundingClientRect().bottom <= innerHeight));
  await call('Emulation.setTouchEmulationEnabled', { enabled: true });
  const touch = (type, xs) => call('Input.dispatchTouchEvent', {
    type, touchPoints: xs.map((x, id) => ({x, y: 220, id})),
  });
  await touch('touchStart', [130, 230]);
  await touch('touchMove', [90, 270]);
  await touch('touchEnd', []);
  const zoomed = await persisted(data => current(data).view.zoom > 1);
  await touch('touchStart', [150]);
  await touch('touchMove', [200]);
  await touch('touchEnd', []);
  await persisted(data => current(data).view.x !== current(zoomed).view.x);
  await call('Emulation.setTouchEmulationEnabled', { enabled: false });
  await click('#reset-view');
  await change('input[aria-label="Search parties"]', 'Partido Comunista de España', 'input');
  await click('[data-party-choice="es-pce"]');
  assert.ok(await splitVisible());
  await click('#reset');
  await click('#text-dialog .dialog-actions [value="cancel"]');
  await persisted(data => current(data).selections.ES === 'es-pce');
  await click('#undo');
  await persisted(data => !current(data).selections.ES);
  await resize(1440);
  await reload('desktop after mobile workflow', { ignoreCache: true });
  assert.ok(await query('#territory-list [data-territory="GB"] svg'));
  await click('#expand-map');
  assert.ok(await query('.workspace.expanded #expand-map[aria-pressed=true]'));
  await run(() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })));
  assert.ok(await query('.workspace:not(.expanded) #expand-map[aria-pressed=false]'));
  await click('#expand-map');
  await click('#map-canvas [data-territory="GB"]');
  assert.ok(await query('.workspace:not(.expanded) #expand-map[aria-pressed=false]'));
  assert.ok(await query('[data-party-choice="gb-lab"]'));
  await run(() => document.querySelector('[data-party-choice="gb-lab"]').scrollIntoView({ block: 'nearest' }));
  await eventually(async () => {
    const selector = '[data-party-choice="gb-lab"] .pm-party-mark img[data-logo-tone="adapted"]';
    return run(selector => {
      const thumbnail = document.querySelector(selector);
      return thumbnail?.src.startsWith('data:image/svg+xml') && thumbnail.complete && thumbnail.naturalWidth > 0;
    }, selector);
  }, 'adapted Labour thumbnail');
  await click('[data-party-choice="gb-lab"]');
  await eventually(() => query('#map-canvas [data-party="gb-lab"][tabindex]'), 'assigned Labour territory');
  await call('Emulation.setFocusEmulationEnabled', { enabled:true });
  await run(() => document.querySelector('#map-canvas [data-party="gb-lab"][tabindex]').focus());
  await eventually(() => run(() => document.querySelector('#map-hover-pill:not([hidden]) img')?.naturalWidth > 0),
    'keyboard logo preview');
  await call('Emulation.setFocusEmulationEnabled', { enabled:false });
  await run(() => document.querySelector('#map-canvas [data-territory="NL"]').dispatchEvent(new PointerEvent('pointermove', { bubbles:true })));
  assert.ok(!await query('#map-hover-pill img'));
  await click('#undo');
  assert.ok(await query('[data-party-choice="epm-gb-coop"]'));
  const partyScroll = await run(() => {
    const list = document.querySelector('.pm-party-list');
    const choice = list.querySelectorAll('[data-party-choice]')[10];
    choice.scrollIntoView({ block: 'center' });
    const before = list.scrollTop;
    choice.click();
    return before;
  });
  assert.ok(partyScroll > 0);
  assert.equal(await run(() => document.querySelector('.pm-party-list').scrollTop), partyScroll);
  await click('#undo');

  await click('#map-canvas [data-territory="NL"]');
  await change('input[aria-label="Search parties"]', 'Pirate Party', 'input');
  const pirateChoices = () => run(() => [...document.querySelectorAll('[data-party-choice]')]
    .map(item => item.dataset.partyChoice));
  assert.deepEqual(await pirateChoices(), ['nl-pirate-party-of-the-netherlands']);
  await click('#open-db');
  assert.ok(await query('#database[open] tbody .pm-party-mark'));
  await captureLayout('database');
  await click('#database [data-column="$vote"]');
  await click('#database .db-filters');
  await button('+ Add filter');
  await change('#database [aria-label="Filter value"]', 'Georgia', 'input');
  await eventually(() => run(() => {
    const countries = [...document.querySelectorAll('#database td[data-column="$country"]')];
    return countries.length && countries.every(td => td.textContent === 'Georgia');
  }), 'database country filter');
  const databaseCount = () => run(() => document.querySelector('#database .db-count').textContent);
  const filteredCount = await databaseCount();
  assert.match(filteredCount, /^[\d,]+ matching parties · [\d,]+ total$/);
  const total = filteredCount.split(' ')[0];
  await change('#database [aria-label="Rows per page"]', '25');
  assert.equal(await run(() => document.querySelector('#database .db-range').textContent), '1–25 of ' + total);
  await click('#database [aria-label="Next page"]');
  assert.equal(await databaseCount(), filteredCount);
  await change('#database [aria-label="Search database"]', 'no-such-party-987654', 'input');
  await eventually(async () => (await databaseCount()).startsWith('0 matching parties'), 'empty database count');
  await click('#database .db-reset');
  assert.equal(await databaseCount(), filteredCount.split(' · ')[1].replace(' total', ' parties'));
  await change('#database [aria-label="Collection"]', 'Other international affiliates');
  await change('#database [aria-label="Search database"]', 'tr-youth-3h', 'input');
  await eventually(() => run(() => document.querySelector('#database tbody [data-column="$logo"] img')?.naturalWidth > 0),
    'offline youth affiliate artwork');
  await change('#database [aria-label="Collection"]', 'Internationals');
  await change('#database [aria-label="Search database"]', 'IMCWP', 'input');
  await eventually(() => run(() => [...document.querySelectorAll('#database tbody [data-column="$logo"] img')]
    .some(img => img.naturalWidth && img.src.includes('/data/logos/'))), 'offline international artwork');
  await change('#database [aria-label="Collection"]', 'International affiliations');
  for (const [terms, role] of [['Daesh af-isisk', 'Khorasan Province'], ['Cominform fr-pcf', 'Founding party in 1947']]) {
    await change('#database [aria-label="Search database"]', terms, 'input');
    await eventually(() => run(expected => {
      const rows = document.querySelectorAll('#database tbody tr');
      return rows.length === 1 && rows[0].textContent.includes(expected);
    }, role), 'international evidence for ' + terms);
  }
  await change('#database [aria-label="Collection"]', 'International roster audit');
  for (const [reference, destination] of [['AFF-03512', 'Party profile'], ['AFF-02042', 'Other organization'], ['AFF-03721', 'Source note']]) {
    await change('#database [aria-label="Search database"]', reference, 'input');
    await eventually(() => run((ref, expected) => {
      const rows = document.querySelectorAll('#database tbody tr');
      return rows.length === 1 && rows[0].textContent.includes(ref) && rows[0].textContent.includes(expected);
    }, reference, destination), 'roster destination for ' + reference);
  }
  await change('#database [aria-label="Collection"]', 'Parties');
  await click('#database .db-manage');
  await change('select[name="databaseCountry"]', 'GE');
  await button('PPDB');
  await change('input[aria-label="Search parties"]', 'abAND', 'input');
  assert.ok(await query('[data-party-detail="ppdb-abAND"]'));
  await click('[data-party-detail="ppdb-abAND"]');
  await click('.pm-ppdb-profile summary');
  assert.ok(await query('.pm-ppdb-profile[open] .pm-ppdb-art img'));
  assert.ok(await query('.pm-ppdb-profile a[href="https://platelru.github.io/ppdb/party/abFNEA/"]'));
  assert.match(await run(() => document.querySelector('.pm-ppdb-profile').innerText), /October 2020/);
  assert.match(await run(() => document.querySelector('.pm-party-details').textContent), /Adgur Ardzinba/);
  assert.ok(await query('a[href="https://platelru.github.io/ppdb/party/abAND/"]'));
  await button('PPDB');
  await change('select[name="databaseCountry"]', 'NL');
  await change('input[aria-label="Search parties"]', 'Pirate Party', 'input');
  assert.deepEqual(await pirateChoices(), ['nl-pirate-party-of-the-netherlands']);
  await button('Back to map');

  await click('#map-canvas [data-territory="IL"]');
  assert.ok(await run(() => !document.querySelector('#pm-party-filters').offsetWidth), 'Filters start closed.');
  await click('.pm-filter-toggle');
  await button('Joint election lists');
  assert.ok(await query('[data-party-choice="il-together"]'));
  assert.ok(!await query('[data-party-choice="il-hadash"]'));
  await button('Joint election lists');
  await change('input[aria-label="Search parties"]', 'Joint List', 'input');
  for (const id of ['il-jointlist', 'il-hadash', 'il-balad', 'il-taal']) {
    assert.ok(await query(`[data-party-choice="${id}"]`), id);
  }
  assert.ok(!await query('[data-party-choice="il-raam"]'));
  await click('[data-party-detail="il-jointlist"]');
  assert.match(await run(() => document.querySelector('.pm-party-details').textContent), /Joint election list · 2026.*Hadash.*Ta'al.*Balad/);
  await click('[data-party-detail="il-balad"]');
  assert.match(await run(() => document.querySelector('.pm-party-details').textContent), /Joint List · 2026/);
  for (const id of ['il-jointlist', 'il-hadash']) {
    await click(`[data-party-choice="${id}"]`);
    assert.ok(await query(`#map-canvas [data-territory="IL"][data-party="${id}"]`));
    await click('#undo');
  }

  await click('#map-canvas [data-territory="TH"]');
  await button('Defunct');
  assert.ok(await query('[data-party-choice="th-ppp-1998"]'));
  assert.ok(!await query('[data-party-choice="th-ppp"]'));
  assert.ok(await query('[data-party-choice="th-trt"]'));
  await button('Defunct');
  await button('Ban history');
  assert.ok(await query('[data-party-choice="th-pandin-thai"]'));
  assert.ok(await query('[data-party-choice="th-neutral-democratic-party"]'));
  assert.ok(await query('[data-party-choice="th-mfp"]'));
  assert.ok(!await query('[data-party-choice="th-pple"]'));
  await click('[data-party-detail="th-mfp"]');
  assert.match(await run(() => document.querySelector('.pm-party-details').textContent), /2024-08-07.*Constitutional Court/);
  await click('[data-party-choice="th-mfp"]');
  assert.ok(await query('#map-canvas [data-territory="TH"][data-party="th-mfp"]'));
  await click('#map-canvas [data-territory="BZ"]');
  await click('[data-party-detail="bz-bpf"]');
  assert.match(await run(() => document.querySelector('.pm-party-details').textContent), /São Paulo Forum/);
  assert.ok(await query('[data-party-website="bz-bpf"][href^="https://web.archive.org/"]'));
  assert.ok(await query('[data-party-website="bz-bpp"][href^="https://patrogersbz.wixsite.com/"]'));
  await click('[data-party-detail="bz-vip"]');
  assert.match(await run(() => document.querySelector('.pm-party-details').textContent), /2012-03-07 · 0[.,]3%/);
  assert.ok(await query('[data-party-wikipedia="bz-vip"]'));
  await click('[data-party-detail="bz-pup"]');
  assert.match(await run(() => document.querySelector('.pm-party-details').textContent), /House of Representatives · 26 seats/);
  assert.match(await run(() => document.querySelector('.pm-party-details').textContent), /COPPPAL/);
  await click('[data-party-choice="bz-pup"]');
  assert.ok(await query('#map-canvas [data-territory="BZ"][data-party="bz-pup"]'));
  await click('#map-canvas [data-territory="DE"]');
  await run(() => window.drawWholeList());
  await click('[data-party-detail="de-org-732"]');
  assert.match(await run(() => document.querySelector('.pm-party-details').textContent), /IdeologyTrotskyism \(via IRL\)Broader ideologiesRevolutionary Marxism; Communism; Marxism; SocialismFormer ideologiesMilitant tradition/);
  assert.match(await run(() => document.querySelector('.pm-party-details').textContent), /IRL: Trotskyist · Split from the CWI/);
  assert.ok(await run(() => !document.querySelector('#map-canvas svg [aria-label="Map legend"]')), 'Legend should be off by default.');
  await click('#open-settings');
  await click('#setting-legend');
  await click('#settings-dialog [data-close]');
  assert.ok(await run(async () => {
    const { buildMapExport } = await import('/web/export.js');
    const svg = document.querySelector('#map-canvas svg');
    if (!svg.querySelector('image[href="/web/flags/bz.jpg"]')) return false;
    const file = await buildMapExport(svg, { format: 'svg', width: 1200, height: 800 });
    return (await file.text()).includes('data:image/jpeg;base64,');
  }), 'The Belize flag should be embedded in the SVG export when legend is enabled.');
  await click('#open-settings');
  await click('#setting-legend');
  await click('#settings-dialog [data-close]');
  await click('#undo');

  await click('#territory-list [data-territory="DK"]');
  assert.ok(await query('#region-picker optgroup[label="Separate ballots"] option[value="DK-FO"]'));
  await change('#region-picker', 'DK-FO');
  assert.equal(await run(() => document.getElementById('territory-kind').textContent), 'Separate ballot');
  assert.equal(await run(() => document.getElementById('country-mode-label').hidden), true);

  await click('#map-canvas [data-territory="FR"]');
  await change('input[aria-label="Search parties"]', 'Basque Nationalist Party', 'input');
  assert.ok(await query('[data-party-choice="fr-pnv"] [data-regional-scope="FR-64"]'));
  await click('[data-party-choice="fr-pnv"]');
  await click('#map-canvas [data-territory="ES"]');
  await change('input[aria-label="Search parties"]', 'Basque Nationalist Party', 'input');
  await click('[data-party-choice="es-pnv"]');
  await persisted(saved => current(saved).selections['FR-64'] === 'fr-pnv' && current(saved).selections['ES-PV'] === 'es-pnv');
  assert.ok(await query('#map-canvas [data-geometry-id="FR-64"][data-party="fr-pnv"]'));
  // Navarre is the largest of the three joined regions and can anchor the shared label.
  await persisted(saved => current(saved).selections['ES-NC'] === 'es-pnv');
  assert.ok(await query('#map-canvas [data-geometry-id="ES-NC"][data-party="es-pnv"]'));
  assert.equal(await run(() => document.querySelectorAll('#map-canvas [data-map-label="FR-64"], #map-canvas [data-map-label="ES-PV"], #map-canvas [data-map-label="ES-NC"]').length), 1);
  await click('#map-canvas [data-territory="ES-PV"]');
  assert.ok(!await query('#map-canvas [data-map-label="ES-NC"]'));
  assert.equal(await run(() => document.querySelectorAll('#map-canvas [data-map-label="FR-64"], #map-canvas [data-map-label="ES-PV"]').length), 1);
  await click('#undo');
  await click('#undo');

  await click('#map-canvas [data-territory="ES"]');
  assert.ok(await query('[data-scope-filter="national"]'));
  assert.ok(await query('[data-scope-filter="regional"]'));
  await click('[data-scope-filter="focus"]');
  await change('input[aria-label="Search parties"]', 'Catalonia', 'input');
  assert.ok(await query('[data-party-choice="es-cup"]'));
  assert.ok(!await query('[data-party-choice="es-pce"]'));
  await click('[data-scope-filter="focus"]');
  await change('input[aria-label="Search parties"]', 'Candidatura', 'input');
  assert.ok(await query('[data-party-choice="es-cup"] [data-regional-scope="ES-CT"]'));
  await click('[data-party-choice="es-cup"]');
  await persisted(saved => current(saved).nationalScopes?.ES?.includes('ES-CT'));
  assert.ok(await query('[data-regional-picks="ES"] [data-open-region-pick="ES-CT"]'));
  assert.ok(await query('#map-canvas [data-territory="ES-CT"][data-party="es-cup"]'));
  assert.ok(await query('#map-canvas [data-geometry-id="ES-GA"][data-territory="ES"]:not([data-party])'));
  assert.equal(await run(() => document.getElementById('mode').value), 'national');
  // Pressing on the rest of Spain keeps the whole remainder selected in national mode
  await click('#map-canvas [data-geometry-id="ES-GA"]');
  assert.ok(await query('#map-canvas [data-geometry-id="ES-MD"][data-territory="ES"][data-active="true"]'));
  assert.equal(await run(() => document.getElementById('mode').value), 'national');
  await change('input[aria-label="Search parties"]', 'Partido Comunista de España', 'input');
  await click('[data-party-choice="es-pce"]');
  await persisted(saved => current(saved).selections.ES === 'es-pce' && current(saved).selections['ES-CT'] === 'es-cup');
  assert.ok(await query('#map-canvas [data-territory="ES-CT"][data-party="es-cup"]'));
  assert.ok(await query('#map-canvas [data-geometry-id="ES-GA"][data-territory="ES"][data-party="es-pce"]'));
  assert.ok(await query('#map-canvas [data-geometry-id="ES-MD"][data-territory="ES"][data-party="es-pce"]'));
  assert.equal(await run(() => document.getElementById('mode').value), 'national');
  await click('#undo');
  await click('#undo');
  await persisted(saved => !current(saved).nationalScopes?.ES && !current(saved).selections.ES);
  assert.ok(await query('#map-canvas [data-territory="ES"]:not([data-party])'));
  await change('input[aria-label="Search parties"]', 'Partido Comunista de España', 'input');
  await click('[data-party-choice="es-pce"]');
  await persisted(saved => current(saved).selections.ES === 'es-pce');
  assert.equal(await run(() => document.querySelector('.pm-party-selection strong').textContent), 'Partido Comunista de España');

  await click('#pick-region');
  assert.ok(await query('.region-preview [data-territory="ES-GA"]'));
  await click('#pick-region');
  assert.equal(await query('.region-preview'), false);
  await click('#pick-region');
  await click('.region-preview [data-territory="ES-CT"]');
  assert.equal(await run(() => document.getElementById('region-picker').value), 'ES-CT');
  assert.equal(await run(() => document.querySelectorAll('.region-preview[data-export-ignore] path').length), 1);
  assert.ok(await query('#map-canvas [data-territory="ES"][data-party="es-pce"]'));
  assert.match(await run(() => document.querySelector('.pm-party-selection').textContent), /Inherited selection/);
  await change('input[aria-label="Search parties"]', 'Candidatura', 'input');
  await click('[data-party-choice="es-cup"]');
  await persisted(saved => current(saved).mode === 'national'
    && current(saved).selections.ES === 'es-pce' && current(saved).selections['ES-CT'] === 'es-cup');
  assert.ok(await query('#map-canvas [data-territory="ES-CT"][data-party="es-cup"]'));
  await click('#parent-country');
  assert.ok(await query('[data-open-region-pick="ES-CT"]'));
  await click('[data-clear-region-pick="ES-CT"]');
  await persisted(saved => current(saved).selections.ES === 'es-pce' && !current(saved).nationalScopes?.ES);
  await change('#territory-search', 'missing-territory-xyz', 'input');
  assert.equal(await run(() => document.querySelector('#territory-count').textContent), '0 results');
  await click('#territory-list .button');
  await change('#territory-search', 'ES-CT', 'input');
  await call('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', code: 'Enter' });
  assert.equal(await run(() => document.activeElement.dataset.territory), 'ES-CT');
  assert.equal(await run(() => document.getElementById('region-picker').value), 'ES-CT');
  await change('#territory-search', '', 'input');

  await change('#mode', 'regional');
  await click('[data-territory="ES-CT"]');
  assert.match(await run(() => document.querySelector('.pm-party-selection').textContent), /Inherited selection/);
  await change('input[aria-label="Search parties"]', 'Candidatura', 'input');
  await click('[data-party-choice="es-cup"]');
  await persisted(saved => current(saved).selections['ES-CT'] === 'es-cup');
  const markerLayout = () => run(() => {
    const nodes = [...document.querySelectorAll('#map-canvas [data-map-label][data-label-country="ES"]')];
    const visible = nodes.filter(node => node.getAttribute('visibility') === 'visible');
    const overlaps = [];
    for (let i = 0; i < visible.length; i++) {
      const a = visible[i].getBoundingClientRect();
      for (let j = i + 1; j < visible.length; j++) {
        const b = visible[j].getBoundingClientRect();
        if (a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top) {
          overlaps.push([visible[i].dataset.mapLabel, visible[j].dataset.mapLabel]);
        }
      }
    }
    return { total: nodes.length, visible: visible.map(node => node.dataset.mapLabel).sort(),
      hidden: nodes.filter(node => node.getAttribute('visibility') === 'hidden').map(node => node.dataset.mapLabel), overlaps };
  });
  const overviewLabels = await markerLayout();
  assert.ok(overviewLabels.total < 10, 'A connected group of inherited regions shares a marker.');
  assert.ok(overviewLabels.visible.includes('ES-CT'), 'The active regional override should remain visible.');
  assert.deepEqual(overviewLabels.overlaps, []);
  await click('#open-settings');
  assert.equal(await run(() => document.getElementById('setting-declutter').checked), true);
  await click('#setting-declutter');
  await persisted(saved => current(saved).settings.declutter === false);
  const allLabels = await markerLayout();
  assert.ok(allLabels.visible.length >= overviewLabels.visible.length);
  await click('#setting-declutter');
  await persisted(saved => current(saved).settings.declutter === true);
  await click('#settings-dialog [data-close]');
  assert.deepEqual((await markerLayout()).visible, overviewLabels.visible);
  await run(() => {
    const svg = document.querySelector('#map-canvas svg');
    const shape = svg.querySelector('[data-territory="ES-CM"] .territory-shape').getBoundingClientRect();
    for (let i = 0; i < 2; i++) svg.dispatchEvent(new WheelEvent('wheel', {
      clientX: shape.x + shape.width / 2, clientY: shape.y + shape.height / 2,
      deltaY: -350, bubbles: true, cancelable: true,
    }));
  });
  const detailLabels = await markerLayout();
  assert.equal(detailLabels.total, overviewLabels.total);
  assert.deepEqual(detailLabels.overlaps, []);
  await click('#reset-view');
  assert.deepEqual((await markerLayout()).visible, overviewLabels.visible);
  const exportedLabels = await run(async () => {
    const { buildMapExport } = await import('/web/export.js');
    const svg = document.querySelector('#map-canvas svg');
    const blob = await buildMapExport(svg, { format: 'svg', width: 3840, height: 2160 });
    const clone = new DOMParser().parseFromString(await blob.text(), 'image/svg+xml');
    const layout = root => [...root.querySelectorAll('[data-map-label]')].map(node => [node.dataset.mapLabel, node.getAttribute('visibility')]);
    return { screen: layout(svg), exported: layout(clone) };
  });
  assert.deepEqual(exportedLabels.exported, exportedLabels.screen);
  const afterLayout = await persisted(saved => current(saved).selections['ES-CT'] === 'es-cup');
  assert.equal(current(afterLayout).selections.ES, 'es-pce');
  await change('#mode', 'national');
  assert.equal(await query('[data-territory="ES-CT"]'), false);
  await change('#mode', 'regional');
  await click('[data-territory="ES-CT"]');
  assert.match(await run(() => document.querySelector('.pm-party-selection strong').textContent), /Candidatura/);
  await button('Remove override');
  await persisted(saved => current(saved).mode === 'regional' && !current(saved).selections['ES-CT']);
  assert.match(await run(() => document.querySelector('.pm-party-selection').textContent), /Inherited selection/);
  assert.ok(await query('#map-canvas [data-territory="ES-CT"]'));
  const inherited = await run(() => {
    const shape = id => document.querySelector('#map-canvas [data-territory="' + id + '"] .territory-shape');
    return [shape('ES-CT')?.getAttribute('fill'), shape('ES-GA')?.getAttribute('fill')];
  });
  assert.ok(inherited[0] && inherited[0] === inherited[1]);
  await run(() => document.getElementById('consolidate').click());
  assert.equal(await query('#map-canvas [data-territory="ES-CT"]'), false);
  assert.ok(await query('#map-canvas [data-territory="ES"]'));
  if (process.env.PARTYMAPPER_SCREENSHOT) {
    await change('#mode', 'national');
    await click('#territory-list [data-territory="ES"]');
    const capture = await call('Page.captureScreenshot', { format: 'png' });
    await writeFile(process.env.PARTYMAPPER_SCREENSHOT, Buffer.from(capture.data, 'base64'));
    await change('#mode', 'regional');
  }

  await click('[data-territory="SE"]');
  await change('input[aria-label="Search parties"]', 'Kommunistiska Partiet', 'input');
  const parties = await run(() => [...document.querySelectorAll('[data-party-choice]')].map(item => item.textContent));
  assert.ok(parties.some(name => /Kommunistiska Partiet/i.test(name)), parties.join(', '));

  await change('input[aria-label="Search parties"]', 'Socialdemokraterna', 'input');
  await click('[data-party-detail="se-s"]');
  assert.match(await run(() => document.querySelector('.pm-party-details').textContent), /Riksdag · 99 seats · 2026-12-02/);
  assert.ok(await query('.pm-party-details a[href^="https://data.riksdagen.se/personlista/"]'));
  await run(() => document.querySelectorAll('.pm-local-results')[1].open = true);
  await eventually(() => run(() => document.querySelectorAll('.pm-local-results tbody tr').length === 290), 'Swedish municipal vote totals');
  assert.deepEqual(await run(() => [...document.querySelector('.pm-local-results tbody tr').cells]
    .map(cell => cell.textContent).filter((_, i) => i === 0 || i === 3)), ['Ale', '15']);

  const candidate = await run(async () => (await (await fetch('/data/review.json')).json())
    .find(party => party.country === 'SE' && party.status === 'pending'
      && party.sourceRecords?.some(record => record.source === 'wikidata')));
  assert.ok(candidate, 'Bundled Wikidata candidates should be available for review.');
  await change('input[aria-label="Search parties"]', candidate.nativeName, 'input');
  assert.equal(await query('[data-party-choice="' + candidate.id + '"]'), false);
  await click('#open-db');
  await click('#database .db-manage');
  await change('select[name="databaseCountry"]', 'SE');
  assert.equal(await query('select[name="active"]'), false);
  assert.equal(await query('select[name="legal"]'), false);
  assert.equal(await run(() => [...document.querySelectorAll('.pm-party-chip')].some(b => /Communist & socialist/i.test(b.textContent))), false);
  await change('input[aria-label="Search parties"]', candidate.nativeName, 'input');
  assert.ok(await query('[data-party-choice="' + candidate.id + '"]'));
  await button('Back to map');

  await button('Add party');
  await change('input[name="nativeName"]', 'Test local party', 'input');
  await button('Save party');
  const custom = await persisted(saved => Object.values(saved.custom).some(party => party.nativeName === 'Test local party'));
  const id = Object.values(custom.custom).find(party => party.nativeName === 'Test local party').id;
  await restartServer();
  await reload('workspace reload', { ignoreCache: true });
  await click('[data-territory="SE"]');
  await change('input[aria-label="Search parties"]', 'Test local party', 'input');
  assert.ok(await query('[data-party-choice="' + id + '"]'));
  const saved = await persisted(data => current(data).selections.ES === 'es-pce');
  assert.equal(current(saved).mode, 'regional');

  await click('[data-party-choice="' + id + '"]');
  await persisted(data => current(data).selections.SE === id);
  await run(() => document.getElementById('open-export').click());
  assert.deepEqual(await run(() => {
    const format = document.getElementById('export-format');
    return ['PDF', 'WebP', 'PNG'].map(value => {
      format.value = value;
      format.dispatchEvent(new Event('change'));
      return [document.getElementById('download-image').textContent,
        document.getElementById('quality-field').hidden, document.getElementById('transparent-field').hidden];
    });
  }), [['Download PDF', false, true], ['Download WebP', false, false], ['Download PNG', true, false]]);
  await run(() => {
    const file = new File([JSON.stringify({ version: 1, map: {
      name: 'Portable map', mode: 'custom',
      selections: { ES: 'es-pce', 'ES-CT': 'es-cup', DE: 'de-eu-epp', IE: 'ie-eu-esn' },
      subdivisions: { ES: true }
    }, parties: [{ id: 'de-eu-epp', nativeName: 'European People’s Party', country: 'DE', status: 'active' }] })],
    'portable.json', { type: 'application/json' });
    const data = new DataTransfer();
    data.items.add(file);
    const input = document.getElementById('import-file');
    input.files = data.files;
    input.dispatchEvent(new Event('change'));
  });
  const restored = await persisted(data => current(data).name === 'Portable map');
  assert.equal(current(restored).selections['ES-CT'], 'es-cup');
  assert.equal(current(restored).selections['DE-BW'], 'de-cdu');
  assert.equal(current(restored).selections['DE-BY'], 'de-csu');
  assert.equal(current(restored).selections.IE, undefined);
  assert.equal(restored.custom['de-eu-epp'], undefined);
  assert.equal(current(restored).subdivisions.ES, true);
  assert.ok(await query('#map-canvas [data-territory="ES-CT"]'));

  const vector = await run(async () => {
    const { buildMapExport } = await import('/web/export.js');
    const blob = await buildMapExport(document.querySelector('#map-canvas svg'), { format: 'svg', width: 3840, height: 2160 });
    const text = await blob.text();
    return { type: blob.type, hasPaths: text.includes('<path'), dimensions: text.includes('width="3840"') && text.includes('height="2160"') };
  });
  assert.deepEqual(vector, { type: 'image/svg+xml', hasPaths: true, dimensions: true });

  const raster = await run(async () => {
    const { buildMapExport } = await import('/web/export.js');
    const svg = document.querySelector('#map-canvas svg');
    const png = await buildMapExport(svg, { format: 'png', width: 7680, height: 4320, transparent: true });
    const bitmap = await createImageBitmap(png);
    const dimensions = [bitmap.width, bitmap.height];
    bitmap.close();
    const outputs = {};
    for (const format of ['jpeg', 'webp', 'pdf']) {
      const file = await buildMapExport(svg, { format, width: 640, height: 360 });
      outputs[format] = { type: file.type, nonEmpty: file.size > 200 };
      if (format === 'pdf') {
        const pdf = await file.text();
        outputs.pdf.validPage = pdf.startsWith('%PDF-1.4') && pdf.includes('/MediaBox [0 0 480 270]');
      }
    }
    return { dimensions, outputs };
  });
  assert.deepEqual(raster, {
    dimensions: [7680, 4320],
    outputs: {
      jpeg: { type: 'image/jpeg', nonEmpty: true },
      webp: { type: 'image/webp', nonEmpty: true },
      pdf: { type: 'application/pdf', nonEmpty: true, validPage: true },
    },
  });

  await run(() => {
    const map = { name:'Linked regional choice', mode:'national', selections:{ES:'es-cup'},
      nationalScopes:{ES:['ES-CT']}, settings:{colourMode:'ep'} };
    location.hash = 'map=' + encodeURIComponent(JSON.stringify({version:1,map}));
  });
  const linked = await persisted(saved => current(saved).name === 'Linked regional choice');
  assert.deepEqual(current(linked).nationalScopes.ES,['ES-CT']);
  assert.equal(current(linked).settings.colourMode,'party');
  assert.ok(await query('#map-canvas [data-territory="ES-CT"][data-party="es-cup"]'));
  assert.ok(await query('#map-canvas [data-geometry-id="ES-GA"][data-territory="ES"]:not([data-party])'));
  assert.equal(await run(() => location.hash), '');

  await click('#map-canvas [data-geometry-id="ES-GA"]');
  assert.ok(await query('.pm-party-row [data-party-website]'));
  assert.ok(await query('.pm-party-row [data-party-wikipedia]'));
  const linkCheck = await run(() => {
    const site = document.querySelector('.pm-party-row [data-party-website]');
    const wiki = document.querySelector('.pm-party-row [data-party-wikipedia]');
    return {
      siteHref: site?.getAttribute('href') || null,
      siteTarget: site?.getAttribute('target') || null,
      wikiHref: wiki?.getAttribute('href') || null,
      wikiTarget: wiki?.getAttribute('target') || null,
    };
  });
  assert.match(linkCheck.siteHref ?? '', /^https?:\/\//);
  assert.equal(linkCheck.siteTarget, '_blank');
  assert.match(linkCheck.wikiHref ?? '', /^https?:\/\/[a-z-]+\.wikipedia\.org\/wiki\//);
  assert.equal(linkCheck.wikiTarget, '_blank');

  // Neither the error message wrapping in the footer nor a window resize
  // should silently retry the failed write and hide the recovery controls.
  let savedTheme = linked.theme;
  for (const failure of ['quota', 'one write']) {
    await run(failure => {
      // Force the theme render to recenter the map before the rejected
      // write settles, without waiting for a resize observation.
      if (failure === 'one write') document.getElementById('expand-map').click();
      const put = IDBObjectStore.prototype.put;
      window.restoreStorage = () => { IDBObjectStore.prototype.put = put; };
      IDBObjectStore.prototype.put = function (value, key) {
        if (this.name !== 'local' || key !== 'workspace') return put.apply(this, arguments);
        if (failure === 'one write') window.restoreStorage();
        throw new DOMException('Test quota exceeded', 'QuotaExceededError');
      };
      document.getElementById('theme').click();
    }, failure);
    await eventually(() => query('#retry-save:not([hidden])'), 'failed save recovery after ' + failure);
    await resize(failure === 'quota' ? 1360 : 1440);
    await eventually(() => run(() => {
      const canvas = document.getElementById('map-canvas');
      const frame = canvas.querySelector('svg').viewBox.baseVal;
      return Math.abs(frame.height / frame.width - canvas.clientHeight / canvas.clientWidth) < 0.0001;
    }), 'the resized map after a failed save');
    assert.ok(await query('#retry-save:not([hidden])'));
    assert.equal(await run(() => document.getElementById('save-status').title), 'Test quota exceeded');
    assert.equal((await persisted()).theme, savedTheme);
    await run(() => { window.restoreStorage(); delete window.restoreStorage; });
    await click('#retry-save');
    savedTheme = (await persisted(data => data.theme !== savedTheme)).theme;
    assert.ok(await query('#retry-save[hidden]'));
  }
  assert.equal(savedTheme, linked.theme);
  await click('#expand-map');
  assert.ok(await query('.workspace:not(.expanded)'));
  await click('#rename-map');
  await change('#text-value', 'Restore test', 'input');
  await click('#confirm-text');
  await persisted(data => current(data).name === 'Restore test');
  await click('#delete-map');
  await click('#confirm-text');
  await persisted(data => !data.maps.some(item => item.id === linked.activeId));
  await click('#restore-map');
  const recovered = await persisted(data => data.activeId === linked.activeId);
  assert.deepEqual(current(recovered).selections, current(linked).selections);
  assert.deepEqual(recovered.maps.map(item => item.id), linked.maps.map(item => item.id));
  await click('#undo');
  await persisted(data => current(data).name === 'Linked regional choice');

  if (process.env.PARTYMAPPER_LOGO_SCREENSHOT) {
    await run(() => {
      const file=new File([JSON.stringify({version:1,map:{name:'Logo styling',mode:'national',selections:{SE:'se-kommunistiska-partiet',NO:'no-rodt',ES:'es-psoe',GR:'gr-kke'}}})],'logos.json',{type:'application/json'});
      const transfer=new DataTransfer();transfer.items.add(file);
      const input=document.getElementById('import-file');input.files=transfer.files;input.dispatchEvent(new Event('change'));
    });
    await persisted(saved=>current(saved).name==='Logo styling');
    await run(async()=>{
      const {settleLogoTreatments}=await import('/web/logo-style.js');await settleLogoTreatments(document.querySelector('#map-canvas svg'));
      await Promise.all([...document.querySelectorAll('#map-canvas image')].map(async image=>{const decoded=new Image();decoded.src=image.getAttribute('href');await decoded.decode();}));
      await new Promise(requestAnimationFrame);
    });
    const screenshot=await call('Page.captureScreenshot',{format:'png'});
    await writeFile(process.env.PARTYMAPPER_LOGO_SCREENSHOT,Buffer.from(screenshot.data,'base64'));
  }
  if (process.env.PARTYMAPPER_TEST_SCREENSHOT) {
    const screenshot = await call('Page.captureScreenshot', { format: 'png' });
    await writeFile(process.env.PARTYMAPPER_TEST_SCREENSHOT, Buffer.from(screenshot.data, 'base64'));
  }
  console.log('Browser workflow passed with remote requests blocked.');
});
