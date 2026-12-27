import { formatAffiliation, latestResult } from './parties.js';
import { ideologiesOf } from './ideologies.js';
import { preferredLogo } from './logo-style.js';
import { isNationalChamber, partySeats } from './autofill.js';
import { currentChambers } from './affiliations.js';

const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });
export const fold = value => String(value ?? '').normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().trim();
export const display = value => Array.isArray(value) ? value.map(display).filter(Boolean).join(' · ')
  : value && typeof value === 'object' ? JSON.stringify(value) : String(value ?? '');
const empty = value => value == null || value === '' || Array.isArray(value) && !value.length;
const numeric = value => !empty(value) && Number.isFinite(Number(value));
export const operators = {
  contains: 'contains', excludes: 'does not contain', equals: 'equals', differs: 'is not',
  starts: 'starts with', ends: 'ends with', gt: '>', min: '≥', lt: '<', max: '≤',
  blank: 'is empty', filled: 'has a value',
};

export function matches(value, op, needle) {
  if (op === 'blank') return empty(value);
  if (op === 'filled') return !empty(value);
  if (!needle) return true;
  if (op === 'excludes') return !matches(value, 'contains', needle);
  if (op === 'differs') return !matches(value, 'equals', needle);
  if (Array.isArray(value)) return value.some(item => matches(item, op, needle));
  if (empty(value)) return false;
  const text = fold(display(value));
  switch (op) {
    case 'contains': return text.includes(needle);
    case 'starts': return text.startsWith(needle);
    case 'ends': return text.endsWith(needle);
    case 'equals': return text === needle;
    default: {
      if (numeric(text) !== numeric(needle)) return false;
      const diff = numeric(text) ? Number(text) - Number(needle) : collator.compare(text, needle);
      return { gt: diff > 0, min: diff >= 0, lt: diff < 0, max: diff <= 0 }[op];
    }
  }
}

export function queryRows(rows, columns, { filters, any, sorts, query }) {
  const tests = filters.filter(f => ['blank', 'filled'].includes(f.op) || f.value.trim()).map(f => {
    const needle = fold(f.value);
    return row => matches(columns.get(f.key).get(row), f.op, needle);
  });
  const terms = fold(query).split(/\s+/).filter(Boolean);
  const found = rows.filter(row => {
    if (tests.length && !(any ? tests.some(test => test(row)) : tests.every(test => test(row)))) return false;
    if (!terms.length) return true;
    row.search ??= fold(row.searchText?.() ?? JSON.stringify(row.raw));
    return terms.every(term => row.search.includes(term));
  });
  for (const { key } of sorts) {
    const column = columns.get(key);
    for (const row of found) {
      row.order ??= new Map();
      if (row.order.has(key)) continue;
      const value = column.get(row);
      row.order.set(key, empty(value) ? null : display(value));
    }
  }
  if (sorts.length) found.sort((a, b) => {
    for (const { key, desc } of sorts) {
      const x = a.order.get(key), y = b.order.get(key);
      if (x === y) continue;
      if (x === null || y === null) return x === null ? 1 : -1;
      const diff = numeric(x) && numeric(y) ? Number(x) - Number(y) : collator.compare(x, y);
      if (diff) return desc ? -diff : diff;
    }
    return 0;
  });
  return found;
}

const humanize = key => key.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, c => c.toUpperCase());
const field = (label, get, width = 168) => ({ label, get, width });

// Discover sparse fields across the entire collection, including properties of list entries.
export function schema(rows, computed = {}) {
  const columns = new Map(Object.entries(computed));
  const keys = new Map();
  for (const { raw } of rows) {
    for (const [key, value] of Object.entries(raw)) {
      if (!keys.has(key)) keys.set(key, new Set());
      for (const item of Array.isArray(value) ? value : [value]) {
        if (item && typeof item === 'object' && !Array.isArray(item)) {
          for (const sub of Object.keys(item)) keys.get(key).add(sub);
        }
      }
    }
  }
  for (const key of [...keys.keys()].sort()) {
    columns.set(key, field(humanize(key), row => Object.hasOwn(row.raw, key) ? row.raw[key] : undefined));
    for (const sub of [...keys.get(key)].sort()) {
      columns.set(key + '.' + sub, field(humanize(key) + ' / ' + humanize(sub), ({ raw }) => {
        const value = raw[key];
        return Array.isArray(value) ? value.flatMap(item => item?.[sub] ?? []) : value?.[sub];
      }, 210));
    }
  }
  return columns;
}

export function partyTable(parties, { territories, chambers, favorites, canonical }) {
  const seats = new Map();
  for (const chamber of currentChambers(chambers)) {
    if (!['lower', 'single'].includes(chamber.level) || chamber.region) continue;
    for (const group of chamber.groups) {
      if (!group.party || !Number.isFinite(group.seats)) continue;
      const id = canonical(group.party);
      seats.set(id, (seats.get(id) ?? 0) + group.seats);
    }
  }
  const rows = parties.map(raw => {
    const country = territories.get(raw.country)?.name ?? raw.country;
    const result = latestResult(raw);
    const count = seats.get(raw.id) ?? (partySeats(raw) || raw.parliamentaryRepresentation?.find(r => isNationalChamber(r) && r.seats === 0)?.seats);
    const affiliations = formatAffiliation(raw);
    return { raw, result, country, count, affiliations,
      searchText: () => [country, raw.country, raw.id, raw.nativeName, raw.englishName, raw.abbreviation,
        raw.englishAbbreviation, raw.aliases, raw.formerNames, raw.qid, raw.position, raw.status,
        ideologiesOf(raw), affiliations].map(display).join(' ') };
  });
  const columns = schema(rows, {
    $logo: field('Logo', r => preferredLogo(r.raw) ? 'Logo' : 'Monogram', 82),
    $name: field('Party', r => r.raw.nativeName || r.raw.englishName || r.raw.id, 272),
    $country: field('Country', r => r.country, 156),
    $ideology: field('Ideologies', r => ideologiesOf(r.raw), 215),
    $affiliation: field('Affiliations', r => r.affiliations, 206),
    $seats: field('Seats', r => r.count, 90),
    $vote: field('Vote %', r => r.result?.voteShare, 98),
    $status: field('Status', r => r.raw.archived ? 'archived' : r.raw.status, 130),
    $date: field('Election date', r => r.result?.date),
    $election: field('Election', r => r.result?.election),
    $won: field('Seats won', r => r.result?.seats),
    $favorite: field('Favorite', r => favorites.has(r.raw.id) ? 'Yes' : 'No'),
    $regions: field('Region names', r => r.raw.regions?.map(id => territories.get(id)?.name ?? id)),
  });
  for (const key of ['country','logo','status','ideologies']) {
    if (columns.has(key)) columns.get(key).label += ' (stored)';
  }
  return { rows, columns, defaults: [...columns.keys()].slice(0, 8) };
}

export function records(data, { artwork = false } = {}) {
  const rows = (Array.isArray(data) ? data : Object.entries(data ?? {}).map(([recordKey, value]) =>
    value && typeof value === 'object' && !Array.isArray(value) ? { recordKey, ...value } : { recordKey, value }))
    .map(raw => ({ raw }));
  const columns = schema(rows, artwork ? {
    $logo: field('Artwork', r => preferredLogo(r.raw) ? 'Image' : 'Monogram', 82),
  } : {});
  const keys = [...columns.keys()].filter(k => !k.includes('.'));
  const priority = ['recordKey','id','name','nativeName','englishName','abbreviation','country','party','chamber','status','seats','date','voteShare'];
  return { rows, columns, defaults: [...new Set([...priority.filter(k => columns.has(k)), ...keys])].slice(0, 7) };
}
