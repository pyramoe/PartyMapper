// Add missing party results from the election articles the catalog already cites.
//   node scripts/enrich-world-results.mjs --fetch   download the election articles that are not cached yet
//   node scripts/enrich-world-results.mjs           report what would be added
//   node scripts/enrich-world-results.mjs --write   add it
// A table is used only when it reproduces the results already recorded for other parties in that election.
// Recorded results are never changed, and a row must identify exactly one party of the country.
import fs from 'node:fs';
import { catalog, rows, datasets } from './catalog-coverage.mjs';
import { download, load } from './enrich-article-profiles.mjs';
import { normalizeSearch } from '../web/parties.js';

const SINCE = '2015';
const titleOf = url => { const m = /^https:\/\/en\.wikipedia\.org\/wiki\/([^?#]+)/.exec(url ?? ''); try { return m && decodeURIComponent(m[1]).replaceAll('_', ' '); } catch { return null; } };
const ELECTION = /\b(?:election|elections)\b/i, OTHER = /president|local|municipal|by-election|referendum|senate election|gubernatorial|regional|provincial|state election/i;
// build-affiliates.mjs rewrites this file, so additions there would be lost.
const generated = new Set(datasets.get('affiliate-parties'));
const active = [...new Set(catalog.parties.values())].filter(p => !p.mergedInto && p.status === 'active');
const elections = new Map();
for (const p of active) for (const r of p.results ?? []) {
  const title = titleOf(r.source);
  if (r.assembly || !title || !ELECTION.test(title) || OTHER.test(title) || !r.date || String(r.date) < SINCE) continue;
  const key = `${p.country}|${title}`;
  if (!elections.has(key)) elections.set(key, { country: p.country, title, known: [] });
  elections.get(key).known.push([p, r]);
}

const strip = raw => String(raw ?? '').replace(/<!--[\s\S]*?-->/g, '').replace(/<ref[^>]*\/>/gi, '').replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '')
  .replace(/\[\[(?:[^\]|]+\|)?([^\]]+)\]\]/g, '$1').replace(/\{\{(?:efn|refn|sfn|small|nowrap)\|([^{}]*)\}\}/gi, '').replace(/\{\{[^{}]*\}\}/g, '').replace(/'{2,}|<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const number = raw => { const s = strip(raw).replace(/[,\s]/g, ''); return /^\d+$/.test(s) ? Number(s) : null; };

function tables(text) {
  const found = [];
  for (const m of text.matchAll(/\{\{\s*Election\s+results\b/gi)) {
    let depth = 0, square = 0, from = null; const f = {};
    const store = end => { if (from === null) return; const part = text.slice(from, end), at = part.indexOf('='); if (at > 0) f[part.slice(0, at).trim().toLowerCase()] = part.slice(at + 1).trim(); };
    for (let i = m.index; i < text.length; i++) {
      const two = text.slice(i, i + 2);
      if (two === '{{') { depth++; i++; } else if (two === '}}') { if (--depth === 0) { store(i); break; } i++; }
      else if (two === '[[') { square++; i++; } else if (two === ']]') { square--; i++; }
      else if (text[i] === '|' && depth === 1 && square === 0) { store(i); from = i + 1; }
    }
    found.push(f);
  }
  return found;
}
const VOTES = ['votes#', 'votes#_1', 'votes1_#', 'votes#_2', 'votes#_3'];
const SEATS = ['seats#', 'totseats#', 'seats#_1', 'totalseats#', 'seats#_2', 'sc#'];
function read(f, votesKey, seatsKey) {
  const list = [];
  for (let n = 1; n <= 200; n++) {
    if (!f['party' + n]) continue;
    list.push({ raw: f['party' + n], votes: number(f[votesKey.replace('#', n)]), seats: number(f[seatsKey.replace('#', n)]) });
  }
  const total = list.reduce((sum, r) => sum + (r.votes ?? 0), 0);
  for (const r of list) if (total && r.votes !== null) r.share = Math.round(r.votes / total * 10000) / 100;
  return { list, total, seats: list.reduce((sum, r) => sum + (r.seats ?? 0), 0) };
}

const articles = load('en');
const index = {};
for (const p of active) {
  const map = index[p.country] ??= new Map();
  const add = key => { if (key) map.set(key, map.has(key) && map.get(key) !== p ? null : p); };
  const links = typeof p.wikipedia === 'string' ? [p.wikipedia] : Object.values(p.wikipedia ?? {}).map(l => l?.url ?? l);
  for (const title of new Set(links.map(titleOf).filter(t => t && !/^List of/.test(t)))) { add('t:' + title); const to = articles[title]?.title; if (to && to !== title) add('t:' + to); }
  for (const name of new Set([p.nativeName, p.englishName, ...(p.aliases ?? [])].filter(Boolean).map(normalizeSearch))) if (name.length > 4) add('n:' + name);
}
function party(country, raw) {
  // A row naming several parties is an alliance, not a result of its first member.
  const clean = raw.replace(/<ref[\s\S]*?(?:\/>|<\/ref>)/gi, ''), links = [...clean.matchAll(/\[\[([^\]|#]+)/g)].map(m => m[1].trim());
  if (links.length > 1) return;
  const name = strip(clean), map = index[country];
  if (/[+/]|–.*–|,/.test(name) && !links.length) return;
  if (links.length) {
    const hit = map.get('t:' + (links[0][0].toUpperCase() + links[0].slice(1)).replaceAll('_', ' '));
    if (hit) return hit;
  }
  return map.get('n:' + normalizeSearch(name)) ?? undefined;
}

// Reviewed rows whose link leads to a party other than the one on that ballot: alliances, predecessors and later mergers.
const NOT_THE_PARTY = new Set(['az-national-solidarity-party-azerbaijan|Democratic Azerbaijani World Party', 'be-liberal-democrats|Destexhe Lists', 'bg-|Bulgars',
  'ch-libertarian-party-switzerland|Independence Party up!', 'cz-moravane|FOR CZEXIT', 'cr-pac|Citizen Agenda Coalition (PAC and ADN)',
  'gr-popular-unions-of-bipartisan-social-grou|People\'s European Social Groups', 'hr-zagorje-party|Zagorje Party for Zagreb', 'ie-centre-party-of-ireland|Renua',
  'iq-wataniya|National Coalition', 'lt-party-together-with-the-vytis|Union of Intergenerational Solidarity – Cohesion for Lithuania', 'nl-pro|GroenLinks',
  'rs-albanian-coalition-of-presevo-valley|Political Struggle of the Albanians Continues', 'rs-alternative-for-changes|Albanian Democratic Alternative',
  'rs-spp|Movement for Unification', 'si-party-of-slovenian-people|Let\'s Liberate Slovenia (–SSN)', 'sk-life-national-party|Christian Democracy – Life and Prosperity']);

const wanted = [...new Set([...elections.values()].map(e => e.title))];
if (process.argv.includes('--fetch')) {
  await download({ en: new Set(wanted) });
} else {
  const summary = { elections: elections.size, trusted: 0, untested: 0, rejected: 0, added: 0, parties: new Set(), first: new Set() }, log = [], today = new Date().toISOString().slice(0, 10);
  for (const e of elections.values()) {
    const article = articles[e.title];
    if (!article) continue;
    let best;
    for (const f of tables(article.text)) for (const v of VOTES) for (const s of SEATS) {
      const table = read(f, v, s);
      if (table.list.length < 2) continue;
      let good = 0, bad = 0, goodSeats = 0, badSeats = 0;
      for (const row of table.list) {
        const p = party(e.country, row.raw), old = p && e.known.find(([q]) => q === p)?.[1];
        if (!old) continue;
        if (Number.isFinite(old.voteShare) && row.share !== undefined) Math.abs(old.voteShare - row.share) <= 0.15 ? good++ : bad++;
        if (Number.isFinite(old.seats) && row.seats !== null) old.seats === row.seats ? goodSeats++ : badSeats++;
      }
      const shares = good >= 2 && good >= 9 * bad, seats = goodSeats >= 2 && goodSeats >= 9 * badSeats;
      const score = shares * 1000 + seats * 100 + good + goodSeats;
      if (!best || score > best.score) best = { table, shares, seats, score, good, bad, goodSeats, badSeats };
    }
    if (!best) continue;
    if (!best.shares && !best.seats) { best.good + best.goodSeats < 2 ? summary.untested++ : summary.rejected++; continue; }
    summary.trusted++;
    const count = (get) => { const c = {}; for (const [, r] of e.known) { const v = get(r); if (v !== undefined) c[v] = (c[v] ?? 0) + 1; } return Object.entries(c).sort((a, b) => b[1] - a[1])[0]?.[0]; };
    const election = count(r => r.election), date = count(r => r.date), scope = count(r => r.scope), totalSeats = Number(count(r => r.totalSeats)) || undefined;
    const seen = new Set();
    for (const row of best.table.list) {
      const p = party(e.country, row.raw);
      if (!p || seen.has(p) || NOT_THE_PARTY.has(`${p.id}|${strip(row.raw)}`)) continue;
      seen.add(p);
      if (p.results?.some(r => String(r.date).slice(0, 4) === date.slice(0, 4))) continue;
      const target = rows.find(r => r.id === p.id && !r.supplementOf && r.status === 'active' && !generated.has(r));
      if (!target) continue;
      const result = { election, date, ...(scope && { scope }) };
      if (best.shares && row.share !== undefined) Object.assign(result, { voteShare: row.share, votes: row.votes });
      if (best.seats) Object.assign(result, { seats: row.seats ?? 0, ...(totalSeats && { totalSeats }) });
      // No votes means the list withdrew.
      if (row.votes === 0 || /withdr/i.test(row.raw)) continue;
      if (result.voteShare === undefined && !(result.seats > 0)) continue;
      result.source = `https://en.wikipedia.org/w/index.php?oldid=${article.rev}`;
      result.checkedAt = today;
      if (!p.results?.length) summary.first.add(p.id);
      (target.results ??= []).push(result);
      if (p !== target) (p.results ??= []).push(result);
      summary.added++; summary.parties.add(p.id);
      log.push([p.country, p.id, p.englishName, strip(row.raw), date, result.voteShare, result.seats].join(' | '));
    }
  }
  if (process.argv.includes('--write')) for (const [name, after] of datasets) {
    const path = `data/${name}.json`, before = fs.readFileSync(path, 'utf8');
    if (JSON.stringify(JSON.parse(before)) === JSON.stringify(after)) continue;
    const text = JSON.stringify(after, null, 2) + '\n';
    fs.writeFileSync(path, before.includes('\r\n') ? text.replaceAll('\n', '\r\n') : text);
  }
  if (process.argv.includes('--examples')) console.log(log.join('\n'));
  console.log({ ...summary, parties: summary.parties.size, first: summary.first.size });
}
