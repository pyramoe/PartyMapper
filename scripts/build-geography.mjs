import { readFile, writeFile } from 'node:fs/promises';

const countryNames = {
  AL:'Albania', AD:'Andorra', AM:'Armenia', AT:'Austria', AZ:'Azerbaijan', BY:'Belarus',
  BE:'Belgium', BA:'Bosnia and Herzegovina', BG:'Bulgaria', HR:'Croatia', CY:'Cyprus',
  CZ:'Czechia', DK:'Denmark', EE:'Estonia', FI:'Finland', FR:'France', GE:'Georgia',
  DE:'Germany', GR:'Greece', HU:'Hungary', IS:'Iceland', IE:'Ireland', IT:'Italy',
  KZ:'Kazakhstan', XK:'Kosovo', LV:'Latvia', LI:'Liechtenstein', LT:'Lithuania',
  LU:'Luxembourg', MT:'Malta', MD:'Moldova', MC:'Monaco', ME:'Montenegro',
  NL:'Netherlands', MK:'North Macedonia', NO:'Norway', PL:'Poland', PT:'Portugal',
  RO:'Romania', RU:'Russia', SM:'San Marino', RS:'Serbia', SK:'Slovakia', SI:'Slovenia',
  ES:'Spain', SE:'Sweden', CH:'Switzerland', TR:'Turkey', UA:'Ukraine', GB:'United Kingdom',
  VA:'Vatican City', GI:'Gibraltar', JE:'Jersey', GG:'Guernsey', IM:'Isle of Man',
};

const regions = {
  ES: {
    ES11:'GA|Galicia', ES12:'AS|Asturias', ES13:'CB|Cantabria', ES21:'PV|Basque Country',
    ES22:'NC|Navarre', ES23:'RI|La Rioja', ES24:'AR|Aragon', ES30:'MD|Madrid',
    ES41:'CL|Castile and León', ES42:'CM|Castilla–La Mancha', ES43:'EX|Extremadura',
    ES51:'CT|Catalonia', ES52:'VC|Valencian Community', ES53:'IB|Balearic Islands',
    ES61:'AN|Andalusia', ES62:'MC|Murcia', ES63:'CE|Ceuta', ES64:'ML|Melilla',
  },
  DE: {
    DE1:'BW|Baden-Württemberg', DE2:'BY|Bavaria', DE3:'BE|Berlin', DE4:'BB|Brandenburg',
    DE5:'HB|Bremen', DE6:'HH|Hamburg', DE7:'HE|Hesse', DE8:'MV|Mecklenburg-Vorpommern',
    DE9:'NI|Lower Saxony', DEA:'NW|North Rhine-Westphalia', DEB:'RP|Rhineland-Palatinate',
    DEC:'SL|Saarland', DED:'SN|Saxony', DEE:'ST|Saxony-Anhalt', DEF:'SH|Schleswig-Holstein',
    DEG:'TH|Thuringia',
  },
  FR: {
    FR1:'IDF|Île-de-France', FRB:'CVL|Centre-Val de Loire', FRC:'BFC|Bourgogne-Franche-Comté',
    FRD:'NOR|Normandy', FRE:'HDF|Hauts-de-France', FRF:'GES|Grand Est', FRG:'PDL|Pays de la Loire',
    FRH:'BRE|Brittany', FRI:'NAQ|Nouvelle-Aquitaine', FRJ:'OCC|Occitanie',
    FRK:'ARA|Auvergne-Rhône-Alpes', FRL:'PAC|Provence-Alpes-Côte d’Azur', FRM:'COR|Corsica',
  },
  IT: {
    ITC1:'21|Piedmont', ITC2:'23|Aosta Valley', ITC3:'42|Liguria', ITC4:'25|Lombardy',
    'ITH1,ITH2':'32|Trentino-Alto Adige/Südtirol', ITH3:'34|Veneto',
    ITH4:'36|Friuli Venezia Giulia', ITH5:'45|Emilia-Romagna', ITI1:'52|Tuscany',
    ITI2:'55|Umbria', ITI3:'57|Marche', ITI4:'62|Lazio', ITF1:'65|Abruzzo', ITF2:'67|Molise',
    ITF3:'72|Campania', ITF4:'75|Apulia', ITF5:'77|Basilicata', ITF6:'78|Calabria',
    ITG1:'82|Sicily', ITG2:'88|Sardinia',
  },
  BE: {
    BE1:'BRU|Brussels', BE2:'VLG|Flanders', BE3:'WAL|Wallonia', BE336:'DE|German-speaking Community',
  },
};

const sources = {
  countries:'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_50m_admin_0_countries.geojson',
  subunits:'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_50m_admin_0_map_subunits.geojson',
  tiny:'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_50m_admin_0_tiny_countries.geojson',
  disputed:'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_50m_admin_0_breakaway_disputed_areas.geojson',
  admin1:'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_50m_admin_1_states_provinces.geojson',
  nuts1:'https://raw.githubusercontent.com/eurostat/Nuts2json/8186be451525164ea24b43560cb943fda7c5520c/pub/v2/2024/4326/20M/1.json',
  nuts2:'https://raw.githubusercontent.com/eurostat/Nuts2json/8186be451525164ea24b43560cb943fda7c5520c/pub/v2/2024/4326/20M/2.json',
  nuts3:'https://raw.githubusercontent.com/eurostat/Nuts2json/8186be451525164ea24b43560cb943fda7c5520c/pub/v2/2024/4326/20M/3.json',
};

const microstates = new Set(['AD','LI','LU','MC','SM','VA','GI','JE','GG','IM','MT']);
const mainlandWindow = [-32, 25, 68, 81.5];
const greenlandWindow = [-76, 59, -10, 84];
const northAmericaWindow = [-179.9, 7, -10, 84];
const transatlanticWindow = [-179.9, 7, 68, 84];
const worldWindow = [-180, -58, 200, 84];
const eastOfEuropeWindow = [68, 25, 179.9, 84];
const usContiguousWindow = [-126, 24, -66, 50];
const alaskaWindow = [-179.9, 51, -129, 72];
const hawaiiWindow = [-161, 18.5, -154.5, 22.5];
const puertoRicoWindow = [-68, 17.5, -65, 19];
const rounded = n => +n.toFixed(3);
const samePoint = (a,b) => a[0] === b[0] && a[1] === b[1];

function clipEdge(points, axis, limit, sign) {
  const clipped = [];
  if (!points.length) return clipped;
  let previous = points.at(-1);
  let previousIn = sign * (previous[axis] - limit) >= 0;
  for (const point of points) {
    const currentIn = sign * (point[axis] - limit) >= 0;
    if (previousIn !== currentIn) {
      const rate = (limit - previous[axis]) / (point[axis] - previous[axis]);
      const other = 1 - axis;
      const intersection = [0,0];
      intersection[axis] = limit;
      intersection[other] = previous[other] + (point[other] - previous[other]) * rate;
      clipped.push(intersection);
    }
    if (currentIn) clipped.push(point);
    previous = point;
    previousIn = currentIn;
  }
  return clipped;
}

function simplify(points, tolerance) {
  if (points.length <= 2) return points;
  const keep = new Set([0,points.length - 1]);
  const pending = [[0,points.length - 1]];
  while (pending.length) {
    const [start,end] = pending.pop();
    const [x,y] = points[start];
    const dx = points[end][0]-x;
    const dy = points[end][1]-y;
    const len = dx*dx+dy*dy;
    let farthest = -1;
    let maximum = tolerance*tolerance;
    for (let i=start+1; i<end; i++) {
      const [px,py] = points[i];
      const ratio = len ? Math.max(0,Math.min(1,((px-x)*dx+(py-y)*dy)/len)) : 0;
      const distance = (px-x-dx*ratio)**2+(py-y-dy*ratio)**2;
      if (distance > maximum) {
        maximum = distance;
        farthest = i;
      }
    }
    if (farthest !== -1) {
      keep.add(farthest);
      pending.push([start,farthest],[farthest,end]);
    }
  }
  return points.filter((_,index)=>keep.has(index));
}

function packRings(rings, bounds = mainlandWindow, tolerance = 0.012) {
  const [left,bottom,right,top] = bounds;
  const packed = [];
  for (const ring of rings) {
    const simplified = simplify(ring,tolerance);
    let points = clipEdge(simplified,0,left,1);
    points = clipEdge(points,0,right,-1);
    points = clipEdge(points,1,bottom,1);
    points = clipEdge(points,1,top,-1).map(pair=>pair.map(rounded));
    points = points.filter((point,index)=>index===0||!samePoint(points[index-1],point));
    if (points.length && samePoint(points[0],points.at(-1))) points.pop();
    if (points.length >= 3) packed.push(points.flat());
  }
  return packed;
}

function stitchAntimeridianRings(rings) {
  const open = rings.map(r => (r.length > 1 && samePoint(r[0], r.at(-1)) ? r.slice(0, -1) : r.slice()));
  const findRun = (pts, sign) => {
    const onSeam = p => (sign > 0 ? p[0] >= 179.95 : p[0] <= -179.95);
    const n = pts.length;
    if (n < 3) return null;
    for (let i = 0; i < n; i++) {
      if (onSeam(pts[i]) && !onSeam(pts[(i - 1 + n) % n])) {
        let len = 1;
        while (len < n && onSeam(pts[(i + len) % n])) len++;
        if (len >= 2) return { start: i, end: (i + len - 1) % n, len };
      }
    }
    return null;
  };
  const used = new Set();
  const out = [];
  for (let i = 0; i < open.length; i++) {
    if (used.has(i)) continue;
    const W = open[i];
    const wr = findRun(W, 1);
    if (!wr) continue;
    const a = W[wr.start], b = W[wr.end];
    let match = -1, er = null;
    for (let j = 0; j < open.length; j++) {
      if (j === i || used.has(j)) continue;
      const r = findRun(open[j], -1);
      if (!r) continue;
      const c = open[j][r.start], d = open[j][r.end];
      if (Math.abs(a[1] - d[1]) < 0.25 && Math.abs(b[1] - c[1]) < 0.25) {
        match = j; er = r; break;
      }
    }
    if (match !== -1) {
      used.add(i); used.add(match);
      const E = open[match];
      const merged = [];
      const wKeep = W.length - wr.len + 2;
      for (let k = 0; k < wKeep; k++) merged.push(W[(wr.end + k) % W.length]);
      const eKeep = E.length - er.len + 2;
      for (let k = 1; k < eKeep - 1; k++) {
        const p = E[(er.end + k) % E.length];
        merged.push([p[0] + 360, p[1]]);
      }
      merged.push(merged[0]);
      out.push(merged);
    }
  }
  for (let i = 0; i < open.length; i++) {
    if (!used.has(i)) out.push([...open[i], open[i][0]]);
  }
  return out;
}

function featureRings(feature) {
  if (feature?.geometry?.type === 'Polygon') return stitchAntimeridianRings(feature.geometry.coordinates);
  if (feature?.geometry?.type === 'MultiPolygon') return stitchAntimeridianRings(feature.geometry.coordinates.flat());
  return [];
}

function naturalShape(feature, id, name, options={}) {
  if (!feature) throw new Error('Missing geographic feature ' + id);
  const props = feature.properties;
  const win = options.window ?? (options.inset ? greenlandWindow : mainlandWindow);
  const tol = options.tolerance ?? (options.point ? 0.001 : 0.015);
  return {
    id,name,
    paths:packRings(featureRings(feature), win, tol),
    label:options.label ?? [rounded(props.LABEL_X),rounded(props.LABEL_Y)],
    ...(options.point ? {point:true} : {}),
    ...(options.inset ? {inset:options.inset} : {}),
    ...(options.partyCountries ? {partyCountries:options.partyCountries} : {}),
    ...(options.selectionId ? {selectionId:options.selectionId} : {}),
    ...(options.disputed ? {disputed:true} : {}),
  };
}

function topologyReader(topology) {
  const {scale,translate} = topology.transform;
  const arcs = topology.arcs.map(arc=>{
    let x=0,y=0;
    return simplify(arc.map(([dx,dy])=>[
      (x+=dx)*scale[0]+translate[0],(y+=dy)*scale[1]+translate[1],
    ]),0.008);
  });
  const units = topology.objects.nutsrg.geometries;
  const directed = index=>index<0?[...arcs[~index]].reverse():arcs[index];
  const rings = indexes=>{
    const coords=[];
    for (const index of indexes) coords.push(...directed(index).slice(0,-1));
    if (coords.length) coords.push(coords[0]);
    return coords;
  };
  return function dissolve(ids, exclude = new Set()) {
    const selected = units.filter(unit=>ids.some(code=>unit.properties.id.startsWith(code))
      && !exclude.has(unit.properties.id));
    if (!selected.length) throw new Error('Missing NUTS boundaries for ' + ids.join(', '));
    const remaining = new Map();
    for (const unit of selected) {
      const polygons = unit.type==='MultiPolygon'?unit.arcs:[unit.arcs];
      for (const index of polygons.flat(2)) {
        const key = index<0?~index:index;
        if (remaining.get(key)===~index) remaining.delete(key);
        else remaining.set(key,index);
      }
    }
    const starts = new Map();
    const keyOf = ([x,y])=>x+','+y;
    for (const index of remaining.values()) {
      const key = keyOf(directed(index)[0]);
      const atPoint = starts.get(key) ?? [];
      atPoint.push(index);
      starts.set(key,atPoint);
    }
    const result = [];
    while (remaining.size) {
      const first = remaining.values().next().value;
      const ring = [first];
      remaining.delete(first<0?~first:first);
      const start = keyOf(directed(first)[0]);
      let end = keyOf(directed(first).at(-1));
      while (end !== start) {
        const next = starts.get(end)?.find(index=>remaining.has(index<0?~index:index));
        if (next === undefined) throw new Error('Open polygon ring for ' + ids.join(', '));
        ring.push(next);
        remaining.delete(next<0?~next:next);
        end = keyOf(directed(next).at(-1));
      }
      result.push(rings(ring));
    }
    return result;
  };
}

function centroid(paths) {
  let best = -1;
  let label = [0,0];
  for (const ring of paths) {
    let area=0,x=0,y=0;
    for (let i=0;i<ring.length;i+=2) {
      const j=(i+2)%ring.length;
      const cross=ring[i]*ring[j+1]-ring[j]*ring[i+1];
      area+=cross;
      x+=(ring[i]+ring[j])*cross;
      y+=(ring[i+1]+ring[j+1])*cross;
    }
    if (Math.abs(area)>best&&area!==0) {
      best=Math.abs(area);
      label=[rounded(x/(3*area)),rounded(y/(3*area))];
    }
  }
  return label;
}

function buildGeography(raw) {
  const byCode = (collection, property, code)=>collection.features.find(f=>f.properties[property]===code);
  const nuts1Reader = topologyReader(raw.nuts1);
  const nuts = {BE:topologyReader(raw.nuts3),DE:nuts1Reader,
    ES:topologyReader(raw.nuts2),FR:nuts1Reader,IT:topologyReader(raw.nuts2)};
  const nutsCountryOnly = new Set(['NL', 'LU']);
  const countries = [];
  for (const [id,name] of Object.entries(countryNames)) {
    const shape = byCode(raw.countries,'ISO_A2_EH',id) ?? byCode(raw.tiny,'ISO_A2_EH',id);
    const isTranscontinental = id === 'RU' || id === 'KZ';
    const country = naturalShape(shape,id,name,{
      point:microstates.has(id),
      window:isTranscontinental ? worldWindow : undefined,
      tolerance:isTranscontinental ? 0.025 : undefined,
    });
    if (isTranscontinental) {
      country.europePaths = packRings(featureRings(shape), mainlandWindow, 0.015);
      country.europeLabel = centroid(country.europePaths);
    }
    country.regions = [];
    if (nuts[id]) {
      country.paths = packRings(nuts[id]([id]), mainlandWindow,0);
      country.regions = Object.entries(regions[id]).map(([code,descriptor])=>{
        const [suffix,regionalName] = descriptor.split('|');
        const paths = packRings(nuts[id](code.split(','),code==='BE3'?new Set(['BE336']):new Set()),mainlandWindow,0);
        return {id:id+'-'+suffix,name:regionalName,paths,label:centroid(paths)};
      });
    } else if (nutsCountryOnly.has(id)) {
      country.paths = packRings(nuts1Reader([id]), mainlandWindow, 0);
      country.label = centroid(country.paths);
    }
    if (id==='ES') {
      const canary = naturalShape(shape,'ES-CN','Canary Islands',{label:[-15.58,28.28]});
      canary.paths = canary.paths.filter(ring=>ring[0]<-12&&ring[1]<31);
      country.regions.push(canary);
      country.paths.push(...canary.paths);
    }
    if (id==='GB') {
      country.regions = [['ENG','England'],['SCT','Scotland'],['WLS','Wales'],['NIR','Northern Ireland']]
        .map(([code,title])=>naturalShape(byCode(raw.subunits,'SU_A3',code),'GB-'+code,title));
    }
    const autonomous = {DK:[['FO','Faroe Islands'],['GL','Greenland']],FI:[['AX','Åland']],
      CY:[['CYN','Northern Cyprus','CY-NC',['NC','TRNC']]],MD:[['PMR','Transnistria','MD-PMR',['PMR']]]};
    if (autonomous[id]) {
      country.regions.push({...country,id:id+'-0',selectionId:id,regions:undefined});
      for (const [code,title,customId,partyCountries] of autonomous[id]) {
        const feature=code==='PMR'?byCode(raw.disputed,'BRK_NAME',title)
          : code==='CYN'?byCode(raw.countries,'ADM0_A3',code):byCode(raw.countries,'ISO_A2_EH',code);
        const area=naturalShape(feature,customId??id+'-'+code,title,{
          inset:code==='GL'?'greenland':undefined,partyCountries:partyCountries??[code],
          point:code==='AX'||code==='FO',disputed:code==='CYN'||code==='PMR',
          label:code==='GL'?[-43,72]:undefined,
        });
        country.regions.push(area);
        if (code==='GL') country.insets=[area];
        else if (code!=='PMR') country.paths=[...country.paths,...area.paths];
      }
    }
    country.continent = 'EU';
    countries.push(country);
  }
  const admin1Features = raw.admin1.features;
  // Canada: 10 provinces + 3 territories
  const caShape = byCode(raw.countries, 'ISO_A2_EH', 'CA');
  const caRegions = admin1Features
    .filter(f => f.properties.iso_a2 === 'CA')
    .sort((a, b) => a.properties.iso_3166_2.localeCompare(b.properties.iso_3166_2))
    .map(f => {
      const id = f.properties.iso_3166_2;
      const name = id === 'CA-QC' ? 'Quebec' : f.properties.name;
      const paths = packRings(featureRings(f), northAmericaWindow, 0.025);
      const customLabels = {
        'CA-ON': [-85.5, 50.0], 'CA-QC': [-71.5, 52.0], 'CA-NU': [-95.0, 65.5],
        'CA-NT': [-119.0, 64.5], 'CA-BC': [-125.0, 54.5], 'CA-NL': [-60.5, 53.0],
        'CA-NS': [-63.5, 45.0], 'CA-PE': [-63.2, 46.3], 'CA-NB': [-66.3, 46.5],
      };
      return { id, name, paths, label: customLabels[id] ?? centroid(paths) };
    });
  countries.push({
    id: 'CA',
    name: 'Canada',
    continent: 'NA',
    paths: packRings(featureRings(caShape), northAmericaWindow, 0.025),
    label: [-96.5, 56.5],
    regions: caRegions,
  });

  // United States: 50 states + DC, all in their true geographic positions
  const usShape = byCode(raw.countries, 'ISO_A2_EH', 'US');
  const usRegions = admin1Features
    .filter(f => f.properties.iso_a2 === 'US')
    .sort((a, b) => a.properties.iso_3166_2.localeCompare(b.properties.iso_3166_2))
    .map(f => {
      const id = f.properties.iso_3166_2;
      const name = f.properties.name;
      if (id === 'US-AK') {
        const paths = packRings(featureRings(f), alaskaWindow, 0.03);
        return { id, name, paths, label: [-152.5, 64.5] };
      }
      if (id === 'US-HI') {
        const paths = packRings(featureRings(f), hawaiiWindow, 0.01);
        return { id, name, paths, label: [-156.5, 20.4] };
      }
      if (id === 'US-DC') {
        const paths = packRings(featureRings(f), usContiguousWindow, 0.001);
        return { id, name, paths, label: [-77.03, 38.9], point: true };
      }
      const paths = packRings(featureRings(f), usContiguousWindow, 0.015);
      const customLabels = {
        'US-MI': [-84.6, 44.3], 'US-FL': [-81.6, 28.4], 'US-LA': [-92.0, 31.0],
        'US-MD': [-76.7, 39.0], 'US-DE': [-75.5, 39.0], 'US-RI': [-71.5, 41.7],
        'US-NJ': [-74.5, 40.1], 'US-CT': [-72.7, 41.6], 'US-MA': [-71.8, 42.3],
      };
      return { id, name, paths, label: customLabels[id] ?? centroid(paths) };
    });
  const alaskaPaths = usRegions.find(r => r.id === 'US-AK')?.paths ?? [];
  const hawaiiPaths = usRegions.find(r => r.id === 'US-HI')?.paths ?? [];
  countries.push({
    id: 'US',
    name: 'United States',
    continent: 'NA',
    paths: [...packRings(featureRings(usShape), usContiguousWindow, 0.018), ...alaskaPaths, ...hawaiiPaths],
    label: [-98.5, 39.5],
    regions: usRegions,
  });

  // Mexico
  const mxShape = byCode(raw.countries, 'ISO_A2_EH', 'MX');
  countries.push({
    id: 'MX',
    name: 'Mexico',
    continent: 'NA',
    paths: packRings(featureRings(mxShape), northAmericaWindow, 0.02),
    label: [-102.5, 23.6],
    regions: [],
  });

  // Cuba
  const cuShape = byCode(raw.countries, 'ISO_A2_EH', 'CU');
  countries.push({
    id: 'CU',
    name: 'Cuba',
    continent: 'NA',
    paths: packRings(featureRings(cuShape), northAmericaWindow, 0.01),
    label: [-79.5, 21.6],
    regions: [],
  });

  // The Bahamas
  const bsShape = byCode(raw.countries, 'ISO_A2_EH', 'BS');
  countries.push({
    id: 'BS',
    name: 'Bahamas',
    continent: 'NA',
    paths: packRings(featureRings(bsShape), northAmericaWindow, 0.008),
    label: [-77.4, 24.7],
    regions: [],
  });

  // Jamaica
  const jmShape = byCode(raw.countries, 'ISO_A2_EH', 'JM');
  countries.push({
    id: 'JM',
    name: 'Jamaica',
    continent: 'NA',
    paths: packRings(featureRings(jmShape), northAmericaWindow, 0.008),
    label: [-77.3, 18.15],
    regions: [],
  });

  // Dominican Republic
  const doShape = byCode(raw.countries, 'ISO_A2_EH', 'DO');
  countries.push({
    id: 'DO',
    name: 'Dominican Republic',
    continent: 'NA',
    paths: packRings(featureRings(doShape), northAmericaWindow, 0.008),
    label: [-70.3, 18.95],
    regions: [],
  });

  // Haiti
  const htShape = byCode(raw.countries, 'ISO_A2_EH', 'HT');
  countries.push({
    id: 'HT',
    name: 'Haiti',
    continent: 'NA',
    paths: packRings(featureRings(htShape), northAmericaWindow, 0.008),
    label: [-72.4, 19.0],
    regions: [],
  });

  // Costa Rica
  const crShape = byCode(raw.countries, 'ISO_A2_EH', 'CR');
  countries.push({
    id: 'CR',
    name: 'Costa Rica',
    continent: 'NA',
    paths: packRings(featureRings(crShape), northAmericaWindow, 0.008),
    label: [-84.0, 9.9],
    regions: [],
  });

  // Panama
  const paShape = byCode(raw.countries, 'ISO_A2_EH', 'PA');
  countries.push({
    id: 'PA',
    name: 'Panama',
    continent: 'NA',
    paths: packRings(featureRings(paShape), northAmericaWindow, 0.008),
    label: [-80.1, 8.6],
    regions: [],
  });

  const bzShape = byCode(raw.countries, 'ISO_A2_EH', 'BZ');
  countries.push({
    id: 'BZ',
    name: 'Belize',
    continent: 'NA',
    paths: packRings(featureRings(bzShape), northAmericaWindow, 0.008),
    label: [-88.72, 17.18],
    regions: [],
  });

  // El Salvador
  const svShape = byCode(raw.countries, 'ISO_A2_EH', 'SV');
  countries.push({
    id: 'SV',
    name: 'El Salvador',
    continent: 'NA',
    paths: packRings(featureRings(svShape), northAmericaWindow, 0.006),
    label: [-88.9, 13.75],
    regions: [],
  });

  // Nicaragua
  const niShape = byCode(raw.countries, 'ISO_A2_EH', 'NI');
  countries.push({
    id: 'NI',
    name: 'Nicaragua',
    continent: 'NA',
    paths: packRings(featureRings(niShape), northAmericaWindow, 0.008),
    label: [-85.2, 12.85],
    regions: [],
  });

  // Honduras
  const hnShape = byCode(raw.countries, 'ISO_A2_EH', 'HN');
  countries.push({
    id: 'HN',
    name: 'Honduras',
    continent: 'NA',
    paths: packRings(featureRings(hnShape), northAmericaWindow, 0.008),
    label: [-86.6, 14.8],
    regions: [],
  });

  // Guatemala
  const gtShape = byCode(raw.countries, 'ISO_A2_EH', 'GT');
  countries.push({
    id: 'GT',
    name: 'Guatemala',
    continent: 'NA',
    paths: packRings(featureRings(gtShape), northAmericaWindow, 0.008),
    label: [-90.35, 15.6],
    regions: [],
  });

  // Puerto Rico + all 16 US & European territories in North America / Caribbean / North Atlantic
  const naTerritories = [
    ['PR', 'Puerto Rico', false],
    ['VI', 'U.S. Virgin Islands', true],
    ['PM', 'Saint Pierre and Miquelon', true],
    ['GP', 'Guadeloupe', true],
    ['MQ', 'Martinique', true],
    ['BL', 'Saint Barthélemy', true],
    ['MF', 'Saint Martin', true],
    ['BM', 'Bermuda', true],
    ['KY', 'Cayman Islands', true],
    ['TC', 'Turks and Caicos Islands', true],
    ['VG', 'British Virgin Islands', true],
    ['AI', 'Anguilla', true],
    ['MS', 'Montserrat', true],
    ['AW', 'Aruba', true],
    ['CW', 'Curaçao', true],
    ['SX', 'Sint Maarten', true],
    // Sovereign countries of the Lesser Antilles
    ['AG', 'Antigua and Barbuda', true],
    ['KN', 'Saint Kitts and Nevis', true],
    ['DM', 'Dominica', true],
    ['LC', 'Saint Lucia', true],
    ['VC', 'Saint Vincent and the Grenadines', true],
    ['BB', 'Barbados', true],
    ['GD', 'Grenada', true],
    ['TT', 'Trinidad and Tobago', true],
  ];
  const naTerritoryCodes = new Set(['US', 'CA', 'MX', 'CU', 'BS', 'JM', 'DO', 'HT', 'CR', 'PA', 'BZ', 'SV', 'NI', 'HN', 'GT', 'BQ', ...naTerritories.map(([id]) => id)]);
  for (const [id, name, isPoint] of naTerritories) {
    const shape = byCode(raw.subunits, 'ISO_A2_EH', id)
      ?? byCode(raw.countries, 'ISO_A2_EH', id)
      ?? byCode(raw.tiny, 'ISO_A2_EH', id);
    if (!shape) throw new Error('Missing NA territory shape: ' + id);
    const paths = packRings(featureRings(shape), northAmericaWindow, isPoint ? 0.002 : 0.005);
    const props = shape.properties;
    const label = [rounded(props.LABEL_X), rounded(props.LABEL_Y)];
    countries.push({
      id,
      name,
      continent: 'NA',
      paths,
      label,
      ...(isPoint ? { point: true } : {}),
      regions: [],
    });
  }

  // Caribbean Netherlands (BQ): split into 3 separate-ballot ISO 3166-2 islands (Bonaire, Sint Eustatius, Saba)
  const bqShape = byCode(raw.subunits, 'ISO_A2_EH', 'BQ') ?? byCode(raw.tiny, 'ISO_A2_EH', 'BQ');
  const bqAllPaths = packRings(featureRings(bqShape), northAmericaWindow, 0.002);
  const bqBonairePaths = bqAllPaths.filter(ring => ring[0] < -65);
  const bqStatiaPaths = bqAllPaths.filter(ring => ring[0] >= -65 && ring[0] > -63.1);
  const bqSabaPaths = bqAllPaths.filter(ring => ring[0] >= -65 && ring[0] <= -63.1);
  countries.push({
    id: 'BQ',
    name: 'Caribbean Netherlands',
    continent: 'NA',
    paths: bqAllPaths,
    label: [-68.26, 12.18],
    regions: [
      { id: 'BQ-BO', name: 'Bonaire', paths: bqBonairePaths, label: [-68.26, 12.18], point: true, partyCountries: ['BQ'] },
      { id: 'BQ-SE', name: 'Sint Eustatius', paths: bqStatiaPaths, label: [-62.98, 17.49], point: true, partyCountries: ['BQ'] },
      { id: 'BQ-SA', name: 'Saba', paths: bqSabaPaths, label: [-63.23, 17.63], point: true, partyCountries: ['BQ'] },
    ],
  });

  // Worldwide European & North American overseas territories and dependencies
  const overseasTerritories = [
    ['GF', 'GF', 'French Guiana', false],
    ['RE', 'RE', 'Réunion', true],
    ['YT', 'YT', 'Mayotte', true],
    ['NCL', 'NC', 'New Caledonia', true],
    ['PF', 'PF', 'French Polynesia', true],
    ['WF', 'WF', 'Wallis and Futuna', true],
    ['FK', 'FK', 'Falkland Islands', false],
    ['SH', 'SH', 'Saint Helena, Ascension and Tristan da Cunha', true],
    ['PN', 'PN', 'Pitcairn Islands', true],
    ['GU', 'GU', 'Guam', true],
    ['MP', 'MP', 'Northern Mariana Islands', true],
    ['AS', 'AS', 'American Samoa', true],
  ];
  const overseasNeCodes = new Set(overseasTerritories.map(([, neCode]) => neCode));
  for (const [id, neCode, name, isPoint] of overseasTerritories) {
    const shape = byCode(raw.subunits, 'ISO_A2_EH', neCode)
      ?? byCode(raw.countries, 'ISO_A2_EH', neCode)
      ?? byCode(raw.tiny, 'ISO_A2_EH', neCode);
    if (!shape) throw new Error('Missing overseas territory shape: ' + id);
    const paths = packRings(featureRings(shape), worldWindow, isPoint ? 0.004 : 0.012);
    const props = shape.properties;
    const label = [rounded(props.LABEL_X), rounded(props.LABEL_Y)];
    countries.push({
      id,
      name,
      continent: 'OVERSEAS',
      paths,
      label,
      ...(isPoint ? { point: true } : {}),
      regions: [],
    });
  }

  // Australia (AU) with 8 ISO 3166-2 states and territories
  const auShape = byCode(raw.countries, 'ISO_A2_EH', 'AU');
  const auRegionIds = new Set(['AU-NSW', 'AU-VIC', 'AU-QLD', 'AU-WA', 'AU-SA', 'AU-TAS', 'AU-ACT', 'AU-NT']);
  const auRegions = raw.admin1.features
    .filter(f => f.properties.iso_a2 === 'AU' && auRegionIds.has(f.properties.iso_3166_2))
    .map(f => ({
      id: f.properties.iso_3166_2,
      name: f.properties.name,
      paths: packRings(featureRings(f), worldWindow, 0.015),
      label: [rounded(f.properties.longitude), rounded(f.properties.latitude)],
      ...(f.properties.iso_3166_2 === 'AU-ACT' ? { point: true } : {}),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
  countries.push({
    id: 'AU',
    name: 'Australia',
    continent: 'OC',
    paths: packRings(featureRings(auShape), worldWindow, 0.018),
    label: [134.5, -25.5],
    regions: auRegions,
  });

  // New Zealand (NZ)
  const nzShape = byCode(raw.countries, 'ISO_A2_EH', 'NZ');
  countries.push({
    id: 'NZ',
    name: 'New Zealand',
    continent: 'OC',
    paths: packRings(featureRings(nzShape), worldWindow, 0.015),
    label: [172.5, -42.5],
    regions: [],
  });

  // Japan (JP)
  const jpShape = byCode(raw.countries, 'ISO_A2_EH', 'JP');
  countries.push({
    id: 'JP',
    name: 'Japan',
    continent: 'AS',
    paths: packRings(featureRings(jpShape), worldWindow, 0.015),
    label: [138.25, 36.2],
    regions: [],
  });

  // South Korea (KR)
  const krShape = byCode(raw.countries, 'ISO_A2_EH', 'KR');
  countries.push({
    id: 'KR',
    name: 'South Korea',
    continent: 'AS',
    paths: packRings(featureRings(krShape), worldWindow, 0.015),
    label: [127.8, 36.4],
    regions: [],
  });

  // Taiwan (TW)
  const twShape = byCode(raw.countries, 'ISO_A2_EH', 'TW');
  countries.push({
    id: 'TW',
    name: 'Taiwan',
    continent: 'AS',
    paths: packRings(featureRings(twShape), worldWindow, 0.012),
    label: [120.95, 23.7],
    regions: [],
  });

  // Colombia (CO)
  const coShape = byCode(raw.countries, 'ISO_A2_EH', 'CO');
  countries.push({
    id: 'CO',
    name: 'Colombia',
    continent: 'SA',
    paths: packRings(featureRings(coShape), worldWindow, 0.018),
    label: [-73.2, 4.0],
    regions: [],
  });

  // Chile (CL)
  const clShape = byCode(raw.countries, 'ISO_A2_EH', 'CL');
  countries.push({
    id: 'CL',
    name: 'Chile',
    continent: 'SA',
    paths: packRings(featureRings(clShape), worldWindow, 0.018),
    label: [-70.65, -33.45],
    regions: [],
  });

  // Argentina (AR)
  const arShape = byCode(raw.countries, 'ISO_A2_EH', 'AR');
  countries.push({
    id: 'AR',
    name: 'Argentina',
    continent: 'SA',
    paths: packRings(featureRings(arShape), worldWindow, 0.022),
    label: [-64.5, -35.5],
    regions: [],
  });

  // Peru (PE)
  const peShape = byCode(raw.countries, 'ISO_A2_EH', 'PE');
  countries.push({
    id: 'PE',
    name: 'Peru',
    continent: 'SA',
    paths: packRings(featureRings(peShape), worldWindow, 0.018),
    label: [-75.5, -9.5],
    regions: [],
  });

  // Uruguay (UY)
  const uyShape = byCode(raw.countries, 'ISO_A2_EH', 'UY');
  countries.push({
    id: 'UY',
    name: 'Uruguay',
    continent: 'SA',
    paths: packRings(featureRings(uyShape), worldWindow, 0.015),
    label: [-55.8, -32.8],
    regions: [],
  });

  // Brazil (BR)
  const brShape = byCode(raw.countries, 'ISO_A2_EH', 'BR');
  countries.push({
    id: 'BR',
    name: 'Brazil',
    continent: 'SA',
    paths: packRings(featureRings(brShape), worldWindow, 0.025),
    label: [-51.9, -14.2],
    regions: [],
  });

  // Ecuador (EC)
  const ecShape = byCode(raw.countries, 'ISO_A2_EH', 'EC');
  countries.push({
    id: 'EC',
    name: 'Ecuador',
    continent: 'SA',
    paths: packRings(featureRings(ecShape), worldWindow, 0.015),
    label: [-78.5, -1.5],
    regions: [],
  });

  // Paraguay (PY)
  const pyShape = byCode(raw.countries, 'ISO_A2_EH', 'PY');
  countries.push({
    id: 'PY',
    name: 'Paraguay',
    continent: 'SA',
    paths: packRings(featureRings(pyShape), worldWindow, 0.015),
    label: [-58.4, -23.4],
    regions: [],
  });

  // Bolivia (BO)
  const boShape = byCode(raw.countries, 'ISO_A2_EH', 'BO');
  countries.push({
    id: 'BO',
    name: 'Bolivia',
    continent: 'SA',
    paths: packRings(featureRings(boShape), worldWindow, 0.018),
    label: [-64.7, -16.5],
    regions: [],
  });

  // Guyana (GY)
  const gyShape = byCode(raw.countries, 'ISO_A2_EH', 'GY');
  countries.push({
    id: 'GY',
    name: 'Guyana',
    continent: 'SA',
    paths: packRings(featureRings(gyShape), worldWindow, 0.015),
    label: [-58.9, 4.9],
    regions: [],
  });

  // Suriname (SR)
  const srShape = byCode(raw.countries, 'ISO_A2_EH', 'SR');
  countries.push({
    id: 'SR',
    name: 'Suriname',
    continent: 'SA',
    paths: packRings(featureRings(srShape), worldWindow, 0.015),
    label: [-56.0, 4.0],
    regions: [],
  });

  // Venezuela (VE)
  const veShape = byCode(raw.countries, 'ISO_A2_EH', 'VE');
  countries.push({
    id: 'VE',
    name: 'Venezuela',
    continent: 'SA',
    paths: packRings(featureRings(veShape), worldWindow, 0.018),
    label: [-66.6, 7.1],
    regions: [],
  });

  // Papua New Guinea (PG)
  const pgShape = byCode(raw.countries, 'ISO_A2_EH', 'PG');
  countries.push({
    id: 'PG',
    name: 'Papua New Guinea',
    continent: 'OC',
    paths: packRings(featureRings(pgShape), worldWindow, 0.018),
    label: [144.5, -6.2],
    regions: [],
  });

  // Indonesia (ID)
  const idShape = byCode(raw.countries, 'ISO_A2_EH', 'ID');
  countries.push({
    id: 'ID',
    name: 'Indonesia',
    continent: 'AS',
    paths: packRings(featureRings(idShape), worldWindow, 0.025),
    label: [113.9, -1.8],
    regions: [],
  });

  // Fiji (FJ)
  const fjShape = byCode(raw.countries, 'ISO_A2_EH', 'FJ');
  countries.push({
    id: 'FJ',
    name: 'Fiji',
    continent: 'OC',
    paths: packRings(featureRings(fjShape), worldWindow, 0.012),
    label: [178.0, -17.8],
    point: true,
    regions: [],
  });

  // Solomon Islands (SB)
  const sbShape = byCode(raw.countries, 'ISO_A2_EH', 'SB');
  countries.push({
    id: 'SB',
    name: 'Solomon Islands',
    continent: 'OC',
    paths: packRings(featureRings(sbShape), worldWindow, 0.012),
    label: [160.2, -9.4],
    point: true,
    regions: [],
  });

  // Vanuatu (VU)
  const vuShape = byCode(raw.countries, 'ISO_A2_EH', 'VU');
  countries.push({
    id: 'VU',
    name: 'Vanuatu',
    continent: 'OC',
    paths: packRings(featureRings(vuShape), worldWindow, 0.012),
    label: [167.0, -15.4],
    point: true,
    regions: [],
  });

  // Samoa (WS)
  const wsShape = byCode(raw.countries, 'ISO_A2_EH', 'WS');
  countries.push({
    id: 'WS',
    name: 'Samoa',
    continent: 'OC',
    paths: packRings(featureRings(wsShape), worldWindow, 0.01),
    label: [-172.1, -13.8],
    point: true,
    regions: [],
  });

  // Kiribati (KI)
  const kiShape = byCode(raw.countries, 'ISO_A2_EH', 'KI');
  countries.push({
    id: 'KI',
    name: 'Kiribati',
    continent: 'OC',
    paths: packRings(featureRings(kiShape), worldWindow, 0.008),
    label: [173.0, 1.4],
    point: true,
    regions: [],
  });

  // Tonga (TO)
  const toShape = byCode(raw.countries, 'ISO_A2_EH', 'TO');
  countries.push({
    id: 'TO',
    name: 'Tonga',
    continent: 'OC',
    paths: packRings(featureRings(toShape), worldWindow, 0.008),
    label: [-175.2, -21.2],
    point: true,
    regions: [],
  });

  // Cook Islands (CK)
  const ckShape = byCode(raw.countries, 'ISO_A2_EH', 'CK');
  countries.push({
    id: 'CK',
    name: 'Cook Islands',
    continent: 'OC',
    paths: packRings(featureRings(ckShape), worldWindow, 0.008),
    label: [-159.8, -21.2],
    point: true,
    regions: [],
  });

  // Marshall Islands (MH)
  const mhShape = byCode(raw.countries, 'ISO_A2_EH', 'MH');
  countries.push({
    id: 'MH',
    name: 'Marshall Islands',
    continent: 'OC',
    paths: packRings(featureRings(mhShape), worldWindow, 0.008),
    label: [171.2, 7.1],
    point: true,
    regions: [],
  });

  // Nauru (NR)
  const nrShape = byCode(raw.countries, 'ISO_A2_EH', 'NR');
  countries.push({
    id: 'NR',
    name: 'Nauru',
    continent: 'OC',
    paths: packRings(featureRings(nrShape), worldWindow, 0.005),
    label: [166.93, -0.53],
    point: true,
    regions: [],
  });

  // Non-partisan Oceania countries & territories (point circles)
  const nonPartisanOceania = [
    ['FM', 'Federated States of Micronesia', [158.2, 6.9]],
    ['PW', 'Palau', [134.5, 7.5]],
    ['TV', 'Tuvalu', [179.2, -8.5]],
    ['NU', 'Niue', [-169.87, -19.05]],
    ['TK', 'Tokelau', [-171.85, -9.2]],
    ['NF', 'Norfolk Island', [167.95, -29.04]],
  ];
  for (const [id, name, fallbackLabel] of nonPartisanOceania) {
    const shape = byCode(raw.countries, 'ISO_A2_EH', id)
      ?? byCode(raw.subunits, 'ISO_A2_EH', id)
      ?? byCode(raw.tiny, 'ISO_A2_EH', id);
    const paths = shape ? packRings(featureRings(shape), worldWindow, 0.004) : [];
    const label = shape && Number.isFinite(shape.properties?.LABEL_X) && Number.isFinite(shape.properties?.LABEL_Y)
      ? [rounded(shape.properties.LABEL_X), rounded(shape.properties.LABEL_Y)]
      : fallbackLabel;
    countries.push({
      id,
      name,
      continent: 'OC',
      paths,
      label,
      point: true,
      regions: [],
    });
  }

  // Singapore (SG)
  const sgShape = byCode(raw.countries, 'ISO_A2_EH', 'SG') ?? byCode(raw.tiny, 'ISO_A2_EH', 'SG');
  countries.push({
    id: 'SG',
    name: 'Singapore',
    continent: 'AS',
    paths: sgShape ? packRings(featureRings(sgShape), worldWindow, 0.005) : [],
    label: [103.82, 1.35],
    point: true,
    regions: [],
  });

  // Timor-Leste (TL)
  const tlShape = byCode(raw.countries, 'ISO_A2_EH', 'TL');
  countries.push({
    id: 'TL',
    name: 'Timor-Leste',
    continent: 'AS',
    paths: packRings(featureRings(tlShape), worldWindow, 0.012),
    label: [125.73, -8.87],
    regions: [],
  });

  // GCC Countries (SA, AE, OM, KW, QA, BH)
  const gccSpecs = [
    ['SA', 'Saudi Arabia', [45.08, 23.89], 0.015, false],
    ['AE', 'United Arab Emirates', [53.85, 23.42], 0.012, false],
    ['OM', 'Oman', [55.98, 21.47], 0.012, false],
    ['KW', 'Kuwait', [47.48, 29.31], 0.01, false],
    ['QA', 'Qatar', [51.18, 25.35], 0.008, false],
    ['BH', 'Bahrain', [50.55, 26.07], 0.005, true],
  ];
  for (const [id, name, label, tol, point] of gccSpecs) {
    const shape = byCode(raw.countries, 'ISO_A2_EH', id) ?? byCode(raw.tiny, 'ISO_A2_EH', id);
    countries.push({
      id,
      name,
      continent: 'AS',
      paths: shape ? packRings(featureRings(shape), worldWindow, tol) : [],
      label,
      ...(point ? { point: true } : {}),
      regions: [],
    });
  }

  // Indian Ocean, Atlantic & Borneo Island States (MU, KM, MV, CV, BN, ST, SC)
  const islandSpecs = [
    ['MU', 'Mauritius', 'AF', [57.55, -20.25], 0.006, true],
    ['KM', 'Comoros', 'AF', [43.33, -11.65], 0.006, true],
    ['MV', 'Maldives', 'AS', [73.22, 3.20], 0.005, true],
    ['CV', 'Cabo Verde', 'AF', [-23.60, 15.12], 0.006, true],
    ['BN', 'Brunei', 'AS', [114.73, 4.54], 0.008, true],
    ['ST', 'São Tomé and Príncipe', 'AF', [6.61, 0.19], 0.005, true],
    ['SC', 'Seychelles', 'AF', [55.49, -4.68], 0.005, true],
  ];
  for (const [id, name, continent, label, tol, point] of islandSpecs) {
    const shape = byCode(raw.countries, 'ISO_A2_EH', id) ?? byCode(raw.tiny, 'ISO_A2_EH', id);
    countries.push({
      id,
      name,
      continent,
      paths: shape ? packRings(featureRings(shape), worldWindow, tol) : [],
      label,
      ...(point ? { point: true } : {}),
      regions: [],
    });
  }

  // Malaysia (MY)
  const myShape = byCode(raw.countries, 'ISO_A2_EH', 'MY');
  countries.push({
    id: 'MY',
    name: 'Malaysia',
    continent: 'AS',
    paths: packRings(featureRings(myShape), worldWindow, 0.012),
    label: [101.98, 4.21],
    regions: [],
  });

  // Philippines (PH)
  const phShape = byCode(raw.countries, 'ISO_A2_EH', 'PH');
  countries.push({
    id: 'PH',
    name: 'Philippines',
    continent: 'AS',
    paths: packRings(featureRings(phShape), worldWindow, 0.014),
    label: [121.77, 12.88],
    regions: [],
  });

  // Thailand (TH)
  const thShape = byCode(raw.countries, 'ISO_A2_EH', 'TH');
  countries.push({
    id: 'TH',
    name: 'Thailand',
    continent: 'AS',
    paths: packRings(featureRings(thShape), worldWindow, 0.014),
    label: [100.99, 15.87],
    regions: [],
  });

  // South Africa (ZA)
  const zaShape = byCode(raw.countries, 'ISO_A2_EH', 'ZA');
  countries.push({
    id: 'ZA',
    name: 'South Africa',
    continent: 'AF',
    paths: packRings(featureRings(zaShape), worldWindow, 0.015),
    label: [24.5, -29.0],
    regions: [],
  });

  // Israel (IL)
  const ilShape = byCode(raw.countries, 'ISO_A2_EH', 'IL');
  countries.push({
    id: 'IL',
    name: 'Israel',
    continent: 'AS',
    paths: packRings(featureRings(ilShape), worldWindow, 0.01),
    label: [34.85, 31.05],
    regions: [],
  });

  const worldCountryCodes = new Set(['AU', 'NZ', 'JP', 'KR', 'TW', 'CO', 'CL', 'AR', 'PE', 'UY', 'BR', 'EC', 'PY', 'BO', 'GY', 'SR', 'VE', 'PG', 'ID', 'FJ', 'SB', 'VU', 'WS', 'KI', 'TO', 'CK', 'MH', 'NR', 'FM', 'PW', 'TV', 'NU', 'TK', 'NF', 'SG', 'TL', 'SA', 'AE', 'OM', 'KW', 'QA', 'BH', 'MU', 'KM', 'MV', 'CV', 'BN', 'ST', 'SC', 'MY', 'PH', 'TH', 'ZA', 'IL']);

  const context = raw.countries.features.filter(({properties:p})=>
    !countryNames[p.ISO_A2_EH]&&!['AX','FO','GL'].includes(p.ISO_A2_EH)&&p.ADM0_A3!=='CYN')
    .map(feature=>packRings(featureRings(feature))).filter(paths=>paths.length)
    .map(paths=>({paths}));
  const contextNA = raw.countries.features.filter(({properties:p})=>
    !naTerritoryCodes.has(p.ISO_A2_EH)&&p.ISO_A2_EH!=='GL')
    .map(feature=>packRings(featureRings(feature), northAmericaWindow, 0.025)).filter(paths=>paths.length)
    .map(paths=>({paths}));
  const contextAll = raw.countries.features.filter(({properties:p})=>
    !countryNames[p.ISO_A2_EH]&&!['AX','FO','GL','AQ'].includes(p.ISO_A2_EH)&&!naTerritoryCodes.has(p.ISO_A2_EH)&&!overseasNeCodes.has(p.ISO_A2_EH)&&!worldCountryCodes.has(p.ISO_A2_EH)&&p.ADM0_A3!=='CYN')
    .map(feature=>packRings(featureRings(feature), worldWindow, 0.035)).filter(paths=>paths.length)
    .map(paths=>({paths}));
  return {version:1,sources,bounds:mainlandWindow,countries,context,contextNA,contextAll};
}

const cachedPath = process.argv[2];
const raw = cachedPath ? JSON.parse(await readFile(cachedPath,'utf8')) : Object.fromEntries(
  await Promise.all(Object.entries(sources).map(async ([name,url])=>{
    const response = await fetch(url,{signal:AbortSignal.timeout(60000)});
    if (!response.ok) throw new Error(name+' download failed ('+response.status+')');
    return [name,await response.json()];
  })),
);
const geography = buildGeography(raw);
await writeFile(new URL('../data/geography.json',import.meta.url),JSON.stringify(geography)+'\n');
console.log('Generated geography for '+geography.countries.length+' territories.');
