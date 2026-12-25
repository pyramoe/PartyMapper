// Fill empty profile fields (leaders, headquarters, founders, membership and so on) from
// the infoboxes of the English Wikipedia articles that records already link to.
//
//   node scripts/enrich-party-details.mjs            report what would change
//   node scripts/enrich-party-details.mjs --write    update the party files
//
// Reads data/reference-cache/infobox-leads.json: article title -> { title, revid, timestamp, text }.
// Only membership may replace a populated field, and only for a later year.
// Websites are left out, because
// enrich-article-profiles.mjs adds one only after loading the page.
import { existsSync, writeFileSync } from 'node:fs';
import { catalog } from './catalog-coverage.mjs';
import { partyFiles } from './normalize-catalog.mjs';
import { readData, readJsonSync } from './shared.mjs';

const CACHE = 'data/reference-cache/infobox-leads.json';
const unique = values => [...new Set(values)];
const list = value => value == null || value === '' ? [] : [].concat(value);

// Split on a separator, ignoring any inside a link or template.
function splitTop(text, separator) {
  const parts = [''];
  let depth = 0;
  for (let i = 0; i < text.length; i++) {
    const pair = text.slice(i, i + 2);
    if (pair === '{{' || pair === '[[') { depth++; parts[parts.length - 1] += pair; i++; continue; }
    if (pair === '}}' || pair === ']]') { depth--; parts[parts.length - 1] += pair; i++; continue; }
    if (depth === 0 && text[i] === separator) parts.push('');
    else parts[parts.length - 1] += text[i];
  }
  return parts;
}

const strip = text => text.replace(/<!--[\s\S]*?-->/g, '').replace(/<ref[^>]*\/>/gi, '').replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '');

function readInfobox(source) {
  const text = strip(source);
  const start = text.search(/\{\{\s*Infobox[^|\n}]*political party/i);
  if (start < 0) return null;
  let depth = 0, end = start;
  for (; end < text.length; end++) {
    const pair = text.slice(end, end + 2);
    if (pair === '{{') { depth++; end++; }
    else if (pair === '}}') { depth--; end++; if (!depth) break; }
  }
  const fields = {};
  for (const part of splitTop(text.slice(start + 2, end - 1), '|').slice(1)) {
    const at = part.indexOf('=');
    if (at < 0) continue;
    const key = part.slice(0, at).trim().toLowerCase().replaceAll(' ', '_');
    const value = part.slice(at + 1).trim();
    if (value) fields[key] = value;
  }
  return fields;
}

const LISTS = /^(ubl|ublist|unbulleted ?list|plain ?list|flat ?list|hlist|bulleted ?list|collapsible ?list|tree ?list|cslist|indented ?plainlist)$/;
const WRAPS = /^(nowrap|nobold|nobr|no ?wrap|resize|small|smaller|big|larger|longitem|normal|nq|ill|interlanguage link|illm|abbr|tooltip|center|nowrap begin)$/;

// Reduce wikitext to plain lines, one item each. Small print is kept in parentheses so dates can be read.
function lines(value) {
  let text = value.replace(/<\/?(?:br|li|p|div)[^>]*>/gi, '\n');
  for (let i = 0; i < 12 && /\{\{/.test(text); i++) {
    text = text.replace(/\{\{((?:(?!\{\{|\}\})[\s\S])*)\}\}/g, (_, body) => {
      const [name, ...rest] = splitTop(body, '|').map(part => part.trim());
      const id = name.toLowerCase().replaceAll('_', ' ');
      const args = rest.filter(arg => !/^\w+\s*=/.test(arg));
      if (LISTS.test(id)) return '\n' + args.join('\n') + '\n';
      if (id === 'small' || id === 'smaller') return ' ' + (args[0] ?? '').replace(/^\(?([^()]*)\)?$/, '($1)') + ' ';
      if (id === 'resize') return ' ' + (args.at(-1) ?? '') + ' ';
      if (WRAPS.test(id)) return args[0] ?? '';
      if (/^lang(-|$)/.test(id)) return args.at(-1) ?? '';
      if (/^(sortname|sort name)$/.test(id)) return args.slice(0, 2).join(' ');
      if (/^(nbsp|space|snd|spaced ndash)$/.test(id)) return ' ';
      if (/^(url|official url|official website)$/.test(id)) return args[0] ?? '';
      if (/^(start date|start date and age|date|dts|founded)/.test(id)) return args.slice(0, 3).join('-');
      return '';
    });
  }
  return text.replace(/<small[^>]*>\(?([\s\S]*?)\)?<\/small>/gi, ' ($1) ').replace(/<[^>]+>/g, '')
    .replace(/\[\[(?:File|Image):[^\]]*\]\]/gi, '')
    .replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1').replace(/'{2,}/g, '')
    .replace(/&nbsp;|\u00a0/g, ' ').replace(/&ndash;/g, '–').replace(/&amp;/g, '&').replace(/&#39;/g, '’')
    .split(/\n|^\s*\*|•/m).map(line => line.replace(/^[\s*#:;,]+|[\s,;:]+$/g, '').replace(/\s+/g, ' ')).filter(Boolean);
}

const PAST = /\b(former|until|founder|founding|first|deceased|died|disputed|claimant|expelled|suspended|historical|elect)\b|[–-]\s*(19|20)\d\d\b|\b(19|20)\d\d\s*[–-]\s*(?:19|20)\d\d/i;
const NOT_NAME = /\b(vacant|vacancy|none|collective|leadership|committee|council|unknown|n\/a|tba|tbd|disputed|various|members?|party|movement|see|list|position|abolished|secretariat|presidium|board|bureau|coordinat\w*|assembly|coalition|alliance|office|general|secretary|president|chair\w*|leader|politician|minister|deputy|vice|spokes\w*|interim|acting|incumbent|and others|et al)\b/i;
const NAME = /^\p{Lu}[\p{L}\p{M}’'‘ʼ`.-]*(?: (?:[\p{L}\p{M}’'‘ʼ`.\-“”"]+)){0,6}$/u;

// Names in one leadership or founder field, or null if any part of it cannot be read with confidence.
export function readNames(value, limit, past = PAST) {
  const names = [];
  for (const line of lines(value)) {
    if (/^\([^()]*\)$/.test(line)) {
      if (past?.test(line)) names.pop();
      continue;
    }
    for (const part of line.split(/\s*(?:,|;| and | & |\/)\s*(?![^()]*\))/)) {
      const notes = [...part.matchAll(/\(([^()]*)\)/g)].map(match => match[1]).join(' ');
      if (past?.test(notes)) continue;
      const name = part.replace(/\([^()]*\)/g, '').replace(/\s+/g, ' ').trim();
      if (!name) continue;
      if (NOT_NAME.test(name) || !NAME.test(name) || name.length < 3 || name.length > 45) return null;
      names.push(/\b(acting|interim)\b/i.test(notes) ? name + ' (acting)' : name);
    }
  }
  const found = unique(names);
  return found.length && found.length <= limit ? found : null;
}

const TITLE = /^(?:(?:national|federal|party|general|executive|political|co-?|first|acting|interim|state) ?)*-?(leaders?|president|chair(?:man|woman|person)?s?|secretary(?:[- ]general)?|spokes(?:person|people|man|woman)s?|convenors?|coordinators?|general secretary|head)$/i;
const RANK = [/leader/i, /president|chair|head/i, /secretary/i, /spokes|conven|coord/i];

export function readLeader(box) {
  if (box.leader) {
    const names = readNames(box.leader, 4);
    return names ? names.join(', ') : null;
  }
  const posts = [];
  for (let i = 1; i <= 8; i++) {
    const title = lines(box[`leader${i}_title`] ?? '').join(' ').replace(/^founder and | and founder$|\(s\)$/i, '');
    if (box[`leader${i}_name`] && TITLE.test(title)) posts.push([title, box[`leader${i}_name`]]);
  }
  for (const [key, title] of [['president', 'President'], ['chairperson', 'Chairperson'], ['chairman', 'Chairperson'],
    ['general_secretary', 'General Secretary'], ['secretary_general', 'Secretary-General'], ['first_secretary', 'First Secretary'],
    ['secretary', 'Secretary'], ['spokesperson', 'Spokesperson']]) if (box[key]) posts.push([title, box[key]]);
  for (const rank of RANK) for (const [title, value] of posts) {
    if (!rank.test(title)) continue;
    const names = readNames(value, 4);
    if (names) return names.join(', ') + (/leader/i.test(title) ? '' : ` (${title.toLowerCase()})`);
  }
  return null;
}

const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });
const countries = new Set(['UK', 'U.K.', 'US', 'U.S.', 'USA', 'England', 'Scotland', 'Wales', 'Northern Ireland', 'Republic of Ireland',
  'Turkey', 'Czech Republic', 'Ivory Coast', 'Republic of the Congo', 'Democratic Republic of the Congo', 'Burma', 'Myanmar', 'Macedonia',
  'Hong Kong SAR', 'East Timor', 'Swaziland', 'Cape Verde', 'Taiwan', 'Republic of China', 'State of Palestine', 'Palestine', 'Kosovo', 'The Netherlands', 'The Bahamas', 'The Gambia']);
for (let a = 65; a < 91; a++) for (let b = 65; b < 91; b++) {
  const code = String.fromCharCode(a, b);
  try { const name = regionNames.of(code); if (name !== code) countries.add(name); } catch { /* not a region code */ }
}
const geography = readData('geography');
const areas = new Set();
(function walk(node, inside) {
  if (Array.isArray(node)) node.forEach(child => walk(child, inside));
  else if (node && typeof node === 'object') {
    if (inside && typeof node.name === 'string') areas.add(node.name.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase());
    for (const [key, child] of Object.entries(node)) if (typeof child === 'object') walk(child, inside || /regions|units|subdivisions/.test(key));
  }
})(geography.countries, false);
const isArea = name => areas.has(name.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase())
  || /\b(province|state|region|county|district|governorate|voivodeship|oblast|canton|department|prefecture|municipality|parish|island|division)\b/i.test(name);
const ADDRESS = /\d|\b(street|st|road|rd|avenue|ave|av|boulevard|blvd|lane|square|floor|building|house|tower|block|suite|plaza|box|room|via|rue|calle|rua|strasse|ulica|ul|utca|place|corner|centre|center|headquarters|office|palace|hall|jalan|marg|sector|plot|km|avenida|carrer|piazza|viale|corso|park|court|complex|drive|highway|way|hotel|former|formerly|until|since|virtual|online|none|various|nagar|colony|bhavan|bhawan|quarter|neighbou?rhood|village|estate)\b|(?:stra(?:ß|ss)e|gatan|gata|gade|vej|veien|laan|straat|gasse|platz|katu|tänav|iela)\b/i;

// The city of a headquarters address: the last named place that is not a street, region or country.
export function readCity(value) {
  if (/\n\s*\*|<br[^>]*>[\s\S]*<br/i.test(value) && (value.match(/\[\[/g) ?? []).length > 4) return null;
  const linked = [...value.matchAll(/\[\[(?!File|Image)(?:[^\]|]*\|)?([^\]]*)\]\]/gi)].map(match => match[1]);
  const read = parts => {
    const places = parts.map(part => part.replace(/\([^()]*\)/g, '').replace(/^\s*(?:[A-Z]{1,2}-)?[\d-]{4,}\s+|\s+[\d-]{4,}\s*$/g, '').replace(/\s+/g, ' ').trim())
      .filter(part => part.length > 1 && part.length < 32 && /^[\p{Lu}'‘ʻ][\p{L}\p{M}’'‘ʻ. -]*$/u.test(part) && !ADDRESS.test(part) && !/^(?:[A-Z]{1,3}|D\.?C\.?)$/.test(part));
    const cities = places.filter(part => !countries.has(part));
    return cities.filter(part => !isArea(part)).at(-1) ?? (cities.length === 1 ? cities[0] : null);
  };
  return read(linked.flatMap(part => part.split(','))) ?? read(lines(value).flatMap(line => line.split(',')));
}

function readMembership(box, revised) {
  if (!box.membership) return null;
  const text = lines(box.membership).join(' ');
  const year = (lines(box.membership_year ?? '').join(' ').match(/\b(?:19|20)\d\d\b/) ?? text.match(/\((?:[^()]*\b)?((?:19|20)\d\d)[^()]*\)/)?.slice(1))?.[0];
  const numbers = text.replace(/\([^()]*\)/g, '').match(/\d[\d,.\u202f ]*\d|\d/g) ?? [];
  if (!year || +year <= 2020 || +year > +revised.slice(0, 4) || numbers.length !== 1 || /million|lakh|crore|thousand|households|claim|less|under|<|over|more|\+/i.test(text)) return null;
  if (!/^\d{1,3}(?:[,. \u202f]\d{3})*$|^\d+$/.test(numbers[0].trim())) return null;
  const count = +numbers[0].replace(/\D/g, '');
  return count >= 2 && count < 1.2e8 && !(count >= 1900 && count <= 2027 && !/,/.test(numbers[0])) ? { count, date: year } : null;
}

function readFounded(value, revised) {
  const text = lines(value).join(' ');
  const template = value.match(/\{\{\s*(?:start date(?: and age)?|date)\s*((?:\|[^{}]*)?)\}\}/i)?.[1].split('|').filter(part => /^\s*\d+\s*$/.test(part)).map(part => part.trim());
  if (template?.length && +template[0] > 1700) return template.slice(0, 3).map((part, i) => i ? part.padStart(2, '0') : part).join('-');
  const years = unique(text.match(/\b(?:1[789]|20)\d\d\b/g) ?? []);
  if (years.length !== 1 || +years[0] > +revised.slice(0, 4)) return null;
  const full = text.match(/\b(\d{1,2}) (January|February|March|April|May|June|July|August|September|October|November|December) (\d{4})\b/)
    ?? text.match(/\b(January|February|March|April|May|June|July|August|September|October|November|December) (\d{1,2}), (\d{4})\b/);
  if (!full) return years[0];
  const [day, month] = /\d/.test(full[1]) ? [full[1], full[2]] : [full[2], full[1]];
  return `${full[3]}-${String(new Date(`${month} 1, 2000`).getMonth() + 1).padStart(2, '0')}-${day.padStart(2, '0')}`;
}

const POSITIONS = new Map([['far-left', 'far-left'], ['left-wing', 'left'], ['centre-left', 'centre-left'], ['centre', 'centre'], ['centrism', 'centre'],
  ['centre-right', 'centre-right'], ['right-wing', 'right'], ['far-right', 'far-right'], ['big tent', 'big tent'], ['syncretic', 'syncretic']]);
function readPosition(value) {
  if (/faction|historical|former|until|minorit|\b(19|20)\d\d\b/i.test(value)) return null;
  const found = lines(value).map(line => line.replace(/\([^()]*\)/g, '').replace(/ politics$/i, '').replace(/center/gi, 'centre').trim().toLowerCase());
  return found.length === 1 ? POSITIONS.get(found[0]) ?? null : null;
}

// Names of parties a record split from, replaced or gave way to.
function readParties(value) {
  if (/faction|elements/i.test(value)) return null;
  const names = lines(value).map(line => line.replace(/\([^()]*\)/g, '').replace(/\s+/g, ' ').trim()).filter(Boolean);
  return names.length && names.length <= 4 && names.every(name => /^[\p{Lu}\d'‘]/u.test(name) && name.length > 2 && name.length < 70 && !/\bparties\b|, |independents?$/i.test(name)) ? unique(names) : null;
}

export function readDetails(page) {
  const box = readInfobox(page.text ?? '');
  if (!box) return null;
  const details = {
    leader: readLeader(box),
    headquarters: box.headquarters ? list(readCity(box.headquarters)) : [],
    founders: box.founder || box.founders ? readNames(box.founder ?? box.founders, 8, null) ?? [] : [],
    founded: box.founded || box.foundation ? readFounded(box.founded ?? box.foundation, page.timestamp) : null,
    // Check citations before stripping markup. Some infoboxes use voter rolls.
    membership: /\|\s*membership\s*=[^\n]*(?:voter (?:registration|totals|stats)|registered voters|disputed)/i.test(page.text)
      ? null : readMembership(box, page.timestamp),
    position: box.political_position || box.position ? readPosition(box.political_position ?? box.position) : null,
    splitFrom: box.split_from ? readParties(box.split_from) : null,
    predecessors: box.predecessor ? readParties(box.predecessor) : null,
  };
  const ended = box.dissolved || box.dissolution || box.merged_into;
  return { details, ended: ended ? lines(ended).join(' ') : '' };
}

function articleTitle(party) {
  const url = list(party.wikipedia).find(link => /\/\/en\.wikipedia\.org\/wiki\//.test(link));
  if (!url || url.includes('#')) return null;
  try { return decodeURIComponent(new URL(url).pathname.replace('/wiki/', '')).replaceAll('_', ' '); } catch { return null; }
}

if (import.meta.main) {
  if (!existsSync(CACHE)) throw new Error(`${CACHE} is missing.`);
  const pages = readJsonSync(CACHE);
  const parties = [...catalog.parties.values()];
  // Several records can share an article about a wider party; its infobox describes only one of them.
  const uses = new Map();
  for (const party of parties) {
    const page = pages[articleTitle(party)];
    if (page?.title) uses.set(page.title, (uses.get(page.title) ?? 0) + 1);
  }
  const updates = new Map(), counts = {}, ended = [];
  for (const party of parties) {
    const page = pages[articleTitle(party)];
    if (party.status !== 'active' || !page?.title || uses.get(page.title) > 1) continue;
    const found = readDetails(page);
    if (!found) continue;
    // An article about an ended party cannot describe an active one.
    if (found.ended) { ended.push([party.id, found.ended]); continue; }
    const fill = Object.fromEntries(Object.entries(found.details).filter(([key, value]) =>
      list(value).length && (!list(party[key]).length || (key === 'membership' && value.date > party.membership.date))
      && !(key === 'leader' && party.listLeader)
      && !(key === 'splitFrom' && party.predecessors) && !(key === 'predecessors' && party.splitFrom)));
    if (!Object.keys(fill).length) continue;
    for (const key of Object.keys(fill)) counts[key] = (counts[key] ?? 0) + 1;
    if (fill.leader) fill.leaderAsOf = page.timestamp.slice(0, 10);
    updates.set(party.id, { fill, page });
  }
  console.log(`${updates.size} records:`, counts);
  if (process.argv.includes('--report')) for (const [id, { fill }] of updates) console.log(id, JSON.stringify(fill));
  if (process.argv.includes('--ended')) for (const row of ended) console.log(...row);
  if (process.argv.includes('--write')) {
    const checkedAt = new Date().toISOString().slice(0, 10);
    for (const file of partyFiles) {
      const path = `data/${file}.json`, data = readJsonSync(path);
      let changed = false;
      for (const row of data.parties ?? data) {
        const update = !row.supplementOf && updates.get(row.id);
        if (!update) continue;
        Object.assign(row, update.fill);
        row.sources = [...list(row.sources), { label: `${update.page.title} · Wikipedia infobox`, url: `https://en.wikipedia.org/w/index.php?oldid=${update.page.revid}`, checkedAt }];
        updates.delete(row.id);
        changed = true;
      }
      if (changed) writeFileSync(path, JSON.stringify(data, null, 2) + '\n');
    }
    if (updates.size) console.log('No editable row:', [...updates.keys()].join(', '));
  }
}
