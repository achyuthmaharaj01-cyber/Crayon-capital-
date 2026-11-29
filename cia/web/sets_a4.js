// ---------- Act 4 sets: salvage_yard, roof_close, lunik_inside, darkroom, workbench ----------
const SODIUM = '#ffb347';
function setSalvage(c, T, o = {}) { const t = T.t, v = o.v || 'night', lamps = o.lamps ?? (v === 'lamps_on' || v === 'tarp' ? 1 : 0), dusk = v === 'dusk_gate';
  const pre = v === 'predawn'; if (dusk) sky(c, '#3a3258', '#c98a78', '#f0c89a', 700); else if (pre) sky(c, '#2a3a5a', '#5a6a8a', '#b9a8a0', 700); else sky(c, '#0f1530', '#22305a', '#3c3a62', 700);
  if (!dusk && !pre) stars(c, 70, 21, 380, t); moonDisc(c, 1650, 180, 70); // MOON_YARD
  [200, 800, 1500].forEach(x => { ln(c, x, 780, x, 90, 9); ln(c, x, 100, x + 60, 86, 6); circ(c, x + 66, 94, 20, lamps ? '#ffd98a' : '#8a8d96', 3.4); if (lamps) { glow(c, x + 66, 94, 520 * lamps, SODIUM, .5); cone(c, x + 66, 100, 40, 700, 700, SODIUM, .12 * lamps); } });
  // 10-foot solid plank fence with a knothole and a double gate
  rect(c, -BLEED, 360, W + 2 * BLEED, 420, '#7a5a3a', LW); for (let x = -BLEED; x < W + BLEED; x += 70) ln(c, x, 360, x, 780, 3, '#4a3426'); c.save(); c.globalAlpha = .25; for (let x = -BLEED; x < W + BLEED; x += 70) for (let y = 380; y < 780; y += 90) curve(c, x + 10, y, x + 20, y + 40, x + 14, y + 80, 1.6, '#2a1c12'); c.restore();
  ell(c, 1100, 560, 14, 20, '#120e0c', 3); // knothole
  const g = clamp(o.gate ?? 0); for (const sx of [0, 1]) { const x0 = sx ? 1590 - 170 * (1 - g * .9) : 1250; rect(c, sx ? 1420 + g * 150 : 1250 - g * 150, 440, 170, 340, '#6a4a2e', LW, 3); ln(c, sx ? 1420 + g * 150 : 1250 - g * 150, 610, sx ? 1590 + g * 150 : 1420 - g * 150, 610, 4, '#3a2a1e'); }
  if (g > 0) rect(c, 1250, 440, 340, 340, '#14121c', 0);
  fillRectB(c, 780, H, dusk ? '#6a5a4a' : '#4a3a2e'); ln(c, -BLEED, 780, W + BLEED, 780, LW); c.save(); c.globalAlpha = .4; for (let i = 0; i < 20; i++) ell(c, (i * 177) % 2000 - 40, 820 + (i * 61) % 240, 70, 10, '#2a2018', 0); c.restore();
  // junk: car bodies, tyres, drums
  for (const [x, y] of [[1650, 840], [1820, 900]]) { c.beginPath(); c.moveTo(x - 140, y); c.lineTo(x - 140, y - 60); c.quadraticCurveTo(x - 100, y - 130, x, y - 130); c.quadraticCurveTo(x + 100, y - 130, x + 140, y - 60); c.lineTo(x + 140, y); c.closePath(); ink(c, ['#6a3a34', '#4a5a4a'][x % 2], LW); rect(c, x - 70, y - 110, 140, 40, '#14121c', 3, 4); }
  for (let i = 0; i < 4; i++) { circ(c, 1500 + (i % 2) * 70, 960 - Math.floor(i / 2) * 60, 36, '#1d1c20', LW); circ(c, 1500 + (i % 2) * 70, 960 - Math.floor(i / 2) * 60, 14, '#3a3a42', 3); } barrel(c, 1880, 1000, .8);
  // shed with FOR RENT sign, round clock (anchor) and radio table
  rect(c, 60, 400, 420, 380, '#8a6a4a', LW); poly(c, [[40, 400], [500, 400], [440, 340], [100, 340]], '#4a3a2e', LW); rect(c, 80, 560, 380, 220, '#1e1812', 3.4, 3); rect(c, 120, 440, 150, 90, '#efe6cf', 3, 3); sign(c, 'FOR RENT', 195, 470, 28, '#a8433a', { maxW: 130 }); if (o.strip) { c.save(); c.globalAlpha = o.strip; rect(c, 140, 520, 110, 34, '#efe6cf', 2.6, 2); sign(c, '(one night)', 195, 538, 18, INK, { maxW: 100 }); c.restore(); }
  wallClock(c, 380, 470, 44, o.h ?? 7, o.m ?? 30, { icon: dusk ? undefined : 'moon' }); rect(c, 130, 700, 260, 14, '#6b4a2e', 3, 3); rect(c, 160, 650, 150, 50, '#4a4e58', 3, 6); circ(c, 200, 676, 14, o.dial ? '#9fe08a' : '#8a8d96', 2.6); if (o.dial) glow(c, 200, 676, 80, '#9fe08a', .5); ln(c, 290, 650, 300, 600, 3);
  if (o.cast) o.cast(c, T);
  if (lamps) { c.save(); c.globalCompositeOperation = 'multiply'; c.globalAlpha = .25 * lamps; c.fillStyle = '#ff9a3a'; c.fillRect(-BLEED, -BLEED, W + 2 * BLEED, H + 2 * BLEED); c.restore(); } }
const MOON_YARD = [1650, 180, 140], SIGN_RENT = [195, 480, 150], YARD_CLOCK = [380, 470, 88], KNOT = [1100, 560, 28], GATE = { x: 1250, y: 440, w: 340, h: 340 };
function setRoof(c, T, o = {}) { // top-down view of the crate roof: planks and five-inch spikes
  fillWorld(c, '#14121c'); const lift = o.lift ?? 0; for (let i = 0; i < 6; i++) { const y = 140 + i * 150, up = i === 2 ? lift : 0; c.save(); c.translate(0, -up * 80); rect(c, 160, y, 1600, 140, i === 2 && up > 0 ? '#d9b878' : '#c9a66b', LW, 3); c.save(); c.beginPath(); c.rect(160, y, 1600, 140); c.clip(); c.globalAlpha = .25; for (let k = 0; k < 6; k++) curve(c, 160 + k * 280, y + 10, 220 + k * 280, y + 70, 180 + k * 280, y + 130, 2, '#4a3426'); c.restore(); for (let k = 0; k < 8; k++) { circ(c, 260 + k * 200, y + 20, 6, '#3a3a42', 2.4); circ(c, 260 + k * 200, y + 120, 6, '#3a3a42', 2.4); } c.restore(); }
  if (o.cast) o.cast(c, T); shadeRect(c, -BLEED, -BLEED, W + 2 * BLEED, H + 2 * BLEED, .15); glow(c, 960, 540, 900, SODIUM, .12); }
function setInside(c, T, o = {}) { const t = T.t, v = o.v || 'flash';
  vgrad(c, -BLEED, -BLEED, W + 2 * BLEED, H + 2 * BLEED, '#5a5f6a', '#3a3e48'); c.save(); c.globalAlpha = .35; for (let x = -BLEED; x < W + BLEED; x += 150) { ln(c, x, -BLEED, x, H + BLEED, 3, '#2a2c34'); for (let y = -200; y < H + 200; y += 120) circ(c, x, y, 4, '#8a8d96', 0); } c.restore();
  if (v !== 'base') { for (const wx of [440, 600, 760]) { circ(c, wx, 160, 40, '#14182a', LW); glow(c, wx, 160, 70, '#7a90c0', .2); } // the three nose windows, dim
    ln(c, 1020, 460, 1020, 1100, 22, '#8a8d96'); ln(c, 1020, 460, 1020, 1100, 8, '#c9ccd2'); circ(c, 1020, 400, 190, '#c9ccd2', LW); c.save(); c.beginPath(); c.arc(1020, 400, 190, 0, TAU); c.clip(); circ(c, 1100, 470, 170, 'rgba(0,0,0,.18)', 0); circ(c, 960, 330, 36, 'rgba(255,255,255,.6)', 0); c.restore(); circ(c, 1020, 400, 190, null, LW); ln(c, 880, 270, 840, 160, 4); ln(c, 1160, 270, 1200, 160, 4);
    rect(c, 1400, 380, 460, 560, '#4a4e58', LW, 8); sign(c, 'ЗАВОД №', 1630, 440, 30, '#c8433a'); rect(c, 1440, 500, 380, 90, '#c9ccd2', 3, 3); sign(c, 'ТУ-' + '4471', 1630, 545, 40, INK);
    const wr = clamp(o.wire ?? 0); for (let i = 0; i < 5 * wr; i++) { ell(c, 1020, 700 + i * 16, 30, 9, null, 3, 0); } if (o.seal) { circ(c, 1020, 880, 38, '#a8433a', LW); circ(c, 1020, 880, 28, null, 2); sign(c, 'CCCP', 1020, 882, 22, '#f4e2c0'); ln(c, 1020, 842, 1020, 800, 3); }
  } else { if (!o.noRing) { ell(c, 760, 560, 330, 200, '#7d818c', LW); ell(c, 760, 560, 240, 140, '#08070c', 4); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; circ(c, 760 + Math.cos(a) * 285, 560 + Math.sin(a) * 170, 9, '#c9ccd2', 2.6); }
    for (const [x, y] of [[640, 520], [880, 520], [760, 640]]) { ln(c, x, y, x + (x < 760 ? -90 : 90), y - 50, 10, '#8a8d96'); circ(c, x, y, 10, '#c9ccd2', 2.4); } } rect(c, 1260, 300, 150, 420, '#b9bcc4', LW, 60); sign(c, 'FUEL', 1335, 510, 30, INK); rect(c, 1460, 300, 150, 420, '#9fa6b2', LW, 60); sign(c, 'OXID.', 1535, 510, 30, INK); }
  if (o.cast) o.cast(c, T); if (o.dim) shadeRect(c, -BLEED, -BLEED, W + 2 * BLEED, H + 2 * BLEED, .45); }
const SPHERE = [1020, 400, 190], SEAL = [1020, 880, 76], BASE_RING = [760, 560, 330];
function setDarkroom(c, T, o = {}) { vgrad(c, -BLEED, -BLEED, W + 2 * BLEED, 800 + BLEED, '#3a1818', '#4a2020'); planks(c, 800, '#2a1612', 31); glow(c, 960, 100, 900, '#ff3a2a', .35); circ(c, 960, 110, 36, '#ff5a4a', LW); ln(c, 960, -BLEED, 960, 80, 4);
  rect(c, 1500, 220, 300, 560, '#4a2a22', LW, 6); circ(c, 1650, 420, 80, '#e2b13c', LW); sign(c, 'U.S.', 1650, 424, 40, '#26324d'); circ(c, 1740, 560, 8, '#c9a64a', 2.4); // door with the embassy seal (anchor)
  rect(c, 180, 640, 1100, 40, '#5a3a30', LW, 4); for (let i = 0; i < 3; i++) { rect(c, 220 + i * 320, 600, 260, 50, '#2a1a18', 3, 6); ell(c, 350 + i * 320, 612, 100, 14, '#4a1a1a', 2.4); }
  ln(c, 100, 200, 1300, 220, 3, '#2a1a18'); for (let i = 0; i < 6; i++) { rect(c, 180 + i * 190, 230 + i * 3, 90, 120, '#8a5a5a', 2.6, 2); } if (o.cast) o.cast(c, T); shadeRect(c, -BLEED, -BLEED, W + 2 * BLEED, H + 2 * BLEED, .1); }
const DR_SEAL = [1650, 420, 160];
function setWorkbench(c, T, o = {}) { const t = T.t; vgrad(c, -BLEED, -BLEED, W + 2 * BLEED, 800 + BLEED, '#26324d', '#33405e'); planks(c, 820, '#3a3226', 32); rect(c, 200, 760, 1520, 50, '#6b4a2e', LW, 4); ln(c, 260, 810, 260, 1060, 10); ln(c, 1660, 810, 1660, 1060, 10);
  ln(c, 1200, 760, 1100, 520, 7); ln(c, 1100, 520, 900, 440, 7); circ(c, 860, 440, 80, 'rgba(200,225,245,.25)', 6); c.beginPath(); c.moveTo(940, 400); c.lineTo(1020, 420); c.lineTo(1000, 480); c.lineTo(930, 460); c.closePath(); ink(c, '#3f7a4a', 3.2); glow(c, 860, 500, 420, '#ffe6a0', .45); pool(c, 800, 780, 500, 50, '#ffe6a0', .35);
  ell(c, 420, 740, 80, 30, '#c9a66b', LW); ell(c, 420, 724, 56, 20, '#e6d6a8', 2.6); // plastic lump
  circ(c, 700, 730, 60, '#7a5232', LW); circ(c, 700, 730, 44, '#5a3d26', 2.4); rect(c, 680, 650, 40, 80, '#7a5232', 3, 5); sign(c, 'CCCP', 700, 734, 22, '#f4e2c0'); // hand-carved stamp
  circ(c, 1000, 730, 50, '#8a8d96', LW); circ(c, 1000, 730, 20, '#3a3e48', 3); for (let i = 0; i < 4; i++) ell(c, 1000, 730, 50 - i * 6, 50 - i * 6, null, 2, 0);
  if (o.cast) o.cast(c, T); }
const STAMP_FACE = [700, 730, 120], SPOOL = [1000, 730, 100];
