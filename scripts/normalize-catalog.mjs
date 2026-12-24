import { readFileSync, writeFileSync } from 'node:fs';
import { completeIdeologies } from '../web/ideologies.js';

export const partyFiles = ['parties', 'territory-parties', 'north-america-parties', 'world-parties', 'curated-left', 'listed-parties', 'affiliate-parties'];
// One word for each state. Operating: active, banned, exiled, underground.
// Ended: inactive, defunct, merged. Not established: uncertain, unverified.
const statuses = {
  dissolved: 'defunct', historical: 'defunct', 'banned/exiled': 'banned',
  parliamentary: 'active', 'extra-parliamentary': 'unverified',
};
const endedStatuses = new Set(['inactive', 'defunct', 'merged']);
const roles = {
  'extra-parliamentary': 'extraparliamentary', 'parliamentary-support': 'support', 'junior-government': 'government',
};

const unique = values => [...new Set(values)];
const dateOnly = value => typeof value === 'string' ? value.replace(/^(\d{4}-\d{2}-\d{2})T[\d:.]+(Z|[+-]\d{2}:\d{2})$/, '$1') : value;
const wikiHost = /^https?:\/\/[a-z\d-]+\.wikipedia\.org\//i;

// Normalize editable profiles only. Leave snapshots and nested evidence intact.
export function normalizeProfile(row) {
  const p = { ...row };
  for (const [key, value] of Object.entries(p)) {
    if (value == null || value === '') delete p[key];
  }
  if (p.abbreviation) p.abbreviation = p.abbreviation.trim();
  if (p.position) p.position = p.position.trim().toLowerCase().replace(/\b(left|right)-wing\b/g, '$1');
  if (p.status === 'extra-parliamentary') p.governmentRole ??= 'extraparliamentary';
  if (p.status) p.status = statuses[p.status] ?? p.status;
  if (p.governmentRole) p.governmentRole = roles[p.governmentRole] ?? p.governmentRole;
  if (p.governmentRole === 'extraparliamentary' && endedStatuses.has(p.status)) delete p.governmentRole;
  if (p.organizationType) p.organizationType = p.organizationType.replace(/^political party\b( in .*)?$/i, 'political party');
  if (p.verifiedAt) p.verifiedAt = dateOnly(p.verifiedAt);
  if (p.founded != null) p.founded = String(p.founded).replace(/^\+(\d{4})-00-00T00:00:00Z$/, '$1');
  if (p.color && /^#[\da-f]{6}$/i.test(p.color)) p.color = p.color.toUpperCase();
  if (p.secondaryColors) p.secondaryColors = unique(p.secondaryColors.map(value =>
    /^#[\da-f]{6}$/i.test(value) ? value.toUpperCase() : value.replace(/^(red|blue|white|yellow)$/, s => s[0].toUpperCase() + s.slice(1))));
  if (p.ideologies) p.ideologies = completeIdeologies(p.ideologies);
  // A later row can override the display name during catalog merging.
  if (p.aliases) p.aliases = unique(p.aliases);
  if (p.sources) p.sources = p.sources.map(source => typeof source === 'string' ? { url: source }
    : source.checkedAt ? { ...source, checkedAt: dateOnly(source.checkedAt) } : source);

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

function save(name, before, after) {
  const changed = Object.keys(after).filter(key => JSON.stringify(before[key]) !== JSON.stringify(after[key])).length;
  if (changed) writeFileSync('data/' + name + '.json', JSON.stringify(after, null, 2) + '\n');
  console.log(name, changed);
}

if (import.meta.main) {
  const read = name => JSON.parse(readFileSync('data/' + name + '.json', 'utf8'));
  for (const name of [...partyFiles, 'transnational-parties']) {
    const rows = read(name);
    save(name, rows, rows.map(normalizeProfile));
  }
  const snapshot = read('ruling-list');
  const profiles = Object.fromEntries(Object.entries(snapshot.profiles).map(([id, profile]) => [id, normalizeProfile(profile)]));
  const changed = JSON.stringify(profiles) !== JSON.stringify(snapshot.profiles);
  if (changed) writeFileSync('data/ruling-list.json', JSON.stringify({ ...snapshot, profiles }, null, 2) + '\n');
  console.log('ruling-list', changed ? 'updated' : 0);
}
