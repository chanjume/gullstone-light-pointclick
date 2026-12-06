// The game's state: one plain object, made fresh by newGameState, and the
// small verbs that change it (give, take, solve, speak, notice).
import { FLOOR_Y, MINUTES_TOTAL, PUZZLES } from './config.js';

/** A fresh game: Wren in the workshop, watch and flint in her satchel. */
export function newGameState() {
  return {
    room: 'workshop',
    screen: 'title',
    wren: { x: 300, y: FLOOR_Y, targetX: null, walking: false, facing: 1, phase: 0 },
    inventory: ['watch', 'flint'],
    selected: null,
    solved: 0,
    solvedIds: [],
    flags: {
      drawerOpen: false,
      clockWound: false,
      stairsOpen: false,
      oilRefilled: false,
      prismTaken: false,
      lampFilled: false,
      prismFitted: false,
      beaconLit: false,
    },
    dialogue: null,
    notice: '',
    minutesLeft: MINUTES_TOTAL,
    elapsedSeconds: 0,
    hover: null,
    mouse: { x: 640, y: 300 },
    muted: false,
    help: false,
    spotlight: false,
    sparklesOff: false,
    pending: null,
    lastSound: null,
    startedAt: 0,
  };
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function giveItem(state, id) {
  if (!hasItem(state, id)) state.inventory.push(id);
}

export function takeItem(state, id) {
  const at = state.inventory.indexOf(id);
  if (at !== -1) state.inventory.splice(at, 1);
  if (state.selected === id) state.selected = null;
}

/** Mark a puzzle solved (once), count it, and remember its name. */
export function solvePuzzle(state, id) {
  if (state.solvedIds.includes(id)) return false;
  state.solvedIds.push(id);
  state.solved = state.solvedIds.length;
  return true;
}

export function puzzleSolved(state, id) {
  return state.solvedIds.includes(id);
}

export function puzzleName(id) {
  const found = PUZZLES.find((p) => p.id === id);
  return found ? found.name : id;
}

/** Show a speaker's lines in the dialogue bar (click to continue). */
export function sayLines(state, speaker, lines) {
  state.dialogue = { speaker, lines: lines.slice(), index: 0 };
}

/** Advance the dialogue one line; clear it when the last line is read. */
export function advanceDialogue(state) {
  if (!state.dialogue) return false;
  state.dialogue.index += 1;
  if (state.dialogue.index >= state.dialogue.lines.length) state.dialogue = null;
  return true;
}

/** The one-line hint under the scene (the "notice" line). */
export function notice(state, text) {
  state.notice = text;
}

/** Midnight timer: one story-minute per twenty real seconds, floor at zero. */
export function minutesLeft(state) {
  return Math.max(0, MINUTES_TOTAL - Math.floor(state.elapsedSeconds / 20));
}

/** Move the clock forward by dt real seconds and refresh the countdown. */
export function tickClock(state, dt) {
  if (state.screen !== 'play') return;
  state.elapsedSeconds += dt;
  state.minutesLeft = minutesLeft(state);
}

/** Wren walks toward her target; true when she has arrived. */
export function stepWalk(state, dt) {
  const wren = state.wren;
  if (wren.targetX === null) {
    wren.walking = false;
    return true;
  }
  const speed = 260;
  const dx = wren.targetX - wren.x;
  const step = speed * dt;
  if (Math.abs(dx) <= step) {
    wren.x = wren.targetX;
    wren.targetX = null;
    wren.walking = false;
    return true;
  }
  wren.x += Math.sign(dx) * step;
  wren.facing = dx > 0 ? 1 : -1;
  wren.walking = true;
  wren.phase += dt * 10;
  return false;
}
