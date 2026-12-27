import { partyFill, colourCategory } from './party-colors.js';
import { defaults, displayColor, inheritedParty, isSeparateTerritory, countriesInView } from './state.js';
import { isAssembly } from './assemblies.js';
import { regionalSignatures } from './regional.js';
import { partyCanBeSelected } from './parties.js';
import { ideologiesOf } from './ideologies.js';
import { regionBoundaries, crossBorderBoundaries } from './region-boundaries.js';
import { transnationalPartyKey } from './transnational.js';
import { placeLabels } from './label-layout.js';
import { preferredLogo, logoBackground, logoBackgroundMode, logoLabel, logoPresentation, trackLogoTreatment, logoAspectRatio, contrastingInk } from './logo-style.js';
import { interiorLogoPlacement, interiorGroupPlacement, interiorOrientedPlacement, logoBoundary, shareLogoSpace, visibleLogoPlacement } from './logo-placement.js';

import { createLegend, legendLabel } from './legend.js';
import { flagIcon } from './flags.js';

const SVG_NS = 'http://www.w3.org/2000/svg';
const RAD = Math.PI / 180;
const VIEW_WIDTH = 1120;
const MAX_ZOOM = 96;
const clamp = (number, low, high) => Math.min(high, Math.max(low, number));
const numberOr = (value, fallback) => value != null && Number.isFinite(Number(value)) ? Number(value) : fallback;
const coordinates = value => String(Math.round(value * 100) / 100);
const colorOr = (value, fallback) => typeof value === 'string' && /^#[\da-f]{3,8}$/i.test(value) ? value : fallback;

export async function loadGeography() {
  const buildVersion = typeof document !== 'undefined' ? (document.querySelector('meta[name="app-build"]')?.content || '') : '';
  const url = buildVersion ? `/data/geography.json?v=${encodeURIComponent(buildVersion)}` : '/data/geography.json';
  const response = await fetch(url, { cache: 'no-cache' });
  if (!response.ok) throw new Error('Could not read the local geographic data.');
  return response.json();
}

function subdivisionEnabled(config, country) {
  if (!country.regions.length || config.mode === 'national') return false;
  return config.mode === 'regional' || (
    config.mode === 'custom' && Boolean(config.subdivisions?.[country.id])
  );
}

function assignment(territory, country, config) {
  if (isSeparateTerritory(territory)) {
    const selectionId = territory.id;
    const partyId = config.selections?.[selectionId] ?? null;
    const regionalStyle = config.styles?.[selectionId] ?? {};
    return {
      selectionId, partyId,
      color: regionalStyle.color,
      customLabel: regionalStyle.label || undefined,
    };
  }
  const scoped = config.nationalScopes?.[country.id];
  const scopedNational = Boolean(scoped?.length && !subdivisionEnabled(config, country));
  const inScope = Boolean(scopedNational && scoped.includes(territory.id));
  const selectionId = territory !== country && scopedNational && !inScope
    ? country.id
    : (territory.selectionId ?? territory.id);
  const regionParty = selectionId === country.id && territory !== country ? undefined
    : (territory === country || subdivisionEnabled(config, country) || inScope) ? config.selections?.[selectionId] : undefined;
  const partyId = regionParty ?? inheritedParty(config, territory.id, country.id) ?? null;
  const nationalStyle = config.styles?.[country.id] ?? {};
  const regionalStyle = config.styles?.[selectionId] ?? {};
  return {
    selectionId, partyId,
    color: regionalStyle.color ?? (regionParty == null ? nationalStyle.color : undefined),
    customLabel: regionalStyle.label || (selectionId === country.id ? nationalStyle.label || undefined : undefined),
  };
}

export function visibleTerritories(geography, config) {
  const regionView = config?.settings?.region ?? 'world';
  const countries = countriesInView(geography.countries, regionView);
  const result = countries.flatMap(country => {
    const national = assignment(country, country, config);
    const regional = country.regions.map(region => ({
      ...region, ...assignment(region, country, config), country, regional: true,
    }));
    if (country.regions.some(isSeparateTerritory)) {
      if (subdivisionEnabled(config, country) || config.nationalScopes?.[country.id] || country.regions.every(isSeparateTerritory)) return regional;
      return [{ ...country, ...national, country, regional: false }, ...regional.filter(isSeparateTerritory)];
    }
    if (config.nationalScopes?.[country.id] && regional.length) return regional;
    const matchesNational = regional.every(region => (
      region.partyId === national.partyId && region.color === national.color &&
      (region.customLabel === undefined || region.customLabel === national.customLabel)
    ));
    const matchesEachOther = regional.every(region => (
      region.partyId === regional[0]?.partyId && region.color === regional[0]?.color &&
      (region.customLabel === undefined || region.customLabel === national.customLabel)
    ));
    const consolidate = Boolean(config.settings?.consolidate && matchesEachOther);
    if (subdivisionEnabled(config,country) && !consolidate) return regional;
    const appearance = subdivisionEnabled(config,country) && consolidate && !matchesNational
      ? { ...national, partyId: regional[0].partyId, color: regional[0].color }
      : national;
    const viewCountry = (regionView === 'europe' && country.europePaths)
      ? { ...country, paths: country.europePaths, label: country.europeLabel ?? country.label }
      : country;
    return [
      { ...viewCountry, ...appearance, country: viewCountry, regional: false },
      ...(country.insets ?? []).map(inset => ({
        ...inset, ...appearance, country: viewCountry, regional: false, hideMarker: true,
      })),
    ];
  });
  if (regionView === 'north-america') {
    const dk = geography.countries.find(c => c.id === 'DK');
    const gl = dk?.regions?.find(r => r.id === 'DK-GL');
    if (gl) result.push({ ...gl, ...assignment(gl, dk, config), country: dk, regional: false });
  }
  // Overlapping parliaments come last so they are drawn over ordinary territory.
  if (config?.settings?.assemblies) for (const country of countries) {
    for (const item of country.assemblies ?? []) {
      const unit = { ...item, ...assignment(item, country, config), country, regional: false };
      // Empty outlines would pile up where parliaments share land, so those appear once picked.
      if (unit.partyId || unit.color || !item.overlaps) result.push(unit);
    }
  }
  return result;
}

function svgNode(name, attrs = {}, contents) {
  const node = document.createElementNS(SVG_NS, name);
  for (const [attribute, value] of Object.entries(attrs)) {
    if (value !== undefined && value !== null) node.setAttribute(attribute, value);
  }
  if (contents != null) node.textContent = contents;
  return node;
}

function makeLambert(lon0, lat1, lat2, lat0) {
  const first = lat1 * RAD, second = lat2 * RAD;
  const tan = angle => Math.tan(Math.PI / 4 + angle / 2);
  const n = Math.log(Math.cos(first) / Math.cos(second)) / Math.log(tan(second) / tan(first));
  const factor = Math.cos(first) * tan(first) ** n / n;
  const center = factor / tan(lat0 * RAD) ** n;
  return (lon, lat) => {
    const rho = factor / tan(lat * RAD) ** n;
    const theta = n * (lon - lon0) * RAD;
    return [rho * Math.sin(theta), rho * Math.cos(theta) - center];
  };
}

const lambert = makeLambert(15, 36, 66, 54);
const lambertNA = makeLambert(-100, 28, 62, 46);

function millerAll(lon, lat) {
  const phi = clamp(lat, -85, 85) * RAD;
  return [lon * RAD, -1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * phi))];
}

function equirectangular(lon, lat) {
  return [(lon - 15) * Math.cos(53 * RAD) * RAD, (53 - lat) * RAD];
}

function equirectangularNA(lon, lat) {
  return [(lon + 100) * Math.cos(45 * RAD) * RAD, (45 - lat) * RAD];
}

function equirectangularLatAm(lon, lat) {
  return [(lon + 76) * Math.cos(12 * RAD) * RAD, (-12 - lat) * RAD];
}

function equirectangularAll(lon, lat) {
  return [lon * RAD, -lat * RAD];
}

// Keep both sides of the date line together in the Pacific and eastern Russia.
function eastOfGreenwich(project) {
  return (lon, lat) => project(lon < 0 ? lon + 360 : lon, lat);
}

function fitProjection(project, frame, window) {
  const [lonMin, latMin, lonMax, latMax] = window;
  const corners = [];
  for (let i=0; i<=20; i++) {
    const lon = lonMin + i * (lonMax - lonMin) / 20;
    const lat = latMin + i * (latMax - latMin) / 20;
    corners.push(project(lon,latMin),project(lon,latMax),project(lonMin,lat),project(lonMax,lat));
  }
  const xs = corners.map(point=>point[0]), ys = corners.map(point=>point[1]);
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const minY = Math.min(...ys), maxY = Math.max(...ys);
  const scale = Math.min(frame.w/(maxX-minX),frame.h/(maxY-minY));
  const x = frame.x+(frame.w-(maxX-minX)*scale)/2-minX*scale;
  const y = frame.y+(frame.h-(maxY-minY)*scale)/2-minY*scale;
  return Object.assign((lon,lat) => {
    const point = project(lon,lat);
    return [point[0]*scale+x,point[1]*scale+y];
  }, { fit: { scale, x, y } });
}

function pathData(rings,project,format=coordinates) {
  let all = '';
  for (const ring of rings) {
    for (let i=0;i<ring.length;i+=2) {
      const [x,y] = project(ring[i],ring[i+1]);
      all += (i===0?'M':'L')+format(x)+' '+format(y);
    }
    all += 'Z';
  }
  return all;
}

function textNode(x,y,content,{ font='system-ui, sans-serif', size=12, fill='#1e293b', weight=600, anchor='start', outline }={}) {
  return svgNode('text', {
    x, y, 'font-family':font, 'font-size':size, 'font-weight':weight, 'text-anchor':anchor,
    fill, 'paint-order':outline ? 'stroke fill' : undefined,
    stroke:outline, 'stroke-width':outline ? 2.8 : undefined,
    'stroke-linecap':outline ? 'round' : undefined, 'stroke-linejoin':outline ? 'round' : undefined,
  },content);
}

// Measure at a normal font size, then scale the whole label, including its
// outline. A minimum font size in map units can dwarf a microstate.
function fitPartyText(marker, side) {
  const box = marker.getBBox();
  const padding = marker.querySelector('text[stroke]') ? 1.4 : 0;
  const scale = Math.min(1, side / (Math.max(box.width, box.height) + 2 * padding || 1));
  const dx = -(box.x + box.width / 2), dy = -(box.y + box.height / 2);
  for (const text of marker.querySelectorAll('text')) {
    text.setAttribute('text-rendering', 'geometricPrecision');
    text.setAttribute('transform', `scale(${scale}) translate(${dx} ${dy})`);
  }
  const width = (box.width + 2 * padding) * scale, height = (box.height + 2 * padding) * scale;
  return {x:-width/2, y:-height/2, width, height};
}

export function localLogo(value) {
  if (typeof value !== 'string' || value.startsWith('//')) return null;
  if (/^data:image\/(?:png|jpeg|webp|gif|svg\+xml);base64,[a-z0-9+/=]+$/i.test(value)) return value;
  if (/^data:image\/svg\+xml;charset=utf-8,(?:%[a-f0-9]{2}|[a-z0-9_.!~*'()-])+$/i.test(value)) return value;
  if (!/^(?:\/|[a-z\d])[\w.@%+()/ -]+\.(?:png|jpe?g|webp|gif|svg|avif|ico)$/i.test(value)) return null;
  return value.startsWith('/') ? value : '/' + value;
}

function addPartyLogo(group,party,settings,id,root,territoryFill,onError) {
  const options = party.logoSettings ?? {};
  const primary = localLogo(preferredLogo(party));
  const prepared = primary && !primary.startsWith('data:') && territoryFill === displayColor(party) && settings.colourMode === 'party'
    && (!party.mapLogoBase || primary === party.mapLogoBase) && !options.variant && (!options.contrast || options.contrast === 'auto')
    && logoBackgroundMode(options) !== 'custom' && localLogo(party.mapLogo);
  const source = prepared || primary;
  if (!settings.logos || !source) return false;
  const artwork = svgNode('g');
  const size = clamp(numberOr(settings.logoSize,34),0.001,420);
  const padding = clamp(numberOr(options.padding,0),0,Math.max(0,size/2-1));
  const scale = clamp(numberOr(options.scale,1),0.25,3);
  const width = (size - 2*padding)*scale;
  const x = clamp(numberOr(options.x,0),-100,100)-width/2;
  const y = clamp(numberOr(options.y,0),-100,100)-width/2;
  const background = logoBackgroundMode(options)==='custom'?logoBackground(party):territoryFill;
  const flagAspect = !options.variant && !source.startsWith('data:') && party.solidFlagAspect;
  if (logoBackgroundMode(options)==='custom' && background) {
    artwork.append(svgNode('rect',{
      x:-size/2,y:-size/2,width:size,height:size,rx:4,
      fill:background,'data-logo-background':'true',
    }));
  }
  // This flag's central device occupies a 440-unit circle on a 1024 × 500 field.
  // Match the exact source so a replacement or custom variant keeps its own framing.
  const emblem = party.id === 'sy-hts' && !options.variant && !options.crop &&
    source === '/data/logos/93f552b05ec794ba6c58802f6c8b4301d23d8b6f2f74157323d8d8d9adcd34b8.svg';
  // Keep the arms upright and in their original tinctures. A user replacement
  // has its own layout and contrast settings.
  const institutional = !options.variant && party.institutionalEmblem === source;
  if (emblem) {
    const clip = svgNode('clipPath', {id});
    clip.append(svgNode('circle', {cx:x+width/2, cy:y+width/2, r:width/2}));
    artwork.append(clip);
  } else if(options.crop) {
    const clip = svgNode('clipPath',{id});
    clip.append(svgNode('rect',{x:-size/2,y:-size/2,width:size,height:size,rx:3}));
    artwork.append(clip);
  }
  if (flagAspect && !options.crop) {
    const height = width / flagAspect;
    artwork.append(svgNode('rect',{x,y:y+(width-height)/2,width,height,fill:'none',
      stroke:contrastingInk(background),'stroke-width':width*0.045}));
  }
  const imageWidth = emblem ? width * 1024 / 440 : width;
  const imageHeight = emblem ? width * 500 / 440 : width;
  const image = svgNode('image',{
    x:x + (width-imageWidth)/2, y:y + (width-imageHeight)/2,
    width:imageWidth, height:imageHeight, href:source,
    'data-upright':emblem ? 'emblem' : institutional ? 'arms' : undefined,
    preserveAspectRatio:options.crop?'xMidYMid slice':'xMidYMid meet',
    'clip-path':options.crop||emblem?'url(#'+id+')':undefined,
  });
  artwork.append(image);
  group.append(artwork);
  const removeArtwork = () => {
    if (!artwork.parentNode) return;
    artwork.remove();
    onError();
  };
  image.addEventListener('error', () => {
    if (image.getAttribute('href') !== source) removeArtwork();
  });
  trackLogoTreatment(root, (async () => {
    const preserve = prepared || ((flagAspect || emblem || institutional) && (!options.contrast || options.contrast === 'auto'));
    let result = await logoPresentation(source, background, preserve ? 'original' : options.contrast);
    if (!result && prepared && primary && primary !== prepared) {
      result = await logoPresentation(primary, background, options.contrast);
    }
    if (!result) {
      removeArtwork();
      return;
    }
    image.setAttribute('data-logo-tone',result.tone);
    image.setAttribute('href',result.source);
    if (result.outline) {
      const filter = svgNode('filter', {id:id+'-edge',primitiveUnits:'objectBoundingBox'});
      const merge = svgNode('feMerge');
      merge.append(svgNode('feMergeNode',{in:'rim'}),svgNode('feMergeNode',{in:'SourceGraphic'}));
      // Exclude already dark lettering from a black rim (and light lettering
      // from a white rim). Dilating the whole alpha mask fills small counters.
      const ink = contrastingInk(background);
      // Saturated reds have low luminance even when far from black.
      // Weight channels equally for black rims so red edges stay visible.
      const mask = ink === '#000000' ? '2 2 2 0 -0.75' : '-1.065 -3.575 -0.36 0 4';
      filter.append(svgNode('feColorMatrix',{in:'SourceGraphic',type:'matrix','color-interpolation-filters':'sRGB',
        values:`0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  ${mask}`,result:'contrast'}),
        svgNode('feComposite',{in:'contrast',in2:'SourceAlpha',operator:'in',result:'mask'}),
        svgNode('feMorphology',{in:'mask',operator:'dilate',radius:0.012,result:'edge'}),
        svgNode('feFlood',{'flood-color':ink,'flood-opacity':0.9,result:'ink'}),
        svgNode('feComposite',{in:'ink',in2:'edge',operator:'in',result:'rim'}),merge);
      artwork.prepend(filter);
      image.setAttribute('filter','url(#'+id+'-edge)');
    }
  })());
  return true;
}

const projectRings = (paths,project) => paths.map(ring => Array.from({length:ring.length/2},(_,i)=>project(ring[i*2],ring[i*2+1])));
const extent = rings => {
  const spread = axis => {
    const values = rings.flatMap(ring => ring.map(point => point[axis]));
    return Math.max(...values)-Math.min(...values);
  };
  return Math.hypot(spread(0),spread(1));
};

// Filled layers that share land, in a fixed order, so each can take its own stripe.
function layerGroup(unit,filled) {
  const group = new Set([unit]);
  for (const member of group) for (const other of filled) if (member.overlaps?.includes(other.id)) group.add(other);
  return [...group].sort((a,b) => a.id < b.id ? -1 : 1);
}

// Stripes let the national or regional pick beneath show through. Their size
// follows the area, so they look the same in every projection and view.
// Layers on the same land take turns: `slot` of `slots`.
function assemblyFill(defs,id,size,slot,slots,fill,ink) {
  const pattern = svgNode('pattern',{id:id+'-stripes',width:size*slots,height:size,patternUnits:'userSpaceOnUse',patternTransform:'rotate(45)'});
  pattern.append(svgNode('rect',{x:size*slot,width:fill?size*0.8:size*0.18,height:size,fill:fill??ink,'fill-opacity':fill?1:0.55}));
  defs.append(pattern);
  return 'url(#'+id+'-stripes)';
}

function affiliationLabel(party) {
  const record = party.europeanPartyAffiliations?.[0] ?? party.europeanParties?.[0] ??
    party.internationalAffiliations?.[0] ?? party.affiliations?.[0];
  return typeof record==='string' ? record : record?.name ?? record?.label ?? 'Independent';
}

function legendRows(territories,parties,settings) {
  if (!settings.legend) return [];
  const selected = new Map();
  for (const territory of territories) {
    const party = parties.get(territory.partyId);
    if (!party) continue;
    const fill = colorOr(territory.color,partyFill(party, settings));
    const separate = isSeparateTerritory(territory);
    const code = separate ? territory.id.replace(/^(?:DK|FI|CY|MD)-/, '') : territory.country.id;
    const countryName = separate ? territory.name : territory.country.name;
    const key = code+'|'+party.id+'|'+fill;
    if (!selected.has(key)) {
      const names = [party.abbreviation,party.nativeName,party.englishName,party.name].filter(Boolean);
      selected.set(key,{
        country:countryName, code, territoryId: separate ? territory.id : territory.country.id, colors:fill,
        label:names[0] ?? party.id, fullName:party.nativeName ?? party.name ?? names[0] ?? party.id,
        group:colourCategory(party,settings.colourMode)?.label ?? (settings.legendGroup==='ideology' ? ideologiesOf(party)[0] ?? 'Unclassified'
          : settings.legendGroup==='affiliation' ? affiliationLabel(party)
            : countryName),
      });
    }
  }
  const rows = [...selected.values()].sort((a,b)=>a.group.localeCompare(b.group)||
    a.country.localeCompare(b.country)||a.label.localeCompare(b.label));
  if (settings.colourMode==='party' && (!settings.legendGroup || settings.legendGroup==='country')) return rows;
  return rows.flatMap((row,index)=>row.group===rows[index-1]?.group ? [row] : [{heading:row.group},row]);
}

// Static exports include every entry, independent of the editor's scroll/filter state.
function addExportLegend(svg,rows,frame,settings,font,ink) {
  const style = settings.legendCountryStyle || 'flag-code';
  const side = settings.legendPlacement !== 'bottom';
  const left = settings.legendPlacement === 'left';
  const measure = document.createElement('canvas').getContext('2d');
  measure.font = '700 12px ' + font;
  const blocks = [];
  let widest = 120;
  for (const row of rows) {
    const flag = !row.heading && style.startsWith('flag');
    const offset = row.heading ? 0 : flag ? 34 : 16;
    const block = [];
    let line = '';
    const flush = () => {
      block.push({row, line, first:!block.length, offset, flag});
      widest = Math.max(widest, offset + measure.measureText(line).width + 20);
      line = '';
    };
    for (const word of (row.heading || legendLabel(row,style)).split(/\s+/)) {
      if (line && measure.measureText(line+' '+word).width > 220-offset) flush();
      if (line) line += ' ';
      for (const char of word) {
        if (measure.measureText(line+char).width > 220-offset && line) flush();
        line += char;
      }
    }
    flush();
    if (blocks.at(-1)?.[0].row.heading && !row.heading) blocks.at(-1).push(...block);
    else blocks.push(block);
  }
  const total = blocks.reduce((n,block)=>n+block.length,0);
  const capacity = Math.max(1,Math.floor((VIEW_WIDTH-10)/widest));
  const perColumn = side ? Math.max(16,Math.floor((frame.h-40)/18)) : Math.ceil(total/capacity);
  const stacks = [[]];
  for (const block of blocks) {
    const current = stacks.at(-1);
    if (current.length && current.length+block.length>perColumn && (side || stacks.length<capacity)) stacks.push([]);
    stacks.at(-1).push(...block);
  }
  const columns = stacks.length;
  const width = side ? Math.max(VIEW_WIDTH-frame.w,columns*widest+16) : VIEW_WIDTH;
  const height = Math.max(side ? frame.h : 0,40+18*Math.max(...stacks.map(stack=>stack.length)));
  const x0 = left ? frame.x-width : side ? frame.x+frame.w : 0;
  const y0 = side ? frame.y : frame.y+frame.h;
  const group = svgNode('g',{'aria-label':'Map legend',display:'none',
    'data-legend-viewbox':[Math.min(0,x0),0,side ? frame.w+width : VIEW_WIDTH,y0+height].join(' ')});
  group.append(textNode(x0+10,y0+18,'Selected parties',{font,size:13,fill:ink,weight:700}));
  for (const [column,stack] of stacks.entries()) for (const [index,{row,line,first,offset,flag}] of stack.entries()) {
    const x = x0+10+column*widest;
    const y = y0+38+index*18;
    if (first && !row.heading) {
      const item = svgNode('g',{class:'legend-item'});
      item.append(svgNode('title',{},row.country+' · '+row.fullName),
        svgNode('rect',{x,y:y-8,width:9,height:9,rx:1.75,fill:row.colors,stroke:ink,'stroke-opacity':0.28,'stroke-width':0.65}));
      const icon = flag && flagIcon(row.code,x+14,y-9,15,10);
      if (icon) item.append(icon);
      group.append(item);
    }
    group.append(textNode(x+offset,y,line,{font,size:12,fill:ink,weight:row.heading?800:650}));
  }
  svg.append(group);
}

let mapCount = 0;

export function createMap(container,{onSelect,geography,onViewChange} = {}) {
  if (!geography) throw new Error('The geographic data must be loaded before initializing a map.');
  const token = 'party-map-'+(++mapCount);
  const svg = svgNode('svg', {
    class:'political-map', role:'group', tabindex:0, 'aria-label':'Interactive political map of the world',
    style:'width:100%;height:100%;display:block;touch-action:none;user-select:none',
  });
  const appearance = svgNode('style',{},[
    '.political-map [data-territory]{cursor:pointer}',
    '.political-map [data-territory]:focus-visible{outline:none}',
    '.political-map [data-territory]:hover .territory-shape,.political-map [data-territory][data-active] .territory-shape,.political-map [data-territory]:focus-visible .territory-shape{stroke:#5046be;stroke-width:2}',
    '.political-map [data-territory]:hover .territory-dot,.political-map [data-territory]:focus-visible .territory-dot{stroke:#5046be;stroke-width:2.5}',
    '.political-map[data-dragging] [data-territory],.political-map[data-dragging]{cursor:grabbing}',
  ].join('\n'));
  container.append(svg);
  let frame = {x:0,y:0,w:VIEW_WIDTH,h:630};
  let view = {zoom:1,x:0,y:0};
  let cameraLayer;
  let wrapWorldWidth = 0, mapFit = null;
  // The place in the middle of the map, in projected units that do not depend on its size.
  const middle = () => [frame.x + frame.w / 2, frame.y + frame.h / 2];
  const centeredPlace = () => middle().map((center, i) => ((center - (i ? view.y : view.x)) / view.zoom - (i ? mapFit.y : mapFit.x)) / mapFit.scale);
  let worldCopies = [];
  let labels = [];
  let avoidLabelOverlap = true;
  const logoPlacements = new Map();
  let placementFrame;
  let drag;
  let skipClick = false;

  let gestureMatrix;
  function svgPoint(clientX,clientY) {
    const matrix = gestureMatrix ?? svg.getScreenCTM()?.inverse();
    if (!matrix) return [frame.x+frame.w/2,frame.y+frame.h/2];
    const point = new DOMPoint(clientX,clientY).matrixTransform(matrix);
    return [point.x,point.y];
  }

  // Keep the latest camera position synchronous for pinch-to-drag transitions.
  // During a gesture move the camera and fitted artwork, then settle text on release.
  let motionFrame = 0;
  let paintedZoom, navigationTimer;
  function markNavigation() {
    if (!navigationTimer) svg.setAttribute('data-navigating','');
    clearTimeout(navigationTimer);
    navigationTimer = setTimeout(() => {
      svg.removeAttribute('data-navigating');
      navigationTimer = 0;
    }, 140);
  }
  function positionLogo(marker, reposition = false) {
    const {boundary} = marker;
    let {x,y,angle} = marker;
    let scale = 1;
    if (boundary) {
      const {zoom} = view;
      const left = (frame.x-view.x)/zoom, top = (frame.y-view.y)/zoom;
      const right = left+frame.w/zoom, bottom = top+frame.h/zoom;
      let fit = null, originalScale = 0;
      const copies = wrapWorldWidth ? 1 : 0;
      for (let tile = -copies; tile <= copies; tile++) {
        const shift = tile * wrapWorldWidth;
        if (boundary.bottom<=top || boundary.top>=bottom ||
            boundary.right+shift<=left || boundary.left+shift>=right) continue;
        // The largest whole-country fit is still optimal until its own edges
        // cross the viewport. A distant island leaving the frame changes nothing.
        const available = Math.min((x+shift-left)/marker.halfW,(right-x-shift)/marker.halfW,
          (y-top)/marker.halfH,(bottom-y)/marker.halfH);
        if (available >= 1) { fit = null; break; }
        originalScale = Math.max(originalScale,available);
        if (!marker.node.contains(marker.image)) break;
        const candidate = visibleLogoPlacement(boundary,
          {left:left-shift,right:right-shift,top,bottom},marker.width/marker.height,marker.rotate,marker.lastFit);
        if (candidate && (!fit || candidate.width>fit.width)) fit = candidate;
      }
      marker.lastFit = fit;
      if (fit && fit.width/marker.width * marker.sizeFactor * 0.96 >= originalScale) {
        ({x,y,angle} = fit);
        scale = fit.width/marker.width * marker.sizeFactor * 0.96;
      } else if (fit && originalScale > 0) {
        // A diagonal wordmark may still beat both axis-aligned candidates.
        scale = originalScale;
      }
    }
    if (!reposition && scale === marker.logoScale && x === marker.drawX && y === marker.drawY && angle === marker.drawAngle) return;
    marker.drawX = x;
    marker.drawY = y;
    marker.drawAngle = angle;
    marker.logoScale = scale;
    marker.node.setAttribute('transform', 'translate('+x+' '+y+')'+(angle?' rotate('+angle+')':'')+' scale('+scale+')');
  }
  function paintCamera() {
    motionFrame = 0;
    const {x,y,zoom} = view;
    if (paintedZoom !== undefined && (zoom !== paintedZoom || drag?.moved || pinch)) markNavigation();
    cameraLayer?.setAttribute('transform','translate('+x+' '+y+') scale('+zoom+')');
    // SVG use trees can still run image filters outside the map's clip path.
    for (const copy of worldCopies) {
      const visible = x+zoom*copy.right >= frame.x-8 && x+zoom*copy.left <= frame.x+frame.w+8;
      if (copy.visible === visible) continue;
      copy.visible = visible;
      copy.node.setAttribute('display',visible?'inline':'none');
    }
    for (const marker of labels) if (marker.boundary) positionLogo(marker);
  }

  function adjustView(next, moving = false) {
    const zoom = clamp(numberOr(next.zoom,1),1,MAX_ZOOM);
    const padX = frame.w*0.2, padY = frame.h*0.2;
    let x;
    if (wrapWorldWidth > 0) {
      const period = wrapWorldWidth * zoom;
      const center = (1 - zoom) * (frame.x + frame.w / 2);
      const rawX = numberOr(next.x, 0);
      x = center + ((((rawX - center + period / 2) % period) + period) % period) - period / 2;
    } else {
      x = clamp(numberOr(next.x,0), (1-zoom)*(frame.x+frame.w)-padX,(1-zoom)*frame.x+padX);
    }
    const y = clamp(numberOr(next.y,0), (1-zoom)*(frame.y+frame.h)-padY,(1-zoom)*frame.y+padY);
    view = {zoom,x,y};
    if (moving) {
      if (!motionFrame) motionFrame = requestAnimationFrame(paintCamera);
      return;
    }
    if (motionFrame) cancelAnimationFrame(motionFrame);
    paintCamera();
    const visibleLabels = placeLabels(labels.filter(marker => marker.bounds),view,frame,{avoidOverlap:avoidLabelOverlap});
    for (const marker of labels) {
      const {x:mx,y:my,node,fixed,scalable,alwaysVisible} = marker;
      if (alwaysVisible) continue;
      if (!fixed && !scalable && zoom !== paintedZoom) node.setAttribute('transform','translate('+mx+' '+my+') scale('+(1/zoom)+')');
      if (marker.bounds) {
        const visibility = visibleLabels.has(marker.key) ? 'visible' : 'hidden';
        if (visibility !== marker.visibility) node.setAttribute('visibility',visibility);
        marker.visibility = visibility;
      }
    }
    paintedZoom = zoom;
  }

  function zoomBy(factor, point = [frame.x+frame.w/2,frame.y+frame.h/2], wheel = false) {
    const zoom = clamp(view.zoom*numberOr(factor,1),1,MAX_ZOOM);
    if (zoom === view.zoom) return;
    const ratio = zoom/view.zoom;
    const [x,y] = point;
    const next = {zoom,x:x-(x-view.x)*ratio,y:y-(y-view.y)*ratio};
    if (wheel) {
      // Accumulate trackpad events against the latest view before laying out labels once.
      view = next;
      if (!wheelFrame) wheelFrame = requestAnimationFrame(() => {
        wheelFrame = 0;
        adjustView(view);
        onViewChange?.({...view});
      });
      return;
    }
    adjustView(next);
    onViewChange?.({...view});
  }

  let lastRenderArgs = null, lastAspect = 0, lastWidth = 0, resizeFrame = 0;
  const layoutLegend = createLegend(container,onSelect,()=>render(lastRenderArgs));

  let signatureCatalog, signatures;
  function dimOutside(ids) {
    for (const node of svg.querySelectorAll('[data-geometry-id],[data-map-label]')) {
      node.toggleAttribute('data-dimmed',!ids.has(node.dataset.geometryId ?? node.dataset.mapLabel));
    }
    for (const layer of outlines) layer.setAttribute('data-dimmed','');
  }
  /** Change the spotlight without drawing the map again. */
  function setSpotlight(ids) {
    lastRenderArgs = {...lastRenderArgs,spotlight:ids};
    dimOutside(ids);
  }

  let outlines = [];
  function render(args) {
    lastRenderArgs = args;
    const {config,parties,activeId} = args;
    const settings = config.settings ?? {};
    avoidLabelOverlap = settings.declutter !== false;
    const width = clamp(numberOr(settings.width,1600),100,16384);
    const height = clamp(numberOr(settings.height,1000),100,16384);
    const boxW = container.clientWidth, boxH = container.clientHeight;
    const aspect = (boxW > 20 && boxH > 20) ? boxH / boxW : height / width;
    lastAspect = aspect;
    lastWidth = boxW;
    const viewHeight = VIEW_WIDTH * aspect;
    const font = settings.font || 'system-ui, sans-serif';
    const fontSize = clamp(numberOr(settings.fontSize,11),7,40);
    const background = colorOr(settings.background,defaults.background);
    const rgb = background.length===7 ? background : defaults.background;
    const luminance = [0.2126,0.7152,0.0722]
      .reduce((sum,weight,i)=>sum+weight*parseInt(rgb.slice(1+i*2,3+i*2),16),0);
    const ink = luminance<130?'#f1f3fc':'#172038';
    const sea = colorOr(settings.sea,defaults.sea);
    const neutral = colorOr(settings.neutral,defaults.neutral);
    const border = colorOr(settings.border,defaults.border);
    const regionBorder = colorOr(settings.regionBorder,defaults.regionBorder);
    const selected = visibleTerritories(geography,config);
    const rows = legendRows(selected,parties,settings);
    const header = (settings.title ? 41 : 0)+(settings.subtitle ? 24 : 0);
    const scale = (boxW || width) / VIEW_WIDTH;
    const {placement,size} = layoutLegend(rows,settings,boxW || width,boxH || height,header*scale);
    const legendSize = size / scale;
    const bottom = placement === 'bottom';
    const mapKind = [settings.region ?? 'world',settings.projection].join('|');
    const previous = mapFit?.kind === mapKind ? { frame, place: centeredPlace() } : null;
    frame = {
      x:placement==='left'?legendSize:0,
      y:header,
      w:VIEW_WIDTH-(bottom?0:legendSize),
      h:Math.max(1,viewHeight-header-(bottom?legendSize:0)),
    };
    const exportBackground = {'data-export-background':'true'};
    const clipId = token+'-viewport';
    const clip = svgNode('clipPath',{id:clipId});
    clip.append(svgNode('rect',{x:frame.x,y:frame.y,width:frame.w,height:frame.h}));
    const defs = svgNode('defs');
    defs.append(clip);
    svg.setAttribute('width',width);
    svg.setAttribute('height',height);
    svg.setAttribute('viewBox','0 0 '+VIEW_WIDTH+' '+viewHeight);
    svg.replaceChildren(appearance, defs,
      svgNode('rect',{x:0,y:0,width:VIEW_WIDTH,height:viewHeight,fill:background,...exportBackground}),
      svgNode('rect',{x:frame.x,y:frame.y,width:frame.w,height:frame.h,fill:sea,...exportBackground}));
    if (settings.title) svg.append(textNode(18,30,settings.title,{font,size:25,fill:ink,weight:750}));
    if (settings.subtitle) svg.append(textNode(18,header-8,settings.subtitle,{font,size:13,fill:ink,weight:500}));

    const regionView = settings.region ?? 'world';
    const projectionKey = [regionView,settings.projection,frame.x,frame.y,frame.w,frame.h].join('|');
    if (projectionKey !== placementFrame) {
      logoPlacements.clear();
      placementFrame = projectionKey;
    }
    const isEurope = regionView === 'europe';
    const isEqui = settings.projection === 'equirectangular';
    const cylindrical = isEqui ? equirectangularAll : millerAll;
    const eastern = eastOfGreenwich(cylindrical);
    const views = {
      europe: [isEqui ? equirectangular : lambert, [-24, 32, 63, 73]],
      'north-america': [isEqui ? equirectangularNA : lambertNA, [-168, 7.2, -16, 84]],
      'latin-america': [isEqui ? equirectangularLatAm : millerAll, [-118, -56, -34, 33]],
      africa: [cylindrical, [-26, -48, 65, 38]],
      asia: [eastern, [19, -12, 191, 83]],
      oceania: [eastern, [112, -56, 233, 21]],
      mena: [cylindrical, [-18, -14, 64, 44]],
    };
    const regionSpec = views[regionView];
    const margin = regionSpec ? Math.min(frame.w, frame.h) * 0.022 : 0;
    const mapFrame = {
      x: frame.x + margin, y: frame.y + margin,
      w: Math.max(1, frame.w - margin * 2), h: Math.max(1, frame.h - margin * 2),
    };
    const mapProject = fitProjection(regionSpec?.[0] ?? cylindrical, mapFrame, regionSpec?.[1] ?? [-180, -56, 180, 84]);

    mapFit = {...mapProject.fit, kind: mapKind};

    // Only Greenland uses an inset box, and only in Europe-only view (in All view it sits in its true position).
    const euInsetSize = Math.min(frame.w * 0.133, frame.h * 0.19);
    const glFrame = { x: frame.x + 14, y: frame.y + 12, w: euInsetSize * 0.94, h: euInsetSize };
    const glProject = fitProjection((lon, lat) => [lon * 0.32, -lat], {
      x: glFrame.x + 6, y: glFrame.y + 4, w: glFrame.w - 12, h: glFrame.h - 17,
    }, [-75, 59, -10, 84]);
    const insetSpecFor = unit => (isEurope && unit?.inset === 'greenland'
      ? { frame: glFrame, project: glProject, label: 'Greenland' }
      : null);
    const projectFor = unit => insetSpecFor(unit)?.project ?? mapProject;

    const clipped = svgNode('g', { 'clip-path': 'url(#' + clipId + ')' });
    cameraLayer = svgNode('g');
    const contextLayer = svgNode('g', { 'aria-hidden': 'true', 'pointer-events': 'none' });
    const contextShapes = regionSpec
      ? []
      : (geography.contextAll ?? geography.context ?? []);
    for (const shape of contextShapes) {
      contextLayer.append(svgNode('path', {
        d: pathData(shape.paths, mapProject), fill: neutral, opacity: 0.46, 'fill-rule': 'evenodd',
        stroke: border, 'stroke-width': 0.55, 'vector-effect': 'non-scaling-stroke',
      }));
    }
    const land = svgNode('g');
    const regionJoins = svgNode('g', {'pointer-events':'none','aria-hidden':'true'});
    const countryLines = svgNode('g',{'pointer-events':'none','aria-hidden':'true'});
    const crossBorderJoins = svgNode('g',{'pointer-events':'none','aria-hidden':'true'});
    const resolvePartyKey = id => transnationalPartyKey(parties.get(id)) ?? id;
    const fillForUnit = unit => {
      const party = parties.get(unit.partyId);
      return colorOr(unit.color, party ? partyFill(party, settings) : neutral);
    };
    if (settings.regionalLines === 'political' && parties !== signatureCatalog) {
      signatures = regionalSignatures(parties, partyCanBeSelected);
      signatureCatalog = parties;
    }
    const regionalCountries = new Set(selected.filter(territory=>territory.regional).map(territory=>territory.country));
    const hiddenRegionalMarkers = new Set();
    const regionalMarkerGroups = new Map();
    for (const country of regionalCountries) {
      const regional = selected.filter(unit => unit.country === country && unit.regional);
      const { boundaries, joins, hideMarkers, markerGroups } = regionBoundaries(country, regional, {
        lines: subdivisionEnabled(config,country) ? settings.regionalLines : 'picks',
        signatures,
        activeId, partyKey: resolvePartyKey,
      });
      for (const id of hideMarkers) hiddenRegionalMarkers.add(id);
      for (const [id, group] of markerGroups) regionalMarkerGroups.set(id, group);
      const shared = new Map();
      for (const { from, to, unit } of joins) {
        const fill = fillForUnit(unit);
        const [ax, ay] = mapProject(...from), [bx, by] = mapProject(...to);
        if (!shared.has(fill)) shared.set(fill, []);
        shared.get(fill).push('M'+coordinates(ax)+' '+coordinates(ay)+'L'+coordinates(bx)+' '+coordinates(by));
      }
      for (const [fill, segments] of shared) regionJoins.append(svgNode('path', {
        d:segments.join(''), fill:'none', stroke:fill, 'stroke-width':1,
        'vector-effect':'non-scaling-stroke','stroke-linecap':'round','data-region-joins':country.id,
      }));
      const paths = [[], []];
      for (const { from, to, disputed, owners } of boundaries) {
        const owner = country.regions.find(region => owners.has(region.id));
        if (insetSpecFor(owner) || (owners.size === 1 && !disputed)) continue;
        const [ax, ay] = mapProject(...from), [bx, by] = mapProject(...to);
        paths[Number(disputed)].push('M'+coordinates(ax)+' '+coordinates(ay)+'L'+coordinates(bx)+' '+coordinates(by));
      }
      for (const [disputed, segments] of paths.entries()) if (segments.length) {
        countryLines.append(svgNode('path', {
          d:segments.join(''), fill:'none', stroke:regionBorder, 'data-region-borders':country.id,
          'stroke-width':clamp(numberOr(settings.regionBorderWidth,0.65),0,8),
          'stroke-dasharray':disputed?'3 2':undefined, 'stroke-linecap':'round','vector-effect':'non-scaling-stroke',
        }));
      }
      countryLines.append(svgNode('path',{
        d:pathData(country.paths,mapProject),stroke:border,fill:'none',
        'stroke-width':clamp(numberOr(settings.borderWidth,1),0,8),
        'stroke-linejoin':'round','vector-effect':'non-scaling-stroke',
      }));
    }
    const crossBorder = crossBorderBoundaries(selected.filter(unit => !isAssembly(unit)), {
      activeId,
      partyKey: resolvePartyKey,
      fillOf: fillForUnit,
      intraMarkerGroups: regionalMarkerGroups,
    });
    for (const id of crossBorder.supersededLeaders) regionalMarkerGroups.delete(id);
    for (const id of crossBorder.hideMarkers) hiddenRegionalMarkers.add(id);
    for (const [id, group] of crossBorder.markerGroups) {
      // The larger cross-border group can choose a region hidden by its national group.
      hiddenRegionalMarkers.delete(id);
      regionalMarkerGroups.set(id, group);
    }
    if (crossBorder.joins.length) {
      const borderJoinWidth = Math.max(2.4, clamp(numberOr(settings.borderWidth,1),0,8) + 1.4);
      const sharedCross = new Map();
      for (const { from, to, fill } of crossBorder.joins) {
        const [ax, ay] = mapProject(...from), [bx, by] = mapProject(...to);
        if (!sharedCross.has(fill)) sharedCross.set(fill, []);
        sharedCross.get(fill).push('M'+coordinates(ax)+' '+coordinates(ay)+'L'+coordinates(bx)+' '+coordinates(by));
      }
      for (const [fill, segments] of sharedCross) crossBorderJoins.append(svgNode('path', {
        d:segments.join(''), fill:'none', stroke:fill, 'stroke-width':borderJoinWidth,
        'vector-effect':'non-scaling-stroke','stroke-linecap':'round','data-cross-border-joins':fill,
      }));
    }
    const pointLayer = svgNode('g');
    const assemblyLayer = svgNode('g');
    // Filled parliament layers and the territories beneath them share the space for logos.
    const filledLayers = selected.filter(unit => isAssembly(unit) && (unit.partyId || unit.color));
    const shared = new Map();
    for (const country of new Set(filledLayers.map(unit => unit.country))) {
      const units = selected.filter(unit => unit.country.id === country.id && unit.paths?.length && !unit.point && !unit.inset &&
        (!isAssembly(unit) || filledLayers.includes(unit)));
      const key = ['shared',units.map(unit => unit.id).join(),regionView,settings.projection,frame.x,frame.y,frame.w,frame.h].join('|');
      if (!logoPlacements.has(key)) logoPlacements.set(key,shareLogoSpace(units.map(unit => {
        const rings = projectRings(unit.paths,mapProject);
        return { id:unit.id, rings, label:mapProject(...unit.label), size:extent(rings), layer:isAssembly(unit) };
      })));
      for (const [id,place] of logoPlacements.get(key)) if (place.holes.length) shared.set(id,{...place,key});
    }
    const markers = svgNode('g',{'pointer-events':'none','aria-hidden':'true'});
    const fixed = svgNode('g');
    labels = [];
    paintedZoom = undefined;
    worldCopies = [];
    if (!regionSpec || regionView === 'latin-america') {
      wrapWorldWidth = Math.abs(mapProject(180, 0)[0] - mapProject(-180, 0)[0]);
      const worldTileId = token + '-world-tile';
      const worldTile = svgNode('g', { id: worldTileId });
      worldTile.append(contextLayer, land, regionJoins, countryLines, crossBorderJoins, pointLayer, assemblyLayer, markers);
      for (const offset of [-wrapWorldWidth,wrapWorldWidth]) {
        const node = svgNode('use', { href: '#' + worldTileId, x: coordinates(offset), 'pointer-events': 'none', 'aria-hidden': 'true' });
        worldCopies.push({node,left:mapProject(-180,0)[0]+offset,right:mapProject(180,0)[0]+offset});
        cameraLayer.append(node);
      }
      cameraLayer.append(worldTile);
    } else {
      wrapWorldWidth = 0;
      cameraLayer.append(contextLayer,land,regionJoins,countryLines,crossBorderJoins,pointLayer,assemblyLayer,markers);
    }
    clipped.append(cameraLayer,fixed);
    svg.append(clipped);
    let logoCounter = 0;
    for (const territory of selected) {
      const party = parties.get(territory.partyId);
      const insetSpec = insetSpecFor(territory);
      const isInset = Boolean(insetSpec);
      const project = projectFor(territory);
      const fill = colorOr(territory.color,party ? partyFill(party, settings) : neutral);
      const overlay = isAssembly(territory);
      const spot = shared.get(territory.id);
      const [x,y] = spot ? [spot.x,spot.y] : project(...territory.label);
      const selectionLabel = territory.customLabel || undefined;
      const title = selectionLabel ?? (territory.selectionId === territory.country.id ? territory.country.name : territory.name);
      const partyLabel = party?.nativeName ?? party?.name ?? party?.abbreviation;
      const tooltip = title+(partyLabel?' · '+partyLabel:'');
      const interactive = {
        'data-territory':territory.selectionId,'data-geometry-id':territory.id,
        'data-party':territory.partyId,'data-active':activeId===territory.selectionId?'true':undefined,
        role:'button',tabindex:0,'aria-label':tooltip,
      };
      const group = svgNode('g',territory.point ? {
        'data-territory':territory.selectionId,'data-geometry-id':territory.id,
        'data-party':territory.partyId,'aria-hidden':'true',
      } : interactive);
      if (insetSpec) {
        group.append(svgNode('rect',{
          x:insetSpec.frame.x,y:insetSpec.frame.y,width:insetSpec.frame.w,height:insetSpec.frame.h,rx:5,
          fill:sea,stroke:border,'stroke-opacity':0.7,
          'stroke-width':0.8,...exportBackground,
        }));
      }
      group.append(svgNode('title',{},tooltip));
      const regional = Boolean(territory.regional);
      // On the world map, rounding to hundredths can move a microstate's
      // coastline across its fitted logo. Keep the land and clip identical.
      const formatPoint = territory.point ? String : coordinates;
      let layerFill;
      if (overlay) {
        const members = party || territory.color ? layerGroup(territory,filledLayers) : [territory];
        const size = Math.max(0.2,Math.max(...members.map(unit => extent(projectRings(unit.paths,project))))/45);
        layerFill = assemblyFill(defs,token+'-'+territory.id,size,members.indexOf(territory),members.length,party||territory.color?fill:null,ink);
      }
      if (territory.paths?.length) {
        group.append(svgNode('path',{
          class:'territory-shape',d:pathData(territory.paths,project,formatPoint),fill:layerFill??fill,
          'fill-rule':'evenodd','shape-rendering':'geometricPrecision',
          stroke:regional&&!isInset&&!territory.inset?'none':regional&&!territory.inset?regionBorder:border,
          'stroke-width':clamp(numberOr(regional&&!territory.inset?settings.regionBorderWidth:settings.borderWidth,regional&&!territory.inset?0.65:1),0,8),
          'stroke-dasharray':overlay?'5 3':territory.disputed?'3 2':undefined,
          'stroke-linejoin':'round','vector-effect':'non-scaling-stroke',
        }));
      }
      if (territory.point) {
        const marker = svgNode('g',{...interactive,transform:'translate('+x+' '+y+')'});
        marker.append(svgNode('title',{},tooltip),svgNode('circle',{r:7,fill:'transparent'}),svgNode('circle',{
          class:'territory-dot',r:3.7,fill,stroke:border,'stroke-width':1.4,
        }));
        (isInset ? fixed : pointLayer).append(marker);
        if (!isInset) labels.push({x,y,node:marker});
      }
      if (insetSpec) {
        group.append(textNode(insetSpec.frame.x+6,insetSpec.frame.y+insetSpec.frame.h-4.5,insetSpec.label,{
          font,size:Math.min(10.5,insetSpec.frame.h/6.8),fill:ink,weight:650,
        }));
      }
      (isInset ? fixed : overlay ? assemblyLayer : land).append(group);

      if (territory.hideMarker || hiddenRegionalMarkers.has(territory.id)) continue;
      const logoGroup = !isInset ? regionalMarkerGroups.get(territory.id) : null;
      const logoUnits = logoGroup?.members ?? [territory];
      const spots = logoUnits.map(unit => shared.get(unit.id)).filter(Boolean);
      const markerGroup = spots.length ? null : logoGroup;
      const logoPaths = logoUnits.flatMap(unit => unit.paths ?? []);
      const holes = [...new Map(spots.flatMap(place => place.holes).map(hole => [JSON.stringify(hole),hole])).values()].slice(0,31);
      const logoKey = logoUnits.map(unit => unit.id).sort().join(',') + (spots.length ? spots[0].key : '');
      const hasPaths = Boolean(territory.paths?.length);
      const hasLogo = party && settings.logos && localLogo(preferredLogo(party));
      const fitText = Boolean(party && settings.abbreviations && hasPaths && !hasLogo);
      const adaptive = fitText || Boolean(hasLogo && settings.fitLogos !== false && hasPaths);
      let mx=x,my=y,logoSize=settings.logoSize,boundary;
      const fitSize = radius => {
        const maxFit = radius * 1.4;
        const desired = radius * 1.38 * numberOr(settings.logoSize, 24) / 24;
        return Math.min(maxFit, desired, 420);
      };
      if (markerGroup && hasPaths) {
        const ids = markerGroup.members.map(member => member.id).sort().join(',');
        const key = ['group', ids, regionView, settings.projection, frame.x, frame.y, frame.w, frame.h].join('|');
        if (!logoPlacements.has(key)) {
          const memberRings = markerGroup.members.map(member =>
            (member.paths ?? []).map(ring => Array.from({length:ring.length/2},(_,index)=>project(ring[index*2],ring[index*2+1]))));
          const outerSegments = markerGroup.outerEdges.map(({from, to}) => [...project(...from), ...project(...to)]);
          logoPlacements.set(key, {...interiorGroupPlacement(memberRings, outerSegments, [x, y]),
            boundary:logoBoundary(memberRings.flat(),outerSegments)});
        }
        const placement = logoPlacements.get(key);
        mx = placement.x; my = placement.y;
        boundary = placement.boundary;
        if (adaptive) logoSize = fitSize(placement.radius);
      } else if(adaptive) {
        const key=[logoKey,regionView,settings.projection,frame.x,frame.y,frame.w,frame.h].join('|');
        if(!logoPlacements.has(key)) {
          const rings=logoPaths.map(ring=>Array.from({length:ring.length/2},(_,index)=>project(ring[index*2],ring[index*2+1])));
          logoPlacements.set(key,{...interiorLogoPlacement(rings,[x,y],holes),boundary:logoBoundary(rings,undefined,holes)});
        }
        const placement=logoPlacements.get(key);mx=placement.x;my=placement.y;
        logoSize = fitSize(placement.radius);
        boundary = placement.boundary;
      }
      // Use the same rectangular fit at overview and detail scales. The circle
      // anchor remains available for text, custom offsets and very small islands.
      if (adaptive && boundary && !settings.countryLabels && !selectionLabel &&
          !settings.logoAbbreviations && !party.logoSettings?.x && !party.logoSettings?.y && localLogo(preferredLogo(party))) {
        if (boundary.square === undefined) boundary.square = visibleLogoPlacement(boundary,boundary,1);
        const square = boundary.square;
        const side = square && square.width * 0.96 * Math.min(1,numberOr(settings.logoSize,24)/24);
        if (side > logoSize) {
          mx = square.x;
          my = square.y;
          logoSize = side;
        }
      }
      const marker = svgNode('g',{'pointer-events':'none','data-map-label':territory.id,
        'data-label-country':territory.country.id,transform:'translate('+mx+' '+my+')'});
      let abbreviationLabel, titleLabel, labelEntry;
      const labelInk = contrastingInk(fill);
      const textStyle = { font,size:fontSize,fill:labelInk,anchor:'middle',outline:labelInk==='#ffffff'?'#172033':'#f7f9ff' };
      const logo = party && addPartyLogo(marker,party,{...settings,logoSize},token+'-party-'+(++logoCounter),svg,fill,() => {
        if (settings.abbreviations && !abbreviationLabel) {
          abbreviationLabel = textNode(0, fontSize / 3, logoLabel(party), textStyle);
          marker.prepend(abbreviationLabel);
        }
        abbreviationLabel?.setAttribute('y', fontSize / 3);
        titleLabel?.setAttribute('y', abbreviationLabel ? fontSize * 1.5 : fontSize / 3);
        if (adaptive && abbreviationLabel && svg.contains(marker)) {
          labelEntry.boundary = null;
          marker.setAttribute('transform', `translate(${mx} ${my})`);
          fitPartyText(marker, logoSize);
        }
      });
      const logoHalf = logo ? numberOr(logoSize,34)/2 : 0;
      const abbreviation = settings.abbreviations && party && (!logo||settings.logoAbbreviations) ? logoLabel(party) : null;
      const revealWhenZoomed = !party&&!selectionLabel&&activeId!==territory.selectionId;
      const showTitle = (settings.countryLabels||selectionLabel) && (!territory.point || !revealWhenZoomed);
      if (abbreviation) {
        const fit = adaptive && !logo && !showTitle;
        const size = fit ? fontSize * 2 : fontSize;
        abbreviationLabel = textNode(0,logo?logoHalf+fontSize:size/3,abbreviation,
          fit ? {...textStyle,size,weight:750,outline:undefined} : textStyle);
        marker.append(abbreviationLabel);
      }
      if (showTitle) {
        const labelOffset = logo ? logoHalf+(abbreviation?fontSize*2.15:fontSize) : abbreviation?fontSize*1.5:fontSize/3;
        titleLabel = textNode(0,labelOffset,title,textStyle);
        marker.append(titleLabel);
      }
      if (marker.childNodes.length) {
        let host = marker;
        // Keep fitted artwork and text inside the same outline as the land.
        if (fitText || (adaptive && logo && !abbreviation && !showTitle)) {
          const areaClipId = token + '-area-clip-' + logoCounter;
          const areaClip = svgNode('clipPath', { id: areaClipId });
          areaClip.append(svgNode('path', { d: pathData(logoPaths, project,formatPoint), 'clip-rule': 'evenodd' }));
          defs.append(areaClip);
          const clippedMarker = svgNode('g', { 'clip-path': 'url(#' + areaClipId + ')' });
          clippedMarker.append(marker);
          host = clippedMarker;
        }
        (isInset ? fixed : markers).append(host);
        const explicit = regional && config.selections?.[territory.selectionId] != null;
        const alwaysVisible = Boolean(adaptive && logo && !abbreviation && !showTitle);
        if (alwaysVisible) marker.setAttribute('visibility','visible');
        labelEntry = {x:mx,y:my,node:marker,key:alwaysVisible?null:territory.id,alwaysVisible,angle:0,fixed:isInset,scalable:adaptive,
          textSide:fitText ? logoSize : null,
          halfW:logoHalf,halfH:logoHalf,
          logoScale:1,drawX:mx,drawY:my,drawAngle:0,
          boundary:!isInset && alwaysVisible ? boundary : null,width:logoSize,height:logoSize,
          sizeFactor:Math.min(1,numberOr(settings.logoSize,24)/24),
          priority:activeId===territory.selectionId?1000:selectionLabel?800:explicit?600:party?(regional?300:500):100,
          minZoom:regional&&revealWhenZoomed&&!territory.inset?2.8:1,
          bounds:null};
        labels.push(labelEntry);
        // For elongated logos (wide wordmarks / tall emblems), compute maximal inscribed oriented rectangle
        // so the logo can rotate (e.g. vertically along Sweden) and fill as much space as possible inside borders.
        const logoImage = alwaysVisible ? marker.querySelector('image') : null;
        labelEntry.image = logoImage;
        const logoOpts = party?.logoSettings ?? {};
        if (logoImage && !logoImage.hasAttribute('data-upright') && !party.solidFlagAspect && !logoOpts.crop && !logoOpts.x && !logoOpts.y) {
          const rawHref = logoImage.getAttribute('href');
          trackLogoTreatment(svg, logoAspectRatio(rawHref).then(aspect => {
            if (!svg.contains(marker) || !marker.contains(logoImage) || !Number.isFinite(aspect) || (aspect >= 0.78 && aspect <= 1.28)) return;
            const oKey = ['oriented', logoKey, Math.round(aspect * 20), settings.projection, frame.x, frame.y, frame.w, frame.h].join('|');
            if (!logoPlacements.has(oKey)) {
              const mRings = markerGroup
                ? markerGroup.members.map(m => (m.paths ?? []).map(ring => Array.from({length:ring.length/2},(_,idx)=>project(ring[idx*2],ring[idx*2+1]))))
                : [logoPaths.map(ring => Array.from({length:ring.length/2},(_,idx)=>project(ring[idx*2],ring[idx*2+1])))];
              const oSegs = markerGroup ? markerGroup.outerEdges.map(({from, to}) => [...project(...from), ...project(...to)]) : null;
              logoPlacements.set(oKey, interiorOrientedPlacement(mRings, oSegs, aspect, [mx, my], holes));
            }
            const oriented = logoPlacements.get(oKey);
            if (!oriented || oriented.width <= 0 || oriented.height <= 0) return;
            const userScale = clamp(numberOr(logoOpts.scale, 1), 0.25, 3);
            const sizeFactor = Math.min(1, numberOr(settings.logoSize, 24) / 24);
            const w = oriented.width * sizeFactor * userScale;
            const h = oriented.height * sizeFactor * userScale;
            logoImage.setAttribute('x', String(-w / 2));
            logoImage.setAttribute('y', String(-h / 2));
            logoImage.setAttribute('width', String(w));
            logoImage.setAttribute('height', String(h));
            labelEntry.x = oriented.x;
            labelEntry.y = oriented.y;
            labelEntry.angle = oriented.angle;
            labelEntry.width = w;
            labelEntry.height = h;
            labelEntry.rotate = true;
            const radians = oriented.angle * RAD;
            const cos = Math.abs(Math.cos(radians)), sin = Math.abs(Math.sin(radians));
            labelEntry.halfW = (w*cos+h*sin)/2;
            labelEntry.halfH = (w*sin+h*cos)/2;
            positionLogo(labelEntry, true);
          }));
        }
      }
    }
    // Keep temporary region boundaries out of assignments, marker layout and exports.
    if (args.regionPreview?.length) {
      const overlay = svgNode('g', { 'data-export-ignore': true, class: 'region-preview' });
      for (const region of args.regionPreview) {
        const path = svgNode('path', {
          d: pathData(region.paths, projectFor(region)), 'fill-rule': 'evenodd',
          'vector-effect': 'non-scaling-stroke',
          ...(args.pickingRegion ? {
            'data-territory': region.id, role: 'button', tabindex: 0, 'aria-label': region.name,
          } : { 'pointer-events': 'none', 'aria-hidden': true }),
        });
        if (isAssembly(region)) path.setAttribute('data-preview', region.id);
        overlay.append(path);
      }
      cameraLayer.append(overlay);
    }
    if (rows.length) addExportLegend(svg,rows,frame,settings,font,ink);
    // Measure rendered text and logos together, including per-party scale and offsets.
    for (const marker of labels) {
      if (!marker.key) continue; // Interactive microstate dots are never culled.
      const box = marker.textSide != null ? fitPartyText(marker.node, marker.textSide) : marker.node.getBBox();
      marker.bounds = {x:box.x,y:box.y,width:box.width,height:box.height};
    }
    // Dim everything outside the spotlight on screen only. Exports carry no
    // styles for these attributes, so they always show the whole map.
    outlines = [regionJoins,countryLines,crossBorderJoins];
    if (args.spotlight) dimOutside(args.spotlight);
    if (previous && ['x','y','w','h'].some(side => frame[side] !== previous.frame[side])) {
      // Keep that place in the middle when the map changes size.
      const {zoom} = view;
      const [x,y] = middle().map((center, i) => center - zoom * (previous.place[i] * mapFit.scale + (i ? mapFit.y : mapFit.x)));
      adjustView({zoom,x,y});
      onViewChange?.({...view}, 'layout');
    } else adjustView(view);
    return svg;
  }

  svg.addEventListener('click',event=>{
    if (skipClick) {
      skipClick = false;
      return;
    }
    const target = event.target.closest?.('[data-territory]');
    if (target) onSelect?.(target.dataset.territory);
  });
  svg.addEventListener('keydown',event=>{
    const target = event.target.closest?.('[data-territory]');
    const key = event.key;
    if (target && (key==='Enter'||key===' ')) {
      event.preventDefault();
      onSelect?.(target.dataset.territory);
    }
    if (key==='+'||key==='='||key==='-') {
      event.preventDefault();
      zoomBy(key==='-'?0.8:1.25);
    }
  });
  let wheelFrame = 0;
  svg.addEventListener('wheel',event=>{
    const point = svgPoint(event.clientX,event.clientY);
    if (point[0]<frame.x || point[0]>frame.x+frame.w ||
      point[1]<frame.y || point[1]>frame.y+frame.h) return;
    event.preventDefault();
    const delta = event.deltaMode===1 ? event.deltaY*16 : event.deltaY;
    zoomBy(Math.exp(clamp(-delta*0.0014,-0.5,0.5)),point,true);
  },{passive:false});
  const activePointers = new Map();
  let pinch = null;
  let lastTap = null;

  function beginSingleDrag(pointerId, point) {
    drag = {
      pointer: pointerId,
      start: point,
      x: view.x,
      y: view.y,
      moved: false,
    };
  }

  function beginPinch() {
    const pts = [...activePointers.values()];
    if (pts.length < 2) return;
    const [a, b] = pts;
    const mid = [(a.x + b.x) / 2, (a.y + b.y) / 2];
    const dist = Math.hypot(b.x - a.x, b.y - a.y);
    if (dist < 4) return;
    drag = null;
    lastTap = null;
    pinch = {
      startDist: dist,
      startMid: mid,
      startZoom: view.zoom,
      worldMid: [(mid[0] - view.x) / view.zoom, (mid[1] - view.y) / view.zoom],
    };
    svg.setAttribute('data-dragging', 'true');
  }

  svg.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (!activePointers.size) gestureMatrix = svg.getScreenCTM()?.inverse();
    const pt = svgPoint(event.clientX, event.clientY);
    activePointers.set(event.pointerId, { x: pt[0], y: pt[1], clientX: event.clientX, clientY: event.clientY, type: event.pointerType });
    if (activePointers.size === 1) {
      skipClick = false;
      pinch = null;
      beginSingleDrag(event.pointerId, pt);
      drag.clientStart = [event.clientX, event.clientY];
    } else if (activePointers.size === 2) {
      skipClick = true;
      for (const pid of activePointers.keys()) {
        try { svg.setPointerCapture(pid); } catch {}
      }
      beginPinch();
    }
  });

  svg.addEventListener('pointermove', event => {
    const tracked = activePointers.get(event.pointerId);
    if (!tracked) return;
    const [x, y] = svgPoint(event.clientX, event.clientY);
    tracked.x = x;
    tracked.y = y;
    tracked.clientX = event.clientX;
    tracked.clientY = event.clientY;

    if (activePointers.size >= 2) {
      if (!pinch) beginPinch();
      if (!pinch) return;
      const [a, b] = [...activePointers.values()];
      const dist = Math.hypot(b.x - a.x, b.y - a.y);
      if (dist < 4) return;
      const mid = [(a.x + b.x) / 2, (a.y + b.y) / 2];
      const nextZoom = clamp(pinch.startZoom * (dist / pinch.startDist), 1, MAX_ZOOM);
      const nextX = mid[0] - pinch.worldMid[0] * nextZoom;
      const nextY = mid[1] - pinch.worldMid[1] * nextZoom;
      adjustView({ zoom: nextZoom, x: nextX, y: nextY }, true);
      return;
    }

    if (!drag || drag.pointer !== event.pointerId) return;
    const dx = x - drag.start[0], dy = y - drag.start[1];
    const deadzone = event.pointerType === 'touch' ? 6 : 4;
    if (!drag.moved && Math.hypot(event.clientX - drag.clientStart[0], event.clientY - drag.clientStart[1]) < deadzone) return;
    if (!drag.moved) {
      drag.moved = true;
      lastTap = null;
      svg.setAttribute('data-dragging', 'true');
      try { svg.setPointerCapture(event.pointerId); } catch {}
    }
    adjustView({ zoom: view.zoom, x: drag.x + dx, y: drag.y + dy }, true);
  });

  function finishPointer(event) {
    const wasTracked = activePointers.delete(event.pointerId);
    if (!activePointers.size) gestureMatrix = null;
    if (!wasTracked && (!drag || drag.pointer !== event.pointerId)) return;

    if (pinch) {
      if (activePointers.size < 2) {
        pinch = null;
        skipClick = true;
        if (activePointers.size === 1) {
          const [[remainingId, rem]] = activePointers.entries();
          beginSingleDrag(remainingId, [rem.x, rem.y]);
          drag.moved = true;
        } else {
          drag = null;
          adjustView(view);
          onViewChange?.({ ...view });
          svg.removeAttribute('data-dragging');
        }
      }
      return;
    }

    if (!drag || drag.pointer !== event.pointerId) return;
    const wasMoved = drag.moved;
    drag = null;
    svg.removeAttribute('data-dragging');

    if (wasMoved) {
      adjustView(view);
      skipClick = true;
      onViewChange?.({ ...view });
      return;
    }

    // Double-tap on touch devices zooms into the tapped map location
    if (event.type === 'pointerup' && event.pointerType === 'touch') {
      const now = Date.now();
      if (lastTap && now - lastTap.time < 320 && Math.hypot(event.clientX - lastTap.x, event.clientY - lastTap.y) < 32) {
        lastTap = null;
        skipClick = true;
        const point = svgPoint(event.clientX, event.clientY);
        zoomBy(view.zoom >= 10 ? 0.5 : 1.85, point);
      } else {
        lastTap = { time: now, x: event.clientX, y: event.clientY };
      }
    }
  }
  svg.addEventListener('pointerup', finishPointer);
  svg.addEventListener('pointercancel', finishPointer);
  svg.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse' && drag && !drag.moved) finishPointer(event);
  });

  function focusTerritory(id) {
    if (!id || !cameraLayer) return false;
    const node = cameraLayer.querySelector(['territory', 'preview'].map(name => '[data-' + name + '="' + CSS.escape(id) + '"]').join());
    if (!node || typeof node.getBBox !== 'function') return false;
    const box = node.getBBox();
    if (!Number.isFinite(box.width) || !Number.isFinite(box.height)) return false;
    const zoom = clamp(Math.min((frame.w * 0.42) / Math.max(box.width, 18), (frame.h * 0.42) / Math.max(box.height, 18)), 1.5, 8);
    const x = frame.x + frame.w / 2 - (box.x + box.width / 2) * zoom;
    const y = frame.y + frame.h / 2 - (box.y + box.height / 2) * zoom;
    adjustView({ zoom, x, y });
    onViewChange?.({ ...view });
    return true;
  }

  if (typeof ResizeObserver === 'function') {
    new ResizeObserver(() => {
      if (!lastRenderArgs || resizeFrame) return;
      const boxW = container.clientWidth, boxH = container.clientHeight;
      if (boxW <= 20 || boxH <= 20) return;
      if (boxW === lastWidth && Math.abs(boxH / boxW - lastAspect) < 0.01) return;
      resizeFrame = requestAnimationFrame(() => {
        resizeFrame = 0;
        if (lastRenderArgs) render(lastRenderArgs);
      });
    }).observe(container);
  }

  return {
    svg,render,setSpotlight,zoomBy,focusTerritory,
    getView:()=>({...view}),
    setView:next=>adjustView(next??{zoom:1,x:0,y:0}),
    resetView:()=>{
      adjustView({zoom:1,x:0,y:0});
      onViewChange?.({...view});
    },
  };
}
