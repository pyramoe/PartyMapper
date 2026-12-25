// Find the country: ten parties, each to be placed on an empty map.
import { distanceKm, mapPoints, mapQuestions } from './game-rules.js';
import { partyLogo } from './games.js';

const BEST = 'partymapper-map-best';
const RIGHT = '#16a34a', WRONG = '#dc2626';

/**
 * bar: the element above the map. deps: parties(), countries(), territory(id), leave(),
 * and draw(), which must show blankMap() while the game is active.
 */
export function createMapGame(bar, deps) {
  let game = null;
  const node = (tag, className, text) => Object.assign(document.createElement(tag), { className, ...(text != null && { textContent: text }) });

  function start() {
    const questions = mapQuestions(deps.parties(), deps.countries());
    if (!questions.length) return false;
    game = { questions, round: 0, points: 0, right: 0, styles: {}, message: '', best: readBest() };
    deps.draw();
    return true;
  }

  function readBest() {
    try { return Number(localStorage.getItem(BEST)) || 0; } catch { return 0; }
  }

  function stop() {
    if (!game) return false;
    game = null;
    deps.leave();
    return true;
  }

  function answer(id) {
    if (!game || game.message || game.round >= game.questions.length) return;
    const { country } = game.questions[game.round];
    const picked = deps.territory(id);
    const km = id === country.id ? 0 : Math.max(1, distanceKm(picked.label, country.label));
    const points = mapPoints(km);
    game.points += points;
    if (!km) game.right++;
    game.styles = { ...(km && { [id]: { color: WRONG } }), [country.id]: { color: RIGHT } };
    game.message = km ? `That is ${picked.name}. It is ${country.name}, ${km.toLocaleString('en')} km away. +${points}` : `Correct, ${country.name}! +100`;
    deps.draw(km ? country.id : null);
    bar.querySelector('.primary')?.focus({ preventScroll: true });
  }

  function next() {
    game.round++;
    game.message = '';
    game.styles = {};
    if (game.round === game.questions.length && game.points > game.best) {
      game.record = true;
      try { localStorage.setItem(BEST, String(game.points)); } catch { /* The score is still shown. */ }
    }
    deps.draw();
  }

  function render() {
    const { questions, round, points, right, message, best, record } = game;
    const over = round === questions.length;
    const text = node('div', 'map-bar-text');
    text.setAttribute('role', 'status');
    const controls = [];
    const main = (label, onclick) => controls.push(Object.assign(node('button', 'button primary', label), { type: 'button', onclick }));
    if (over) {
      text.append(node('strong', '', `${points} of ${questions.length * 100} points${record ? ', a new best' : ''}`),
        node('small', '', `${right} of ${questions.length} right${best && !record ? ` · Best ${best}` : ''}`));
      main('Play again', start);
    } else {
      const { party } = questions[round];
      const logo = node('span', 'map-bar-logo');
      logo.append(partyLogo(party));
      controls.push(logo);
      text.append(node('strong', '', message || `Where is ${party.nativeName || party.englishName}${party.englishName && party.englishName !== party.nativeName ? ` (${party.englishName})` : ''} from?`),
        node('small', '', `${round + 1} of ${questions.length} · ${points} points`));
      if (message) main(round + 1 === questions.length ? 'See result' : 'Next', next);
    }
    const close = Object.assign(node('button', 'button icon-button', '×'), { type: 'button', title: 'Leave the game (Esc)', onclick: stop });
    close.setAttribute('aria-label', 'Leave the game');
    const [logo] = over ? [] : controls.splice(0, 1);
    bar.replaceChildren(...(logo ? [logo] : []), text, ...controls, close);
  }

  return {
    start, stop, answer, render,
    get active() { return Boolean(game); },
    /** The player's map without picks, labels or anything else that gives an answer away. */
    blankMap: map => ({
      ...map, mode: 'national', selections: {}, nationalScopes: {}, subdivisions: {}, styles: game.styles,
      settings: { ...map.settings, colourMode: 'party', legend: false, countryLabels: false, assemblies: false, title: '', subtitle: '' },
    }),
  };
}
