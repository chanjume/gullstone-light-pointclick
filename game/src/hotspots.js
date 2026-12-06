// Hotspots: the clickable things in each room — their rectangles, the spot
// Wren walks to, their verb, and the golden sparkle that marks them.
import { FLOOR_Y } from './config.js';

// id, room, rect [x, y, w, h], foot {x, y}, verb, label.
const DEFS = [
  { id: 'window', room: 'workshop', rect: [90, 60, 190, 270], foot: { x: 180, y: FLOOR_Y }, verb: 'Look at', label: 'Storm window' },
  { id: 'portrait', room: 'workshop', rect: [330, 90, 110, 150], foot: { x: 385, y: FLOOR_Y }, verb: 'Look at', label: "Father's portrait" },
  { id: 'clock', room: 'workshop', rect: [560, 60, 120, 300], foot: { x: 620, y: FLOOR_Y }, verb: 'Look at', label: 'Great wall clock' },
  { id: 'shelf', room: 'workshop', rect: [760, 90, 230, 100], foot: { x: 875, y: FLOOR_Y }, verb: 'Take', label: 'Shelf' },
  { id: 'drawer', room: 'workshop', rect: [700, 420, 260, 130], foot: { x: 830, y: FLOOR_Y }, verb: 'Open', label: 'Stuck drawer' },
  { id: 'mara', room: 'workshop', rect: [990, 330, 90, 230], foot: { x: 1000, y: FLOOR_Y }, verb: 'Talk to', label: 'Old Mara Voss' },
  { id: 'stairdoor', room: 'workshop', rect: [1140, 300, 100, 260], foot: { x: 1160, y: FLOOR_Y }, verb: 'Unlock', label: 'Stair door' },
  { id: 'hatch', room: 'workshop', rect: [60, 480, 130, 80], foot: { x: 125, y: FLOOR_Y }, verb: 'Go down', label: 'Cellar hatch' },
  { id: 'steps', room: 'cellar', rect: [60, 380, 140, 180], foot: { x: 130, y: FLOOR_Y }, verb: 'Go up', label: 'Stone steps' },
  { id: 'drum', room: 'cellar', rect: [230, 400, 130, 160], foot: { x: 295, y: FLOOR_Y }, verb: 'Use', label: 'Oil drum' },
  { id: 'charts', room: 'cellar', rect: [545, 145, 190, 140], foot: { x: 640, y: FLOOR_Y }, verb: 'Look at', label: 'Old charts' },
  { id: 'hanginglamp', room: 'cellar', rect: [580, 60, 120, 140], foot: { x: 640, y: FLOOR_Y }, verb: 'Look at', label: 'Hanging lamp' },
  { id: 'crates', room: 'cellar', rect: [920, 380, 190, 180], foot: { x: 1015, y: FLOOR_Y }, verb: 'Look in', label: 'Crates' },
  { id: 'lampsteps', room: 'lamp', rect: [60, 380, 140, 180], foot: { x: 130, y: FLOOR_Y }, verb: 'Go down', label: 'Stone steps' },
  { id: 'lamp', room: 'lamp', rect: [392, 192, 256, 256], foot: { x: 520, y: FLOOR_Y }, verb: 'Use', label: 'Great lamp' },
  { id: 'crank', room: 'lamp', rect: [760, 460, 90, 70], foot: { x: 805, y: FLOOR_Y }, verb: 'Turn', label: 'Turning crank' },
  { id: 'balcony', room: 'lamp', rect: [950, 80, 260, 320], foot: { x: 1080, y: FLOOR_Y }, verb: 'Look at', label: 'Balcony window' },
  { id: 'ship', room: 'lamp', rect: [1010, 290, 130, 40], foot: { x: 1075, y: FLOOR_Y }, verb: 'Look at', label: 'Meridian Star' },
];

/** Every hotspot in `room`, in definition order. */
export function hotspotsForRoom(room) {
  return DEFS.filter((h) => h.room === room);
}

/** The hotspot whose rectangle holds (x, y) in `room`, or null. */
export function hotspotAt(room, x, y) {
  for (const h of DEFS) {
    if (h.room !== room) continue;
    const [hx, hy, hw, hh] = h.rect;
    if (x >= hx && x <= hx + hw && y >= hy && y <= hy + hh) return h;
  }
  return null;
}

/** Where Wren stands to use a hotspot. */
export function hotspotFoot(id) {
  const found = DEFS.find((h) => h.id === id);
  return found ? found.foot : { x: 640, y: FLOOR_Y };
}

/** Centre of a hotspot's rectangle (where its sparkle sits). */
export function hotspotCentre(id) {
  const found = DEFS.find((h) => h.id === id);
  if (!found) return { x: 640, y: 320 };
  const [x, y, w, h] = found.rect;
  return { x: x + w / 2, y: y + h / 2 };
}

/** The golden sparkle at a hotspot: a pulsing four-point star. */
export function drawSparkle(ctx, cx, cy, t, scale = 1) {
  const pulse = 1 + Math.sin(t * 3 + cx) * 0.15;
  const r = 11 * pulse * scale;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = '#ffd977';
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.quadraticCurveTo(2.5, -2.5, r, 0);
  ctx.quadraticCurveTo(2.5, 2.5, 0, r);
  ctx.quadraticCurveTo(-2.5, 2.5, -r, 0);
  ctx.quadraticCurveTo(-2.5, -2.5, 0, -r);
  ctx.fill();
  ctx.fillStyle = '#fff3c4';
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.32, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/** Sparkles over every hotspot in the room, with a ring on the hovered one. */
export function drawHotspotSparkles(ctx, state, t) {
  if (state.sparklesOff || state.screen === 'ending') return;
  for (const h of hotspotsForRoom(state.room)) {
    const c = hotspotCentre(h.id);
    drawSparkle(ctx, c.x, c.y, t);
    const hovered = state.hover === h.id;
    if (hovered || state.spotlight) {
      ctx.strokeStyle = 'rgba(255, 217, 119, 0.9)';
      ctx.lineWidth = 2;
      const [x, y, w, hh] = h.rect;
      ctx.strokeRect(x - 4, y - 4, w + 8, hh + 8);
    }
  }
}
