// The two characters, drawn to read by silhouette: Wren in her blue coat
// and red scarf, Mara tall in her plum shawl with grey bun and spectacles.
import { FLOOR_Y, PALETTE } from './config.js';

/** Wren Halloway, the lamp-trimmer's apprentice. Walks with a leg swing and a bob. */
export function drawWren(ctx, state, t) {
  const w = state.wren;
  const bob = w.walking ? Math.abs(Math.sin(w.phase)) * 3 : Math.sin(t * 1.5) * 1;
  const x = w.x;
  const y = FLOOR_Y - bob;
  const swing = w.walking ? Math.sin(w.phase) * 9 : 0;
  ctx.save();
  ctx.translate(x, y);
  // Shadow.
  ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 22, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  // Legs.
  ctx.strokeStyle = '#241a12';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-4, -34);
  ctx.lineTo(-4 + swing, 0);
  ctx.moveTo(4, -34);
  ctx.lineTo(4 - swing, 0);
  ctx.stroke();
  // Blue coat.
  ctx.fillStyle = PALETTE.blue;
  ctx.beginPath();
  ctx.moveTo(-14, -36);
  ctx.quadraticCurveTo(0, -78, 14, -36);
  ctx.lineTo(11, -30);
  ctx.lineTo(-11, -30);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f2e3c2';
  ctx.beginPath();
  ctx.arc(-4, -58, 2.5, 0, Math.PI * 2);
  ctx.arc(4, -58, 2.5, 0, Math.PI * 2);
  ctx.fill();
  // Red scarf, fluttering.
  ctx.fillStyle = PALETTE.red;
  ctx.fillRect(-11, -74, 22, 8);
  ctx.beginPath();
  ctx.moveTo(8 * w.facing, -72);
  ctx.quadraticCurveTo(8 * w.facing + 16, -68 + Math.sin(t * 4) * 3, 8 * w.facing + 24, -64);
  ctx.lineTo(8 * w.facing + 20, -58);
  ctx.lineTo(8 * w.facing + 6, -64);
  ctx.closePath();
  ctx.fill();
  // Head and brown hair.
  ctx.fillStyle = '#e8c39a';
  ctx.beginPath();
  ctx.arc(0, -84, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#5a3a20';
  ctx.beginPath();
  ctx.arc(0, -88, 13, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-13, -88, 5, 18);
  // Satchel.
  ctx.fillStyle = '#8a6d3b';
  ctx.fillRect(-24 * w.facing - 6, -52, 12, 16);
  ctx.restore();
}

/** Old Mara Voss, the keeper — tall, plum shawl, grey bun, spectacles. */
export function drawMara(ctx, x, y, t) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 26, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  // Long plum shawl.
  ctx.fillStyle = PALETTE.plum;
  ctx.beginPath();
  ctx.moveTo(-22, -10);
  ctx.quadraticCurveTo(-26, -110, 0, -112);
  ctx.quadraticCurveTo(26, -110, 22, -10);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#7a4a7b';
  ctx.beginPath();
  ctx.moveTo(-22, -10);
  ctx.quadraticCurveTo(0, -60, 22, -10);
  ctx.lineTo(14, -10);
  ctx.quadraticCurveTo(0, -44, -14, -10);
  ctx.closePath();
  ctx.fill();
  // Hands, folded.
  ctx.fillStyle = '#e8c39a';
  ctx.beginPath();
  ctx.arc(-4, -62, 6, 0, Math.PI * 2);
  ctx.arc(5, -62, 6, 0, Math.PI * 2);
  ctx.fill();
  // Head, grey bun, spectacles.
  ctx.fillStyle = '#e8c39a';
  ctx.beginPath();
  ctx.arc(0, -124, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#b8b8b8';
  ctx.beginPath();
  ctx.arc(0, -134, 10, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -140, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#2c2418';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(-6, -124, 5, 0, Math.PI * 2);
  ctx.arc(6, -124, 5, 0, Math.PI * 2);
  ctx.moveTo(-1, -124);
  ctx.lineTo(1, -124);
  ctx.stroke();
  ctx.restore();
}
