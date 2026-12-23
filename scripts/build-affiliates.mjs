// Offline builder: reviewed sources + cached lists -> data/affiliates.json and
// data/legislators.json. Membership is only ever taken from a published list;
// people on a caucus list who no longer hold a seat are left out.
import { readFileSync, writeFileSync } from 'node:fs';
import { directory } from './catalog-coverage.mjs';
import { cache, readPage, readRosters, memberSections, section, entries, rows, linksOf } from './affiliate-lists.mjs';

const read = file => JSON.parse(readFileSync(file, 'utf8'));
const sources = read('data/affiliate-sources.json');
const links = read(cache + 'links.json'), facts = read(cache + 'wikidata.json');
const matches = read('data/parliament-matches.json');
const chambers = new Map(read('data/parliaments.json').map(row => [row.id, row]));
const report = process.argv.includes('--report');
const problems = [];

const parties = [...new Set(directory.parties.values())];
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

const groupParties = { 'LFI-NFP': 'fr-lfi', SOC: 'fr-ps', EcoS: 'fr-le', EPR: 'epm-fr-ren', Dem: 'epm-fr-modem', HOR: 'epm-fr-hor', DR: 'fr-lr', RN: 'fr-rn', UDR: 'epm-fr-udr', GDR: 'fr-pcf',
  Popular: 'es-pp', Socialista: 'es-psoe', Vox: 'es-vox', 'Plurinacional Sumar': 'es-sumar-alliance', Republicano: 'es-erc', 'Junts per Catalunya': 'es-junts', 'Euskal Herria Bildu': 'es-eh-bildu', 'Vasco (EAJ-PNV)': 'es-pnv' };

// Match a party record the catalog already has, so an organization is never listed twice.
const canonical = new Map();
const pageOf = async row => row.article ? readPage(row.article) : null;
for (const row of sources) {
  const page = await pageOf(row);
  const id = (page?.qid && byQid.get(`${row.country}|${page.qid}`)) || (directory.lookup(row.id) ? row.id : ['party', 'movement', 'state-party'].includes(row.kind) && (byName.get(`${row.country}|${fold(row.name)}`) || byName.get(`${row.country}|${fold(row.englishName)}`)));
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

const wikiUrl = (lang, title) => `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(title.replaceAll(' ', '_')).replace(/%(2C|3A|28|29|27|2F)/g, decodeURIComponent)}`;
const oldid = page => `https://${page.lang}.wikipedia.org/w/index.php?oldid=${page.revid}`;
const dateOf = value => { const match = /^\+(\d{4})-(\d\d)-(\d\d)/.exec(value?.time ?? ''); return match ? [match[1], match[2], match[3]].slice(0, Math.max(1, value.precision - 8)).filter(part => part !== '00').join('-') : undefined; };

const safeSite = url => /^https?:\/\//.test(url ?? '') ? url : undefined;
const output = [];
for (const row of sources) {
  const page = await pageOf(row), fact = facts[page?.qid] ?? {}, id = canonical.get(row.id), party = directory.lookup(id);
  const within = row.within.map(host => canonical.get(host) ?? directory.lookup(host)?.id ?? (problems.push(`${row.id}: unknown host ${host}`), host));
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
      const person = linksOf(entry).map(link => people.get(personKey(row.country, lang, link.title))).find(Boolean);
      if (person) join(person);
    }
    if ([...people.values()].filter(p => p.within.includes(id)).length === before) problems.push(`${row.id}: no sitting members found`);
    cite(list, 'Member list · Wikipedia');
    roster = { source: oldid(list), asOf: row.members.asOf ?? list.fetchedAt };
  }
  for (const named of row.named ?? []) {
    const list = await readPage(named.page), plain = named.name.replace(/ \([^)]*\)$/, '');
    if (!list?.text.includes(plain)) { problems.push(`${row.id}: ${named.name} is not named in ${named.page}`); continue; }
    const key = personKey(row.country, list.lang, named.name);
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
      const key = `${row.country}|${list.lang}|${link.title}`;
      if (!people.has(key)) people.set(key, { name: link.label.replace(/ \([^)]*\)$/, ''), country: row.country, chamber: listed.chamber, wikipedia: `${list.lang}:${link.title}`, party: within[0], within: [] });
      join(people.get(key));
    }
    roster = { source: oldid(list), asOf: list.fetchedAt, ...(row.note && { partial: true }) };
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
  const wikipedia = page ? [wikiUrl(page.lang, page.title), ...Object.entries(fact.sitelinks ?? {}).filter(([lang]) => lang !== page.lang && lang === 'en').map(([lang, title]) => wikiUrl(lang, title))] : undefined;
  if (page && fact.revision) evidence.push({ label: 'Wikidata (CC0)', url: `https://www.wikidata.org/w/index.php?title=${page.qid}&oldid=${fact.revision}`, checkedAt: page.fetchedAt });
  const founded = row.founded ?? dateOf(fact.founded);
  output.push(Object.fromEntries(Object.entries({
    id, country: row.country, kind: row.kind, within, relation: row.relation, status: row.status ?? 'active', note: row.note, roster, seats, bodySeats: row.bodySeats,
    // Catalog parties keep their own profile; the rest carry it here.
    ...(party ? {} : {
      name: row.name, englishName: row.englishName, abbreviation: row.abbreviation, formerNames: row.formerNames, regions: row.regions, color: row.color,
      founded, ideologies: row.ideologies, affiliations: row.affiliations, website: safeSite(row.website ?? fact.website), wikipedia, qid: page?.qid,
    }),
    sources: evidence,
  }).filter(([, value]) => value !== undefined && value !== '')));
  if (!evidence.length) problems.push(`${row.id}: no evidence`);
  if (within.includes(id)) problems.push(`${row.id}: contains itself`);
}
const duplicates = output.filter((row, i) => output.findIndex(other => other.id === row.id) !== i).map(row => row.id);
if (duplicates.length) problems.push(`duplicate records: ${duplicates.join(', ')}`);

const list = [...people.values()].map(({ within, ...person }) => {
  if (person.group && groupParties[person.group]) person.groupParty = groupParties[person.group];
  else if (person.group && directory.lookup(person.group)) { person.groupParty = person.group; delete person.group; }
  for (const id of [person.party, person.groupParty]) if (id && !directory.lookup(id) && !output.some(row => row.id === id)) problems.push(`${person.name}: unknown party ${id}`);
  return { ...person, ...(within.length && { organizations: within.filter(id => id !== person.party) }) };
}).sort((a, b) => a.chamber.localeCompare(b.chamber) || a.name.localeCompare(b.name));
for (const person of list) if (!person.organizations?.length) delete person.organizations;

if (problems.length) { console.error([...new Set(problems)].join('\n')); process.exitCode = 1; }
else {
  const lines = items => '[\n' + items.map(row => JSON.stringify(row)).join(',\n') + '\n]';
  writeFileSync('data/affiliates.json', lines(output) + '\n');
  writeFileSync('data/legislators.json', `{"rosters":${JSON.stringify(rosters)},\n"people":${lines(list)}}\n`);
}
console.log(`${output.length} organizations (${output.filter(row => !row.name).length} already in the catalog), ${list.length} legislators, ${list.filter(p => p.organizations || (p.groupParty && p.groupParty !== p.party)).length} with more than one affiliation.`);
if (report) {
  console.log([...unmatched].sort((a, b) => b[1] - a[1]).map(([label, count]) => `${label}: ${count}`).join('\n'));
  for (const row of output) console.log(row.id, row.name ?? '·', row.within.join('+'), list.filter(p => p.organizations?.includes(row.id) || p.party === row.id).length, row.website ?? '', row.founded ?? '');
}
