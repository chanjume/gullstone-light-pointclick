// The screenshot scenes behind ?shot=start|cellar|play|end. Each one plays
// the real rules forward from a fresh game — the same clicks a player
// makes — never by setting flags directly, except positioning Wren and
// clearing dialogue and the notice for the end shot.
import { newGameState, sayLines } from './state.js';
import { arrive, clickHotspot, useItemOn } from './puzzles.js';

/** One step of the real rules: click (or use) then let Wren arrive. */
function go(state, id) {
  clickHotspot(state, id);
  arrive(state);
}

/** One use of the real rules: use an item, then let Wren arrive. */
function use(state, item, id) {
  useItemOn(state, item, id);
  arrive(state);
}

/** Puzzles 1–4: oil can, drawer, clock, stair key — the road to the lamp room. */
function playToLampRoom(state) {
  go(state, 'shelf');
  use(state, 'oilcan', 'drawer');
  go(state, 'drawer');
  use(state, 'windkey', 'clock');
  use(state, 'stairkey', 'stairdoor');
}

/** Puzzles 1–5: on to the cellar, refill, prism, fill the lamp. */
function playToFilledLamp(state) {
  playToLampRoom(state);
  go(state, 'lampsteps');
  go(state, 'hatch');
  use(state, 'oilcan', 'drum');
  go(state, 'crates');
  go(state, 'steps');
  go(state, 'stairdoor');
  use(state, 'oilcan', 'lamp');
}

/**
 * Set `state` to the named scene and return it: start (workshop, opening
 * line), cellar (4 solved, Wren at the drum), play (lamp room, lamp filled,
 * lens cracked, 5 solved) or end (beacon lit, 6 of 6, ending screen).
 */
export function stageShot(name, state) {
  state.screen = 'play';
  state.spotlight = true;
  if (name === 'cellar') {
    playToLampRoom(state);
    go(state, 'lampsteps');
    go(state, 'hatch');
    state.wren.x = 420;
    sayLines(state, 'Wren', ['The oil drum, full to the brim. And there — the spare prism, under the sailcloth.']);
    return state;
  }
  if (name === 'play') {
    playToFilledLamp(state);
    state.wren.x = 560;
    sayLines(state, 'Wren', ['The lamp is full — but the lens is cracked clean across. The spare prism is in my pack.']);
    return state;
  }
  if (name === 'end') {
    playToFilledLamp(state);
    use(state, 'prism', 'lamp');
    use(state, 'flint', 'lamp');
    state.wren.x = 560;
    state.dialogue = null;
    state.notice = '';
    state.sparklesOff = true;
    state.spotlight = false;
    return state;
  }
  // start: the workshop, Mara's opening line, watch and flint in hand.
  state.wren.x = 300;
  sayLines(state, 'Mara Voss', ['The light is dark, Wren, and the Meridian Star rounds the rocks at midnight.']);
  return state;
}

/** A fresh state staged for `name` (used by the Node playthrough test). */
export function freshShot(name) {
  return stageShot(name, newGameState());
}
