import { appCatalog } from '../tests/app-catalog.mjs';
import { internationalDirectory } from '../web/internationals.js';
import { readData } from './shared.mjs';

// Count canonical records, not memberships. A pair may have multiple sources.
const { organizations, links, affiliates, register } = internationalDirectory(
  appCatalog().parties.values(), readData('internationals'), readData('international-history'),
  readData('international-roster-review'));
const byInternational = Map.groupBy(register, row => row.internationalId);
const report = organizations.map(entry => {
  const roster = byInternational.get(entry.id);
  const labelsOnly = links.filter(link => link.internationalId === entry.id && link.evidence.includes('Unverified label'))
    .map(link => link.party).sort();
  return {
    id: entry.id, status: entry.status, linkedParties: entry.linkedParties,
    otherOrganizations: affiliates.filter(row => row.internationalId === entry.id).length,
    // Workbook counts can include non-parties, old names and participants.
    // They are a review aid, never a count of missing member parties.
    workbookOrganizations: entry.namedOrganizations ?? null,
    rosterAudit: roster ? {
      rows: roster.length,
      namedIds: new Set(roster.map(row => row.organization).filter(Boolean)).size,
      partyRows: roster.filter(row => row.party).length,
      otherRows: roster.filter(row => row.affiliate).length,
      notes: roster.filter(row => row.reviewNote).map(row => row.reference),
    } : null,
    withRosterOrEvidence: entry.linkedParties - labelsOnly.length, labelsOnly,
    uncertain: links.filter(link => link.internationalId === entry.id && link.evidence.includes('Uncertain')).map(link => link.party).sort(),
    indirect: links.filter(link => link.internationalId === entry.id && link.evidence.includes('Indirect')).map(link => link.party).sort(),
    missing: ['founded', 'website', 'wikipedia', 'qid'].filter(key => !entry[key]),
  };
});
console.log(JSON.stringify(report, null, 2));
