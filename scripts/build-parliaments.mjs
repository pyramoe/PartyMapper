// Builds data/parliaments.json from the cached legislature infoboxes. Every seat
// is counted once. Totals that disagree with the stated size are kept visible.
import { readFileSync, writeFileSync } from 'node:fs';
import { directory as catalog } from './catalog-coverage.mjs';
import { infoboxRows, compositionOf, seatCount, plain } from './parliament-infobox.mjs';

const cache = 'data/reference-cache/parliaments/';
const json = path => JSON.parse(readFileSync(path, 'utf8'));
const sources = json('data/parliament-sources.json');
const links = json(cache + 'links.json');
const matches = json('data/parliament-matches.json');
const fold = value => String(value ?? '').normalize('NFKD').toLowerCase().replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const INDEPENDENT = /^(ind(ependents?|s|\.)?\b|non-?(partisan|aligned|attached|affiliated|inscrits)|unaffiliated|ungrouped|NI$|others?$|crossbench|mixed group|no party)/i;
const NONPARTY = /appoint|nominat|ex[- ]officio|speaker|attorney|bishop|chiefs|tatmadaw|senators|indirectly|presiden|persons with|twa$|minorit|indigenous seats|elders|social organi|not listed|traditional/i;

const byCountry = new Map();
for (const party of new Set(catalog.parties.values())) {
  if (!byCountry.has(party.country)) byCountry.set(party.country, []);
  byCountry.get(party.country).push(party);
}
const wikiTitle = url => { try { return decodeURIComponent(new URL(url).pathname.split('/wiki/')[1] ?? '').replaceAll('_', ' '); } catch { return ''; } };
const live = party => party.status === 'active' || !party.status;

function matchParty(country, region, entry) {
  const manual = matches[country]?.[entry.name];
  if (manual !== undefined) return manual ? catalog.lookup(manual)?.id ?? null : null;
  if (INDEPENDENT.test(entry.name) || NONPARTY.test(entry.name)) return null;
  const pool = [...(byCountry.get(country) ?? []), ...(region ? byCountry.get(region.split('-')[1]) ?? [] : [])]
    .filter(party => !region || !party.regions?.length || party.regions.includes(region))
    .sort((a, b) => live(b) - live(a));
  const link = links[entry.page];
  const only = list => list.length === 1 || (list.length && live(list[0]) && !live(list[1])) ? list[0].id : null;
  if (link) {
    const found = only(pool.filter(party => (link.qid && party.qid === link.qid)
      || [].concat(party.wikipedia ?? []).some(url => [link.title, entry.page].includes(wikiTitle(url)))));
    if (found) return found;
  }
  const names = [entry.name, link?.title.replace(/ \(.*\)$/, '')].map(fold).filter(Boolean);
  const labelled = only(pool.filter(party => [party.nativeName, party.englishName, ...(party.aliases ?? [])].some(name => names.includes(fold(name)))));
  if (labelled) return labelled;
  return only(pool.filter(party => fold(party.abbreviation) === fold(entry.name)));
}

const slug = value => fold(value).replaceAll(' ', '-');
const chambers = [], problems = [], unmatched = [];
for (const { country, chambers: list } of sources) for (const source of list) {
  const page = json(cache + encodeURIComponent(source.page) + '.json');
  const rows = infoboxRows(page.html);
  let groups = rows.filter(row => /political groups/i.test(row.label));
  if (source.row) groups = groups.filter(row => new RegExp(source.row, 'i').test(row.label));
  let parts = groups.map(row => ({ next: /^incoming legislature/i.test(plain(row.html)), html: row.html, entries: compositionOf(row.html) }));
  if (source.join) parts = [{ next: false, entries: parts.flatMap(part => part.entries) }];
  else if (parts.length > 1 && !parts.some(part => part.next)) parts = parts.slice(0, 1);
  if (source.skip || !parts.some(part => part.entries.length || compositionOf(part.html ?? '', { loose: true }).length)) { problems.push([country, source.page, source.skip ?? 'no party breakdown'].join(' · ')); continue; }
  for (const part of parts) {
    let { entries } = part;
    if (source.drop) entries = entries.filter(entry => !source.drop.includes(entry.name));
    const stated = part.next ? null : source.seats ?? (source.row ? null : seatCount(rows));
    let total = entries.reduce((sum, entry) => sum + entry.seats, 0);
    if (stated && total < stated && part.html) {
      const loose = compositionOf(part.html, { loose: true }), sum = loose.reduce((all, entry) => all + entry.seats, 0);
      if (sum > total && sum <= stated + 3) entries = loose;
    }
    // A joint total can count members the article also lists elsewhere. Drop such leftovers when the seats already add up.
    const exact = entries.filter(entry => !entry.remainder);
    if (stated && exact.length < entries.length && exact.reduce((sum, entry) => sum + entry.seats, 0) === stated) entries = exact;
    total = 0;
    // Some articles repeat the same seats by faction, then by party. Keep the first complete breakdown.
    if (stated) for (let index = 0; index < entries.length; index++) {
      total += entries[index].seats;
      if (total === stated) { entries = entries.slice(0, index + 1); break; }
    }
    total = entries.reduce((sum, entry) => sum + entry.seats, 0);
    const missing = stated ? stated - total : 0;
    if (stated && (missing > stated * 0.3 || -missing > Math.max(3, stated * 0.02))) {
      problems.push([country, source.page, `listed ${total} of ${stated}`].join(' · '));
      continue;
    }
    if (missing > 0) entries.push({ name: 'Not listed in the source', color: '#94a3b8', seats: missing, side: 'other' });
    // A reviewed split replaces an alliance's combined figure with its member parties. A null ID means independents.
    entries = entries.flatMap(entry => {
      const members = source.split?.[entry.name];
      if (!members) return [entry];
      if (members.reduce((sum, [, count]) => sum + count, 0) !== entry.seats) throw Error(`${source.page}: the split of ${entry.name} no longer adds up to ${entry.seats}`);
      return members.map(([id, count]) => { if (!id) return { ...entry, name: 'Independent', page: null, color: null, seats: count, alliance: entry.name }; const party = catalog.lookup(id); if (!party) throw Error('Unknown party ' + id); return { ...entry, name: party.abbreviation || party.nativeName, id: party.id, page: null, color: null, seats: count, alliance: entry.name }; });
    });
    const seats = entries.map(entry => {
      const party = entry.id ?? matchParty(country, source.region, entry);
      const vacant = entry.side === 'vacant';
      const plainGroup = vacant || INDEPENDENT.test(entry.name) || NONPARTY.test(entry.name);
      if (!party && !plainGroup) unmatched.push({ country, chamber: source.page, name: entry.name, page: links[entry.page]?.title ?? entry.page, seats: entry.seats });
      const link = links[entry.page]?.title;
      const color = entry.color?.match(/#[0-9a-f]{6}\b/i)?.[0].toLowerCase()
        ?? (entry.color?.match(/#[0-9a-f]{3}\b/i)?.[0].replace(/[0-9a-f]/gi, '$&$&').toLowerCase());
      return { name: entry.name.replace(/\s*\[[a-z]{2,3}\]/g, ''), seats: entry.seats, side: entry.side, ...(party && { party }), ...(color && { color }),
        ...(entry.alliance && { alliance: entry.alliance }), ...(link && { wikipedia: 'https://en.wikipedia.org/wiki/' + encodeURI(link.replaceAll(' ', '_')) }) };
    });
    chambers.push({ id: [country, slug(source.region ?? ''), slug(source.name), part.next ? 'elected' : ''].filter(Boolean).join(':').toLowerCase(),
      country, ...(source.region && { region: source.region }), name: source.name, level: source.level || 'single',
      ...(part.next && { incoming: true, ...(source.sits && { sits: source.sits }) }), ...(source.lapsed && { lapsed: source.lapsed }), seats: seats.reduce((sum, row) => sum + row.seats, 0),
      ...(stated && missing < 0 && { statedSeats: stated }), checkedAt: page.fetchedAt,
      source: `https://en.wikipedia.org/w/index.php?oldid=${page.revid}`, article: 'https://en.wikipedia.org/wiki/' + encodeURI(page.title.replaceAll(' ', '_')), groups: seats });
  }
}
// A reviewed correction replaces an article's breakdown, or adds a chamber the articles do not cover.
const PLACE = ['incoming', 'sits', 'country', 'region', 'name', 'level', 'article'];
for (const fix of json('data/parliament-corrections.json')) {
  let index = chambers.findIndex(chamber => chamber.id === fix.id);
  const article = chambers[index], base = article ?? chambers.find(chamber => chamber.id === fix.id.replace(/:elected$/, ''));
  const place = article ?? fix;
  // Once the newly elected members are sworn in, their composition takes the place of the outgoing one.
  const replaced = fix.replaces && chambers.find(chamber => chamber.id === fix.replaces);
  if (!place.country) throw Error(fix.id + ': a correction for a chamber without an article breakdown needs its country, name and level');
  const newest = article?.checkedAt;
  if (newest > fix.checkedAt) problems.push([fix.country ?? article.country, fix.id, `corrected on ${fix.checkedAt}, article fetched ${newest}: check again`].join(' · '));
  const groups = fix.groups.map(([name, count, side, party]) => {
    if (party && !catalog.lookup(party)) throw Error('Unknown party ' + party);
    const known = [base, replaced].flatMap(chamber => chamber?.groups ?? []).find(group => party ? group.party === party : group.name === name);
    return { name, seats: count, side, ...(party && { party }), ...(known?.color && { color: known.color }), ...(known?.wikipedia && { wikipedia: known.wikipedia }) };
  });
  const row = { id: fix.id, ...Object.fromEntries(PLACE.filter(key => place[key] ?? fix[key]).map(key => [key, place[key] ?? fix[key]])), seats: groups.reduce((sum, group) => sum + group.seats, 0),
    checkedAt: fix.checkedAt, source: fix.source, sourceName: fix.sourceName, note: fix.note, groups };
  if (article) chambers[index] = row;
  else {
    index = chambers.findLastIndex(chamber => chamber.country === row.country);
    chambers.splice(index < 0 ? chambers.length : index + 1, 0, row);
  }
  if (replaced) chambers.splice(chambers.indexOf(replaced), 1);
}
writeFileSync('data/parliaments.json', '[\n' + chambers.map(row => JSON.stringify(row)).join(',\n') + '\n]\n');
const listed = chambers.reduce((sum, row) => sum + row.seats, 0);
console.log(`${chambers.length} chambers in ${new Set(chambers.map(row => row.country)).size} countries, ${listed} seats.`);
console.log(`${unmatched.length} groups without a party record.`);
if (process.argv.includes('--report')) {
  for (const row of unmatched.sort((a, b) => b.seats - a.seats)) console.log([row.country, row.chamber, row.name, row.page ?? '', row.seats].join(' | '));
  console.log(problems.join('\n'));
}
