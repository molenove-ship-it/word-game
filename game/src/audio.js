// VOWEL HEIST — tiny synthesised sounds (WebAudio, no audio files, no
// network). The context is created on the first user gesture, so browsers
// that block autoplay stay silent until the player acts.
let context = null;

function audio() {
  if (context === null) {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      context = new AudioContext();
    } catch {
      context = false;
    }
  }
  return context || null;
}

function tone(frequency, seconds, type, gainValue, when = 0) {
  const ctx = audio();
  if (!ctx) return;
  if (ctx.state === 'suspended') void ctx.resume();
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  const start = ctx.currentTime + when;
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(gainValue, start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
  oscillator.connect(gain).connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + seconds + 0.05);
}

/** One named sound effect. */
export function playSound(name) {
  switch (name) {
    case 'place':
      tone(660, 0.07, 'triangle', 0.12);
      break;
    case 'select':
      tone(520, 0.05, 'triangle', 0.08);
      break;
    case 'deny':
      tone(180, 0.12, 'square', 0.06);
      break;
    case 'wrong':
      tone(220, 0.18, 'sawtooth', 0.08);
      tone(160, 0.22, 'sawtooth', 0.08, 0.08);
      break;
    case 'hint':
      tone(880, 0.1, 'sine', 0.1);
      tone(1174, 0.14, 'sine', 0.1, 0.09);
      break;
    case 'crack':
      tone(523, 0.1, 'triangle', 0.12);
      tone(659, 0.1, 'triangle', 0.12, 0.09);
      tone(784, 0.16, 'triangle', 0.12, 0.18);
      break;
    case 'go':
      tone(392, 0.09, 'triangle', 0.12);
      tone(523, 0.09, 'triangle', 0.12, 0.08);
      tone(659, 0.18, 'triangle', 0.12, 0.16);
      break;
    case 'pause':
      tone(440, 0.08, 'sine', 0.08);
      break;
    case 'tick':
      tone(980, 0.05, 'square', 0.05);
      break;
    case 'win':
      [523, 659, 784, 1046].forEach((frequency, index) => tone(frequency, 0.22, 'triangle', 0.12, index * 0.12));
      break;
    default:
      break;
  }
}
