// ---------- Act 5 sets: rail_line morning, washington, border_road, ocean_depth ----------
function setRailMorning(c, T, o = {}) { const t = T.t; sky(c, '#8d95a0', '#b4b8bc', '#d5d2c8', 720); const mo = o.moon ?? 1; if (mo > 0) { c.save(); c.globalAlpha = mo; moonDisc(c, 1560, 220, 60, { glow: false, col: '#e8e4d8' }); c.restore(); }
  fillRectB(c, 720, H, '#9a9a8e'); ln(c, -BLEED, 720, W + BLEED, 720, LW); c.save(); c.globalAlpha = .4; for (let i = 0; i < 14; i++) ell(c, (i * 233) % 2200 - 100, 790 + (i * 61) % 240, 110, 10, '#7a7a6e', 0); c.restore();
  ln(c, -BLEED, 900, W + BLEED, 900, 8, '#2a2626'); ln(c, -BLEED, 940, W + BLEED, 940, 8, '#2a2626'); for (let x = -BLEED; x < W + BLEED; x += 70) ln(c, x, 892, x, 950, 6, '#6b4a2e'); for (const x of [260, 900, 1500]) { ln(c, x, 720, x, 560, 8); ln(c, x - 40, 580, x + 40, 580, 5); }
  if (o.cast) o.cast(c, T); }
function setWashington(c, T, o = {}) { const t = T.t; sky(c, '#9aa3ad', '#c4c8cc', '#d9d6cf', 640);
  // the Capitol dome at the end of the avenue
  c.save(); c.translate(560, 560); rect(c, -260, -80, 520, 80, '#e2ded2', LW); for (let k = 0; k < 8; k++) rect(c, -240 + k * 62, -76, 22, 70, '#cfcbbf', 2.6); rect(c, -110, -170, 220, 90, '#e2ded2', LW); c.beginPath(); c.moveTo(-90, -170); c.quadraticCurveTo(-90, -330, 0, -340); c.quadraticCurveTo(90, -330, 90, -170); c.closePath(); ink(c, '#f0ece0', LW); ln(c, 0, -340, 0, -390, 4); circ(c, 0, -396, 8, '#e2b13c', 2); c.restore();
  // stone office building (lit window anchor)
  rect(c, 1240, 180, 520, 600, '#a9a39a', LW); rect(c, 1220, 160, 560, 30, '#8a857c', LW, 3); for (let r = 0; r < 5; r++) for (let k = 0; k < 4; k++) { const lit = (r === 2 && k === 1); rect(c, 1280 + k * 120, 230 + r * 110, 70, 80, lit ? '#f2c96e' : '#4a5a78', 3.4, 3); if (lit) glow(c, 1315 + k * 120 - 120 + 120, 270 + r * 110, 160, P.glow, .35); }
  fillRectB(c, 780, H, '#8a857c'); ln(c, -BLEED, 780, W + BLEED, 780, LW); c.beginPath(); c.moveTo(380, 780); c.lineTo(740, 780); c.lineTo(1100, 1100); c.lineTo(-100, 1100); c.closePath(); ink(c, '#6a6a72', LW); for (let i = 0; i < 6; i++) { const y = 800 + i * 50; ln(c, 560, y, 560, y + 24, 4, '#d9d3c0'); }
  for (const x of [220, 1000, 1160]) { ln(c, x, 780, x, 520, 7); circ(c, x, 506, 18, '#e9e3c8', 3); }
  for (const [x, s] of [[100, 1], [980, .9]]) { ln(c, x, 780, x, 640, 12, '#5a4a3a'); for (const [dx, dy] of [[-40, -40], [0, -70], [40, -40]]) circ(c, x + dx, 620 + dy, 50 * s, '#7a8a6a', 3.4); }
  if (o.cast) o.cast(c, T); }
const WASH_WIN = { x: 1440, y: 400, w: 180, h: 140 };
function setBorder(c, T, o = {}) { const t = T.t; sky(c, '#8fb8d0', '#cfe0e8', '#f0d8b0', 700); for (const [x, w, h] of [[200, 520, 260], [1300, 640, 320]]) { c.beginPath(); c.moveTo(x - w / 2, 720); c.lineTo(x - w * .3, 720 - h); c.lineTo(x + w * .3, 720 - h); c.lineTo(x + w / 2, 720); c.closePath(); ink(c, '#b97a5a', LW); }
  fillRectB(c, 720, H, '#c9b48a'); ln(c, -BLEED, 720, W + BLEED, 720, LW); c.beginPath(); c.moveTo(-BLEED, 900); c.lineTo(W + BLEED, 860); c.lineTo(W + BLEED, 1000); c.lineTo(-BLEED, 1040); c.closePath(); ink(c, '#5a5862', LW); for (let x = -BLEED; x < W + BLEED; x += 200) ln(c, x, 960 - (x / 2400) * 40, x + 90, 950 - (x / 2400) * 40, 6, '#e9e3c8');
  ln(c, 1500, 860, 1500, 480, 9); rect(c, 1360, 400, 300, 100, '#2f5a4a', LW, 6); sign(c, 'TEXAS →', 1510, 450, 54, '#f3ecd8', { maxW: 270 }); for (const [x, s] of [[600, 1], [1000, .8]]) { ln(c, x, 780, x, 700 - 50 * s, 10 * s); for (const k of [-1, 1]) curve(c, x, 740 - 20 * s, x + k * 40 * s, 740 - 30 * s, x + k * 40 * s, 690 - 50 * s, 10 * s); }
  if (o.cast) o.cast(c, T); }
const SIGN_TEXAS = [1510, 450, 300];
// the ocean descent: the set scrolls a tall world upward (camera stays inside the bleed)
function setOcean(c, T, o = {}) { const t = T.t, d = clamp(o.d ?? 0), off = ease(d) * 1900; fillWorld(c, '#04060c'); c.save(); c.translate(0, -off);
  vgrad(c, -BLEED, -BLEED, W + 2 * BLEED, 800 + BLEED, '#0c1230', '#1c2a50'); stars(c, 60, 31, 500, t); moonDisc(c, 1400, 220, 80); // night surface
  const g = c.createLinearGradient(0, 700, 0, 2900); g.addColorStop(0, '#2a4f7a'); g.addColorStop(.4, '#10264a'); g.addColorStop(1, '#04060c'); c.fillStyle = g; c.fillRect(-BLEED, 700, W + 2 * BLEED, 2400);
  c.beginPath(); c.moveTo(-BLEED, 700); for (let x = -BLEED; x <= W + BLEED; x += 40) c.lineTo(x, 700 + Math.sin(x * .02 + t * 1.6) * 12 + Math.sin(x * .007 + t) * 8); c.lineTo(W + BLEED, 760); c.lineTo(-BLEED, 760); c.closePath(); c.fillStyle = '#2f5a86'; c.fill(); c.lineWidth = LW; c.strokeStyle = INK; c.stroke();
  for (let i = 0; i < 6; i++) ln(c, 1300 + Math.sin(i) * 40, 740 + i * 18, 1500 + Math.sin(i) * 40, 740 + i * 18, 3, 'rgba(255,246,220,.35)');
  for (let i = 0; i < 40; i++) { const R = rng(i + 3); circ(c, R() * 1900, 900 + R() * 1700, 2 + R() * 3, 'rgba(180,210,240,.25)', 0); }
  // seabed + the sunken submarine
  c.beginPath(); c.moveTo(-BLEED, 2760); c.quadraticCurveTo(500, 2700, 960, 2770); c.quadraticCurveTo(1500, 2830, W + BLEED, 2740); c.lineTo(W + BLEED, 3100); c.lineTo(-BLEED, 3100); c.closePath(); ink(c, '#1a1c24', LW);
  c.save(); c.translate(960, 2690); c.rotate(-.06); c.beginPath(); c.ellipse(0, 0, 330, 70, 0, 0, TAU); ink(c, '#2a2e3a', LW); rect(c, -40, -130, 110, 90, '#2a2e3a', LW, 10); ln(c, 30, -130, 30, -190, 5); ln(c, 30, -190, 70, -190, 5); poly(c, [[300, -10], [380, -50], [380, 40], [300, 20]], '#2a2e3a', LW); for (const px of [-200, -100, 120, 220]) circ(c, px, 0, 8, '#0a0c14', 2.6); c.restore();
  const ticks = [[1250, '1 mile'], [1900, '2 miles'], [2600, '≈ 3 miles']]; for (const [y, txt] of ticks) { ln(c, 1700, y, 1860, y, 4, '#cfe0f0'); hand(c, txt, 1640, y - 4, 44, '#cfe0f0', { align: 'right', shadow: false }); }
  c.restore(); if (o.cast) o.cast(c, T, off); vignette: 0; }
