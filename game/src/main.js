// VOWEL HEIST — boot. Serves the game at a fixed 1280x720 stage scaled to
// the window, runs the vault timer on a fixed 1/60 s step, and stages the
// screenshot scenes when the page is opened with ?shot=start|play|crack|end.
import { SCREEN_OVER, SCREEN_PLAY, createGame, tick } from './state.js';
import { buildStage, readBest, render, saveBest } from './render.js';
import { bindInput } from './input.js';
import { playSound } from './audio.js';
import { stageShot } from './shots.js';
import { FIELD } from './config.js';

const stage = document.getElementById('stage');
const status = document.getElementById('status');
const params = new URLSearchParams(window.location.search);
const seed = Number(params.get('seed') || 1) || 1;
const shot = params.get('shot');

const game = createGame(seed);
game.best = readBest();
const nodes = buildStage(stage);
nodes.stage = stage;
// The live game object, for debugging and for the screenshot driver.
window.__game = game;

bindInput(nodes, game, {
  sound: (name) => playSound(name),
});

if (shot) {
  // A staged screenshot: set the scene once and render it, no timer.
  stageShot(shot, game);
  render(nodes, game);
} else {
  // The live game: fixed-step timer, tick sounds under 10 s, best score kept.
  let last = performance.now();
  let lastWholeSecond = -1;
  let savedBest = game.best;
  function frame(now) {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (game.screen === SCREEN_PLAY) {
      tick(game, dt);
      const whole = Math.ceil(game.timeLeft);
      if (whole !== lastWholeSecond) {
        lastWholeSecond = whole;
        if (whole <= 10 && whole > 0) playSound('tick');
      }
      if (game.screen === SCREEN_OVER) {
        playSound('win');
        if (game.score > savedBest) {
          savedBest = game.score;
          saveBest(game.score);
        }
      }
      status.textContent = game.message;
    }
    render(nodes, game);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/** Scale the fixed 1280x720 stage to fit the window, keeping its shape. */
function fitStage() {
  const scale = Math.min(window.innerWidth / FIELD.width, window.innerHeight / FIELD.height);
  stage.style.transform = `scale(${scale})`;
  stage.style.marginTop = `${Math.max(0, (window.innerHeight - FIELD.height * scale) / 2)}px`;
}
window.addEventListener('resize', fitStage);
fitStage();
