// The Games dialog: a daily mystery party, the logo quiz, and older or newer.
import { displayColor } from './state.js';
import { partySeats } from './autofill.js';
import { foundedYear, positionKey } from './party-colors.js';
import { preferredLogo, presentCatalogLogo } from './logo-style.js';
import { partyIndex, searchIndex } from './party-search.js';
import { MYSTERY_TRIES, compareGuess, dailyPick, datedPool, dayKey, guessPool, mysteryPool, nextDated, nextStreak, quizPool, shareText, shuffle } from './game-rules.js';

const $ = id => document.getElementById(id);
const node = (tag, className, text) => Object.assign(document.createElement(tag), { className, ...(text != null && { textContent: text }) });
const button = (text, className, onclick) => Object.assign(node('button', className, text), { type: 'button', onclick });
const partyName = party => party.nativeName || party.englishName;

function stored(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function store(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* The game goes on without a saved record. */ }
}

export function partyLogo(party, alt = '') {
  const image = node('img');
  image.addEventListener('load', () => presentCatalogLogo(image, party).catch(() => {}), { once: true });
  image.src = preferredLogo(party);
  image.alt = alt;
  return image;
}

function logoStage(party, alt, blur = 0) {
  const stage = node('div', 'quiz-logo-stage');
  stage.style.backgroundColor = 'var(--logo-surface, ' + displayColor(party) + ')';
  const frame = node('div', 'quiz-logo-frame');
  if (blur) frame.style.filter = `blur(${blur}px)`;
  frame.append(partyLogo(party, alt));
  stage.append(frame);
  return stage;
}

function scoreboard(rows) {
  const bar = node('div', 'quiz-scoreboard');
  for (const [label, value] of rows) {
    const item = node('span', '', label + ': ');
    item.append(node('strong', '', String(value)));
    bar.append(item);
  }
  return bar;
}

/**
 * deps: parties(), countries() (Map by id), territoryName(party), pickOnMap(party) or null when the
 * party has no place on the map, showParty(party), startMapGame(), toast(message), link().
 */
export function createGames(deps) {
  const dialog = $('quiz-dialog'), body = $('quiz-body');
  let active = stored('partymapper-game', 'mystery');

  // ---------- Mystery party ----------

  let mystery = null, guessIndex = null;
  const record = () => stored('partymapper-mystery', {});
  const guessable = () => guessPool(deps.parties(), deps.countries());
  const place = id => deps.countries().get(id);

  function openMystery(random = false) {
    const parties = deps.parties(), day = dayKey(), saved = record();
    const find = id => parties.find(party => party.id === id);
    guessIndex = partyIndex(guessable());
    const pool = mysteryPool(parties, deps.countries());
    if (random) {
      mystery = { answer: shuffle(pool.filter(party => party.id !== mystery?.answer.id))[0], guesses: [] };
      return;
    }
    // A day in progress keeps its party, even if an update changed the pool.
    const resumed = saved.day === day && find(saved.answer);
    mystery = { day, answer: resumed || dailyPick(pool, day), guesses: resumed ? saved.guesses.map(find).filter(Boolean) : [] };
  }

  const mysteryWon = () => mystery.guesses.some(party => party.id === mystery.answer.id);
  const mysteryOver = () => mysteryWon() || mystery.guesses.length >= MYSTERY_TRIES;

  function guessParty(party) {
    if (mysteryOver() || mystery.guesses.some(guess => guess.id === party.id)) return;
    mystery.guesses.push(party);
    if (mystery.day) {
      const saved = record();
      const next = { ...saved, day: mystery.day, answer: mystery.answer.id, guesses: mystery.guesses.map(guess => guess.id) };
      if (mysteryOver()) {
        next.streak = nextStreak(saved, mystery.day, mysteryWon());
        next.best = Math.max(saved.best ?? 0, next.streak);
        if (mysteryWon()) next.lastWon = mystery.day;
      }
      store('partymapper-mystery', next);
    }
    renderMystery();
    (body.querySelector('#mystery-guess') ?? body.querySelector('.quiz-footer .primary'))?.focus({ preventScroll: true });
  }

  function mysterySearch() {
    const field = node('div', 'mystery-search');
    const input = Object.assign(node('input'), { id: 'mystery-guess', type: 'search', autocomplete: 'off', placeholder: 'Type a party name or abbreviation' });
    input.setAttribute('aria-label', 'Guess a party');
    const results = node('div', 'mystery-results');
    results.setAttribute('role', 'group');
    results.setAttribute('aria-label', 'Matching parties');
    input.oninput = () => {
      const guessed = new Set(mystery.guesses.map(party => party.id));
      const matches = searchIndex(guessIndex, input.value, 12).filter(party => !guessed.has(party.id)).slice(0, 6);
      results.replaceChildren(...matches.map(party => {
        const option = button('', 'mystery-option', () => guessParty(party));
        option.dataset.guess = party.id;
        option.append(Object.assign(node('strong', '', partyName(party)), { dir: 'auto' }),
          node('small', '', [party.abbreviation, party.englishName !== party.nativeName && party.englishName, deps.territoryName(party)].filter(Boolean).join(' · ')));
        return option;
      }));
      if (input.value.trim() && !matches.length) results.append(node('p', 'empty-note', 'No matching party with seats in a national parliament.'));
    };
    input.onkeydown = event => {
      if (event.isComposing || event.key !== 'Enter') return;
      event.preventDefault();
      results.querySelector('button')?.click();
    };
    field.append(input, results);
    return field;
  }

  function renderMystery() {
    const { answer, guesses, day } = mystery;
    const over = mysteryOver(), won = mysteryWon(), saved = record();
    body.replaceChildren();
    body.append(node('p', 'game-lead', day
      ? 'One party a day, the same for everyone. The logo gets sharper with each guess.'
      : 'A random party. The logo gets sharper with each guess.'));
    if (day) body.append(scoreboard([['Guess', `${Math.min(guesses.length + (over ? 0 : 1), MYSTERY_TRIES)} / ${MYSTERY_TRIES}`], ['Daily streak', saved.streak ?? 0], ['Best', saved.best ?? 0]]));
    else body.append(scoreboard([['Guess', `${Math.min(guesses.length + (over ? 0 : 1), MYSTERY_TRIES)} / ${MYSTERY_TRIES}`]]));
    body.append(logoStage(answer, over ? partyName(answer) : 'Blurred logo of the mystery party', over ? 0 : Math.max(3, 22 - guesses.length * 3)));
    if (over) {
      const result = node('div', 'game-result');
      result.setAttribute('role', 'status');
      result.append(node('strong', '', won ? `Solved in ${guesses.length} ${guesses.length === 1 ? 'guess' : 'guesses'}` : 'Out of guesses'),
        node('span', '', [partyName(answer), answer.englishName !== answer.nativeName && answer.englishName, deps.territoryName(answer)].filter(Boolean).join(' · ')));
      body.append(result);
      const footer = node('div', 'quiz-footer');
      footer.append(button('See this party', 'button', () => { dialog.close(); deps.showParty(answer); }));
      if (day) footer.append(button('Copy result', 'button', shareMystery));
      footer.append(button('Play a random party', 'button primary', () => { openMystery(true); renderMystery(); }));
      body.append(footer);
    } else body.append(mysterySearch());
    const list = node('ol', 'mystery-guesses');
    for (const guess of [...guesses].reverse()) {
      const row = node('li');
      row.append(Object.assign(node('strong', '', partyName(guess)), { dir: 'auto' }));
      const clues = node('div', 'mystery-clues');
      for (const { label, value, note, result } of compareGuess(guess, answer, place)) {
        const clue = node('div', 'mystery-clue ' + result);
        clue.append(node('small', '', label), node('b', '', value), node('span', '', note));
        clues.append(clue);
      }
      row.append(clues);
      list.append(row);
    }
    if (guesses.length) body.append(list, node('p', 'game-key', 'Green matches. Yellow is close. Arrows point from your guess to the answer.'));
  }

  async function shareMystery() {
    const rows = mystery.guesses.map(guess => compareGuess(guess, mystery.answer, place));
    try {
      await navigator.clipboard.writeText(shareText(mystery.day, rows, mysteryWon(), deps.link()));
      deps.toast('Result copied to clipboard');
    } catch {
      deps.toast('Could not copy the result');
    }
  }

  // ---------- Logo quiz ----------

  const quiz = { score: 0, total: 0, streak: 0, best: Number(stored('partymapper-quiz-best', 0)) || 0, question: null, answered: false, hintShown: false };

  function nextQuestion() {
    const mode = $('quiz-pool').value;
    const all = quizPool(deps.parties());
    let pool = mode === 'parliament' ? all.filter(party => partySeats(party) > 0)
      : mode === 'left' ? all.filter(party => ['far-left', 'left'].includes(positionKey(party.position))) : all;
    if (pool.length < 4) pool = all;
    const options = [];
    const names = new Set(), logos = new Set();
    for (const party of shuffle(pool)) {
      const name = (party.nativeName || '').toLowerCase(), logo = preferredLogo(party);
      if (names.has(name) || logos.has(logo)) continue;
      names.add(name);
      logos.add(logo);
      if (options.push(party) === 4) break;
    }
    Object.assign(quiz, { question: { correct: options[0], options: shuffle(options) }, answered: false, hintShown: false });
    renderQuiz();
  }

  function answerQuiz(choice) {
    if (quiz.answered) return;
    quiz.answered = true;
    quiz.total++;
    quiz.choice = choice;
    if (choice.id === quiz.question.correct.id) {
      quiz.score++;
      quiz.streak++;
      if (quiz.streak > quiz.best) store('partymapper-quiz-best', quiz.best = quiz.streak);
    } else quiz.streak = 0;
    renderQuiz();
  }

  const flames = streak => `${streak}${streak >= 3 ? ' 🔥' : ''}`;

  function renderQuiz() {
    const { correct, options } = quiz.question;
    body.replaceChildren(scoreboard([['Score', `${quiz.score} / ${quiz.total}`], ['Streak', flames(quiz.streak)], ['Best', quiz.best]]),
      logoStage(correct, 'Mystery party logo'));
    const hint = node('div', 'quiz-hint-row');
    if (quiz.hintShown || quiz.answered) {
      hint.append(node('span', 'quiz-hint-text', [deps.territoryName(correct),
        correct.founded && `Founded ${String(correct.founded).slice(0, 4)}`, correct.position].filter(Boolean).join(' · ')));
    } else hint.append(button('Show hint (country & era)', 'link-button', () => { quiz.hintShown = true; renderQuiz(); }));
    const grid = node('div', 'quiz-options');
    options.forEach((option, index) => {
      const choice = button('', 'quiz-option', () => answerQuiz(option));
      if (quiz.answered) {
        choice.disabled = true;
        if (option.id === correct.id) choice.classList.add('correct');
        else if (option.id === quiz.choice.id) choice.classList.add('wrong');
      }
      const label = node('span', 'quiz-option-text');
      label.append(node('strong', '', partyName(option)));
      const detail = [option.englishName !== option.nativeName && option.englishName, quiz.answered && deps.territoryName(option)].filter(Boolean);
      if (detail.length) label.append(node('small', '', detail.join(' · ')));
      choice.append(node('kbd', '', String(index + 1)), label);
      grid.append(choice);
    });
    body.append(hint, grid);
    if (!quiz.answered) return;
    const footer = node('div', 'quiz-footer');
    const pick = deps.pickOnMap(correct);
    if (pick) footer.append(button(`Pick on map (${deps.territoryName(correct)})`, 'button', () => { dialog.close(); pick(); }));
    footer.append(button('Next logo →', 'button primary', nextQuestion));
    body.append(footer);
  }

  // ---------- Older or newer ----------

  const dated = { streak: 0, best: Number(stored('partymapper-dated-best', 0)) || 0, shown: null, hidden: null, guess: null, seen: new Set() };
  let datedParties = [];

  function nextPair() {
    datedParties = datedPool(deps.parties());
    dated.shown = dated.hidden ?? nextDated(datedParties, null, dated.seen);
    dated.seen.add(dated.shown.id);
    dated.hidden = nextDated(datedParties, dated.shown, dated.seen);
    dated.guess = null;
    renderDated();
  }

  function answerDated(guess) {
    if (dated.guess) return;
    dated.guess = guess;
    dated.right = guess === (foundedYear(dated.hidden) < foundedYear(dated.shown) ? 'older' : 'newer');
    dated.streak = dated.right ? dated.streak + 1 : 0;
    if (dated.streak > dated.best) store('partymapper-dated-best', dated.best = dated.streak);
    renderDated();
    body.querySelector('.quiz-footer .primary').focus({ preventScroll: true });
  }

  function renderDated() {
    const { shown, hidden, guess, right } = dated;
    const card = (party, year) => {
      const element = node('div', 'dated-card');
      element.append(logoStage(party, ''), Object.assign(node('strong', '', partyName(party)), { dir: 'auto' }),
        node('small', '', [party.englishName !== party.nativeName && party.englishName, deps.territoryName(party)].filter(Boolean).join(' · ')),
        node('b', 'dated-year', year));
      return element;
    };
    const second = card(hidden, guess ? foundedYear(hidden) : '?');
    if (guess) second.classList.add(right ? 'correct' : 'wrong');
    const cards = node('div', 'dated-cards');
    cards.append(card(shown, foundedYear(shown)), second);
    body.replaceChildren(scoreboard([['Streak', flames(dated.streak)], ['Best', dated.best]]), cards);
    const prompt = node('p', 'game-lead', guess ? right ? 'Correct!' : `No, it is ${guess === 'older' ? 'newer' : 'older'}.`
      : `Is ${partyName(hidden)} older or newer than ${partyName(shown)}?`);
    prompt.setAttribute('role', 'status');
    const footer = node('div', 'quiz-footer');
    if (guess) footer.append(button('Next party →', 'button primary', nextPair));
    else footer.append(button('Older', 'button', () => answerDated('older')), button('Newer', 'button', () => answerDated('newer')));
    footer.classList.toggle('split', !guess);
    body.append(prompt, footer);
  }

  // ---------- Dialog ----------

  const games = {
    mystery() {
      // A new day, or a party removed from the catalog, starts a new round.
      if (!mystery || mystery.day && mystery.day !== dayKey()) openMystery();
      renderMystery();
    },
    logo: () => quiz.question ? renderQuiz() : nextQuestion(),
    dated: () => dated.hidden ? renderDated() : nextPair(),
  };

  function show(name) {
    active = Object.hasOwn(games, name) ? name : 'mystery';
    store('partymapper-game', active);
    for (const tab of dialog.querySelectorAll('[data-game]')) tab.setAttribute('aria-pressed', String(tab.dataset.game === active));
    $('quiz-pool').hidden = active !== 'logo';
    games[active]();
    body.scrollTop = 0;
  }

  for (const tab of dialog.querySelectorAll('[data-game]')) {
    tab.onclick = () => {
      if (tab.dataset.game !== 'map') return show(tab.dataset.game);
      dialog.close();
      deps.startMapGame();
    };
  }
  $('quiz-pool').onchange = nextQuestion;
  dialog.addEventListener('keydown', event => {
    if (event.target.matches('input, select') || event.ctrlKey || event.metaKey || event.altKey) return;
    const key = event.key.toLowerCase();
    if (active === 'logo') {
      if (!quiz.answered && '1234'.includes(key)) answerQuiz(quiz.question.options[key - 1]);
      else if (!quiz.answered && key === 'h' && !quiz.hintShown) { quiz.hintShown = true; renderQuiz(); }
      else if (quiz.answered && !event.target.closest('button') && ['enter', ' '].includes(key)) nextQuestion();
      else return;
    } else if (active === 'dated' && !dated.guess && ['o', 'n'].includes(key)) answerDated(key === 'o' ? 'older' : 'newer');
    else return;
    event.preventDefault();
  });

  return {
    open(name = active) {
      show(name);
      if (!dialog.open) dialog.showModal();
    },
    /** The catalog changed, so the parties held here may be out of date. */
    reset() { mystery = null; dated.hidden = null; quiz.question = null; },
  };
}
