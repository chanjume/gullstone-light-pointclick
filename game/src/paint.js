// Painted backgrounds: one hand-drawn room per scene, all canvas vector
// work — plaster walls, storm windows, stone blocks, the great Fresnel lens.
import { FLOOR_Y, PALETTE, VIEW_W } from './config.js';

/** Paint the current room behind the actors, hotspots and UI. */
export function paintRoom(ctx, state, t) {
  if (state.room === 'workshop') paintWorkshop(ctx, state, t);
  else if (state.room === 'cellar') paintCellar(ctx, state, t);
  else paintLampRoom(ctx, state, t);
  paintFloor(ctx);
}

function paintFloor(ctx) {
  ctx.fillStyle = PALETTE.floor;
  ctx.fillRect(0, FLOOR_Y, VIEW_W, 80);
  ctx.fillStyle = PALETTE.floorDark;
  for (let y = FLOOR_Y + 14; y < FLOOR_Y + 80; y += 16) {
    ctx.fillRect(0, y, VIEW_W, 3);
  }
  ctx.fillStyle = '#7d2a24';
  roundRect(ctx, 500, FLOOR_Y + 18, 280, 44, 10);
  ctx.fill();
  ctx.strokeStyle = '#5c1d18';
  ctx.lineWidth = 3;
  ctx.stroke();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function paintWorkshop(ctx, state, t) {
  // Plaster wall with soft age spots.
  const wall = ctx.createLinearGradient(0, 0, 0, FLOOR_Y);
  wall.addColorStop(0, '#d6c096');
  wall.addColorStop(1, PALETTE.wall);
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, VIEW_W, FLOOR_Y);
  ctx.fillStyle = 'rgba(120, 95, 60, 0.12)';
  const spots = [[200, 180, 60], [560, 90, 45], [900, 220, 70], [1150, 120, 50], [80, 420, 55], [1020, 420, 62]];
  for (const [x, y, r] of spots) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  // Wainscot band.
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(0, 470, VIEW_W, 90);
  ctx.fillStyle = PALETTE.woodLight;
  ctx.fillRect(0, 470, VIEW_W, 6);

  paintStormWindow(ctx, 90, 60, 190, 270, t);
  paintPortrait(ctx, 330, 90, 110, 150);
  paintClock(ctx, 560, 60, 120, 300, state, t);
  paintShelf(ctx, 760, 100, state);
  paintWorkbench(ctx, 700, 420, state);
  paintStairDoor(ctx, 1140, 300, state);
  paintHatch(ctx, 60, 480);
}

function paintStormWindow(ctx, x, y, w, h, t) {
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(x - 8, y - 8, w + 16, h + 16);
  const sky = ctx.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, PALETTE.storm);
  sky.addColorStop(1, '#2c4266');
  ctx.fillStyle = sky;
  ctx.fillRect(x, y, w, h);
  // Clouds and rain.
  ctx.fillStyle = 'rgba(20, 30, 52, 0.8)';
  ctx.beginPath();
  ctx.ellipse(x + 55, y + 60, 55, 22, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 130, y + 45, 60, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(200, 215, 235, 0.55)';
  ctx.lineWidth = 2;
  const offset = (t * 90) % 26;
  for (let i = 0; i < 9; i += 1) {
    const rx = x + 12 + i * 20;
    const ry = y + ((i * 37 + offset) % (h - 30));
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 5, ry + 14);
    ctx.stroke();
  }
  // The Meridian Star's light, far out on the sea.
  ctx.fillStyle = '#ffd977';
  ctx.beginPath();
  ctx.arc(x + 120, y + h - 30, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 217, 119, 0.35)';
  ctx.beginPath();
  ctx.arc(x + 120, y + h - 30, 10, 0, Math.PI * 2);
  ctx.fill();
  // Mullions.
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(x + w / 2 - 4, y, 8, h);
  ctx.fillRect(x, y + h / 2 - 4, w, 8);
}

function paintPortrait(ctx, x, y, w, h) {
  ctx.fillStyle = '#8a6d3b';
  ctx.fillRect(x - 6, y - 6, w + 12, h + 12);
  ctx.fillStyle = '#2c2418';
  ctx.fillRect(x, y, w, h);
  // Father, in his keeper's coat.
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(x + w / 2, y + 34, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8c88a';
  ctx.beginPath();
  ctx.arc(x + w / 2, y + 42, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4a2f1c';
  ctx.beginPath();
  ctx.arc(x + w / 2, y + 26, 15, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = PALETTE.blue;
  ctx.beginPath();
  ctx.moveTo(x + w / 2 - 26, y + h);
  ctx.quadraticCurveTo(x + w / 2, y + 62, x + w / 2 + 26, y + h);
  ctx.closePath();
  ctx.fill();
}

function paintClock(ctx, x, y, w, h, state, t) {
  ctx.fillStyle = '#3a2410';
  roundRect(ctx, x - 6, y - 6, w + 12, h + 12, 12);
  ctx.fill();
  ctx.fillStyle = '#f7ecd2';
  ctx.beginPath();
  ctx.arc(x + w / 2, y + 62, 52, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#3a2410';
  ctx.lineWidth = 3;
  ctx.stroke();
  // Hands stopped at eleven thirteen — until the clock is wound.
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y + 62);
  ctx.lineTo(x + w / 2 - 22, y + 34);
  ctx.moveTo(x + w / 2, y + 62);
  ctx.lineTo(x + w / 2 + 26, y + 78);
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.beginPath();
  ctx.arc(x + w / 2, y + 62, 5, 0, Math.PI * 2);
  ctx.fill();
  // Pendulum: still until wound, then swinging.
  const swing = state.flags.clockWound ? Math.sin(t * 2.2) * 0.45 : 0;
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 3;
  const px = x + w / 2 + Math.sin(swing) * 70;
  const py = y + 62 + Math.cos(swing) * 70;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y + 62);
  ctx.lineTo(px, py);
  ctx.stroke();
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.arc(px, py, 13, 0, Math.PI * 2);
  ctx.fill();
  // Chime glow once wound.
  if (state.flags.clockWound) {
    ctx.fillStyle = 'rgba(255, 217, 119, 0.25)';
    ctx.beginPath();
    ctx.arc(x + w / 2, y + 62, 62 + Math.sin(t * 3) * 5, 0, Math.PI * 2);
    ctx.fill();
  }
}

function paintShelf(ctx, x, y, state) {
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(x, y + 62, 230, 12);
  ctx.fillRect(x + 8, y + 74, 10, 26);
  ctx.fillRect(x + 212, y + 74, 10, 26);
  if (!state.flags.oilCanTaken) {
    ctx.fillStyle = '#b07a2e';
    ctx.fillRect(x + 22, y + 8, 46, 54);
    ctx.fillStyle = '#7a5216';
    ctx.fillRect(x + 60, y + 22, 22, 6);
  }
  ctx.fillStyle = PALETTE.plum;
  ctx.fillRect(x + 108, y + 18, 34, 44);
  ctx.fillStyle = '#f2e3c2';
  ctx.fillRect(x + 158, y + 30, 12, 32);
  ctx.fillStyle = '#8d99a6';
  ctx.fillRect(x + 180, y + 38, 12, 24);
}

function paintWorkbench(ctx, x, y, state) {
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(x, y, 260, 16);
  ctx.fillRect(x + 14, y + 16, 16, 110);
  ctx.fillRect(x + 230, y + 16, 16, 110);
  // Stuck drawer: closed until oiled, then open with the key inside.
  ctx.fillStyle = '#5a3a20';
  const open = state.flags.drawerOpen ? 26 : 0;
  ctx.fillRect(x + 30, y + 30 + open, 200, 56);
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 30, y + 30 + open, 200, 56);
  if (state.flags.drawerOpen) {
    ctx.fillStyle = '#2c1c0e';
    ctx.fillRect(x + 30, y + 30, 200, open);
    if (!state.flags.keyTaken) {
      ctx.fillStyle = PALETTE.brass;
      ctx.beginPath();
      ctx.arc(x + 130, y + 44, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(x + 130, y + 44, 22, 5);
    }
  }
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.arc(x + 130, y + 58 + open, 8, 0, Math.PI * 2);
  ctx.fill();
  // Tools and papers on the bench.
  ctx.fillStyle = '#8d99a6';
  ctx.fillRect(x + 20, y - 22, 26, 22);
  ctx.fillStyle = '#f2e3c2';
  ctx.save();
  ctx.translate(x + 210, y - 8);
  ctx.rotate(-0.12);
  ctx.fillRect(-28, -14, 56, 28);
  ctx.restore();
}

function paintStairDoor(ctx, x, y, state) {
  ctx.fillStyle = '#3a2410';
  ctx.fillRect(x - 8, y - 8, 116, 268);
  ctx.fillStyle = state.flags.stairsOpen ? '#1d2c44' : '#4a2f1c';
  ctx.fillRect(x, y, 100, 260);
  ctx.strokeStyle = '#2c1c0e';
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 10, y + 20, 80, 100);
  ctx.strokeRect(x + 10, y + 140, 80, 100);
  if (state.flags.stairsOpen) {
    // Warm light spills from the lamp room above.
    ctx.fillStyle = 'rgba(255, 217, 119, 0.35)';
    ctx.fillRect(x, y, 100, 260);
    ctx.fillStyle = '#ffd977';
    ctx.beginPath();
    ctx.moveTo(x + 20, y + 40);
    ctx.lineTo(x + 80, y + 40);
    ctx.lineTo(x + 70, y + 120);
    ctx.lineTo(x + 30, y + 120);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.arc(x + 78, y + 132, 8, 0, Math.PI * 2);
  ctx.fill();
}

function paintHatch(ctx, x, y) {
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(x - 6, y - 6, 142, 92);
  ctx.fillStyle = '#5a3a20';
  ctx.fillRect(x, y, 130, 80);
  ctx.strokeStyle = '#2c1c0e';
  ctx.lineWidth = 3;
  for (let i = 1; i < 4; i += 1) {
    ctx.beginPath();
    ctx.moveTo(x, y + i * 20);
    ctx.lineTo(x + 130, y + i * 20);
    ctx.stroke();
  }
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x + 65, y + 40, 14, 0, Math.PI * 2);
  ctx.stroke();
}

function paintCellar(ctx, state, t) {
  // Stone-block walls.
  ctx.fillStyle = '#4a4038';
  ctx.fillRect(0, 0, VIEW_W, FLOOR_Y);
  ctx.strokeStyle = '#2c2620';
  ctx.lineWidth = 3;
  const bw = 110;
  const bh = 62;
  for (let row = 0; row * bh < FLOOR_Y; row += 1) {
    const off = row % 2 === 0 ? 0 : -bw / 2;
    for (let col = -1; col * bw < VIEW_W; col += 1) {
      ctx.strokeRect(col * bw + off, row * bh, bw, bh);
    }
  }
  // Hanging lamp with a warm glow.
  const glow = ctx.createRadialGradient(640, 150, 10, 640, 150, 260);
  glow.addColorStop(0, 'rgba(255, 210, 120, 0.5)');
  glow.addColorStop(1, 'rgba(255, 210, 120, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(340, 0, 600, 420);
  ctx.strokeStyle = '#1d1610';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(640, 0);
  ctx.lineTo(640, 92);
  ctx.stroke();
  ctx.fillStyle = '#ffd977';
  ctx.beginPath();
  ctx.arc(640, 108, 13 + Math.sin(t * 2) * 1.5, 0, Math.PI * 2);
  ctx.fill();
  // Old charts on the wall.
  ctx.fillStyle = '#e8dcc0';
  ctx.save();
  ctx.translate(640, 210);
  ctx.rotate(-0.03);
  ctx.fillRect(-95, -65, 190, 130);
  ctx.restore();
  ctx.strokeStyle = '#5d3a5e';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(575, 250);
  ctx.lineTo(640, 180);
  ctx.lineTo(705, 250);
  ctx.stroke();
  ctx.fillStyle = '#5d3a5e';
  ctx.font = 'italic 14px Georgia, serif';
  ctx.fillText('GULLSTONE ROCKS', 588, 266);
  // Stone steps up, bottom-left.
  paintSteps(ctx, 60, 380, 5);
  // Oil drum, labelled LAMP OIL.
  ctx.fillStyle = '#3d5a73';
  roundRect(ctx, 230, 400, 130, 160, 14);
  ctx.fill();
  ctx.fillStyle = '#2c4256';
  ctx.fillRect(230, 440, 130, 10);
  ctx.fillRect(230, 500, 130, 10);
  ctx.fillStyle = '#e8dcc0';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.fillText('LAMP OIL', 252, 480);
  if (state.flags.oilRefilled) {
    ctx.fillStyle = 'rgba(255, 217, 119, 0.5)';
    ctx.fillRect(238, 408, 114, 8);
  }
  // Crates with the spare prism under sailcloth.
  ctx.fillStyle = '#6b4a2c';
  ctx.fillRect(920, 420, 190, 140);
  ctx.strokeStyle = '#3a2410';
  ctx.lineWidth = 3;
  ctx.strokeRect(920, 420, 190, 140);
  ctx.beginPath();
  ctx.moveTo(920, 420);
  ctx.lineTo(1110, 560);
  ctx.moveTo(1110, 420);
  ctx.lineTo(920, 560);
  ctx.stroke();
  ctx.fillStyle = '#7d5a36';
  ctx.fillRect(940, 380, 150, 44);
  ctx.strokeRect(940, 380, 150, 44);
  if (!state.flags.prismTaken) {
    ctx.fillStyle = '#e8e0cc';
    ctx.save();
    ctx.translate(1015, 402);
    ctx.rotate(-0.04);
    ctx.fillRect(-62, -18, 124, 36);
    ctx.restore();
    ctx.fillStyle = 'rgba(160, 200, 230, 0.9)';
    ctx.beginPath();
    ctx.moveTo(1015, 372);
    ctx.lineTo(1029, 394);
    ctx.lineTo(1001, 394);
    ctx.closePath();
    ctx.fill();
  }
}

function paintSteps(ctx, x, y, count) {
  ctx.fillStyle = '#5a4a38';
  for (let i = 0; i < count; i += 1) {
    ctx.fillRect(x, y + i * 34, 130 - i * 22, 34);
    ctx.strokeStyle = '#33291d';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y + i * 34, 130 - i * 22, 34);
  }
}

function paintLampRoom(ctx, state, t) {
  // Round dark walls.
  const wall = ctx.createRadialGradient(640, 320, 60, 640, 320, 700);
  wall.addColorStop(0, '#2c3a52');
  wall.addColorStop(1, '#141c2c');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, VIEW_W, FLOOR_Y);
  ctx.strokeStyle = 'rgba(120, 140, 175, 0.25)';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(640, 330, 330, 0, Math.PI * 2);
  ctx.stroke();
  // Balcony window: sea, rocks, the Meridian Star.
  paintBalcony(ctx, 950, 80, 260, 320, state, t);
  // Stone steps down, bottom-left.
  paintSteps(ctx, 60, 380, 5);
  // The great Fresnel lens.
  paintLens(ctx, 520, 320, state, t);
  // Turning crank on its brass plate.
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(760, 460, 90, 70);
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 3;
  const angle = state.flags.beaconLit ? t * 0.8 : 0.6;
  ctx.beginPath();
  ctx.arc(805, 495, 26, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(805, 495);
  ctx.lineTo(805 + Math.cos(angle) * 26, 495 + Math.sin(angle) * 26);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(805 + Math.cos(angle) * 26, 495 + Math.sin(angle) * 26, 6, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.brass;
  ctx.fill();
}

function paintBalcony(ctx, x, y, w, h, state, t) {
  ctx.fillStyle = '#6b4a2c';
  ctx.fillRect(x - 8, y - 8, w + 16, h + 16);
  const sky = ctx.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, '#101a2c');
  sky.addColorStop(1, '#24344f');
  ctx.fillStyle = sky;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#1d2c44';
  ctx.fillRect(x, y + h - 90, w, 90);
  ctx.fillStyle = '#0c1424';
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x + 40, y + h - 60);
  ctx.lineTo(x + 90, y + h);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 150, y + h);
  ctx.lineTo(x + 200, y + h - 44);
  ctx.lineTo(x + 240, y + h);
  ctx.closePath();
  ctx.fill();
  // The Meridian Star, windows lit.
  const sx = x + 60;
  const sy = y + h - 110;
  ctx.fillStyle = '#101a2c';
  ctx.fillRect(sx, sy, 130, 26);
  ctx.fillStyle = '#ffd977';
  for (let i = 0; i < 6; i += 1) {
    ctx.fillRect(sx + 10 + i * 20, sy + 8, 10, 10);
  }
  ctx.fillStyle = '#101a2c';
  ctx.fillRect(sx + 56, sy - 26, 8, 26);
  ctx.fillStyle = '#ffd977';
  ctx.beginPath();
  ctx.arc(sx + 60, sy - 32, 4, 0, Math.PI * 2);
  ctx.fill();
  // The sweeping beam, once the beacon burns.
  if (state.flags.beaconLit) {
    const sweep = Math.sin(t * 0.7) * 0.35;
    ctx.save();
    ctx.translate(0, 0);
    ctx.fillStyle = 'rgba(255, 230, 150, 0.28)';
    ctx.beginPath();
    ctx.moveTo(x - 30, y + 60);
    ctx.lineTo(x + w + 60, y + 20 + sweep * 200);
    ctx.lineTo(x + w + 60, y + 120 + sweep * 200);
    ctx.lineTo(x - 30, y + 120);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

function paintLens(ctx, cx, cy, state, t) {
  // Radial glow when lit.
  if (state.flags.beaconLit) {
    const glow = ctx.createRadialGradient(cx, cy, 20, cx, cy, 320);
    glow.addColorStop(0, 'rgba(255, 225, 140, 0.85)');
    glow.addColorStop(1, 'rgba(255, 225, 140, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(cx - 320, cy - 320, 640, 640);
  }
  // Brass ring and concentric glass rings.
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.arc(cx, cy, 128, 0, Math.PI * 2);
  ctx.fill();
  const glass = state.flags.beaconLit ? '#ffe9a8' : '#9fb8cc';
  ctx.fillStyle = glass;
  ctx.beginPath();
  ctx.arc(cx, cy, 112, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(240, 245, 250, 0.7)';
  ctx.lineWidth = 2;
  for (let r = 18; r <= 104; r += 16) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  // The crack, until the spare prism is fitted.
  if (!state.flags.prismFitted) {
    ctx.strokeStyle = '#1d1610';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx - 92, cy - 58);
    ctx.lineTo(cx - 30, cy - 6);
    ctx.lineTo(cx + 18, cy + 22);
    ctx.lineTo(cx + 88, cy + 92);
    ctx.stroke();
  }
  // Flame, once the lamp is filled and lit.
  if (state.flags.lampFilled) {
    ctx.fillStyle = state.flags.beaconLit ? '#fff3c4' : '#e8a33d';
    ctx.beginPath();
    ctx.ellipse(cx, cy - 6, 14, 26 + Math.sin(t * 6) * 3, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.arc(cx, cy, 12, 0, Math.PI * 2);
  ctx.fill();
  // Plinth.
  ctx.fillStyle = '#3a2410';
  ctx.fillRect(cx - 130, cy + 128, 260, 40);
}
