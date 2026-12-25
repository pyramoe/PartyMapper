import assert from 'node:assert/strict';
import test from 'node:test';
import { appCatalog } from './app-catalog.mjs';
import { foundedYear } from '../web/party-colors.js';
import { compareGuess, dailyPick, datedPool, dayBefore, dayKey, directionArrow, distanceKm, guessPool, mapPoints, mapQuestions, mysteryPool, namesCountry, nextDated, nextStreak, shareText, timelineAt } from '../web/game-rules.js';

const { parties: catalog, geography } = appCatalog();
const parties = [...new Set(catalog.values())].filter(party => !party.mergedInto);
const countries = new Map(geography.countries.map(country => [country.id, country]));
const pool = mysteryPool(parties, countries);

test('the mystery party depends on the day and can always be guessed', () => {
  assert.ok(pool.length >= 150);
  const guessable = new Set(guessPool(parties, countries));
  assert.ok(pool.every(party => guessable.has(party) && foundedYear(party)));
  const pick = dailyPick(pool, '2026-12-24');
  assert.equal(dailyPick([...pool].reverse(), '2026-12-24'), pick);
  // Losing another party from the pool leaves the day's choice alone.
  const other = pool.find(party => party !== pick);
  assert.equal(dailyPick(pool.filter(party => party !== other), '2026-12-24'), pick);
  const month = new Set();
  for (let day = '2027-01-31'; day > '2026-12-31'; day = dayBefore(day)) month.add(dailyPick(pool, day).id);
  assert.ok(month.size >= 26, 'few repeats in a month');
});

test('days follow the local calendar', () => {
  assert.equal(dayKey(new Date(2026, 0, 5, 23, 59)), '2026-01-05');
  assert.equal(dayBefore('2027-01-01'), '2026-12-31');
  assert.equal(nextStreak({ lastWon: '2026-12-23', streak: 4 }, '2026-12-24', true), 5);
  assert.equal(nextStreak({ lastWon: '2026-12-22', streak: 4 }, '2026-12-24', true), 1);
  assert.equal(nextStreak({ lastWon: '2026-12-23', streak: 4 }, '2026-12-24', false), 0);
  assert.equal(nextStreak({}, '2026-12-24', true), 1);
});

test('clues compare a guess with the answer', () => {
  const place = id => countries.get(id);
  const party = (country, position, founded, seats, ideologies) => ({ country, position, founded, ideologies,
    parliamentaryRepresentation: [{ chamber: 'National parliament', seats }] });
  const answer = party('FR', 'centre-right', '1950', 100, ['Conservatism', 'Liberalism']);
  const same = compareGuess(answer, answer, place);
  assert.ok(same.every(clue => clue.result === 'hit'), JSON.stringify(same));
  const far = compareGuess(party('NZ', 'far-left', '1999', 10, ['Communism']), answer, place);
  assert.deepEqual(far.map(clue => clue.result), ['miss', 'miss', 'miss', 'miss', 'miss']);
  assert.match(far[1].note, /further right/);
  assert.match(far[2].note, /earlier/);
  assert.match(far[3].note, /more/);
  const near = compareGuess(party('DE', 'right', '1945', 110, ['Conservatism']), answer, place);
  assert.deepEqual(near.map(clue => clue.result), ['near', 'near', 'near', 'near', 'near']);
  assert.equal(compareGuess(party('DE', 'right', null, 110, []), answer, place)[2].value, 'Unknown');
  const text = shareText('2026-12-24', [far, same], true, 'https://example.org/');
  assert.equal(text, 'PartyMapper mystery party 2026-12-24: 2/8\n⬜⬜⬜⬜⬜\n🟩🟩🟩🟩🟩\nhttps://example.org/');
});

test('distances and directions take the short way around the world', () => {
  assert.ok(Math.abs(distanceKm([2.35, 48.86], [13.4, 52.52]) - 878) < 10);
  assert.equal(distanceKm([5, 5], [5, 5]), 0);
  assert.equal(directionArrow([178, -17], [-172, -17]), '→');
  assert.equal(directionArrow([-172, -17], [178, -17]), '←');
  assert.equal(directionArrow([0, 0], [0, 40]), '↑');
  assert.equal(mapPoints(0), 100);
  assert.equal(mapPoints(2500), 25);
  assert.equal(mapPoints(12000), 0);
});

test('older or newer never compares two parties of the same year', () => {
  const dated = datedPool(parties);
  let shown = nextDated(dated, null);
  for (let i = 0; i < 200; i++) {
    const next = nextDated(dated, shown);
    assert.notEqual(foundedYear(next), foundedYear(shown));
    shown = next;
  }
});

test('the map game asks about ten different countries without naming them', () => {
  for (let i = 0; i < 5; i++) {
    const questions = mapQuestions(parties, geography.countries);
    assert.equal(new Set(questions.map(({ country }) => country.id)).size, 10);
    for (const { country, party } of questions) {
      assert.equal(party.country, country.id);
      assert.ok(!namesCountry(party, country.name), party.nativeName);
    }
  }
  assert.ok(namesCountry({ englishName: 'Hungarian Socialist Party' }, 'Hungary'));
  assert.ok(!namesCountry({ englishName: 'Fine Gael' }, 'Ireland'));
});

test('the timeline counts parties up to a year', () => {
  const picks = ['1900', '1950', '1950-05-01', null].map(founded => ({ party: { founded } }));
  assert.equal(timelineAt(picks, 1899).count, 0);
  const at = timelineAt(picks, 1950);
  assert.deepEqual([at.count, at.total, at.undated, at.arrivals.length], [3, 4, 1, 2]);
});
