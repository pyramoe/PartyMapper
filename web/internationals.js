// Internationals registry: categories and ideologies for the transnational
// bodies named in roster evidence. Sections and participants that have no
// ideology of their own inherit it from the most specific linked international.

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
    for (const label of entry.rosterLabels ?? []) byLabel.set(label, entry);
  }
  return byLabel;
}

function roleScore(role = '') {
  if (WEAK_ROLE.test(role)) return 1;
  return STRONG_ROLE.test(role) ? 3 : 2;
}

// Best inheritance source: strongest role first, then a specific tendency over a broad front.
export function inheritanceSource(party, byLabel) {
  let best = null;
  for (const link of party.rosterLinks ?? []) {
    const entry = byLabel.get(link.international);
    if (!entry?.inheritIdeologies || !entry.ideologies?.length) continue;
    const score = roleScore(link.role) * 10 + (BROAD.has(entry.category) ? 0 : 5);
    if (!best || score > best.score) best = { entry, role: link.role, score };
  }
  return best;
}

export function withInternationalProfile(party, byLabel) {
  const links = party.rosterLinks ?? [];
  if (!links.length) return party;
  const profiles = [...new Map(links.map(link => byLabel.get(link.international)).filter(Boolean)
    .map(entry => [entry.id, { id: entry.id, name: entry.name, abbreviation: entry.abbreviation, category: entry.category, tendency: entry.tendency }])).values()];
  const next = { ...party, internationalProfiles: profiles };
  const hasIdeology = Array.isArray(party.ideologies) && party.ideologies.some(Boolean);
  if (hasIdeology && party.position) return next;
  const source = inheritanceSource(party, byLabel);
  if (!source) return next;
  const from = { id: source.entry.id, name: source.entry.name, abbreviation: source.entry.abbreviation, role: source.role };
  if (!hasIdeology) {
    next.ideologies = [...source.entry.ideologies];
    next.ideologiesInheritedFrom = from;
  }
  if (!party.position && SINGLE_POSITION.test(source.entry.position ?? '')) {
    next.position = source.entry.position;
    next.positionInheritedFrom = from;
  }
  return next;
}

export function applyInternationals(parties, list) {
  const byLabel = internationalIndex(list);
  registryIndex = byLabel;
  if (!byLabel.size) return parties;
  for (const [id, party] of parties) {
    if (party?.rosterLinks?.length) parties.set(id, withInternationalProfile(party, byLabel));
  }
  return parties;
}
