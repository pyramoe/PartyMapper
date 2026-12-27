import { readFile, writeFile } from 'node:fs/promises';
import { ASSEMBLIES } from '../web/assemblies.js';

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
  GB: {
    'UKD,UKE13,UKF,UKG,UKH,UKI,UKJ,UKK1,UKK2,UKK4':'ENG|Rest of England',
    UKC:'NE|North East England', 'UKE11,UKE12,UKE2,UKE3,UKE4':'YKS|Yorkshire',
    UKK3:'CON|Cornwall and Isles of Scilly', UKM:'SCT|Scotland', UKL:'WLS|Wales', UKN:'NIR|Northern Ireland',
  },
  ES: {
    ES23:'RI|La Rioja',
    ES42:'CM|Castilla–La Mancha',
    ES62:'MC|Murcia',
    ES63:'CE|Ceuta',
    ES64:'ML|Melilla',
    ES11:'GA|Galicia', ES12:'AS|Asturias', ES13:'CB|Cantabria', ES21:'PV|Basque Country',
    ES22:'NC|Navarre', ES24:'AR|Aragon', ES30:'MD|Madrid',
    ES41:'CL|Castile and León', ES43:'EX|Extremadura',
    ES51:'CT|Catalonia', ES52:'VC|Valencian Community', ES53:'IB|Balearic Islands',
    ES61:'AN|Andalusia',
  },
  DE: {
    DE1:'BW|Baden-Württemberg',
    DE3:'BE|Berlin',
    DE5:'HB|Bremen',
    DE6:'HH|Hamburg',
    DE7:'HE|Hesse',
    DE8:'MV|Mecklenburg-Western Pomerania',
    DE9:'NI|Lower Saxony',
    DEA:'NW|North Rhine-Westphalia',
    DEB:'RP|Rhineland-Palatinate',
    DEC:'SL|Saarland',
    DEE:'ST|Saxony-Anhalt',
    DE2:'BY|Bavaria', DE4:'BB|Brandenburg', DED:'SN|Saxony', DEF:'SH|Schleswig-Holstein', DEG:'TH|Thuringia',
  },
  FR: {
    FR1:'IDF|Île-de-France',
    FRB:'CVL|Centre-Val de Loire',
    FRC:'BFC|Bourgogne-Franche-Comté',
    FRD:'NOR|Normandy',
    FRE:'HDF|Hauts-de-France',
    'FRF2,FRF3':'GES|Grand Est outside Alsace', FRF1:'6AE|Alsace',
    'FRG02,FRG03,FRG04,FRG05':'PDL|Pays de la Loire outside Loire-Atlantique',
    FRG01:'44|Loire-Atlantique', FRH:'BRE|Brittany',
    'FRI11,FRI12,FRI13,FRI14,FRI21,FRI22,FRI23,FRI31,FRI32,FRI33,FRI34':'NAQ|Nouvelle-Aquitaine (other departments)',
    FRI15:'64|Pyrénées-Atlantiques',
    'FRJ11,FRJ12,FRJ13,FRJ14,FRJ21,FRJ22,FRJ23,FRJ24,FRJ25,FRJ26,FRJ27,FRJ28':'OCC|Occitanie (other departments)',
    FRJ15:'66|Pyrénées-Orientales',
    FRM:'COR|Corsica',
    FRK:'ARA|Auvergne-Rhône-Alpes',
    FRL:'PAC|Provence-Alpes-Côte d’Azur',
  },
  IT: {
    ITC1:'21|Piedmont',
    ITC3:'42|Liguria',
    ITC4:'25|Lombardy',
    ITH3:'34|Veneto',
    ITH4:'36|Friuli-Venezia Giulia',
    ITH5:'45|Emilia-Romagna',
    ITI1:'52|Tuscany',
    ITI2:'55|Umbria',
    ITI3:'57|Marche',
    ITI4:'62|Lazio',
    ITC2:'23|Aosta Valley', ITH1:'BZ|South Tyrol / Südtirol', ITH2:'TN|Trentino',
    ITF1:'65|Abruzzo',
    ITF2:'67|Molise',
    ITF3:'72|Campania',
    ITF4:'75|Apulia',
    ITF5:'77|Basilicata',
    ITF6:'78|Calabria',
    ITG1:'82|Sicily', ITG2:'88|Sardinia',
  },
  BE: {
    BE1:'BRU|Brussels', BE2:'VLG|Flanders', BE3:'WAL|Wallonia', BE336:'DE|German-speaking Community',
  },
  AT: {
    'AT11,AT12,AT13,AT21,AT22,AT31,AT32,AT34':'0|Rest of Austria', AT33:'7|Tyrol',
  },
  BA: {
    BA01:'BIH|Federation of Bosnia and Herzegovina', BA02:'SRP|Republika Srpska', BA03:'BRC|Brčko District',
  },
  NL: {
    'NL21,NL22,NL23,NL32,NL35,NL36,NL42':'0|Rest of Netherlands', NL12:'FR|Friesland',
    NL11:'GR|Groningen', NL13:'DR|Drenthe', NL34:'ZE|Zeeland', NL41:'NB|North Brabant',
  },
  PL: {
    'PL21,PL41,PL42,PL43,PL51,PL61,PL62,PL63,PL71,PL72,PL81,PL82,PL84,PL91,PL92':'0|Rest of Poland',
    PL52:'16|Opole', PL22:'24|Silesia',
  },
  PT: {
    'PT11,PT15,PT19,PT1A,PT1B,PT1C,PT1D,PT20':'0|Mainland Portugal & Azores', PT30:'30|Madeira',
  },
  RO: {
    'RO21,RO22,RO31,RO32,RO41':'0|Rest of Romania', 'RO11,RO12,RO42':'TR|Transylvania',
  },
  RS: {
    RS11:'00|Belgrade', RS12:'VO|Vojvodina', RS21:'W|Šumadija and Western Serbia', RS22:'E|Southern and Eastern Serbia',
  },
  CH: {
    'CH011,CH012,CH021,CH022,CH023,CH024,CH025,CH031,CH032,CH033,CH040,CH051,CH052,CH053,CH054,CH055,CH056,CH057,CH061,CH062,CH063,CH065':'0|Rest of Switzerland',
    CH013:'GE|Geneva', CH064:'OW|Obwalden', CH070:'TI|Ticino', CH066:'ZG|Zug',
  },
  CZ: {
    CZ020:'20|Central Bohemia',
    CZ032:'32|Plzeň',
    CZ041:'41|Karlovy Vary',
    CZ052:'52|Hradec Králové',
    CZ053:'53|Pardubice',
    CZ063:'63|Vysočina',
    CZ064:'64|South Moravia',
    CZ071:'71|Olomouc',
    CZ072:'72|Zlín',
    CZ010:'10|Prague', CZ031:'31|South Bohemia', CZ042:'42|Ústí nad Labem', CZ051:'51|Liberec', CZ080:'80|Moravian-Silesian',
  },
  HR: {
    'HR021,HR027,HR028,HR032,HR033,HR034,HR035,HR037,HR050,HR063,HR064,HR065':'0|Rest of Croatia',
    HR036:'18|Istria', HR031:'08|Primorje-Gorski Kotar',
    'HR022,HR023,HR024,HR025,HR026':'SL|Slavonia and Baranja',
    'HR061,HR062':'NW|North Croatia',
  },
  LV: {
    'LV005,LV009,LV00A,LV00C':'0|Rest of Latvia', LV00B:'KUR|Kurzeme',
  },
  MT: {
    MT001:'0|Malta', MT002:'GOZ|Gozo',
  },
  SE: {
    'SE110,SE123,SE124,SE125,SE213,SE214,SE221,SE231,SE232,SE322':'0|Rest of Sweden',
    SE121:'C|Uppsala', SE122:'D|Södermanland', SE211:'F|Jönköping', SE212:'G|Kronoberg',
    SE224:'M|Skåne', SE311:'S|Värmland', SE312:'W|Dalarna', SE313:'X|Gävleborg',
    SE321:'Y|Västernorrland', SE331:'AC|Västerbotten', SE332:'BD|Norrbotten',
  },
  NO: {
    'NO020,NO060,NO071,NO072,NO083,NO084,NO085,NO092,NO093,NO094,NO0A1,NO0A2,NO0B2':'0|Rest of Norway',
    NO081:'03|Oslo', NO0A3:'15|Møre og Romsdal',
    NO073:'56|Finnmark',
  },
};

const sources = {
  countries:'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_50m_admin_0_countries.geojson',
  subunits:'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_50m_admin_0_map_subunits.geojson',
  osm_iq_krg:'https://nominatim.openstreetmap.org/lookup?osm_ids=R5392650,R3829510,R11069936,R3829511,R11063403,R304934&format=jsonv2&polygon_geojson=1&polygon_threshold=0',
  tiny:'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_50m_admin_0_tiny_countries.geojson',
  disputed:'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_50m_admin_0_breakaway_disputed_areas.geojson',
  admin1:'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_50m_admin_1_states_provinces.geojson',
  admin1_10m:'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_10m_admin_1_states_provinces.geojson',
  uk2016:'https://raw.githubusercontent.com/eurostat/Nuts2json/8186be451525164ea24b43560cb943fda7c5520c/pub/v2/2016/4326/20M/3.json',
  nuts1:'https://raw.githubusercontent.com/eurostat/Nuts2json/8186be451525164ea24b43560cb943fda7c5520c/pub/v2/2024/4326/20M/1.json',
  nuts2:'https://raw.githubusercontent.com/eurostat/Nuts2json/8186be451525164ea24b43560cb943fda7c5520c/pub/v2/2024/4326/20M/2.json',
  nuts3:'https://raw.githubusercontent.com/eurostat/Nuts2json/8186be451525164ea24b43560cb943fda7c5520c/pub/v2/2024/4326/20M/3.json',
};

const microstates = new Set(['AD','LI','LU','MC','SM','VA','GI','JE','GG','IM','MT']);
const mainlandWindow = [-32, 25, 68, 81.5];
const greenlandWindow = [-76, 59, -10, 84];
const northAmericaWindow = [-179.9, 7, -10, 84];
const worldWindow = [-180, -58, 200, 84];
const usContiguousWindow = [-126, 24, -66, 50];
const alaskaWindow = [-179.9, 51, -129, 72];
const hawaiiWindow = [-161, 18.5, -154.5, 22.5];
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

function usStates(admin1) {
  const usAllFeats = admin1.features.filter(f => f.properties.iso_a2 === 'US');
  const usCustomLabels = {
    'US-MI': [-84.6, 44.3], 'US-FL': [-81.6, 28.4], 'US-LA': [-92.0, 31.0],
    'US-MD': [-76.7, 39.0], 'US-DE': [-75.5, 39.0], 'US-RI': [-71.5, 41.7],
    'US-NJ': [-74.5, 40.1], 'US-CT': [-72.7, 41.6], 'US-MA': [-71.8, 42.3],
  };
  return usAllFeats
      .sort((a, b) => a.properties.iso_3166_2.localeCompare(b.properties.iso_3166_2))
      .map(f => {
        const id = f.properties.iso_3166_2;
        const name = f.properties.name;
        if (id === 'US-AK') return { id, name, paths: packRings(featureRings(f), alaskaWindow, 0.03), label: [-152.5, 64.5] };
        if (id === 'US-HI') return { id, name, paths: packRings(featureRings(f), hawaiiWindow, 0.01), label: [-156.5, 20.4] };
        if (id === 'US-DC') return { id, name, paths: packRings(featureRings(f), usContiguousWindow, 0), label: [-77.03, 38.9], point: true };
        const paths = packRings(featureRings(f), usContiguousWindow, 0);
        return { id, name, paths, label: usCustomLabels[id] ?? centroid(paths) };
      });
}

function australianRegions(admin1) {
  const ids = new Set(['AU-NSW','AU-WA','AU-ACT','AU-NT','AU-QLD','AU-SA','AU-TAS','AU-VIC']);
  return admin1.features.filter(f => ids.has(f.properties.iso_3166_2)).map(f => {
    const { iso_3166_2: id, name } = f.properties;
    const paths = packRings(featureRings(f), worldWindow, 0);
    return { id, name, paths, label: centroid(paths) };
  }).sort((a,b) => a.id.localeCompare(b.id));
}

function iranRegions(features, paths) {
  const groups = [
    ['IR-0', 'Rest of Iran', []],
    ['IR-KR', 'Iranian Kurdistan', ['Kurdistan','Kermanshah','West Azerbaijan','Ilam']],
    ['IR-AZ', 'Iranian Azerbaijan', ['East Azerbaijan','Ardabil','Zanjan']],
    ['IR-LO', 'Lorestan', ['Lorestan']],
    ['IR-GO', 'Golestan (Turkmensahra)', ['Golestan']],
    ['IR-FA', 'Fars', ['Fars']],
    ['IR-KZ', 'Khuzestan (Ahwaz)', ['Khuzestan']],
    ['IR-SB', 'Sistan and Baluchestan', ['Sistan and Baluchestan']],
  ];
  // Keep only province edges shared by two different selection regions.
  const edges = new Map(), borders = new Map();
  for (const feature of features) {
    if (feature.properties.iso_a2 !== 'IR') continue;
    const owner = Math.max(0, groups.findIndex(([,,names]) => names.includes(feature.properties.name_en)));
    for (const ring of featureRings(feature)) {
      for (let i=1; i<ring.length; i++) {
        const a = ring[i-1], b = ring[i];
        const other = edges.get(b+'|'+a);
        if (other === undefined) edges.set(a+'|'+b,owner);
        else if (owner !== other) {
          const key = [owner,other].sort().join('');
          if (!borders.has(key)) borders.set(key,new Map());
          if (owner < other) borders.get(key).set(String(a),b);
          else borders.get(key).set(String(b),a);
        }
      }
    }
  }

  // Simplify each continuous divider once, retaining all three-way junctions.
  const arcs = groups.map(() => []);
  for (const [pair, next] of borders) {
    const ends = new Set([...next.values()].map(String));
    const starts = [...next.keys()].filter(a => !ends.has(a));
    if (!starts.length) starts.push(next.keys().next().value); // enclosed Fars
    for (const start of starts) {
      const line = [start.split(',').map(Number)];
      let key = start;
      while (next.has(key)) {
        const point = next.get(key);
        next.delete(key);
        line.push(point);
        key = String(point);
      }
      const arc = simplify(line,0.012).map(p => p.map(rounded));
      arcs[pair[0]].push(arc);
      arcs[pair[1]].push(arc.toReversed());
    }
    if (next.size) throw new Error('Untraced Iranian border '+pair);
  }

  // Open ends meet the lower-resolution national outline. Snap both sides
  // to the same vertex and follow the mainland clockwise between junctions.
  const [main,...islands] = paths.toSorted((a,b) => b.length-a.length);
  const coast = Array.from({length:main.length/2},(_,i) => main.slice(i*2,i*2+2));
  const nearest = ([x,y]) => {
    const distances = coast.map(([u,v]) => (x-u)**2+(y-v)**2);
    const distance = Math.min(...distances);
    if (distance > 0.35**2) throw new Error('Unmatched inland junction in Iran');
    return distances.indexOf(distance);
  };
  return groups.map(([id,name],index) => {
    const lines = arcs[index];
    if (!lines.length) throw new Error('Missing Iranian region '+id);
    const starts = new Map(lines.map(line => [String(line[0]),line]));
    const ends = new Set(lines.map(line => String(line.at(-1))));
    const entries = lines.filter(line => !ends.has(String(line[0])));
    for (const line of lines) {
      if (starts.has(String(line.at(-1)))) continue;
      const from = nearest(line.at(-1));
      const steps = i => (i-from+coast.length)%coast.length;
      const entry = entries.toSorted((a,b) => steps(nearest(a[0]))-steps(nearest(b[0])))[0];
      const to = nearest(entry[0]);
      line.pop();
      line.push(...coast.concat(coast).slice(from,from+steps(to)+1));
      entry[0] = coast[to];
    }
    starts.clear();
    for (const line of lines) starts.set(String(line[0]),line);
    const rings = [];
    while (starts.size) {
      const start = starts.keys().next().value;
      let key = start;
      const ring = [];
      do {
        const line = starts.get(key);
        if (!line) throw new Error('Broken Iranian boundary '+id);
        starts.delete(key);
        ring.push(...line.slice(0,-1));
        key = String(line.at(-1));
      } while (key !== start);
      rings.push(ring.flat());
    }
    if (index === 0) rings.push(...islands);
    return {id,name,paths:rings,label:centroid(rings)};
  });
}

function buildIraq(raw, countries) {
  // OSM R5392650 plus Akre, Bardarash, Shekhan and Kifri, excluding Makhmur.
  const osmById = Object.fromEntries(raw.osm_iq_krg.map(x => ['R' + x.osm_id, x.geojson]));
  const osmToRings = g => g.type === 'Polygon' ? g.coordinates : g.type === 'MultiPolygon' ? g.coordinates.flat() : [];
  const ringSignedArea = ring => {
    let a = 0;
    for (let i = 0; i < ring.length - 1; i++) a += ring[i][0] * ring[i + 1][1] - ring[i + 1][0] * ring[i][1];
    return a / 2;
  };
  const orientCCW = ring => ringSignedArea(ring) < 0 ? [...ring].reverse() : ring;
  const dissolveOsmRings = rings => {
    const key = p => `${p[0].toFixed(5)},${p[1].toFixed(5)}`;
    const edgeMap = new Map();
    const ptMap = new Map();
    for (const ring of rings) {
      for (let i = 0; i < ring.length - 1; i++) {
        const a = key(ring[i]), b = key(ring[i + 1]);
        if (a === b) continue;
        ptMap.set(a, ring[i]);
        ptMap.set(b, ring[i + 1]);
        const rev = `${b}|${a}`;
        if (edgeMap.has(rev)) edgeMap.delete(rev);
        else edgeMap.set(`${a}|${b}`, [a, b]);
      }
    }
    const adj = new Map();
    for (const [a, b] of edgeMap.values()) {
      if (!adj.has(a)) adj.set(a, []);
      adj.get(a).push(b);
    }
    const out = [];
    const used = new Set();
    for (const [eKey, [start, next]] of edgeMap.entries()) {
      if (used.has(eKey)) continue;
      const ring = [ptMap.get(start)];
      used.add(eKey);
      let cur = next;
      while (cur !== start) {
        ring.push(ptMap.get(cur));
        const nxt = (adj.get(cur) || []).find(n => !used.has(`${cur}|${n}`));
        if (!nxt) break;
        used.add(`${cur}|${nxt}`);
        cur = nxt;
      }
      ring.push(ring[0]);
      out.push(ring);
    }
    return out.sort((a, b) => Math.abs(ringSignedArea(b)) - Math.abs(ringSignedArea(a)));
  };
  const krgDissolved = dissolveOsmRings(['R5392650', 'R3829510', 'R11069936', 'R3829511', 'R11063403'].flatMap(id => osmToRings(osmById[id]).map(orientCCW)))[0];
  const iqOuterRings = osmToRings(osmById['R304934']).map(orientCCW);

  // Only the inland arc belongs here. OSM's national relation includes territorial waters.
  const exterior = new Set(iqOuterRings.flat().map(String));
  const ring = krgDissolved.slice(0,-1);
  const first = ring.findIndex(p => exterior.has(String(p)));
  if (first < 0) throw new Error('Kurdistan Region does not meet the Iraqi border');
  const cycle = [...ring.slice(first), ...ring.slice(0,first+1)];
  let divider = [], start = 0;
  for (let i=1; i<cycle.length; i++) {
    if (!exterior.has(String(cycle[i]))) continue;
    if (i-start+1 > divider.length) divider = cycle.slice(start,i+1);
    start = i;
  }

  // Retain the same Natural Earth vertices as the six surrounding countries,
  // plus the short stretch of coast between Kuwait and Iran.
  const neighbors = new Set();
  for (const country of countries) {
    if (!['TR','IR','KW','SA','JO','SY'].includes(country.id)) continue;
    for (const path of country.paths) {
      for (let i=0; i<path.length; i+=2) neighbors.add(path[i]+','+path[i+1]);
    }
  }
  const iraq = raw.countries.features.find(f => f.properties.ISO_A2_EH === 'IQ');
  const outline = featureRings(iraq)[0].slice(0,-1).map(p=>p.map(rounded))
    .filter(p=>neighbors.has(String(p)) || (p[0] > 47.98 && p[1] < 30.05));

  // Project each junction onto the land outline before sharing the simplified arc.
  function junction([x,y]) {
    let best = Infinity, index, point;
    for (let i=0; i<outline.length; i++) {
      const [a,b] = outline[i], [c,d] = outline[(i+1)%outline.length];
      const dx=c-a, dy=d-b;
      const t=Math.max(0,Math.min(1,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy)));
      const candidate = [rounded(a+t*dx),rounded(b+t*dy)];
      const distance = Math.hypot(x-candidate[0],y-candidate[1]);
      if (distance < best) {
        best = distance;
        index = i+1;
        point = candidate;
      }
    }
    if (best > 0.05) throw new Error('Unexpected Iraqi border junction');
    if (!outline.some(p=>samePoint(p,point))) outline.splice(index,0,point);
    return point;
  }
  if (divider.length < 3 || divider[0][0] >= divider.at(-1)[0]) throw new Error('Invalid Kurdistan Region divider');
  const west = junction(divider[0]), east = junction(divider.at(-1));
  const w = outline.findIndex(p=>samePoint(p,west)), e = outline.findIndex(p=>samePoint(p,east));
  const interior = simplify(divider,0.02).slice(1,-1).map(p=>p.map(rounded));
  const arc = (a,b) => a<b ? outline.slice(a,b+1) : [...outline.slice(a),...outline.slice(0,b+1)];
  const iqOuterPaths = [outline.flat()];
  const iqFedPaths = [[...arc(e,w),...interior].flat()];
  const krgPaths = [[...arc(w,e),...interior.reverse()].flat()];
  return {
    id: 'IQ',
    name: 'Iraq',
    continent: 'AS',
    paths: iqOuterPaths,
    label: [43.68, 33.22],
    regions: [
      { id: 'IQ-0', name: 'Iraq', paths: iqFedPaths, label: centroid(iqFedPaths) },
      { id: 'IQ-KR', name: 'Kurdistan Region', paths: krgPaths, label: centroid(krgPaths) },
    ],
  };
}

const dissolveAdmin1Group = (features, { window: win = worldWindow, tolerance = 0.015 } = {}) => {
  const key = p => `${p[0].toFixed(4)},${p[1].toFixed(4)}`;
  const edgeMap = new Map();
  const ptMap = new Map();
  for (const f of features) {
    for (const ring of featureRings(f)) {
      for (let i = 0; i < ring.length - 1; i++) {
        const a = key(ring[i]), b = key(ring[i + 1]);
        if (a === b) continue;
        ptMap.set(a, ring[i]);
        ptMap.set(b, ring[i + 1]);
        const rev = `${b}|${a}`;
        if (edgeMap.has(rev)) edgeMap.delete(rev);
        else edgeMap.set(`${a}|${b}`, [a, b]);
      }
    }
  }
  const adj = new Map();
  for (const [a, b] of edgeMap.values()) {
    if (!adj.has(a)) adj.set(a, []);
    adj.get(a).push(b);
  }
  const rings = [];
  const used = new Set();
  for (const [eKey, [start, next]] of edgeMap.entries()) {
    if (used.has(eKey)) continue;
    const ring = [ptMap.get(start)];
    used.add(eKey);
    let cur = next;
    while (cur !== start) {
      ring.push(ptMap.get(cur));
      const nxt = (adj.get(cur) || []).find(n => !used.has(`${cur}|${n}`));
      if (!nxt) break;
      used.add(`${cur}|${nxt}`);
      cur = nxt;
    }
    ring.push(ring[0]);
    rings.push(ring);
  }
  return packRings(rings, win, tolerance);
};
const buildGroupedRegions = (features, groups, { window: win = worldWindow, tolerance = 0.015 } = {}) => {
  const out = [];
  const claimed = new Set();
  for (const g of groups) {
    if (g.rest) continue;
    const matched = features.filter(f => g.match(f));
    for (const f of matched) claimed.add(f);
    const paths = dissolveAdmin1Group(matched, { window: win, tolerance: g.point ? 0.003 : tolerance });
    out.push({ id: g.id, name: g.name, paths, label: g.label ?? centroid(paths), ...(g.point ? { point: true } : {}) });
  }
  const restGroup = groups.find(g => g.rest);
  if (restGroup) {
    const restFeats = features.filter(f => !claimed.has(f));
    const paths = dissolveAdmin1Group(restFeats, { window: win, tolerance });
    out.unshift({ id: restGroup.id, name: restGroup.name, paths, label: restGroup.label ?? centroid(paths) });
  }
  return out;
};

function updatePartyRegions(countries, features) {
  const provinces = {
    'AR-N': 'Misiones', 'AR-Q': 'Neuquén', 'AR-R': 'Río Negro',
    'AR-T': 'Tucumán', 'AR-W': 'Corrientes', 'AR-J': 'San Juan',
    'AR-Z': 'Santa Cruz', 'AR-V': 'Tierra del Fuego', 'AR-S': 'Santa Fe',
    'AR-X': 'Córdoba', 'AR-G': 'Santiago del Estero',
    'AR-A': 'Salta', 'AR-K': 'Catamarca', 'AR-U': 'Chubut',
  };
  const argentina = countries.find(c => c.id === 'AR');
  argentina.regions = buildGroupedRegions(features.filter(f => f.properties.iso_a2 === 'AR'), [
    { id: 'AR-0', name: 'Rest of Argentina', rest: true },
    ...Object.entries(provinces).map(([id, name]) => ({ id, name, match: f => f.properties.iso_3166_2 === id })),
  ], { tolerance: 0.022 });
  const bolivia = countries.find(c => c.id === 'BO');
  bolivia.regions = buildGroupedRegions(features.filter(f => f.properties.iso_a2 === 'BO'), [
    { id: 'BO-0', name: 'Rest of Bolivia', rest: true },
    { id: 'BO-C', name: 'Cochabamba', match: f => f.properties.iso_3166_2 === 'BO-C' },
  ]);
  // Natural Earth does not divide Mudug along the Puntland–Galmudug boundary.
  const somalia = countries.find(c => c.id === 'SO');
  somalia.regions = buildGroupedRegions(features.filter(f => f.properties.iso_a2 === 'SO'), [
    { id: 'SO-0', name: 'Rest of Somalia', rest: true },
    { id: 'SO-BR', name: 'Bari and Nugaal', match: f => ['SO-BR', 'SO-NU'].includes(f.properties.iso_3166_2) },
  ], { tolerance: 0.025 });
  // Local parties may only contest elections in Aceh.
  const indonesia = countries.find(c => c.id === 'ID');
  indonesia.regions = buildGroupedRegions(features.filter(f => f.properties.iso_a2 === 'ID'), [
    { id: 'ID-0', name: 'Rest of Indonesia', rest: true },
    { id: 'ID-AC', name: 'Aceh', match: f => f.properties.iso_3166_2 === 'ID-AC' },
  ], { tolerance: 0.025 });
  const saoTome = countries.find(c => c.id === 'ST');
  splitPrincipe(saoTome);
  for (const region of [...argentina.regions, ...bolivia.regions, ...somalia.regions, ...indonesia.regions, ...saoTome.regions]) {
    if (!region.paths.length) throw new Error('Empty region ' + region.id);
  }
}

// Only Príncipe has a regional assembly. Its island lies north of 1° N.
function splitPrincipe(country) {
  country.regions = [
    { id: 'ST-0', name: 'São Tomé', paths: country.paths.filter(ring => ring[1] <= 1), label: [6.61, 0.19], point: true },
    { id: 'ST-P', name: 'Príncipe', paths: country.paths.filter(ring => ring[1] > 1), label: [7.4, 1.61], point: true },
  ];
}

// Layers for parliaments that overlap ordinary territory (web/assemblies.js).
// Countries keep their own shapes and regions. Areas are ISO 3166-2 codes, existing
// region IDs, or `<ISO3>:<name>` for a geoBoundaries unit. `overlaps` lists the
// country's other layers that use some of the same land.
function updateAssemblies(countries, features, boundaries = []) {
  for (const country of countries) delete country.assemblies;
  for (const { id, country: countryId, name, areas, note, source } of ASSEMBLIES) {
    const country = countries.find(c => c.id === countryId);
    const regions = areas.map(area => country.regions?.find(r => r.id === area));
    const paths = regions.every(Boolean) ? regions.flatMap(region => region.paths) : dissolveAdmin1Group(areas.map(code => {
      const [group, unit] = code.split(':');
      const feature = unit ? boundaries.find(f => f.properties.shapeGroup === group && f.properties.shapeName === unit)
        : features.find(f => f.properties.iso_a2 === countryId && f.properties.iso_3166_2 === code);
      if (!feature) throw new Error('Missing area ' + code + ' for ' + id);
      return feature;
    }));
    const overlaps = ASSEMBLIES.filter(other => other.id !== id && other.country === countryId && other.areas.some(area => areas.includes(area))).map(other => other.id);
    (country.assemblies ??= []).push({ id, name, paths, label: centroid(paths), note, source, ...(overlaps.length && { overlaps }) });
  }
}

function buildGeography(raw) {
  const byCode = (collection, property, code)=>collection.features.find(f=>f.properties[property]===code);
  const nuts1Reader = topologyReader(raw.nuts1);
  const nuts2Reader = topologyReader(raw.nuts2);
  const nuts3Reader = topologyReader(raw.nuts3);
  const nuts = {
    BE:nuts3Reader, DE:nuts1Reader, ES:nuts2Reader, FR:nuts3Reader, IT:nuts2Reader,
    AT:nuts2Reader, BA:nuts2Reader, NL:nuts3Reader, PL:nuts2Reader, PT:nuts2Reader,
    RO:nuts2Reader, RS:nuts2Reader, CH:nuts3Reader, CZ:nuts3Reader, HR:nuts3Reader,
    LV:nuts3Reader, MT:nuts3Reader, NO:nuts3Reader, SE:nuts3Reader,
  };
  const nutsCountryOnly = new Set(['LU']);
  const admin1Features = raw.admin1.features;
  const admin10Features = raw.admin1_10m.features;
  const buildAdmin1Regions = (features, filterFn, { window: win = worldWindow, tolerance = 0.015, idMap = {}, nameMap = {}, pointIds = new Set() } = {}) =>
    features
      .filter(filterFn)
      .map(f => {
        const rawId = f.properties.iso_3166_2;
        const id = idMap[rawId] ?? rawId;
        const name = nameMap[id] ?? f.properties.name;
        const paths = packRings(featureRings(f), win, pointIds.has(id) ? 0.002 : tolerance);
        const label = paths.length ? centroid(paths) : [rounded(f.properties.longitude), rounded(f.properties.latitude)];
        return { id, name, paths, label, ...(pointIds.has(id) ? { point: true } : {}) };
      })
      .filter(r => r.paths.length || r.point)
      .sort((a, b) => a.id.localeCompare(b.id));
  const countries = [];
  for (const [id,name] of Object.entries(countryNames)) {
    const shape = byCode(raw.countries,'ISO_A2_EH',id) ?? byCode(raw.tiny,'ISO_A2_EH',id);
    const isTranscontinental = id === 'RU' || id === 'KZ';
    const country = naturalShape(shape,id,name,{
      point:microstates.has(id),
      window:isTranscontinental ? worldWindow : undefined,
      tolerance:isTranscontinental ? 0.025 : undefined,
    });
    if (id === 'GI') updateGibraltar(country,admin10Features);
    if (isTranscontinental) {
      country.europePaths = packRings(featureRings(shape), mainlandWindow, 0.015);
      country.europeLabel = centroid(country.europePaths);
    }
    country.regions = [];
    if (nuts[id]) {
      country.paths = packRings(nuts[id]([id]), mainlandWindow,0);
      country.regions = nutsRegions(id, nuts[id]);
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
    if (id==='GB') updateUK(country,raw.uk2016);
    if (id==='MT') {
      for (const r of country.regions) r.point = true;
    }
    const autonomous = {DK:[['FO','Faroe Islands'],['GL','Greenland']],FI:[['AX','Åland']],
      CY:[['CYN','Northern Cyprus','CY-NC',['NC','TRNC']]],MD:[['PMR','Transnistria','MD-PMR',['PMR']]],
      GE:[['AB','Abkhazia','GE-AB',['AB']],['OS','South Ossetia','GE-OS',['OS']]]};
    if (autonomous[id]) {
      country.regions.push({...country,id:id+'-0',selectionId:id,regions:undefined});
      for (const [code,title,customId,partyCountries] of autonomous[id]) {
        const feature=(code==='PMR'||code==='AB'||code==='OS')?byCode(raw.disputed,'BRK_NAME',title)
          : code==='CYN'?byCode(raw.countries,'ADM0_A3',code):byCode(raw.countries,'ISO_A2_EH',code);
        const area=naturalShape(feature,customId??id+'-'+code,title,{
          inset:code==='GL'?'greenland':undefined,partyCountries:partyCountries??[code],
          point:code==='AX'||code==='FO',disputed:code==='CYN'||code==='PMR'||code==='AB'||code==='OS',
          label:code==='GL'?[-43,72]:code==='AB'?[41.0,43.1]:code==='OS'?[44.0,42.3]:undefined,
        });
        country.regions.push(area);
        if (code==='GL') country.insets=[area];
        else if (code!=='PMR'&&code!=='AB'&&code!=='OS') country.paths=[...country.paths,...area.paths];
      }
    }
    country.continent = 'EU';
    countries.push(country);
  }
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

  const usShape = byCode(raw.countries, 'ISO_A2_EH', 'US');
  const usRegions = usStates(raw.admin1);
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

  // Mexico (3 regions: Rest of Mexico, Jalisco, Sinaloa)
  const mxShape = byCode(raw.countries, 'ISO_A2_EH', 'MX');
  const mxFeats = admin10Features.filter(f => f.properties.iso_a2 === 'MX' && f.properties.iso_3166_2 && !f.properties.iso_3166_2.includes('~'));
  const mxRegions = buildGroupedRegions(mxFeats, [
    { id: 'MX-0', name: 'Rest of Mexico', rest: true },
    { id: 'MX-JAL', name: 'Jalisco', match: f => f.properties.iso_3166_2 === 'MX-JAL' },
    { id: 'MX-SIN', name: 'Sinaloa', match: f => f.properties.iso_3166_2 === 'MX-SIN' },
  ], { window: northAmericaWindow, tolerance: 0.02 });
  countries.push({
    id: 'MX',
    name: 'Mexico',
    continent: 'NA',
    paths: packRings(featureRings(mxShape), northAmericaWindow, 0.02),
    label: [-102.5, 23.6],
    regions: mxRegions,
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

  // Nicaragua (2 regions: Rest of Nicaragua, Caribbean Coast)
  const niShape = byCode(raw.countries, 'ISO_A2_EH', 'NI');
  const niFeats = admin10Features.filter(f => f.properties.iso_a2 === 'NI' && f.properties.iso_3166_2);
  const niRegions = buildGroupedRegions(niFeats, [
    { id: 'NI-0', name: 'Rest of Nicaragua', rest: true },
    { id: 'NI-CC', name: 'Caribbean Coast', match: f => f.properties.iso_3166_2 === 'NI-AN' || f.properties.iso_3166_2 === 'NI-AS' },
  ], { window: northAmericaWindow, tolerance: 0.01 });
  countries.push({
    id: 'NI',
    name: 'Nicaragua',
    continent: 'NA',
    paths: packRings(featureRings(niShape), northAmericaWindow, 0.008),
    label: [-85.2, 12.85],
    regions: niRegions,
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
    let territoryRegions = [];
    if (id === 'TT') {
      const ttFull = packRings(featureRings(byCode(raw.countries, 'ISO_A2_EH', 'TT')), northAmericaWindow, 0.002);
      const trinidadPaths = ttFull.filter(ring => ring[1] <= 11.0);
      const tobagoPaths = ttFull.filter(ring => ring[1] > 11.0);
      territoryRegions = [
        { id: 'TT-0', name: 'Trinidad', paths: trinidadPaths, label: centroid(trinidadPaths), point: true },
        { id: 'TT-TOB', name: 'Tobago', paths: tobagoPaths, label: [-60.68, 11.24], point: true },
      ];
    } else if (id === 'KN') {
      const knFull = packRings(featureRings(byCode(raw.countries, 'ISO_A2_EH', 'KN')), northAmericaWindow, 0.002);
      const stKittsPaths = knFull.filter(ring => ring[1] >= 17.20);
      const nevisPaths = knFull.filter(ring => ring[1] < 17.20);
      territoryRegions = [
        { id: 'KN-K', name: 'Saint Kitts', paths: stKittsPaths, label: [-62.75, 17.33], point: true },
        { id: 'KN-N', name: 'Nevis', paths: nevisPaths, label: [-62.58, 17.15], point: true },
      ];
    } else if (id === 'AG') {
      const agFull = packRings(featureRings(byCode(raw.countries, 'ISO_A2_EH', 'AG')), northAmericaWindow, 0.002);
      const antiguaPaths = agFull.filter(ring => ring[1] <= 17.30);
      const barbudaPaths = agFull.filter(ring => ring[1] > 17.30);
      territoryRegions = [
        { id: 'AG-0', name: 'Antigua', paths: antiguaPaths, label: [-61.80, 17.08], point: true },
        { id: 'AG-10', name: 'Barbuda', paths: barbudaPaths, label: [-61.82, 17.63], point: true },
      ];
    }
    countries.push({
      id,
      name,
      continent: 'NA',
      paths,
      label,
      ...(isPoint ? { point: true } : {}),
      regions: territoryRegions,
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

  const auShape = byCode(raw.countries, 'ISO_A2_EH', 'AU');
  const auRegions = australianRegions(raw.admin1);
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

  // Japan (JP) — 5 regions: Rest of Japan, Hokkaido, Tokyo, Aichi, Okinawa
  const jpShape = byCode(raw.countries, 'ISO_A2_EH', 'JP');
  const jpFeats = admin10Features.filter(f => f.properties.iso_a2 === 'JP' && f.properties.iso_3166_2);
  const jpRegions = buildGroupedRegions(jpFeats, [
    { id: 'JP-0', name: 'Rest of Japan', rest: true },
    { id: 'JP-01', name: 'Hokkaido', match: f => f.properties.iso_3166_2 === 'JP-01' },
    { id: 'JP-13', name: 'Tokyo', match: f => f.properties.iso_3166_2 === 'JP-13' },
    { id: 'JP-23', name: 'Aichi', match: f => f.properties.iso_3166_2 === 'JP-23' },
    { id: 'JP-47', name: 'Okinawa', match: f => f.properties.iso_3166_2 === 'JP-47' },
  ], { window: worldWindow, tolerance: 0.015 });
  countries.push({
    id: 'JP',
    name: 'Japan',
    continent: 'AS',
    paths: packRings(featureRings(jpShape), worldWindow, 0.015),
    label: [138.25, 36.2],
    regions: jpRegions,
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

  // Papua New Guinea (PG) with Bougainville (PG-NSB) as a separate-ballot autonomous region
  const pgShape = byCode(raw.countries, 'ISO_A2_EH', 'PG');
  const pgMainPaths = packRings(featureRings(pgShape), worldWindow, 0.018);
  const pgBougainvilleFeature = raw.admin1_10m.features.find(f => f.properties.iso_3166_2 === 'PG-NSB');
  const pgBougainvillePaths = pgBougainvilleFeature ? packRings(featureRings(pgBougainvilleFeature), worldWindow, 0.01) : [];
  countries.push({
    id: 'PG',
    name: 'Papua New Guinea',
    continent: 'OC',
    paths: pgMainPaths,
    label: [144.5, -6.2],
    regions: [
      { id: 'PG-0', name: 'Papua New Guinea', selectionId: 'PG', paths: pgMainPaths, label: [144.5, -6.2] },
      { id: 'PG-NSB', name: 'Bougainville', paths: pgBougainvillePaths, label: [155.4, -6.2], partyCountries: ['NSB'] },
    ],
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
    const paths = shape ? packRings(featureRings(shape), worldWindow, tol) : [];
    let islandRegions = [];
    if (id === 'MU') {
      const roFeature = admin10Features.find(f => f.properties.iso_3166_2 === 'MU-RO');
      const roPaths = roFeature ? packRings(featureRings(roFeature), worldWindow, 0.004) : [];
      islandRegions = [
        { id: 'MU-0', name: 'Mauritius', paths: [...paths], label: [57.55, -20.25], point: true },
        { id: 'MU-RO', name: 'Rodrigues', paths: roPaths, label: [63.42, -19.72], point: true },
      ];
      paths.push(...roPaths);
    }
    countries.push({
      id,
      name,
      continent,
      paths,
      label,
      ...(point ? { point: true } : {}),
      regions: islandRegions,
    });
  }

  // Malaysia (MY) — 3 regions: Peninsular Malaysia, Sabah, Sarawak
  const myShape = byCode(raw.countries, 'ISO_A2_EH', 'MY');
  const myFeats = admin10Features.filter(f => f.properties.iso_a2 === 'MY' && f.properties.iso_3166_2);
  const myRegions = buildGroupedRegions(myFeats, [
    { id: 'MY-0', name: 'Peninsular Malaysia', rest: true },
    { id: 'MY-12', name: 'Sabah', match: f => f.properties.iso_3166_2 === 'MY-12' || f.properties.iso_3166_2 === 'MY-15' },
    { id: 'MY-13', name: 'Sarawak', match: f => f.properties.iso_3166_2 === 'MY-13' },
  ], { window: worldWindow, tolerance: 0.015 });
  countries.push({
    id: 'MY',
    name: 'Malaysia',
    continent: 'AS',
    paths: packRings(featureRings(myShape), worldWindow, 0.012),
    label: [101.98, 4.21],
    regions: myRegions,
  });

  // Philippines (PH) — 7 regions: Rest of Philippines + 6 regions with strictly regional parties
  const phShape = byCode(raw.countries, 'ISO_A2_EH', 'PH');
  const phFeats = admin10Features.filter(f => f.properties.iso_a2 === 'PH');
  const phRegions = buildGroupedRegions(phFeats, [
    { id: 'PH-0', name: 'Rest of Philippines', rest: true },
    { id: 'PH-00', name: 'Metro Manila', match: f => f.properties.region === 'National Capital Region', point: true },
    { id: 'PH-05', name: 'Bicol Region', match: f => f.properties.region === 'Bicol (Region V)' },
    { id: 'PH-07', name: 'Central Visayas', match: f => f.properties.region === 'Central Visayas (Region VII)' },
    { id: 'PH-08', name: 'Eastern Visayas', match: f => f.properties.region === 'Eastern Visayas (Region VIII)' },
    { id: 'PH-11', name: 'Davao Region', match: f => f.properties.region === 'Davao (Region XI)' },
    { id: 'PH-14', name: 'Bangsamoro', match: f => f.properties.region === 'Autonomous Region in Muslim Mindanao (ARMM)' },
  ], { window: worldWindow, tolerance: 0.016 });
  countries.push({
    id: 'PH',
    name: 'Philippines',
    continent: 'AS',
    paths: packRings(featureRings(phShape), worldWindow, 0.014),
    label: [121.77, 12.88],
    regions: phRegions,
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

  // South Africa (ZA) — 3 regions: Rest of South Africa, Limpopo, Western Cape
  const zaShape = byCode(raw.countries, 'ISO_A2_EH', 'ZA');
  const zaFeats = admin1Features.filter(f => f.properties.iso_a2 === 'ZA' && f.properties.iso_3166_2);
  const zaRegions = buildGroupedRegions(zaFeats, [
    { id: 'ZA-0', name: 'Rest of South Africa', rest: true },
    { id: 'ZA-LP', name: 'Limpopo', match: f => f.properties.iso_3166_2 === 'ZA-LP' },
    { id: 'ZA-WC', name: 'Western Cape', match: f => f.properties.iso_3166_2 === 'ZA-WC' },
  ], { window: worldWindow, tolerance: 0.015 });
  countries.push({
    id: 'ZA',
    name: 'South Africa',
    continent: 'AF',
    paths: packRings(featureRings(zaShape), worldWindow, 0.015),
    label: [24.5, -29.0],
    regions: zaRegions,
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

  // Yemen (YE) — 2 regions: North Yemen (YE-N) and South Yemen (YE-S)
  const yeShape = byCode(raw.countries, 'ISO_A2_EH', 'YE');
  const yeSouthGovs = new Set(['YE-AB', 'YE-AD', 'YE-DA', 'YE-HD', 'YE-LA', 'YE-MR', 'YE-SH']);
  const yeFeats = admin10Features.filter(f => f.properties.iso_a2 === 'YE' && f.properties.iso_3166_2);
  const yeRegions = buildGroupedRegions(yeFeats, [
    { id: 'YE-N', name: 'North Yemen', rest: true },
    { id: 'YE-S', name: 'South Yemen', match: f => yeSouthGovs.has(f.properties.iso_3166_2) },
  ], { window: worldWindow, tolerance: 0.015 });
  countries.push({
    id: 'YE',
    name: 'Yemen',
    continent: 'AS',
    paths: packRings(featureRings(yeShape), worldWindow, 0.015),
    label: [48.52, 15.55],
    regions: yeRegions,
  });

  // Jordan (JO)
  const joShape = byCode(raw.countries, 'ISO_A2_EH', 'JO');
  countries.push({
    id: 'JO',
    name: 'Jordan',
    continent: 'AS',
    paths: packRings(featureRings(joShape), worldWindow, 0.012),
    label: [36.75, 31.25],
    regions: [],
  });

  // Palestine (PS) — West Bank & Gaza Strip
  const psShape = byCode(raw.countries, 'ISO_A2_EH', 'PS');
  const psRegions = buildAdmin1Regions(admin10Features, f => f.properties.iso_a2 === 'PS' && f.properties.iso_3166_2, {
    window: worldWindow,
    tolerance: 0.004,
    pointIds: new Set(['PS-GZZ']),
  });
  countries.push({
    id: 'PS',
    name: 'Palestine',
    continent: 'AS',
    paths: packRings(featureRings(psShape), worldWindow, 0.005),
    label: [35.25, 31.95],
    point: true,
    regions: psRegions,
  });

  // Build Iraq after its neighbors so it can reuse their simplified borders.
  const iraqIndex = countries.length;

  // Lebanon (LB)
  const lbShape = byCode(raw.countries, 'ISO_A2_EH', 'LB');
  countries.push({
    id: 'LB',
    name: 'Lebanon',
    continent: 'AS',
    paths: packRings(featureRings(lbShape), worldWindow, 0.006),
    label: [35.86, 33.85],
    point: true,
    regions: [],
  });

  // Syria (SY) — 3 minimal regions: Rest of Syria (SY-0), Northeast Syria (SY-NE), As-Suwayda (SY-SU)
  const syShape = byCode(raw.countries, 'ISO_A2_EH', 'SY');
  const syNeGovs = new Set(['SY-HA', 'SY-RA', 'SY-DY']);
  const syFeats = admin10Features.filter(f => f.properties.iso_a2 === 'SY' && f.properties.iso_3166_2 && !f.properties.iso_3166_2.includes('~'));
  const syRegions = buildGroupedRegions(syFeats, [
    { id: 'SY-0', name: 'Rest of Syria', rest: true },
    { id: 'SY-NE', name: 'Northeast Syria', match: f => syNeGovs.has(f.properties.iso_3166_2) },
    { id: 'SY-SU', name: 'As-Suwayda', match: f => f.properties.iso_3166_2 === 'SY-SU' },
  ], { window: worldWindow, tolerance: 0.015 });
  countries.push({
    id: 'SY',
    name: 'Syria',
    continent: 'AS',
    paths: packRings(featureRings(syShape), worldWindow, 0.015),
    label: [38.99, 34.80],
    regions: syRegions,
  });

  // Egypt (EG) — national parties only (regional/sectarian parties are prohibited by Egyptian law)
  const egShape = byCode(raw.countries, 'ISO_A2_EH', 'EG');
  countries.push({
    id: 'EG',
    name: 'Egypt',
    continent: 'AF',
    paths: packRings(featureRings(egShape), worldWindow, 0.02),
    label: [30.80, 26.82],
    regions: [],
  });

  // Iran (IR) — 8 minimal regions: Rest of Iran (IR-0), Iranian Kurdistan (IR-KR), Iranian Azerbaijan (IR-AZ), Lorestan (IR-LO), Golestan / Turkmensahra (IR-GO), Fars (IR-FA), Khuzestan (IR-KZ), Sistan and Baluchestan (IR-SB)
  const irShape = byCode(raw.countries, 'ISO_A2_EH', 'IR');
  const irPaths = packRings(featureRings(irShape), worldWindow, 0.02);
  countries.push({
    id: 'IR',
    name: 'Iran',
    continent: 'AS',
    paths: irPaths,
    label: [53.69, 32.43],
    regions: iranRegions(admin10Features,irPaths),
  });

  countries.splice(iraqIndex, 0, buildIraq(raw, countries));

  // Central Asia: Uzbekistan (UZ), Kyrgyzstan (KG), Tajikistan (TJ), Turkmenistan (TM)
  // (Kazakhstan KZ is already included in transcontinental Europe/Asia)
  const uzShape = byCode(raw.countries, 'ISO_A2_EH', 'UZ');
  countries.push({
    id: 'UZ',
    name: 'Uzbekistan',
    continent: 'AS',
    paths: packRings(featureRings(uzShape), worldWindow, 0.02),
    label: [64.58, 41.38],
    regions: [],
  });
  const kgShape = byCode(raw.countries, 'ISO_A2_EH', 'KG');
  countries.push({
    id: 'KG',
    name: 'Kyrgyzstan',
    continent: 'AS',
    paths: packRings(featureRings(kgShape), worldWindow, 0.015),
    label: [74.77, 41.20],
    regions: [],
  });
  const tjShape = byCode(raw.countries, 'ISO_A2_EH', 'TJ');
  const tjFeats = admin10Features.filter(f => f.properties.iso_a2 === 'TJ' && f.properties.iso_3166_2 && !f.properties.iso_3166_2.includes('~'));
  const tjRegions = buildGroupedRegions(tjFeats, [
    { id: 'TJ-0', name: 'Rest of Tajikistan', rest: true },
    { id: 'TJ-GB', name: 'Gorno-Badakhshan', match: f => f.properties.iso_3166_2 === 'TJ-GB' || /badakhshan/i.test(f.properties.name || '') },
  ], { window: worldWindow, tolerance: 0.015 });
  countries.push({
    id: 'TJ',
    name: 'Tajikistan',
    continent: 'AS',
    paths: packRings(featureRings(tjShape), worldWindow, 0.015),
    label: [71.28, 38.86],
    regions: tjRegions,
  });
  const tmShape = byCode(raw.countries, 'ISO_A2_EH', 'TM');
  countries.push({
    id: 'TM',
    name: 'Turkmenistan',
    continent: 'AS',
    paths: packRings(featureRings(tmShape), worldWindow, 0.02),
    label: [59.56, 38.97],
    regions: [],
  });

  // North Africa & Maghreb: Morocco (MA), Western Sahara (EH), Algeria (DZ), Tunisia (TN), Libya (LY), Sudan (SD), Mauritania (MR)
  // (Egypt EG is already included above)
  const maShape = byCode(raw.countries, 'ISO_A2_EH', 'MA');
  countries.push({
    id: 'MA',
    name: 'Morocco',
    continent: 'AF',
    paths: packRings(featureRings(maShape), worldWindow, 0.02),
    label: [-7.09, 31.79],
    regions: [],
  });
  const ehShape = byCode(raw.countries, 'ISO_A2_EH', 'EH') ?? byCode(raw.countries, 'ADM0_A3', 'SAH');
  countries.push({
    id: 'EH',
    name: 'Western Sahara',
    continent: 'AF',
    paths: packRings(featureRings(ehShape), worldWindow, 0.02),
    label: [-12.89, 24.22],
    regions: [],
  });
  const dzShape = byCode(raw.countries, 'ISO_A2_EH', 'DZ');
  const dzFeats = admin10Features.filter(f => f.properties.iso_a2 === 'DZ' && f.properties.iso_3166_2 && !f.properties.iso_3166_2.includes('~'));
  const dzKbRe = /tizi|b[eé]ja|bou[iï]ra|boumerd/i;
  const dzRegions = buildGroupedRegions(dzFeats, [
    { id: 'DZ-0', name: 'Rest of Algeria', rest: true },
    { id: 'DZ-KB', name: 'Kabylia', match: f => dzKbRe.test(f.properties.name || '') },
  ], { window: worldWindow, tolerance: 0.02 });
  countries.push({
    id: 'DZ',
    name: 'Algeria',
    continent: 'AF',
    paths: packRings(featureRings(dzShape), worldWindow, 0.025),
    label: [1.66, 28.03],
    regions: dzRegions,
  });
  const tnShape = byCode(raw.countries, 'ISO_A2_EH', 'TN');
  countries.push({
    id: 'TN',
    name: 'Tunisia',
    continent: 'AF',
    paths: packRings(featureRings(tnShape), worldWindow, 0.015),
    label: [9.54, 33.89],
    regions: [],
  });
  const lyShape = byCode(raw.countries, 'ISO_A2_EH', 'LY');
  countries.push({
    id: 'LY',
    name: 'Libya',
    continent: 'AF',
    paths: packRings(featureRings(lyShape), worldWindow, 0.025),
    label: [17.23, 26.34],
    regions: [],
  });
  const sdShape = byCode(raw.countries, 'ISO_A2_EH', 'SD');
  const sdFeats = admin10Features.filter(f => f.properties.iso_a2 === 'SD' && f.properties.iso_3166_2 && !f.properties.iso_3166_2.includes('~'));
  const sdEsRe = /red sea|kassala|qadarif|gedaref/i;
  const sdRegions = buildGroupedRegions(sdFeats, [
    { id: 'SD-0', name: 'Rest of Sudan', rest: true },
    { id: 'SD-NO', name: 'Northern State (Nubia)', match: f => f.properties.iso_3166_2 === 'SD-NO' || /^northern$/i.test((f.properties.name || '').trim()) },
    { id: 'SD-ES', name: 'Eastern Sudan', match: f => sdEsRe.test(f.properties.name || '') },
  ], { window: worldWindow, tolerance: 0.025 });
  countries.push({
    id: 'SD',
    name: 'Sudan',
    continent: 'AF',
    paths: packRings(featureRings(sdShape), worldWindow, 0.025),
    label: [30.22, 15.86],
    regions: sdRegions,
  });
  const mrShape = byCode(raw.countries, 'ISO_A2_EH', 'MR');
  countries.push({
    id: 'MR',
    name: 'Mauritania',
    continent: 'AF',
    paths: packRings(featureRings(mrShape), worldWindow, 0.025),
    label: [-10.94, 21.01],
    regions: [],
  });

  // East Asia additions: China (CN), North Korea (KP), Mongolia (MN)
  const cnShape = byCode(raw.countries, 'ISO_A2_EH', 'CN');
  const cnFeats = admin10Features.filter(f => f.properties.iso_a2 === 'CN' && f.properties.iso_3166_2 && !f.properties.iso_3166_2.includes('~'));
  const cnRegions = buildGroupedRegions(cnFeats, [
    { id: 'CN-0', name: 'Rest of China', rest: true },
    { id: 'CN-XZ', name: 'Tibet', match: f => f.properties.iso_3166_2 === 'CN-XZ' || /xizang|tibet/i.test(f.properties.name || '') },
    { id: 'CN-XJ', name: 'Xinjiang', match: f => f.properties.iso_3166_2 === 'CN-XJ' || /xinjiang/i.test(f.properties.name || '') },
    { id: 'CN-SH', name: 'Shanghai', match: f => f.properties.iso_3166_2 === 'CN-SH' || /shanghai/i.test(f.properties.name || '') },
  ], { window: worldWindow, tolerance: 0.03 });
  countries.push({
    id: 'CN',
    name: 'China',
    continent: 'AS',
    paths: packRings(featureRings(cnShape), worldWindow, 0.03),
    label: [104.20, 35.86],
    regions: cnRegions,
  });
  const kpShape = byCode(raw.countries, 'ISO_A2_EH', 'KP');
  countries.push({
    id: 'KP',
    name: 'North Korea',
    continent: 'AS',
    paths: packRings(featureRings(kpShape), worldWindow, 0.015),
    label: [127.51, 40.34],
    regions: [],
  });
  const mnShape = byCode(raw.countries, 'ISO_A2_EH', 'MN');
  countries.push({
    id: 'MN',
    name: 'Mongolia',
    continent: 'AS',
    paths: packRings(featureRings(mnShape), worldWindow, 0.025),
    label: [103.85, 46.86],
    regions: [],
  });
  const hkShape = byCode(raw.countries, 'ISO_A2_EH', 'HK') ?? byCode(raw.countries, 'ADM0_A3', 'HKG');
  countries.push({
    id: 'HK',
    name: 'Hong Kong',
    continent: 'AS',
    paths: hkShape ? packRings(featureRings(hkShape), worldWindow, 0.003) : packRings([[[113.83, 22.15], [114.41, 22.15], [114.41, 22.56], [113.83, 22.56], [113.83, 22.15]]], worldWindow, 0.003),
    label: [114.17, 22.32],
    point: true,
    regions: [],
  });
  const moShape = byCode(raw.countries, 'ISO_A2_EH', 'MO') ?? byCode(raw.countries, 'ADM0_A3', 'MAC');
  countries.push({
    id: 'MO',
    name: 'Macau',
    continent: 'AS',
    paths: moShape ? packRings(featureRings(moShape), worldWindow, 0.002) : packRings([[[113.52, 22.11], [113.60, 22.11], [113.60, 22.22], [113.52, 22.22], [113.52, 22.11]]], worldWindow, 0.002),
    label: [113.54, 22.20],
    point: true,
    regions: [],
  });

  // Mainland Southeast Asia: Vietnam (VN), Laos (LA), Cambodia (KH)
  const vnShape = byCode(raw.countries, 'ISO_A2_EH', 'VN');
  countries.push({
    id: 'VN',
    name: 'Vietnam',
    continent: 'AS',
    paths: packRings(featureRings(vnShape), worldWindow, 0.02),
    label: [108.28, 14.06],
    regions: [],
  });
  const laShape = byCode(raw.countries, 'ISO_A2_EH', 'LA');
  countries.push({
    id: 'LA',
    name: 'Laos',
    continent: 'AS',
    paths: packRings(featureRings(laShape), worldWindow, 0.015),
    label: [102.50, 19.86],
    regions: [],
  });
  const khShape = byCode(raw.countries, 'ISO_A2_EH', 'KH');
  countries.push({
    id: 'KH',
    name: 'Cambodia',
    continent: 'AS',
    paths: packRings(featureRings(khShape), worldWindow, 0.015),
    label: [104.99, 12.57],
    regions: [],
  });

  // South-Central Asia: Afghanistan (AF)
  const afShape = byCode(raw.countries, 'ISO_A2_EH', 'AF');
  countries.push({
    id: 'AF',
    name: 'Afghanistan',
    continent: 'AS',
    paths: packRings(featureRings(afShape), worldWindow, 0.02),
    label: [66.0, 33.9],
    regions: [],
  });

  // South & Southeast Asia: Myanmar (MM), Nepal (NP), Bhutan (BT), Sri Lanka (LK)
  const mmShape = byCode(raw.countries, 'ISO_A2_EH', 'MM');
  countries.push({
    id: 'MM',
    name: 'Myanmar',
    continent: 'AS',
    paths: packRings(featureRings(mmShape), worldWindow, 0.02),
    label: [96.0, 21.5],
    regions: [],
  });
  const npShape = byCode(raw.countries, 'ISO_A2_EH', 'NP');
  countries.push({
    id: 'NP',
    name: 'Nepal',
    continent: 'AS',
    paths: packRings(featureRings(npShape), worldWindow, 0.015),
    label: [84.12, 28.39],
    regions: [],
  });
  const btShape = byCode(raw.countries, 'ISO_A2_EH', 'BT');
  countries.push({
    id: 'BT',
    name: 'Bhutan',
    continent: 'AS',
    paths: packRings(featureRings(btShape), worldWindow, 0.01),
    label: [90.43, 27.51],
    regions: [],
  });
  const lkShape = byCode(raw.countries, 'ISO_A2_EH', 'LK');
  countries.push({
    id: 'LK',
    name: 'Sri Lanka',
    continent: 'AS',
    paths: packRings(featureRings(lkShape), worldWindow, 0.015),
    label: [80.77, 7.87],
    regions: [],
  });
  // Pakistan (PK) — 6 minimal regions: Punjab & Islamabad (PK-PB), Sindh (PK-SD), Khyber Pakhtunkhwa (PK-KP, incl. former FATA), Balochistan (PK-BA), Azad Jammu and Kashmir (PK-JK), Gilgit-Baltistan (PK-GB)
  const pkShape = byCode(raw.countries, 'ISO_A2_EH', 'PK');
  const pkFeats = admin10Features.filter(f => f.properties.iso_a2 === 'PK' && f.properties.iso_3166_2);
  const pkRegions = buildGroupedRegions(pkFeats, [
    { id: 'PK-PB', name: 'Punjab & Islamabad', match: f => f.properties.iso_3166_2 === 'PK-PB' || f.properties.iso_3166_2 === 'PK-IS' },
    { id: 'PK-SD', name: 'Sindh', match: f => f.properties.iso_3166_2 === 'PK-SD' },
    { id: 'PK-KP', name: 'Khyber Pakhtunkhwa', match: f => f.properties.iso_3166_2 === 'PK-KP' || f.properties.iso_3166_2 === 'PK-TA' },
    { id: 'PK-BA', name: 'Balochistan', match: f => f.properties.iso_3166_2 === 'PK-BA' },
    { id: 'PK-JK', name: 'Azad Jammu and Kashmir', match: f => f.properties.iso_3166_2 === 'PK-JK' },
    { id: 'PK-GB', name: 'Gilgit-Baltistan', match: f => f.properties.iso_3166_2 === 'PK-GB' },
  ], { window: worldWindow, tolerance: 0.02 });
  countries.push({
    id: 'PK',
    name: 'Pakistan',
    continent: 'AS',
    paths: packRings(featureRings(pkShape), worldWindow, 0.02),
    label: [69.35, 30.38],
    regions: pkRegions,
  });

  // Bangladesh (BD) — 2 minimal regions: Rest of Bangladesh (BD-0) and Chittagong Division (BD-B, for CHT regional parties PCJSS/UPDF)
  const bdShape = byCode(raw.countries, 'ISO_A2_EH', 'BD');
  const bdFeats = admin10Features.filter(f => f.properties.iso_a2 === 'BD' && f.properties.iso_3166_2);
  const bdRegions = buildGroupedRegions(bdFeats, [
    { id: 'BD-0', name: 'Rest of Bangladesh', rest: true },
    { id: 'BD-B', name: 'Chittagong Division', match: f => f.properties.iso_3166_2 === 'BD-B' },
  ], { window: worldWindow, tolerance: 0.015 });
  countries.push({
    id: 'BD',
    name: 'Bangladesh',
    continent: 'AS',
    paths: packRings(featureRings(bdShape), worldWindow, 0.015),
    label: [90.35, 23.68],
    regions: bdRegions,
  });

  // India (IN) — 36 ISO 3166-2 States & Union Territories
  const inShape = byCode(raw.countries, 'ISO_A2_EH', 'IN');
  const inFeats = admin10Features.filter(f => f.properties.iso_a2 === 'IN' && f.properties.iso_3166_2 && !f.properties.iso_3166_2.includes('~'));
  const inSpecs = [...new Map(inFeats.map(f => [f.properties.iso_3166_2, f.properties.name || f.properties.iso_3166_2])).entries()]
    .sort((a, b) => a[1].localeCompare(b[1]))
    .map(([code, name]) => ({ id: code, name, match: f => f.properties.iso_3166_2 === code }));
  const inRegions = buildGroupedRegions(inFeats, inSpecs, { window: worldWindow, tolerance: 0.02 });
  countries.push({
    id: 'IN',
    name: 'India',
    continent: 'AS',
    paths: packRings(featureRings(inShape), worldWindow, 0.025),
    label: [78.96, 20.59],
    regions: inRegions,
  });

  // Sahel & West/Central/East Africa: GM, SN, ML, BF, NE, TD, SS
  for (const [id, name, label, tol] of [
    ['GM', 'The Gambia', [-15.31, 13.44], 0.008],
    ['SN', 'Senegal', [-14.45, 14.50], 0.015],
    ['ML', 'Mali', [-3.99, 17.57], 0.025],
    ['BF', 'Burkina Faso', [-1.56, 12.24], 0.015],
    ['NE', 'Niger', [8.08, 17.61], 0.025],
    ['TD', 'Chad', [18.73, 15.45], 0.025],
    ['SS', 'South Sudan', [30.22, 6.88], 0.02],
    ['BW', 'Botswana', [24.68, -22.33], 0.02],
    ['LS', 'Lesotho', [28.23, -29.61], 0.01],
    ['NA', 'Namibia', [18.49, -22.96], 0.025],
    ['SZ', 'Eswatini', [31.47, -26.52], 0.008],
    ['ZW', 'Zimbabwe', [29.15, -19.02], 0.02],
    ['ZM', 'Zambia', [27.85, -13.13], 0.025],
    ['AO', 'Angola', [17.87, -11.20], 0.025],
    ['MW', 'Malawi', [34.30, -13.25], 0.015],
    ['MZ', 'Mozambique', [35.53, -18.67], 0.025],
    ['MG', 'Madagascar', [46.87, -18.77], 0.025],
    ['ER', 'Eritrea', [39.78, 15.18], 0.015],
    ['DJ', 'Djibouti', [42.59, 11.83], 0.008],
    ['SO', 'Somalia', [46.20, 5.15], 0.025],
  ]) {
    const shp = byCode(raw.countries, 'ISO_A2_EH', id);
    countries.push({
      id,
      name,
      continent: 'AF',
      paths: packRings(featureRings(shp), worldWindow, tol),
      label,
      regions: [],
    });
  }
  updatePartyRegions(countries, admin10Features);
  const xsShape = byCode(raw.countries, 'ADM0_A3', 'SOL');
  countries.push({
    id: 'XS',
    name: 'Somaliland',
    continent: 'AF',
    paths: packRings(featureRings(xsShape), worldWindow, 0.015),
    label: [45.00, 9.60],
    regions: [],
  });

  // Ethiopia (ET) — 9 minimal regions matching strictly regional party availability
  const etShape = byCode(raw.countries, 'ISO_A2_EH', 'ET');
  const etFeats = admin10Features.filter(f => f.properties.iso_a2 === 'ET' && f.properties.iso_3166_2);
  const etRegions = buildGroupedRegions(etFeats, [
    { id: 'ET-0', name: 'Addis Ababa & Dire Dawa', match: f => ['ET-AA', 'ET-DD'].includes(f.properties.iso_3166_2) },
    { id: 'ET-HA', name: 'Harari', match: f => f.properties.iso_3166_2 === 'ET-HA' },
    { id: 'ET-TI', name: 'Tigray', match: f => f.properties.iso_3166_2 === 'ET-TI' },
    { id: 'ET-AM', name: 'Amhara', match: f => f.properties.iso_3166_2 === 'ET-AM' },
    { id: 'ET-OR', name: 'Oromia', match: f => f.properties.iso_3166_2 === 'ET-OR' },
    { id: 'ET-SO', name: 'Somali', match: f => f.properties.iso_3166_2 === 'ET-SO' },
    { id: 'ET-AF', name: 'Afar', match: f => f.properties.iso_3166_2 === 'ET-AF' },
    { id: 'ET-SN', name: 'Southern Ethiopia', match: f => f.properties.iso_3166_2 === 'ET-SN' },
    { id: 'ET-BE', name: 'Benishangul-Gumuz', match: f => f.properties.iso_3166_2 === 'ET-BE' },
    { id: 'ET-GA', name: 'Gambela', match: f => f.properties.iso_3166_2 === 'ET-GA' },
  ], { window: worldWindow, tolerance: 0.02 });
  countries.push({
    id: 'ET',
    name: 'Ethiopia',
    continent: 'AF',
    paths: packRings(featureRings(etShape), worldWindow, 0.025),
    label: [40.49, 9.15],
    regions: etRegions,
  });

  // Nigeria (NG), Ghana (GH), Togo (TG), Benin (BJ), Kenya (KE), Tanzania (TZ), Uganda (UG), Rwanda (RW), Burundi (BI) — unsplit national territories
  for (const [id, name, label, tol] of [
    ['NG', 'Nigeria', [8.68, 9.08], 0.025],
    ['GH', 'Ghana', [-1.02, 7.95], 0.02],
    ['TG', 'Togo', [0.82, 8.62], 0.015],
    ['BJ', 'Benin', [2.32, 9.31], 0.015],
    ['KE', 'Kenya', [37.91, 0.02], 0.025],
    ['TZ', 'Tanzania', [34.89, -6.37], 0.025],
    ['UG', 'Uganda', [32.29, 1.37], 0.02],
    ['RW', 'Rwanda', [29.87, -1.94], 0.01],
    ['BI', 'Burundi', [29.92, -3.37], 0.01],
    ['CD', 'DR Congo', [21.76, -4.04], 0.03],
    ['CI', "Côte d'Ivoire", [-5.55, 7.54], 0.02],
    ['CM', 'Cameroon', [12.35, 7.37], 0.02],
    ['GN', 'Guinea', [-9.70, 9.95], 0.02],
    ['SL', 'Sierra Leone', [-11.78, 8.46], 0.015],
    ['LR', 'Liberia', [-9.43, 6.43], 0.015],
    ['CF', 'Central African Republic', [20.94, 6.61], 0.025],
    ['CG', 'Republic of the Congo', [15.83, -0.23], 0.02],
    ['GQ', 'Equatorial Guinea', [10.27, 1.65], 0.01],
    ['GA', 'Gabon', [11.61, -0.80], 0.02],
    ['GW', 'Guinea-Bissau', [-15.18, 11.80], 0.01],
  ]) {
    const shp = byCode(raw.countries, 'ISO_A2_EH', id);
    countries.push({
      id,
      name,
      continent: 'AF',
      paths: packRings(featureRings(shp), worldWindow, tol),
      label,
      regions: [],
    });
  }

  const worldCountryCodes = new Set(['AU', 'NZ', 'JP', 'KR', 'TW', 'CO', 'CL', 'AR', 'PE', 'UY', 'BR', 'EC', 'PY', 'BO', 'GY', 'SR', 'VE', 'PG', 'ID', 'FJ', 'SB', 'VU', 'WS', 'KI', 'TO', 'CK', 'MH', 'NR', 'FM', 'PW', 'TV', 'NU', 'TK', 'NF', 'SG', 'TL', 'SA', 'AE', 'OM', 'KW', 'QA', 'BH', 'MU', 'KM', 'MV', 'CV', 'BN', 'ST', 'SC', 'MY', 'PH', 'TH', 'ZA', 'IL', 'YE', 'JO', 'PS', 'IQ', 'LB', 'SY', 'EG', 'IR', 'UZ', 'KG', 'TJ', 'TM', 'MA', 'EH', 'DZ', 'TN', 'LY', 'SD', 'MR', 'CN', 'KP', 'MN', 'HK', 'MO', 'VN', 'LA', 'KH', 'AF', 'MM', 'NP', 'BT', 'LK', 'PK', 'BD', 'IN', 'GM', 'SN', 'ML', 'BF', 'NE', 'TD', 'SS', 'BW', 'LS', 'NA', 'SZ', 'ZW', 'ZM', 'AO', 'MW', 'MZ', 'MG', 'ER', 'DJ', 'SO', 'ET', 'NG', 'GH', 'TG', 'BJ', 'KE', 'TZ', 'UG', 'RW', 'BI', 'CD', 'CI', 'CM', 'GN', 'SL', 'LR', 'CF', 'CG', 'GQ', 'GA', 'GW']);

  // Layers need geoBoundaries files as well, so --party-regions adds them afterwards.

  const context = raw.countries.features.filter(({properties:p})=>
    !countryNames[p.ISO_A2_EH]&&!['AX','FO','GL'].includes(p.ISO_A2_EH)&&p.ADM0_A3!=='CYN')
    .map(feature=>packRings(featureRings(feature))).filter(paths=>paths.length)
    .map(paths=>({paths}));
  const contextNA = raw.countries.features.filter(({properties:p})=>
    !naTerritoryCodes.has(p.ISO_A2_EH)&&p.ISO_A2_EH!=='GL')
    .map(feature=>packRings(featureRings(feature), northAmericaWindow, 0.025)).filter(paths=>paths.length)
    .map(paths=>({paths}));
  const contextAll = raw.countries.features.filter(({properties:p})=>
    !countryNames[p.ISO_A2_EH]&&!['AX','FO','GL','AQ'].includes(p.ISO_A2_EH)&&!naTerritoryCodes.has(p.ISO_A2_EH)&&!overseasNeCodes.has(p.ISO_A2_EH)&&!worldCountryCodes.has(p.ISO_A2_EH)&&p.ADM0_A3!=='CYN'&&p.ADM0_A3!=='SOL')
    .map(feature=>packRings(featureRings(feature), worldWindow, 0.035)).filter(paths=>paths.length)
    .map(paths=>({paths}));
  return {version:1,sources,bounds:mainlandWindow,countries,context,contextNA,contextAll};
}

// The 50m tiny-country layer supplies only a click point for Gibraltar.
// Keep that point and use the pinned 10m land polygon for the fill and logo clip.
function updateGibraltar(country,features) {
  const land = features.find(f => f.properties.adm0_a3 === 'GIB');
  const paths = packRings(featureRings(land),mainlandWindow,0);
  if (!paths.length) throw new Error('Missing Gibraltar land polygon in Natural Earth admin1_10m');
  country.paths = paths;
}

function updateUK(country,topology) {
  const reader = topologyReader(topology);
  country.paths = packRings(reader(['UK']),mainlandWindow,0);
  country.label = centroid(country.paths);
  country.regions = nutsRegions('GB',reader);
}

function nutsRegions(id, reader) {
  return Object.entries(regions[id]).map(([code,descriptor])=>{
    const [suffix,regionalName] = descriptor.split('|');
    const paths = packRings(reader(code.split(','),code==='BE3'?new Set(['BE336']):new Set()),mainlandWindow,0);
    const previousRegion = {
      'GB-NE':'GB-ENG', 'GB-YKS':'GB-ENG', 'GB-CON':'GB-ENG',
      'NO-03':'NO-0', 'NO-15':'NO-0',
      'CH-ZG':'CH-0', 'FR-64':'FR-NAQ', 'FR-66':'FR-OCC',
      'FR-44':'FR-PDL', 'FR-6AE':'FR-GES', 'IT-BZ':'IT-32', 'IT-TN':'IT-32',
      'NL-GR':'NL-0', 'NL-DR':'NL-0', 'NL-ZE':'NL-0', 'NL-NB':'NL-0',
    }[id+'-'+suffix];
    return {id:id+'-'+suffix,name:regionalName,paths,label:centroid(paths),...(previousRegion && { previousRegion })};
  });
}

if (process.argv[2] === '--all-regions') {
  const { expandRegions } = await import('./expand-regions.mjs');
  await expandRegions({ topologyReader, packRings, simplify, centroid, mainlandWindow });
  process.exit(0);
}

if (process.argv[2] === '--party-regions') {
  const file = new URL('../data/geography.json', import.meta.url);
  const geography = JSON.parse(await readFile(file, 'utf8'));
  const { features } = JSON.parse(await readFile(process.argv[3], 'utf8'));
  // A layer refresh must not replace the individual regions with legacy groups.
  if (geography.countries.some(c => c.regions.some(r => r.id.endsWith('-0')))) {
    updatePartyRegions(geography.countries, features);
  }
  const boundaries = await Promise.all(process.argv.slice(4).map(async path => JSON.parse(await readFile(path, 'utf8')).features));
  updateAssemblies(geography.countries, features, boundaries.flat());
  await writeFile(file, JSON.stringify(geography) + '\n');
  process.exit(0);
}

if (process.argv[2] === '--gibraltar') {
  const file = new URL('../data/geography.json',import.meta.url);
  const geography = JSON.parse(await readFile(file,'utf8'));
  const admin = JSON.parse(await readFile(process.argv[3],'utf8'));
  updateGibraltar(geography.countries.find(c => c.id === 'GI'),admin.features);
  await writeFile(file,JSON.stringify(geography)+'\n');
  process.exit(0);
}

if (process.argv[2] === '--iran') {
  const file = new URL('../data/geography.json',import.meta.url);
  const geography = JSON.parse(await readFile(file,'utf8'));
  const admin = JSON.parse(await readFile(process.argv[3],'utf8'));
  const iran = geography.countries.find(c => c.id === 'IR');
  iran.regions = iranRegions(admin.features,iran.paths);
  await writeFile(file,JSON.stringify(geography)+'\n');
  process.exit(0);
}

if (process.argv[2] === '--iraq') {
  const file = new URL('../data/geography.json',import.meta.url);
  const geography = JSON.parse(await readFile(file,'utf8'));
  const [countries,osm_iq_krg] = await Promise.all(process.argv.slice(3).map(async path => JSON.parse(await readFile(path,'utf8'))));
  const index = geography.countries.findIndex(c=>c.id==='IQ');
  if (index < 0) throw new Error('Missing Iraq in geography');
  geography.countries[index] = buildIraq({countries,osm_iq_krg},geography.countries);
  await writeFile(file,JSON.stringify(geography)+'\n');
  process.exit(0);
}

// Refresh from cached admin1, nuts1, nuts2 and nuts3 files in that order.
if (process.argv[2] === '--complete-regions') {
  const file = new URL('../data/geography.json',import.meta.url);
  const geography = JSON.parse(await readFile(file,'utf8'));
  const [admin1,...nuts] = await Promise.all(process.argv.slice(3).map(async path => JSON.parse(await readFile(path,'utf8'))));
  const [one,two,three] = nuts.map(data => topologyReader(data));
  for (const country of geography.countries) {
    const reader = {DE:one,ES:two,IT:two,FR:three,CZ:three}[country.id];
    if (reader) {
      const islands = country.regions.filter(r => r.id === 'ES-CN');
      country.regions = [...nutsRegions(country.id,reader), ...islands];
    }
    if (country.id === 'US') country.regions = usStates(admin1);
    if (country.id === 'AU') country.regions = australianRegions(admin1);
  }
  await writeFile(file,JSON.stringify(geography)+'\n');
  process.exit(0);
}

// Use the same Eurostat coastline for Sweden and its county groups.
if (['--swedish-counties','--norwegian-counties'].includes(process.argv[2])) {
  const id = process.argv[2] === '--swedish-counties' ? 'SE' : 'NO';
  const file = new URL('../data/geography.json',import.meta.url);
  const geography = JSON.parse(await readFile(file,'utf8'));
  const country = geography.countries.find(c => c.id === id);
  const reader = topologyReader(JSON.parse(await readFile(process.argv[3],'utf8')));
  country.paths = packRings(reader([id]),mainlandWindow,0);
  country.regions = nutsRegions(id,reader);
  await writeFile(file,JSON.stringify(geography)+'\n');
  process.exit(0);
}

// Refresh one NUTS country without downloading unrelated world boundaries.
if (['--swiss-cantons','--dutch-provinces','--regional-update'].includes(process.argv[2])) {
  const file = new URL('../data/geography.json',import.meta.url);
  const geography = JSON.parse(await readFile(file,'utf8'));
  const targets = {'--swiss-cantons':['CH'],'--dutch-provinces':['NL']}[process.argv[2]] ?? ['IT','FR'];
  for (const [index,id] of targets.entries()) {
    const reader = topologyReader(JSON.parse(await readFile(process.argv[3+index],'utf8')));
    const country = geography.countries.find(c => c.id === id);
    // NUTS 2 and 3 files start the same outline at different corners.
    const corners = paths => paths.flatMap(path => path.flatMap((x, i) => i % 2 ? [] : [x + ',' + path[i + 1]])).sort().join(' ');
    if (corners(packRings(reader([id]), mainlandWindow, 0)) !== corners(country.paths))
      throw new Error(id+' boundary differs from the bundled geography');
    country.regions = nutsRegions(id,reader);
  }
  if (process.argv[2] === '--regional-update') {
    updateUK(geography.countries.find(c => c.id === 'GB'), JSON.parse(await readFile(process.argv[5],'utf8')));
    geography.sources.uk2016 = sources.uk2016;
  }
  await writeFile(file,JSON.stringify(geography)+'\n');
  process.exit(0);
}

const cachedPath = process.argv[2];
const raw = cachedPath ? JSON.parse(await readFile(cachedPath,'utf8')) : Object.fromEntries(
  await Promise.all(Object.entries(sources).map(async ([name,url])=>{
    const response = await fetch(url,{headers:{'User-Agent':'PartyMapper/1.0 (https://github.com/pyramoe/PartyMapper)'},signal:AbortSignal.timeout(60000)});
    if (!response.ok) throw new Error(name+' download failed ('+response.status+')');
    return [name,await response.json()];
  })),
);
const { expandRegions } = await import('./expand-regions.mjs');
await expandRegions({ topologyReader, packRings, simplify, centroid, mainlandWindow }, buildGeography(raw), raw);
