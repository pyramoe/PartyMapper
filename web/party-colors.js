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
const positions = new Map(POSITION_ORDER.map(row => [row[0], row]));

export function positionKey(value) {
  const key = String(value ?? '').toLowerCase().trim().replace(/^(left|right)-wing$/, '$1');
  return positions.has(key) ? key : 'unclassified';
}

export function partyEpGroups(party) {
  const groups = party?.epGroups?.length && Array.isArray(party.epGroups)
    ? party.epGroups : [party?.epGroup || party?.europeanParliamentGroup || party?.referenceEpGroup];
  return [...new Set(groups.map(group => group === 'Left' ? 'The Left' : group)
    .filter(group => Object.hasOwn(EP_COLORS, group)))];
}

export const epGroup = party => partyEpGroups(party)[0] ?? 'Unaffiliated';
export const spectrumGroup = party => positions.get(positionKey(party.position))[1];

export function partyFill(party, settings) {
  if (settings.colourMode === 'ep') return EP_COLORS[epGroup(party)];
  if (settings.colourMode === 'spectrum') return positions.get(positionKey(party.position))[2];
  return displayColor(party);
}
