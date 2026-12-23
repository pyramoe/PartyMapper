// Links between parties, the organizations inside or alongside them, and the
// people who sit in parliament under more than one of those labels.
import { positionKey, POSITION_ORDER } from './party-colors.js';

export const KIND_LABELS = {
  caucus: 'Caucus', faction: 'Faction', tendency: 'Internal tendency', party: 'Party', movement: 'Movement', campaign: 'Campaign group',
  youth: 'Youth wing', group: 'Parliamentary group', society: 'Affiliated organization', informal: 'Informal group', 'state-party': 'State or regional party', coalition: 'Coalition',
};
export const SIDES = [['government', 'Government'], ['support', 'Supports the government'], ['other', 'Neither side recorded'], ['opposition', 'Opposition'], ['vacant', 'Vacant']];

export function createAffiliations({ chambers = [], organizations = [], legislators = {}, parties, lookup, logos = {} }) {
  const canonical = id => (id && lookup(id)?.id) ?? id;
  const rows = new Map();
  for (const row of organizations) {
    const id = canonical(row.id), party = lookup(row.id);
    const logo = logos[row.id];
    rows.set(id, {
      ...row, ...(logo && { ...logo }), id, party, within: [...new Set(row.within.map(canonical))].filter(host => host !== id),
      nativeName: party?.nativeName ?? row.name, englishName: party?.englishName ?? row.englishName ?? row.name, abbreviation: party?.abbreviation ?? row.abbreviation,
    });
  }
  const coalitions = new Map();
  // An alliance that has ended keeps its member list, but nobody is still part of it.
  const closed = id => /^(dissolved|defunct|merged|historical)$/.test(lookup(id)?.status ?? rows.get(id)?.status ?? '');
  for (const party of new Set(parties)) for (const member of party.coalition?.members ?? []) {
    const id = canonical(member);
    if (id !== party.id) (coalitions.get(id) ?? coalitions.set(id, new Set()).get(id)).add(party.id);
  }
  const children = new Map();
  const nest = (host, id) => (children.get(host) ?? children.set(host, new Set()).get(host)).add(id);
  for (const row of rows.values()) for (const host of row.within) nest(host, row.id);
  for (const [id, hosts] of coalitions) for (const host of hosts) if (!children.get(id)?.has(host)) nest(host, id);

  // Direct hosts. An organization can be part of one and an independent ally of another.
  const hostsOf = id => closed(canonical(id)) ? [] : [...new Set([...(rows.get(canonical(id))?.within ?? []), ...(coalitions.get(canonical(id)) ?? [])])].filter(host => !closed(host));
  const isAlly = (id, host) => rows.get(canonical(id))?.relation === 'alongside' && !coalitions.get(canonical(id))?.has(canonical(host));
  // Every way up from an organization, each from the topmost host down to a direct one:
  // the Communist Party of Israel gives [[Joint List, Hadash]]. An ally is not inside its
  // partner, so a way up ends below an alliance of that kind.
  const pathsTo = (id, seen = [canonical(id)]) => hostsOf(id).filter(host => !seen.includes(host)).flatMap(host => {
    const above = isAlly(id, host) && seen.length > 1 ? [] : pathsTo(host, [...seen, host]).filter(path => !isAlly(host, path.at(-1)));
    return above.length ? above.map(path => [...path, host]) : [[host]];
  });

  const people = (legislators.people ?? []).map(person => {
    const party = canonical(person.party), groupParty = canonical(person.groupParty);
    const labels = [...new Set([party, groupParty, ...(person.organizations ?? []).map(canonical)].filter(Boolean))];
    return { ...person, party, groupParty, labels };
  });
  const members = new Map();
  for (const person of people) for (const id of person.labels) (members.get(id) ?? members.set(id, []).get(id)).push(person);
  const houses = new Map(chambers.map(chamber => [chamber.id, { ...chamber, groups: chamber.groups.map(group => ({ ...group, ...(group.party && { party: canonical(group.party) }) })) }]));
  // Delegates without a vote are listed as members but hold none of the counted seats.
  const sitting = person => !person.takesOffice, seated = person => sitting(person) && !person.nonVoting;

  return {
    chambers: [...houses.values()], people, rosters: legislators.rosters ?? {}, organizations: [...rows.values()],
    chamber: id => houses.get(id),
    // Countries list national chambers; a region also gets its own legislature first.
    chambersFor(country, region) {
      const own = [...houses.values()].filter(chamber => chamber.country === country);
      return own.sort((a, b) => (b.region === region && Boolean(region)) - (a.region === region && Boolean(region)) || Boolean(a.region) - Boolean(b.region) || Boolean(a.incoming) - Boolean(b.incoming));
    },
    // A party, or an organization that has no party record of its own.
    describe: id => lookup(id) ?? rows.get(id),
    organization: id => rows.get(canonical(id)),
    hosts: hostsOf,
    isAlly,
    paths: id => pathsTo(id),
    // Everything in a country (or anywhere) that has a host or a part, and the ones at the top of each tree.
    linked(country) {
      const ids = new Set([...rows.keys(), ...coalitions.keys(), ...children.keys()]);
      return [...ids].filter(id => { const row = lookup(id) ?? rows.get(id); return row && (!country || row.country === country) && !closed(id); });
    },
    roots(country) {
      return this.linked(country).filter(id => !hostsOf(id).some(host => (lookup(host) ?? rows.get(host))?.country === country));
    },
    // A party that has ended is no longer part of an alliance that goes on.
    parts: id => [...(children.get(canonical(id)) ?? [])].filter(part => closed(id) || !closed(part)),
    members: (id, chamber) => (members.get(canonical(id)) ?? []).filter(person => !chamber || person.chamber === chamber && sitting(person)),
    seatsIn(id) {
      const counts = new Map();
      for (const person of members.get(canonical(id)) ?? []) if (seated(person)) counts.set(person.chamber, (counts.get(person.chamber) ?? 0) + 1);
      for (const { chamber, seats } of rows.get(canonical(id))?.seats ?? []) if (seats) counts.set(chamber, seats);
      for (const chamber of houses.values()) { const seats = chamber.groups.filter(group => group.party === canonical(id)).reduce((sum, group) => sum + group.seats, 0); if (seats) counts.set(chamber.id, seats); }
      // Seats a party won on a shared list are in its own record, not in the seat chart.
      const above = new Set(pathsTo(id).flat());
      for (const entry of lookup(id)?.parliamentaryRepresentation ?? []) for (const chamber of houses.values()) {
        if (counts.has(chamber.id) || chamber.lapsed || chamber.incoming || chamber.name !== entry.chamber || chamber.country !== lookup(id).country) continue;
        const shared = chamber.groups.filter(group => above.has(group.party)).reduce((sum, group) => sum + group.seats, 0);
        if (entry.seats > 0 && entry.seats <= shared) counts.set(chamber.id, entry.seats);
      }
      return [...counts].map(([chamber, seats]) => ({ chamber: houses.get(chamber), seats })).filter(entry => entry.chamber);
    },
    // How many members of one organization also belong to each other one.
    overlaps(id) {
      const own = canonical(id), list = (members.get(own) ?? []).filter(sitting), counts = new Map();
      for (const person of list) for (const label of person.labels) if (label !== own) counts.set(label, (counts.get(label) ?? 0) + 1);
      return [...counts].map(([label, count]) => ({ id: label, count, share: count / list.length })).sort((a, b) => b.count - a.count || a.id.localeCompare(b.id));
    },
    // Organizations with at least one named member in a chamber, other than the groups themselves.
    organizationsIn(chamberId) {
      const groups = new Set(houses.get(chamberId)?.groups.map(group => group.party)), counts = new Map();
      for (const person of people) if (person.chamber === chamberId && seated(person)) for (const id of person.labels) if (!groups.has(id)) counts.set(id, (counts.get(id) ?? 0) + 1);
      return [...counts].map(([id, count]) => ({ id, count })).sort((a, b) => b.count - a.count || a.id.localeCompare(b.id));
    },
    groupOf(person, chamber) {
      return chamber.groups.find(group => group.party && group.party === person.groupParty) ?? chamber.groups.find(group => group.party && group.party === person.party)
        ?? (person.partyLabel === 'Independent' ? chamber.groups.find(group => /independent/i.test(group.name)) : undefined);
    },
  };
}

export const majorityOf = seats => Math.floor(seats / 2) + 1;

const positionRank = new Map(POSITION_ORDER.map(([key], index) => [key, index]));
// Left to right by recorded position; groups without one sit in the middle.
export function orderGroups(groups, describe, arrange = 'position') {
  const middle = positionRank.get('centre') ?? positionRank.size / 2;
  const place = group => {
    const rank = positionRank.get(positionKey(group.party && describe(group.party)?.position));
    return rank === undefined || rank > 6 ? middle : rank;
  };
  const side = group => SIDES.findIndex(([key]) => key === (group.side ?? 'other'));
  return groups.map((group, index) => ({ group, index })).sort((a, b) => (arrange === 'side' ? side(a.group) - side(b.group) : (a.group.side === 'vacant') - (b.group.side === 'vacant'))
    || place(a.group) - place(b.group) || b.group.seats - a.group.seats || a.index - b.index).map(({ group }) => group);
}

// Seat centres of a half-circle in a 2 × 1 box, sorted from the left end to the right.
export function seatPositions(total) {
  if (total < 1) return { seats: [], radius: 0 };
  const inner = 0.4;
  // Add rows until seats spaced as far apart along a row as the rows are deep all fit.
  let rows = total < 10 ? 1 : 2;
  const at = count => Array.from({ length: count }, (_, row) => count === 1 ? 0.8 : inner + (1 - inner) / (count - 1) * row);
  const room = count => at(count).reduce((sum, radius) => sum + Math.floor(Math.PI * radius * (count - 1) / (1 - inner)) + 1, 0);
  while (rows > 1 && room(rows) < total) rows++;
  const radii = at(rows);
  const length = radii.reduce((sum, radius) => sum + radius, 0);
  const counts = radii.map(radius => Math.floor(total * radius / length));
  for (let row = rows - 1, left = total - counts.reduce((a, b) => a + b, 0); left > 0; row = (row - 1 + rows) % rows, left--) counts[row]++;
  const seats = radii.flatMap((radius, row) => Array.from({ length: counts[row] }, (_, seat) => {
    const angle = counts[row] === 1 ? Math.PI / 2 : Math.PI - Math.PI * seat / (counts[row] - 1);
    return { x: 1 + radius * Math.cos(angle), y: 1 - radius * Math.sin(angle), angle, row };
  })).sort((a, b) => Math.abs(b.angle - a.angle) > 1e-9 ? b.angle - a.angle : b.row - a.row);
  let closest = rows > 1 ? (1 - inner) / (rows - 1) : Infinity;
  radii.forEach((radius, row) => { if (counts[row] > 1) closest = Math.min(closest, 2 * radius * Math.sin(Math.PI / (counts[row] - 1) / 2)); });
  return { seats, radius: Math.min(0.09, closest * 0.43) };
}

const PLAIN_ROLES = { government: 'government', support: 'parliamentary-support', opposition: 'opposition' };
// Older imports call some parties extra-parliamentary or of uncertain activity
// although a sitting chamber lists their members. The seats decide; closed
// (dissolved, merged, inactive) records and personal edits stay as they are.
export function applyRepresentation(parties, lookup, chambers, keep = {}) {
  const changed = [];
  for (const chamber of chambers) {
    if (chamber.lapsed || chamber.incoming) continue;
    for (const group of chamber.groups) {
      const party = group.party && lookup(group.party);
      if (!party || Object.hasOwn(keep, party.id)) continue;
      const revive = ['uncertain', 'extra-parliamentary'].includes(party.status);
      const outside = !chamber.region && /^extra-?parliamentary$/.test(party.governmentRole ?? '');
      if (!revive && !outside) continue;
      const next = { ...party, ...(revive && { status: 'active' }) };
      if (outside) { delete next.governmentRole; if (PLAIN_ROLES[group.side]) next.governmentRole = PLAIN_ROLES[group.side]; }
      next.sources = [...(party.sources ?? []), { label: `${chamber.name} · Wikipedia · ${group.seats} seat${group.seats === 1 ? '' : 's'}`, url: chamber.source, checkedAt: chamber.checkedAt }];
      parties.set(party.id, next);
      changed.push(party.id);
    }
  }
  return changed;
}

// The role of an organization that holds seats: the side the seat chart gives it,
// else that of the one party it works in. An independent ally has no such role.
export const TYPES = { caucus: 'Caucus', faction: 'Faction', tendency: 'Internal tendency', party: 'Party', movement: 'Movement', campaign: 'Campaign group', youth: 'Youth wing', society: 'Affiliated organization', informal: 'Informal group', group: 'Parliamentary group', 'state-party': 'State or regional party', coalition: 'Coalition' };
const PART_ROLES = { 'main-government': 'government', 'junior-government': 'government', 'main-opposition': 'opposition' };
export function roleFor(row, lookup) {
  if (!row?.seats?.length) return undefined;
  if (row.side) return PLAIN_ROLES[row.side];
  const role = row.relation !== 'alongside' && row.within.length === 1 && lookup(row.within[0])?.governmentRole;
  return role && !/^extra/.test(role) ? PART_ROLES[role] ?? role : undefined;
}

// Gives organizations that already had a party record what the generated ones carry:
// the parties they work in, their seats and, when none is recorded, a role.
export function linkOrganizations(parties, lookup, organizations, chambers, keep = {}) {
  const houses = new Map(chambers.map(chamber => [chamber.id, chamber]));
  for (const row of organizations) {
    const party = lookup(row.id);
    if (!party) continue;
    const hosts = row.within.map(id => lookup(id)?.id ?? id);
    // An independent ally is not measured by the party it works with.
    const next = { ...party, hosts: row.relation === 'alongside' ? [] : hosts };
    if (!party.partOf && !['party', 'state-party'].includes(row.kind)) next.factionOf = hosts;
    if (!party.partOf && !Object.hasOwn(keep, party.id)) {
      next.organizationType ??= TYPES[row.kind];
      const seats = (row.seats ?? []).filter(entry => houses.has(entry.chamber)).map(entry => ({ chamber: houses.get(entry.chamber).name, seats: entry.seats, checkedAt: entry.asOf, url: entry.source }));
      const recorded = party.parliamentaryRepresentation ?? [];
      const national = recorded.some(entry => entry.seats > 0 && !/regional|local|municipal|provincial|european/i.test(entry.chamber ?? ''));
      if (seats.length && !national) next.parliamentaryRepresentation = [...recorded, ...seats];
      // Sitting members or dated evidence show that it is active; a missing end date does not.
      if ((seats.length || row.activity) && ['uncertain', 'unverified', 'extra-parliamentary', 'parliamentary'].includes(party.status)) {
        next.status = 'active';
        next.verifiedAt = row.activity?.checkedAt ?? seats[0].checkedAt;
        if (row.activity) next.sources = [...party.sources ?? [], row.activity];
      }
      const role = roleFor(row, lookup);
      if (role && (!party.governmentRole || /^extra/.test(party.governmentRole))) next.governmentRole = role;
    }
    parties.set(party.id, next);
  }
  // National upper-house seats count for parties and organizations that hold no others.
  const uppers = new Map(chambers.filter(chamber => chamber.level === 'upper' && !chamber.region).map(chamber => [chamber.country + chamber.name, chamber.id]));
  const held = [...chambers.flatMap(chamber => (chamber.groups ?? []).map(group => [group.party, chamber.id, group.seats])),
    ...organizations.flatMap(row => (row.seats ?? []).map(entry => [row.id, entry.chamber, entry.seats])),
    ...[...parties.values()].flatMap(party => (party.parliamentaryRepresentation ?? []).map(entry => [party.id, uppers.get(party.country + entry.chamber), Number(entry.seats)]))];
  for (const [id, at, seats] of held) {
    const chamber = houses.get(at), party = id && lookup(id);
    if (!party || chamber?.level !== 'upper' || chamber.region || chamber.lapsed || chamber.incoming || !(seats > (party.upperHouse?.seats ?? 0))) continue;
    parties.set(party.id, { ...party, upperHouse: { chamber: chamber.name, seats } });
  }
  // A joint list without seats of its own holds those of its member parties.
  const lists = new Map();
  for (const row of organizations) for (const id of row.within) {
    const list = lookup(id);
    if (list?.coalition?.jointList && !list.parliamentaryRepresentation?.length && !Object.hasOwn(keep, list.id)) lists.set(list.id, [...lists.get(list.id) ?? [], ...row.seats ?? []]);
  }
  for (const [id, entries] of lists) {
    const totals = new Map();
    for (const entry of entries) if (houses.has(entry.chamber)) {
      const total = totals.get(entry.chamber) ?? { chamber: houses.get(entry.chamber).name, seats: 0, checkedAt: entry.asOf, url: entry.source };
      total.seats += entry.seats;
      totals.set(entry.chamber, total);
    }
    if (totals.size) parties.set(id, { ...parties.get(id), parliamentaryRepresentation: [...totals.values()] });
  }
}

// The party list shows the same tree as the organization view. `alliances` names the
// hosts that come from an alliance's member list; `hosts` keeps the parties an
// organization works in, which also limit its strength. Whatever the view lists can be
// picked by hand, but its status stays as documented and auto-fill does not use it.
export function linkAlliances(parties, lookup, organizations, keep = {}) {
  const links = createAffiliations({ organizations, parties: [...parties.values()], lookup });
  for (const id of links.linked()) {
    const party = lookup(id);
    if (!party) continue;
    const alliances = links.hosts(id).filter(host => lookup(host) && !links.isAlly(id, host) && !(party.hosts ?? []).includes(host));
    const pickable = !Object.hasOwn(keep, party.id) && !party.mapSelectable;
    if (alliances.length || pickable) parties.set(party.id, { ...party, ...(alliances.length && { alliances }), ...(pickable && party.status !== 'active' && { manualSelectable: true }) });
  }
}
