import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync } from 'node:fs';
import { preferredLogo, logoBackground, logoPixelTone, contrastingInk, mapRasterArtwork } from '../web/logo-style.js';
import { interiorLogoPlacement, interiorGroupPlacement, interiorOrientedPlacement, logoBoundary, visibleLogoPlacement } from '../web/logo-placement.js';
import { sanitizedSvgBytes, chooseCommonsImage } from '../scripts/logos.mjs';
import { readData } from '../scripts/shared.mjs';

test('all indexed local logo files can be bundled for offline use', () => {
  const index = readData('logo-index');
  const missing = new Set();
  for (const entry of Object.values(index)) {
    const variants = (entry.logoVariants ?? []).map(variant => typeof variant === 'string' ? variant : variant.src);
    for (const path of [entry.logo, entry.mapLogo, entry.mapLogoBase, ...variants]) {
      if (path?.startsWith('/data/logos/') && !existsSync(new URL('..' + path, import.meta.url))) missing.add(path);
    }
  }
  assert.deepEqual([...missing], []);
});

test('SVG variants are preferred while explicit logo choices remain authoritative', () => {
  const party = { logo:'/data/logos/logo.png', logoSettings:{variants:[{src:'/data/logos/vector.svg'}]} };
  assert.equal(preferredLogo(party),'/data/logos/vector.svg');
  assert.equal(preferredLogo({...party,pinned:true}),party.logo);
  assert.equal(preferredLogo({...party,logoSettings:{...party.logoSettings,variant:party.logo}}),party.logo);
  assert.equal(chooseCommonsImage({mime:'image/svg+xml',size:500,width:2000,height:2000,
    url:'https://upload.wikimedia.org/logo.svg',thumburl:'https://upload.wikimedia.org/logo.png'}).url.href,'https://upload.wikimedia.org/logo.svg');
});

test('party-colored backgrounds are the default and manual backgrounds are preserved', () => {
  const party = {id:'test',color:'#c62828'};
  assert.equal(logoBackground(party),party.color);
  assert.equal(logoBackground({...party,logoSettings:{transparent:true}}),null);
  assert.equal(logoBackground({...party,logoSettings:{transparent:false,background:'#123456'}}),'#123456');
  assert.equal(logoBackground({...party,logoSettings:{backgroundMode:'party',background:'#123456'}}),party.color);
  assert.equal(contrastingInk('#c62828'),'#ffffff');
  assert.equal(contrastingInk('#ffde00'),'#000000');
});

test('automatic contrast changes same-color transparent artwork without flattening multicolor or opaque logos', () => {
  const pixels = (first,second=first) => new Uint8ClampedArray([...first,255,...second,255,0,0,0,0,0,0,0,0]);
  assert.equal(logoPixelTone(pixels([198,40,40]),'#c62828'),'white');
  assert.equal(logoPixelTone(pixels([255,222,0]),'#ffde00'),'black');
  assert.equal(logoPixelTone(pixels([170,0,0]),'#00569c'),'white');
  assert.equal(logoPixelTone(pixels([170,0,0]),'#ffde00'),'black');
  assert.equal(logoPixelTone(pixels([255,255,255]),'#c62828'),'original');
  assert.equal(logoPixelTone(pixels([0,0,0]),'#ffde00'),'original');
  assert.equal(logoPixelTone(pixels([198,40,40],[0,0,255]),'#c62828'),'original');
  assert.equal(logoPixelTone(new Uint8ClampedArray([198,40,40,255]),'#c62828'),'original');
});

test('downloaded SVGs retain vector paths and static colors while unsafe content is removed', () => {
  const source = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><style>.brand {fill:#c62828}</style><script>alert(1)</script><path class="brand" d="M0 0H20V20Z" onload="alert(1)"/><use href="https://example.test/evil.svg#x"/></svg>';
  const clean = sanitizedSvgBytes(Buffer.from(source)).toString();
  assert.match(clean,/<path/);
  assert.match(clean,/fill="#c62828"/);
  assert.doesNotMatch(clean,/script|onload|example.test|<style/);
  assert.throws(()=>sanitizedSvgBytes(Buffer.from('<!DOCTYPE svg><svg/>')),/XML declarations/);
  assert.throws(()=>sanitizedSvgBytes(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><image href="x"/></svg>')),/raster images/);
  assert.throws(()=>sanitizedSvgBytes(Buffer.from('<svg><path></svg>')),/Invalid SVG/);
});

test('raster map derivatives remove white background and retain other logo colors', () => {
  const white=[255,255,255,255],red=[198,40,40,255],green=[0,170,60,255];
  const pixels=new Uint8ClampedArray([...white,...white,...white,...white,...red,...green,...white,...white,...white]);
  const result=mapRasterArtwork(pixels,3,3,'#c62828');
  assert.equal(result[3],0);
  assert.deepEqual([...result.slice(16,20)],[255,255,255,255]);
  assert.deepEqual([...result.slice(20,24)],green);
  assert.deepEqual([...pixels.slice(0,4)],white);
});

test('soft white edges keep gray lettering and clear distant paper in auto mode', () => {
  const pixels = new Uint8ClampedArray(11*11*4).fill(255);
  const gray = [120,120,120,255];
  for (const i of [49,59,61,71]) pixels.set([180,180,180,255],i*4);
  pixels.set(gray,60*4);
  const result = mapRasterArtwork(pixels,11,11,'#00796B');
  assert.deepEqual([...result.slice(240,244)],gray);
  assert.equal(result[48*4+3],255);
  assert.equal(result[3],0);
  assert.equal(mapRasterArtwork(pixels,11,11,'#00796B','white')[240],255);
});

test('background removal leaves enclosed white artwork intact', () => {
  const white = [255, 255, 255, 255], blue = [0, 0, 200, 255];
  const pixels = Array.from({ length: 25 }, (_, index) =>
    [6, 7, 8, 11, 13, 16, 17, 18].includes(index) ? blue : white).flat();
  const result = mapRasterArtwork(new Uint8ClampedArray(pixels), 5, 5, '#ab1234');
  assert.equal(result[3], 0);
  assert.deepEqual([...result.slice(48, 52)], white);
  const black = [0,0,0,255];
  pixels.splice(6*4,4,...black);
  const badge = mapRasterArtwork(new Uint8ClampedArray(pixels),5,5,'#ab1234');
  assert.deepEqual([...badge.slice(24,28)],black);
});

test('automatic raster treatment preserves a white field with an edge-to-edge stripe', () => {
  const white = [255, 255, 255, 255], green = [53, 126, 119, 255], dark = [26, 26, 26, 255];
  const pixels = new Uint8ClampedArray(Array.from({ length: 60 }, (_, index) => {
    if (index === 27) return dark;
    return index >= 20 && index < 40 ? green : white;
  }).flat());
  assert.deepEqual(mapRasterArtwork(pixels, 10, 6, '#1e6b3a'), pixels);
});

test('transparent corners do not hide a flat raster tile background', () => {
  const clear = [0, 0, 0, 0], white = [255, 255, 255, 255], blue = [0, 0, 200, 255];
  const pixels = Array.from({ length: 49 }, (_, index) =>
    [0, 6, 42, 48].includes(index) ? clear : index === 24 ? blue : white).flat();
  const result = mapRasterArtwork(new Uint8ClampedArray(pixels), 7, 7, '#abcdef');
  assert.equal(result[7], 0);
  assert.equal(result[24 * 4 + 3], 255);
});

test('auto contrast preserves party-colored badge backgrounds when contrasting internal elements exist', () => {
  const clear=[0,0,0,0], red=[183,28,28,255], white=[255,255,255,255], yellow=[254,201,61,255];
  const pixels=new Uint8ClampedArray([...clear,...red,...clear,...red,...white,...red,...clear,...red,...clear]);
  const result=mapRasterArtwork(pixels,3,3,'#b71c1c');
  // Red badge pixels must NOT turn white and swallow the white center element
  assert.deepEqual([...result.slice(4,8)], red);
  assert.deepEqual([...result.slice(16,20)], white);

  // Multicolor red + yellow logo (e.g. KP Denmark) on red background stays as-is
  const multi=new Uint8ClampedArray([...clear,...red,...clear,...red,...yellow,...red,...clear,...red,...clear]);
  const multiResult=mapRasterArtwork(multi,3,3,'#b71c1c');
  assert.deepEqual([...multiResult.slice(4,8)], red);
  assert.deepEqual([...multiResult.slice(16,20)], yellow);
});

test('auto preserves white petals and a colored center on light land while single-color marks still adapt', () => {
  const clear = [0,0,0,0], white = [255,255,255,255], orange = [235,148,40,255];
  const mark = (petal, center) => new Uint8ClampedArray([
    ...clear, ...petal, ...clear,
    ...petal, ...center, ...petal,
    ...clear, ...petal, ...clear,
  ]);
  const flower = mark(white, orange);
  const black = [0,0,0,255];
  assert.deepEqual(mapRasterArtwork(flower, 3, 3, '#FFA500'), flower);
  assert.deepEqual(mapRasterArtwork(mark(white, white), 3, 3, '#FFA500'), mark(black, black));
  assert.deepEqual(mapRasterArtwork(flower, 3, 3, '#FFA500', 'black'), mark(black, black));
});

test('auto contrast recolors background-clashing logos paired with anti-ink neutral text (e.g. JCP)', () => {
  const clear=[0,0,0,0], jcpRed=[230,35,42,255], black=[0,0,0,255], white=[255,255,255,255];
  const pixels=new Uint8ClampedArray([...clear,...jcpRed,...clear,...jcpRed,...black,...jcpRed,...clear,...black,...clear]);
  assert.equal(logoPixelTone(pixels,'#DB001C'),'white');
  const result=mapRasterArtwork(pixels,3,3,'#DB001C');
  assert.deepEqual([...result.slice(4,8)], white);
  assert.deepEqual([...result.slice(16,20)], white);

  // White-on-orange badge (e.g. Solidariedade #EA580C) must NOT turn into a solid black box
  const orange=[234,88,12,255];
  const badgePixels=new Uint8ClampedArray([...clear,...orange,...clear,...orange,...white,...orange,...clear,...orange,...clear]);
  assert.equal(logoPixelTone(badgePixels,'#EA580C'),'original');
  const badgeResult=mapRasterArtwork(badgePixels,3,3,'#EA580C');
  assert.deepEqual([...badgeResult.slice(4,8)], orange);
  assert.deepEqual([...badgeResult.slice(16,20)], white);
});

test('territory logo anchors favor the principal landmass and avoid holes', () => {
  const square=[[0,0],[100,0],[100,100],[0,100]];
  const placement=interiorLogoPlacement([square],[-50,-50]);
  assert.ok(Math.abs(placement.x-50)<1 && Math.abs(placement.y-50)<1);
  assert.ok(placement.radius>49);
  const hole=[[40,40],[60,40],[60,60],[40,60]];
  const inland=interiorLogoPlacement([square,hole],[50,50]);
  assert.ok(inland.radius>0);
  assert.ok(inland.x<40||inland.x>60||inland.y<40||inland.y>60);
});

test('contiguous multi-region logo anchors center on the combined area across shared edges', () => {
  const left=[[[0,0],[50,0],[50,100],[0,100]]];
  const right=[[[50,0],[100,0],[100,100],[50,100]]];
  const outer=[[0,0,50,0],[50,0,100,0],[100,0,100,100],[100,100,50,100],[50,100,0,100],[0,100,0,0]];
  const placement=interiorGroupPlacement([left,right],outer,[25,50]);
  assert.ok(Math.abs(placement.x-50)<1 && Math.abs(placement.y-50)<1, `Expected center near (50,50), got (${placement.x},${placement.y})`);
  assert.ok(placement.radius>49, `Expected combined radius > 49, got ${placement.radius}`);
});

test('partial territories center the largest fitting mark within the visible strip', () => {
  const land = logoBoundary([[[0,0],[100,0],[100,100],[0,100]]]);
  const strip = {left:80,right:180,top:10,bottom:90};
  assert.deepEqual(visibleLogoPlacement(land,strip,1), {x:90,y:50,width:20,height:20,angle:0});
  assert.deepEqual(visibleLogoPlacement(land,strip,4,true), {x:90,y:50,width:80,height:20,angle:-90});
  assert.equal(visibleLogoPlacement(land,{...strip,left:101},1), null);
});

test('visible artwork stays inside diagonal coastlines and follows the largest visible island', () => {
  const land = logoBoundary([[[0,0],[100,0],[0,100]],[[110,20],[140,20],[140,50],[110,50]]]);
  const frame = {left:20,right:160,top:0,bottom:100};
  const fit = visibleLogoPlacement(land,frame,1);
  assert.ok(fit.width>39 && fit.x+fit.y+fit.width<=100 && fit.x-fit.width/2>=20);
  const island = visibleLogoPlacement(land,{...frame,left:80},1);
  assert.ok(Math.abs(island.x-125)<.3 && Math.abs(island.y-35)<.3 && island.width>29);
  const sliver = visibleLogoPlacement(land,{left:70,top:29,right:100,bottom:100},1);
  assert.ok(sliver.width>0 && sliver.x+sliver.y+sliver.width<=100);
});

test('wide logos rotate inside tall territories and stay upright inside wide territories', () => {
  const tall = [[[[0,0],[40,0],[40,160],[0,160]]]];
  const wide = [[[[0,0],[160,0],[160,40],[0,40]]]];
  const inTall = interiorOrientedPlacement(tall, null, 3.2, [20, 80]);
  assert.equal(inTall.angle, -90);
  assert.ok(inTall.width > 100, `Expected rotated wide logo width > 100, got ${inTall.width}`);
  assert.ok(inTall.height <= 40, `Expected rotated wide logo height <= 40, got ${inTall.height}`);

  const inWide = interiorOrientedPlacement(wide, null, 3.2, [80, 20]);
  assert.equal(inWide.angle, 0);
  assert.ok(inWide.width > 100, `Expected upright wide logo width > 100, got ${inWide.width}`);
  assert.ok(inWide.height <= 40, `Expected upright wide logo height <= 40, got ${inWide.height}`);
});

test('auto contrast recolors multi-shade low-contrast logos against same-family backgrounds (e.g. ECP)', () => {
  const darkRed = [116, 0, 0, 255];   // #740000
  const brightRed = [255, 0, 0, 255]; // #ff0000
  const clear = [0, 0, 0, 0];
  const pixels = new Uint8ClampedArray([...clear, ...darkRed, ...brightRed, ...clear]);
  const out = mapRasterArtwork(pixels, 2, 2, '#B71C1C');
  assert.deepEqual([...out.slice(4, 8)], [255, 255, 255, 255]);
  assert.deepEqual([...out.slice(8, 12)], [255, 255, 255, 255]);
});
