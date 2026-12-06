// The puzzle chain: walking and using answer at once. Clicking a hotspot
// sends Wren walking to it; when she arrives the action runs. Using an
// inventory item on a hotspot does the same. Every wrong combination is
// gently refused in character, and only the story's own tool solves a puzzle.
import { ITEMS } from './config.js';
import { lookLine, maraOnItem, talkToMara } from './dialogue.js';
import { hotspotFoot, hotspotsForRoom } from './hotspots.js';
import { giveItem, hasItem, notice, sayLines, solvePuzzle, takeItem } from './state.js';

/** Send Wren walking to x; when she arrives, run `fn`. */
export function walkThen(state, x, fn) {
  state.wren.targetX = x;
  state.wren.walking = true;
  state.pending = fn;
}

/**
 * Wren has arrived: stand her at the target and run the pending action.
 * The browser loop calls this when her walk finishes; tests call it directly.
 */
export function arrive(state) {
  if (state.wren.targetX !== null) state.wren.x = state.wren.targetX;
  state.wren.targetX = null;
  state.wren.walking = false;
  const fn = state.pending;
  state.pending = null;
  if (fn) fn();
}

/** Click a hotspot: walk there, then act (using the selected item, if any). */
export function clickHotspot(state, id) {
  const found = hotspotsForRoom(state.room).find((h) => h.id === id);
  if (!found) return false;
  const item = state.selected;
  if (item) {
    walkThen(state, found.foot.x, () => applyUse(state, item, id));
  } else {
    walkThen(state, found.foot.x, () => doHotspot(state, id));
  }
  state.lastSound = 'step';
  return true;
}

/** Use an inventory item on a hotspot: walk there, then apply it. */
export function useItemOn(state, itemId, hotspotId) {
  const foot = hotspotFoot(hotspotId);
  walkThen(state, foot.x, () => applyUse(state, itemId, hotspotId));
  return true;
}

/** The bare-handed action for a hotspot: look, take, talk or travel. */
export function doHotspot(state, id) {
  switch (id) {
    case 'window':
    case 'portrait':
    case 'clock':
    case 'charts':
    case 'hanginglamp':
    case 'balcony':
    case 'ship':
      lookLine(state, id);
      state.lastSound = 'click';
      return true;
    case 'shelf': {
      if (!state.flags.oilCanTaken) {
        state.flags.oilCanTaken = true;
        giveItem(state, 'oilcan');
        solvePuzzle(state, 'oilcan');
        sayLines(state, 'Wren', ['The oil can — heavy, and full. Father kept it ready, even at the end.']);
        state.lastSound = 'take';
      } else {
        lookLine(state, 'shelf');
      }
      return true;
    }
    case 'drawer': {
      if (!state.flags.drawerOpen) {
        sayLines(state, 'Wren', ['Stuck fast. A year of damp has swollen the wood — it wants oil, not muscle.']);
      } else if (!state.flags.keyTaken) {
        state.flags.keyTaken = true;
        giveItem(state, 'windkey');
        sayLines(state, 'Wren', ['The brass winding key, warm from the drawer. It fits the great clock.']);
        state.lastSound = 'take';
      } else {
        lookLine(state, 'drawer');
      }
      return true;
    }
    case 'mara':
      talkToMara(state);
      return true;
    case 'stairdoor': {
      if (!state.flags.stairsOpen) {
        sayLines(state, 'Wren', ['Locked tight. The iron stair key hangs at Mara’s belt — she does not give it lightly.']);
      } else {
        travelTo(state, 'lamp', 560);
      }
      return true;
    }
    case 'hatch':
      travelTo(state, 'cellar', 420);
      return true;
    case 'steps':
      travelTo(state, 'workshop', 200);
      return true;
    case 'lampsteps':
      travelTo(state, 'workshop', 1100);
      return true;
    case 'drum':
      lookLine(state, 'drum');
      return true;
    case 'crates': {
      if (!state.flags.oilRefilled) {
        sayLines(state, 'Wren', ['The prism sleeps under the sailcloth — but the drum first. The lamp will want oil before glass.']);
      } else if (!state.flags.prismTaken) {
        state.flags.prismTaken = true;
        giveItem(state, 'prism');
        sayLines(state, 'Wren', ['The spare prism, wrapped in sailcloth. Clear as still water — and it fits my hand like it was waiting.']);
        state.lastSound = 'take';
        maybeSolveFill(state);
      } else {
        lookLine(state, 'crates');
      }
      return true;
    }
    case 'lamp': {
      if (!state.flags.lampFilled) lookLine(state, 'lamp');
      else if (!state.flags.prismFitted) sayLines(state, 'Wren', ['The lamp is full — but the lens is cracked clean across. The spare prism is in my pack.']);
      else sayLines(state, 'Wren', ['The prism sits true in the brass ring. One spark, and Gullstone speaks to the sea.']);
      return true;
    }
    case 'crank':
      sayLines(state, 'Wren', ['The crank turns the lens so the beam can sweep the sea. It will turn on its own, once the light is lit.']);
      return true;
    default:
      return false;
  }
}

/** Puzzle 5 completes when the lamp is filled and the prism is in hand. */
function maybeSolveFill(state) {
  if (state.flags.lampFilled && state.flags.prismTaken) solvePuzzle(state, 'fill');
}

/** Move Wren to another room, standing at the doorway. */
function travelTo(state, room, x) {
  state.room = room;
  state.wren.x = x;
  state.wren.targetX = null;
  state.wren.walking = false;
  state.selected = null;
  state.dialogue = null;
  state.lastSound = 'step';
  notice(state, room === 'cellar' ? 'The Stores Below — oil, prisms, and old charts.' : room === 'lamp' ? 'The Lamp Room — the great lens waits in the dark.' : '');
}

/** A gentle refusal in character: the wrong tool for this hotspot. */
function refuse(state, itemId, hotspotId) {
  const item = ITEMS[itemId];
  const label = hotspotLabel(hotspotId);
  const lines = [
    `No — the ${item ? item.name.toLowerCase() : 'that'} is no use on the ${label}.`,
    `The ${label} wants something else, not the ${item ? item.name.toLowerCase() : 'that'}.`,
  ];
  sayLines(state, 'Wren', [lines[Math.floor(Math.random() * lines.length)]]);
  state.lastSound = 'locked';
  return false;
}

function hotspotLabel(id) {
  for (const room of ['workshop', 'cellar', 'lamp']) {
    const found = hotspotsForRoom(room).find((h) => h.id === id);
    if (found) return found.label.toLowerCase();
  }
  return 'that';
}

/**
 * Apply an inventory item to a hotspot. True when the combination did
 * something real; false (and a gentle refusal) when it did not.
 */
export function applyUse(state, itemId, hotspotId) {
  if (!hasItem(state, itemId)) {
    sayLines(state, 'Wren', ['I do not carry that.']);
    return false;
  }
  // Showing Mara an item is always an answer, never a puzzle.
  if (hotspotId === 'mara') {
    maraOnItem(state, itemId);
    return true;
  }
  switch (`${itemId}:${hotspotId}`) {
    case 'oilcan:drawer': {
      if (state.flags.drawerOpen) return refuse(state, itemId, hotspotId);
      state.flags.drawerOpen = true;
      solvePuzzle(state, 'drawer');
      sayLines(state, 'Wren', ['A drop of oil on the runners — and the drawer sighs open. There, inside: the brass winding key.']);
      state.lastSound = 'take';
      return true;
    }
    case 'windkey:clock': {
      if (state.flags.clockWound) return refuse(state, itemId, hotspotId);
      state.flags.clockWound = true;
      solvePuzzle(state, 'clock');
      takeItem(state, 'windkey');
      giveItem(state, 'stairkey');
      sayLines(state, 'Mara Voss', [
        'Listen — she chimes! You wound her true, Wren. Your father would have smiled to hear that.',
        'Here. The iron stair key. The lamp room is yours now — but the lamp wants oil before fire. Mind the cellar hatch.',
      ]);
      state.lastSound = 'chime';
      return true;
    }
    case 'stairkey:stairdoor': {
      if (state.flags.stairsOpen) return refuse(state, itemId, hotspotId);
      state.flags.stairsOpen = true;
      solvePuzzle(state, 'stairs');
      takeItem(state, 'stairkey');
      sayLines(state, 'Wren', ['The iron key turns, and the stair door swings open on the dark above. The lamp room.']);
      state.lastSound = 'take';
      travelTo(state, 'lamp', 560);
      return true;
    }
    case 'oilcan:drum': {
      if (state.flags.oilRefilled) return refuse(state, itemId, hotspotId);
      state.flags.oilRefilled = true;
      sayLines(state, 'Wren', ['The can drinks deep from the drum. Full to the brim — and there, under the sailcloth, the spare prism.']);
      state.lastSound = 'take';
      return true;
    }
    case 'oilcan:lamp': {
      if (!state.flags.oilRefilled) {
        sayLines(state, 'Wren', ['The can is near empty. The drum below is full — fill it there first.']);
        state.lastSound = 'locked';
        return false;
      }
      if (state.flags.lampFilled) return refuse(state, itemId, hotspotId);
      state.flags.lampFilled = true;
      takeItem(state, 'oilcan');
      sayLines(state, 'Wren', ['Oil glugs into the great lamp. It is full — but the lens is cracked clean across. The spare prism is in my pack.']);
      state.lastSound = 'take';
      maybeSolveFill(state);
      return true;
    }
    case 'prism:lamp': {
      if (!state.flags.lampFilled) {
        sayLines(state, 'Wren', ['The lamp is dry. Fill it first — a prism in a dry lamp is only glass.']);
        state.lastSound = 'locked';
        return false;
      }
      if (state.flags.prismFitted) return refuse(state, itemId, hotspotId);
      state.flags.prismFitted = true;
      takeItem(state, 'prism');
      sayLines(state, 'Wren', ['The spare prism settles into the brass ring with a click, true as a key in a lock. Now — the flint.']);
      state.lastSound = 'take';
      return true;
    }
    case 'flint:lamp': {
      if (!state.flags.lampFilled) {
        sayLines(state, 'Wren', ['No oil, no fire. Fill the lamp first.']);
        state.lastSound = 'locked';
        return false;
      }
      if (!state.flags.prismFitted) {
        sayLines(state, 'Wren', ['The lens is cracked clean across — a spark would only scatter. Fit the spare prism first.']);
        state.lastSound = 'locked';
        return false;
      }
      state.flags.beaconLit = true;
      solvePuzzle(state, 'light');
      state.screen = 'ending';
      state.dialogue = null;
      state.notice = '';
      state.selected = null;
      state.lastSound = 'fanfare';
      return true;
    }
    default:
      return refuse(state, itemId, hotspotId);
  }
}
