// The screenshot scenes behind ?shot=start|play|crack|end. Each one plays the
// real rules forward from a fresh heist, steered by a simple autopilot (put
// the word's true vowels back, in order), so the frame is what a short game
// really looks like and the same seed always gives the same frame.
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE, crackWord, placeVowel, startHeist, tick } from './state.js';

/** The autopilot's move: place the word's next true vowel, then crack it. */
function autopilotStep(game) {
  const word = game.word;
  if (!word) return;
  for (let i = 0; i < word.word.length; i += 1) {
    if (word.skeleton[i] === null && word.placed[i] === null) {
      game.selected = i;
      placeVowel(game, word.word[i]);
      return;
    }
  }
  crackWord(game);
}

/** Run the game forward `seconds` at 60 steps a second, the autopilot playing
 * at a human pace: one move about every 0.7 s, so a whole heist cracks a
 * couple of dozen words — a strong player's heist, not a machine-gun one. */
function fastForward(game, seconds) {
  const steps = Math.round(seconds * 60);
  for (let step = 0; step < steps; step += 1) {
    if (game.screen !== SCREEN_PLAY) break;
    if (step % 72 === 0) autopilotStep(game);
    tick(game, 1 / 60);
  }
}

/**
 * Set `game` to the named scene (start, play, crack or end; any other name
 * is start) and return the screen to show. The play scene is a heist already
 * two words in, mid-word with two vowels placed; the crack scene is the
 * moment just after a word is cracked, award breakdown showing; the end
 * scene is a whole heist played out to the vault locking.
 */
export function stageShot(name, game) {
  if (name === 'play' || name === 'crack' || name === 'end') {
    startHeist(game);
    if (name === 'play') {
      // Crack two words outright, then place two vowels of the third.
      for (let solved = 0; solved < 2; solved += 1) {
        while (game.screen === SCREEN_PLAY && game.solved === solved) autopilotStep(game);
      }
      const word = game.word;
      let placed = 0;
      for (let i = 0; i < word.word.length && placed < 2; i += 1) {
        if (word.skeleton[i] === null) {
          game.selected = i;
          placeVowel(game, word.word[i]);
          placed += 1;
        }
      }
      game.message = 'Two vowels in — the word is taking shape.';
      game.messageKind = 'info';
      // Burn some vault time so the timer reads mid-heist.
      tick(game, 28);
      return { screen: SCREEN_PLAY };
    }
    if (name === 'crack') {
      while (game.screen === SCREEN_PLAY && game.solved === 0) autopilotStep(game);
      tick(game, 6);
      return { screen: SCREEN_PLAY };
    }
    // end: play the whole heist out; the autopilot cracks every word.
    fastForward(game, 95);
    return { screen: SCREEN_OVER };
  }
  return { screen: SCREEN_TITLE };
}
