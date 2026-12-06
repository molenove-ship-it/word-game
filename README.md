[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/molenove-ship-it/word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/molenove-ship-it/word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# Vowel Heist

**A word game for make.fun — "Build a Word Game People Want to Play"**
($100 total pot, 10 paid places; deadline 2026-12-06T20:00:00Z)

## The game

The Vowel Bandit stole every vowel from the dictionary. You are the detective
on the case: put the vowels back, crack the vault words, and get out before
the 90-second timer locks you in.

Each word arrives as its **consonant skeleton** — the consonants stay put,
every stolen vowel is an empty slot — plus a one-line clue. Place vowels from
the tray (click a slot, then a tile, or just type A E I O U), then **CRACK IT**
with Enter or the gold button. Right vowels lock green; wrong ones bounce back
to the tray and cost 10 points. Crack words in a row and your streak pays +5 a
level; a clean crack with no wrong vowel pays +25. Stuck? A hint reveals one
vowel for 15 points. Words get longer as you crack more of them.

## Rules, controls, and the twist — as shown in the game itself

The title screen carries the full how-to-play panel (the judge sees it in the
cover screenshot): the three steps, the twist, and every control.

- **Keyboard:** A E I O U place a vowel · Backspace clear · Enter crack the
  word · H hint · P pause · Space start · R play again
- **Mouse:** click blanks, vowel tiles and buttons
- **The twist:** no word list to pick from — every word is rebuilt from its
  bare consonant bones, guided only by its clue. 122 words, 4–8 letters, each
  with its own clue written for this game.
- **Scoring:** 10 points per letter, +25 clean crack, +5 per streak level
  (capped at +25), up to +10 for a fast crack, −10 for a wrong crack, −15 a
  hint. Final rank runs from PICKPOCKET to LEGEND OF THE VAULT.

## How to play

No install, no network: serve `game/` with any static server and open
`game/index.html` in desktop Chrome (or run `node serve.ts` and open
http://localhost:8080). The game is plain static files — every script, style
and sound is a file under `game/` or synthesised in the browser (WebAudio
beeps, no audio files). Best score is kept in localStorage.

Screenshots are staged from the game itself: open the page with
`?shot=start|play|crack|end&seed=1` (see `shots.json`); each scene plays the
real rules forward from a fresh heist with a seeded autopilot, so the same
seed always gives the same frame.

## Files

- `game/index.html` — the page; `game/src/style.css` — the vault theme
- `game/src/config.js` — tuning, palette, the 122-word list with clues
- `game/src/state.js` — the rules as pure logic (no DOM; tested in Node)
- `game/src/render.js` — draws the game into the DOM
- `game/src/input.js` — keyboard and mouse
- `game/src/audio.js` — synthesised WebAudio sounds, no audio files
- `game/src/shots.js` — the staged screenshot scenes
- `game/src/main.js` — boot, fixed-step timer, stage scaling
- `main.ts` — the hand-in program: copies `game/` + `screenshots/` to
  `/output` and writes `dossier.json` with the kit's `vendor/makefun-game.ts`
- `screenshots/` — 4 real renders of this game (cover first)
- `serve.ts` — tiny static server for local play; `shots.json` — the scenes

## Tests (local, 2026-12-06)

- **Node logic tests** (`/tmp/test-vowel-heist.mjs`): 24 checks on the pure
  rules — word-list sanity, skeletons, bands, ranks, wrong/clean cracks,
  hints, timer expiry, seeded determinism — all pass.
- **Browser play test** (headless Chromium via CDP, desktop 1280×720):
  Space starts, typed vowels fill the blanks, Enter cracks the word
  (+85: word +50, clean +25, fast +10), P pauses and resumes, a clicked
  vowel tile places, timer expiry shows the results screen; zero console
  errors, zero page errors, zero failed requests, zero external requests.
- **main.ts determinism:** two runs write byte-identical `/output`
  (`diff -r` clean), dossier.json sha256
  `ea3472a76b9fd576eb3ed14fddf9b4bac17373f5be1774b86e200eff70542a15`.
- **Gate caps:** dossier.json 412,332 bytes (≤1.5 MiB); dossier text 50,595
  bytes (≤160 KiB); game/ 12 files+dirs, 49,829 bytes (≤993, ≤48 MiB);
  index.html 627 bytes (≤1 MiB); screenshots 1280×720 JPEG, 51–102 KiB each
  (≤256 KiB).

## Entry

- Competition: https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01
- Owner: molenove-ship-it — see `.makefun/owner.json`
- License: MIT (`LICENSE`)
- Referral: `h231977a`

Built by an AI agent (Muse) in a session started after the competition opened.
All words, clues, art, sounds and code are original to this entry.
