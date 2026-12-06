// Constants, palette, items, puzzles, rooms and the story's lines for
// The Last Light of Gullstone — a point-and-click tale in three painted rooms.
export const VIEW_W = 1280;
export const VIEW_H = 800;
export const SCENE_H = 640;
export const DIALOGUE_Y = 640;
export const DIALOGUE_H = 80;
export const INVENTORY_Y = 720;
export const FLOOR_Y = 560;
export const MINUTES_TOTAL = 47;
export const SECONDS_PER_MINUTE = 20;

// Warm lamp-light palette: brass, plum, storm blue and candle cream.
export const PALETTE = {
  wall: '#c9b18c',
  wallDark: '#a98f68',
  floor: '#6d4a2f',
  floorDark: '#54371f',
  wood: '#4a2f1c',
  woodLight: '#6b4a2c',
  brass: '#d9a441',
  brassDark: '#9c6f1e',
  plum: '#5d3a5e',
  storm: '#1d2c44',
  stormDeep: '#101a2c',
  cream: '#f2e3c2',
  ink: '#241a12',
  dialogue: '#241a12',
  dialogueLine: '#d9a441',
  red: '#a33327',
  blue: '#2e5d7a',
};

export const ITEMS = {
  watch: { id: 'watch', name: 'Pocket Watch', blurb: "Father's watch. It stopped at 11:13, the night he died." },
  flint: { id: 'flint', name: 'Flint Striker', blurb: 'One good spark, if the lamp is ready for it.' },
  oilcan: { id: 'oilcan', name: 'Oil Can', blurb: 'Heavy with lamp oil. It sloshes when you walk.' },
  windkey: { id: 'windkey', name: 'Brass Winding Key', blurb: 'A brass key, warm from the drawer. It fits the great clock.' },
  stairkey: { id: 'stairkey', name: 'Iron Stair Key', blurb: 'Old Mara pressed it into my hand. The lamp room waits.' },
  prism: { id: 'prism', name: 'Prism Lens', blurb: 'The spare prism, wrapped in sailcloth. Clear as still water.' },
  rag: { id: 'rag', name: 'Oiled Rag', blurb: 'Smells of lamp oil and old storms. Good for wiping glass.' },
};

// The six puzzles, in story order. Each one is solved by the one tool the
// story has just handed Wren; every other combination is gently refused.
export const PUZZLES = [
  { id: 'oilcan', name: 'Take the oil can' },
  { id: 'drawer', name: 'Oil the stuck drawer' },
  { id: 'clock', name: 'Wind the great wall clock' },
  { id: 'stairs', name: 'Unlock the lamp-room stair' },
  { id: 'fill', name: 'Fill the great lamp' },
  { id: 'light', name: 'Light the beacon' },
];

export const ROOMS = {
  workshop: { id: 'workshop', name: "The Keeper's Workshop", tagline: 'Storms, clocks, and a keeper who waits.' },
  cellar: { id: 'cellar', name: 'The Stores Below', tagline: 'Oil, prisms, and old charts.' },
  lamp: { id: 'lamp', name: 'The Lamp Room', tagline: 'The great lens waits in the dark.' },
};

// What Old Mara Voss says, by how many puzzles Wren has solved. She remembers.
export const MARA_TALK = {
  0: [
    'The light is dark, Wren, and the Meridian Star rounds the rocks at midnight.',
    'Forty-seven minutes. A keeper earns her key — wind my wall clock first, and we shall see what you are made of.',
  ],
  1: [
    'The drawer gave way, did it? Your father oiled that drawer every spring. The key is inside — take it, and be gentle with the old clock.',
  ],
  2: [
    'Listen — she chimes! You wound her true, Wren. Your father would have smiled to hear that.',
    'Here. The iron stair key. The lamp room is yours now — but the lamp wants oil before fire. Mind the cellar hatch.',
  ],
  3: [
    'Up the stair, child. The lamp wants oil before fire, and the prism in the cellar wants a careful hand.',
  ],
  4: [
    'The drum is full, the prism is found. Fill the lamp, fit the prism, and strike the flint — in that order, mind.',
  ],
  5: [
    'Strike the flint, Wren — and let Gullstone speak to the sea.',
  ],
  6: [
    'There she burns! Oh, Wren — tonight, you are the keeper of Gullstone.',
  ],
};

// What Mara says when Wren shows her an item.
export const MARA_ON_ITEM = {
  watch: ["Your father's watch. He wound it every night at nine, and never once forgot.", 'It stopped the night he died. Keep it close, Wren.'],
  flint: ['One spark is all a lamp needs — if the oil is in and the glass is true.'],
  oilcan: ['Oil is the keeper’s blood, child. Mind you spill none on the charts.'],
  windkey: ['That key has wound my clock forty winters. It knows the way.'],
  stairkey: ['You hold it like a keeper already. Up you go.'],
  prism: ['The spare prism — fit it true, and the light will reach the far rocks.'],
  rag: ['A rag for the glass. A keeper’s hands are never idle.'],
};

// Wren's look-lines: what she says when she studies a thing.
export const LOOK_LINES = {
  window: ['Rain hammers the glass, and the sea is black as ink. Somewhere out there, the Meridian Star is coming.'],
  portrait: ["Father, in his keeper's coat, smiling like the storm was a joke. 'A light kept is a life kept.'"],
  clock: ['The great wall clock. Its hands stopped at eleven thirteen, and the pendulum hangs still as a held breath.'],
  shelf: ['The shelf holds the oil can, the tea tin, and a row of jars your father labelled in his careful hand.'],
  drawer: ['The workbench drawer, stuck fast for a year. The brass handle is worn smooth where Father pulled at it.'],
  drum: ['The oil drum, stencilled LAMP OIL, full to the brim. It smells of long winters.'],
  charts: ['Old charts of the Gullstone rocks, pricked with pins where ships have come to grief.'],
  crates: ['Crates under sailcloth. Something glass-shaped sleeps beneath the canvas.'],
  hanginglamp: ['One small lamp burns down here, swaying a little with the storm. Its light is warm and kind.'],
  lamp: ['The great Fresnel lens, brass and glass, cracked clean across. Dark now — but the shape of light is still in it.'],
  crank: ['The turning crank, on its brass plate. It turns the lens so the beam can sweep the sea.'],
  balcony: ['From the balcony the rocks show black against the sea. The Meridian Star rides in, her windows lit like a small town.'],
  ship: ['The Meridian Star, all her windows lit, steering for the rocks. Forty-seven minutes, and then she is here.'],
  steps: ['Stone steps, worn in the middle by a hundred years of keepers’ boots.'],
  stairdoor: ['The stair door, iron-bound, locked tight. The lamp room waits above.'],
  hatch: ['The cellar hatch, its ring cold in my hand. The stores below smell of oil and old rope.'],
};
