// Boot and the one loop: input is read every frame, Wren walks toward her
// target, the clock counts down to midnight, and the renderer paints what
// is there. Click a hotspot and Wren walks to it, then the action runs.
//
// ?shot=start|cellar|play|end stages that scene instead of running the
// loop, paints it twice and sets window.__shotReady for a screenshot.
import { VIEW_H, VIEW_W } from './config.js';
import { ensureAudio, playSound, setMuted, startStorm } from './audio.js';
import { clickDialogue } from './dialogue.js';
import { hotspotAt } from './hotspots.js';
import { arrive, clickHotspot } from './puzzles.js';
import { renderFrame, SCREEN_ENDING, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { stageShot } from './shots.js';
import { advanceDialogue, newGameState, stepWalk, tickClock } from './state.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const ctx = canvas.getContext('2d');
const state = newGameState();

/** Translate a pointer event into the canvas's 1280x800 coordinates. */
function toGameCoords(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW_W,
    y: ((event.clientY - rect.top) / rect.height) * VIEW_H,
  };
}

/** Which inventory slot, if any, holds (x, y). */
function inventorySlotAt(x, y) {
  if (y < 728 || y > 784) return -1;
  for (let i = 0; i < state.inventory.length; i += 1) {
    const sx = 150 + i * 76;
    if (x >= sx && x <= sx + 64) return i;
  }
  return -1;
}

function announce(message) {
  status.textContent = message;
}

function playQueuedSound() {
  if (state.lastSound) {
    playSound(state.lastSound);
    state.lastSound = null;
  }
}

function runShot(name) {
  stageShot(name, state);
  // Screenshots are clean: park the cursor off-screen so its ring and label
  // never sit on the painted scene.
  state.mouse = { x: -100, y: -100 };
  let painted = 0;
  function paint() {
    renderFrame(ctx, state, 1.2);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  let last = performance.now();

  canvas.addEventListener('mousemove', (event) => {
    const p = toGameCoords(event);
    state.mouse = p;
    const hot = hotspotAt(state.room, p.x, p.y);
    state.hover = hot ? hot.id : null;
    canvas.style.cursor = 'none';
  });

  canvas.addEventListener('click', (event) => {
    ensureAudio();
    startStorm();
    const p = toGameCoords(event);
    state.mouse = p;
    if (state.screen === SCREEN_TITLE) {
      state.screen = SCREEN_PLAY;
      announce('Playing. Light the beacon before midnight.');
      return;
    }
    if (state.screen === SCREEN_ENDING) {
      Object.assign(state, newGameState());
      state.screen = SCREEN_PLAY;
      announce('Playing again. Light the beacon before midnight.');
      return;
    }
    if (state.help) {
      state.help = false;
      return;
    }
    if (state.dialogue) {
      clickDialogue(state);
      playQueuedSound();
      return;
    }
    const slot = inventorySlotAt(p.x, p.y);
    if (slot !== -1) {
      const id = state.inventory[slot];
      state.selected = state.selected === id ? null : id;
      playSound('click');
      return;
    }
    const hot = hotspotAt(state.room, p.x, p.y);
    if (hot) {
      clickHotspot(state, hot.id);
      playQueuedSound();
      return;
    }
    // Bare floor: just walk there.
    if (p.y < 640) {
      state.wren.targetX = Math.max(40, Math.min(VIEW_W - 40, p.x));
      state.wren.walking = true;
      state.pending = null;
      state.selected = null;
      playSound('step');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (state.help) state.help = false;
      else if (state.selected) state.selected = null;
      else if (state.dialogue) advanceDialogue(state);
    } else if (event.key === 'm' || event.key === 'M') {
      state.muted = !state.muted;
      setMuted(state.muted);
    } else if (event.key === 'h' || event.key === 'H') {
      state.help = !state.help;
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) state.help = state.help;
  });

  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.25);
    last = now;
    if (state.screen === SCREEN_PLAY) {
      tickClock(state, dt);
      if (stepWalk(state, dt)) arrive(state);
      playQueuedSound();
    }
    renderFrame(ctx, state, now / 1000);
  }

  announce('The Last Light of Gullstone. Click to begin.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
