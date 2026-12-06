// WebAudio synth only — no sound files. Clicks, steps, chimes, a beacon
// fanfare and a quiet storm-noise loop, all guarded so a silent browser
// never breaks the game. M mutes.
let ctx = null;
let stormNodes = null;
let muted = false;

/** Start (or resume) the shared AudioContext; safe to call any time. */
export function ensureAudio() {
  try {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

export function setMuted(value) {
  muted = value;
}

/** Play one named sound: click, step, take, talk, locked, chime, fanfare. */
export function playSound(name) {
  if (muted) return;
  const ac = ensureAudio();
  if (!ac) return;
  try {
    const now = ac.currentTime;
    if (name === 'click') blip(ac, now, 660, 0.05, 0.08);
    else if (name === 'step') blip(ac, now, 190, 0.05, 0.07);
    else if (name === 'take') {
      blip(ac, now, 520, 0.06, 0.1);
      blip(ac, now + 0.07, 780, 0.07, 0.1);
    } else if (name === 'talk') blip(ac, now, 440, 0.08, 0.06);
    else if (name === 'locked') {
      blip(ac, now, 160, 0.12, 0.12);
      blip(ac, now + 0.1, 130, 0.14, 0.12);
    } else if (name === 'chime') {
      [523, 659, 784, 1047].forEach((f, i) => blip(ac, now + i * 0.16, f, 0.5, 0.14));
    } else if (name === 'fanfare') {
      [392, 523, 659, 784, 1047].forEach((f, i) => blip(ac, now + i * 0.14, f, 0.4, 0.16));
      blip(ac, now + 0.8, 1319, 0.9, 0.18);
    }
  } catch {
    // A sound that cannot play is a sound skipped, never a crash.
  }
}

function blip(ac, when, freq, dur, vol) {
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = 'sine';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, when);
  gain.gain.linearRampToValueAtTime(vol, when + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, when + dur);
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start(when);
  osc.stop(when + dur + 0.05);
}

/** Start the quiet storm-noise loop (filtered noise, low and far away). */
export function startStorm() {
  const ac = ensureAudio();
  if (!ac || stormNodes) return;
  try {
    const len = ac.sampleRate * 2;
    const buffer = ac.createBuffer(1, len, ac.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i += 1) data[i] = Math.random() * 2 - 1;
    const src = ac.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    const filter = ac.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 320;
    const gain = ac.createGain();
    gain.gain.value = 0.035;
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ac.destination);
    src.start();
    stormNodes = { src, gain };
  } catch {
    stormNodes = null;
  }
}

/** Stop the storm loop. */
export function stopStorm() {
  try {
    if (stormNodes) stormNodes.src.stop();
  } catch {
    // Already stopped.
  }
  stormNodes = null;
}
