import { appCatalog } from '../tests/app-catalog.mjs';
import { internationalDirectory } from '../web/internationals.js';
import { readData } from './shared.mjs';

// Count canonical records, not memberships. A pair may have multiple sources.
const { organizations, links } = internationalDirectory(
  appCatalog().parties.values(), readData('internationals'), readData('international-history'));
const report = organizations.map(entry => {
  const labelsOnly = links.filter(link => link.internationalId === entry.id && link.evidence.includes('Unverified label'))
    .map(link => link.party).sort();
  return {
    id: entry.id, status: entry.status, linkedParties: entry.linkedParties,
    withRosterOrEvidence: entry.linkedParties - labelsOnly.length, labelsOnly,
    uncertain: links.filter(link => link.internationalId === entry.id && link.evidence.includes('Uncertain')).map(link => link.party).sort(),
    indirect: links.filter(link => link.internationalId === entry.id && link.evidence.includes('Indirect')).map(link => link.party).sort(),
    missing: ['founded', 'website', 'wikipedia', 'qid'].filter(key => !entry[key]),
  };
});
console.log(JSON.stringify(report, null, 2));
