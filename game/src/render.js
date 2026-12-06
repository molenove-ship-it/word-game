// VOWEL HEIST — draws the game into the DOM. The stage is a fixed 1280x720
// area scaled to the window; render() switches screens and updates the HUD,
// the word tiles, the vowel tray and the feedback lines from the game state.
import { SCREEN_OVER, SCREEN_PAUSE, SCREEN_PLAY, SCREEN_TITLE, isVowel, results } from './state.js';
import { BEST_KEY, TIME_LIMIT, VOWELS } from './config.js';

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

/** Seconds left as M:SS. */
export function formatTime(seconds) {
  const total = Math.ceil(seconds);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

/** Build the static skeleton of the stage once; updates patch it in place. */
export function buildStage(stage) {
  stage.innerHTML = '';

  const hud = el('div', 'hud');
  hud.append(
    Object.assign(el('div', 'hud-brand'), { textContent: 'VOWEL HEIST' }),
    Object.assign(el('div', 'hud-item'), { id: 'hud-words', textContent: 'WORDS 0' }),
    Object.assign(el('div', 'hud-item hud-time'), { id: 'hud-time', textContent: `TIME ${formatTime(TIME_LIMIT)}` }),
    Object.assign(el('div', 'hud-item'), { id: 'hud-streak', textContent: 'STREAK —' }),
    Object.assign(el('div', 'hud-item hud-score'), { id: 'hud-score', textContent: 'SCORE 0' }),
  );
  const vault = el('div', 'vault');
  vault.append(Object.assign(el('div', 'vault-fill'), { id: 'vault-fill' }));
  hud.append(vault);

  const title = el('section', 'screen screen-title');
  title.id = 'screen-title';
  title.append(
    Object.assign(el('p', 'eyebrow'), { textContent: 'A WORD HEIST IN 90 SECONDS' }),
    Object.assign(el('h1', 'title'), { textContent: 'VOWEL HEIST' }),
    Object.assign(el('p', 'story'), {
      textContent:
        'The Vowel Bandit stole every vowel from the dictionary. You are the detective on the case: put the vowels back, crack the vault words, and get out before the timer locks you in.',
    }),
  );
  const howto = el('div', 'howto');
  howto.append(Object.assign(el('h2'), { textContent: 'HOW TO PLAY' }));
  const steps = el('ol', 'steps');
  const stepTexts = [
    ['READ', 'the clue and the skeleton — consonants stay put, stolen vowels are empty slots.'],
    ['PLACE', 'vowels: click a slot, then a vowel tile — or just type A, E, I, O, U.'],
    ['CRACK IT', 'with ENTER or the gold button. Right vowels lock green; wrong ones bounce back and cost 10 points.'],
  ];
  for (const [head, body] of stepTexts) {
    const li = el('li');
    li.append(Object.assign(el('strong'), { textContent: `${head} — ` }), document.createTextNode(body));
    steps.append(li);
  }
  howto.append(steps);
  const twist = el('p', 'twist');
  twist.append(
    Object.assign(el('strong'), { textContent: 'THE TWIST: ' }),
    document.createTextNode(
      'no word list to pick from — every word is rebuilt from its bare consonant bones. Crack words in a row and your streak pays +5 a level; a clean crack with no wrong vowel pays +25. Stuck? A hint reveals one vowel for 15 points.',
    ),
  );
  howto.append(twist);
  const controls = el('p', 'controls');
  controls.append(
    Object.assign(el('strong'), { textContent: 'CONTROLS: ' }),
    document.createTextNode('keyboard — A E I O U place a vowel · Backspace clear · Enter crack the word · H hint · P pause · Space start. Mouse — click slots, vowel tiles and buttons.'),
  );
  howto.append(controls);
  title.append(howto);
  const startBtn = el('button', 'btn btn-gold btn-big');
  startBtn.id = 'btn-start';
  startBtn.type = 'button';
  startBtn.textContent = 'START THE HEIST';
  const bestLine = el('p', 'best-line');
  bestLine.id = 'best-line';
  title.append(startBtn, bestLine);

  const play = el('section', 'screen screen-play');
  play.id = 'screen-play';
  const clue = el('p', 'clue');
  clue.id = 'clue';
  const wordRow = el('div', 'word-row');
  wordRow.id = 'word-row';
  const trayLabel = el('p', 'tray-label');
  trayLabel.textContent = 'VOWEL TRAY — click a tile, or type the vowel';
  const tray = el('div', 'tray');
  tray.id = 'tray';
  for (const vowel of VOWELS) {
    const tile = el('button', 'vowel-tile');
    tile.type = 'button';
    tile.dataset.vowel = vowel;
    tile.textContent = vowel;
    tray.append(tile);
  }
  const actions = el('div', 'actions');
  const crackBtn = el('button', 'btn btn-gold');
  crackBtn.id = 'btn-crack';
  crackBtn.type = 'button';
  crackBtn.textContent = 'CRACK IT  (Enter)';
  const hintBtn = el('button', 'btn');
  hintBtn.id = 'btn-hint';
  hintBtn.type = 'button';
  hintBtn.textContent = 'HINT  −15';
  const clearBtn = el('button', 'btn');
  clearBtn.id = 'btn-clear';
  clearBtn.type = 'button';
  clearBtn.textContent = 'CLEAR';
  const pauseBtn = el('button', 'btn');
  pauseBtn.id = 'btn-pause';
  pauseBtn.type = 'button';
  pauseBtn.textContent = 'PAUSE  (P)';
  actions.append(crackBtn, hintBtn, clearBtn, pauseBtn);
  const message = el('p', 'message');
  message.id = 'message';
  const award = el('div', 'award');
  award.id = 'award';
  play.append(clue, wordRow, trayLabel, tray, actions, message, award);

  const pause = el('section', 'screen screen-pause');
  pause.id = 'screen-pause';
  pause.append(
    Object.assign(el('h2', 'pause-title'), { textContent: 'PAUSED' }),
    Object.assign(el('p', 'pause-note'), { textContent: 'The vault waits. The timer is stopped.' }),
  );
  const resumeBtn = el('button', 'btn btn-gold btn-big');
  resumeBtn.id = 'btn-resume';
  resumeBtn.type = 'button';
  resumeBtn.textContent = 'RESUME  (P)';
  pause.append(resumeBtn);

  const over = el('section', 'screen screen-over');
  over.id = 'screen-over';
  over.append(
    Object.assign(el('p', 'eyebrow'), { textContent: 'THE VAULT LOCKS — TIME IS UP' }),
    Object.assign(el('h2', 'over-title'), { textContent: 'HEIST COMPLETE' }),
  );
  const stats = el('div', 'stats');
  stats.id = 'stats';
  const againBtn = el('button', 'btn btn-gold btn-big');
  againBtn.id = 'btn-again';
  againBtn.type = 'button';
  againBtn.textContent = 'PLAY AGAIN  (R)';
  const overBest = el('p', 'best-line');
  overBest.id = 'over-best';
  over.append(stats, againBtn, overBest);

  stage.append(hud, title, play, pause, over);
  return {
    hud,
    title,
    play,
    pause,
    over,
    time: stage.querySelector('#hud-time'),
    score: stage.querySelector('#hud-score'),
    streak: stage.querySelector('#hud-streak'),
    words: stage.querySelector('#hud-words'),
    vaultFill: stage.querySelector('#vault-fill'),
    bestLine: stage.querySelector('#best-line'),
    clue: stage.querySelector('#clue'),
    wordRow: stage.querySelector('#word-row'),
    tray: stage.querySelector('#tray'),
    message: stage.querySelector('#message'),
    award: stage.querySelector('#award'),
    crackBtn: stage.querySelector('#btn-crack'),
    hintBtn: stage.querySelector('#btn-hint'),
    stats: stage.querySelector('#stats'),
    overBest: stage.querySelector('#over-best'),
  };
}

/** Read the saved best score (0 when there is none yet). */
export function readBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY) || 0) || 0;
  } catch {
    return 0;
  }
}

/** Save a new best score. */
export function saveBest(score) {
  try {
    localStorage.setItem(BEST_KEY, String(score));
  } catch {
    // A browser that refuses storage still plays fine.
  }
}

/** Show or hide a screen section. */
function show(nodes, screen) {
  nodes.title.classList.toggle('hidden', screen !== SCREEN_TITLE);
  nodes.play.classList.toggle('hidden', screen !== SCREEN_PLAY);
  nodes.pause.classList.toggle('hidden', screen !== SCREEN_PAUSE);
  nodes.over.classList.toggle('hidden', screen !== SCREEN_OVER);
  nodes.hud.classList.toggle('hud-dim', screen === SCREEN_TITLE);
}

/** Rebuild the word tiles from the current word and placements. */
function renderWord(nodes, game) {
  const row = nodes.wordRow;
  row.innerHTML = '';
  const word = game.word;
  if (!word) return;
  for (let i = 0; i < word.word.length; i += 1) {
    const tile = el('div', 'letter-tile');
    if (word.skeleton[i] === null) {
      tile.classList.add('blank');
      if (game.selected === i) tile.classList.add('selected');
      if (word.placed[i] !== null) {
        tile.textContent = word.placed[i];
        tile.classList.add(word.locked[i] ? 'locked' : 'placed');
      } else {
        tile.textContent = '·';
      }
    } else {
      tile.classList.add('given');
      tile.textContent = word.skeleton[i];
    }
    tile.dataset.index = String(i);
    row.append(tile);
  }
}

/** The award breakdown shown after a crack. */
function renderAward(nodes, game) {
  const box = nodes.award;
  box.innerHTML = '';
  if (!game.award) {
    box.classList.add('hidden');
    return;
  }
  box.classList.remove('hidden');
  const { word, base, clean, speed, streak, total } = game.award;
  const parts = [`WORD +${base}`];
  if (clean > 0) parts.push(`CLEAN +${clean}`);
  if (speed > 0) parts.push(`FAST +${speed}`);
  if (streak > 0) parts.push(`STREAK +${streak}`);
  box.append(
    Object.assign(el('span', 'award-word'), { textContent: `${word} CRACKED` }),
    Object.assign(el('span', 'award-parts'), { textContent: parts.join('  ·  ') }),
    Object.assign(el('span', 'award-total'), { textContent: `+${total}` }),
  );
}

/** The results grid on the end screen. */
function renderStats(nodes, game) {
  const r = results(game);
  const grid = nodes.stats;
  grid.innerHTML = '';
  const entries = [
    ['FINAL SCORE', String(r.score)],
    ['RANK', r.rank],
    ['WORDS CRACKED', String(r.solved)],
    ['BEST STREAK', `×${Math.max(1, r.bestStreak)}`],
    ['VOWEL ACCURACY', `${r.accuracy}%`],
    ['HINTS USED', String(r.hintsUsed)],
  ];
  for (const [label, value] of entries) {
    const cell = el('div', 'stat');
    cell.append(
      Object.assign(el('div', 'stat-label'), { textContent: label }),
      Object.assign(el('div', 'stat-value'), { textContent: value }),
    );
    grid.append(cell);
  }
}

/**
 * Redraw everything from the game state. Cheap enough to call every frame:
 * text is only rewritten when it changed, and the tiles only when the word
 * or its placements changed.
 */
export function render(nodes, game) {
  show(nodes, game.screen);
  nodes.time.textContent = `TIME ${formatTime(game.timeLeft)}`;
  nodes.time.classList.toggle('urgent', game.screen === SCREEN_PLAY && game.timeLeft <= 15);
  nodes.score.textContent = `SCORE ${game.score}`;
  nodes.streak.textContent = game.streak >= 2 ? `STREAK ×${game.streak}` : 'STREAK —';
  nodes.streak.classList.toggle('hot', game.streak >= 3);
  nodes.words.textContent = `WORDS ${game.solved}`;
  nodes.vaultFill.style.width = `${(100 * game.timeLeft) / TIME_LIMIT}%`;
  nodes.vaultFill.classList.toggle('urgent', game.timeLeft <= 15);

  const best = Math.max(readBest(), game.best);
  nodes.bestLine.textContent = best > 0 ? `BEST HEIST: ${best} PTS` : 'No heist on record yet — make this one count.';
  nodes.bestLine.classList.toggle('hidden', game.screen !== SCREEN_TITLE);

  if (game.screen === SCREEN_PLAY || game.screen === SCREEN_PAUSE) {
    const word = game.word;
    if (word) {
      nodes.clue.textContent = `CLUE — ${word.clue}`;
      const signature = [
        word.word,
        word.placed.join(''),
        word.locked.join(''),
        game.selected,
      ].join('|');
      if (nodes.wordRow.dataset.signature !== signature) {
        nodes.wordRow.dataset.signature = signature;
        renderWord(nodes, game);
      }
      const full = word.placed.every((letter) => letter !== null);
      nodes.crackBtn.classList.toggle('ready', full);
      nodes.hintBtn.disabled = game.score < 15 || word.placed.every((letter) => letter !== null);
      nodes.hintBtn.textContent = game.score < 15 ? 'HINT  (need 15)' : 'HINT  −15';
    }
    nodes.message.textContent = game.message;
    nodes.message.className = `message${game.messageKind ? ` message-${game.messageKind}` : ''}`;
    renderAward(nodes, game);
  }

  if (game.screen === SCREEN_OVER) {
    renderStats(nodes, game);
    const bestNow = Math.max(readBest(), game.score);
    nodes.overBest.textContent =
      game.score >= bestNow && game.score > 0
        ? `NEW BEST HEIST: ${game.score} PTS`
        : `BEST HEIST: ${bestNow} PTS`;
  }
}
