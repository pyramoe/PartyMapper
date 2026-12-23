// Offline builder: reviewed sources + cached lists -> data/affiliates.json,
// data/affiliate-parties.json and data/legislators.json. Membership is only ever taken from a published list;
// people on a caucus list who no longer hold a seat are left out.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { directory } from './catalog-coverage.mjs';
import { partyMatcher, readMembers, replacements } from './member-lists.mjs';
import { memberFile } from './member-tables.mjs';
import { normalizeProfile } from './normalize-catalog.mjs';
import { TYPES, roleFor } from '../web/affiliations.js';
import { cache, readPage, readRosters, memberSections, section, entries, rows, linksOf } from './affiliate-lists.mjs';
import { keepDetails } from './keep-details.mjs';

const read = file => JSON.parse(readFileSync(file, 'utf8'));
const sources = read('data/affiliate-sources.json');
const links = read(cache + 'links.json'), facts = read(cache + 'wikidata.json');
const matches = read('data/parliament-matches.json');
const chambers = new Map(read('data/parliaments.json').map(row => [row.id, row]));
const report = process.argv.includes('--report');
const problems = [];

// Records this script wrote on an earlier run are rebuilt, not read back.
const lookup = id => { const party = directory.lookup(id); return party?.partOf ? undefined : party; };
const parties = [...new Set(directory.parties.values())].filter(party => !party.partOf);
const byQid = new Map(), byName = new Map();
const fold = value => String(value ?? '').normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const rank = party => (party.status === 'active' ? 2 : 0) + (party.coalition ? 0 : 1);
for (const party of parties.sort((a, b) => rank(b) - rank(a))) {
  const key = value => `${party.country}|${value}`;
  if (party.qid && !byQid.has(key(party.qid))) byQid.set(key(party.qid), party.id);
  for (const name of [party.nativeName, party.englishName, party.abbreviation]) if (name && !byName.has(key(fold(name)))) byName.set(key(fold(name)), party.id);
}
const resolve = (lang, title) => links[lang]?.[title]?.[0] ?? title;
const personKey = (country, lang, title) => links[lang]?.[title]?.[1] ?? `${country}|${lang}|${resolve(lang, title)}`;

// Labels the rosters print without a link, or that need the party in office.
const labels = {
  US: { Republican: 'us-gop', Democratic: 'us-dem' },
  GB: { Labour: 'gb-lab', 'Labour Co-op': 'gb-lab', Conservative: 'gb-con', 'Liberal Democrats': 'gb-ld', 'Reform UK': 'gb-ref', 'Green Party of England and Wales': 'gb-grn' },
  AU: { Labor: 'au-alp', Liberal: 'au-lp', National: 'au-np', Nationals: 'au-np', Greens: 'au-greens', 'One Nation': 'au-phn' },
  FR: { LREM: 'epm-fr-ren', REN: 'epm-fr-ren', EELV: 'fr-le' },
};
const independent = /^(?:-|se|div|dv[gcd]|dx[gd]|reg|ind\.?|independent(?: politician)?|sans étiquette|divers.*|speaker.*|)$/i;
const unmatched = new Map();
function partyId(country, lang, value) {
  if (!value?.label || independent.test(value.label)) return null;
  const known = labels[country]?.[value.label] ?? matches[country]?.[value.label];
  if (known) return known;
  const qid = value.title && links[lang]?.[value.title]?.[1];
  const id = byQid.get(`${country}|${qid}`) ?? byName.get(`${country}|${fold(value.title?.replace(/ \([^)]*\)$/, ''))}`) ?? byName.get(`${country}|${fold(value.label)}`);
  if (!id) { const key = `${country} ${value.label} (${value.title ?? ''})`; unmatched.set(key, (unmatched.get(key) ?? 0) + 1); }
  return id ?? null;
}

const groupParties = { 'LFI-NFP': 'fr-lfi', SOC: 'fr-ps', EcoS: 'fr-le', EPR: 'epm-fr-ren', Dem: 'epm-fr-modem', HOR: 'epm-fr-hor', DR: 'fr-lr', RN: 'fr-rn', UDR: 'epm-fr-udr', GDR: 'fr-pcf' };

// Match a party record the catalog already has, so an organization is never listed twice.
const canonical = new Map();
const pageOf = async row => row.article ? readPage(row.article) : null;
for (const row of sources) {
  const page = await pageOf(row);
  const id = (page?.qid && byQid.get(`${row.country}|${page.qid}`)) || (lookup(row.id) ? row.id : ['party', 'movement', 'state-party'].includes(row.kind) && (byName.get(`${row.country}|${fold(row.name)}`) || byName.get(`${row.country}|${fold(row.englishName)}`)));
  if (row.article && !page) problems.push(`${row.id}: article ${row.article} is not cached`);
  canonical.set(row.id, id || row.id);
  if (page?.qid && !byQid.has(`${row.country}|${page.qid}`)) byQid.set(`${row.country}|${page.qid}`, id || row.id);
}

const people = new Map(), rosters = {};
for (const roster of await readRosters()) {
  const chamber = chambers.get(roster.chamber);
  if (!chamber) { problems.push(`${roster.chamber}: not in parliaments.json`); continue; }
  rosters[roster.chamber] = { source: roster.source, checkedAt: roster.checkedAt };
  for (const person of roster.people) {
    if (person.left) continue;
    const { country } = chamber, party = partyId(country, roster.lang, person.party);
    const title = person.title && resolve(roster.lang, person.title), known = person.title && links[roster.lang]?.[person.title];
    const key = personKey(country, roster.lang, person.title ?? person.label);
    people.set(key, {
      name: person.label.replace(/\s+/g, ' '), country, chamber: roster.chamber, seat: person.seat,
      ...(known && { wikipedia: `${roster.lang}:${title}` }), ...(party ? { party } : { partyLabel: independent.test(person.party.label) ? 'Independent' : person.party.label }),
      ...(person.group?.label && !independent.test(person.group.label) && !/^NI$|^Mixto/.test(person.group.label) && { group: person.group.label }), ...(person.nonVoting && { nonVoting: true }), within: [],
    });
  }
}

// Chambers read from a reviewed list article. Each list was accepted for how well
// its party totals match the seats of the chamber; that share is kept with it.
const blocs = new Set(sources.filter(row => row.kind === 'group').map(row => row.id));
const labelsOf = country => ({ ...Object.fromEntries(sources.filter(row => row.kind === 'group' && row.country === country).flatMap(row => [row.name, row.englishName, `groupe ${row.name}`, row.article?.slice(3)].filter(Boolean).map(name => [name, row.id]))), ...matches[country] });
const memberOf = person => {
  let { party, label, groupParty, text } = person.own ?? person;
  // A parliamentary group is never a member's own party: the initials belong to someone else.
  if (groupParty && blocs.has(party)) { party = undefined; label = text; }
  return { ...(party ? { party } : label && { partyLabel: label.slice(0, 60) }), ...(groupParty && { groupParty }) };
};
const matcher = partyMatcher(parties), MINIMUM = 0.45;
for (const row of JSON.parse(readFileSync('data/member-sources.json', 'utf8'))) {
  const chamber = chambers.get(row.chamber);
  if (!chamber || rosters[row.chamber]) { problems.push(`${row.chamber}: ${chamber ? 'has two member lists' : 'not in parliaments.json'}`); continue; }
  if (!existsSync(memberFile(row.page))) { problems.push(`${row.chamber}: ${row.page} is not cached; run npm run fetch:members`); continue; }
  const page = JSON.parse(readFileSync(memberFile(row.page), 'utf8')), read = readMembers(page, chamber, matcher(chamber, labelsOf(chamber.country)), row.partyColumn);
  const found = read.people.filter(person => person.name !== person.label && !/^([A-Z]{2}-\d.*|Incumbent|president|speaker|deputy speaker)\b/i.test(person.name));
  // A list of those elected still names people who gave up the seat before or after taking it.
  if (row.replaced) for (const [left, successor, list] of replacements(page, row.replaced)) {
    const person = found.find(item => item.title ? item.title === left.title : item.name === left.label);
    if (person) { person.name = successor.label; if (successor.red) delete person.title; else person.title = successor.title;
      // An independent's successor is known only by the list.
      const won = !person.party && list && matcher(chamber, labelsOf(chamber.country))(list);
      if (won && won !== 'independent') { delete person.label; delete person.own; person.party = won; }
    }
    else if (!found.some(item => item.title === successor.title || item.name === successor.label)) problems.push(`${row.chamber}: ${left.label} is not listed, so ${successor.label} is missing`);
  }
  // A Wikidata term can name every holder while recording few parties.
  const counted = row.page.startsWith('wikidata:');
  if (counted && read.score < 0.8) {
    const party = matcher(chamber, labelsOf(chamber.country));
    found.length = 0;
    for (const [person, group, own, seat] of page.tables[0].rows.slice(1)) {
      const id = party(group) ?? party(own);
      found.push({ name: person.text, ...(person.links[0] && { title: person.links[0].title }), ...(seat.text && { seat: seat.text }), ...(id && id !== 'independent' && { party: id }) });
    }
    if (Math.abs(found.length - chamber.seats) > chamber.seats * 0.06) { problems.push(`${row.chamber}: ${row.page} names ${found.length} people for ${chamber.seats} seats`); continue; }
  } else if (read.score < MINIMUM) { problems.push(`${row.chamber}: ${row.page} matches only ${Math.round(read.score * 100)}% of the seats`); continue; }
  rosters[row.chamber] = { source: page.source ?? `https://${page.lang}.wikipedia.org/w/index.php?oldid=${page.revid}`, checkedAt: page.fetchedAt, ...(counted && read.score < 0.8 ? { partiesIncomplete: true } : { match: Math.round(read.score * 100) }) };
  for (const person of found) people.set(`${row.chamber}|${person.title ?? person.name}`, {
    name: person.name, country: chamber.country, chamber: row.chamber, seat: person.seat || undefined, ...(person.title && page.lang && { wikipedia: `${page.lang}:${person.title}` }),
    ...memberOf(counted ? { ...person, own: undefined } : person), within: [],
  });
  // The seat chart may show the list a party's members were elected on.
  for (const person of people.values()) {
    const list = person.chamber === row.chamber && row.sitsWith?.[person.party ?? person.partyLabel];
    if (list) person.groupParty = list;
  }
}
// The same person can appear under different article titles, so names decide
// within one country when an organization's own list is read.
const personNamed = new Map();
const nameKey = (country, name) => `${country}|${fold(name.replace(/ \([^)]*\)$/, '')).split(' ').sort().join(' ')}`;
for (const person of people.values()) { const key = nameKey(person.country, person.name); personNamed.set(key, personNamed.has(key) && personNamed.get(key) !== person ? null : person); }
const findPerson = (country, lang, title) => people.get(personKey(country, lang, title)) ?? personNamed.get(nameKey(country, resolve(lang, title))) ?? undefined;

const wikiUrl = (lang, title) => `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(title.replaceAll(' ', '_')).replace(/%(2C|3A|28|29|27|2F)/g, decodeURIComponent)}`;
const oldid = page => `https://${page.lang}.wikipedia.org/w/index.php?oldid=${page.revid}`;
const dateOf = value => { const match = /^\+(\d{4})-(\d\d)-(\d\d)/.exec(value?.time ?? ''); return match ? [match[1], match[2], match[3]].slice(0, Math.max(1, value.precision - 8)).filter(part => part !== '00').join('-') : undefined; };

const safeSite = url => /^https?:\/\//.test(url ?? '') ? url : undefined;
const output = [], records = [];
for (const row of sources) {
  const page = await pageOf(row), fact = facts[page?.qid] ?? {}, id = canonical.get(row.id), party = lookup(id);
  const within = row.within.map(host => canonical.get(host) ?? lookup(host)?.id ?? (problems.push(`${row.id}: unknown host ${host}`), host));
  const evidence = [];
  const cite = (source, label) => { const url = oldid(source); if (!evidence.some(item => item.url === url)) evidence.push({ label, url, checkedAt: source.fetchedAt }); };
  if (page) cite(page, `Wikipedia (${page.lang}) · ${page.title}`);
  let roster;
  const join = (person, extra) => { if (!person.within.includes(id)) person.within.push(id); if (extra) Object.assign(person, extra); };

  if (row.members) {
    const list = await readPage(row.members.page), lang = list.lang, before = [...people.values()].filter(p => p.within.includes(id)).length;
    const texts = await memberSections(row);
    if (texts.length !== row.members.headings.length) problems.push(`${row.id}: member heading missing in ${row.members.page}`);
    for (const text of texts) for (const entry of entries('\n' + text)) {
      const person = linksOf(entry).map(link => findPerson(row.country, lang, link.title)).find(Boolean);
      if (person) join(person);
    }
    if ([...people.values()].filter(p => p.within.includes(id)).length === before) problems.push(`${row.id}: no sitting members found`);
    cite(list, 'Member list · Wikipedia');
    roster = { source: oldid(list), asOf: row.members.asOf ?? list.fetchedAt };
  }
  for (const named of row.named ?? []) {
    const list = await readPage(named.page), plain = named.name.replace(/ \([^)]*\)$/, '');
    if (!list?.text.includes(plain)) { problems.push(`${row.id}: ${named.name} is not named in ${named.page}`); continue; }
    const listed = findPerson(row.country, list.lang, named.name);
    const key = personKey(row.country, list.lang, named.name);
    if (listed) { join(listed); cite(list, 'Named member · Wikipedia'); roster ??= { source: oldid(list), asOf: list.fetchedAt, partial: true }; continue; }
    if (!people.has(key) && !named.chamber) { problems.push(`${row.id}: ${named.name} is not on the roster`); continue; }
    if (!people.has(key)) people.set(key, { name: plain, country: row.country, chamber: named.chamber, wikipedia: `${list.lang}:${resolve(list.lang, named.name)}`, party: canonical.get(row.id), group: within[0], within: [] });
    join(people.get(key));
    cite(list, 'Named member · Wikipedia');
    roster ??= { source: oldid(list), asOf: list.fetchedAt, partial: true };
  }
  for (const listed of row.listed ?? []) {
    const list = await readPage(listed.page), text = section(list.text, listed.heading);
    if (!text) { problems.push(`${row.id}: ${listed.heading} missing`); continue; }
    for (const entry of text.includes('{|') ? rows(text) : entries('\n' + text)) {
      const link = linksOf(entry)[0];
      if (!link || /district|block|constituency/i.test(link.title) || /^!/.test(entry.trim())) continue;
      const sitting = findPerson(row.country, list.lang, link.title);
      if (sitting) { join(sitting); continue; }
      if (rosters[listed.chamber]) continue;
      const key = `${row.country}|${list.lang}|${link.title}`;
      if (!people.has(key)) people.set(key, { name: link.label.replace(/ \([^)]*\)$/, ''), country: row.country, chamber: listed.chamber, wikipedia: `${list.lang}:${link.title}`, party: within[0], within: [] });
      join(people.get(key));
    }
    roster = { source: oldid(list), asOf: list.fetchedAt, ...(row.note && { partial: true }) };
  }
  if (row.names) {
    const missing = row.names.people.filter(name => { const person = personNamed.get(nameKey(row.country, name)); if (person) join(person); return !person; });
    if (missing.length) console.log(`${row.id}: ${missing.length} listed names no longer sit: ${missing.join(', ')}`);
    evidence.push({ label: row.names.label, url: row.names.url, checkedAt: row.names.checkedAt });
    roster = { source: row.names.url, asOf: row.names.asOf };
  }
  if (row.incoming) {
    const list = await readPage(row.incoming.page);
    for (const entry of entries(section(list.text, row.incoming.heading) ?? '')) {
      const [person] = linksOf(entry), seat = /\|([A-Z]{2}-\d+)\]\]/.exec(entry)?.[1];
      if (person && seat) people.set(`incoming|${person.title}`, { name: person.label, country: row.country, chamber: row.incoming.chamber, seat, wikipedia: `${list.lang}:${person.title}`, party: row.incoming.party, takesOffice: row.incoming.takesOffice, within: [id] });
    }
  }
  if (row.mentionedIn) {
    const list = await readPage(row.mentionedIn);
    if (list && fold(list.text).includes(fold(row.name))) cite(list, `Wikipedia (${list.lang}) · ${list.title}`);
    else problems.push(`${row.id}: not named in ${row.mentionedIn}`);
  }
  let seats;
  if (row.seatTable) {
    const list = await readPage(row.seatTable), title = fact.sitelinks?.es;
    const entry = rows(list.text).find(item => title && linksOf(item).some(link => link.title === title || resolve('es', link.title) === title) && /composition bar/i.test(item));
    const bars = [...(entry ?? '').matchAll(/composition bar\|(\d+)\|(\d+)/gi)].map(match => Number(match[1]));
    if (bars.length < 2) problems.push(`${row.id}: no seat row in ${row.seatTable}`);
    else { seats = [['uy:chamber-of-representatives', bars[0]], ['uy:chamber-of-senators', bars[1]]].map(([chamber, count]) => ({ chamber, seats: count, source: oldid(list), asOf: list.fetchedAt })); cite(list, 'Seats by sector · Wikipedia'); }
  }
  const linked = page ? [wikiUrl(page.lang, page.title), ...Object.entries(fact.sitelinks ?? {}).filter(([lang]) => lang !== page.lang && lang === 'en').map(([lang, title]) => wikiUrl(lang, title))] : [];
  const wikipedia = [...linked, ...row.wikipedia ?? []];
  if (page && fact.revision) evidence.push({ label: 'Wikidata (CC0)', url: `https://www.wikidata.org/w/index.php?title=${page.qid}&oldid=${fact.revision}`, checkedAt: page.fetchedAt });
  // 'none' records a site that closed or was taken over, so an old link does not return.
  const founded = row.founded ?? dateOf(fact.founded);
  output.push(Object.fromEntries(Object.entries({
    id, country: row.country, kind: row.kind, within, relation: row.relation, status: row.status ?? 'active', note: row.note, roster, seats, bodySeats: row.bodySeats, activity: row.activity,
    sources: evidence,
  }).filter(([, value]) => value !== undefined && value !== '')));
  // Organizations new to the catalog become party records like any other.
  if (!party) records.push({ row, id, within, evidence, founded, wikipedia, qid: page?.qid ?? row.qid, website: safeSite(row.website ?? fact.website) });
  evidence.push(...row.evidence ?? [], ...row.activity ? [row.activity] : []);
  if (!evidence.length) problems.push(`${row.id}: no evidence`);
  if (within.includes(id)) problems.push(`${row.id}: contains itself`);
}
const duplicates = output.filter((row, i) => output.findIndex(other => other.id === row.id) !== i).map(row => row.id);
if (duplicates.length) problems.push(`duplicate records: ${duplicates.join(', ')}`);

const list = [...people.values()].map(({ within, ...person }) => {
  if (person.group && groupParties[person.group]) person.groupParty = groupParties[person.group];
  else if (person.group && lookup(person.group)) { person.groupParty = person.group; delete person.group; }
  for (const id of [person.party, person.groupParty]) if (id && !lookup(id) && !output.some(row => row.id === id)) problems.push(`${person.name}: unknown party ${id}`);
  return { ...person, ...(within.length && { organizations: within.filter(id => id !== person.party) }) };
}).sort((a, b) => a.chamber.localeCompare(b.chamber) || a.name.localeCompare(b.name));
for (const person of list) if (!person.organizations?.length) delete person.organizations;

// Seats follow from the named members, so they always agree with the lists.
for (const row of output) {
  const counts = new Map((row.seats ?? []).map(seat => [seat.chamber, seat.seats]));
  for (const person of list) if (!person.takesOffice && !person.nonVoting && [person.party, person.groupParty, ...(person.organizations ?? [])].includes(row.id)) counts.set(person.chamber, row.seats ? counts.get(person.chamber) ?? 0 : (counts.get(person.chamber) ?? 0) + 1);
  // A group the seat chart lists has exactly the seats of the chart.
  for (const chamber of chambers.values()) {
    const held = chamber.lapsed || chamber.incoming ? [] : chamber.groups.filter(group => group.party === row.id);
    if (!held.length) continue;
    counts.set(chamber.id, held.reduce((sum, group) => sum + group.seats, 0));
    if (!chamber.region) row.side ??= held[0].side;
  }
  const seats = [...counts].filter(([, count]) => count).map(([chamber, count]) => ({ chamber, seats: count, source: row.seats?.find(seat => seat.chamber === chamber)?.source ?? row.roster?.source ?? rosters[chamber]?.source ?? chambers.get(chamber).source, asOf: row.seats?.find(seat => seat.chamber === chamber)?.asOf ?? row.roster?.asOf ?? rosters[chamber]?.checkedAt ?? chambers.get(chamber).checkedAt }));
  if (seats.length && !chambers.get(seats[0].chamber).incoming) row.seats = seats;
}
const hostOf = (id, field, seen = new Set()) => {
  if (seen.has(id)) return undefined;
  seen.add(id);
  const own = records.find(record => record.id === id)?.row ?? lookup(id);
  if (own?.[field]?.length) return own[field];
  for (const host of output.find(row => row.id === id)?.within ?? []) { const value = hostOf(host, field, seen); if (value) return value; }
  return undefined;
};
// Details that other scripts add to the built records survive a rebuild. Source rows win.
const previous = new Map(JSON.parse(readFileSync('data/affiliate-parties.json', 'utf8')).map(record => [record.id, record]));
const partyRecords = records.map(({ row, id, within, evidence, founded, wikipedia, qid, website }) => {
  const inherited = ['color', 'position', 'ideologies'].filter(field => !row[field]?.length && hostOf(id, field));
  const seats = output.find(item => item.id === id).seats ?? [], hosts = within.map(host => lookup(host)).filter(Boolean);
  const names = within.map(host => lookup(host)?.englishName ?? records.find(record => record.id === host)?.row.name ?? host);
  return keepDetails(normalizeProfile({
    id, country: row.country, regions: row.regions ?? [], nativeName: row.name, englishName: row.englishName ?? row.name, abbreviation: row.abbreviation, formerNames: row.formerNames,
    color: hostOf(id, 'color') ?? [...chambers.values()].flatMap(chamber => chamber.groups).find(group => group.party === id && group.color)?.color, founded, position: hostOf(id, 'position'), ideologies: hostOf(id, 'ideologies'), internationalAffiliations: row.affiliations ?? [],
    website, wikipedia, qid, status: row.status ?? 'active', organizationType: TYPES[row.kind], partOf: within, distinctOrganization: true,
    ...(roleFor(output.find(item => item.id === id), lookup) && { governmentRole: roleFor(output.find(item => item.id === id), lookup) }),
    ...(seats.length && { parliamentaryRepresentation: seats.map(seat => ({ chamber: chambers.get(seat.chamber).name, seats: seat.seats, checkedAt: seat.asOf, url: seat.source })) }),
    notes: row.note, ...(inherited.length && { sourceNotes: [`No ${inherited.map(field => ({ color: 'colour', position: 'political position', ideologies: 'ideology' })[field]).join(', ').replace(/, ([^,]*)$/, ' or $1')} of its own is documented; shown as for ${names.join(' and ')}.`] }),
    leader: row.leader, leaderAsOf: row.leaderAsOf,
    sources: evidence, verifiedAt: evidence.map(source => source.checkedAt).sort().at(-1), quality: 'curated',
  }), previous.get(id));
});

if (problems.length) { console.error([...new Set(problems)].join('\n')); process.exitCode = 1; }
else {
  const lines = items => '[\n' + items.map(row => JSON.stringify(row)).join(',\n') + '\n]';
  writeFileSync('data/affiliates.json', lines(output) + '\n');
  writeFileSync('data/affiliate-parties.json', JSON.stringify(partyRecords, null, 2) + '\n');
  writeFileSync('data/legislators.json', `{"rosters":${JSON.stringify(rosters)},\n"people":${lines(list)}}\n`);
}
console.log(`${output.length} organizations (${output.length - records.length} already in the catalog), ${list.length} legislators, ${list.filter(p => p.organizations || (p.groupParty && p.groupParty !== p.party)).length} with more than one affiliation.`);
if (report) {
  console.log([...unmatched].sort((a, b) => b[1] - a[1]).map(([label, count]) => `${label}: ${count}`).join('\n'));
  for (const row of output) console.log(row.id, lookup(row.id)?.nativeName ?? '·', row.within.join('+'), list.filter(p => p.organizations?.includes(row.id) || p.party === row.id).length, '');
}
