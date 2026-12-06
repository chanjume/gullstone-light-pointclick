// Vector icons for the seven inventory objects, drawn on the canvas so the
// game needs no image files at all. Each icon is centred on (cx, cy).
import { PALETTE } from './config.js';

/** Draw one item's icon at (cx, cy), roughly `size` pixels across. */
export function drawItemIcon(ctx, id, cx, cy, size) {
  const s = size / 48;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  if (id === 'watch') drawWatch(ctx);
  else if (id === 'flint') drawFlint(ctx);
  else if (id === 'oilcan') drawOilCan(ctx);
  else if (id === 'windkey') drawWindKey(ctx);
  else if (id === 'stairkey') drawStairKey(ctx);
  else if (id === 'prism') drawPrism(ctx);
  else if (id === 'rag') drawRag(ctx);
  ctx.restore();
}

function drawWatch(ctx) {
  ctx.strokeStyle = PALETTE.brass;
  ctx.fillStyle = '#f7ecd2';
  ctx.beginPath();
  ctx.arc(0, 2, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, -16, 5, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = PALETTE.ink;
  ctx.beginPath();
  ctx.moveTo(0, 2);
  ctx.lineTo(0, -7);
  ctx.moveTo(0, 2);
  ctx.lineTo(7, 5);
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.beginPath();
  ctx.arc(0, 2, 1.8, 0, Math.PI * 2);
  ctx.fill();
}

function drawFlint(ctx) {
  ctx.fillStyle = '#8d99a6';
  ctx.strokeStyle = '#5d6b7a';
  ctx.beginPath();
  ctx.moveTo(-16, 10);
  ctx.lineTo(-4, -12);
  ctx.lineTo(12, -8);
  ctx.lineTo(16, 10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-14, 14);
  ctx.lineTo(14, -14);
  ctx.stroke();
  ctx.fillStyle = '#ffd977';
  ctx.beginPath();
  ctx.moveTo(16, -16);
  ctx.lineTo(19, -9);
  ctx.lineTo(13, -10);
  ctx.closePath();
  ctx.fill();
}

function drawOilCan(ctx) {
  ctx.fillStyle = '#b07a2e';
  ctx.strokeStyle = '#7a5216';
  ctx.beginPath();
  ctx.moveTo(-12, -6);
  ctx.lineTo(-12, 14);
  ctx.lineTo(10, 14);
  ctx.lineTo(10, -6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-12, -6);
  ctx.lineTo(-2, -14);
  ctx.lineTo(10, -6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#7a5216';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(10, 2);
  ctx.lineTo(18, -10);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-12, 2);
  ctx.arc(-15, 2, 4, Math.PI / 2, Math.PI * 1.5);
  ctx.stroke();
}

function drawWindKey(ctx) {
  ctx.strokeStyle = PALETTE.brass;
  ctx.fillStyle = PALETTE.brass;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(-8, -8, 8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-2, -2);
  ctx.lineTo(14, 14);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(8, 8);
  ctx.lineTo(14, 2);
  ctx.moveTo(12, 12);
  ctx.lineTo(18, 6);
  ctx.stroke();
}

function drawStairKey(ctx) {
  ctx.strokeStyle = '#8d99a6';
  ctx.fillStyle = '#8d99a6';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(-10, -10, 7, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-4, -4);
  ctx.lineTo(14, 14);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(8, 8);
  ctx.lineTo(15, 1);
  ctx.moveTo(12, 12);
  ctx.lineTo(19, 5);
  ctx.stroke();
}

function drawPrism(ctx) {
  ctx.fillStyle = 'rgba(190, 225, 245, 0.85)';
  ctx.strokeStyle = '#5d8aa8';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, -16);
  ctx.lineTo(14, 12);
  ctx.lineTo(-14, 12);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-6, -6);
  ctx.lineTo(2, 8);
  ctx.stroke();
}

function drawRag(ctx) {
  ctx.fillStyle = '#c9a86a';
  ctx.strokeStyle = '#8a6d3b';
  ctx.beginPath();
  ctx.moveTo(-16, -8);
  ctx.quadraticCurveTo(0, -16, 16, -8);
  ctx.lineTo(14, 10);
  ctx.quadraticCurveTo(0, 16, -14, 10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#7a8a9a';
  ctx.beginPath();
  ctx.moveTo(-8, -4);
  ctx.lineTo(8, 4);
  ctx.moveTo(8, -4);
  ctx.lineTo(-8, 4);
  ctx.stroke();
}
