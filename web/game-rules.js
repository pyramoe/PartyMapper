// The rules of the games, without any interface, so that tests can check them.
import { partySeats } from './autofill.js';
import { foundedYear, positionKey } from './party-colors.js';
import { preferredLogo } from './logo-style.js';
import { normalizeSearch, partyCanBeSelected } from './parties.js';
import { ideologiesOf } from './ideologies.js';

export const MYSTERY_TRIES = 8;
export const MAP_ROUNDS = 10;
const NEAR_KM = 1500;
const NEAR_YEARS = 10;
const SCALE = ['far-left', 'left', 'centre-left', 'centre', 'centre-right', 'right', 'far-right'];
const RAD = Math.PI / 180;

export const shuffle = (items, random = Math.random) => {
  const list = [...items];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
};

/** The player's own calendar day, as YYYY-MM-DD. */
export const dayKey = (date = new Date()) =>
  [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');

export const dayBefore = day => {
  const [year, month, date] = day.split('-').map(Number);
  return dayKey(new Date(year, month - 1, date - 1));
};

function hash(text) {
  let value = 2166136261;
  for (let i = 0; i < text.length; i++) value = Math.imul(value ^ text.charCodeAt(i), 16777619);
  value = Math.imul(value ^ value >>> 16, 2246822507);
  value = Math.imul(value ^ value >>> 13, 3266489909);
  return (value ^ value >>> 16) >>> 0;
}

/** Everyone gets the same party on one day. Adding a party to the pool rarely changes the choice. */
export function dailyPick(pool, day) {
  let best = null, lowest = Infinity;
  for (const party of pool) {
    const score = hash(day + party.id);
    if (score < lowest || score === lowest && party.id < best.id) [best, lowest] = [party, score];
  }
  return best;
}

const hasOwnLogo = party => preferredLogo(party) && !party.institutionalEmblem && !party.solidFlagAspect
  && !party.evidence?.startsWith('Shared political symbol');
const isNonpartisan = party => /non-?partisan|independent (politicians|candidates|members)/i.test(`${party.nativeName} ${party.englishName}`);

/** National parties with seats: any of them can be entered as a guess. */
export const guessPool = (parties, countries) => parties.filter(party =>
  party.status === 'active' && !party.custom && partyCanBeSelected(party) && countries.has(party.country) &&
  !party.regions?.length && !party.partOf && !isNonpartisan(party) && partySeats(party) > 0);

/** Well-known parties with a complete enough record to give every clue. */
export function mysteryPool(parties, countries) {
  const ranked = new Map();
  for (const party of guessPool(parties, countries)) {
    if (!ranked.has(party.country)) ranked.set(party.country, []);
    ranked.get(party.country).push(party);
  }
  return [...ranked.values()].flatMap(list => list.sort((a, b) => partySeats(b) - partySeats(a) || (a.id < b.id ? -1 : 1)).slice(0, 2))
    .filter(party => !party.coalition && partySeats(party) >= 15 && hasOwnLogo(party) && foundedYear(party)
      && positionKey(party.position) !== 'unclassified' && ideologiesOf(party).length);
}

export const quizPool = parties => parties.filter(party =>
  party.status === 'active' && partyCanBeSelected(party) && hasOwnLogo(party));

/** Whether a party's own name gives its country away, also as "Hungarian" for Hungary. */
export function namesCountry(party, country) {
  const words = normalizeSearch(country).split(' ');
  const long = words.filter(word => word.length >= 4);
  const stems = (long.length ? long : [words.join(' ')]).map(word => word.slice(0, 5));
  return [party.nativeName, party.englishName].some(value => stems.some(stem => normalizeSearch(value ?? '').includes(stem)));
}

/** Kilometers between two [longitude, latitude] points. */
export function distanceKm([lon1, lat1], [lon2, lat2]) {
  const a = Math.sin((lat2 - lat1) * RAD / 2) ** 2
    + Math.cos(lat1 * RAD) * Math.cos(lat2 * RAD) * Math.sin((lon2 - lon1) * RAD / 2) ** 2;
  return Math.round(12742 * Math.asin(Math.min(1, Math.sqrt(a))));
}

/** An arrow for the direction on the map, taking the shorter way around the world. */
export function directionArrow([lon1, lat1], [lon2, lat2]) {
  const east = ((lon2 - lon1 + 540) % 360) - 180;
  const angle = Math.atan2(lat2 - lat1, east * Math.cos((lat1 + lat2) / 2 * RAD)) / RAD;
  return ['→', '↗', '↑', '↖', '←', '↙', '↓', '↘'][Math.round((angle + 360) / 45) % 8];
}

/** The five clues for one guess. `result` is hit, near or miss. `place` gives a country's name and label point. */
export function compareGuess(guess, answer, place) {
  const from = place(guess.country), to = place(answer.country);
  const km = guess.country === answer.country ? 0 : distanceKm(from.label, to.label);
  const clue = (label, value, note, result) => ({ label, value, note, result });
  const number = (label, a, b, near, up, down) => a === null
    ? clue(label, 'Unknown', '', 'miss')
    : clue(label, String(a), a === b ? 'Match' : a < b ? '↑ ' + up : '↓ ' + down, a === b ? 'hit' : near ? 'near' : 'miss');
  const position = positionKey(guess.position), target = positionKey(answer.position);
  const [here, there] = [SCALE.indexOf(position), SCALE.indexOf(target)];
  const onScale = here >= 0 && there >= 0;
  const year = foundedYear(guess), founded = foundedYear(answer);
  const seats = partySeats(guess), wanted = partySeats(answer);
  const wantedIdeologies = new Set(ideologiesOf(answer));
  const shared = ideologiesOf(guess).filter(item => wantedIdeologies.has(item));
  return [
    clue('Country', from.name, km ? `${km.toLocaleString('en')} km ${directionArrow(from.label, to.label)}` : 'Match', km === 0 ? 'hit' : km < NEAR_KM ? 'near' : 'miss'),
    clue('Position', position === 'unclassified' ? 'Unknown' : position.replace(/^./, letter => letter.toUpperCase()),
      position === target ? 'Match' : onScale ? here < there ? '→ further right' : '← further left' : 'No match',
      position === target ? 'hit' : onScale && Math.abs(here - there) === 1 ? 'near' : 'miss'),
    number('Founded', year, founded, Math.abs(year - founded) <= NEAR_YEARS, 'later', 'earlier'),
    number('Seats', seats, wanted, Math.abs(seats - wanted) <= wanted * 0.2, 'more', 'fewer'),
    clue('Ideologies', shared.length ? shared.length + ' shared' : 'None shared', shared.slice(0, 2).join(', '),
      shared.length === wantedIdeologies.size && shared.length === ideologiesOf(guess).length ? 'hit' : shared.length ? 'near' : 'miss'),
  ];
}

const SQUARES = { hit: '🟩', near: '🟨', miss: '⬜' };
export const shareText = (day, rows, won, link) => [
  `PartyMapper mystery party ${day}: ${won ? rows.length : 'X'}/${MYSTERY_TRIES}`,
  ...rows.map(row => row.map(({ result }) => SQUARES[result]).join('')), link,
].join('\n');

/** The streak after a finished day. A day without a win ends it. */
export const nextStreak = (record, day, won) =>
  won ? (record?.lastWon === dayBefore(day) ? record.streak ?? 0 : 0) + 1 : 0;

export const datedPool = parties => quizPool(parties).filter(party => partySeats(party) > 0 && foundedYear(party));

/** A party founded in another year than the one shown, so that every question has one answer. */
export function nextDated(pool, shown, seen = new Set(), random = Math.random) {
  const usable = pool.filter(party => party.id !== shown?.id && foundedYear(party) !== foundedYear(shown ?? {}));
  const fresh = usable.filter(party => !seen.has(party.id));
  const list = fresh.length ? fresh : usable;
  return list[Math.floor(random() * list.length)] ?? null;
}

/** Whether a country is large enough to tap on a map of the world. */
export function easyToTap(country) {
  return (country.paths ?? []).some(ring => {
    let [west, east, south, north] = [Infinity, -Infinity, Infinity, -Infinity];
    for (let i = 0; i < ring.length; i += 2) {
      west = Math.min(west, ring[i]); east = Math.max(east, ring[i]);
      south = Math.min(south, ring[i + 1]); north = Math.max(north, ring[i + 1]);
    }
    return east - west >= 1.5 && north - south >= 1.5;
  });
}

/** One party in each of up to ten different countries, never one that names its country. */
export function mapQuestions(parties, countries, random = Math.random) {
  const byCountry = new Map(countries.filter(easyToTap).map(country => [country.id, { country, parties: [] }]));
  for (const party of guessPool(parties, byCountry)) {
    const entry = byCountry.get(party.country);
    if (hasOwnLogo(party) && !namesCountry(party, entry.country.name)) entry.parties.push(party);
  }
  return shuffle([...byCountry.values()].filter(entry => entry.parties.length), random).slice(0, MAP_ROUNDS)
    .map(({ country, parties: list }) => {
      const largest = list.sort((a, b) => partySeats(b) - partySeats(a)).slice(0, 3);
      return { country, party: largest[Math.floor(random() * largest.length)] };
    });
}

/** 100 points for the right country, and up to 50 for a near one. */
export const mapPoints = km => km === 0 ? 100 : Math.max(0, Math.round(50 * (1 - km / 5000)));

/** What a timeline shows in one year: who exists by then, and who began that year. */
export function timelineAt(picks, year) {
  const dated = picks.filter(({ party }) => foundedYear(party));
  return {
    count: dated.filter(({ party }) => foundedYear(party) <= year).length,
    total: picks.length,
    undated: picks.length - dated.length,
    arrivals: dated.filter(({ party }) => foundedYear(party) === year),
  };
}
