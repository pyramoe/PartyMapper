// Optional online step: cache the articles named in data/member-sources.json as
// plain tables. A page written as wikidata:POSITION@TERM is read from Wikidata's
// record of who holds that seat in that term. Existing copies are kept; pass --refresh to load them again.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { listsOf, memberCache, memberFile, tablesOf } from './member-tables.mjs';

mkdirSync(memberCache, { recursive: true });
const headers = { 'user-agent': process.env.PARTYMAPPER_USER_AGENT || 'PartyMapper/1.0 (https://github.com/pyramoe/PartyMapper)' };
const pages = [...new Set(JSON.parse(readFileSync('data/member-sources.json', 'utf8')).map(row => row.page))]
  .filter(page => page && (process.argv.includes('--refresh') || !existsSync(memberFile(page))));
const failed = [], total = pages.length;
const value = cell => cell?.value.replace('http://www.wikidata.org/entity/', '');
// One table of holders, with their group in parliament or else their party.
async function fromWikidata(page) {
  const [position, term] = page.slice('wikidata:'.length).split('@');
  const query = `SELECT ?p ?name ?group ?party ?seat ?art WHERE { ?p p:P39 ?s. ?s ps:P39 wd:${position}; pq:P2937 wd:${term}. FILTER NOT EXISTS { ?s pq:P582 ?end } OPTIONAL { ?s pq:P4100 ?group } OPTIONAL { ?p p:P102 ?m. ?m ps:P102 ?party. FILTER NOT EXISTS { ?m pq:P582 ?left } } OPTIONAL { ?s pq:P768/rdfs:label ?seat. FILTER(LANG(?seat) = "en") } OPTIONAL { ?art schema:about ?p; schema:isPartOf <https://en.wikipedia.org/> } SERVICE wikibase:label { bd:serviceParam wikibase:language "en,mul,es,fr,pt,sr,ar". ?p rdfs:label ?name } }`;
  const response = await fetch('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(query), { headers, signal: AbortSignal.timeout(60000) }).catch(() => null);
  if (!response?.ok) return null;
  const people = new Map();
  for (const row of (await response.json()).results.bindings) if (!people.has(value(row.p)) || !people.get(value(row.p)).group && row.group) people.set(value(row.p), row);
  const rows = [...people].map(([qid, row]) => [
    { text: row.name.value, links: row.art ? [{ title: decodeURIComponent(row.art.value.split('/wiki/')[1]).replaceAll('_', ' '), label: row.name.value }] : [] },
    { text: value(row.group) ?? value(row.party) ?? '', links: [] }, { text: value(row.party) ?? '', links: [] }, { text: row.seat?.value ?? '', links: [] }, { text: qid, links: [] },
  ]);
  return { lang: 'en', source: `https://www.wikidata.org/wiki/${term}`, title: page, fetchedAt: new Date().toISOString().slice(0, 10), tables: [{ heading: '', rows: [['Member', 'Group', 'Party', 'Constituency', 'Item'].map(text => ({ text, links: [], head: true })), ...rows] }] };
}
async function work() {
  while (pages.length) {
    const page = pages.shift(), lang = page.slice(0, page.indexOf(':'));
    if (lang === 'wikidata') {
      const table = await fromWikidata(page);
      if (table) writeFileSync(memberFile(page), JSON.stringify(table)); else failed.push(page);
      continue;
    }
    const url = `https://${lang}.wikipedia.org/w/api.php?action=parse&format=json&formatversion=2&redirects=1&prop=text|revid&page=${encodeURIComponent(page.slice(lang.length + 1))}`;
    let body;
    for (let attempt = 0; attempt < 5 && !body; attempt++) {
      const response = await fetch(url, { headers, signal: AbortSignal.timeout(60000) }).catch(() => null);
      if (response?.ok) body = await response.json();
      else await new Promise(done => setTimeout(done, 1500 * 2 ** attempt));
    }
    if (!body?.parse) { failed.push(page); continue; }
    const { title, revid, text } = body.parse;
    writeFileSync(memberFile(page), JSON.stringify({ lang, title, revid, fetchedAt: new Date().toISOString().slice(0, 10), tables: [...tablesOf(text), ...listsOf(text)] }));
  }
}
await Promise.all([work(), work(), work(), work()]);
console.log(`${total - failed.length} of ${total} member lists cached.`);
if (failed.length) { console.log('Failed:', failed.join('; ')); process.exitCode = 1; }
