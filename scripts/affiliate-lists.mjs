// Wikitext readers shared by the affiliate fetch and build steps.
import { readFile } from 'node:fs/promises';

export const cache = 'data/reference-cache/affiliates/';
export const pageFile = page => cache + encodeURIComponent(page.split('#')[0]).replaceAll('*', '%2A') + '.json';
const pagesRead = new Map();
export function readPage(page) {
  const file = pageFile(page);
  if (!pagesRead.has(file)) pagesRead.set(file, readFile(file, 'utf8').then(JSON.parse).then(row => ({ ...row, text: clean(row.text) })).catch(() => null));
  return pagesRead.get(file);
}

const clean = text => text.replace(/<!--[\s\S]*?-->/g, '').replace(/<ref[^>]*\/>/g, '').replace(/<ref[\s\S]*?<\/ref>/g, '');
const escape = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function section(text, heading, from = 0) {
  const match = new RegExp(`^(=+)\\s*${escape(heading)}\\s*\\1\\s*$`, 'm').exec(text.slice(from));
  if (!match) return null;
  const start = from + match.index + match[0].length;
  const end = new RegExp(`^={2,${match[1].length}}[^=]`, 'm').exec(text.slice(start));
  return text.slice(start, end ? start + end.index : undefined);
}

const cap = title => title.charAt(0).toUpperCase() + title.slice(1);
const linkPattern = /\[\[(?!(?:File|Image|Fichier|Archivo|Imagem|Datei|Category):)([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]*))?\]\]|\{\{(?:[Ss]ortname|TriNom)\|([^{}]*)\}\}/g;
// Every person or article a piece of wikitext links to, in reading order.
export function linksOf(text) {
  return [...text.matchAll(linkPattern)].flatMap(match => {
    if (match[1]) return [{ title: cap(match[1].replaceAll('_', ' ').trim()), label: (match[2] || match[1]).replaceAll("'''", '').trim() }];
    const parts = match[3].split('|').map(part => part.replaceAll("'''", '').trim());
    const plain = parts.filter(part => !/^(dab|sort|nolink|nowrap)=/.test(part));
    if (parts.some(part => /^nolink=1/.test(part)) || plain.length < 2) return [];
    const label = `${plain[0]} ${plain[1]}`, dab = parts.find(part => part.startsWith('dab='))?.slice(4);
    return [{ title: cap(plain[2] || (dab ? `${label} (${dab})` : label)), label }];
  });
}
export const rows = text => text.split(/\n\|-/).slice(1);
export const entries = text => text.split(/\n(?:\|-|[*#])/).slice(1);

const HOUSE = 'en:List of current members of the United States House of Representatives';
const SENATE = 'en:List of current United States senators';
const COMMONS = 'en:List of MPs elected in the 2024 United Kingdom general election';
const AU_HOUSE = 'en:Members of the Australian House of Representatives, 2025–2028';
const AU_SENATE = 'en:Members of the Australian Senate, 2025–2028';
const DAIL = 'en:34th Dáil';
const FR = 'fr:Liste des députés de la XVIIe législature de la Cinquième République';
const ES = 'es:Anexo:Diputados de la XV legislatura de España';
const BR = 'pt:Lista de deputados federais do Brasil da 57.ª legislatura';
export const rosterPages = [HOUSE, SENATE, COMMONS, AU_HOUSE, AU_SENATE, DAIL, FR, ES, BR];

const cells = row => {
  const flat = [];
  let depth = 0, cell = '';
  for (let i = 0; i < row.length; i++) {
    const two = row.slice(i, i + 2);
    if (two === '{{' || two === '[[') { depth++; cell += two; i++; continue; }
    if (two === '}}' || two === ']]') { depth--; cell += two; i++; continue; }
    if (depth <= 0 && (two === '||' || two === '!!')) { flat.push(cell); cell = ''; i++; continue; }
    if (depth <= 0 && row[i] === '\n' && /[|!]/.test(row[i + 1] ?? '')) { flat.push(cell); cell = ''; i++; continue; }
    cell += row[i];
  }
  flat.push(cell);
  return flat.slice(1).map(value => value.replace(/^\s*(?:[a-z-]+\s*=\s*(?:"[^"]*"|[^\s|"]+)\s*)+\|(?!\|)/i, '').trim());
};
const lead = text => linksOf(text)[0];
const partyLink = text => {
  const link = lead(text ?? '');
  return link ? { title: link.title, label: link.label } : { label: (text ?? '').replace(/\{\{[^{}]*\}\}|'''|<[^>]+>/g, '').trim() };
};

// Rows that show only a colour take the article most rows with that colour link to.
function fillFromCodes(people) {
  for (const field of ['party', 'group']) {
    const seen = {};
    for (const { [field]: value } of people) if (value.title) (seen[value.code] ??= []).push(value);
    for (const person of people) {
      if (person[field].title || !seen[person[field].code]) continue;
      const options = seen[person[field].code], count = title => options.filter(item => item.title === title).length;
      person[field] = options.reduce((best, item) => count(item.title) > count(best.title) ? item : best);
    }
  }
  return people;
}

export async function readRosters() {
  const out = [];
  const add = (chamber, page, people) => out.push({ chamber, lang: page.lang, source: `https://${page.lang}.wikipedia.org/w/index.php?oldid=${page.revid}`, checkedAt: page.fetchedAt, people });

  const house = await readPage(HOUSE);
  if (house) add('us:house-of-representatives', house, ['List of representatives', 'List of delegates'].flatMap(heading => entries(section(house.text, heading) ?? '').flatMap(row => {
    const seat = /\{\{ushr\|([A-Z]{2})\|(\w+)/i.exec(row), person = seat && lead(row.slice(row.indexOf("'''")));
    const party = /\|\s*(?:\[\[[^\]|]*\|)?(Republican|Democratic|Independent|New Progressive|Popular Democratic)\b/.exec(row.slice(row.indexOf("'''")));
    return person && row.includes("'''") && !/Vacant/.test(row.slice(0, 300)) ? [{ ...person, seat: `${seat[1]}-${/^\d+$/.test(seat[2]) ? seat[2] : 'AL'}`, party: { label: party?.[1] ?? '' }, ...(heading.endsWith('delegates') && { nonVoting: true }) }] : [];
  })));
  const senate = await readPage(SENATE);
  if (senate) {
    let state = '';
    add('us:senate', senate, entries(section(senate.text, 'List of senators') ?? '').flatMap(row => {
      state = /List of United States senators from [^|\]]+\|([^\]]+)\]\]/.exec(row)?.[1] ?? state;
      const person = lead(/\n!([^\n]*)/.exec(row)?.[1] ?? '');
      const party = /\|\[\[[^\]|]*\|(Republican|Democratic|Independent)|\|\s*(Independent)/.exec(row);
      return person ? [{ ...person, seat: state, party: { label: party?.[1] ?? party?.[2] ?? '' } }] : [];
    }));
  }
  const commons = await readPage(COMMONS);
  if (commons) {
    const people = new Map();
    for (const row of entries(section(commons.text, 'List of MPs elected') ?? '')) {
      const list = cells(row), at = list.findIndex(cell => cell.includes("'''"));
      const person = at > 0 && lead(list[at].slice(list[at].indexOf("'''")));
      if (person) people.set(lead(list[0])?.label, { ...person, seat: lead(list[0])?.label, party: partyLink(list.slice(at + 1).find(cell => lead(cell))) });
    }
    for (const row of entries(section(commons.text, 'By-elections') ?? '')) {
      const list = cells(row), at = list.findIndex(cell => cell.includes("'''"));
      const person = at > 0 && lead(list[at].slice(list[at].indexOf("'''"))), seat = lead(list[0])?.label;
      const after = list.slice(at + 1).join('\n');
      const name = /\{\{Party name with colou?r\|([^}|]+)/.exec(after)?.[1] ?? lead(after)?.title;
      if (person) people.set(seat, { ...person, seat, party: { title: name, label: name } });
    }
    // The last change of label for each MP is the current one.
    let mover = '';
    for (const row of entries(section(commons.text, 'Defections, suspensions and resignations') ?? '')) {
      const labels = [...row.matchAll(/\{\{Party name with colou?r\|(?:rowspan=\d+\s*\|)?([^}|]+)/g)].map(match => match[1]);
      mover = /\{\{sortname/i.test(row) ? lead(row)?.title : mover;
      const person = [...people.values()].find(item => item.title === mover);
      if (person && labels.length > 1) person.party = { title: labels.at(-1), label: labels.at(-1) };
    }
    add('gb:house-of-commons', commons, [...people.values()]);
  }
  for (const [page, heading, chamber] of [[AU_HOUSE, 'Members', 'au:house-of-representatives'], [AU_SENATE, 'List of senators', 'au:senate']]) {
    const list = await readPage(page);
    if (list) add(chamber, list, entries(section(list.text, heading) ?? '').flatMap(row => {
      const person = lead(row.slice(row.indexOf("'''"))), party = /Australian politics\/name\|([^}|]+)/.exec(row)?.[1];
      const seat = chamber === 'au:senate' ? linksOf(row).at(-1)?.label : /\[\[Division of ([^\]|]+)/.exec(row)?.[1];
      return person && party && !/\u2013(?:2025|2026)\s*(?:\|\||\n|$)/.test(row.split('current')[1] ? '' : row) ? [{ ...person, seat, party: { label: cap(party) } }] : [];
    }));
  }
  const dail = await readPage(DAIL);
  if (dail) {
    let seat = '';
    add('ie:dail-eireann', dail, entries(section(dail.text, 'List of TDs') ?? '').flatMap(row => {
      if (!row.includes('data-sort-value=')) return [];
      const list = cells(row), at = cells('\n' + row.slice(0)).length && row.indexOf('data-sort-value=');
      seat = lead(row.slice(0, at))?.label ?? seat;
      const person = lead(row.slice(at)), after = row.slice(row.indexOf('background', at));
      return person && list.length ? [{ ...person, seat, party: row.indexOf('background', at) > 0 ? partyLink(after.slice(after.indexOf('\n'))) : { label: '' } }] : [];
    }));
  }
  const assemblee = await readPage(FR);
  if (assemblee) add('fr:national-assembly', assemblee, fillFromCodes(entries(assemblee.text).flatMap(row => {
    const list = cells(row), at = list.findIndex(cell => /\{\{TriNom/.test(cell));
    if (at < 0) return [];
    const mandate = list.findLast(cell => /\{\{[Dd]ate/.test(cell)) ?? '';
    if ((mandate.match(/\{\{[Dd]ate/g) ?? []).length > 1 || !/-\s*$|–\s*$/.test(mandate)) return [];
    const area = /\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/.exec(list[at + 1])?.[1], number = /\D(\d+)\s*\{\{/.exec(list[at + 1])?.[1];
    // Each party and group cell is followed by a colour cell carrying its code.
    const colors = list.flatMap((cell, index) => { const code = /couleurs\|([^}|]+)/.exec(cell)?.[1]; return code ? [{ code, index }] : []; });
    const read = position => {
      const color = colors[position], link = color && color.index - 1 > at + 4 && lead(list[color.index - 1]);
      return link ? { title: link.title, label: link.label, code: color.code } : { label: color?.code ?? '', code: color?.code };
    };
    return [{ ...lead(list[at]), seat: [area, number].filter(Boolean).join('-'), party: read(0), group: read(1) }];
  })));
  const cortes = await readPage(ES);
  if (cortes) add('es:congress-of-deputies', cortes, entries(cortes.text).flatMap(row => {
    const list = cells(row), place = list.findIndex(cell => /Circunscripción electoral/.test(cell));
    if (place < 3 || !lead(list[0])) return [];
    const person = lead(list[0]) ?? { label: list[0] };
    const [last, first] = person.label.split(',').map(part => part?.trim());
    return [{ title: person.title, label: first ? `${first} ${last}` : person.label, seat: lead(list[place])?.label, party: partyLink(list[place - 1]), group: { label: list[2].replace(/\{\{[^{}]*\}\}|<[^>]+>/g, '').split('(hasta')[0].trim() }, left: /^(?!Sustituye)[\s\S]*(?:Sustituid|Renunci|Baja)/i.test(list.at(-1)) }];
  }));
  const camara = await readPage(BR);
  if (camara) add('br:chamber-of-deputies', camara, [...camara.text.matchAll(/^===\s*\{\{BR-(\w\w)\}\}\s*===$/gm)].flatMap(match => entries(section(camara.text, `{{BR-${match[1]}}}`, match.index) ?? '').flatMap(row => {
    const [person, party] = linksOf(row);
    return person && party ? [{ ...person, seat: match[1], party }] : [];
  })));
  return out;
}

export async function memberSections(row) {
  const { members } = row, page = members && await readPage(members.page);
  if (!page || members.party) return [];
  const from = members.within ? Math.max(0, page.text.search(new RegExp(`^=+\\s*${escape(members.within)}\\s*=+\\s*$`, 'm'))) : 0;
  return members.headings.map(heading => heading === '*' ? page.text : section(page.text, heading, from)).filter(Boolean);
}

export async function linkTargets(sources) {
  const wanted = {};
  const add = (lang, title) => { if (title && title.length < 200) (wanted[lang] ??= new Set()).add(title); };
  for (const roster of await readRosters()) for (const person of roster.people) for (const title of [person.title, person.party?.title, person.group?.title]) add(roster.lang, title);
  for (const row of sources) {
    if (row.members) for (const text of await memberSections(row)) for (const link of linksOf(text)) add(row.members.page.split(':')[0], link.title);
    for (const named of row.named ?? []) add(named.page.split(':')[0], named.name);
  }
  return Object.fromEntries(Object.entries(wanted).map(([lang, set]) => [lang, [...set]]));
}
