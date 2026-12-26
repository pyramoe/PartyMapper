// Legend, logo and flag rendering checks. They use their own maps, so they run
// independently of the editing workflow in browser.mjs.
import assert from 'node:assert/strict';
import { withPage } from './browser-harness.mjs';

await withPage(async ({ run, click, query }) => {
  const ep = '[data-colour-choice="ep"]';
  for (const region of ['world', 'europe', 'mena']) {
    await click(`[data-region-choice="${region}"]`);
    assert.equal(await query(ep + ':not([hidden])'), region === 'europe');
    await click('#open-settings');
    assert.equal(await query('#setting-colourMode option[value="ep"]'), region === 'europe');
    await click('#settings-dialog [data-close]');
    if (region === 'europe') {
      await click(ep);
      assert.ok(await query(ep + '[aria-pressed="true"]'));
    } else {
      assert.ok(await query('[data-colour-choice="party"][aria-pressed="true"]'));
    }
  }
  for (const [view, id] of [['africa', 'ZA'], ['asia', 'JP'], ['oceania', 'FJ'], ['mena', 'ET']]) {
    await click(`[data-region-choice="${view}"]`);
    for (const root of ['#territory-list', '.political-map']) {
      assert.ok(await query(`${root} [data-territory="${id}"]`), view + ' includes ' + id);
      assert.ok(!await query(`${root} [data-territory="US"]`), view + ' excludes US');
    }
    if (view === 'oceania') {
      assert.ok(await run(() => {
        const map = document.querySelector('.political-map');
        const fiji = map.querySelector('[data-territory="FJ"]').getBoundingClientRect();
        return fiji.width > 0 && fiji.width < map.getBoundingClientRect().width / 8;
      }), 'Fiji stays together across the date line');
    }
  }
  await click('[data-region-choice="world"]');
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
      for (const [country,region,logos,countryLabels] of [
        ['GI','world',true,false], ['MC','europe',false,true], ['DE','europe',true,false],
      ]) {
        const party = {id:'text',country,abbreviation:'WWWWWWWW',color:'#123456',status:'active'};
        map.render({config:{mode:'national', selections:{[country]:party.id},
          settings:{...defaults,region,logos,countryLabels,fontSize:40}}, parties:new Map([[party.id,party]])});
        const land = map.svg.querySelector(`[data-geometry-id="${country}"] .territory-shape`);
        const marker = map.svg.querySelector(`[data-map-label="${country}"]`);
        assertFit();
        map.focusTerritory(country);
        map.zoomBy(100);
        assertFit();
        map.resetView();
        function assertFit() {
          const texts = marker.querySelectorAll('text');
          if (texts.length !== (countryLabels ? 2 : 1) || !marker.parentNode.hasAttribute('clip-path'))
            throw new Error('Missing fitted text for '+country);
          for (const text of texts) {
            const box = text.getBBox();
            const matrix = land.getCTM().inverse().multiply(text.getCTM());
            if (!(box.width * matrix.a > 0)) throw new Error('Empty text for '+country);
            for (const i of [0,1]) for (const j of [0,1]) {
              const corner = new DOMPoint(box.x+i*box.width,box.y+j*box.height).matrixTransform(matrix);
              if (!land.isPointInFill(corner)) throw new Error('Text exceeds '+country+' outline');
            }
          }
        }
      }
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
      const nd = (await (await fetch('/data/ppdb.json')).json()).find(row => row.target === 'se-nd');
      const flower = {...party, id:nd.target, country:'SE', color:'#FFA500', logo:nd.logo};
      map.render({config:{mode:'national',selections:{SE:flower.id},settings:{...defaults,region:'europe'}},parties:new Map([[flower.id,flower]])});
      await settleLogoTreatments(map.svg);
      const flowerImage = new Image();
      flowerImage.src = map.svg.querySelector('[data-map-label="SE"] image').getAttribute('href');
      await flowerImage.decode();
      const sample = document.createElement('canvas').getContext('2d');
      sample.drawImage(flowerImage, 0, 0, 100, 100);
      const pixels = sample.getImageData(0, 0, 100, 100).data;
      let petals = 0, center = 0;
      for (let i = 0; i < pixels.length; i += 4) {
        if (pixels[i+3] < 200) continue;
        if (Math.min(pixels[i], pixels[i+1], pixels[i+2]) > 235) petals++;
        if (pixels[i] > 200 && pixels[i+1] > 100 && pixels[i+2] < 100) center++;
      }
      if (petals < 1000 || center < 100) throw new Error('Nationaldemokraterna lost its white petals or orange center');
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
  console.log('Legend, logo and flag rendering passed.');
});
