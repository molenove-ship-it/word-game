// VOWEL HEIST — the game's rules as pure logic, with no DOM in it, so the
// same code runs in the browser and in Node tests. A heist lasts TIME_LIMIT
// seconds: the bandit hands you one word at a time as its consonant skeleton
// plus a clue, and you put the stolen vowels back. Crack the word (CRACK IT)
// to bank points; a wrong crack costs points and your streak.
import {
  BANDS,
  CLEAN_BONUS,
  HINT_COST,
  POINTS_PER_LETTER,
  RANKS,
  SPEED_FAST_BONUS,
  SPEED_FAST_SECONDS,
  SPEED_SLOW_BONUS,
  SPEED_SLOW_SECONDS,
  STREAK_BONUS_CAP,
  STREAK_BONUS_PER_LEVEL,
  TIME_LIMIT,
  VOWELS,
  WORDS,
  WRONG_PENALTY,
} from './config.js';
import { createRandom, pick } from './random.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSE = 'pause';
export const SCREEN_OVER = 'over';

/** The vowels are the only letters ever stolen; Y stays on show. */
export function isVowel(letter) {
  return VOWELS.includes(letter);
}

/** The skeleton of a word: each vowel becomes a blank, consonants stay. */
export function skeletonOf(word) {
  return [...word].map((letter) => (isVowel(letter) ? null : letter));
}

/** The difficulty band for how many words have been cracked so far. */
export function bandFor(solved) {
  let band = BANDS[0];
  for (const candidate of BANDS) {
    if (solved >= candidate.solved) band = candidate;
  }
  return band;
}

/** The rank title for a final score. */
export function rankFor(score) {
  let rank = RANKS[0];
  for (const candidate of RANKS) {
    if (score >= candidate.score) rank = candidate;
  }
  return rank.title;
}

/**
 * A fresh heist. `seed` drives the word order so a screenshot scene can be
 * replayed exactly; `words` lets tests deal a fixed list.
 */
export function createGame(seed = 1, words = WORDS) {
  const random = createRandom(seed);
  const game = {
    random,
    words,
    screen: SCREEN_TITLE,
    timeLeft: TIME_LIMIT,
    score: 0,
    streak: 0,
    bestStreak: 0,
    solved: 0,
    placed: 0,
    placedRight: 0,
    hintsUsed: 0,
    wrongCracks: 0,
    usedWords: new Set(),
    word: null,
    selected: -1,
    message: '',
    messageKind: '',
    award: null,
    best: 0,
  };
  return game;
}

/** Deal the next word: a fresh one from the current band, never repeated. */
export function dealWord(game) {
  const band = bandFor(game.solved);
  let pool = game.words.filter(
    (entry) => entry[0].length >= band.min && entry[0].length <= band.max && !game.usedWords.has(entry[0]),
  );
  if (pool.length === 0) {
    // The band ran dry (a short test list): fall back to any unused word.
    pool = game.words.filter((entry) => !game.usedWords.has(entry[0]));
  }
  if (pool.length === 0) {
    game.usedWords.clear();
    pool = game.words.slice();
  }
  const [word, clue] = pick(game.random, pool);
  game.usedWords.add(word);
  const skeleton = skeletonOf(word);
  game.word = {
    word,
    clue,
    skeleton,
    // What the player has put in each blank: null, or the vowel placed.
    placed: skeleton.map(() => null),
    // Blanks the hint revealed (locked green, not the player's own work).
    hinted: skeleton.map(() => false),
    // Blanks locked in by a crack that got them right.
    locked: skeleton.map(() => false),
    wrongOnWord: 0,
    dealtAt: TIME_LIMIT - game.timeLeft,
  };
  game.selected = skeleton.findIndex((letter) => letter === null);
  // The last crack's award stays up until the player places the next vowel.
}

/** Start a heist from the title screen. */
export function startHeist(game) {
  game.screen = SCREEN_PLAY;
  game.timeLeft = TIME_LIMIT;
  game.score = 0;
  game.streak = 0;
  game.bestStreak = 0;
  game.solved = 0;
  game.placed = 0;
  game.placedRight = 0;
  game.hintsUsed = 0;
  game.wrongCracks = 0;
  game.usedWords.clear();
  game.message = 'The vault is open — crack the first word!';
  game.messageKind = 'info';
  game.award = null;
  dealWord(game);
}

/** The first blank that is still empty (or -1 when the word is full). */
export function firstEmptyBlank(game) {
  return game.word.placed.findIndex((letter, index) => letter === null && game.word.skeleton[index] === null);
}

/**
 * Put `vowel` into the selected blank (or the first empty one). Returns
 * false when there is nowhere to put it.
 */
export function placeVowel(game, vowel) {
  if (game.screen !== SCREEN_PLAY || !game.word) return false;
  if (!isVowel(vowel)) return false;
  let index = game.selected;
  if (index < 0 || game.word.skeleton[index] !== null || game.word.placed[index] !== null) {
    index = firstEmptyBlank(game);
  }
  if (index < 0) return false;
  game.award = null;
  game.word.placed[index] = vowel;
  game.placed += 1;
  // Move the selection to the next empty blank, so typing flows left to right.
  const next = firstEmptyBlank(game);
  game.selected = next;
  return true;
}

/** Clear the selected blank (or the last filled one). */
export function clearBlank(game) {
  if (game.screen !== SCREEN_PLAY || !game.word) return false;
  let index = game.selected;
  if (index < 0 || game.word.skeleton[index] !== null || game.word.placed[index] === null) {
    // The last filled blank, scanning from the right.
    index = -1;
    for (let i = game.word.placed.length - 1; i >= 0; i -= 1) {
      if (game.word.skeleton[i] === null && game.word.placed[i] !== null && !game.word.locked[i]) {
        index = i;
        break;
      }
    }
  }
  if (index < 0) return false;
  game.word.placed[index] = null;
  game.selected = index;
  return true;
}

/** Clear every placed (but not locked) vowel on the current word. */
export function clearWord(game) {
  if (game.screen !== SCREEN_PLAY || !game.word) return false;
  let cleared = false;
  for (let i = 0; i < game.word.placed.length; i += 1) {
    if (game.word.skeleton[i] === null && !game.word.locked[i] && game.word.placed[i] !== null) {
      game.word.placed[i] = null;
      cleared = true;
    }
  }
  game.selected = firstEmptyBlank(game);
  return cleared;
}

/**
 * Reveal one unfilled blank's vowel for HINT_COST points. The revealed
 * letter locks in green; it does not count as the player's own placement.
 */
export function useHint(game) {
  if (game.screen !== SCREEN_PLAY || !game.word) return null;
  const index = firstEmptyBlank(game);
  if (index < 0) return null;
  if (game.score < HINT_COST) return null;
  game.score -= HINT_COST;
  game.hintsUsed += 1;
  game.word.placed[index] = game.word.word[index];
  game.word.hinted[index] = true;
  game.word.locked[index] = true;
  game.selected = firstEmptyBlank(game);
  game.message = `Hint: the vowel is ${game.word.word[index]}. (−${HINT_COST} pts)`;
  game.messageKind = 'info';
  return game.word.word[index];
}

/**
 * CRACK IT: check the placed vowels against the word. A fully right word
 * banks points and deals the next one; a wrong one bounces the wrong vowels
 * back to the tray, costs WRONG_PENALTY points and breaks the streak.
 * Returns null when the word is not full yet.
 */
export function crackWord(game) {
  if (game.screen !== SCREEN_PLAY || !game.word) return null;
  const word = game.word;
  if (firstEmptyBlank(game) >= 0) return null;
  const wrong = [];
  for (let i = 0; i < word.word.length; i += 1) {
    if (word.skeleton[i] === null && word.placed[i] !== word.word[i]) wrong.push(i);
  }
  if (wrong.length > 0) {
    for (const i of wrong) {
      word.placed[i] = null;
      word.wrongOnWord += 1;
    }
    game.score = Math.max(0, game.score - WRONG_PENALTY);
    game.streak = 0;
    game.wrongCracks += 1;
    game.selected = firstEmptyBlank(game);
    game.message =
      wrong.length === 1
        ? 'One vowel is wrong — it bounced back to the tray. (−10 pts)'
        : `${wrong.length} vowels are wrong — they bounced back. (−10 pts)`;
    game.messageKind = 'bad';
    game.award = null;
    return { correct: false, wrong };
  }
  // The word is cracked: work out the award and deal the next one.
  const secondsTaken = TIME_LIMIT - game.timeLeft - word.dealtAt;
  const base = word.word.length * POINTS_PER_LETTER;
  const clean = word.wrongOnWord === 0 && word.hinted.every((hinted) => !hinted) ? CLEAN_BONUS : 0;
  const speed =
    secondsTaken <= SPEED_FAST_SECONDS ? SPEED_FAST_BONUS : secondsTaken <= SPEED_SLOW_SECONDS ? SPEED_SLOW_BONUS : 0;
  const streakBonus = Math.min(STREAK_BONUS_CAP, STREAK_BONUS_PER_LEVEL * game.streak);
  const total = base + clean + speed + streakBonus;
  game.score += total;
  game.streak += 1;
  game.bestStreak = Math.max(game.bestStreak, game.streak);
  game.solved += 1;
  // Only the vowels count toward accuracy: the consonants were never stolen.
  game.placedRight += word.skeleton.filter((letter) => letter === null).length;
  const cracked = word.word;
  game.award = { word: cracked, base, clean, speed, streak: streakBonus, total };
  game.message = `CRACKED! ${cracked} +${total} pts`;
  game.messageKind = 'good';
  dealWord(game);
  return { correct: true, word: cracked, award: game.award };
}

/** Advance the vault timer; the heist ends when it reaches zero. */
export function tick(game, dt) {
  if (game.screen !== SCREEN_PLAY) return;
  game.timeLeft = Math.max(0, game.timeLeft - dt);
  if (game.timeLeft <= 0) {
    game.screen = SCREEN_OVER;
    game.message = '';
    game.award = null;
  }
}

/** The end-of-heist numbers for the results screen. */
export function results(game) {
  const accuracy = game.placed === 0 ? 100 : Math.round((100 * game.placedRight) / Math.max(1, game.placed));
  return {
    score: game.score,
    solved: game.solved,
    bestStreak: game.bestStreak,
    accuracy,
    hintsUsed: game.hintsUsed,
    wrongCracks: game.wrongCracks,
    rank: rankFor(game.score),
  };
}
