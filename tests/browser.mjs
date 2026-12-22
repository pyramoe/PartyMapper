import { visibleTerritories } from '../web/map.js';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, readFile, realpath, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
import { once } from 'node:events';
import { setTimeout as sleep } from 'node:timers/promises';
import { makeServer } from '../server.mjs';

const chromium = [
  process.env.PARTYMAPPER_BROWSER,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/chromium', '/usr/bin/google-chrome'
].find(path => path && existsSync(path));
if (!chromium) throw new Error('Set PARTYMAPPER_BROWSER to a Chromium browser executable path.');

const temp = await realpath(tmpdir());
const profile = await mkdtemp(join(temp, 'partymapper-ui-'));
let server = makeServer();
server.listen(0, '127.0.0.1');
await once(server, 'listening');
const localPort = server.address().port;
const origin = 'http://127.0.0.1:' + localPort;
const browser = spawn(chromium, [
  '--headless', '--disable-gpu', '--disable-dev-shm-usage', '--no-first-run',
  '--disable-background-networking', '--remote-debugging-port=0', '--window-size=1440,900',
  '--user-data-dir=' + profile,
  ...(process.env.PARTYMAPPER_TEST_NO_SANDBOX === '1' ? ['--no-sandbox'] : []),
  'about:blank'
], { windowsHide: true, stdio: 'ignore' });

async function eventually(fn, description, timeout = 12000) {
  const deadline = Date.now() + timeout;
  let error;
  while (Date.now() < deadline) {
    try {
      const result = await fn();
      if (result) return result;
    } catch (caught) { error = caught; }
    await sleep(100);
  }
  throw new Error('Timed out waiting for ' + description, { cause: error });
}

let socket;
try {
  const port = await eventually(async () => (await readFile(join(profile, 'DevToolsActivePort'), 'utf8')).split(/\r?\n/)[0], 'Chromium debugging port');
  const pages = await (await fetch('http://127.0.0.1:' + port + '/json/list')).json();
  socket = new WebSocket(pages.find(page => page.type === 'page').webSocketDebuggerUrl);
  await once(socket, 'open');
  let sequence = 0;
  const pending = new Map();
  socket.addEventListener('message', event => {
    const message = JSON.parse(event.data);
    if (!pending.has(message.id)) return;
    const { resolve, reject } = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) reject(new Error(message.error.message));
    else resolve(message.result);
  });
  const call = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++sequence;
    const timer = setTimeout(() => {
      pending.delete(id);
      reject(new Error('Chromium command timed out: ' + method));
    }, 45000);
    pending.set(id, {
      resolve(value) { clearTimeout(timer); resolve(value); },
      reject(error) { clearTimeout(timer); reject(error); }
    });
    socket.send(JSON.stringify({ id, method, params }));
  });
  async function run(fn, ...args) {
    const result = await call('Runtime.evaluate', {
      expression: '(' + fn + ')(...'+ JSON.stringify(args) + ')',
      awaitPromise: true, returnByValue: true
    });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text);
    return result.result.value;
  }
  const query = selector => run(selector => Boolean(document.querySelector(selector)), selector);
  const click = selector => run(selector => {
    const target = document.querySelector(selector);
    if (!target) throw new Error('Missing ' + selector);
    target.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  }, selector);
  const button = text => run(text => {
    const target = [...document.querySelectorAll('button')].find(item => item.offsetWidth && item.textContent.trim() === text);
    if (!target) throw new Error('Missing button ' + text);
    target.click();
  }, text);
  const change = (selector, value, event = 'change') => run((selector, value, event) => {
    const target = document.querySelector(selector);
    if (!target) throw new Error('Missing ' + selector);
    target.value = value;
    target.dispatchEvent(new Event(event, { bubbles: true }));
  }, selector, value, event);
  const persisted = (awaitFn = () => true) => eventually(async () => {
    const saved = await run(async () => {
      const { openWorkspace } = await import('/web/state.js');
      return (await openWorkspace()).state;
    });
    return awaitFn(saved) ? saved : false;
  }, 'workspace save');
  const current = saved => saved.maps.find(item => item.id === saved.activeId);

  await call('Network.enable');
  await call('Network.setBlockedURLs', { urls: ['https://*'] });
  await call('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await call('Page.navigate', { url: origin });
  await eventually(() => query('.workspace[aria-busy=false]'), 'workspace startup');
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
  await resize(390);
  await click('#start-search');
  assert.ok(await run(() => document.querySelector('#territory-search').offsetWidth && document.querySelector('#map-canvas').offsetWidth));
  await change('#territory-search', 'Spain', 'input');
  await captureLayout('finder');
  await click('#territory-list [data-territory="ES"]');
  assert.ok(await splitVisible());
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
  await call('Page.reload', { ignoreCache: true });
  await eventually(() => query('.workspace[aria-busy=false]'), 'desktop after mobile workflow');
  const denseLegend = await run(async () => {
    const {createMap} = await import('/web/map.js');
    const {defaults} = await import('/web/state.js');
    const {buildMapExport} = await import('/web/export.js');
    const geography = await (await fetch('/data/geography.json')).json();
    const container = document.createElement('div');
    container.className = 'map-canvas';
    container.style.cssText = 'position:fixed;left:-10000px;top:0;width:800px;height:600px';
    document.body.append(container);
    try {
      let selected;
      const map = createMap(container,{geography,onSelect:id=>{selected=id;}});
      const parties = new Map(geography.countries.map(({id})=>[id,{
        id, country:id, abbreviation:'Party '+id, nativeName:'Fixture '+id, color:'#ad3146'
      }]));
      const config = {mode:'national', selections:Object.fromEntries([...parties.keys()].map(id=>[id,id])),
        settings:{...defaults,legend:true,logos:false,legendCountryStyle:'flag-name'}};
      const results = [];
      for (const placement of ['right','left','bottom']) {
        config.settings.legendPlacement = placement;
        map.render({config,parties});
        const panel = container.querySelector('.map-key');
        const list = panel.querySelector('.map-key-list');
        const input = panel.querySelector('input');
        const count = list.querySelectorAll('button').length;
        const readable = count > 180 && list.scrollHeight > list.clientHeight && list.clientHeight > 50 &&
          list.scrollWidth <= list.clientWidth && parseFloat(getComputedStyle(list.querySelector('button')).fontSize) >= 13;
        input.value = 'Fixture DE';
        input.dispatchEvent(new Event('input'));
        const matches = list.querySelectorAll('button:not([hidden])');
        matches[0].click();
        const toggle = panel.querySelector('button');
        toggle.click();
        const blob = await buildMapExport(map.svg,{format:'svg',width:1920,height:1080});
        const vector = new DOMParser().parseFromString(await blob.text(),'image/svg+xml');
        const key = vector.querySelector('[aria-label="Map legend"]');
        results.push(readable && selected === 'DE' && matches.length === 1 && list.hidden &&
          !key.hasAttribute('display') && key.querySelectorAll('.legend-item').length === count);
        toggle.click();
        input.value = '';
        input.dispatchEvent(new Event('input'));
      }
      return results;
    } finally { container.remove(); }
  });
  assert.deepEqual(denseLegend,[true,true,true]);
  const smallLogos = await run(async () => {
    const {createMap} = await import('/web/map.js');
    const {defaults} = await import('/web/state.js');
    const {settleLogoTreatments} = await import('/web/logo-style.js');
    const container = document.createElement('div');
    container.style.cssText = 'position:fixed;left:-10000px;top:0;width:800px;height:600px';
    document.body.append(container);
    try {
      const geography = await (await fetch('/data/geography.json')).json();
      let updates = 0;
      const map = createMap(container,{geography,onViewChange:() => updates++});
      const results = [];
      for (const width of [40, 120]) {
        const logo = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
          `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} 40"><rect width="${width}" height="40" fill="white"/></svg>`);
        const party = {id:'fixture',country:'LU',nativeName:'Fixture',color:'#123456',status:'active',logo};
        map.render({config:{mode:'national', selections:{LU:party.id}, settings:{...defaults}}, parties:new Map([[party.id,party]])});
        await settleLogoTreatments(map.svg);
        const marker = map.svg.querySelector('[data-map-label="LU"]');
        const shape = map.svg.querySelector('[data-geometry-id="LU"] .territory-shape');
        const image = marker.querySelector('image');
        const observer = new MutationObserver(() => {});
        observer.observe(marker, {attributes:true});
        map.setView({zoom:2,x:-map.svg.viewBox.baseVal.width/2});
        if ([...map.svg.querySelectorAll('use')].some(copy => copy.getAttribute('display') !== 'none'))
          throw new Error('Offscreen world copies should not paint');
        map.setView({zoom:2,x:0});
        if (!map.svg.querySelector('use[display="inline"]')) throw new Error('World copy missing after crossing the seam');
        const writes = observer.takeRecords().length;
        observer.disconnect();
        const rect = map.svg.getBoundingClientRect();
        updates = 0;
        for (let i=0; i<5; i++) map.svg.dispatchEvent(new WheelEvent('wheel', {
          clientX:rect.left+rect.width/2, clientY:rect.top+rect.height/2, deltaY:-10,
        }));
        await new Promise(requestAnimationFrame);
        if (updates !== 1 || map.getView().zoom <= 2) throw new Error('Wheel events should share one layout per frame');
        map.focusTerritory('LU');
        map.zoomBy(100);
        const transform = shape.getCTM().inverse().multiply(image.getCTM());
        const box = image.getBBox();
        const fits = [0,1].every(i => [0,1].every(j => shape.isPointInFill(
          new DOMPoint(box.x+i*box.width,box.y+j*box.height).matrixTransform(transform))));
        results.push({fits,writes,pixels:Math.max(box.width, box.height)*Math.hypot(image.getCTM().a,image.getCTM().b)});
        map.resetView();
        for (const region of ['world','europe']) {
          map.render({config:{mode:'national', selections:{GI:party.id}, settings:{...defaults,region}},
            parties:new Map([[party.id,{...party,country:'GI'}]])});
          await settleLogoTreatments(map.svg);
          const land = map.svg.querySelector('[data-geometry-id="GI"] .territory-shape');
          const mark = map.svg.querySelector('[data-map-label="GI"] image');
          const dot = map.svg.querySelector('[data-territory="GI"][role="button"] .territory-dot');
          if (!land || !dot || !mark?.closest('g[clip-path]')) throw new Error('Missing Gibraltar land, dot or fitted logo');
          const bounds = mark.getBBox();
          const span = () => bounds.width*Math.hypot(mark.getCTM().a,mark.getCTM().b);
          map.focusTerritory('GI');
          map.zoomBy(100);
          const detail = span();
          const matrix = land.getCTM().inverse().multiply(mark.getCTM());
          for (const i of [0,1]) for (const j of [0,1]) {
            const corner = new DOMPoint(bounds.x+i*bounds.width,bounds.y+j*bounds.height).matrixTransform(matrix);
            if (!land.isPointInFill(corner)) throw new Error('Gibraltar logo exceeds its '+region+' outline');
          }
          map.resetView();
          if (!(span()>0 && span()<1 && detail>90*span())) throw new Error('Gibraltar logo should shrink with the map');
        }
      }
      return results;
    } finally { container.remove(); }
  });
  assert.ok(smallLogos.every(item => item.fits && item.pixels >= 48 && !item.writes), JSON.stringify(smallLogos));
  const logoRendering = await run(async () => {
    const {createMap}=await import('/web/map.js');
    const {defaults}=await import('/web/state.js');
    const {settleLogoTreatments}=await import('/web/logo-style.js');
    const {mapSvgArtwork}=await import('/web/logo-style.js');
    const {buildMapExport}=await import('/web/export.js');
    const source='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 20"><rect width="40" height="20" fill="white"/><path fill="#c62828" d="M4 4H18V16H4Z"/><path fill="#00aa3c" d="M22 4H36V16H22Z"/></svg>';
    const uri='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(source);
    const party={id:'fixture',country:'DE',nativeName:'Logo fixture',color:'#c62828',status:'active',logo:uri};
    const container=document.createElement('div');container.style.cssText='position:fixed;left:-10000px;top:0;width:800px;height:600px';document.body.append(container);
    try {
      const geography=await(await fetch('/data/geography.json')).json();
      const map=createMap(container,{geography});
      map.render({config:{mode:'national',selections:{DE:party.id},settings:{...defaults,legend:false,region:'europe'}},parties:new Map([[party.id,party]])});
      await settleLogoTreatments(map.svg);
      const marker=map.svg.querySelector('[data-map-label="DE"]');
      const image=marker.querySelector('image');
      const logoSpan = () => {
        const matrix = image.getScreenCTM();
        return image.getBBox().width * Math.hypot(matrix.a,matrix.b);
      };
      const initialWidth = logoSpan();
      const {e:cx,f:cy} = marker.transform.baseVal.consolidate().matrix;
      const frame = map.svg.viewBox.baseVal;
      const screen = map.svg.getBoundingClientRect();
      let previousWidth = initialWidth;
      for (const zoom of [2,3,4,5,6,8,10,12,14,16,20,24,32,48,64,96]) {
        map.setView({zoom,x:frame.width/2-zoom*cx,y:frame.height/2-zoom*cy});
        const width = logoSpan();
        if (width < previousWidth-1) throw new Error('Centered logo shrank at '+zoom+'x from '+previousWidth+' to '+width);
        previousWidth = width;
      }
      const zoomRatio = previousWidth / initialWidth;
      // Pan far enough to take the original anchor entirely offscreen while still inland.
      for (const dx of [0, frame.width*.65]) {
        map.setView({zoom:96,x:frame.width/2-96*cx+dx,y:frame.height/2-96*cy});
        const box = image.getBoundingClientRect();
        if (box.width < screen.width*.9 || box.left < screen.left || box.right > screen.right ||
            box.top < screen.top || box.bottom > screen.bottom ||
            Math.abs(box.left+box.width/2-screen.left-screen.width/2)>1 ||
            Math.abs(box.top+box.height/2-screen.top-screen.height/2)>1) {
          throw new Error('Logo should fill and center within the visible interior: '+JSON.stringify({box,screen,dx}));
        }
      }
      map.resetView();
      const resetRatio = logoSpan() / initialWidth;
      const art=new DOMParser().parseFromString(decodeURIComponent(image.getAttribute('href').split(',').slice(1).join(',')),'image/svg+xml');
      const exported=await buildMapExport(map.svg,{format:'svg',width:3840,height:2160});
      const vector=await exported.text();
      const badge = {...party, logo:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#c62828"/><circle cx="20" cy="20" r="8" fill="#ffffff"/></svg>')};
      map.render({config:{mode:'national',selections:{DE:party.id},settings:{...defaults,region:'europe'}},parties:new Map([[party.id,badge]])});
      const badgeExport=await buildMapExport(map.svg,{format:'svg',width:1440,height:900});
      const outlined=(await badgeExport.text()).includes('feMorphology');
      // SPAP's gold field needs an edge, but the separate black wordmark
      // below it should cover the same area as the unfiltered lettering.
      const logos = await (await fetch('/data/logo-index.json')).json();
      const spap = {...party, color:'#E1A95F', logo:logos['eg-spap'].logo};
      map.render({config:{mode:'national',selections:{DE:party.id},settings:{...defaults,region:'europe'}},parties:new Map([[party.id,spap]])});
      await settleLogoTreatments(map.svg);
      const mark = map.svg.querySelector('[data-map-label="DE"] image').parentNode.cloneNode(true);
      mark.removeAttribute('transform');
      const size = Number(mark.querySelector('image').getAttribute('width'));
      async function coverage(mark) {
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="421" height="421" viewBox="${-size/2} ${-size/2} ${size} ${size}">${new XMLSerializer().serializeToString(mark)}</svg>`;
        const image = new Image();
        image.src = 'data:image/svg+xml,' + encodeURIComponent(svg);
        await image.decode();
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 421;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(image,0,0);
        const area = (y,h) => ctx.getImageData(0,y,421,h).data.reduce((sum,v,i)=>sum+(i%4===3?v:0),0);
        return [area(30,300),area(388,33)];
      }
      const [field, text] = await coverage(mark);
      mark.querySelector('image').removeAttribute('filter');
      const [plainField, plainText] = await coverage(mark);
      for (const [id,color] of [['us-gop','#E81B23'],['ao-mpla','#F0001C']]) {
        const candidate = {...party,id,color,logo:logos[id].logo};
        map.render({config:{mode:'national',selections:{DE:id},settings:{...defaults,region:'europe'}},parties:new Map([[id,candidate]])});
        await settleLogoTreatments(map.svg);
        const logo = map.svg.querySelector('[data-map-label="DE"] image').parentNode.cloneNode(true);
        logo.removeAttribute('transform');
        const [rimmed] = await coverage(logo);
        logo.querySelector('image').removeAttribute('filter');
        const [plain] = await coverage(logo);
        if (rimmed <= plain * 1.02) throw new Error(`${id} missing visible rim: ${rimmed} vs ${plain}`);
      }
      const orange=new DOMParser().parseFromString(mapSvgArtwork('<svg xmlns="http://www.w3.org/2000/svg"><path fill="#ed4c24" d="M0 0H10V10Z"/></svg>','#c90018'),'image/svg+xml');
      const jcp=new DOMParser().parseFromString(mapSvgArtwork('<svg xmlns="http://www.w3.org/2000/svg"><g><path d="M0 0H10V10Z"/></g><path fill="#e6232a" d="M10 0H20V10Z"/></svg>','#db001c'),'image/svg+xml');
      const sdBadge=new DOMParser().parseFromString(mapSvgArtwork('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect x="6" y="6" width="108" height="108" rx="22" fill="#EA580C" stroke="#ffffff" stroke-width="4"/><text x="60" y="60" fill="#ffffff">SD</text></svg>','#EA580C'),'image/svg+xml');
      const missing = { ...party, abbreviation: 'Fixture', logo: '/data/logos/missing-fixture.svg' };
      map.render({config:{mode:'national',selections:{DE:party.id},settings:{...defaults,region:'europe'}},parties:new Map([[party.id,missing]])});
      await settleLogoTreatments(map.svg);
      const fallbackMarker = map.svg.querySelector('[data-map-label="DE"]');
      return {zoomRatio,resetRatio,outlined,field,text,plainField,plainText,backgrounds:marker.querySelectorAll('[data-logo-background]').length,whiteFrames:art.querySelectorAll('rect').length,nearColorInk:orange.querySelector('path').getAttribute('fill'),
        jcpRootFill:jcp.documentElement.getAttribute('fill'),jcpEmblemFill:jcp.querySelectorAll('path')[1].getAttribute('fill'),
        sdRectFill:sdBadge.querySelector('rect').getAttribute('fill'),sdTextFill:sdBadge.querySelector('text').getAttribute('fill'),
        colors:[...art.querySelectorAll('path')].map(path=>path.getAttribute('fill')),
        width:Number(image.getAttribute('width')),noDuplicateAbbreviation:!marker.querySelector('text'),
        sourcePreserved:source.includes('fill="#c62828"'),vectorLogo:vector.includes('data:image/svg+xml'),
        missingFallback: !fallbackMarker.querySelector('image') && fallbackMarker.querySelector('text')?.textContent};
    } finally {container.remove();}
  });
  assert.equal(logoRendering.backgrounds,0);
  assert.ok(logoRendering.zoomRatio > 1);
  assert.equal(logoRendering.resetRatio, 1);
  assert.ok(logoRendering.field > logoRendering.plainField, 'SPAP retains an edge around its gold field');
  assert.ok(logoRendering.plainText > 0 && Math.abs(logoRendering.text / logoRendering.plainText - 1) < 0.05,
    'SPAP lettering stays thin');
  assert.ok(logoRendering.outlined,'The export retains a contrasting edge around a badge that matches its territory.');
  assert.equal(logoRendering.whiteFrames,0);
  assert.deepEqual(logoRendering.colors,['#ffffff','#00aa3c']);
  assert.equal(logoRendering.nearColorInk,'#ffffff');
  assert.equal(logoRendering.jcpRootFill,'#ffffff');
  assert.equal(logoRendering.jcpEmblemFill,'#ffffff');
  assert.equal(logoRendering.sdRectFill,'none');
  assert.equal(logoRendering.sdTextFill,'#000000');
  assert.ok(logoRendering.width>24,'National logos should fit the territory rather than use a tiny badge.');
  assert.ok(logoRendering.noDuplicateAbbreviation&&logoRendering.sourcePreserved&&logoRendering.vectorLogo);
  assert.equal(logoRendering.missingFallback, 'Fixture');

  const failedArtwork = await run(async () => {
    const index = await (await fetch('/data/logo-index.json')).json();
    const failed = [];
    for (const [id, entry] of Object.entries(index)) {
      if (!entry.evidence?.startsWith('Wikimedia Commons · ') &&
          !(entry.sourceMedia && entry.originalSha256 && entry.logoSource)) continue;
      const image = new Image();
      image.src = entry.logo;
      try {
        await image.decode();
        if (!image.naturalWidth || !image.naturalHeight) failed.push(id);
      } catch {
        failed.push(id);
      }
    }
    return failed;
  });
  assert.deepEqual(failedArtwork, [], 'Bundled source artwork should decode offline');

  const flagRendering = await run(async () => {
    const { logoPresentation } = await import('/web/logo-style.js');
    const { sanitizeLogoSVG } = await import('/web/svg-sanitize.js');
    const index = await (await fetch('/data/logo-index.json')).json();
    const source = index['sy-hts'].logo;
    const original = sanitizeLogoSVG(await (await fetch(source)).text());
    const presentation = await logoPresentation(source, '#1E6B3A');
    const artwork = decodeURIComponent(presentation.source.slice(presentation.source.indexOf(',') + 1));
    const parser = new DOMParser();
    const originalSvg = parser.parseFromString(original, 'image/svg+xml');
    const displaySvg = parser.parseFromString(artwork, 'image/svg+xml');
    const paint = doc => [...doc.querySelectorAll('rect,circle,path')].map(node =>
      [node.getAttribute('fill'), node.getAttribute('stroke')]);
    return JSON.stringify(paint(displaySvg)) === JSON.stringify(paint(originalSvg));
  });
  assert.ok(flagRendering, 'The Syria HTS flag should preserve its field, stripe and emblem colors.');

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
  for (const id of ['epm-gb-slab', 'epm-gb-wlab', 'epm-gb-lpni', 'gb-labour-co-operative']) {
    assert.ok(!await query(`[data-party-choice="${id}"]`));
  }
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
  await click('[data-party-detail="de-org-732"]');
  assert.match(await run(() => document.querySelector('.pm-party-details').textContent), /Trotskyism; Revolutionary socialism \(inherited from IRL\)/);
  assert.match(await run(() => document.querySelector('.pm-party-details').textContent), /IRL: Trotskyist · CWI-derived/);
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
  assert.equal(await run(() => document.querySelectorAll('#map-canvas [data-map-label="FR-64"], #map-canvas [data-map-label="ES-PV"]').length), 1);
  await click('#undo');
  await click('#undo');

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
  assert.equal(ht.selections.BR, 'int-hizb-ut-tahrir');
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
      await button('Defunct');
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
  await new Promise(resolve => server.close(resolve));
  server = makeServer();
  server.listen(localPort, '127.0.0.1');
  await once(server, 'listening');
  await call('Page.reload', { ignoreCache: true });
  await eventually(() => query('.workspace[aria-busy=false]'), 'workspace reload');
  await click('[data-territory="SE"]');
  await change('input[aria-label="Search parties"]', 'Test local party', 'input');
  assert.ok(await query('[data-party-choice="' + id + '"]'));
  const saved = await persisted(data => current(data).selections.ES === 'es-pce');
  assert.equal(current(saved).mode, 'regional');

  await click('[data-party-choice="' + id + '"]');
  await persisted(data => current(data).selections.SE === id);
  await run(() => document.getElementById('open-export').click());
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
  assert.equal(current(linked).settings.colourMode,'ep');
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

  await run(() => {
    const put = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function () {
      IDBObjectStore.prototype.put = put;
      throw new DOMException('Test quota exceeded', 'QuotaExceededError');
    };
    document.getElementById('theme').click();
  });
  await eventually(() => query('#retry-save:not([hidden])'), 'failed save recovery');
  await click('#retry-save');
  await persisted(data => data.theme !== linked.theme);
  assert.ok(await query('#retry-save[hidden]'));
  await click('#theme');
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
} finally {
  socket?.close();
  browser.kill();
  server.close();
  const resolvedProfile = await realpath(profile);
  if (dirname(resolvedProfile) === temp) {
    await rm(resolvedProfile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }).catch(() => {});
  }
}
