// The cursor that says what answers back: a brass ring, a hover label of
// "Verb Object", and the selected item riding under it.
import { ITEMS } from './config.js';
import { drawItemIcon } from './icons.js';
import { hotspotAt } from './hotspots.js';

/** The label under the cursor: "Verb Object", or the selected item's name. */
export function cursorLabel(state) {
  const hovered = state.hover ? hotspotAt(state.room, state.mouse.x, state.mouse.y) : null;
  const item = state.selected ? ITEMS[state.selected] : null;
  if (item && hovered) return `Use ${item.name} on ${hovered.label}`;
  if (item) return item.name;
  if (hovered) return `${hovered.verb} ${hovered.label}`;
  if (state.dialogue) return 'Click to continue';
  return '';
}

/** Draw the brass-ring cursor and its label at the mouse position. */
export function drawCursor(ctx, state) {
  const { x, y } = state.mouse;
  ctx.save();
  ctx.strokeStyle = '#ffd977';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, 11, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#ffd977';
  ctx.beginPath();
  ctx.arc(x, y, 2.5, 0, Math.PI * 2);
  ctx.fill();
  // The selected item rides under the cursor.
  if (state.selected) {
    ctx.globalAlpha = 0.9;
    drawItemIcon(ctx, state.selected, x, y + 30, 30);
    ctx.globalAlpha = 1;
  }
  const label = cursorLabel(state);
  if (label) {
    ctx.font = 'italic 15px Georgia, serif';
    const w = ctx.measureText(label).width;
    ctx.fillStyle = 'rgba(20, 14, 8, 0.85)';
    ctx.fillRect(x + 14, y + 8, w + 16, 24);
    ctx.strokeStyle = '#d9a441';
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 14, y + 8, w + 16, 24);
    ctx.fillStyle = '#f2e3c2';
    ctx.fillText(label, x + 22, y + 25);
  }
  ctx.restore();
}
