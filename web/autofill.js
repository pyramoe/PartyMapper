import { regionSplits } from './region-splits.js';

// Keep the same national autofill threshold when one electoral area gains
// several independently editable shapes. A partial ballot counts only once.
const ballotOf = new Map(Object.entries(regionSplits).flatMap(([area, ids]) => ids.map(id => [id, area])));
export function coversHalfOfBallots(codes, regions) {
  const ballots = new Set(), covered = new Set();
  for (const { id } of regions) {
    const area = ballotOf.get(id) ?? id;
    ballots.add(area);
    if (codes.includes(id)) covered.add(area);
  }
  return ballots.size > 0 && covered.size * 2 >= ballots.size;
}

import { assemblyOf, assemblySeats, isAssembly } from './assemblies.js';
import { internationalForLabel } from './internationals.js';
import { partyIsBanned, partyIsOperatingLocally, partyIsWorldwide } from './parties.js';
import { foundedYear, foundingPeriods, partyRole, positionScore } from './party-colors.js';
import { organizationAffiliation, transnationalPartyKey } from './transnational.js';

const NON_NATIONAL_CHAMBER = /aragonese corts|cortes of (?:aragon|castile)|assembly of extremadura|valencian parliament|council of la gomera|^general junta$|parliament of (?:cantabria|the balearic islands)|nevis island assembly|bangsamoro parliament|azad jammu and kashmir legislative assembly|gorkhaland territorial administration|aceh house of representatives|national assembly of republika srpska|assam legislative assembly|chamber of senators|senatul|seanad|council of states|federal council|HoP |HoR FBiH|NA RS|PACE:|presidential leadership|kurdistan region|heads of state|grand council of geneva|executive council|town assembly|parliament of (wallonia|galicia|navarre|andalusia)|basque parliament|departmental council|french citizens abroad|commissioners|district presidents|city presidents|gmina|(?:bosniak|albanian|hungarian) national council|parliament of cataloni|sicilian assembly|äkims|sámi parliament|powiat|voivodes|assembly of madeira|ministers|vermont house|2016–2020|i=no|municipal|local|councillor|councilor|council led|councils led|city council|city assembl|town council|council seats|county|district council|borough council|parish|regional|\bregions\b|provinc|canton|prefect|parlament.*catal|scottish|senedd|northern ireland|london assembly|european parliament|senate|senat\b|bundesrat|house of lords|upper house|ständerat|eerste kamer|federation council|council of the republic|house of councillors|conseil de|asamblea|cortes de|parlamento de|consiglio regionale|conseil régional|assemblea|mayor|alcalde|burgomaster|kommun|regionfullmäktige|fylkesting|amtsråd|byråd|gemeinderat|stadtrat|bezirk|voivodeship|sejmik|oblast|krai|okrug|governor|juntas generales|zagreb|budapest|prague|sofia|ward|commune|dept|département|departamental|metropolitan|assembly of vojvod|general assembly of|flemish parliament|walloon parliament|brussels parliament|parliament of the french community|parliament of the german-speaking community|state parliament|landtage|landtag seats|landtag of (?!liechtenstein)|corsican|canarian|cabildo|island councils|water board|states-provincial|benelux|pccs and pfccs/i;
const NATIONAL_LOWER_CHAMBER = /^(?:parliament|national assembly|chamber of deputies|chamber of representatives|congress of deputies|house of commons|house of representatives|national council|general council|grand and general council|supreme council|assembly|sabor|sejm|seimas|saeima|riigikogu|riksdag|folketing|storting|eduskunta|bundestag|tweede kamer|nationalrat|dáil éireann|alþingi|verkhovna rada|state duma|mazhilis|hellenic parliament|assembly of the republic|assembleia da república|camera deputaților|parlamentul|conseil national|lagtinget|løgting|inatsisartut|states assembly|states of guernsey|house of keys|türkiye büyük millet|grand national assembly|landtag)|(?:riksdag|folketing|storting|eduskunta|bundestag|house of commons|national assembly|chamber of deputies|chamber of representatives|congress of deputies|sejm|tweede kamer|house of representatives|nationalrat|national council|dáil éireann|alþingi|seimas|saeima|riigikogu|sabor|verkhovna rada|state duma|mazhilis|hellenic parliament|assembly of the republic|assembleia da república|camera deputaților|parlamentul|grand and general council|landtag of liechtenstein|conseil national|general council|lagtinget|løgting|inatsisartut|states assembly|states of guernsey|house of keys|supreme council|parliament of |assembly of kosovo|türkiye büyük millet|grand national assembly|national parliament|seats in parliament)/i;

export const isNationalChamber = row => NATIONAL_LOWER_CHAMBER.test(row.chamber || '') && !NON_NATIONAL_CHAMBER.test(row.chamber || '');

export function partySeats(party) {
  const reps = Array.isArray(party?.parliamentaryRepresentation) ? party.parliamentaryRepresentation : [];
  const valid = reps.filter(r => {
    if (!r?.chamber || !Number.isFinite(r.seats) || r.seats <= 0 || assemblyOf(r) || r.scope === 'regional') return false;
    if (party.country === 'CY' && party.regions?.includes('CY-NC') && r.chamber === 'Parliament') return false;
    if (party.country === 'DK' && /^(?:Løgting|Inatsisartut)$/i.test(r.chamber)) return false;
    if (party.country === 'GE' && party.regions?.some(id => id === 'GE-AB' || id === 'GE-OS')
        && /^(?:People's Assembly|Parliament)$/i.test(r.chamber)) return false;
    return true;
  });
  if (!valid.length) return 0;
  const exact = valid.filter(isNationalChamber);
  if (exact.length) return Math.max(...exact.map(r => r.seats));
  const nonLocal = valid.filter(r => !NON_NATIONAL_CHAMBER.test(r.chamber || ''));
  if (nonLocal.length) return Math.max(...nonLocal.map(r => r.seats));
  return 0;
}

// Regional fallbacks ONLY for regions where the country's largest party is NOT voteable
// and nationwide seat totals of other parties would otherwise outrank the true regional leader (e.g. CSU in Bavaria).
const REGIONAL_FALLBACK_LEADERS = {
  'DE-BY': ['de-csu', 'de-afd'],
};

// Resolve competing national leads and use local governing groups where
// the national choice is unavailable or the regional authority differs.
const leaders = {
  'DE-BY': 'de-csu', 'BE-WAL': 'be-mr', 'BE-DE': 'epm-be-prodg',
  'BA-SRP': 'ba-snsd', 'IQ-KR': 'iq-kdp',
  CO: 'co-dlp', MM: 'mm-usdp', 'YE-N': 'ye-houthis',
  'PS-GZZ': 'ps-hamas',
};

// Nonparty, independent-dominated or suspended chambers and divided rule.
// In these systems raw party seat counts are a poor proxy for political power.
const useLeadership = new Set([
  'AF', 'BH', 'BN', 'BF', 'ER', 'GW', 'HT', 'KW', 'LY', 'ML', 'MH',
  'NE', 'NR', 'OM', 'PS', 'QA', 'SA', 'SD', 'SY', 'SZ', 'TN', 'TO',
  'AE', 'VA', 'YE', 'GG', 'IM', 'JE',
]);

const isIndependent = party => /^non-?partisan\b|^independents?$/i.test(party.englishName ?? party.nativeName ?? '');

export function pickMainGovernment(list, territory) {
  const eligible = list.filter(p => !p.catalogOnly && (!isAssembly(territory) || p.regions?.includes(territory.id)));
  // A separately governed region or a different ballot has its own lead.
  const local = leaders[territory?.id] ?? leaders[territory?.previousRegion];
  if (local && territory?.id !== territory?.country) {
    const match = eligible.find(p => p.id === local);
    if (match) return match;
  }
  for (const office of ['headOfGovernment', 'headOfState']) {
    const holders = eligible.filter(p => p[office]);
    if (holders.length === 1) return holders[0];
  }
  const national = leaders[territory?.country ?? territory?.id];
  const preferred = national && eligible.find(p => p.id === national);
  if (preferred) return preferred;

  // Legacy main roles identify the executive lead unless explicitly
  // attributed to cabinet size. Recompute size as seat data changes.
  const main = eligible.filter(p => p.governmentRole === 'main-government' && !p.governmentBasis);
  if (main.length === 1) return main[0];
  const cabinet = eligible.filter(p => p.governmentBasis !== 'nonparty-cabinet' && ['government', 'junior-government', 'main-government'].includes(p.governmentRole)
    && !isIndependent(p));
  if (!cabinet.length) {
    const nonparty = eligible.filter(p => p.governmentBasis === 'nonparty-cabinet');
    return nonparty.length === 1 ? nonparty[0] : null;
  }
  return cabinet.length === 1 ? cabinet[0] : uniqueRank(cabinet, partySeats, 0);
}

function uniqueRank(list, seats, index) {
  const ranked = list.filter(p => seats(p) > 0).sort((a,b) => seats(b) - seats(a));
  const pick = ranked[index];
  if (!pick || [ranked[index-1], ranked[index+1]].some(p => p && seats(p) === seats(pick))) return null;
  return pick;
}

export function pickRankedForTerritory(list, territory, rankIndex) {
  if (isAssembly(territory)) return uniqueRank(list, party => assemblySeats(party, territory.id), rankIndex);
  const lead = rankIndex === 0 ? pickMainGovernment(list, territory) : null;
  if (lead && useLeadership.has(territory?.country ?? territory?.id)) return lead;
  const organized = list.filter(p => !isIndependent(p));
  if (lead && organized.length !== list.length) {
    const total = rows => rows.reduce((sum, p) => sum + partySeats(p), 0);
    if (total(list.filter(isIndependent)) > total(organized)) return lead;
  }
  list = organized;
  const fallbackIds = REGIONAL_FALLBACK_LEADERS[territory?.id];
  if (fallbackIds?.[rankIndex]) {
    const hit = list.find(p => p.id === fallbackIds[rankIndex]);
    if (hit) return hit;
  }
  if (territory?.id === 'IQ-KR' || territory?.previousRegion === 'IQ-KR') {
    const krgSeats = p => {
      const reps = Array.isArray(p?.parliamentaryRepresentation) ? p.parliamentaryRepresentation : [];
      const hit = reps.find(r => /kurdistan region parliament/i.test(String(r?.chamber || '')) && Number.isFinite(r?.seats) && r.seats > 0);
      return hit ? hit.seats : 0;
    };
    return uniqueRank(list, krgSeats, rankIndex) ?? lead;
  }
  return uniqueRank(list, partySeats, rankIndex) ?? lead;
}

const seatsIn = (party, territory) => isAssembly(territory) ? assemblySeats(party, territory.id) : partySeats(party);

export const isInParliament = (party, territory) => seatsIn(party, territory) > 0;

const seatedParties = (list, territory) => list.filter(p => !isIndependent(p) && isInParliament(p, territory));

// Each rule below returns every party that fits it equally well. The caller settles ties.

export function smallestInParliament(list, territory) {
  const seated = seatedParties(list, territory);
  if (seated.length < 2) return [];
  const fewest = Math.min(...seated.map(p => seatsIn(p, territory)));
  return seated.filter(p => seatsIn(p, territory) === fewest);
}

// Direction -1 finds the parties furthest left, 1 those furthest right.
// A parliament whose parties all share one position has neither.
export function outermostInParliament(list, territory, direction) {
  const placed = seatedParties(list, territory).filter(p => positionScore(p.position) !== null);
  const scores = placed.map(p => positionScore(p.position) * direction);
  const furthest = Math.max(...scores);
  return Math.min(...scores) === furthest ? [] : placed.filter((p, i) => scores[i] === furthest);
}

export function coalitionPartners(list, territory) {
  const lead = pickMainGovernment(list, territory);
  if (!lead) return [];
  // An alliance and its own member parties are one side of a coalition.
  const inside = (a, b) => [...(a.hosts ?? []), ...(a.alliances ?? [])].includes(b.id);
  return list.filter(p => p !== lead && !inside(p, lead) && !inside(lead, p) && !isIndependent(p) &&
    p.governmentBasis !== 'nonparty-cabinet' && partyRole(p, territory) === 'government');
}

export function mostMembers(list) {
  const counted = list.filter(p => p.membership?.count > 0);
  const most = Math.max(...counted.map(p => p.membership.count));
  return counted.filter(p => p.membership.count === most);
}

export const withRole = (list, territory, role) => list.filter(p =>
  role === 'territory' ? Boolean(p.territorialControl) : partyRole(p, territory) === role);

export function foundedIn(list, period) {
  const { from, to } = foundingPeriods.find(({ key }) => key === period);
  return list.filter(p => {
    const year = foundedYear(p);
    return year !== null && year >= from && year <= to;
  });
}

// A side holds every party whose whole range lies left or right of the centre.
export const onSide = (list, side) => list.filter(p => Math.sign(positionScore(p.position) ?? 0) === (side === 'left-side' ? -1 : 1));

// Every party under this tag belongs to one of the two rival factions listed separately.
const SPLIT_AFFILIATIONS = new Set(["Ba'ath / Arab Socialist Ba'ath Party"]);
const optionNames = new Intl.Collator('en', { sensitivity: 'base' });

// Show every option as "ABBR / Name", with a second slash in the name moved into parentheses.
function optionName(label) {
  const [abbreviation, name, ...rest] = label.split(' / ');
  return !rest.length || name.includes('(') ? label : `${abbreviation} / ${name} (${rest.join(' / ')})`;
}

// One option per affiliation, largest first. An organization with its own records
// shares the option of its affiliation tag, so a party is listed and counted once.
export function affiliationOptions(parties) {
  const tagged = new Map();
  const organizations = new Map();
  const group = (groups, value, name) => {
    if (!groups.has(value)) groups.set(value, { name, parties: new Set() });
    return groups.get(value);
  };
  // Sharing a map identity across branches does not make a party an affiliation.
  const worldwide = new Set(parties.filter(partyIsWorldwide).map(transnationalPartyKey));
  for (const party of parties) {
    const active = party.status === 'active';
    const key = transnationalPartyKey(party);
    const affiliation = organizationAffiliation(key);
    // Organizations are placed through their local branches, including banned ones.
    if (worldwide.has(key) || (affiliation && (active || partyIsBanned(party) || party.autofillMapCoverage === true))) {
      const name = party.transnationalName || party.englishName || party.nativeName;
      const organization = group(organizations, affiliation ?? 'organization:' + key,
        affiliation ?? (party.abbreviation ? `${party.abbreviation} / ${name}` : name));
      // A worldwide record names its organization but is not placed itself.
      if (partyIsOperatingLocally(party)) organization.parties.add(party);
    }
    // Count the same parties that autofill can place, including selectable unverified ones.
    if (partyIsOperatingLocally(party) && (active || party.mapSelectable)) {
      for (const label of [...(party.europeanAffiliations ?? []), ...(party.internationalAffiliations ?? [])]) {
        if (!SPLIT_AFFILIATIONS.has(label)) group(tagged, label, label).parties.add(party);
      }
    }
  }
  const groups = new Map([...tagged].filter(([label, group]) => {
    const entry = internationalForLabel(label);
    return organizations.has(label) || group.parties.size >= 2 || (entry && entry.status !== 'dissolved');
  }));
  for (const [value, group] of organizations) {
    for (const party of tagged.get(value)?.parties ?? []) group.parties.add(party);
    groups.set(value, group);
  }
  const options = [...groups]
    .filter(([, { parties: members }]) => members.size)
    .map(([value, { name, parties: members }]) => ({ value, name: optionName(name), count: members.size }))
    .sort((a, b) => b.count - a.count || optionNames.compare(a.name, b.name));
  return {
    options,
    organizations: new Map([...organizations].map(([value, { name, parties: members }]) =>
      [value, { name: optionName(name), parties: [...members] }])),
  };
}
