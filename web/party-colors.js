import { roleIn } from './assemblies.js';
import { displayColor } from './state.js';

export const EP_COLORS = Object.freeze({
  EPP:'#2871b3', 'S&D':'#d52942', PfE:'#234f91', ECR:'#367c9f', Renew:'#e5af1e',
  'Greens/EFA':'#288c44', 'The Left':'#a02c40', ESN:'#277a83', NI:'#71717a', Unaffiliated:'#838a96',
});
export const POSITION_ORDER = [
  ['far-left','Far-left','#991B1B'], ['left','Left','#DC2626'],
  ['centre-left','Centre-left','#F43F5E'], ['centre','Centre','#EAB308'],
  ['centre-right','Centre-right','#3B82F6'], ['right','Right','#1D4ED8'],
  ['far-right','Far-right','#1E293B'], ['syncretic','Syncretic','#8B5CF6'],
  ['big tent','Big tent','#0F766E'], ['unclassified','Unclassified','#94A3B8'],
];
const ROLE_ORDER = [
  ['main-government','Main government','#15803D'], ['government','In government','#4ADE80'],
  ['territory','Holds territory','#A855F7'],
  ['support','Supports government','#2DD4BF'], ['main-opposition','Main opposition','#C2410C'],
  ['opposition','In opposition','#FBBF24'], ['extra','Outside parliament','#64748B'],
  ['unrecorded','No role recorded','#94A3B8'],
];
// Upper bounds are inclusive. The palette runs from the oldest parties to the newest.
const ERA_ORDER = [
  ['1917','Before 1918','#5B2A86',1917], ['1944','1918–1944','#46519E',1944],
  ['1969','1945–1969','#2F7D9C',1969], ['1988','1970–1988','#22A884',1988],
  ['1999','1989–1999','#6FCF57',1999], ['2009','2000–2009','#C5E021',2009],
  ['2010','2010 or later','#FDE725',Infinity], ['unknown','Date unknown','#94A3B8'],
];
const roleAliases = {
  'junior-government':'government', 'parliamentary-support':'support',
  'extra-parliamentary':'extra', extraparliamentary:'extra',
};
const orders = {
  ep: Object.entries(EP_COLORS).map(([label, color]) => [label, label, color]),
  spectrum: POSITION_ORDER, role: ROLE_ORDER, era: ERA_ORDER,
};
const tables = Object.fromEntries(Object.entries(orders).map(([mode, rows]) => [mode, new Map(rows.map(row => [row[0], row]))]));

export function positionKey(value) {
  const key = String(value ?? '').toLowerCase().trim().replace(/^(left|right)-wing$/, '$1');
  return tables.spectrum.has(key) ? key : 'unclassified';
}

const LEFT_TO_RIGHT = ['far-left', 'left', 'centre-left', 'centre', 'centre-right', 'right', 'far-right'];

// From -3 for far-left to 3 for far-right, with the midpoint for a range such as "centre to centre-left".
// A range that reaches both sides of the centre, and a position off the axis, has no score.
export function positionScore(value) {
  const scores = String(value ?? '').split(' to ').map(part => LEFT_TO_RIGHT.indexOf(positionKey(part)) - 3);
  if (scores.includes(-4) || (Math.min(...scores) < 0 && Math.max(...scores) > 0)) return null;
  return scores.reduce((sum, score) => sum + score, 0) / scores.length;
}

export function partyEpGroups(party) {
  const groups = party?.epGroups?.length && Array.isArray(party.epGroups)
    ? party.epGroups : [party?.epGroup || party?.europeanParliamentGroup || party?.referenceEpGroup];
  return [...new Set(groups.map(group => group === 'Left' ? 'The Left' : group)
    .filter(group => Object.hasOwn(EP_COLORS, group)))];
}

export const epGroup = party => partyEpGroups(party)[0] ?? 'Unaffiliated';

export const spectrumGroup = party => category(tables.spectrum.get(positionKey(party.position))).label;

function roleKey(value) {
  const key = roleAliases[value] ?? value;
  return tables.role.has(key) ? key : 'unrecorded';
}

// In government, supporting it, in opposition or outside parliament, whether or not the party leads its side.
export const partyRole = (party, territory) => roleKey(roleIn(party, territory)).replace(/^main-/, '');

export const foundingPeriods = ERA_ORDER.filter(row => row[3]).map(([key, label, , to], index, rows) =>
  ({ key, label, from: index ? rows[index - 1][3] + 1 : 0, to }));

export function foundedYear(party) {
  const match = String(party?.founded || '').match(/\b(1[789]\d{2}|20\d{2})\b/);
  return match ? Number(match[1]) : null;
}

function eraKey(party) {
  const year = foundedYear(party);
  return year === null ? 'unknown' : ERA_ORDER.find(row => year <= row[3])[0];
}

const category = ([key, label, color]) => ({ key, label, color });
const categoryKeys = {
  ep: epGroup, spectrum: party => positionKey(party.position),
  role: party => party.territorialControl && !/government$/.test(party.governmentRole ?? '')
    ? 'territory' : roleKey(party.governmentRole), era: eraKey,
};

// The categories of a thematic color mode, in display order. Party mode has none.
export const colourCategories = mode => (orders[mode] ?? []).map(category);
export const colourCategory = (party, mode) =>
  categoryKeys[mode] ? category(tables[mode].get(categoryKeys[mode](party))) : null;

export function partyFill(party, settings) {
  return colourCategory(party, settings.colourMode)?.color ?? displayColor(party);
}
