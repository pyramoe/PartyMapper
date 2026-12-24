import { normalizeSearch, partyTier } from './parties.js';
import { partySeats } from './autofill.js';

const list = value => Array.isArray(value) ? value : value ? [value] : [];

/** Precompute normalized names so that the whole catalog can be searched on each keystroke. */
export function partyIndex(parties) {
  return parties.map(party => ({
    party, seats: partySeats(party),
    names: [...new Set([party.abbreviation, party.englishAbbreviation, party.nativeName, party.englishName,
      party.transliteration, ...list(party.aliases), ...list(party.formerNames)]
      .filter(name => typeof name === 'string').map(normalizeSearch).filter(Boolean))],
  }));
}

export function nameScore(name, query) {
  if (name === query) return 4;
  if (name.startsWith(query)) return 3;
  if (name.includes(' ' + query)) return 2;
  const words = query.split(' ');
  return words.every(word => name.includes(word)) ? 1 : 0;
}

export function searchIndex(index, text, limit = 12) {
  const query = normalizeSearch(text);
  if (!query) return [];
  return index.map(entry => ({ ...entry, score: Math.max(0, ...entry.names.map(name => nameScore(name, query))) }))
    .filter(entry => entry.score)
    .sort((a, b) => b.score - a.score || partyTier(a.party) - partyTier(b.party) ||
      (b.party.status === 'active') - (a.party.status === 'active') ||
      b.seats - a.seats || String(a.party.nativeName).localeCompare(String(b.party.nativeName)))
    .slice(0, limit).map(entry => entry.party);
}
