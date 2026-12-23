import { readFileSync, writeFileSync } from 'node:fs';
import { completeIdeologies } from '../web/ideologies.js';

export const partyFiles = ['parties', 'territory-parties', 'north-america-parties', 'world-parties', 'curated-left', 'affiliate-parties'];
const tags = new Map([
  ['Marxism-Leninism', 'Marxism–Leninism'],
  ['Marxism-Leninism-Maoism', 'Marxism–Leninism–Maoism'],
  ['Soft euroscepticism', 'Soft Euroscepticism'],
  ['National Democracy', 'National democracy'],
  ['Pan-slavism', 'Pan-Slavism'],
  ['Turkish-Islamic synthesis', 'Turkish–Islamic synthesis'],
  ['Black Nationalism', 'Black nationalism'],
]);

const unique = values => [...new Set(values)];
const wikiHost = /^https?:\/\/[a-z\d-]+\.wikipedia\.org\//i;

// Normalize editable profiles only. Leave snapshots and nested evidence intact.
export function normalizeProfile(row) {
  const p = { ...row };
  for (const [key, value] of Object.entries(p)) {
    if (value == null || value === '') delete p[key];
  }
  if (p.abbreviation) p.abbreviation = p.abbreviation.trim();
  if (p.position) p.position = p.position.trim().toLowerCase().replace(/^(left|right)-wing$/, '$1');
  if (p.founded != null) p.founded = String(p.founded).replace(/^\+(\d{4})-00-00T00:00:00Z$/, '$1');
  if (p.color && /^#[\da-f]{6}$/i.test(p.color)) p.color = p.color.toUpperCase();
  if (p.secondaryColors) p.secondaryColors = unique(p.secondaryColors.map(value =>
    /^#[\da-f]{6}$/i.test(value) ? value.toUpperCase() : value.replace(/^(red|blue|white|yellow)$/, s => s[0].toUpperCase() + s.slice(1))));
  if (p.ideologies) p.ideologies = completeIdeologies(p.ideologies);
  // A later row can override the display name during catalog merging.
  if (p.aliases) p.aliases = unique(p.aliases);
  if (p.sources) p.sources = p.sources.map(source => typeof source === 'string' ? { url: source } : source);

  function retainReference(url) {
    p.sources ??= [];
    if (!p.sources.some(source => source.url === url)) p.sources.push({ url });
  }
  const links = typeof p.wikipedia === 'string' ? [p.wikipedia] : Object.values(p.wikipedia ?? {});
  // Language maps previously preferred English. Ordered lists keep their selected first link.
  if (p.wikipedia?.en) links.unshift(p.wikipedia.en);
  if (wikiHost.test(p.website)) {
    links.push(p.website);
    delete p.website;
  } else if (/\.pdf$/i.test(p.website)) {
    retainReference(p.website);
    delete p.website;
  }
  const articles = [];
  for (const url of unique(links)) {
    if (typeof url !== 'string') throw new Error('Unexpected Wikipedia entry for ' + p.id);
    if (wikiHost.test(url)) articles.push(url);
    else if (url) retainReference(url);
  }
  if (articles.length) p.wikipedia = articles;
  else delete p.wikipedia;
  if (p.members) p.members = p.members.map(member => typeof member === 'string' ? member : normalizeProfile(member));
  return p;
}

if (import.meta.main) {
  for (const name of [...partyFiles, 'transnational-parties']) {
    const path = 'data/' + name + '.json';
    const rows = JSON.parse(readFileSync(path, 'utf8'));
    const normalized = rows.map(normalizeProfile);
    const changed = rows.filter((row, i) => JSON.stringify(row) !== JSON.stringify(normalized[i])).length;
    if (changed) writeFileSync(path, JSON.stringify(normalized, null, 2) + '\n');
    console.log(name, changed);
  }
}
