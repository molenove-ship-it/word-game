// VOWEL HEIST — keyboard and mouse. Every action goes through the state
// module, so a click and a keypress that do the same thing share one code
// path. Keyboard: A E I O U place a vowel, Backspace clears, Enter cracks,
// H hints, P pauses, Space starts, R restarts. Mouse: click a blank to
// select it, a vowel tile to place it, or any button.
import {
  SCREEN_OVER,
  SCREEN_PAUSE,
  SCREEN_PLAY,
  SCREEN_TITLE,
  clearBlank,
  clearWord,
  crackWord,
  placeVowel,
  startHeist,
  useHint,
} from './state.js';
import { isVowel } from './state.js';

/**
 * Wire up input on the stage. `hooks` carries what input cannot do itself:
 * sounds and the pause/resume bookkeeping (the timer must not run while
 * paused, so main.js owns the clock).
 */
export function bindInput(nodes, game, hooks) {
  const stage = nodes.stage;

  function onPlace(vowel) {
    if (game.screen !== SCREEN_PLAY) return;
    if (placeVowel(game, vowel)) hooks.sound('place');
  }

  function onCrack() {
    if (game.screen !== SCREEN_PLAY) return;
    const result = crackWord(game);
    if (result === null) {
      game.message = 'Fill every blank first — then CRACK IT.';
      game.messageKind = 'info';
      hooks.sound('deny');
    } else if (result.correct) {
      hooks.sound('crack');
    } else {
      hooks.sound('wrong');
    }
  }

  function onHint() {
    if (game.screen !== SCREEN_PLAY) return;
    const revealed = useHint(game);
    hooks.sound(revealed === null ? 'deny' : 'hint');
  }

  function onPauseToggle() {
    if (game.screen === SCREEN_PLAY) {
      game.screen = SCREEN_PAUSE;
      hooks.sound('pause');
    } else if (game.screen === SCREEN_PAUSE) {
      game.screen = SCREEN_PLAY;
      hooks.sound('place');
    }
  }

  function onStart() {
    if (game.screen !== SCREEN_TITLE && game.screen !== SCREEN_OVER) return;
    startHeist(game);
    hooks.sound('go');
  }

  // Mouse: blanks, vowel tiles and buttons, all by delegation on the stage.
  stage.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    if (target.id === 'btn-start' || target.id === 'btn-again') {
      onStart();
      return;
    }
    if (target.id === 'btn-resume') {
      onPauseToggle();
      return;
    }
    if (target.id === 'btn-crack') {
      onCrack();
      return;
    }
    if (target.id === 'btn-hint') {
      onHint();
      return;
    }
    if (target.id === 'btn-clear') {
      if (clearWord(game)) hooks.sound('place');
      return;
    }
    if (target.id === 'btn-pause') {
      onPauseToggle();
      return;
    }
    const tile = target.closest('.letter-tile.blank');
    if (tile) {
      const index = Number(tile.dataset.index);
      if (game.screen === SCREEN_PLAY && game.word && game.word.skeleton[index] === null) {
        game.selected = index;
        hooks.sound('select');
      }
      return;
    }
    const vowelTile = target.closest('.vowel-tile');
    if (vowelTile) onPlace(vowelTile.dataset.vowel);
  });

  // Keyboard.
  window.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    const key = event.key.toUpperCase();
    if (key === ' ' || key === 'ENTER') {
      if (game.screen === SCREEN_TITLE || game.screen === SCREEN_OVER) {
        event.preventDefault();
        onStart();
        return;
      }
    }
    if (game.screen === SCREEN_PLAY) {
      if (isVowel(key) && key.length === 1) {
        onPlace(key);
      } else if (event.key === 'Backspace') {
        event.preventDefault();
        if (clearBlank(game)) hooks.sound('place');
      } else if (event.key === 'Enter') {
        onCrack();
      } else if (key === 'H') {
        onHint();
      } else if (key === 'P' || event.key === 'Escape') {
        onPauseToggle();
      }
    } else if (game.screen === SCREEN_PAUSE && (key === 'P' || event.key === 'Escape' || event.key === 'Enter')) {
      onPauseToggle();
    } else if (game.screen === SCREEN_OVER && key === 'R') {
      onStart();
    }
  });
}
