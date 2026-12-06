// Dialogue: what Mara says at each stage of the story, what she says
// about each item Wren shows her, and Wren's look-lines.
import { LOOK_LINES, MARA_ON_ITEM, MARA_TALK } from './config.js';
import { advanceDialogue, sayLines } from './state.js';

/** Mara's lines for the current stage (puzzles solved so far). */
export function maraLines(state) {
  const stage = Math.min(state.solved, 6);
  return MARA_TALK[stage] || MARA_TALK[0];
}

/** Talk to Mara: her stage lines, spoken in the dialogue bar. */
export function talkToMara(state) {
  sayLines(state, 'Mara Voss', maraLines(state));
  state.lastSound = 'talk';
}

/** Show Mara an item: she answers that item in character. */
export function maraOnItem(state, itemId) {
  const lines = MARA_ON_ITEM[itemId];
  if (lines) sayLines(state, 'Mara Voss', lines);
  else sayLines(state, 'Mara Voss', ['A keeper’s tools, all of them. Mind you use them true.']);
  state.lastSound = 'talk';
}

/** Wren's look-line for a hotspot, spoken as herself. */
export function lookLine(state, hotspotId) {
  const line = LOOK_LINES[hotspotId];
  if (line) sayLines(state, 'Wren', [line]);
  return line;
}

/** Advance the dialogue on click; true when a line was showing. */
export function clickDialogue(state) {
  if (!state.dialogue) return false;
  advanceDialogue(state);
  state.lastSound = 'click';
  return true;
}
