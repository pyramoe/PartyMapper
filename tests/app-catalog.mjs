// The catalog as web/app.js builds it, with an empty personal state.
import { readFileSync } from 'node:fs';
import { mergeCatalog } from '../web/state.js';
import { coalitionCatalog } from '../web/coalitions.js';
import { transnationalRecords } from '../web/transnational.js';
import { enrichFromPpdb, ppdbCandidate } from '../web/ppdb.js';
import { applyInternationals } from '../web/internationals.js';
import { applyIdeologies } from '../web/ideologies.js';
import { applyRepresentation, createAffiliations, linkAlliances, linkOrganizations } from '../web/affiliations.js';

const read = name => JSON.parse(readFileSync(new URL('../data/' + name + '.json', import.meta.url), 'utf8'));
const rowsOf = name => { const data = read(name); return Array.isArray(data) ? data : data.parties ?? []; };

export function appCatalog() {
  const imported = rowsOf('parties'), curated = ['territory-parties', 'north-america-parties', 'world-parties', 'curated-left', 'affiliate-parties'].flatMap(rowsOf);
  const coalitions = coalitionCatalog(imported, curated), reviewed = new Map(coalitions.flatMap(row => (row.aliasIds ?? []).map(alias => [alias, row.id])));
  curated.push(...transnationalRecords(read('transnational-parties'), [...imported, ...curated]), ...coalitions);
  const index = read('logo-index'), logos = index.logos ?? index, ppdb = new Map();
  for (const row of read('ppdb')) { const candidate = ppdbCandidate(row); ppdb.set(reviewed.get(row.target || candidate.id) || row.target || candidate.id, row); }
  const { parties, aliases } = mergeCatalog([...imported, ...rowsOf('review').filter(party => party.mergedInto)], curated, {}, {}, logos, read('ruling-list'), read('europe-profiles'));
  for (const [id, row] of ppdb) if (parties.has(id)) parties.set(id, enrichFromPpdb(parties.get(id), row));
  const lookup = id => parties.get(aliases.get(id) ?? id), chambers = read('parliaments'), organizations = read('affiliates');
  applyInternationals(parties, read('internationals'));
  applyIdeologies(parties, {});
  applyRepresentation(parties, lookup, chambers);
  linkOrganizations(parties, lookup, organizations, chambers);
  linkAlliances(parties, lookup, organizations);
  for (const [alias, id] of aliases) parties.set(alias, parties.get(id));
  const links = createAffiliations({ chambers, organizations, legislators: read('legislators'), parties: parties.values(), lookup: id => parties.get(id), logos });
  return { parties, links, logos, lookup: id => parties.get(id), geography: read('geography') };
}

// Every id on the Organizations tab of the parliament window, country by country.
export function listedOrganizations(links) {
  const seen = new Set();
  const visit = id => { if (!seen.has(id)) { seen.add(id); links.parts(id).filter(part => links.describe(part) && links.hosts(part).includes(links.describe(id).id ?? id)).forEach(visit); } };
  for (const country of new Set([...links.chambers, ...links.organizations].map(row => row.country))) links.roots(country).forEach(visit);
  return [...seen];
}
