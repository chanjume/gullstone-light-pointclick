// The frame: room, actors, sparkles, top bar, dialogue bar, inventory
// strip, and the title, ending and help overlays — all drawn on the canvas.
import { DIALOGUE_H, DIALOGUE_Y, INVENTORY_Y, ITEMS, PALETTE, PUZZLES, ROOMS, SCENE_H, VIEW_H, VIEW_W } from './config.js';
import { drawMara, drawWren } from './actors.js';
import { drawCursor } from './cursor.js';
import { drawHotspotSparkles } from './hotspots.js';
import { drawItemIcon } from './icons.js';
import { paintRoom } from './paint.js';
import { puzzleName } from './state.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_ENDING = 'ending';

/** Paint one whole frame for `state` at time `t` (seconds). */
export function renderFrame(ctx, state, t) {
  ctx.clearRect(0, 0, VIEW_W, VIEW_H);
  ctx.fillStyle = '#14100c';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  if (state.screen === SCREEN_TITLE) {
    paintRoom(ctx, state, t);
    drawWren(ctx, state, t);
    drawMara(ctx, 1035, 560, t);
    drawTitle(ctx, state, t);
    return;
  }
  paintRoom(ctx, state, t);
  drawHotspotSparkles(ctx, state, t);
  if (state.room === 'workshop') drawMara(ctx, 1035, 560, t);
  drawWren(ctx, state, t);
  drawTopBar(ctx, state);
  if (state.screen === SCREEN_ENDING) drawEnding(ctx, state, t);
  drawDialogueBar(ctx, state);
  drawInventoryStrip(ctx, state);
  if (state.help) drawHelp(ctx);
  drawCursor(ctx, state);
}

function drawTopBar(ctx, state) {
  ctx.fillStyle = '#141a26';
  ctx.fillRect(0, 0, VIEW_W, 34);
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, 34);
  ctx.lineTo(VIEW_W, 34);
  ctx.stroke();
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 17px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(ROOMS[state.room].name, 18, 23);
  ctx.textAlign = 'center';
  ctx.font = 'italic 16px Georgia, serif';
  const centre = state.screen === SCREEN_ENDING
    ? 'The light is lit — midnight can come.'
    : `The Meridian Star rounds the rocks at midnight — ${state.minutesLeft} minutes left`;
  ctx.fillText(centre, VIEW_W / 2, 23);
  ctx.textAlign = 'right';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.fillText(`Puzzles ${state.solved}/6`, VIEW_W - 18, 23);
  ctx.textAlign = 'left';
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, 2);
}

function drawDialogueBar(ctx, state) {
  ctx.fillStyle = PALETTE.dialogue;
  ctx.fillRect(0, DIALOGUE_Y, VIEW_W, DIALOGUE_H);
  ctx.strokeStyle = PALETTE.dialogueLine;
  ctx.lineWidth = 2;
  ctx.strokeRect(2, DIALOGUE_Y + 2, VIEW_W - 4, DIALOGUE_H - 4);
  ctx.font = 'bold 17px Georgia, serif';
  if (state.dialogue) {
    const { speaker, lines, index } = state.dialogue;
    ctx.fillStyle = PALETTE.brass;
    ctx.fillText(speaker, 20, DIALOGUE_Y + 26);
    ctx.fillStyle = PALETTE.cream;
    ctx.font = '18px Georgia, serif';
    const shown = wrapText(ctx, lines[index], VIEW_W - 60);
    shown.forEach((line, i) => ctx.fillText(line, 20, DIALOGUE_Y + 52 + i * 22));
    ctx.textAlign = 'right';
    ctx.fillStyle = PALETTE.brass;
    ctx.fillText('click to continue ▸', VIEW_W - 20, DIALOGUE_Y + DIALOGUE_H - 10);
    ctx.textAlign = 'left';
  } else if (state.notice) {
    ctx.fillStyle = PALETTE.brass;
    ctx.fillText('Wren', 20, DIALOGUE_Y + 26);
    ctx.fillStyle = 'rgba(242, 227, 194, 0.75)';
    ctx.font = 'italic 17px Georgia, serif';
    const shown = wrapText(ctx, state.notice, VIEW_W - 60);
    shown.forEach((line, i) => ctx.fillText(line, 20, DIALOGUE_Y + 52 + i * 22));
  } else {
    ctx.fillStyle = 'rgba(242, 227, 194, 0.45)';
    ctx.font = 'italic 17px Georgia, serif';
    ctx.fillText('Click a glowing hotspot. Hover to see what it is; click an inventory object, then a hotspot, to use it.', 20, DIALOGUE_Y + 46);
  }
}

function drawInventoryStrip(ctx, state) {
  ctx.fillStyle = '#17120d';
  ctx.fillRect(0, INVENTORY_Y, VIEW_W, VIEW_H - INVENTORY_Y);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText('INVENTORY', 16, INVENTORY_Y + 30);
  state.inventory.forEach((id, i) => {
    const x = 150 + i * 76;
    const y = INVENTORY_Y + 8;
    const selected = state.selected === id;
    ctx.fillStyle = selected ? '#3a2c14' : '#241c12';
    ctx.fillRect(x, y, 64, 56);
    ctx.strokeStyle = selected ? '#ffd977' : '#8a6d3b';
    ctx.lineWidth = selected ? 3 : 1.5;
    ctx.strokeRect(x, y, 64, 56);
    drawItemIcon(ctx, id, x + 32, y + 26, 40);
    ctx.fillStyle = PALETTE.cream;
    ctx.font = '11px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(ITEMS[id].name, x + 32, y + 52);
    ctx.textAlign = 'left';
  });
  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(242, 227, 194, 0.6)';
  ctx.font = '13px Georgia, serif';
  ctx.fillText('Click an object to pick it up · Esc puts it down · M mutes · H help', VIEW_W - 16, INVENTORY_Y + 62);
  ctx.textAlign = 'left';
}

function drawTitle(ctx, state, t) {
  ctx.fillStyle = 'rgba(10, 8, 14, 0.72)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.brass;
  ctx.font = 'bold 58px Georgia, serif';
  ctx.fillText('The Last Light', VIEW_W / 2, 300);
  ctx.fillText('of Gullstone', VIEW_W / 2, 368);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'italic 21px Georgia, serif';
  ctx.fillText('Wren Halloway comes home to a dark lighthouse — and a ship rounds the rocks at midnight.', VIEW_W / 2, 424);
  ctx.fillText('Six puzzles. One lamp. Forty-seven minutes.', VIEW_W / 2, 458);
  const pulse = 0.6 + Math.sin(t * 2.5) * 0.4;
  ctx.fillStyle = `rgba(255, 217, 119, ${pulse})`;
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText('Click to begin', VIEW_W / 2, 540);
  ctx.fillStyle = 'rgba(242, 227, 194, 0.7)';
  ctx.font = '15px Georgia, serif';
  ctx.fillText('Mouse to walk and use · Esc puts an object down · M mutes · H help', VIEW_W / 2, 580);
  ctx.textAlign = 'left';
}

function drawEnding(ctx, state, t) {
  ctx.fillStyle = 'rgba(10, 8, 14, 0.78)';
  ctx.fillRect(0, 0, VIEW_W, SCENE_H);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'bold 56px Georgia, serif';
  ctx.fillText('THE LIGHT IS LIT', VIEW_W / 2, 250);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'italic 21px Georgia, serif';
  ctx.fillText('The beam sweeps the black sea, and the Meridian Star turns toward home.', VIEW_W / 2, 300);
  const solvedNames = PUZZLES.map((p) => puzzleName(p.id)).join(' · ');
  ctx.font = '17px Georgia, serif';
  ctx.fillText(`Puzzles solved: 6 of 6 — ${solvedNames}`, VIEW_W / 2, 360);
  ctx.fillText(`Time to spare before midnight: ${state.minutesLeft} minutes.`, VIEW_W / 2, 392);
  ctx.font = 'italic 19px Georgia, serif';
  ctx.fillText('Mara Voss: “Tonight, you are the keeper of Gullstone.”', VIEW_W / 2, 440);
  const pulse = 0.6 + Math.sin(t * 2.5) * 0.4;
  ctx.fillStyle = `rgba(255, 217, 119, ${pulse})`;
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('— Thank you for playing. Click to play again. —', VIEW_W / 2, 500);
  ctx.textAlign = 'left';
}

function drawHelp(ctx) {
  ctx.fillStyle = 'rgba(10, 8, 14, 0.88)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 30px Georgia, serif';
  ctx.fillText('How to play', VIEW_W / 2, 220);
  ctx.font = '19px Georgia, serif';
  const lines = [
    'Click a glowing hotspot — Wren walks there, then the action runs.',
    'Click an inventory object to pick it up, then click a hotspot to use it.',
    'Click again, or press Esc, to put an object down.',
    'Talk to Old Mara. She remembers what you have done — and what you have not.',
    'Light the beacon before midnight. The Meridian Star is counting on you.',
    '',
    'M mutes · H closes this help',
  ];
  lines.forEach((line, i) => ctx.fillText(line, VIEW_W / 2, 280 + i * 34));
  ctx.textAlign = 'left';
}
