// Count canonical party–international pairs, including ties without a menu label.
// Roster participation, historical links and bare labels do not prove membership.
import { appCatalog } from '../tests/app-catalog.mjs';
import { internationalIndex } from '../web/internationals.js';
import { readData } from './shared.mjs';

const registry = readData('internationals');
const index = internationalIndex(registry);
const pairs = new Map(registry.map(entry => [entry.id, new Map()]));
for (const party of new Set(appCatalog().parties.values())) {
  function record(label, kind) {
    const entry = index.get(label);
    if (!entry) return;
    const group = pairs.get(entry.id);
    if (!group.has(party.id)) group.set(party.id, new Set());
    group.get(party.id).add(kind);
  }
  for (const label of [...party.internationalAffiliations ?? [], ...party.europeanAffiliations ?? []]) record(label, 'label');
  for (const link of party.rosterLinks ?? []) record(link.international, 'roster');
  for (const tie of party.internationalTies ?? []) record(tie.international.id, 'evidence');
}

const report = registry.map(entry => {
  const group = pairs.get(entry.id);
  const labelsOnly = [...group].filter(([, kinds]) => kinds.size === 1 && kinds.has('label')).map(([id]) => id).sort();
  return {
    id: entry.id, status: entry.status, linkedParties: group.size,
    withRosterOrEvidence: group.size - labelsOnly.length, labelsOnly,
    missing: ['founded', 'website', 'wikipedia', 'qid'].filter(key => !entry[key]),
  };
});
console.log(JSON.stringify(report, null, 2));
