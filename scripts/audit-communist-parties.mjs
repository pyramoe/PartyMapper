import { appCatalog } from '../tests/app-catalog.mjs';
import { preferredLogo } from '../web/logo-style.js';

// Names, ideology tags and meeting participation are discovery signals.
// The queue includes historical parties, affiliates and potential false positives.
const { parties, links, lookup } = appCatalog();
const seats = new Set(links.chambers.flatMap(chamber => chamber.groups
  .filter(group => group.party && group.seats > 0)
  .map(group => lookup(group.party)?.id)));
const candidates = [];
for (const party of new Set(parties.values())) {
  const signals = [];
  if (/\bcommunist\b/i.test(party.englishName) && !/anti[ -]?communist/i.test(party.englishName)) signals.push('name');
  if (party.ideologies?.some(value => /^(communism|marxism[–-]leninism|maoism)$/i.test(value))) signals.push('ideology');
  if (party.internationalAffiliations?.some(value => /^IMCWP\b/.test(value))) signals.push('IMCWP');
  if (!signals.length) continue;

  const fields = ['founded', 'qid', 'wikipedia', 'leader', 'headquarters', 'membership', 'results', 'internationalAffiliations'];
  const missing = fields.filter(key => !party[key] || party[key].length === 0);
  if (party.status === 'active' && !party.website) missing.push('website');
  if (!preferredLogo(party)) missing.push('logo');
  if (!seats.has(party.id) && !party.parliamentaryRepresentation?.length) missing.push('representation');
  const { id, country, status, englishName, nativeName } = party;
  candidates.push({ id, country, status, name: englishName || nativeName, signals, missing });
}
console.log(JSON.stringify(candidates, null, 2));
