// Finds the member list inside an article's tables and checks it against the
// seats of the chamber. A list is only as good as its agreement with those.
export const fold = value => String(value ?? '').normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const PERSON = /\b(name|members?|mps?|deput(y|ies)|representatives?|senators?|incumbent|legislators?|councillors?|m[lkshn]as?|mk|tds?|holder|elected|winner|candidate)\b/i;
const PLACE = /\b(constituenc\w*|districts?|states?|provinces?|regions?|electorates?|county|counties|ridings?|seats?|division|island|department|governorates?|islands|municipality|city|birthplace|born|residence|area|canton|prefecture|atoll|parish)\b/i;
const NOTE = /\b(portfolio|office|position|committee|occupation|notes?|ref|remarks|responsibilit\w*|predecessor|previous|term|since|replac\w*|succeed\w*|spokes\w*|coalition|leader|minister)\b/i;
export const INDEPENDENT = /^(independents?|ind\.?|non[- ]?(partisan|affiliated|attached|aligned)|unaffiliated|nonpartisan|no party|none|n ?a|indep(endent)?( politician)?|independent politician|speaker)$/i;

// Lists that print a member's party and parliamentary group in separate columns.
const GROUP_COLUMN = /\b(groups?|bloc|bloque|faction|fraction|groupe|grupo|gruppo|grup|klub|club|fraktion|caucus|bench|bancada)\b|фракц|κοινοβουλευτική ομάδα/i;
const PARTY_COLUMN = /\b(part(y|ies|i|ido|ito|it|ei|ia|ij)|political affiliation|strana|stranka)\b|партия/i;
const PAST = /previous|former|at election|last election|elected/i;

// Tables beside the main list that name people who hold no seat now.
const ASIDE = /former|previous|changes|replaced|departed|by-election|speaker|leader|cabinet|government|committee|officer|president|bureau|history|retir|defect/i;
// Rows about someone who left before the end of the term.
const LEFT = /\b(resign\w*|died|death|deceased|replaced by|succeeded by|left parliament|stepped down|vacated|disqualified|expelled from parliament|unseated|until \d|bis \d|ausgeschieden|verzicht\w*|overleden|vertrokken|tot \d|renunci\w*|falleci\w*|démission\w*|décéd\w*|remplacée? par|zrezygnował\w*|zmarł\w*|odstoupil\w*|demisionat|decedat|wygaś\w*)\b/i;
const ENDED = /^(term end(ed)?|left( office)?|end( of term)?|until|ended|to|fine mandato|einde|departure|end date|date left)$/i;

const headerOf = table => {
  const at = table.rows.findIndex(row => row.filter(Boolean).filter(cell => cell.head).length > row.length * 0.6 && new Set(row.filter(Boolean).map(cell => cell.text)).size > 1);
  if (at < 0 || at > 3) return { header: [], body: table.rows };
  const header = table.rows[at].map(cell => cell?.text ?? ''), body = table.rows.slice(at + 1);
  // Two halves of one list printed side by side become one list again.
  for (const times of [2, 3]) {
    const width = header.length / times;
    if (width < 2 || !Number.isInteger(width) || !header.every((title, index) => title === header[index % width])) continue;
    return { header: header.slice(0, width), body: Array.from({ length: times }, (_, part) => body.map(row => row.slice(part * width, (part + 1) * width))).flat().filter(row => row.length) };
  }
  return { header, body };
};

// Reads one group of like tables. `party(cell | text)` returns a party id, 'independent' or null.
function readGroup(tables, party, sitting = false, lead = 0, partyTitle) {
  const { header } = tables[0], ended = header.map((title, index) => ENDED.test(title) ? index : -1).filter(index => index >= 0);
  const all = tables.flatMap(({ body, heading }) => body.map(row => ({ row, heading })))
    .filter(({ row }) => !sitting || !row.some(cell => cell && LEFT.test(cell.text)) && !ended.some(index => /\b(19|20)\d\d\b/.test(row[index]?.text ?? '') && !/202[7-9]|203\d|present/.test(row[index].text)));
  if (!all.length) return null;
  const width = Math.max(...all.map(({ row }) => row.length));
  const columns = Array.from({ length: width }, (_, index) => {
    const cells = all.map(({ row }) => row[index]).filter(Boolean), title = header[index] ?? '';
    const linked = cells.filter(cell => cell.links.length), names = linked.map(cell => cell.links[0].title);
    return { index, title, distinct: new Set(names).size, linked: linked.length, filled: cells.filter(cell => cell.text).length,
      party: cells.filter(cell => party(cell)).length, cells: cells.length };
  });
  const partyColumns = columns.filter(column => column.party > all.length * 0.5 && (!partyTitle || column.title === partyTitle)).sort((a, b) => (/part(y|ies)|affiliation|bloc|group|list/i.test(b.title) - /part(y|ies)|affiliation|bloc|group|list/i.test(a.title)) || b.party - a.party);
  const people = columns.filter(column => column.party < all.length * 0.3 && (column.distinct > all.length * 0.25 || column.filled > all.length * 0.6 && PERSON.test(column.title)) && !(PLACE.test(column.title) && !PERSON.test(column.title)) && !(NOTE.test(column.title) && !PERSON.test(column.title)));
  const score = column => (PERSON.test(column.title) ? 2 : 0) + (/^(name|member|mp|senator|deputy|representative)s?\b/i.test(column.title) ? 1 : 0) - (PLACE.test(column.title) || NOTE.test(column.title) ? 1.5 : 0) + column.distinct / all.length;
  people.sort((a, b) => score(b) - score(a));
  const who = people[0];
  if (!who) return null;
  const where = columns.find(column => PLACE.test(column.title) && column !== who && !/born|residence|birthplace/i.test(column.title));
  const options = partyColumns.filter(column => column !== who);
  if (lead && lead >= options.length) return null;
  // Lists that print both party and parliamentary group are read by either.
  const choose = lead ? [options[lead], ...options.filter((_, index) => index !== lead)] : options;
  const best = pattern => columns.filter(column => pattern.test(column.title) && !PAST.test(column.title) && column !== who && column.party > all.length * 0.3).sort((a, b) => b.party - a.party)[0];
  const groupColumn = best(GROUP_COLUMN), partyColumn = groupColumn && columns.filter(column => PARTY_COLUMN.test(column.title) && !GROUP_COLUMN.test(column.title) && !PAST.test(column.title) && column !== who && column.party > all.length * 0.3).sort((a, b) => b.party - a.party)[0];
  const both = row => {
    if (!partyColumn) return {};
    const own = row[partyColumn.index], group = row[groupColumn.index] && party(row[groupColumn.index]), id = own?.text || own?.links.length ? party(own) : null;
    return { own: { ...(id && id !== 'independent' ? { party: id, text: own.text } : { label: id ? 'Independent' : own?.text || '' }), ...(group && group !== 'independent' && group !== id && { groupParty: group }) } };
  };
  const seen = new Set(), found = [];
  for (const { row, heading } of all) {
    const cell = row[who.index], link = cell?.links[0];
    const name = (link?.label || cell?.text || '').replace(/\s*\[[^\]]*\]?|\s*\((?:[A-Z]{2,}|resigned|died|until).*\)$/g, '').trim();
    // A cell spanning the row is a heading, and one shared with the place column is a vacancy.
    if (row.length > 2 && new Set(row.filter(Boolean)).size === 1 || where && row[where.index]?.text === cell?.text) continue;
    if (!cell || cell.head && !link || !name || name.length > 70 || /^(vacant|vacancy|total|tbd|–|—|-|\d+)\b/i.test(name)) continue;
    let id = null;
    for (const column of choose) if (row[column.index] && (id = party(row[column.index]))) break;
    id ??= choose.length ? null : party({ text: heading, links: [] });
    const key = link?.title ?? name;
    if (seen.has(key)) continue;
    seen.add(key);
    const label = choose[0] && row[choose[0].index]?.text;
    found.push({ name, ...(link && !link.red && { title: link.title }), ...(where && row[where.index]?.text && { seat: row[where.index].text.slice(0, 60) }), ...(id && id !== 'independent' ? { party: id } : { label: id ? 'Independent' : label || '' }), ...both(row) });
  }
  return found;
}

export function agreement(found, chamber) {
  const want = new Map(), have = new Map();
  for (const group of chamber.groups) if (group.side !== 'vacant') { const key = group.party ?? 'other'; want.set(key, (want.get(key) ?? 0) + group.seats); }
  for (const person of found) { const key = want.has(person.party) ? person.party : 'other'; have.set(key, (have.get(key) ?? 0) + 1); }
  const total = [...want.values()].reduce((a, b) => a + b, 0);
  let shared = 0;
  for (const [key, seats] of want) shared += Math.min(seats, have.get(key) ?? 0);
  return shared / Math.max(total, found.length);
}

// `partyTitle` names the column to read when a list also prints what each member was elected on.
export function readMembers(page, chamber, party, partyTitle) {
  const kinds = new Map();
  for (const table of page.tables) {
    const { header, body } = table.bullets ? { header: ['Name'], body: table.rows } : headerOf(table);
    const key = (table.bullets ? 'list|' : '') + (header.join('|') || 'none ' + Math.max(...table.rows.map(row => row.length)));
    (kinds.get(key) ?? kinds.set(key, []).get(key)).push({ header, body, heading: table.heading });
  }
  let best = { score: 0, people: [], key: '' };
  const parts = [];
  const consider = (tables, key) => {
    for (const sitting of [false, true]) for (let lead = 0; lead < 6; lead++) {
      const people = readGroup(tables, party, sitting, lead, partyTitle);
      if (!people) break;
      if (!people.length) continue;
      const score = agreement(people, chamber);
      parts.push({ people, key, heading: tables[0].heading });
      if (score > best.score) best = { score, people, key };
    }
  };
  for (const [key, tables] of kinds) {
    consider(tables, key);
    // Some articles hold several terms or chambers in tables of the same shape.
    if (tables.length > 1) for (const [index, table] of tables.entries()) if (table.body.length > chamber.seats * 0.5) consider([table], `${key}#${index}`);
  }
  // Constituency and party-list members often sit in tables of different shapes.
  if (best.people.some(person => person.party)) for (const part of parts.sort((a, b) => b.people.length - a.people.length)) {
    if (best.people.length >= chamber.seats || ASIDE.test(part.heading) || part.people.filter(person => person.party || person.label === 'Independent').length < part.people.length * 0.8) continue;
    const known = new Set(best.people.flatMap(person => [person.title, fold(person.name)]));
    const people = [...best.people, ...part.people.filter(person => !known.has(person.title ?? NaN) && !known.has(fold(person.name)))];
    const score = agreement(people, chamber);
    if (score > best.score + 0.005) best = { score, people, key: best.key + ' + ' + part.key };
  }
  return best;
}

// Matches a table cell to a party of the chamber's country: first the names the
// chamber's own seat list uses, then every name and article in the catalog.
export function partyMatcher(parties) {
  const byCountry = {}, article = url => { try { return fold(decodeURIComponent(url.split('/wiki/')[1] ?? '').replaceAll('_', ' ')); } catch { return ''; } };
  for (const party of [...parties].sort((a, b) => (b.status === 'active') - (a.status === 'active'))) {
    const names = byCountry[party.country] ??= new Map();
    for (const name of [...[party.wikipedia ?? []].flat().map(article), ...[party.nativeName, party.englishName, party.abbreviation, party.englishAbbreviation, ...(party.aliases ?? [])].map(fold)]) if (name && !names.has(name)) names.set(name, party.id);
    if (party.qid && !names.has(party.qid.toLowerCase())) names.set(party.qid.toLowerCase(), party.id);
  }
  return (chamber, extra = {}) => {
    const names = new Map(byCountry[chamber.country]);
    for (const group of chamber.groups) if (group.party) { names.set(fold(group.name), group.party); if (group.wikipedia) names.set(article(group.wikipedia), group.party); }
    for (const [name, id] of Object.entries(extra)) names.set(fold(name), id);
    return cell => {
      for (const link of cell.links ?? []) for (const text of [link.title, link.title.replace(/ \([^)]*\)$/, ''), link.label]) {
        if (names.has(fold(text))) return names.get(fold(text));
        if (INDEPENDENT.test(text)) return 'independent';
      }
      const text = cell.text ?? '';
      return names.get(fold(text)) ?? names.get(fold(text.replace(/\s*\([^)]*\)$/, ''))) ?? (INDEPENDENT.test(text) ? 'independent' : null);
    };
  };
}

// Members who gave up the seat, with the one who took it and the party or list
// the seat was won for: [left, successor, list cell].
export function replacements(page, [left, successor, list]) {
  return page.tables.flatMap(table => {
    const { header, body } = headerOf(table), from = header.indexOf(left), to = header.indexOf(successor), won = header.lastIndexOf(list);
    return from < 0 || to < 0 ? [] : body.filter(row => row[from]?.links.length && row[to]?.links.length && row[from] !== row[to]).map(row => [row[from].links[0], row[to].links[0], row[won]]);
  });
}
