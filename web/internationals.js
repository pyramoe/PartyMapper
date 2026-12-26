// Internationals registry: categories and ideologies for the transnational bodies named in
// roster evidence and affiliation labels, and what an affiliation says about a party's ideology.
import { completeIdeologies, splitIdeologies } from './ideologies.js';

const STRONG_ROLE = /^(member|section|founding|constituent|associate|affiliate|companion|adherent|sympathizer|supporting|joint section|collective|listed party|split or disputed section)/i;
const WEAK_ROLE = /historical|former|earlier|inactive|uncertain|continuity unconfirmed/i;
const BROAD = new Set(['Democratic socialist / broad left', 'Anti-imperialist front', 'Revolutionary Marxist (multi-tendency)']);
const SINGLE_POSITION = /^(far-left|left|centre-left)$/;

// Loaded registry, used to link and search affiliation labels in profiles.
let registryIndex = new Map();

export function internationalForLabel(label) {
  return registryIndex.get(label) ?? null;
}

export function internationalIndex(list) {
  const byLabel = new Map();
  for (const entry of Array.isArray(list) ? list : []) {
    byLabel.set(entry.id, entry);
    for (const label of entry.rosterLabels ?? []) byLabel.set(label, entry);
  }
  return byLabel;
}

function roleScore(role = '') {
  if (WEAK_ROLE.test(role)) return 1;
  return STRONG_ROLE.test(role) ? 3 : 2;
}

// What a role in a roster says: a member or associate shares the doctrine of a coherent
// international, a former member once did, and attending or supporting proves nothing alone.
export function affiliationKind(role = '', entry) {
  if (/joined CIRS/.test(role)) return 'member';
  if (/unconfirmed|uncertain|disputed|split reported|reported presence|minority group|active within|publication series|proposed|external tendency/i.test(role)) return 'uncertain';
  const attended = /attendance|participant|participation|signatory|meeting|contribut|delegate|represent|conference|working group/i.test(role) && !/founding signatory/i.test(role);
  if (attended && !entry?.participantsAreMembers) return 'attendance';
  if (/^(historical|former|earlier|inactive|relationship ended)|omitted from later/i.test(role)) return /observer|non-member|named in/i.test(role) ? 'informal' : 'former';
  if (/associate|sympathi|affiliate/i.test(role)) return 'associate';
  if (/observer|partner|support|related|collaborat|contact/i.test(role)) return 'informal';
  return 'member';
}
const KIND_ORDER = ['member', 'associate', 'informal', 'uncertain', 'former', 'attendance'];

// The closest tie of a party to each international it is linked with. An affiliation label
// without a roster or evidence is unverified. Keep explicit editor choices authoritative.
function affiliations(party, byLabel, edited, ties = []) {
  const labels = [...(party.internationalAffiliations ?? []), ...(party.europeanAffiliations ?? [])];
  const relabelled = edited?.internationalAffiliations || edited?.europeanAffiliations;
  const best = new Map();
  // An old roster can document a tie without establishing present membership.
  const kindOf = tie => tie.period === 'historical' && ['member', 'associate'].includes(tie.relationship)
    ? 'former' : tie.relationship;
  const add = (entry, kind, role) => {
    const known = best.get(entry.id);
    if (!known || KIND_ORDER.indexOf(kind) < KIND_ORDER.indexOf(known.kind)) best.set(entry.id, { entry, kind, role });
  };
  for (const link of party.rosterLinks ?? []) {
    const entry = byLabel.get(link.international);
    if (entry && !(relabelled && !labels.includes(link.international))) add(entry, affiliationKind(link.role, entry), link.role);
  }
  for (const label of labels) {
    const entry = byLabel.get(label);
    if (!entry || best.has(entry.id)) continue;
    const records = ties.filter(tie => tie.international.id === entry.id);
    const listing = records.find(tie => tie.period === 'current') ?? records[0];
    const explicit = edited?.internationalAffiliations?.includes(label) || edited?.europeanAffiliations?.includes(label);
    add(entry, listing ? kindOf(listing) : explicit ? 'member' : 'uncertain', listing?.role);
  }
  // Researched ties fill gaps in the rosters. A tie that is not membership keeps its own name.
  if (!relabelled) for (const tie of ties) {
    const { international, relationship, role } = tie;
    if (!best.has(international.id)) best.set(international.id, { entry: byLabel.get(international.id), kind: kindOf(tie), role: role ?? relationship });
  }
  return [...best.values()];
}

// Doctrines that exclude each other. A party that holds one does not take another from an international.
const RIVALS = ['Trotskyism', 'Marxism–Leninism', 'Left communism', 'Anarchism', 'Impossibilism', 'Worker-communism'];
const traditions = tags => RIVALS.filter(name => tags.includes(name));

const source = entry => ({ id: entry.id, name: entry.name, abbreviation: entry.abbreviation });

// Adds the ideologies that follow from affiliations and from the reviewed evidence, and records
// where each came from. Nothing is written back, so a changed affiliation changes the result.
export function withIdeologies(party, byLabel, evidence, edited) {
  const own = (party.ideologies ?? []).filter(Boolean);
  if (edited?.ideologies?.length) return party;
  const current = new Map(), past = new Map(), held = new Set(completeIdeologies(own));
  const refused = new Set((evidence?.notInherited ?? []).flatMap(row => completeIdeologies(row.ideologies)));
  const record = (map, tag, basis) => { (map.get(tag) ?? map.set(tag, []).get(tag)).push(basis); };
  const ended = [];
  for (const claim of evidence?.claims ?? []) {
    // A low-confidence claim shows only when the organization says it itself, for example in its name.
    if (claim.confidence === 'low' && claim.basis !== 'self-declared') continue;
    const { ideologies, ...basis } = claim;
    for (const tag of ideologies) record(claim.period === 'historical' ? past : current, tag, basis);
  }
  const rivals = new Set(traditions([...held, ...completeIdeologies([...current.keys()])]));
  for (const { entry, kind, role } of affiliations(party, byLabel, edited, party.internationalTies)) {
    const passed = entry.inheritance === 'strong' || (entry.inheritance === 'conditional' && !own.length && !current.size) ? entry.inherits ?? [] : [];
    const basis = { basis: 'inherited', international: source(entry), relationship: kind, role, period: 'current', confidence: kind === 'member' && role ? 'high' : 'medium' };
    if (kind === 'former') { if (entry.inheritance === 'strong') ended.push([passed, { ...basis, period: 'historical' }]); continue; }
    if (kind !== 'member' && kind !== 'associate') continue;
    for (const tag of passed) {
      if (refused.has(tag)) continue;
      const other = traditions(completeIdeologies([tag]));
      if (rivals.size && other.length && !other.some(name => rivals.has(name))) continue;
      record(current, tag, basis);
    }
  }
  const all = completeIdeologies([...own, ...current.keys()]);
  // A doctrine the party still holds is not also a former one.
  for (const [tags, basis] of ended) for (const tag of tags) if (!all.includes(tag)) record(past, tag, basis);
  for (const tag of past.keys()) if (all.includes(tag)) past.delete(tag);
  if (!current.size && !past.size) return party;
  const next = { ...party };
  if (current.size) {
    next.ownIdeologies = own;
    next.ideologies = [...own, ...splitIdeologies([...current.keys()]).specific.filter(tag => !held.has(tag)), ...all].filter((tag, index, list) => list.indexOf(tag) === index);
    next.ideologyBasis = [...current].map(([ideology, sources]) => ({ ideology, sources }));
  }
  if (past.size) next.historicalIdeologies = [...past].map(([ideology, sources]) => ({ ideology, sources }));
  return next;
}

// Best source for a missing position: strongest role first, then a specific tendency over a broad front.
function positionSource(party, byLabel) {
  let best = null;
  for (const link of party.rosterLinks ?? []) {
    const entry = byLabel.get(link.international);
    if (!entry || entry.inheritance === 'none' || !entry.ideologies?.length) continue;
    const score = roleScore(link.role) * 10 + (BROAD.has(entry.category) ? 0 : 5);
    if (!best || score > best.score) best = { entry, role: link.role, score };
  }
  return best;
}

export function withInternationalProfile(party, byLabel, evidence, edited) {
  const links = party.rosterLinks ?? [];
  const ties = (evidence?.relationships ?? []).filter(tie => byLabel.has(tie.international))
    .map(tie => ({ ...tie, international: source(byLabel.get(tie.international)) }));
  const next = { ...withIdeologies(ties.length ? { ...party, internationalTies: ties } : party, byLabel, evidence, edited) };
  if (!links.length) return next;
  next.internationalProfiles = [...new Map(links.map(link => byLabel.get(link.international)).filter(Boolean)
    .map(entry => [entry.id, { ...source(entry), category: entry.category, tendency: entry.tendency }])).values()];
  if (party.position) return next;
  const best = positionSource(party, byLabel);
  if (best && SINGLE_POSITION.test(best.entry.position ?? '')) {
    next.position = best.entry.position;
    next.positionInheritedFrom = { ...source(best.entry), role: best.role };
  }
  return next;
}

// `evidence` maps party IDs to the reviewed records of data/ideology-evidence.json.
export function applyInternationals(parties, list, evidence = {}, edited = {}) {
  const byLabel = internationalIndex(list);
  registryIndex = byLabel;
  if (!byLabel.size) return parties;
  for (const [id, party] of parties) {
    if (party?.rosterLinks?.length || party?.internationalAffiliations?.length || party?.europeanAffiliations?.length || evidence[id]) {
      parties.set(id, withInternationalProfile(party, byLabel, evidence[id], edited[id]));
    }
  }
  return parties;
}
