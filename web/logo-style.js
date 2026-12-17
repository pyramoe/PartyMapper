import { flagIcon } from './flags.js';
import { displayColor } from './state.js';
import { sanitizeLogoSVG } from './svg-sanitize.js';

export const isSvgLogo = source => typeof source === 'string'
  && (/^data:image\/svg\+xml[;,]/i.test(source) || /\.svg$/i.test(source));

export function isMonogram(party) {
  if (party.logoSettings?.variant || party.logo?.startsWith('data:') || party.pinned) return false;
  return /generated|monogram|initials fallback/i.test([party.evidence, party.author, party.source].join(' '));
}

function selectedArtwork(party) {
  if (party.logoSettings?.variant) return party.logoSettings.variant;
  if (isMonogram(party)) return null;
  if (party.logo?.startsWith('data:')) return party.logo;
  if (party.pinned && party.logo) return party.logo;
  const sources = [party.logo, ...(party.logoVariants ?? []).map(row => typeof row === 'string' ? row : row.src),
    ...(party.logoSettings?.variants ?? []).map(row => row.src)].filter(Boolean);
  return sources.find(isSvgLogo) ?? sources[0] ?? null;
}

// These are editorial map symbols, never evidence of a party's official branding.
const administrations = new Set([
  'gg-prc', 'im-council', 'je-council', 'ht-cabinet', 'gt-arevalo', 'to-cabinet',
  'mh-cabinet', 'nr-cabinet', 'lb-salam', 'tn-saied', 'hk-exco', 'mo-executive', 'ir-leadership',
]);
const symbols = {
  crown: 'M8 16l13 9 11-16 11 16 13-9-6 28H14zm7 32h34v6H15z',
  shield: 'M32 6L53 14v16q0 17-21 28Q11 47 11 30V14zm0 10L19 21v9q0 11 13 19V16z',
  council: 'M6 22L32 8l26 14v4H6zm6 8h8v17h-8zm16 0h8v17h-8zm16 0h8v17h-8zM7 50h50v6H7z',
  ballot: 'M13 18l6-6 10 10L46 5l6 6-23 23zM8 31h9l5 6H14v5h36v-5h-9l6-6h9v23H8z',
  leaf: 'M12 46C4 18 32 17 54 8c0 25-6 46-34 40l-7 9-5-4 32-32z',
};
const symbolCache = new Map();

export function governmentSymbol(party) {
  if (!['main-government', 'government'].includes(party.governmentRole) || selectedArtwork(party)) return null;
  if (party.id === 'jo-hashemites' || /monarchy/i.test(party.englishName)) return 'crown';
  if (party.id === 'gw-command') return 'shield';
  if (administrations.has(party.id) || /-(nonpartisan|ind)$/.test(party.id)) return 'flag';
  return party.id === 'pg-greens' ? 'leaf' : 'ballot';
}

function symbolArtwork(party, kind) {
  const color = displayColor(party);
  const key = [kind, party.country, color].join('|');
  if (symbolCache.has(key)) return symbolCache.get(key);
  const flag = kind === 'flag' && typeof document !== 'undefined' && flagIcon(party.country, 0, 0, 150, 100);
  // Inline flags normally stretch into a legend slot. Letterbox them in square markers.
  if (flag) flag.setAttribute('preserveAspectRatio', 'xMidYMid meet');
  const ink = contrastingInk(color);
  const svg = flag ? new XMLSerializer().serializeToString(flag)
    : '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
      '<circle cx="32" cy="32" r="30" fill="' + color + '" stroke="' + ink + '" stroke-width="3"/>' +
      '<path transform="translate(6.4 6.4) scale(.8)" fill="' + ink + '" fill-rule="evenodd" d="' +
      (symbols[kind] ?? symbols.council) + '"/></svg>';
  const source = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  symbolCache.set(key, source);
  return source;
}

export function preferredLogo(party) {
  const artwork = selectedArtwork(party);
  if (artwork) return artwork;
  const kind = governmentSymbol(party);
  return kind ? symbolArtwork(party, kind) : null;
}

export function logoLabel(party) {
  const abbreviation = party.abbreviation || party.englishAbbreviation;
  if (abbreviation) return abbreviation;
  const name = party.nativeName || party.englishName || party.name || party.id || '';
  const words = name.match(/[\p{L}\p{M}\p{N}]+/gu) ?? [];
  if (words.length > 1) return words.slice(0, 6).map(word => [...word][0]).join('').toLocaleUpperCase();
  return [...name].length > 12 ? [...name].slice(0, 10).join('') + '…' : name;
}

export function logoBackgroundMode(settings = {}) {
  if (['party', 'transparent', 'custom'].includes(settings.backgroundMode)) return settings.backgroundMode;
  return settings.transparent === true ? 'transparent' : settings.transparent === false && settings.background ? 'custom' : 'party';
}

export function logoBackground(party) {
  const settings = party.logoSettings ?? {};
  const mode = logoBackgroundMode(settings);
  if (mode === 'transparent') return null;
  return mode === 'custom' && /^#[\da-f]{6}$/i.test(settings.background ?? '') ? settings.background : displayColor(party);
}

function rgb(hex) { return [1,3,5].map(index => Number.parseInt(hex.slice(index,index+2),16)); }
function luminance(color) {
  const linear = color.map(value => value / 255).map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
  return linear[0]*0.2126 + linear[1]*0.7152 + linear[2]*0.0722;
}
function ratio(first, second) {
  const a = luminance(first), b = luminance(second);
  return (Math.max(a,b)+0.05)/(Math.min(a,b)+0.05);
}
export function contrastingInk(background) {
  const color = rgb(background);
  return ratio(color,[0,0,0]) >= ratio(color,[255,255,255]) ? '#000000' : '#ffffff';
}

// Keep the colors of the actual mark in browsing and quiz contexts. Choose
// the backing from the visible pixels, ignoring transparent canvas margins.
export function logoSurface(pixels, partyColor) {
  const surfaces = [partyColor, '#ffffff', '#111827'];
  const weights = surfaces.map(() => 0);
  const keys = surfaces.map(rgb);
  let total = 0;
  for (let i=0; i<pixels.length; i+=4) {
    const alpha = pixels[i+3]/255;
    if (alpha < 0.25) continue;
    const color = [pixels[i], pixels[i+1], pixels[i+2]];
    total += alpha;
    for (let j=0; j<keys.length; j++) {
      weights[j] += alpha * Math.min(1, (ratio(color, keys[j])-1)/3);
    }
  }
  const best = Math.max(...weights);
  return best-weights[0] <= total*0.12 ? partyColor : surfaces[weights.indexOf(best)];
}

// On a map, a multicolor badge may have readable lettering while its silhouette
// disappears. Test the perimeter independently from the interior lettering.
export function needsLogoOutline(pixels, width, background) {
  const key = rgb(background);
  let edges = 0, faint = 0;
  for (let i=0; i<pixels.length; i+=4) {
    if (pixels[i+3] < 128) continue;
    const x = (i/4) % width;
    if (x && x<width-1 && pixels[i-1]>=128 && pixels[i+7]>=128 &&
        pixels[i-width*4+3]>=128 && pixels[i+width*4+3]>=128) continue;
    edges++;
    if (ratio([pixels[i],pixels[i+1],pixels[i+2]],key) < 1.8) faint++;
  }
  return edges > 0 && faint / edges >= 0.25;
}

function sampleArtwork(image) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 48;
  const context = canvas.getContext('2d');
  context.drawImage(image, 0, 0, 48, 48);
  return context.getImageData(0,0,48,48).data;
}

export async function presentCatalogLogo(image, party) {
  const settings = party.logoSettings ?? {};
  const background = logoBackground(party);
  if (settings.contrast === 'original' || (!background && !['white','black'].includes(settings.contrast))) return;
  if (settings.backgroundMode || settings.transparent !== undefined || (settings.contrast && settings.contrast !== 'auto')) {
    const result = await logoPresentation(image.src.startsWith('data:') ? image.src : preferredLogo(party), background, settings.contrast);
    if (result) {
      image.dataset.logoTone = result.tone;
      image.src = result.source;
    }
    return;
  }
  const surface = logoSurface(sampleArtwork(image), background);
  image.parentElement?.style.setProperty('--logo-surface', surface);
  image.dataset.logoTone = 'adapted';
  const source = preferredLogo(party);
  if (isSvgLogo(source) && !source.startsWith('data:')) {
    // Keep the vector intact, including whites and counters in the original mark.
    const svg = sanitizeLogoSVG(await logoSvgText(source));
    image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
}

const near = (first,second,tolerance=65) => first.every((value,index)=>Math.abs(value-second[index])<=tolerance);
const isNeutral = color => Math.max(...color) - Math.min(...color) < 24;
const isAntiInkNeutral = (color, inkRgb) => Boolean(inkRgb[0]) && isNeutral(color) && luminance(color) < 0.2;
function hueDegrees([r, g, b]) {
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  if (d < 16) return null;
  let h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (h * 60 + 360) % 360;
}
function sameHue(first, second, maxDeg = 42) {
  const a = hueDegrees(first), b = hueDegrees(second);
  if (a == null || b == null) return false;
  const diff = Math.abs(a - b);
  return Math.min(diff, 360 - diff) <= maxDeg;
}
function paintRGB(paint) {
  if (/^#[\da-f]{6}$/i.test(paint??'')) return rgb(paint);
  if (/^#[\da-f]{3}$/i.test(paint??'')) return rgb('#'+[...paint.slice(1)].map(value=>value+value).join(''));
  if (paint === 'white') return [255,255,255];
  if (paint === 'black') return [0,0,0];
  const match = paint?.match(/^rgb\(\s*(\d+)\s*[, ]\s*(\d+)\s*[, ]\s*(\d+)\s*\)$/i);
  return match ? match.slice(1).map(Number) : null;
}

export function mapSvgArtwork(source,background,mode='auto') {
  const clean = sanitizeLogoSVG(source);
  if (mode === 'original') return clean;
  const doc = new DOMParser().parseFromString(clean,'image/svg+xml');
  const root = doc.documentElement;
  const all = [root,...root.querySelectorAll('*')];
  const palette=new Set(all.filter(node=>!node.closest('clipPath,mask')).flatMap(node=>['fill','stroke','stop-color'].map(attr=>paintRGB(node.getAttribute(attr))))
    .filter(color=>color&&!near(color,[255,255,255],20)).map(color=>color.join(',')));
  const key = rgb(background), ink = mode==='white'?'#ffffff':mode==='black'?'#000000':contrastingInk(background);
  const view = (root.getAttribute('viewBox')??'').trim().split(/[ ,]+/).map(Number);
  const width = view.length===4?view[2]:Number.parseFloat(root.getAttribute('width'));
  const height = view.length===4?view[3]:Number.parseFloat(root.getAttribute('height'));
  const left = view[0] ?? 0, top = view[1] ?? 0;
  const rectangles = all.filter(node => node.localName === 'rect' && !node.closest('defs,clipPath,mask,[transform]')).map(node => {
    const color = paintRGB(node.getAttribute('fill'));
    const rectW = node.getAttribute('width') === '100%' ? width : Number.parseFloat(node.getAttribute('width'));
    const rectH = node.getAttribute('height') === '100%' ? height : Number.parseFloat(node.getAttribute('height'));
    const spansWidth = Math.abs(rectW-width)<Math.max(1,width*0.002) && Number(node.getAttribute('x')??0)===left;
    const spansHeight = Math.abs(rectH-height)<Math.max(1,height*0.002) && Number(node.getAttribute('y')??0)===top;
    return { node, color, rectW, rectH, spansWidth, spansHeight };
  });
  const isBackdrop = ({color, spansWidth, spansHeight}) =>
    spansWidth && spansHeight && color && (near(color,[255,255,255],20)||near(color,key));
  const backdrop = rectangles.findIndex(isBackdrop);
  // A stripe extending across the field makes the canvas part of the design.
  if (mode === 'auto' && backdrop >= 0 && rectangles.slice(backdrop + 1).some(({color, rectW, rectH, spansWidth, spansHeight}) =>
    color && rectW > 0 && rectH > 0 && spansWidth !== spansHeight && !near(color, rectangles[backdrop].color, 30))) return clean;

  let removedWhite = false;
  for (const rect of rectangles) {
    const {node, color, rectW, rectH, spansWidth, spansHeight} = rect;
    if (isBackdrop(rect)) {
      removedWhite ||= near(color,[255,255,255],20);
      node.remove();
    } else if (!(spansWidth && spansHeight) && color && near(color, key) && width > 0 && height > 0 && rectW >= width * 0.75 && rectH >= height * 0.75) {
      // Badge background frame matching the territory color: make fill transparent so auto-recolor never turns it into a solid block
      node.setAttribute('fill', 'none');
    }
  }
  const paintedTags = new Set(['path','rect','circle','ellipse','line','polyline','polygon','text','tspan','stop']);
  const effectiveFill = node => {
    for (let cur = node; cur && cur.nodeType === 1; cur = cur.parentNode) {
      const val = cur.getAttribute?.('fill');
      if (val != null && val !== '') return val.toLowerCase() === 'none' ? null : paintRGB(val);
    }
    return node.localName === 'line' || node.localName === 'stop' ? null : [0,0,0];
  };
  const inkRgb = rgb(ink);
  const distinctColors = new Set();
  let hasContrastingColor = false;
  let hasInkForeground = false;
  for (const node of all) {
    if (!node.isConnected || node.closest('clipPath,mask') || !paintedTags.has(node.localName)) continue;
    const paints = [
      node.localName !== 'stop' ? effectiveFill(node) : null,
      paintRGB(node.getAttribute('stroke')),
      paintRGB(node.getAttribute('stop-color')),
    ].filter(Boolean);
    for (const color of paints) {
      if (removedWhite && near(color,[255,255,255],20)) continue;
      distinctColors.add(color.join(','));
      if (!isAntiInkNeutral(color, inkRgb) && ratio(color, key) >= 2.2) hasContrastingColor = true;
      if (!removedWhite && near(color, inkRgb, 40)) hasInkForeground = true;
    }
  }
  const singleColor = distinctColors.size <= 1;
  if (mode === 'auto' && singleColor && hasContrastingColor && !removedWhite &&
      distinctColors.size && ratio([...distinctColors][0].split(',').map(Number), key) >= 4.5) {
    return new XMLSerializer().serializeToString(root);
  }
  const preserveMulticolor = !removedWhite && !singleColor && (hasInkForeground || (distinctColors.size >= 2 && hasContrastingColor));
  if (!root.hasAttribute('fill') && (mode==='white'||mode==='black'||(singleColor&&!hasInkForeground)||(!preserveMulticolor&&(ratio([0,0,0],key)<3||isAntiInkNeutral([0,0,0],inkRgb))))) {
    root.setAttribute('fill', ink);
  }
  for (const node of all) {
    if (!node.isConnected || node.closest('clipPath,mask')) continue;
    for (const attr of ['fill','stroke','stop-color','color']) {
      const color = paintRGB(node.getAttribute(attr));
      if (!color) continue;
      if (mode === 'auto' && removedWhite && near(color, [255,255,255], 20)) continue;
      if (mode==='white'||mode==='black') node.setAttribute(attr,ink);
      else if (singleColor && !hasInkForeground) node.setAttribute(attr,ink);
      else if (!preserveMulticolor && (near(color,key)||isAntiInkNeutral(color,inkRgb)||((palette.size===1||isNeutral(color)||sameHue(color,key))&&ratio(color,key)<3))) node.setAttribute(attr,ink);
    }
  }
  return new XMLSerializer().serializeToString(root);
}

export function mapRasterArtwork(pixels,width,height,background,mode='auto') {
  const output = new Uint8ClampedArray(pixels), key = rgb(background);
  if(mode==='original')return output;
  const corners = [0,width-1,(height-1)*width,width*height-1];
  const colorAt = index => [...output.slice(index*4,index*4+3)];
  const border = [];
  for (let x = 0; x < width; x++) border.push(x, (height - 1) * width + x);
  for (let y = 1; y < height - 1; y++) border.push(y * width, (y + 1) * width - 1);
  const matches = (index, color) => output[index * 4 + 3] > 245 && near(colorAt(index), color, 30);
  const centerX = Math.floor(width / 2);
  const centerY = Math.floor(height / 2) * width;
  const midpoints = [centerX, (height - 1) * width + centerX, centerY, centerY + width - 1];
  const cornerColor = colorAt(corners[0]);
  const midpointColor = colorAt(midpoints[0]);
  const edge = corners.every(index => matches(index, cornerColor)) ? cornerColor : midpointColor;
  const flatBorder = corners.every(index => matches(index, edge))
    || (midpoints.every(index => matches(index, edge)) && border.filter(index => matches(index, edge)).length >= border.length * 0.75);
  const removeBackground = flatBorder && (near(edge,[255,255,255],25)||near(edge,key));
  const whiteBackground = removeBackground&&near(edge,[255,255,255],25);
  if (mode === 'auto' && removeBackground) {
    const stripe = (first, last) => {
      const color = colorAt(first);
      return output[first * 4 + 3] > 245 && !near(color, edge, 40) && matches(last, color);
    };
    const spansEdges = (length, first, last) => {
      const minimum = Math.max(2, Math.ceil(length * 0.02));
      let consecutive = 0;
      for (let i = 0; i < length; i++) {
        consecutive = stripe(first(i), last(i)) ? consecutive + 1 : 0;
        if (consecutive >= minimum) return true;
      }
      return false;
    };
    if (spansEdges(height, y => y * width, y => (y + 1) * width - 1)
      || spansEdges(width, x => x, x => (height - 1) * width + x)) return output;
  }
  if (removeBackground) {
    const visited = new Uint8Array(width*height), queue = [];
    const enqueue=index=>{if(!visited[index]){visited[index]=1;queue.push(index);}};
    border.forEach(index => { if (matches(index, edge)) enqueue(index); });
    for (let cursor=0;cursor<queue.length;cursor++) {
      const index = queue[cursor];
      if (!output[index*4+3] || !near(colorAt(index),edge,40)) continue;
      output[index*4+3]=0;
      const x=index%width,y=Math.floor(index/width);
      if(x)enqueue(index-1);if(x+1<width)enqueue(index+1);if(y)enqueue(index-width);if(y+1<height)enqueue(index+width);
    }
  }
  const tone = logoPixelTone(output,background);
  const ink = rgb(mode==='white'?'#ffffff':mode==='black'?'#000000':contrastingInk(background));
  let opaqueCount = 0, contrastingCount = 0;
  if (!whiteBackground && mode === 'auto') {
    for (let i = 0; i < output.length; i += 4) {
      if (output[i + 3] < 24) continue;
      opaqueCount++;
      const pixel = [output[i], output[i + 1], output[i + 2]];
      if (near(pixel, ink, 40) || (tone === 'original' && !isAntiInkNeutral(pixel, ink) && ratio(pixel, key) >= 2.2)) contrastingCount++;
    }
  }
  const preserveMulticolor = opaqueCount > 0 && (contrastingCount / opaqueCount) >= 0.03;
  for(let i=0;i<output.length;i+=4) {
    if(!output[i+3])continue;
    const color=[...output.slice(i,i+3)];
    if (mode === 'auto' && ratio(color,key) >= 4.5) continue;
    if (mode === 'auto' && whiteBackground && near(color, [255,255,255], 20)) continue;
    if(mode==='white'||mode==='black'||(!preserveMulticolor&&(tone!=='original'||near(color,key)||isAntiInkNeutral(color,ink)||((isNeutral(color)||sameHue(color,key))&&ratio(color,key)<2.6))))output.set(ink,i);
  }
  // A solid field may itself be the artwork. Never return an empty derivative.
  return output.some((value, i) => i % 4 === 3 && value) ? output : new Uint8ClampedArray(pixels);
}

const aspectCache = new Map();
async function logoSvgText(source) {
  if (source.startsWith('data:')) {
    const comma = source.indexOf(',');
    const payload = source.slice(comma + 1);
    return source.slice(0, comma).endsWith(';base64')
      ? new TextDecoder().decode(Uint8Array.from(atob(payload), char => char.charCodeAt(0)))
      : decodeURIComponent(payload);
  }
  const response = await fetch(source);
  if (!response.ok) throw new Error('Logo could not be loaded');
  return response.text();
}

export function logoAspectRatio(source) {
  if (!source) return Promise.resolve(1);
  if (aspectCache.has(source)) return aspectCache.get(source);
  const promise = (async () => {
    try {
      if (isSvgLogo(source)) {
        const text = await logoSvgText(source);
        const doc = new DOMParser().parseFromString(text, 'image/svg+xml');
        const root = doc.documentElement;
        const vb = (root.getAttribute('viewBox') ?? '').trim().split(/[ ,]+/).map(Number);
        if (vb.length === 4 && vb[2] > 0 && vb[3] > 0) return vb[2] / vb[3];
        const w = Number.parseFloat(root.getAttribute('width'));
        const h = Number.parseFloat(root.getAttribute('height'));
        if (w > 0 && h > 0) return w / h;
        return 1;
      }
      const image = await new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = source;
      });
      return image.naturalWidth > 0 && image.naturalHeight > 0 ? image.naturalWidth / image.naturalHeight : 1;
    } catch {
      return 1;
    }
  })();
  aspectCache.set(source, promise);
  return promise;
}

const artworkCache = new Map();
function loadLogo(source) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = source;
  });
}

export function logoPresentation(source, background, mode = 'auto') {
  if (!background && mode === 'auto') mode = 'original';
  background ??= '#ffffff';
  const cacheKey=source+'|'+background+'|'+mode;
  if (artworkCache.has(cacheKey)) return artworkCache.get(cacheKey);
  if (artworkCache.size >= 256) artworkCache.delete(artworkCache.keys().next().value);
  const result = (async () => {
    try {
      if (mode !== 'original' && isSvgLogo(source)) {
        try {
          const artwork = mapSvgArtwork(await logoSvgText(source), background, mode);
          if (/<(?:path|rect|circle|ellipse|line|polyline|polygon|text|use)\b/.test(artwork)) {
            const vector = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(artwork);
            const outline = mode === 'auto' && needsLogoOutline(sampleArtwork(await loadLogo(vector)),48,background);
            return { source: vector, tone: 'adapted', outline };
          }
        } catch {
          // A legacy SVG may render as an image even when it cannot be normalized as vector artwork.
        }
      }
      const image = await loadLogo(source);
      if (mode === 'original') return { source, tone: 'original' };
      const canvas=document.createElement('canvas');
      const scale=Math.min(1,1024/Math.max(image.naturalWidth,image.naturalHeight));
      canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));
      const context=canvas.getContext('2d',{willReadFrequently:true});context.drawImage(image,0,0,canvas.width,canvas.height);
      const data=context.getImageData(0,0,canvas.width,canvas.height);
      data.data.set(mapRasterArtwork(data.data,canvas.width,canvas.height,background,mode));context.putImageData(data,0,0);
      return {source:canvas.toDataURL('image/png'),tone:'adapted',
        outline:mode==='auto' && needsLogoOutline(sampleArtwork(canvas),48,background)};
    } catch {
      return null;
    }
  })();
  artworkCache.set(cacheKey, result);
  return result;
}

/** Automatically recolor transparent single-color or background-clashing neutral-text artwork to contrasting white or black. */
export function logoPixelTone(pixels, background) {
  if (!/^#[\da-f]{6}$/i.test(background ?? '')) return 'original';
  const key = rgb(background);
  const ink = contrastingInk(background);
  const inkRgb = rgb(ink);
  const sum = [0,0,0], square = [0,0,0];
  let weight = 0, solid = 0, nearKeyWeight = 0, antiInkWeight = 0, otherWeight = 0;
  for (let i=0;i<pixels.length;i+=4) {
    const alpha = pixels[i+3]/255;
    if (alpha >= 0.98) solid++;
    if (alpha < 0.12) continue;
    weight += alpha;
    const pixel = [pixels[i], pixels[i+1], pixels[i+2]];
    if (near(pixel, key)) nearKeyWeight += alpha;
    else if (isAntiInkNeutral(pixel, inkRgb)) antiInkWeight += alpha;
    else otherWeight += alpha;
    for (let channel=0;channel<3;channel++) {
      sum[channel] += pixel[channel]*alpha;
      square[channel] += pixel[channel]**2*alpha;
    }
  }
  if (!weight || solid/(pixels.length/4) > 0.97) return 'original';
  if (sum.some((value,channel) => square[channel]/weight-(value/weight)**2 > 34**2)) {
    if (nearKeyWeight > 0 && antiInkWeight > 0 && otherWeight / weight < 0.08) {
      return ink === '#ffffff' ? 'white' : 'black';
    }
    return 'original';
  }
  const mean = sum.map(value => value / weight);
  if (near(mean, inkRgb, 25)) return 'original';
  return ink === '#ffffff' ? 'white' : 'black';
}

const pending = new WeakMap();
export function trackLogoTreatment(root, promise) {
  if (!pending.has(root)) pending.set(root,new Set());
  const tasks = pending.get(root);
  tasks.add(promise);
  promise.finally(() => tasks.delete(promise));
}
export async function settleLogoTreatments(root) {
  while (pending.get(root)?.size) await Promise.all([...pending.get(root)]);
}
