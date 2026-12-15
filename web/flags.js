const NS = 'http://www.w3.org/2000/svg';

function el(tag, attrs = {}) {
  const node = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null) node.setAttribute(k, String(v));
  return node;
}

// Compact geometric descriptors for European flags inside a 15x10 viewBox.
// Formats:
//   ['h', c1, c2, ...]          horizontal stripes
//   ['v', c1, c2, ...]          vertical stripes
//   ['hb', c1, c2, c3]          1:2:1 horizontal band (ES, LV, etc.)
//   ['cross', bg, fg, outline?] Nordic cross
//   ['saltire', bg, fg]         diagonal cross
//   ['canton', bg, cBg, cFg]    simple canton / square
//   ['custom', fn]              custom drawing function(g)
const H = (...c) => ['h', ...c];
const V = (...c) => ['v', ...c];
const CROSS = (bg, fg, out) => ['cross', bg, fg, out];

const FLAGS = {
  AD: ['v', '#10069F', '#FEDD00', '#D50032'],
  AL: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#DA291C' }));
    g.append(el('polygon', { points: '7.5,2.5 5.2,4.5 6.2,7.5 7.5,6.5 8.8,7.5 9.8,4.5', fill: '#111111' }));
  }],
  AM: H('#D90012', '#0033A0', '#F2A800'),
  AT: H('#ED2939', '#FFFFFF', '#ED2939'),
  AX: CROSS('#0053A5', '#D21034', '#FFCE00'),
  AZ: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.34, fill: '#00B5E2' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.34, fill: '#EF3340' }));
    g.append(el('rect', { y: 6.66, width: 15, height: 3.34, fill: '#509E2F' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 1.2, fill: '#FFFFFF' }));
  }],
  BA: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#002395' }));
    g.append(el('polygon', { points: '4,0 12,0 12,10', fill: '#FECB00' }));
  }],
  BE: V('#111111', '#FDDA24', '#EF3340'),
  BG: H('#FFFFFF', '#00966E', '#D62612'),
  BY: ['custom', g => {
    g.append(el('rect', { width: 15, height: 6.7, fill: '#C8313E' }));
    g.append(el('rect', { y: 6.7, width: 15, height: 3.3, fill: '#4AA657' }));
    g.append(el('rect', { width: 2.2, height: 10, fill: '#FFFFFF' }));
  }],
  BS: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#00778B' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.34, fill: '#FFC72C' }));
    g.append(el('polygon', { points: '0,0 7.2,5 0,10', fill: '#000000' }));
  }],
  BZ: ['custom', g => {
    g.append(el('image', { href: '/web/flags/bz.jpg', width: 15, height: 10, preserveAspectRatio: 'xMidYMid meet' }));
  }],
  CA: ['custom', g => {
    g.append(el('rect', { width: 3.75, height: 10, fill: '#D80621' }));
    g.append(el('rect', { x: 3.75, width: 7.5, height: 10, fill: '#FFFFFF' }));
    g.append(el('rect', { x: 11.25, width: 3.75, height: 10, fill: '#D80621' }));
    g.append(el('polygon', { points: '7.5,2.0 8.2,3.8 9.6,3.5 8.9,5.0 9.8,5.7 8.3,6.2 8.4,7.1 7.75,7.0 7.75,8.2 7.25,8.2 7.25,7.0 6.6,7.1 6.7,6.2 5.2,5.7 6.1,5.0 5.4,3.5 6.8,3.8', fill: '#D80621' }));
  }],
  CH: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#DA291C' }));
    g.append(el('rect', { x: 6.4, y: 2, width: 2.2, height: 6, fill: '#FFFFFF' }));
    g.append(el('rect', { x: 4.5, y: 3.9, width: 6, height: 2.2, fill: '#FFFFFF' }));
  }],
  CK: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#012169' }));
    g.append(el('path', { d: 'M0 0L7.5 5M7.5 0L0 5', stroke: '#FFFFFF', 'stroke-width': 1.1 }));
    g.append(el('path', { d: 'M0 0L7.5 5M7.5 0L0 5', stroke: '#C8102E', 'stroke-width': 0.5 }));
    g.append(el('path', { d: 'M3.75 0V5M0 2.5H7.5', stroke: '#FFFFFF', 'stroke-width': 1.6 }));
    g.append(el('path', { d: 'M3.75 0V5M0 2.5H7.5', stroke: '#C8102E', 'stroke-width': 0.9 }));
    for (let i = 0; i < 12; i++) {
      const a = (i * 2 * Math.PI) / 12;
      g.append(el('circle', { cx: (11.2 + 2.3 * Math.cos(a)).toFixed(2), cy: (5.2 + 2.3 * Math.sin(a)).toFixed(2), r: 0.34, fill: '#FFFFFF' }));
    }
  }],
  CR: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#002B7F' }));
    g.append(el('rect', { y: 1.67, width: 15, height: 6.66, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.34, fill: '#CE1126' }));
  }],
  CU: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#002A8F' }));
    g.append(el('rect', { y: 2, width: 15, height: 2, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 6, width: 15, height: 2, fill: '#FFFFFF' }));
    g.append(el('polygon', { points: '0,0 7.5,5 0,10', fill: '#CF142B' }));
    g.append(el('polygon', { points: '2.5,3.2 2.95,4.5 4.3,4.5 3.2,5.3 3.6,6.6 2.5,5.8 1.4,6.6 1.8,5.3 0.7,4.5 2.05,4.5', fill: '#FFFFFF' }));
  }],
  CY: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#FFFFFF' }));
    g.append(el('ellipse', { cx: 7.5, cy: 4.6, rx: 3.4, ry: 2, fill: '#D57800' }));
    g.append(el('rect', { x: 5.2, y: 7.5, width: 4.6, height: 0.9, rx: 0.4, fill: '#4E5B31' }));
  }],
  CZ: ['custom', g => {
    g.append(el('rect', { width: 15, height: 5, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 5, width: 15, height: 5, fill: '#D7141A' }));
    g.append(el('polygon', { points: '0,0 7.5,5 0,10', fill: '#11457E' }));
  }],
  DE: H('#111111', '#DD0000', '#FFCE00'),
  DK: CROSS('#C60C30', '#FFFFFF'),
  DO: ['custom', g => {
    g.append(el('rect', { width: 7.5, height: 5, fill: '#002D62' }));
    g.append(el('rect', { x: 7.5, width: 7.5, height: 5, fill: '#CE1126' }));
    g.append(el('rect', { y: 5, width: 7.5, height: 5, fill: '#CE1126' }));
    g.append(el('rect', { x: 7.5, y: 5, width: 7.5, height: 5, fill: '#002D62' }));
    g.append(el('path', { d: 'M7.5 0V10M0 5H15', stroke: '#FFFFFF', 'stroke-width': 2 }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 0.9, fill: '#002D62' }));
  }],
  EE: H('#0072CE', '#111111', '#FFFFFF'),
  EG: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.34, fill: '#CE1126' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.34, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 6.66, width: 15, height: 3.34, fill: '#000000' }));
    g.append(el('path', { d: 'M6.4 4.1L7.5 3.7L8.6 4.1L8.3 5.8L7.5 6.3L6.7 5.8Z', fill: '#C09300' }));
  }],
  ES: ['hb', '#AA151B', '#F1BF00', '#AA151B'],
  FI: CROSS('#FFFFFF', '#003580'),
  FJ: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#68BFE5' }));
    g.append(el('rect', { width: 7.5, height: 5, fill: '#012169' }));
    g.append(el('path', { d: 'M0 0L7.5 5M7.5 0L0 5', stroke: '#FFFFFF', 'stroke-width': 1.1 }));
    g.append(el('path', { d: 'M0 0L7.5 5M7.5 0L0 5', stroke: '#C8102E', 'stroke-width': 0.5 }));
    g.append(el('path', { d: 'M3.75 0V5M0 2.5H7.5', stroke: '#FFFFFF', 'stroke-width': 1.6 }));
    g.append(el('path', { d: 'M3.75 0V5M0 2.5H7.5', stroke: '#C8102E', 'stroke-width': 0.9 }));
    g.append(el('path', { d: 'M9.7 2.5H13.3V5.4C13.3 6.9 11.5 7.9 11.5 7.9C11.5 7.9 9.7 6.9 9.7 5.4Z', fill: '#FFFFFF', stroke: '#C8102E', 'stroke-width': 0.3 }));
    g.append(el('rect', { x: 9.85, y: 2.65, width: 3.3, height: 1.1, fill: '#C8102E' }));
    g.append(el('path', { d: 'M11.5 3.75V7.7M9.85 5.4H13.15', stroke: '#C8102E', 'stroke-width': 0.55 }));
  }],
  FM: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#75B2DD' }));
    for (const [cx, cy] of [[7.5, 2.2], [7.5, 7.8], [4.4, 5.0], [10.6, 5.0]]) {
      g.append(el('circle', { cx, cy, r: 0.78, fill: '#FFFFFF' }));
    }
  }],
  FO: CROSS('#FFFFFF', '#ED2939', '#0065BD'),
  FR: V('#002395', '#FFFFFF', '#ED2939'),
  GB: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#012169' }));
    g.append(el('path', { d: 'M0 0L15 10M15 0L0 10', stroke: '#FFFFFF', 'stroke-width': 2.1 }));
    g.append(el('path', { d: 'M0 0L15 10M15 0L0 10', stroke: '#C8102E', 'stroke-width': 0.9 }));
    g.append(el('path', { d: 'M7.5 0V10M0 5H15', stroke: '#FFFFFF', 'stroke-width': 3 }));
    g.append(el('path', { d: 'M7.5 0V10M0 5H15', stroke: '#C8102E', 'stroke-width': 1.7 }));
  }],
  GE: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#FFFFFF' }));
    g.append(el('path', { d: 'M7.5 0V10M0 5H15', stroke: '#FF0000', 'stroke-width': 2 }));
    for (const [cx, cy] of [[3.2, 2.2], [11.8, 2.2], [3.2, 7.8], [11.8, 7.8]]) {
      g.append(el('rect', { x: cx - 0.8, y: cy - 0.3, width: 1.6, height: 0.6, fill: '#FF0000' }));
      g.append(el('rect', { x: cx - 0.3, y: cy - 0.8, width: 0.6, height: 1.6, fill: '#FF0000' }));
    }
  }],
  GG: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#FFFFFF' }));
    g.append(el('path', { d: 'M7.5 0V10M0 5H15', stroke: '#E8112D', 'stroke-width': 2.4 }));
    g.append(el('path', { d: 'M7.5 1.2V8.8M2 5H13', stroke: '#F9DD16', 'stroke-width': 1 }));
  }],
  GI: ['custom', g => {
    g.append(el('rect', { width: 15, height: 6.7, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 6.7, width: 15, height: 3.3, fill: '#DA000C' }));
    g.append(el('rect', { x: 5.5, y: 2.3, width: 4, height: 4.4, fill: '#DA000C' }));
  }],
  GT: ['custom', g => {
    g.append(el('rect', { width: 5, height: 10, fill: '#4997D0' }));
    g.append(el('rect', { x: 5, width: 5, height: 10, fill: '#FFFFFF' }));
    g.append(el('rect', { x: 10, width: 5, height: 10, fill: '#4997D0' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 1.1, fill: '#2E7D32' }));
  }],
  GL: ['custom', g => {
    g.append(el('rect', { width: 15, height: 5, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 5, width: 15, height: 5, fill: '#D00C33' }));
    g.append(el('path', { d: 'M3 5A3 3 0 0 1 9 5Z', fill: '#D00C33' }));
    g.append(el('path', { d: 'M3 5A3 3 0 0 0 9 5Z', fill: '#FFFFFF' }));
  }],
  GR: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#0D5EAF' }));
    for (let i = 1; i < 9; i += 2) g.append(el('rect', { y: (i * 10) / 9, width: 15, height: 10 / 9, fill: '#FFFFFF' }));
    g.append(el('rect', { width: 5.6, height: 5.6, fill: '#0D5EAF' }));
    g.append(el('path', { d: 'M2.8 0V5.6M0 2.8H5.6', stroke: '#FFFFFF', 'stroke-width': 1.1 }));
  }],
  GY: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#009E49' }));
    g.append(el('polygon', { points: '0,0 15,5 0,10', fill: '#FFFFFF' }));
    g.append(el('polygon', { points: '0,0.6 13.6,5 0,9.4', fill: '#FCD116' }));
    g.append(el('polygon', { points: '0,0 7.5,5 0,10', fill: '#000000' }));
    g.append(el('polygon', { points: '0,0.7 6.5,5 0,9.3', fill: '#CE1126' }));
  }],
  HR: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.34, fill: '#FF0000' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.34, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 6.66, width: 15, height: 3.34, fill: '#171796' }));
    g.append(el('rect', { x: 6.1, y: 3.2, width: 2.8, height: 3.6, rx: 0.4, fill: '#FF0000' }));
  }],
  HN: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.34, fill: '#00BCE4' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.34, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 6.66, width: 15, height: 3.34, fill: '#00BCE4' }));
    for (const [cx, cy] of [[7.5, 5], [5.8, 4.3], [5.8, 5.7], [9.2, 4.3], [9.2, 5.7]]) {
      g.append(el('circle', { cx, cy, r: 0.45, fill: '#00BCE4' }));
    }
  }],
  HT: ['custom', g => {
    g.append(el('rect', { width: 15, height: 5, fill: '#00209F' }));
    g.append(el('rect', { y: 5, width: 15, height: 5, fill: '#D21034' }));
    g.append(el('rect', { x: 5.5, y: 3.3, width: 4, height: 3.4, fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 0.9, fill: '#016A16' }));
  }],
  HU: H('#CD2A3E', '#FFFFFF', '#436F4D'),
  ID: H('#CE1126', '#FFFFFF'),
  IE: V('#169B62', '#FFFFFF', '#FF883E'),
  IM: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#CF142B' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 2.2, fill: '#FFFFFF' }));
  }],
  IR: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.34, fill: '#239F40' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.34, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 6.66, width: 15, height: 3.34, fill: '#DA0000' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 1.05, fill: '#DA0000' }));
  }],
  IS: CROSS('#02529C', '#DC1E35', '#FFFFFF'),
  IT: V('#009246', '#FFFFFF', '#CE2B37'),
  JE: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#FFFFFF' }));
    g.append(el('path', { d: 'M0 0L15 10M15 0L0 10', stroke: '#DA121A', 'stroke-width': 1.8 }));
  }],
  JM: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#009B3A' }));
    g.append(el('polygon', { points: '0,0 7.5,5 0,10', fill: '#000000' }));
    g.append(el('polygon', { points: '15,0 7.5,5 15,10', fill: '#000000' }));
    g.append(el('path', { d: 'M0 0L15 10M15 0L0 10', stroke: '#FED116', 'stroke-width': 2 }));
  }],
  KG: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#E8112D' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 2.3, fill: '#FFEF00' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 1.5, fill: '#E8112D' }));
    g.append(el('path', { d: 'M6.4 4.2L8.6 5.8M8.6 4.2L6.4 5.8', stroke: '#FFEF00', 'stroke-width': 0.45 }));
  }],
  KI: ['custom', g => {
    g.append(el('rect', { width: 15, height: 5.5, fill: '#CE1126' }));
    g.append(el('path', { d: 'M4.5 5.5A3 3 0 0 1 10.5 5.5Z', fill: '#FCD116' }));
    g.append(el('path', { d: 'M5.2 2.2Q7.5 1.1 9.8 2.2Q7.5 2.1 5.2 2.2Z', fill: '#FCD116' }));
    g.append(el('rect', { y: 5.5, width: 15, height: 4.5, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 6.3, width: 15, height: 0.9, fill: '#003F87' }));
    g.append(el('rect', { y: 8.1, width: 15, height: 0.9, fill: '#003F87' }));
  }],
  KZ: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#00AFCA' }));
    g.append(el('circle', { cx: 7.8, cy: 5, r: 2, fill: '#FEC50C' }));
    g.append(el('rect', { x: 0.8, y: 0.8, width: 1.2, height: 8.4, fill: '#FEC50C' }));
  }],
  LI: ['custom', g => {
    g.append(el('rect', { width: 15, height: 5, fill: '#002B7F' }));
    g.append(el('rect', { y: 5, width: 15, height: 5, fill: '#CE1126' }));
    g.append(el('circle', { cx: 3.2, cy: 2.5, r: 1.1, fill: '#FFD83D' }));
  }],
  LT: H('#FDB913', '#006A44', '#C1272D'),
  LU: H('#EA141D', '#FFFFFF', '#51ADDA'),
  LV: ['custom', g => {
    g.append(el('rect', { width: 15, height: 4, fill: '#9E3039' }));
    g.append(el('rect', { y: 4, width: 15, height: 2, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 6, width: 15, height: 4, fill: '#9E3039' }));
  }],
  MC: H('#CE1126', '#FFFFFF'),
  MD: ['custom', g => {
    g.append(el('rect', { width: 5, height: 10, fill: '#0046AE' }));
    g.append(el('rect', { x: 5, width: 5, height: 10, fill: '#FFD200' }));
    g.append(el('rect', { x: 10, width: 5, height: 10, fill: '#CC092F' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 1.2, fill: '#8B4513' }));
  }],
  ME: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#D4AF37' }));
    g.append(el('rect', { x: 0.8, y: 0.8, width: 13.4, height: 8.4, fill: '#C40308' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 1.8, fill: '#D4AF37' }));
  }],
  MH: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#003893' }));
    g.append(el('polygon', { points: '0,10 15,0.6 15,3.2 0,10', fill: '#DD7500' }));
    g.append(el('polygon', { points: '0,10 15,3.2 15,5.6 0,10', fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 3.0, cy: 3.2, r: 1.25, fill: '#FFFFFF' }));
  }],
  MK: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#D20000' }));
    g.append(el('path', { d: 'M0 0L15 10M15 0L0 10M7.5 0V10M0 5H15', stroke: '#FFE600', 'stroke-width': 1.4 }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 2.1, fill: '#FFE600', stroke: '#D20000', 'stroke-width': 0.5 }));
  }],
  MT: ['custom', g => {
    g.append(el('rect', { width: 7.5, height: 10, fill: '#FFFFFF' }));
    g.append(el('rect', { x: 7.5, width: 7.5, height: 10, fill: '#CF142B' }));
    g.append(el('rect', { x: 1.4, y: 1.4, width: 1.8, height: 1.8, fill: '#CCCCCC', stroke: '#CF142B', 'stroke-width': 0.3 }));
  }],
  NC: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 1, width: 15, height: 1.2, fill: '#E30A17' }));
    g.append(el('rect', { y: 7.8, width: 15, height: 1.2, fill: '#E30A17' }));
    g.append(el('circle', { cx: 7.2, cy: 5, r: 1.6, fill: '#E30A17' }));
    g.append(el('circle', { cx: 7.7, cy: 5, r: 1.25, fill: '#FFFFFF' }));
  }],
  NI: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.34, fill: '#0067C6' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.34, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 6.66, width: 15, height: 3.34, fill: '#0067C6' }));
    g.append(el('polygon', { points: '7.5,3.8 8.7,5.9 6.3,5.9', fill: '#D4AF37' }));
  }],
  NL: H('#AE1C28', '#FFFFFF', '#21468B'),
  NO: CROSS('#BA0C2F', '#00205B', '#FFFFFF'),
  NR: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#002B7F' }));
    g.append(el('rect', { y: 4.4, width: 15, height: 1.2, fill: '#FFC61E' }));
    g.append(el('circle', { cx: 3.5, cy: 7.4, r: 1.15, fill: '#FFFFFF' }));
  }],
  NF: ['custom', g => {
    g.append(el('rect', { width: 4.5, height: 10, fill: '#007A3D' }));
    g.append(el('rect', { x: 4.5, width: 6, height: 10, fill: '#FFFFFF' }));
    g.append(el('rect', { x: 10.5, width: 4.5, height: 10, fill: '#007A3D' }));
    g.append(el('polygon', { points: '7.5,1.6 5.6,7.4 7.0,7.4 7.0,8.5 8.0,8.5 8.0,7.4 9.4,7.4', fill: '#007A3D' }));
  }],
  NU: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#FEDD00' }));
    g.append(el('rect', { width: 7.5, height: 5, fill: '#012169' }));
    g.append(el('path', { d: 'M0 0L7.5 5M7.5 0L0 5', stroke: '#FFFFFF', 'stroke-width': 1.1 }));
    g.append(el('path', { d: 'M0 0L7.5 5M7.5 0L0 5', stroke: '#C8102E', 'stroke-width': 0.5 }));
    g.append(el('path', { d: 'M3.75 0V5M0 2.5H7.5', stroke: '#FFFFFF', 'stroke-width': 1.6 }));
    g.append(el('path', { d: 'M3.75 0V5M0 2.5H7.5', stroke: '#C8102E', 'stroke-width': 0.9 }));
    g.append(el('circle', { cx: 3.75, cy: 2.5, r: 0.75, fill: '#012169' }));
    g.append(el('circle', { cx: 3.75, cy: 2.5, r: 0.45, fill: '#FEDD00' }));
  }],
  PA: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#FFFFFF' }));
    g.append(el('rect', { x: 7.5, width: 7.5, height: 5, fill: '#DA121A' }));
    g.append(el('rect', { y: 5, width: 7.5, height: 5, fill: '#072357' }));
    g.append(el('circle', { cx: 3.75, cy: 2.5, r: 1.1, fill: '#072357' }));
    g.append(el('circle', { cx: 11.25, cy: 7.5, r: 1.1, fill: '#DA121A' }));
  }],
  PG: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#CE1126' }));
    g.append(el('polygon', { points: '0,0 15,10 0,10', fill: '#000000' }));
    for (const [cx, cy, r] of [[3.5, 4.4, 0.45], [2.2, 6.2, 0.45], [4.9, 6.0, 0.45], [3.5, 8.2, 0.5], [4.4, 7.1, 0.3]]) {
      g.append(el('circle', { cx, cy, r, fill: '#FFFFFF' }));
    }
    g.append(el('path', { d: 'M8.8,3.6 C9.8,2.1 11.8,1.9 13.0,3.1 C12.0,3.0 11.3,3.7 11.6,4.7 C10.6,4.1 9.7,4.2 8.8,3.6 Z', fill: '#FCD116' }));
  }],
  PL: H('#FFFFFF', '#DC143C'),
  PMR: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#DE0000' }));
    g.append(el('rect', { y: 3.7, width: 15, height: 2.6, fill: '#009933' }));
  }],
  PT: ['custom', g => {
    g.append(el('rect', { width: 6, height: 10, fill: '#006600' }));
    g.append(el('rect', { x: 6, width: 9, height: 10, fill: '#FF0000' }));
    g.append(el('circle', { cx: 6, cy: 5, r: 1.9, fill: '#FFCC00' }));
  }],
  PW: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#0085CA' }));
    g.append(el('circle', { cx: 6.4, cy: 5, r: 2.7, fill: '#FFD100' }));
  }],
  PR: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#FFFFFF' }));
    for (const y of [0, 4, 8]) g.append(el('rect', { y, width: 15, height: 2, fill: '#ED0000' }));
    g.append(el('polygon', { points: '0,0 7.2,5 0,10', fill: '#0050F0' }));
    g.append(el('circle', { cx: 2.5, cy: 5, r: 1.15, fill: '#FFFFFF' }));
  }],
  RO: V('#002B7F', '#FCD116', '#CE1126'),
  RS: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.34, fill: '#C6363C' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.34, fill: '#0C4076' }));
    g.append(el('rect', { y: 6.66, width: 15, height: 3.34, fill: '#FFFFFF' }));
    g.append(el('rect', { x: 4, y: 2.8, width: 2.2, height: 3.6, rx: 0.4, fill: '#E5B80B' }));
  }],
  RU: H('#FFFFFF', '#0039A6', '#D52B1E'),
  SB: ['custom', g => {
    g.append(el('polygon', { points: '0,0 15,0 0,10', fill: '#0051BA' }));
    g.append(el('polygon', { points: '15,0 15,10 0,10', fill: '#215B33' }));
    g.append(el('line', { x1: 0, y1: 10, x2: 15, y2: 0, stroke: '#FCD116', 'stroke-width': 1.4 }));
    for (const [cx, cy] of [[1.7, 1.5], [4.5, 1.5], [3.1, 2.8], [1.7, 4.1], [4.5, 4.1]]) {
      g.append(el('circle', { cx, cy, r: 0.48, fill: '#FFFFFF' }));
    }
  }],
  SE: CROSS('#006AA7', '#FECC00'),
  SG: ['custom', g => {
    g.append(el('rect', { width: 15, height: 5, fill: '#ED2939' }));
    g.append(el('rect', { y: 5, width: 15, height: 5, fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 3.1, cy: 2.5, r: 1.7, fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 3.7, cy: 2.5, r: 1.55, fill: '#ED2939' }));
    for (const [cx, cy] of [[4.7, 1.55], [3.85, 2.25], [5.55, 2.25], [4.15, 3.25], [5.25, 3.25]]) {
      g.append(el('circle', { cx, cy, r: 0.3, fill: '#FFFFFF' }));
    }
  }],
  SV: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.34, fill: '#0F47AF' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.34, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 6.66, width: 15, height: 3.34, fill: '#0F47AF' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 1.05, fill: '#D4AF37' }));
  }],
  SI: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.34, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.34, fill: '#005DA4' }));
    g.append(el('rect', { y: 6.66, width: 15, height: 3.34, fill: '#ED1C24' }));
    g.append(el('rect', { x: 3.2, y: 2.1, width: 2, height: 2.4, rx: 0.4, fill: '#005DA4', stroke: '#ED1C24', 'stroke-width': 0.35 }));
  }],
  SK: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.34, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.34, fill: '#0B4EA2' }));
    g.append(el('rect', { y: 6.66, width: 15, height: 3.34, fill: '#EE1C25' }));
    g.append(el('rect', { x: 3.4, y: 2.6, width: 2.4, height: 3.8, rx: 0.5, fill: '#EE1C25', stroke: '#FFFFFF', 'stroke-width': 0.35 }));
  }],
  SM: H('#FFFFFF', '#5EB6E4'),
  SR: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#377E3F' }));
    g.append(el('rect', { y: 2, width: 15, height: 6, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 3, width: 15, height: 4, fill: '#B40A2D' }));
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 1.65 : 0.65;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      pts.push(`${(7.5 + r * Math.cos(a)).toFixed(2)},${(5 + r * Math.sin(a)).toFixed(2)}`);
    }
    g.append(el('polygon', { points: pts.join(' '), fill: '#ECC81D' }));
  }],
  TO: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#C10000' }));
    g.append(el('rect', { width: 6.5, height: 5, fill: '#FFFFFF' }));
    g.append(el('rect', { x: 2.75, y: 1.0, width: 1.0, height: 3.0, fill: '#C10000' }));
    g.append(el('rect', { x: 1.75, y: 2.0, width: 3.0, height: 1.0, fill: '#C10000' }));
  }],
  TK: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#00247D' }));
    g.append(el('polygon', { points: '2.5,7.8 13.5,7.8 12.2,2.2', fill: '#FED100' }));
    for (const [cx, cy] of [[2.8, 2.0], [1.8, 3.6], [3.8, 3.5], [2.8, 5.2]]) {
      g.append(el('circle', { cx, cy, r: 0.42, fill: '#FFFFFF' }));
    }
  }],
  TJ: ['custom', g => {
    g.append(el('rect', { width: 15, height: 2.86, fill: '#CC0000' }));
    g.append(el('rect', { y: 2.86, width: 15, height: 4.28, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 7.14, width: 15, height: 2.86, fill: '#006600' }));
    g.append(el('circle', { cx: 7.5, cy: 5.2, r: 1.0, fill: '#F8C300' }));
  }],
  TL: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#DA291C' }));
    g.append(el('polygon', { points: '0,0 7.5,5 0,10', fill: '#FFC726' }));
    g.append(el('polygon', { points: '0,0 5.0,5 0,10', fill: '#000000' }));
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 1.55 : 0.6;
      const a = (i * Math.PI) / 5 - Math.PI / 2 - 0.35;
      pts.push(`${(1.85 + r * Math.cos(a)).toFixed(2)},${(5.0 + r * Math.sin(a)).toFixed(2)}`);
    }
    g.append(el('polygon', { points: pts.join(' '), fill: '#FFFFFF' }));
  }],
  TM: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#00843D' }));
    g.append(el('rect', { x: 1.8, width: 2.1, height: 10, fill: '#D22630' }));
    g.append(el('circle', { cx: 6.2, cy: 2.8, r: 1.1, fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 6.6, cy: 2.5, r: 0.9, fill: '#00843D' }));
  }],
  TR: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#E30A17' }));
    g.append(el('circle', { cx: 6.2, cy: 5, r: 2.3, fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 6.9, cy: 5, r: 1.85, fill: '#E30A17' }));
    g.append(el('circle', { cx: 9.6, cy: 5, r: 0.8, fill: '#FFFFFF' }));
  }],
  TV: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#009CDE' }));
    g.append(el('rect', { width: 7.5, height: 5, fill: '#012169' }));
    g.append(el('path', { d: 'M0 0L7.5 5M7.5 0L0 5', stroke: '#FFFFFF', 'stroke-width': 1.1 }));
    g.append(el('path', { d: 'M0 0L7.5 5M7.5 0L0 5', stroke: '#C8102E', 'stroke-width': 0.5 }));
    g.append(el('path', { d: 'M3.75 0V5M0 2.5H7.5', stroke: '#FFFFFF', 'stroke-width': 1.6 }));
    g.append(el('path', { d: 'M3.75 0V5M0 2.5H7.5', stroke: '#C8102E', 'stroke-width': 0.9 }));
    for (const [cx, cy] of [[8.8, 7.8], [10.0, 6.8], [11.0, 7.9], [11.6, 5.6], [12.5, 6.4], [13.2, 4.4], [13.8, 2.2]]) {
      g.append(el('circle', { cx, cy, r: 0.42, fill: '#FEDD00' }));
    }
  }],
  UA: H('#0057B7', '#FFD700'),
  US: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#FFFFFF' }));
    for (let i = 0; i < 7; i++) g.append(el('rect', { y: i * (10 / 13) * 2, width: 15, height: 10 / 13, fill: '#B22234' }));
    g.append(el('rect', { width: 6.4, height: 5.4, fill: '#3C3B6E' }));
    for (const y of [1.2, 2.7, 4.2]) {
      for (const x of [1.2, 2.8, 4.4, 5.5]) g.append(el('circle', { cx: x, cy: y, r: 0.35, fill: '#FFFFFF' }));
    }
  }],
  UZ: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.2, fill: '#0099B5' }));
    g.append(el('rect', { y: 3.2, width: 15, height: 0.25, fill: '#CE1126' }));
    g.append(el('rect', { y: 3.45, width: 15, height: 3.1, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 6.55, width: 15, height: 0.25, fill: '#CE1126' }));
    g.append(el('rect', { y: 6.8, width: 15, height: 3.2, fill: '#1EB53A' }));
    g.append(el('circle', { cx: 2.0, cy: 1.6, r: 0.85, fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 2.35, cy: 1.6, r: 0.72, fill: '#0099B5' }));
  }],
  VA: ['custom', g => {
    g.append(el('rect', { width: 7.5, height: 10, fill: '#FFE000' }));
    g.append(el('rect', { x: 7.5, width: 7.5, height: 10, fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 11.2, cy: 5, r: 1.4, fill: '#D4AF37' }));
  }],
  VE: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.34, fill: '#FFCC00' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.34, fill: '#00247D' }));
    g.append(el('rect', { y: 6.66, width: 15, height: 3.34, fill: '#CF142B' }));
    for (let i = 0; i < 8; i++) {
      const a = Math.PI + ((i + 0.5) / 8) * Math.PI;
      const cx = (7.5 + 3.1 * Math.cos(a)).toFixed(2);
      const cy = (6.3 + 2.1 * Math.sin(a)).toFixed(2);
      g.append(el('circle', { cx, cy, r: 0.34, fill: '#FFFFFF' }));
    }
  }],
  VU: ['custom', g => {
    g.append(el('rect', { width: 15, height: 5, fill: '#D21034' }));
    g.append(el('rect', { y: 5, width: 15, height: 5, fill: '#009543' }));
    g.append(el('path', { d: 'M0 0L6.8 5L0 10Z', fill: '#111111' }));
    g.append(el('path', { d: 'M0 0L6.8 5L0 10M6.8 5H15', fill: 'none', stroke: '#111111', 'stroke-width': 1.8 }));
    g.append(el('path', { d: 'M0 0L6.8 5L0 10M6.8 5H15', fill: 'none', stroke: '#FDCE12', 'stroke-width': 0.8 }));
    g.append(el('circle', { cx: 2.3, cy: 5, r: 1.15, fill: 'none', stroke: '#FDCE12', 'stroke-width': 0.55 }));
  }],
  WS: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#CE1126' }));
    g.append(el('rect', { width: 7.5, height: 5, fill: '#002B7F' }));
    for (const [cx, cy, r] of [[3.75, 1.0, 0.45], [2.4, 2.2, 0.42], [5.1, 2.1, 0.4], [4.45, 3.05, 0.28], [3.75, 4.05, 0.52]]) {
      g.append(el('circle', { cx, cy, r, fill: '#FFFFFF' }));
    }
  }],
  XK: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#244AA5' }));
    g.append(el('polygon', { points: '7.5,3 10.2,5.6 7.5,8.2 4.8,5.6', fill: '#D0A650' }));
  }],
  // North American & Caribbean US / European territories
  AI: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#012169' }));
    g.append(el('rect', { width: 7, height: 5, fill: '#C8102E' }));
    g.append(el('path', { d: 'M3.5 0V5M0 2.5H7', stroke: '#FFFFFF', 'stroke-width': 1.1 }));
    g.append(el('circle', { cx: 11.2, cy: 5.5, r: 1.7, fill: '#FFFFFF' }));
    g.append(el('rect', { x: 9.8, y: 5.8, width: 2.8, height: 1.3, fill: '#00A3E0' }));
  }],
  AW: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#4189DD' }));
    g.append(el('rect', { y: 6.7, width: 15, height: 0.7, fill: '#F9D616' }));
    g.append(el('rect', { y: 8.0, width: 15, height: 0.7, fill: '#F9D616' }));
    g.append(el('polygon', { points: '2.8,1.2 3.3,2.3 4.4,2.8 3.3,3.3 2.8,4.4 2.3,3.3 1.2,2.8 2.3,2.3', fill: '#D21034', stroke: '#FFFFFF', 'stroke-width': 0.35 }));
  }],
  BL: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#FFFFFF' }));
    g.append(el('rect', { x: 5.5, y: 2.2, width: 4, height: 5.4, rx: 0.8, fill: '#0055A4' }));
    g.append(el('rect', { x: 5.5, y: 4.1, width: 4, height: 1.8, fill: '#EF4135' }));
  }],
  BM: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#CF142B' }));
    g.append(el('rect', { width: 7, height: 5, fill: '#012169' }));
    g.append(el('path', { d: 'M3.5 0V5M0 2.5H7', stroke: '#FFFFFF', 'stroke-width': 1.1 }));
    g.append(el('rect', { x: 9.8, y: 3.3, width: 2.8, height: 3.4, rx: 0.5, fill: '#FFFFFF' }));
    g.append(el('rect', { x: 10.2, y: 5.5, width: 2.0, height: 1.0, fill: '#15803D' }));
  }],
  BQ: H('#AE1C28', '#FFFFFF', '#21468B'),
  'BQ-BO': ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#FFFFFF' }));
    g.append(el('polygon', { points: '0,0 7.5,0 0,6.5', fill: '#F9D616' }));
    g.append(el('polygon', { points: '15,10 5,10 15,2.5', fill: '#002F6C' }));
    g.append(el('circle', { cx: 6.2, cy: 4.8, r: 1.5, fill: 'none', stroke: '#111111', 'stroke-width': 0.5 }));
    g.append(el('circle', { cx: 6.2, cy: 4.8, r: 0.7, fill: '#DC2626' }));
  }],
  'BQ-SE': ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#002F6C', stroke: '#DC2626', 'stroke-width': 1.5 }));
    g.append(el('path', { d: 'M7.5 0V10M0 5H15', stroke: '#DC2626', 'stroke-width': 1.2 }));
    g.append(el('polygon', { points: '7.5,2.2 10.6,5 7.5,7.8 4.4,5', fill: '#FFFFFF', stroke: '#DC2626', 'stroke-width': 0.5 }));
    g.append(el('polygon', { points: '5.5,5.8 7.5,3.8 9.5,5.8', fill: '#15803D' }));
  }],
  'BQ-SA': ['custom', g => {
    g.append(el('rect', { width: 15, height: 5, fill: '#DC2626' }));
    g.append(el('rect', { y: 5, width: 15, height: 5, fill: '#002F6C' }));
    g.append(el('polygon', { points: '7.5,0 15,5 7.5,10 0,5', fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 1.4, fill: '#F9D616' }));
  }],
  CW: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#002B7F' }));
    g.append(el('rect', { y: 6.3, width: 15, height: 1.4, fill: '#F9E814' }));
    g.append(el('circle', { cx: 2.4, cy: 2.1, r: 0.7, fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 4.3, cy: 3.6, r: 1.0, fill: '#FFFFFF' }));
  }],
  GP: V('#002395', '#FFFFFF', '#ED2939'),
  KY: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#012169' }));
    g.append(el('rect', { width: 7, height: 5, fill: '#C8102E' }));
    g.append(el('path', { d: 'M3.5 0V5M0 2.5H7', stroke: '#FFFFFF', 'stroke-width': 1.1 }));
    g.append(el('rect', { x: 9.6, y: 3.2, width: 3.2, height: 3.8, rx: 0.6, fill: '#FFFFFF', stroke: '#F9D616', 'stroke-width': 0.4 }));
  }],
  MF: V('#002395', '#FFFFFF', '#ED2939'),
  MQ: ['custom', g => {
    g.append(el('rect', { width: 15, height: 5, fill: '#00A650' }));
    g.append(el('rect', { y: 5, width: 15, height: 5, fill: '#111111' }));
    g.append(el('polygon', { points: '0,0 7.2,5 0,10', fill: '#EF1923' }));
  }],
  MX: ['custom', g => {
    g.append(el('rect', { width: 5, height: 10, fill: '#006847' }));
    g.append(el('rect', { x: 5, width: 5, height: 10, fill: '#FFFFFF' }));
    g.append(el('rect', { x: 10, width: 5, height: 10, fill: '#CE1126' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 1.35, fill: '#8B5A2B' }));
  }],
  MS: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#012169' }));
    g.append(el('rect', { width: 7, height: 5, fill: '#C8102E' }));
    g.append(el('path', { d: 'M3.5 0V5M0 2.5H7', stroke: '#FFFFFF', 'stroke-width': 1.1 }));
    g.append(el('rect', { x: 9.8, y: 3.3, width: 2.8, height: 3.6, rx: 0.6, fill: '#00A3E0' }));
  }],
  PM: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#0072CE' }));
    g.append(el('rect', { width: 4.5, height: 3.34, fill: '#D52B1E' }));
    g.append(el('rect', { y: 3.33, width: 4.5, height: 3.34, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 6.66, width: 4.5, height: 3.34, fill: '#D52B1E' }));
    g.append(el('polygon', { points: '7,7.5 13,7.5 11.5,3 8.5,3', fill: '#F9D616' }));
  }],
  SX: ['custom', g => {
    g.append(el('rect', { width: 15, height: 5, fill: '#ED2939' }));
    g.append(el('rect', { y: 5, width: 15, height: 5, fill: '#002F6C' }));
    g.append(el('polygon', { points: '0,0 7.2,5 0,10', fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 2.5, cy: 5, r: 1.2, fill: '#F9D616' }));
  }],
  TC: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#012169' }));
    g.append(el('rect', { width: 7, height: 5, fill: '#C8102E' }));
    g.append(el('path', { d: 'M3.5 0V5M0 2.5H7', stroke: '#FFFFFF', 'stroke-width': 1.1 }));
    g.append(el('rect', { x: 9.8, y: 3.3, width: 2.8, height: 3.4, rx: 0.6, fill: '#F9D616' }));
  }],
  VG: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#012169' }));
    g.append(el('rect', { width: 7, height: 5, fill: '#C8102E' }));
    g.append(el('path', { d: 'M3.5 0V5M0 2.5H7', stroke: '#FFFFFF', 'stroke-width': 1.1 }));
    g.append(el('rect', { x: 9.8, y: 3.3, width: 2.8, height: 3.6, rx: 0.6, fill: '#15803D' }));
  }],
  VI: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 2.3, fill: '#F9D616' }));
    g.append(el('rect', { x: 6.7, y: 4.1, width: 1.6, height: 2.0, fill: '#0052A5' }));
  }],
  // Sovereign countries of the Lesser Antilles
  AG: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#CE1126' }));
    g.append(el('polygon', { points: '0,0 15,0 7.5,10', fill: '#111111' }));
    g.append(el('polygon', { points: '3,4 12,4 7.5,10', fill: '#0072C6' }));
    g.append(el('polygon', { points: '4.8,6.4 10.2,6.4 7.5,10', fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 7.5, cy: 4, r: 1.5, fill: '#FCD116' }));
  }],
  BB: ['custom', g => {
    g.append(el('rect', { width: 5, height: 10, fill: '#00267F' }));
    g.append(el('rect', { x: 5, width: 5, height: 10, fill: '#FFC726' }));
    g.append(el('rect', { x: 10, width: 5, height: 10, fill: '#00267F' }));
    g.append(el('path', { d: 'M7.5 3V7.4M6.1 4.2V6H8.9V4.2', stroke: '#111111', 'stroke-width': 0.85, fill: 'none' }));
  }],
  DM: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#006B3F' }));
    g.append(el('path', { d: 'M7.5 0V10M0 5H15', stroke: '#FCD116', 'stroke-width': 2.2 }));
    g.append(el('path', { d: 'M7.5 0V10M0 5H15', stroke: '#111111', 'stroke-width': 1.2 }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 2.2, fill: '#D41C30' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 1.0, fill: '#7C3AED' }));
  }],
  GD: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#CE1126' }));
    g.append(el('rect', { x: 1.3, y: 1.1, width: 12.4, height: 7.8, fill: '#007A5E' }));
    g.append(el('polygon', { points: '1.3,1.1 13.7,1.1 7.5,5', fill: '#FCD116' }));
    g.append(el('polygon', { points: '1.3,8.9 13.7,8.9 7.5,5', fill: '#FCD116' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 1.4, fill: '#CE1126' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 0.65, fill: '#FCD116' }));
  }],
  KN: ['custom', g => {
    g.append(el('polygon', { points: '0,0 15,0 0,10', fill: '#009E49' }));
    g.append(el('polygon', { points: '15,0 15,10 0,10', fill: '#CE1126' }));
    g.append(el('path', { d: 'M0 10L15 0', stroke: '#FCD116', 'stroke-width': 3.6 }));
    g.append(el('path', { d: 'M0 10L15 0', stroke: '#111111', 'stroke-width': 2.4 }));
    g.append(el('circle', { cx: 4.8, cy: 6.8, r: 0.85, fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 10.2, cy: 3.2, r: 0.85, fill: '#FFFFFF' }));
  }],
  LC: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#66CCFF' }));
    g.append(el('polygon', { points: '7.5,1.2 11.2,8.8 3.8,8.8', fill: '#FFFFFF' }));
    g.append(el('polygon', { points: '7.5,2.4 10.4,8.8 4.6,8.8', fill: '#111111' }));
    g.append(el('polygon', { points: '7.5,5.2 11.2,8.8 3.8,8.8', fill: '#FCD116' }));
  }],
  TT: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#DA1A35' }));
    g.append(el('path', { d: 'M0 0L15 10', stroke: '#FFFFFF', 'stroke-width': 3.4 }));
    g.append(el('path', { d: 'M0 0L15 10', stroke: '#111111', 'stroke-width': 2.2 }));
  }],
  VC: ['custom', g => {
    g.append(el('rect', { width: 4, height: 10, fill: '#0072C6' }));
    g.append(el('rect', { x: 4, width: 7, height: 10, fill: '#FCD116' }));
    g.append(el('rect', { x: 11, width: 4, height: 10, fill: '#009E60' }));
    g.append(el('polygon', { points: '6.3,4.2 7.1,5.4 6.3,6.6 5.5,5.4', fill: '#009E60' }));
    g.append(el('polygon', { points: '8.7,4.2 9.5,5.4 8.7,6.6 7.9,5.4', fill: '#009E60' }));
    g.append(el('polygon', { points: '7.5,5.6 8.3,6.8 7.5,8.0 6.7,6.8', fill: '#009E60' }));
  }],
  GF: ['custom', g => {
    g.append(el('polygon', { points: '0,0 15,0 15,10', fill: '#078930' }));
    g.append(el('polygon', { points: '0,0 0,10 15,10', fill: '#FCDD09' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 1.4, fill: '#DA121A' }));
  }],
  RE: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#3366FF' }));
    g.append(el('polygon', { points: '0,10 7.5,5 15,10', fill: '#FF0000' }));
    g.append(el('polygon', { points: '6.5,0 8.5,0 7.5,5', fill: '#FFFF00' }));
    g.append(el('polygon', { points: '0,4.2 0,5.8 7.5,5', fill: '#FFFF00' }));
    g.append(el('polygon', { points: '15,4.2 15,5.8 7.5,5', fill: '#FFFF00' }));
  }],
  YT: V('#002395', '#FFFFFF', '#ED2939'),
  NCL: ['custom', g => {
    g.append(el('rect', { y: 0, width: 15, height: 3.4, fill: '#0035AD' }));
    g.append(el('rect', { y: 3.3, width: 15, height: 3.4, fill: '#ED4135' }));
    g.append(el('rect', { y: 6.6, width: 15, height: 3.4, fill: '#009543' }));
    g.append(el('circle', { cx: 5.5, cy: 5, r: 2.6, fill: '#FAE600', stroke: '#111111', 'stroke-width': 0.5 }));
  }],
  PF: ['custom', g => {
    g.append(el('rect', { y: 0, width: 15, height: 2.5, fill: '#CE1126' }));
    g.append(el('rect', { y: 2.5, width: 15, height: 5, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 7.5, width: 15, height: 2.5, fill: '#CE1126' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 1.8, fill: '#003580' }));
    g.append(el('path', { d: 'M6 4.6h3v1.2H6z', fill: '#FCD116' }));
  }],
  WF: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#ED2939' }));
    g.append(el('rect', { width: 2, height: 4.5, fill: '#002395' }));
    g.append(el('rect', { x: 2, width: 2, height: 4.5, fill: '#FFFFFF' }));
    g.append(el('rect', { x: 4, width: 2, height: 4.5, fill: '#ED2939' }));
    g.append(el('rect', { x: 9.8, y: 4.2, width: 2.4, height: 2.4, transform: 'rotate(45 11 5.4)', fill: '#FFFFFF' }));
  }],
  FK: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#012169' }));
    g.append(el('path', { d: 'M0 0L7 5M7 0L0 5', stroke: '#FFFFFF', 'stroke-width': 1 }));
    g.append(el('path', { d: 'M3.5 0V5M0 2.5H7', stroke: '#FFFFFF', 'stroke-width': 1.4 }));
    g.append(el('path', { d: 'M3.5 0V5M0 2.5H7', stroke: '#C8102E', 'stroke-width': 0.8 }));
    g.append(el('circle', { cx: 11.2, cy: 5.5, r: 1.6, fill: '#4189DD', stroke: '#FFFFFF', 'stroke-width': 0.4 }));
  }],
  SH: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#012169' }));
    g.append(el('path', { d: 'M3.5 0V5M0 2.5H7', stroke: '#FFFFFF', 'stroke-width': 1.4 }));
    g.append(el('path', { d: 'M3.5 0V5M0 2.5H7', stroke: '#C8102E', 'stroke-width': 0.8 }));
    g.append(el('circle', { cx: 11.2, cy: 5.5, r: 1.6, fill: '#FCD116', stroke: '#007A3D', 'stroke-width': 0.4 }));
  }],
  PN: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#012169' }));
    g.append(el('path', { d: 'M3.5 0V5M0 2.5H7', stroke: '#FFFFFF', 'stroke-width': 1.4 }));
    g.append(el('path', { d: 'M3.5 0V5M0 2.5H7', stroke: '#C8102E', 'stroke-width': 0.8 }));
    g.append(el('circle', { cx: 11.2, cy: 5.5, r: 1.6, fill: '#007A3D', stroke: '#FCD116', 'stroke-width': 0.4 }));
  }],
  GU: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#002868', stroke: '#BF0A30', 'stroke-width': 1.2 }));
    g.append(el('ellipse', { cx: 7.5, cy: 5, rx: 1.7, ry: 2.6, fill: '#4AA4DE', stroke: '#BF0A30', 'stroke-width': 0.4 }));
  }],
  MP: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#0072C6' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 2.6, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 0.9 }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 1.3, fill: '#FFFFFF' }));
  }],
  AS: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#002868' }));
    g.append(el('polygon', { points: '15,0 0,5 15,10', fill: '#FFFFFF', stroke: '#BF0A30', 'stroke-width': 1 }));
    g.append(el('circle', { cx: 11.5, cy: 5, r: 1.1, fill: '#8B4513' }));
  }],
  AU: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#00008B' }));
    g.append(el('path', { d: 'M0 0L7.5 5M7.5 0L0 5', stroke: '#FFFFFF', 'stroke-width': 1.1 }));
    g.append(el('path', { d: 'M3.75 0V5M0 2.5H7.5', stroke: '#FFFFFF', 'stroke-width': 1.6 }));
    g.append(el('path', { d: 'M3.75 0V5M0 2.5H7.5', stroke: '#FF0000', 'stroke-width': 0.85 }));
    g.append(el('circle', { cx: 3.75, cy: 7.5, r: 1.1, fill: '#FFFFFF' }));
    for (const [cx, cy, r] of [[11.2, 2.2, 0.6], [13.0, 4.0, 0.6], [9.8, 4.4, 0.6], [11.4, 7.6, 0.65], [12.3, 5.7, 0.4]]) {
      g.append(el('circle', { cx, cy, r, fill: '#FFFFFF' }));
    }
  }],
  NZ: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#00247D' }));
    g.append(el('path', { d: 'M0 0L7.5 5M7.5 0L0 5', stroke: '#FFFFFF', 'stroke-width': 1.1 }));
    g.append(el('path', { d: 'M3.75 0V5M0 2.5H7.5', stroke: '#FFFFFF', 'stroke-width': 1.6 }));
    g.append(el('path', { d: 'M3.75 0V5M0 2.5H7.5', stroke: '#CC142B', 'stroke-width': 0.85 }));
    for (const [cx, cy] of [[11.2, 2.2], [13.0, 4.2], [9.8, 4.5], [11.4, 7.8]]) {
      g.append(el('circle', { cx, cy, r: 0.75, fill: '#CC142B', stroke: '#FFFFFF', 'stroke-width': 0.35 }));
    }
  }],
  JP: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 3, fill: '#BC002D' }));
  }],
  KR: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 2.3, fill: '#CD2E3A' }));
    g.append(el('path', { d: 'M5.2 5a2.3 2.3 0 0 0 4.6 0a1.15 1.15 0 0 1-2.3 0a1.15 1.15 0 0 0-2.3 0z', fill: '#0047A0' }));
    for (const [x1, y1, x2, y2] of [[2.2, 2.8, 3.8, 1.4], [11.2, 1.4, 12.8, 2.8], [2.2, 7.2, 3.8, 8.6], [11.2, 8.6, 12.8, 7.2]]) {
      g.append(el('line', { x1, y1, x2, y2, stroke: '#111111', 'stroke-width': 1.1 }));
    }
  }],
  TW: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#FE0000' }));
    g.append(el('rect', { width: 7.5, height: 5, fill: '#000095' }));
    const pts = [];
    for (let i = 0; i < 24; i++) {
      const a = (i * Math.PI) / 12;
      const r = i % 2 === 0 ? 1.85 : 0.95;
      pts.push((3.75 + r * Math.cos(a)).toFixed(2) + ',' + (2.5 + r * Math.sin(a)).toFixed(2));
    }
    g.append(el('polygon', { points: pts.join(' '), fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 3.75, cy: 2.5, r: 0.92, fill: '#000095' }));
    g.append(el('circle', { cx: 3.75, cy: 2.5, r: 0.72, fill: '#FFFFFF' }));
  }],
  CO: ['custom', g => {
    g.append(el('rect', { y: 0, width: 15, height: 5.05, fill: '#FCD116' }));
    g.append(el('rect', { y: 5, width: 15, height: 2.55, fill: '#003893' }));
    g.append(el('rect', { y: 7.5, width: 15, height: 2.5, fill: '#CE1126' }));
  }],
  CL: ['custom', g => {
    g.append(el('rect', { y: 0, width: 15, height: 5.05, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 5, width: 15, height: 5, fill: '#D52B1E' }));
    g.append(el('rect', { x: 0, y: 0, width: 5, height: 5, fill: '#0039A6' }));
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 === 0 ? 1.45 : 0.56;
      pts.push((2.5 + r * Math.cos(a)).toFixed(2) + ',' + (2.5 + r * Math.sin(a)).toFixed(2));
    }
    g.append(el('polygon', { points: pts.join(' '), fill: '#FFFFFF' }));
  }],
  AR: ['custom', g => {
    g.append(el('rect', { y: 0, width: 15, height: 3.35, fill: '#75AADB' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.35, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 6.66, width: 15, height: 3.34, fill: '#75AADB' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 1.05, fill: '#FCBF49', stroke: '#85340A', 'stroke-width': 0.18 }));
  }],
  PE: V('#D91023', '#FFFFFF', '#D91023'),
  UY: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#FFFFFF' }));
    for (let i = 1; i < 9; i += 2) {
      g.append(el('rect', { y: ((i * 10) / 9).toFixed(2), width: 15, height: (10 / 9).toFixed(2), fill: '#001489' }));
    }
    g.append(el('rect', { x: 0, y: 0, width: 5.5, height: 5.56, fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 2.75, cy: 2.78, r: 1.45, fill: '#FCD116', stroke: '#7B3F00', 'stroke-width': 0.2 }));
  }],
  BR: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#009C3B' }));
    g.append(el('polygon', { points: '7.5,1.2 13.5,5 7.5,8.8 1.5,5', fill: '#FFDF00' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 2.35, fill: '#002776' }));
    g.append(el('path', { d: 'M5.25 4.7Q7.5 3.9 9.75 5.45', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 0.45 }));
  }],
  EC: ['custom', g => {
    g.append(el('rect', { y: 0, width: 15, height: 5.05, fill: '#FFD100' }));
    g.append(el('rect', { y: 5, width: 15, height: 2.55, fill: '#0072CE' }));
    g.append(el('rect', { y: 7.5, width: 15, height: 2.5, fill: '#EF3340' }));
    g.append(el('ellipse', { cx: 7.5, cy: 5.1, rx: 1.15, ry: 1.45, fill: '#87CEEB', stroke: '#8B4513', 'stroke-width': 0.35 }));
  }],
  PY: ['custom', g => {
    g.append(el('rect', { y: 0, width: 15, height: 3.35, fill: '#D52B1E' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.35, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 6.66, width: 15, height: 3.34, fill: '#0038A8' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 1.05, fill: '#FFFFFF', stroke: '#15803D', 'stroke-width': 0.35 }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 0.45, fill: '#FACC15' }));
  }],
  BO: H('#D52B1E', '#F9E300', '#007934'),
  SA: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#006C35' }));
    g.append(el('rect', { x: 2.6, y: 3.1, width: 9.8, height: 1.5, rx: 0.4, fill: '#FFFFFF' }));
    g.append(el('rect', { x: 3.0, y: 6.3, width: 9.0, height: 0.65, rx: 0.25, fill: '#FFFFFF' }));
  }],
  AE: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.34, fill: '#00732F' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.34, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 6.66, width: 15, height: 3.34, fill: '#000000' }));
    g.append(el('rect', { width: 3.75, height: 10, fill: '#FF0000' }));
  }],
  OM: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.34, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.34, fill: '#DB161B' }));
    g.append(el('rect', { y: 6.66, width: 15, height: 3.34, fill: '#008000' }));
    g.append(el('rect', { width: 4.2, height: 10, fill: '#DB161B' }));
    g.append(el('circle', { cx: 2.1, cy: 2.2, r: 0.85, fill: '#FFFFFF' }));
  }],
  KW: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.34, fill: '#007A3D' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.34, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 6.66, width: 15, height: 3.34, fill: '#CE1126' }));
    g.append(el('polygon', { points: '0,0 3.75,3.33 3.75,6.67 0,10', fill: '#000000' }));
  }],
  QA: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#8D1B3D' }));
    g.append(el('polygon', { points: '0,0 4.2,0 5.4,0.83 4.2,1.67 5.4,2.5 4.2,3.33 5.4,4.17 4.2,5 5.4,5.83 4.2,6.67 5.4,7.5 4.2,8.33 5.4,9.17 4.2,10 0,10', fill: '#FFFFFF' }));
  }],
  BH: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#CE1126' }));
    g.append(el('polygon', { points: '0,0 3.8,0 5.8,1 3.8,2 5.8,3 3.8,4 5.8,5 3.8,6 5.8,7 3.8,8 5.8,9 3.8,10 0,10', fill: '#FFFFFF' }));
  }],
  MU: H('#EA2839', '#1A206D', '#FFD500', '#00A551'),
  KM: ['custom', g => {
    g.append(el('rect', { y: 0, width: 15, height: 2.55, fill: '#FFC61E' }));
    g.append(el('rect', { y: 2.5, width: 15, height: 2.55, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 5.0, width: 15, height: 2.55, fill: '#CE1126' }));
    g.append(el('rect', { y: 7.5, width: 15, height: 2.55, fill: '#3A75C4' }));
    g.append(el('polygon', { points: '0,0 6.8,5 0,10', fill: '#3D8E33' }));
    g.append(el('circle', { cx: 2.4, cy: 5, r: 1.5, fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 3.0, cy: 5, r: 1.35, fill: '#3D8E33' }));
  }],
  MV: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#D21034' }));
    g.append(el('rect', { x: 2.2, y: 2.0, width: 10.6, height: 6.0, fill: '#007E3A' }));
    g.append(el('circle', { cx: 8.1, cy: 5, r: 1.9, fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 8.8, cy: 5, r: 1.65, fill: '#007E3A' }));
  }],
  CV: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#003893' }));
    g.append(el('rect', { y: 5.2, width: 15, height: 2.4, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 6.0, width: 15, height: 0.8, fill: '#CF2027' }));
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      g.append(el('circle', { cx: (5.6 + 2.2 * Math.cos(a)).toFixed(2), cy: (6.4 + 2.0 * Math.sin(a)).toFixed(2), r: 0.35, fill: '#F7D116' }));
    }
  }],
  BN: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#F7E017' }));
    g.append(el('polygon', { points: '0,1.2 15,6.6 15,8.2 0,2.8', fill: '#FFFFFF' }));
    g.append(el('polygon', { points: '0,2.8 15,8.2 15,9.8 0,4.4', fill: '#000000' }));
    g.append(el('circle', { cx: 7.5, cy: 5.0, r: 1.6, fill: '#CF1126' }));
  }],
  ST: ['custom', g => {
    g.append(el('rect', { y: 0, width: 15, height: 2.9, fill: '#12AD2B' }));
    g.append(el('rect', { y: 2.85, width: 15, height: 4.3, fill: '#FFCE00' }));
    g.append(el('rect', { y: 7.1, width: 15, height: 2.9, fill: '#12AD2B' }));
    g.append(el('polygon', { points: '0,0 4.5,5 0,10', fill: '#D21034' }));
    g.append(el('circle', { cx: 7.6, cy: 5.0, r: 0.9, fill: '#000000' }));
    g.append(el('circle', { cx: 11.4, cy: 5.0, r: 0.9, fill: '#000000' }));
  }],
  SC: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#003F87' }));
    g.append(el('polygon', { points: '0,10 5,0 10,0', fill: '#FCD856' }));
    g.append(el('polygon', { points: '0,10 10,0 15,0 15,3.33', fill: '#D62828' }));
    g.append(el('polygon', { points: '0,10 15,3.33 15,6.67', fill: '#FFFFFF' }));
    g.append(el('polygon', { points: '0,10 15,6.67 15,10', fill: '#007A3D' }));
  }],
  MY: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#FFFFFF' }));
    for (let i = 0; i < 7; i++) g.append(el('rect', { y: i * (10 / 14) * 2, width: 15, height: 10 / 14, fill: '#CC0001' }));
    g.append(el('rect', { width: 7.5, height: 5.72, fill: '#010066' }));
    g.append(el('circle', { cx: 3.1, cy: 2.86, r: 1.7, fill: '#FFCC00' }));
    g.append(el('circle', { cx: 3.7, cy: 2.86, r: 1.45, fill: '#010066' }));
    g.append(el('circle', { cx: 5.3, cy: 2.86, r: 0.95, fill: '#FFCC00' }));
  }],
  PH: ['custom', g => {
    g.append(el('rect', { width: 15, height: 5, fill: '#0038A8' }));
    g.append(el('rect', { y: 5, width: 15, height: 5, fill: '#CE1126' }));
    g.append(el('polygon', { points: '0,0 6.5,5 0,10', fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 2.3, cy: 5.0, r: 1.25, fill: '#FCD116' }));
    for (const [cx, cy] of [[0.9, 1.5], [0.9, 8.5], [5.1, 5.0]]) {
      g.append(el('circle', { cx, cy, r: 0.42, fill: '#FCD116' }));
    }
  }],
  TH: ['custom', g => {
    g.append(el('rect', { y: 0, width: 15, height: 1.7, fill: '#A51931' }));
    g.append(el('rect', { y: 1.67, width: 15, height: 1.7, fill: '#F4F5F8' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.34, fill: '#2D2A4A' }));
    g.append(el('rect', { y: 6.67, width: 15, height: 1.7, fill: '#F4F5F8' }));
    g.append(el('rect', { y: 8.33, width: 15, height: 1.7, fill: '#A51931' }));
  }],
  ZA: ['custom', g => {
    g.append(el('rect', { width: 15, height: 5, fill: '#DE3831' }));
    g.append(el('rect', { y: 5, width: 15, height: 5, fill: '#002395' }));
    g.append(el('path', { d: 'M0 0L6.8 5L0 10M6.8 5H15', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 2.6 }));
    g.append(el('polygon', { points: '0,1.2 5.1,5 0,8.8', fill: '#000000' }));
    g.append(el('path', { d: 'M0 1.2L5.1 5L0 8.8', fill: 'none', stroke: '#FFB612', 'stroke-width': 0.9 }));
    g.append(el('path', { d: 'M0 0L6.8 5L0 10M6.8 5H15', fill: 'none', stroke: '#007A4D', 'stroke-width': 1.5 }));
  }],
  IL: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 1.0, width: 15, height: 1.4, fill: '#0038B8' }));
    g.append(el('rect', { y: 7.6, width: 15, height: 1.4, fill: '#0038B8' }));
    g.append(el('polygon', { points: '7.5,3.0 9.2,6.1 5.8,6.1', fill: 'none', stroke: '#0038B8', 'stroke-width': 0.45 }));
    g.append(el('polygon', { points: '7.5,7.0 9.2,3.9 5.8,3.9', fill: 'none', stroke: '#0038B8', 'stroke-width': 0.45 }));
  }],
  YE: ['h', '#CE1126', '#FFFFFF', '#000000'],
  JO: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.35, fill: '#000000' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.35, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 6.66, width: 15, height: 3.35, fill: '#007A3D' }));
    g.append(el('polygon', { points: '0,0 7.5,5 0,10', fill: '#CE1126' }));
    g.append(el('circle', { cx: 2.3, cy: 5, r: 0.72, fill: '#FFFFFF' }));
  }],
  PS: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.35, fill: '#000000' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.35, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 6.66, width: 15, height: 3.35, fill: '#007A3D' }));
    g.append(el('polygon', { points: '0,0 5.5,5 0,10', fill: '#CE1126' }));
  }],
  IQ: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.35, fill: '#CE1126' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.35, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 6.66, width: 15, height: 3.35, fill: '#000000' }));
    g.append(el('rect', { x: 4.5, y: 4.55, width: 6, height: 0.9, rx: 0.3, fill: '#007A3D' }));
  }],
  LB: ['custom', g => {
    g.append(el('rect', { width: 15, height: 2.5, fill: '#ED1C24' }));
    g.append(el('rect', { y: 2.5, width: 15, height: 5, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 7.5, width: 15, height: 2.5, fill: '#ED1C24' }));
    g.append(el('polygon', { points: '7.5,3.0 9.1,6.5 5.9,6.5', fill: '#00A651' }));
    g.append(el('rect', { x: 7.2, y: 6.3, width: 0.6, height: 0.8, fill: '#00A651' }));
  }],
  SY: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.35, fill: '#007A3D' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.35, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 6.66, width: 15, height: 3.35, fill: '#000000' }));
    for (const cx of [4.2, 7.5, 10.8]) g.append(el('circle', { cx, cy: 5, r: 0.72, fill: '#CE1126' }));
  }],
  MA: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#C1272D' }));
    g.append(el('polygon', { points: '7.5,2.7 8.85,6.85 5.3,4.3 9.7,4.3 6.15,6.85', fill: 'none', stroke: '#006233', 'stroke-width': 0.65 }));
  }],
  EH: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.35, fill: '#000000' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.35, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 6.66, width: 15, height: 3.35, fill: '#007A3D' }));
    g.append(el('polygon', { points: '0,0 5.5,5 0,10', fill: '#C4111B' }));
    g.append(el('circle', { cx: 8.6, cy: 5, r: 1.15, fill: '#C4111B' }));
    g.append(el('circle', { cx: 9.0, cy: 5, r: 0.9, fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 9.4, cy: 5, r: 0.42, fill: '#C4111B' }));
  }],
  DZ: ['custom', g => {
    g.append(el('rect', { width: 7.5, height: 10, fill: '#006233' }));
    g.append(el('rect', { x: 7.5, width: 7.5, height: 10, fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 2.3, fill: '#D21034' }));
    g.append(el('circle', { cx: 8.15, cy: 5, r: 1.85, fill: '#FFFFFF' }));
    g.append(el('rect', { x: 7.5, y: 3.15, width: 0.35, height: 3.7, fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 8.45, cy: 5, r: 0.72, fill: '#D21034' }));
  }],
  TN: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#E70013' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 2.5, fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 1.75, fill: '#E70013' }));
    g.append(el('circle', { cx: 7.95, cy: 5, r: 1.38, fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 8.2, cy: 5, r: 0.62, fill: '#E70013' }));
  }],
  LY: ['custom', g => {
    g.append(el('rect', { width: 15, height: 2.5, fill: '#E70013' }));
    g.append(el('rect', { y: 2.5, width: 15, height: 5, fill: '#000000' }));
    g.append(el('rect', { y: 7.5, width: 15, height: 2.5, fill: '#239E46' }));
    g.append(el('circle', { cx: 7.2, cy: 5, r: 1.35, fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 7.58, cy: 5, r: 1.08, fill: '#000000' }));
    g.append(el('circle', { cx: 8.45, cy: 5, r: 0.45, fill: '#FFFFFF' }));
  }],
  SD: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.35, fill: '#D21034' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.35, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 6.66, width: 15, height: 3.35, fill: '#000000' }));
    g.append(el('polygon', { points: '0,0 5.5,5 0,10', fill: '#007229' }));
  }],
  MR: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#006233' }));
    g.append(el('rect', { width: 15, height: 1.7, fill: '#D01C1F' }));
    g.append(el('rect', { y: 8.3, width: 15, height: 1.7, fill: '#D01C1F' }));
    g.append(el('circle', { cx: 7.5, cy: 4.9, r: 2.2, fill: '#FFD700' }));
    g.append(el('circle', { cx: 7.5, cy: 4.15, r: 2.0, fill: '#006233' }));
    g.append(el('circle', { cx: 7.5, cy: 4.1, r: 0.65, fill: '#FFD700' }));
  }],
  CN: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#EE1C25' }));
    g.append(el('polygon', { points: '2.6,1.5 2.95,2.55 4.05,2.55 3.15,3.2 3.5,4.25 2.6,3.6 1.7,4.25 2.05,3.2 1.15,2.55 2.25,2.55', fill: '#FFFF00' }));
    for (const [cx, cy] of [[4.9, 1.3], [5.8, 2.2], [5.8, 3.6], [4.9, 4.5]]) {
      g.append(el('circle', { cx, cy, r: 0.36, fill: '#FFFF00' }));
    }
  }],
  KP: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#024FA2' }));
    g.append(el('rect', { y: 1.7, width: 15, height: 6.6, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 2.1, width: 15, height: 5.8, fill: '#ED1C27' }));
    g.append(el('circle', { cx: 5.0, cy: 5.0, r: 2.0, fill: '#FFFFFF' }));
    g.append(el('polygon', { points: '5.0,3.2 5.42,4.45 6.72,4.45 5.66,5.22 6.07,6.48 5.0,5.7 3.93,6.48 4.34,5.22 3.28,4.45 4.58,4.45', fill: '#ED1C27' }));
  }],
  MN: ['custom', g => {
    g.append(el('rect', { width: 5, height: 10, fill: '#DA2032' }));
    g.append(el('rect', { x: 5, width: 5, height: 10, fill: '#0066B3' }));
    g.append(el('rect', { x: 10, width: 5, height: 10, fill: '#DA2032' }));
    g.append(el('rect', { x: 1.7, y: 2.2, width: 1.6, height: 5.6, rx: 0.4, fill: '#FFD900' }));
    g.append(el('circle', { cx: 2.5, cy: 3.3, r: 0.75, fill: '#FFD900' }));
  }],
  HK: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#DE2910' }));
    for (let i = 0; i < 5; i++) {
      const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
      g.append(el('circle', { cx: (7.5 + 1.55 * Math.cos(a)).toFixed(2), cy: (5.0 + 1.55 * Math.sin(a)).toFixed(2), r: 1.05, fill: '#FFFFFF' }));
    }
    g.append(el('circle', { cx: 7.5, cy: 5.0, r: 0.55, fill: '#DE2910' }));
  }],
  MO: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#00785E' }));
    g.append(el('circle', { cx: 7.5, cy: 5.3, r: 1.8, fill: '#FFFFFF' }));
    g.append(el('rect', { x: 4.5, y: 6.4, width: 6.0, height: 1.3, fill: '#00785E' }));
    g.append(el('rect', { x: 4.8, y: 6.9, width: 5.4, height: 0.5, fill: '#FFFFFF' }));
    for (const [cx, cy] of [[5.6, 2.9], [6.5, 2.3], [7.5, 1.9], [8.5, 2.3], [9.4, 2.9]]) {
      g.append(el('circle', { cx, cy, r: 0.34, fill: '#FFD700' }));
    }
  }],
  VN: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#DA251D' }));
    g.append(el('polygon', { points: '7.5,2.1 8.2,4.25 10.45,4.25 8.62,5.58 9.32,7.72 7.5,6.4 5.68,7.72 6.38,5.58 4.55,4.25 6.8,4.25', fill: '#FFFF00' }));
  }],
  LA: ['custom', g => {
    g.append(el('rect', { width: 15, height: 2.5, fill: '#CE1126' }));
    g.append(el('rect', { y: 2.5, width: 15, height: 5.0, fill: '#002868' }));
    g.append(el('rect', { y: 7.5, width: 15, height: 2.5, fill: '#CE1126' }));
    g.append(el('circle', { cx: 7.5, cy: 5.0, r: 1.85, fill: '#FFFFFF' }));
  }],
  KH: ['custom', g => {
    g.append(el('rect', { width: 15, height: 2.5, fill: '#032EA1' }));
    g.append(el('rect', { y: 2.5, width: 15, height: 5.0, fill: '#E00025' }));
    g.append(el('rect', { y: 7.5, width: 15, height: 2.5, fill: '#032EA1' }));
    g.append(el('rect', { x: 4.5, y: 5.8, width: 6.0, height: 1.2, fill: '#FFFFFF' }));
    g.append(el('polygon', { points: '5.5,5.8 6.1,3.9 6.7,5.8', fill: '#FFFFFF' }));
    g.append(el('polygon', { points: '6.8,5.8 7.5,3.2 8.2,5.8', fill: '#FFFFFF' }));
    g.append(el('polygon', { points: '8.3,5.8 8.9,3.9 9.5,5.8', fill: '#FFFFFF' }));
  }],
  AF: ['custom', g => {
    g.append(el('rect', { width: 5, height: 10, fill: '#000000' }));
    g.append(el('rect', { x: 5, width: 5, height: 10, fill: '#BF0000' }));
    g.append(el('rect', { x: 10, width: 5, height: 10, fill: '#009900' }));
    g.append(el('circle', { cx: 7.5, cy: 5.0, r: 1.55, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 0.55 }));
    g.append(el('rect', { x: 6.9, y: 4.3, width: 1.2, height: 1.4, fill: '#FFFFFF' }));
  }],
  MM: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.34, fill: '#FECB00' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.34, fill: '#34B233' }));
    g.append(el('rect', { y: 6.66, width: 15, height: 3.34, fill: '#EA2839' }));
    g.append(el('polygon', { points: '7.5,2.0 8.25,4.25 10.6,4.25 8.7,5.6 9.4,7.85 7.5,6.45 5.6,7.85 6.3,5.6 4.4,4.25 6.75,4.25', fill: '#FFFFFF' }));
  }],
  NP: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#FFFFFF' }));
    g.append(el('polygon', { points: '2.5,0.6 11.8,4.6 6.2,4.6 12.2,9.4 2.5,9.4', fill: '#DC143C', stroke: '#003893', 'stroke-width': 0.85 }));
    g.append(el('circle', { cx: 5.2, cy: 3.4, r: 0.75, fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 5.2, cy: 7.1, r: 1.0, fill: '#FFFFFF' }));
  }],
  BT: ['custom', g => {
    g.append(el('polygon', { points: '0,0 15,0 0,10', fill: '#FFD520' }));
    g.append(el('polygon', { points: '15,0 15,10 0,10', fill: '#FF4E12' }));
    g.append(el('path', { d: 'M4.2,7.2 Q7.5,5.0 10.8,2.8', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 1.5, 'stroke-linecap': 'round' }));
  }],
  LK: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#FFBE29' }));
    g.append(el('rect', { x: 0.7, y: 0.7, width: 1.9, height: 8.6, fill: '#00534E' }));
    g.append(el('rect', { x: 2.6, y: 0.7, width: 1.9, height: 8.6, fill: '#EB7400' }));
    g.append(el('rect', { x: 5.2, y: 0.7, width: 9.1, height: 8.6, fill: '#8D153A' }));
    g.append(el('circle', { cx: 9.75, cy: 5.0, r: 1.8, fill: '#FFBE29' }));
  }],
  PK: ['custom', g => {
    g.append(el('rect', { width: 3.75, height: 10, fill: '#FFFFFF' }));
    g.append(el('rect', { x: 3.75, width: 11.25, height: 10, fill: '#01411C' }));
    g.append(el('circle', { cx: 9.1, cy: 5.0, r: 2.6, fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 9.8, cy: 4.5, r: 2.3, fill: '#01411C' }));
    g.append(el('circle', { cx: 10.6, cy: 3.6, r: 0.65, fill: '#FFFFFF' }));
  }],
  BD: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#006A4E' }));
    g.append(el('circle', { cx: 6.75, cy: 5.0, r: 2.9, fill: '#F42A41' }));
  }],
  IN: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.34, fill: '#FF9933' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.34, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 6.66, width: 15, height: 3.34, fill: '#138808' }));
    g.append(el('circle', { cx: 7.5, cy: 5.0, r: 1.3, fill: 'none', stroke: '#000080', 'stroke-width': 0.45 }));
    g.append(el('circle', { cx: 7.5, cy: 5.0, r: 0.35, fill: '#000080' }));
  }],
  GM: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.34, fill: '#CE1126' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 0.56, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 3.89, width: 15, height: 2.22, fill: '#0C1C8C' }));
    g.append(el('rect', { y: 6.11, width: 15, height: 0.56, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 6.67, width: 15, height: 3.33, fill: '#3A7728' }));
  }],
  SN: ['custom', g => {
    g.append(el('rect', { width: 5.05, height: 10, fill: '#00853F' }));
    g.append(el('rect', { x: 5, width: 5.05, height: 10, fill: '#FDEF42' }));
    g.append(el('rect', { x: 10, width: 5, height: 10, fill: '#E31B23' }));
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 1.55 : 0.62;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      pts.push(`${(7.5 + r * Math.cos(a)).toFixed(2)},${(5 + r * Math.sin(a)).toFixed(2)}`);
    }
    g.append(el('polygon', { points: pts.join(' '), fill: '#00853F' }));
  }],
  ML: V('#14B53A', '#FCD116', '#CE1126'),
  BF: ['custom', g => {
    g.append(el('rect', { width: 15, height: 5.05, fill: '#EF2B2D' }));
    g.append(el('rect', { y: 5, width: 15, height: 5, fill: '#009E49' }));
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 1.7 : 0.68;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      pts.push(`${(7.5 + r * Math.cos(a)).toFixed(2)},${(5 + r * Math.sin(a)).toFixed(2)}`);
    }
    g.append(el('polygon', { points: pts.join(' '), fill: '#FCD116' }));
  }],
  NE: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.34, fill: '#E05206' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.34, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 6.66, width: 15, height: 3.34, fill: '#0DB02B' }));
    g.append(el('circle', { cx: 7.5, cy: 5.0, r: 1.35, fill: '#E05206' }));
  }],
  TD: V('#002664', '#FECB00', '#C60C30'),
  SS: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3, fill: '#000000' }));
    g.append(el('rect', { y: 3, width: 15, height: 0.5, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 3.5, width: 15, height: 3, fill: '#DA121A' }));
    g.append(el('rect', { y: 6.5, width: 15, height: 0.5, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 7, width: 15, height: 3, fill: '#078930' }));
    g.append(el('polygon', { points: '0,0 7.2,5 0,10', fill: '#0F47AF' }));
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 1.35 : 0.54;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      pts.push(`${(2.4 + r * Math.cos(a)).toFixed(2)},${(5 + r * Math.sin(a)).toFixed(2)}`);
    }
    g.append(el('polygon', { points: pts.join(' '), fill: '#FCDD09' }));
  }],
  BW: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#6DA9D2' }));
    g.append(el('rect', { y: 3.75, width: 15, height: 2.5, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 4.17, width: 15, height: 1.66, fill: '#000000' }));
  }],
  LS: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.05, fill: '#00209F' }));
    g.append(el('rect', { y: 3.0, width: 15, height: 4.05, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 7.0, width: 15, height: 3.0, fill: '#009543' }));
    g.append(el('polygon', { points: '7.5,3.5 9.1,6.4 5.9,6.4', fill: '#000000' }));
  }],
  NA: ['custom', g => {
    g.append(el('polygon', { points: '0,0 15,0 0,10', fill: '#003580' }));
    g.append(el('polygon', { points: '15,0 15,10 0,10', fill: '#009543' }));
    g.append(el('line', { x1: 0, y1: 10, x2: 15, y2: 0, stroke: '#FFFFFF', 'stroke-width': 3.2 }));
    g.append(el('line', { x1: 0, y1: 10, x2: 15, y2: 0, stroke: '#D21034', 'stroke-width': 2.2 }));
    g.append(el('circle', { cx: 3.0, cy: 2.6, r: 1.4, fill: '#FFCE00' }));
  }],
  SZ: ['custom', g => {
    g.append(el('rect', { width: 15, height: 1.88, fill: '#3E5EB9' }));
    g.append(el('rect', { y: 1.88, width: 15, height: 0.62, fill: '#FFD900' }));
    g.append(el('rect', { y: 2.5, width: 15, height: 5.0, fill: '#B10C0C' }));
    g.append(el('rect', { y: 7.5, width: 15, height: 0.62, fill: '#FFD900' }));
    g.append(el('rect', { y: 8.12, width: 15, height: 1.88, fill: '#3E5EB9' }));
    g.append(el('ellipse', { cx: 7.5, cy: 5.0, rx: 3.0, ry: 1.5, fill: '#FFFFFF' }));
    g.append(el('path', { d: 'M4.5,5.0 A3.0,1.5 0 0,1 7.5,3.5 L7.5,6.5 A3.0,1.5 0 0,1 4.5,5.0 Z', fill: '#000000' }));
  }],
  ZW: ['custom', g => {
    const stripes = ['#006400', '#FFD200', '#D40000', '#000000', '#D40000', '#FFD200', '#006400'];
    const h = 10 / 7;
    stripes.forEach((c, i) => g.append(el('rect', { y: i * h, width: 15, height: h + 0.06, fill: c })));
    g.append(el('polygon', { points: '0,0 6.5,5 0,10', fill: '#FFFFFF', stroke: '#000000', 'stroke-width': 0.35 }));
    g.append(el('circle', { cx: 2.2, cy: 5.0, r: 1.35, fill: '#D40000' }));
    g.append(el('circle', { cx: 2.2, cy: 5.0, r: 0.7, fill: '#FFD200' }));
  }],
  ZM: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#198A00' }));
    g.append(el('rect', { x: 9.6, y: 4.0, width: 1.8, height: 6.0, fill: '#DE2010' }));
    g.append(el('rect', { x: 11.4, y: 4.0, width: 1.8, height: 6.0, fill: '#000000' }));
    g.append(el('rect', { x: 13.2, y: 4.0, width: 1.8, height: 6.0, fill: '#EF7D00' }));
    g.append(el('ellipse', { cx: 12.3, cy: 2.3, rx: 1.7, ry: 0.65, fill: '#EF7D00' }));
  }],
  AO: ['custom', g => {
    g.append(el('rect', { width: 15, height: 5.05, fill: '#CC092F' }));
    g.append(el('rect', { y: 5, width: 15, height: 5, fill: '#000000' }));
    g.append(el('circle', { cx: 7.5, cy: 5.0, r: 2.0, fill: 'none', stroke: '#FFCB00', 'stroke-width': 0.7 }));
    g.append(el('circle', { cx: 7.5, cy: 4.5, r: 0.65, fill: '#FFCB00' }));
  }],
  MW: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.34, fill: '#000000' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.34, fill: '#CE1126' }));
    g.append(el('rect', { y: 6.66, width: 15, height: 3.34, fill: '#339E35' }));
    g.append(el('path', { d: 'M5.2,3.34 A2.3,2.3 0 0,1 9.8,3.34 Z', fill: '#CE1126' }));
  }],
  MZ: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.0, fill: '#007168' }));
    g.append(el('rect', { y: 3.0, width: 15, height: 0.5, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 3.5, width: 15, height: 3.0, fill: '#000000' }));
    g.append(el('rect', { y: 6.5, width: 15, height: 0.5, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 7.0, width: 15, height: 3.0, fill: '#FCE100' }));
    g.append(el('polygon', { points: '0,0 6.5,5 0,10', fill: '#D21034' }));
    g.append(el('circle', { cx: 2.3, cy: 5.0, r: 1.25, fill: '#FCE100' }));
  }],
  MG: ['custom', g => {
    g.append(el('rect', { width: 5.05, height: 10, fill: '#FFFFFF' }));
    g.append(el('rect', { x: 5, width: 10, height: 5.05, fill: '#FC3D32' }));
    g.append(el('rect', { x: 5, y: 5, width: 10, height: 5, fill: '#007E3A' }));
  }],
  ER: ['custom', g => {
    g.append(el('polygon', { points: '0,0 15,0 15,5', fill: '#12AD2B' }));
    g.append(el('polygon', { points: '0,10 15,10 15,5', fill: '#4189DD' }));
    g.append(el('polygon', { points: '0,0 15,5 0,10', fill: '#EA0437' }));
    g.append(el('circle', { cx: 3.4, cy: 5.0, r: 1.7, fill: 'none', stroke: '#FFC726', 'stroke-width': 0.55 }));
  }],
  DJ: ['custom', g => {
    g.append(el('rect', { width: 15, height: 5.05, fill: '#6AB2E7' }));
    g.append(el('rect', { y: 5, width: 15, height: 5, fill: '#12AD2B' }));
    g.append(el('polygon', { points: '0,0 7.2,5 0,10', fill: '#FFFFFF' }));
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 1.35 : 0.54;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      pts.push(`${(2.4 + r * Math.cos(a)).toFixed(2)},${(5 + r * Math.sin(a)).toFixed(2)}`);
    }
    g.append(el('polygon', { points: pts.join(' '), fill: '#D7141A' }));
  }],
  SO: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#4189DD' }));
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 2.4 : 0.95;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      pts.push(`${(7.5 + r * Math.cos(a)).toFixed(2)},${(5 + r * Math.sin(a)).toFixed(2)}`);
    }
    g.append(el('polygon', { points: pts.join(' '), fill: '#FFFFFF' }));
  }],
  XS: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.34, fill: '#006D21' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.34, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 6.66, width: 15, height: 3.34, fill: '#D31C23' }));
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 1.25 : 0.5;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      pts.push(`${(7.5 + r * Math.cos(a)).toFixed(2)},${(5 + r * Math.sin(a)).toFixed(2)}`);
    }
    g.append(el('polygon', { points: pts.join(' '), fill: '#000000' }));
  }],
  ET: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.34, fill: '#078930' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.34, fill: '#FCDD09' }));
    g.append(el('rect', { y: 6.66, width: 15, height: 3.34, fill: '#DA121A' }));
    g.append(el('circle', { cx: 7.5, cy: 5.0, r: 2.3, fill: '#0F47AF' }));
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 1.55 : 0.62;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      pts.push(`${(7.5 + r * Math.cos(a)).toFixed(2)},${(5 + r * Math.sin(a)).toFixed(2)}`);
    }
    g.append(el('polygon', { points: pts.join(' '), fill: 'none', stroke: '#FCDD09', 'stroke-width': 0.4 }));
  }],
  NG: ['v', '#008751', '#FFFFFF', '#008751'],
  GH: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3.34, fill: '#CE1126' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.34, fill: '#FCD116' }));
    g.append(el('rect', { y: 6.66, width: 15, height: 3.34, fill: '#006B3F' }));
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 1.55 : 0.62;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      pts.push(`${(7.5 + r * Math.cos(a)).toFixed(2)},${(5.1 + r * Math.sin(a)).toFixed(2)}`);
    }
    g.append(el('polygon', { points: pts.join(' '), fill: '#000000' }));
  }],
  TG: ['custom', g => {
    for (let i = 0; i < 5; i++) {
      g.append(el('rect', { y: i * 2, width: 15, height: 2.05, fill: i % 2 === 0 ? '#006A4E' : '#FFCE00' }));
    }
    g.append(el('rect', { width: 6, height: 6, fill: '#D21034' }));
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 1.9 : 0.74;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      pts.push(`${(3 + r * Math.cos(a)).toFixed(2)},${(3.1 + r * Math.sin(a)).toFixed(2)}`);
    }
    g.append(el('polygon', { points: pts.join(' '), fill: '#FFFFFF' }));
  }],
  BJ: ['custom', g => {
    g.append(el('rect', { width: 6, height: 10, fill: '#008751' }));
    g.append(el('rect', { x: 6, width: 9, height: 5.05, fill: '#FCD116' }));
    g.append(el('rect', { x: 6, y: 5, width: 9, height: 5, fill: '#E8112D' }));
  }],
  KE: ['custom', g => {
    g.append(el('rect', { width: 15, height: 3, fill: '#000000' }));
    g.append(el('rect', { y: 3, width: 15, height: 0.5, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 3.5, width: 15, height: 3, fill: '#BB0000' }));
    g.append(el('rect', { y: 6.5, width: 15, height: 0.5, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 7, width: 15, height: 3, fill: '#006600' }));
    g.append(el('ellipse', { cx: 7.5, cy: 5, rx: 1.5, ry: 2.5, fill: '#BB0000', stroke: '#FFFFFF', 'stroke-width': 0.35 }));
    g.append(el('ellipse', { cx: 7.5, cy: 5, rx: 0.45, ry: 1.4, fill: '#000000' }));
  }],
  TZ: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#1EB53A' }));
    g.append(el('polygon', { points: '0,10 15,0 15,10', fill: '#00A3DD' }));
    g.append(el('line', { x1: 0, y1: 10, x2: 15, y2: 0, stroke: '#FCD116', 'stroke-width': 3.2 }));
    g.append(el('line', { x1: 0, y1: 10, x2: 15, y2: 0, stroke: '#000000', 'stroke-width': 2.0 }));
  }],
  UG: ['custom', g => {
    const cols = ['#000000', '#FCDC04', '#D90000', '#000000', '#FCDC04', '#D90000'];
    cols.forEach((fill, i) => g.append(el('rect', { y: (i * 10) / 6, width: 15, height: 10 / 6 + 0.05, fill })));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 1.9, fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 0.9, fill: '#9CA3AF' }));
  }],
  RW: ['custom', g => {
    g.append(el('rect', { width: 15, height: 5.05, fill: '#00A1DE' }));
    g.append(el('rect', { y: 5, width: 15, height: 2.55, fill: '#FAD201' }));
    g.append(el('rect', { y: 7.5, width: 15, height: 2.5, fill: '#20603D' }));
    g.append(el('circle', { cx: 12.2, cy: 2.3, r: 1.1, fill: '#E5BE01' }));
  }],
  BI: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#1EB53A' }));
    g.append(el('polygon', { points: '0,0 15,0 7.5,5', fill: '#CE1126' }));
    g.append(el('polygon', { points: '0,10 15,10 7.5,5', fill: '#CE1126' }));
    g.append(el('line', { x1: 0, y1: 0, x2: 15, y2: 10, stroke: '#FFFFFF', 'stroke-width': 1.4 }));
    g.append(el('line', { x1: 15, y1: 0, x2: 0, y2: 10, stroke: '#FFFFFF', 'stroke-width': 1.4 }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 2.4, fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 7.5, cy: 3.9, r: 0.55, fill: '#CE1126' }));
    g.append(el('circle', { cx: 6.5, cy: 5.7, r: 0.55, fill: '#CE1126' }));
    g.append(el('circle', { cx: 8.5, cy: 5.7, r: 0.55, fill: '#CE1126' }));
  }],
  CD: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#007FFF' }));
    g.append(el('line', { x1: 0, y1: 10, x2: 15, y2: 0, stroke: '#F7D618', 'stroke-width': 3.2 }));
    g.append(el('line', { x1: 0, y1: 10, x2: 15, y2: 0, stroke: '#CE1021', 'stroke-width': 2.0 }));
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 1.85 : 0.72;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      pts.push(`${(2.6 + r * Math.cos(a)).toFixed(2)},${(2.6 + r * Math.sin(a)).toFixed(2)}`);
    }
    g.append(el('polygon', { points: pts.join(' '), fill: '#F7D618' }));
  }],
  CI: ['v', '#F77F00', '#FFFFFF', '#009E60'],
  CM: ['custom', g => {
    g.append(el('rect', { width: 5, height: 10, fill: '#007A5E' }));
    g.append(el('rect', { x: 5, width: 5, height: 10, fill: '#CE1126' }));
    g.append(el('rect', { x: 10, width: 5, height: 10, fill: '#FCD116' }));
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 1.5 : 0.58;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      pts.push(`${(7.5 + r * Math.cos(a)).toFixed(2)},${(5.1 + r * Math.sin(a)).toFixed(2)}`);
    }
    g.append(el('polygon', { points: pts.join(' '), fill: '#FCD116' }));
  }],
  GN: ['v', '#CE1126', '#FCD116', '#009460'],
  SL: ['h', '#1EB53A', '#FFFFFF', '#0072C6'],
  LR: ['custom', g => {
    for (let i = 0; i < 11; i++) {
      g.append(el('rect', { y: (i * 10) / 11, width: 15, height: 10 / 11 + 0.05, fill: i % 2 === 0 ? '#BF0A30' : '#FFFFFF' }));
    }
    g.append(el('rect', { width: 5.5, height: (5 * 10) / 11, fill: '#002868' }));
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 1.45 : 0.56;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      pts.push(`${(2.75 + r * Math.cos(a)).toFixed(2)},${(2.35 + r * Math.sin(a)).toFixed(2)}`);
    }
    g.append(el('polygon', { points: pts.join(' '), fill: '#FFFFFF' }));
  }],
  CF: ['custom', g => {
    g.append(el('rect', { y: 0, width: 15, height: 2.55, fill: '#003082' }));
    g.append(el('rect', { y: 2.5, width: 15, height: 2.55, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 5, width: 15, height: 2.55, fill: '#289728' }));
    g.append(el('rect', { y: 7.5, width: 15, height: 2.55, fill: '#FFCE00' }));
    g.append(el('rect', { x: 6.25, y: 0, width: 2.5, height: 10, fill: '#D21034' }));
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 1.0 : 0.4;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      pts.push(`${(2.4 + r * Math.cos(a)).toFixed(2)},${(1.25 + r * Math.sin(a)).toFixed(2)}`);
    }
    g.append(el('polygon', { points: pts.join(' '), fill: '#FFCE00' }));
  }],
  CG: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#FBDE4A' }));
    g.append(el('polygon', { points: '0,0 10,0 0,10', fill: '#009543' }));
    g.append(el('polygon', { points: '15,0 15,10 5,10', fill: '#DC241F' }));
  }],
  GQ: ['custom', g => {
    g.append(el('rect', { y: 0, width: 15, height: 3.38, fill: '#3E9A00' }));
    g.append(el('rect', { y: 3.33, width: 15, height: 3.38, fill: '#FFFFFF' }));
    g.append(el('rect', { y: 6.66, width: 15, height: 3.38, fill: '#E32118' }));
    g.append(el('polygon', { points: '0,0 4.2,5 0,10', fill: '#0073CE' }));
    g.append(el('circle', { cx: 8.5, cy: 5, r: 1.0, fill: '#8B6F47' }));
  }],
  GA: ['h', '#009E60', '#FCD116', '#3A75C4'],
  GW: ['custom', g => {
    g.append(el('rect', { x: 5, y: 0, width: 10, height: 5.05, fill: '#FCD116' }));
    g.append(el('rect', { x: 5, y: 5, width: 10, height: 5.05, fill: '#009E49' }));
    g.append(el('rect', { x: 0, y: 0, width: 5.05, height: 10, fill: '#CE1126' }));
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 1.6 : 0.62;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      pts.push(`${(2.5 + r * Math.cos(a)).toFixed(2)},${(5 + r * Math.sin(a)).toFixed(2)}`);
    }
    g.append(el('polygon', { points: pts.join(' '), fill: '#000000' }));
  }],
  AB: ['custom', g => {
    for (let i = 0; i < 7; i++) {
      g.append(el('rect', { y: (i * 10) / 7, width: 15, height: 10 / 7 + 0.05, fill: i % 2 === 0 ? '#00993E' : '#FFFFFF' }));
    }
    g.append(el('rect', { width: 6.2, height: (3 * 10) / 7, fill: '#C8312A' }));
    g.append(el('circle', { cx: 3.1, cy: 2.3, r: 1.0, fill: '#FFFFFF' }));
  }],
  OS: ['h', '#FFFFFF', '#FF0000', '#FFDF00'],
  NSB: ['custom', g => {
    g.append(el('rect', { width: 15, height: 10, fill: '#0038A8' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 3.1, fill: '#FFFFFF' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 2.4, fill: '#111827' }));
    g.append(el('circle', { cx: 7.5, cy: 5, r: 1.7, fill: '#CE1126' }));
    g.append(el('polygon', { points: '7.5,3.4 8.5,6.3 6.5,6.3', fill: '#FCD116' }));
  }],
};

export function flagIcon(code, x, y, width = 13.5, height = 9) {
  const upper = String(code || '').toUpperCase();
  const key = upper.replace(/^(?:DK|FI|CY|MD|GE|PG)-/, '');
  const spec = FLAGS[key] ?? FLAGS[upper.split('-')[0]];
  if (!spec) return null;
  const outer = el('svg', { x, y, width, height, viewBox: '0 0 15 10', preserveAspectRatio: 'none', 'aria-hidden': 'true' });
  const type = spec[0];
  if (type === 'h') {
    const colors = spec.slice(1);
    const sh = 10 / colors.length;
    colors.forEach((fill, i) => outer.append(el('rect', { y: i * sh, width: 15, height: sh + 0.05, fill })));
  } else if (type === 'v') {
    const colors = spec.slice(1);
    const sw = 15 / colors.length;
    colors.forEach((fill, i) => outer.append(el('rect', { x: i * sw, width: sw + 0.05, height: 10, fill })));
  } else if (type === 'hb') {
    outer.append(el('rect', { y: 0, width: 15, height: 2.55, fill: spec[1] }));
    outer.append(el('rect', { y: 2.5, width: 15, height: 5.05, fill: spec[2] }));
    outer.append(el('rect', { y: 7.5, width: 15, height: 2.55, fill: spec[3] }));
  } else if (type === 'cross') {
    const [, bg, fg, outline] = spec;
    outer.append(el('rect', { width: 15, height: 10, fill: bg }));
    if (outline) {
      outer.append(el('rect', { x: 4.1, y: 0, width: 3.2, height: 10, fill: outline }));
      outer.append(el('rect', { x: 0, y: 3.4, width: 15, height: 3.2, fill: outline }));
    }
    outer.append(el('rect', { x: 4.8, y: 0, width: 1.8, height: 10, fill: fg }));
    outer.append(el('rect', { x: 0, y: 4.1, width: 15, height: 1.8, fill: fg }));
  } else if (type === 'custom') {
    spec[1](outer);
  }
  outer.append(el('rect', { x: 0.25, y: 0.25, width: 14.5, height: 9.5, fill: 'none', stroke: 'rgba(0,0,0,0.22)', 'stroke-width': 0.5 }));
  return outer;
}
