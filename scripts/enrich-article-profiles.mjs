// Fill missing profile fields from the infobox of the article a party record already links to.
//   node scripts/enrich-article-profiles.mjs --fetch   download the articles that are not cached yet
//   node scripts/enrich-article-profiles.mjs           report what would be added
//   node scripts/enrich-article-profiles.mjs --write   add it
// Recorded values are never replaced, and an article is used only when its title or infobox names the party.
// Claims the article marks as unsourced are skipped, and a website is added only if --fetch found the party's name on it.
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { catalog, rows, datasets } from './catalog-coverage.mjs';
import { normalizeSearch } from '../web/parties.js';

const dir = 'data/wikidata-cache/articles/';
const LANGUAGES = { en: 'English', fr: 'French', es: 'Spanish', de: 'German', pt: 'Portuguese', it: 'Italian', nl: 'Dutch', id: 'Indonesian', ca: 'Catalan' };
const KEYS = {
  founded: ['founded', 'foundation', 'created', 'création', 'fondation', 'date de création', 'fundación', 'gründung', 'gegründet', 'gründungsdatum', 'fundação', 'fondazione', 'opgericht', 'oprichting', 'didirikan', 'pembentukan', 'fundació'],
  website: ['website', 'site web', 'sitio web', 'sitio_web', 'web', 'site', 'sito', 'situs web', 'internetseite'],
  position: ['position', 'political_position'], ideologies: ['ideology'],
  abbreviation: ['abbreviation'],
  dissolved: ['dissolved', 'dissolution', 'disbanded', 'defunct', 'banned', 'merged', 'disparition', 'date de disparition', 'disolución', 'auflösung', 'extinção', 'dissoluzione', 'opgeheven'],
};
const present = v => Array.isArray(v) ? v.length > 0 : Boolean(v);
export const lacking = p => ['abbreviation', 'founded', 'position', 'ideologies', 'website'].filter(f => !present(p[f]));

function links(party) {
  const list = typeof party.wikipedia === 'string' ? [party.wikipedia] : Object.values(party.wikipedia ?? {});
  return list.flatMap(link => {
    const m = /^https:\/\/([a-z]+)\.wikipedia\.org\/wiki\/([^?#]+)$/.exec(link?.url ?? link);
    if (!m || !LANGUAGES[m[1]]) return [];
    try { return [[m[1], decodeURIComponent(m[2]).replaceAll('_', ' ')]]; } catch { return []; }
  }).sort((a, b) => (b[0] === 'en') - (a[0] === 'en'));
}

export function infobox(text) {
  const clean = text.replace(/<!--[\s\S]*?-->/g, '').replace(/<ref[^>]*\/>/gi, '').replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '');
  const start = clean.search(/\{\{\s*(?:infobox|infobox[ _]|ficha de|info\/|taxobox)[^|{}]*(?:part|polit|organi)/i);
  if (start < 0) return null;
  const fields = {}; let depth = 0, square = 0, from = null;
  const store = end => {
    if (from === null) return;
    const part = clean.slice(from, end), at = part.indexOf('=');
    if (at > 0) fields[part.slice(0, at).trim().toLowerCase()] = part.slice(at + 1).trim();
  };
  for (let i = start; i < clean.length; i++) {
    const two = clean.slice(i, i + 2);
    if (two === '{{') { depth++; i++; } else if (two === '}}') { if (--depth === 0) { store(i); return fields; } i++; }
    else if (two === '[[') { square++; i++; } else if (two === ']]') { square--; i++; }
    else if (clean[i] === '|' && depth === 1 && square === 0) { store(i); from = i + 1; }
  }
  return null;
}
const field = (box, name) => KEYS[name].map(k => box[k]).find(v => v && v.replace(/[\s{}]/g, ''));
const plain = v => v.replace(/<small>[\s\S]*?<\/small>/gi, '').replace(/\{\{\s*(?:small|nobold|efn|refn|sfn|cn|citation needed|fact)\s*\|?[^{}]*\}\}/gi, '')
  .replace(/\[\[(?:[^|\]]*\|)?([^\]]*)\]\]/g, '$1').replace(/'{2,}/g, '').replace(/&nbsp;/g, ' ');

const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
export function founded(value, today = new Date().toISOString().slice(0, 10)) {
  // A value naming two years describes a refounding or predecessor and needs a person to choose.
  const text = plain(value);
  if (new Set(text.match(/\b(?:1[5-9]|20)\d\d\b/g)).size !== 1 || /\b(?:as|re-?founded|re-?established|merg|registered|circa|c\.|\?|originally|around|before|after)\b/i.test(text)) return;
  const year = text.match(/\b(?:1[5-9]|20)\d\d\b/)[0];
  const pad = n => String(n).padStart(2, '0');
  const template = /\{\{\s*(?:start[ -]?date(?: and (?:age|years ago))?|birth[ -]date(?: and age)?)\s*\|([^{}]*)\}\}/i.exec(text);
  let month, day;
  const numbers = template?.[1].split('|').map(s => s.trim()).filter(s => /^\d+$/.test(s));
  if (numbers?.[0] === year) [, month, day] = numbers.map(Number);
  else {
    const m = MONTHS.findIndex(name => new RegExp('\\b' + name + '\\b', 'i').test(text));
    if (m >= 0) {
      month = m + 1;
      const name = MONTHS[m];
      day = Number((new RegExp('\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+' + name, 'i').exec(text) ?? new RegExp(name + '\\s+(\\d{1,2})\\b(?!\\d)', 'i').exec(text))?.[1]) || undefined;
    }
  }
  if (month > 12 || month < 1 || day > 31) return year;
  const date = [year, month && pad(month), month && day && pad(day)].filter(Boolean).join('-');
  return date <= today ? date : undefined;
}

const items = value => plain(value.replace(/\[\[([^|\]]*)\|([^\]]*)\]\]/g, '[[$2]]'))
  .replace(/\{\{\s*(?:ubli?|unbulleted list|plainlist|flatlist|hlist|nowrap|plain list|tree list|collapsible list|ublist)\b/gi, '\n').replace(/\{\{\s*(?:tree list\/end|endplainlist|end\w*)\s*\}\}/gi, '')
  .replace(/<br\s*\/?>|<\/?(?:li|ul|div|span)[^>]*>/gi, '\n').replace(/[{}|]/g, '\n').split(/\n|•|·|;/)
  .map(s => s.replace(/^\s*[*#:]+\s*/, '').trim()).filter(s => s && !/^(?:class|style|title|bullets|list_style|item_style|indent)\s*=/i.test(s));

const DOUBT = /\{\{\s*(?:cn|citation needed|fact|dubious|disputed|disputed inline|unreliable source\??|better source needed|failed verification)\s*(?:[|}]|$)/i;
const POSITION = '(?:far-left|left-wing|left|centre-left|center-left|centre|center|centrist|centrism|centre-right|center-right|right-wing|right|far-right|big tent|syncretic)';
const place = s => s.toLowerCase().replace(/center/g, 'centre').replace(/centrist|centrism/g, 'centre').replace(/\bleft-wing\b/, 'left').replace(/\bright-wing\b/, 'right').replace(/ politics$/, '');
export function position(value) {
  if (DOUBT.test(value)) return;
  const list = items(value);
  // Several lines mean factions, periods or rival descriptions.
  if (list.length !== 1) return;
  const m = new RegExp(`^(${POSITION})(?:\\s+(?:to|–|-)\\s+(${POSITION}))?$`, 'i').exec(list[0].replace(/ politics$/i, ''));
  if (!m) return;
  const [a, b] = [place(m[1]), m[2] && place(m[2])];
  if (!b || a === b) return a;
  const wing = s => s === 'left' || s === 'right' ? s + '-wing' : s;
  return `${wing(a)} to ${wing(b)}`;
}
// Only labels the catalog already uses, in the catalog's own spelling.
const used = new Map(), counts = {};
for (const p of new Set(catalog.parties.values())) for (const label of p.ideologies ?? []) counts[label] = (counts[label] ?? 0) + 1;
for (const [label, n] of Object.entries(counts).sort((a, b) => a[1] - b[1])) if (n > 1) used.set(label.toLowerCase().replace(/[-–]/g, ' '), label);
export function ideologies(value) {
  const found = [];
  // Drop each line that carries a doubt tag, keep the rest.
  value = value.split(/(?=<br|\n|\|(?![^\[]*\]\]))/i).map(line => DOUBT.test(line) ? '\n' : line).join('');
  for (const item of items(value)) {
    // Labels after a heading such as "Historical" or "Factions" do not describe the party now.
    if (/^(?:historical|formerly|former|factions?|minority|before|until|after|since|majority|1\d{3}|20\d\d)\b/i.test(item)) break;
    if (/\d{4}/.test(item)) continue;
    const label = used.get(item.toLowerCase().replace(/[-–]/g, ' '));
    if (label && !found.includes(label)) found.push(label);
  }
  return found.length ? found.slice(0, 6) : undefined;
}
export function website(value) {
  const urls = [...new Set([...value.matchAll(/https?:\/\/[^\s|\]}<]+|\{\{\s*url\s*\|\s*(?:1=)?([^|{}\s]+)/gi)].map(m => m[1] ?? m[0]))];
  if (urls.length !== 1 || /archive|defunct|former|dead/i.test(value)) return;
  try {
    const url = new URL(/^https?:/i.test(urls[0]) ? urls[0] : 'https://' + urls[0]);
    if (url.username || url.port || !/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(url.hostname)
      || /(^|\.)(archive\.\w+|facebook\.com|fb\.com|twitter\.com|x\.com|t\.me|instagram\.com|wikipedia\.org|youtube\.com|vk\.com|tiktok\.com|linkedin\.com|google\.com|linktr\.ee)$/i.test(url.hostname)) return;
    return url.href;
  } catch { /* not an address */ }
}
export function abbreviation(value, party) {
  const list = items(value);
  if (list.length !== 1 || !/^[\p{Lu}\d][\p{L}\d.–&-]{1,11}$/u.test(list[0]) || !/\p{Lu}.*\p{Lu}/u.test(list[0])) return;
  return [party.nativeName, party.englishName].includes(list[0]) ? undefined : list[0];
}

// The opening of an article, as text, for articles whose infobox lacks the field or that have none.
export function lead(text) {
  let clean = text.replace(/<!--[\s\S]*?-->/g, '').replace(/<ref[^>]*\/>/gi, '').replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '');
  for (let i = 0; i < 12 && /\{\{[^{}]*\}\}/.test(clean); i++) clean = clean.replace(/\{\{\s*(?:cn|citation needed|fact)\b[^{}]*\}\}/gi, ' UNSOURCED ').replace(/\{\{[^{}]*\}\}/g, '');
  clean = clean.replace(/\{\|[\s\S]*?\n\|\}/g, '').split(/\n==/)[0].replace(/\[\[(?:File|Image|Category):(?:[^\[\]]|\[\[[^\]]*\]\])*\]\]/gi, '');
  return plain(clean).replace(/\s+/g, ' ').trim();
}
const LEAN = [
  [/^social[- ]democratic$/, 'Social democracy'], [/^democratic socialist$/, 'Democratic socialism'], [/^socialist$/, 'Socialism'], [/^communist$/, 'Communism'],
  [/^marxist[-–]leninist$/, 'Marxism–Leninism'], [/^trotskyist$/, 'Trotskyism'], [/^maoist$/, 'Maoism'], [/^marxist$/, 'Marxism'], [/^conservative$/, 'Conservatism'],
  [/^liberal$/, 'Liberalism'], [/^social[- ]liberal$/, 'Social liberalism'], [/^christian[- ]democratic$/, 'Christian democracy'], [/^islamist$/, 'Islamism'],
  [/^green$/, 'Green politics'], [/^environmentalist$/, 'Environmentalism'], [/^nationalist$/, 'Nationalism'], [/^populist$/, 'Populism'], [/^libertarian$/, 'Libertarianism'],
  [/^regionalist$/, 'Regionalism'], [/^separatist$/, 'Separatism'], [/^agrarian$/, 'Agrarianism'], [/^monarchist$/, 'Monarchism'], [/^progressive$/, 'Progressivism'], [/^feminist$/, 'Feminism'],
];
// "X is a centre-left, social democratic political party": every word before "party" must be understood.
export function described(opening) {
  const m = /^[^.]{0,220}?\bis (?:a|an) ([^.,;()]{0,80}(?:, [^.,;()]{0,40}){0,2}?)\s?(?:political|opposition )?\s?(?:political )?party\b/i.exec(opening);
  if (!m || /UNSOURCED|\bnot\b|former|defunct/i.test(opening.slice(0, m[0].length + 14))) return {};
  const found = { ideologies: [] };
  for (const word of m[1].toLowerCase().split(/,|\band\b/).map(w => w.replace(/\b(?:political|minor|small|registered|major|opposition|regional|national|new)\b/g, '').trim()).filter(Boolean)) {
    const place = position(word);
    if (place && word !== 'big tent') { if (found.position && found.position !== place) return {}; found.position = place; continue; }
    const label = LEAN.find(([test]) => test.test(word))?.[1];
    if (label) found.ideologies.push(label);
  }
  if (!found.ideologies.length) delete found.ideologies;
  return found;
}
export function foundedIn(opening, today) {
  const dates = [...opening.matchAll(/(?:\bThe party|\bIt|'?\bparty) (?:was|is) (?:officially |formally )?(?:founded|established|formed|created|launched) (?:in|on) ((?:\d{1,2} )?(?:[A-Z][a-z]+ )?(?:\d{1,2}, )?(?:1[89]|20)\d\d)\b([^.]{0,60})/g)]
    .filter(m => !/UNSOURCED|\b(?:as a|refound|re-?establish)/i.test(m[2])).map(m => founded(m[1], today));
  return new Set(dates).size === 1 ? dates[0] : undefined;
}

// build-affiliates.mjs rewrites this file, so additions there would be lost.
const generated = new Set(datasets.get('affiliate-parties'));
const active = [...new Set(catalog.parties.values())].filter(p => p.status === 'active' && !p.mergedInto && !p.distinctOrganization);
export const load = lang => { try { return JSON.parse(fs.readFileSync(`${dir}${lang}.json`, 'utf8')); } catch { return {}; } };

const sites = (() => { try { return JSON.parse(fs.readFileSync(dir + 'sites.json', 'utf8')); } catch { return {}; } })();
const letters = s => String(s ?? '').normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
// Lapsed domains are often parked or taken over, so the page has to name the party.
async function checkSites(found) {
  const queue = found.filter(({ id, url }) => !(url in sites) && id);
  await Promise.all(Array.from({ length: 24 }, async () => {
    for (let next; (next = queue.pop());) {
      const { party, url } = next;
      try {
        const response = await fetch(url, { headers: { 'user-agent': 'catalog-maintenance/1.0' }, signal: AbortSignal.timeout(15000) });
        const text = ` ${letters((await response.text()).slice(0, 600000).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))))} `;
        const names = [party.nativeName, party.englishName, ...(party.aliases ?? [])].map(letters).filter(n => n.length > 5);
        sites[url] = response.ok && names.some(n => text.includes(n));
      } catch { sites[url] = false; }
    }
  }));
  fs.writeFileSync(dir + 'sites.json', JSON.stringify(sites));
}

async function fetchArticles() {
  fs.mkdirSync(dir, { recursive: true });
  const wanted = {};
  for (const p of active) if (lacking(p).length) {
    const list = links(p);
    for (const [lang, title] of list[0]?.[0] === 'en' ? [list[0]] : list) (wanted[lang] ??= new Set()).add(title);
  }
  await download(wanted);
}
// Articles by language, kept in the cache; an article already there is not requested again.
export async function download(wanted) {
  fs.mkdirSync(dir, { recursive: true });
  // One request at a time, waiting exactly as long as the server asks.
  for (const [lang, set] of Object.entries(wanted)) {
    const store = load(lang), titles = [...set].filter(t => !(t in store));
    for (let i = 0; i < titles.length; i += 50) {
      for (let next = {}; next;) {
        let answer;
        for (let attempt = 0; attempt < 5 && !answer; attempt++) {
          const response = await fetch(`https://${lang}.wikipedia.org/w/api.php`, { method: 'POST', headers: { 'user-agent': 'catalog-maintenance/1.0' }, signal: AbortSignal.timeout(40000),
            body: new URLSearchParams({ action: 'query', prop: 'revisions', rvprop: 'content|ids', rvslots: 'main', redirects: '1', format: 'json', formatversion: '2', titles: titles.slice(i, i + 50).join('|'), ...next }) }).catch(() => null);
          if (response?.ok) answer = await response.json();
          if (!answer?.query) { answer = null; await new Promise(done => setTimeout(done, ((Number(response?.headers.get('retry-after')) || 5) + 1) * 1000)); }
        }
        if (!answer) throw new Error(`${lang}: no answer for ${titles[i]}`);
        const from = {};
        for (const x of [...(answer.query.normalized ?? []), ...(answer.query.redirects ?? [])]) (from[x.to] ??= []).push(x.from);
        for (const page of answer.query.pages) {
          const revision = page.revisions?.[0];
          if (!revision && !page.missing) continue;
          const names = [page.title];
          for (let k = 0; k < names.length; k++) names.push(...(from[names[k]] ?? []).filter(n => !names.includes(n)));
          for (const name of names) store[name] = revision ? { title: page.title, rev: revision.revid, text: revision.slots.main.content } : null;
        }
        next = answer.continue;
      }
      fs.writeFileSync(`${dir}${lang}.json`, JSON.stringify(store));
      console.log(lang, Math.min(i + 50, titles.length), '/', titles.length);
    }
  }
}

function enrich(candidates = null) {
  const added = {}, review = [], examples = {}, articles = {};
  const shared = Object.groupBy(active.flatMap(p => links(p).map(([l, t]) => l + ':' + t)), key => key);
  const today = new Date().toISOString().slice(0, 10);
  let used = 0, unconfirmed = 0;
  for (const p of active) {
    const target = rows.find(r => r.id === p.id && !r.supplementOf && r.status === 'active' && !generated.has(r));
    if (!target || !lacking(p).length) continue;
    for (const [lang, title] of links(p)) {
      const article = (articles[lang] ??= load(lang))[title];
      if (!article || shared[lang + ':' + title].length > 1) continue;
      const box = infobox(article.text) ?? {};
      const bare = v => normalizeSearch(v.replace(/ \([^)]*\)$/, ''));
      const names = new Set([p.nativeName, p.englishName, ...(p.aliases ?? [])].filter(Boolean).map(bare));
      const said = [article.title.replace(/ \([^)]*\)$/, ''), box.name, box.native_name, box.nom, box.nombre].filter(Boolean)
        .flatMap(v => items(v)).flatMap(v => [v, v.replace(/^lang\S*$/i, '')]).map(bare).filter(v => v.length > 2);
      if (!said.some(v => names.has(v))) continue;
      const gone = field(box, 'dissolved');
      if (gone && /\d{4}/.test(gone)) { review.push({ id: p.id, url: `https://${lang}.wikipedia.org/w/index.php?oldid=${article.rev}`, dissolved: plain(gone).slice(0, 120) }); break; }
      const got = [];
      const opening = lang === 'en' ? lead(article.text).slice(0, 1500) : '';
      if (/^[^.]{0,200}?\bwas an? [^.]{0,80}\bparty\b/i.test(opening)) { review.push({ id: p.id, url: `https://${lang}.wikipedia.org/w/index.php?oldid=${article.rev}`, dissolved: opening.slice(0, 160) }); break; }
      const text = { ...described(opening), founded: foundedIn(opening, today) };
      const read = { founded: v => founded(v, today), position, ideologies, website, abbreviation: v => abbreviation(v, p) };
      for (const name of lacking(p)) {
        if (target[name] && present(target[name])) continue;
        const raw = field(box, name) ?? (text[name] ? opening.slice(0, 160) : ''), value = field(box, name) ? read[name](raw) : text[name];
        if (!value) continue;
        if (name === 'website' && !sites[value]) { candidates?.push({ id: p.id, party: p, url: value }); unconfirmed++; continue; }
        target[name] = value; p[name] = value; got.push(name); added[name] = (added[name] ?? 0) + 1;
        (examples[name] ??= []).push([p.id, raw.slice(0, 120).replace(/\s+/g, ' '), value]);
      }
      if (got.length) {
        used++;
        (target.sources ??= []).push({ label: `${LANGUAGES[lang]} Wikipedia (CC BY-SA 4.0) · ${got.join(', ')}`, url: `https://${lang}.wikipedia.org/w/index.php?oldid=${article.rev}`, checkedAt: today });
      }
    }
  }
  if (process.argv.includes('--write')) {
    for (const [name, after] of datasets) {
      const path = `data/${name}.json`, before = fs.readFileSync(path, 'utf8');
      if (JSON.stringify(JSON.parse(before)) === JSON.stringify(after)) continue;
      const text = JSON.stringify(after, null, 2) + '\n';
      fs.writeFileSync(path, before.includes('\r\n') ? text.replaceAll('\n', '\r\n') : text);
    }
    // Entries someone has already judged keep their decision; only new cases are added.
    const path = 'data/article-dissolution-review.json';
    const judged = JSON.parse(fs.readFileSync(path, 'utf8')).filter(entry => entry.decision);
    const known = new Set(judged.map(entry => entry.id));
    fs.writeFileSync(path, JSON.stringify([...judged, ...review.filter(entry => !known.has(entry.id))], null, 2) + '\n');
  }
  return { parties: used, added, unconfirmedWebsites: unconfirmed, dissolutionReview: review.length, examples, review };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv.includes('--fetch')) {
    await fetchArticles();
    const candidates = [];
    enrich(candidates);
    await checkSites(candidates);
    console.log('websites confirmed', Object.values(sites).filter(Boolean).length, 'of', Object.keys(sites).length);
  }
  else {
    const { examples, review, ...summary } = enrich();
    if (process.argv.includes('--examples')) {
      for (const [name, list] of Object.entries(examples)) { console.log('\n## ' + name); for (let i = 0; i < list.length; i += Math.ceil(list.length / 40)) console.log(...list[i]); }
      console.log('\n## dissolved'); for (const r of review) console.log(r.id, '|', r.dissolved);
    }
    console.log(summary);
  }
}
