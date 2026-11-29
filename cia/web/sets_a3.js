// ---------- Act 3 sets + chalk helpers: ops_night (chalkboard), rail_yard, grounds_lot, market, airport ----------
const CHALK = '#e9efe9';
function chalkT(c, text, x, y, size, k = 1, o = {}) { if (k <= 0) return; c.save(); c.font = `700 ${size}px Caveat`; const w = c.measureText(text).width; c.beginPath(); c.rect(x - w / 2 - 20, y - size, (w + 40) * clamp(k), size * 2); c.clip(); c.textAlign = 'center'; c.textBaseline = 'middle'; if (o.rot) { c.translate(x, y); c.rotate(o.rot); x = 0; y = 0; } c.fillStyle = o.col || CHALK; c.fillText(text, x, y); c.restore(); }
function chalkStroke(c, fn, k = 1, o = {}) { if (k <= 0) return; c.save(); c.lineWidth = o.w || 5; c.strokeStyle = o.col || CHALK; c.lineCap = 'round'; c.lineJoin = 'round'; if (o.dash) c.setLineDash([12, 12]); else if (k < 1) { c.setLineDash([2000, 2000]); c.lineDashOffset = 2000 * (1 - k); } c.beginPath(); fn(c); c.stroke(); c.restore(); }
const chalkLine = (c, x1, y1, x2, y2, k = 1, o) => chalkStroke(c, c => { c.moveTo(x1, y1); c.lineTo(lerp(x1, x2, clamp(k)), lerp(y1, y2, clamp(k))); }, 1, o);
const chalkRect = (c, x, y, w, h, k = 1, o) => chalkStroke(c, c => c.rect(x, y, w, h), k, o);
function chalkX(c, x, y, s, k = 1, col = '#ff8a7a') { if (k <= 0) return; chalkLine(c, x - s, y - s, x + s, y + s, clamp(k * 2), { col, w: 7 }); chalkLine(c, x + s, y - s, x - s, y + s, clamp(k * 2 - 1), { col, w: 7 }); }
function chalkCircle(c, x, y, rx, ry, k = 1, o) { if (k <= 0) return; chalkStroke(c, c => c.ellipse(x, y, rx, ry, -.1, -1.2, -1.2 + TAU * clamp(k)), 1, o); }
function chalkTruck(c, x, y, s = 1, k = 1) { c.save(); c.translate(x, y); c.scale(s, s); chalkRect(c, -80, -60, 120, 50, k); chalkRect(c, 40, -90, 60, 80, k); for (const wx of [-50, 10, 70]) chalkCircle(c, wx, 0, 16, 16, k); c.restore(); }
function chalkMan(c, x, y, s = 1, k = 1) { c.save(); c.translate(x, y); c.scale(s, s); chalkCircle(c, 0, -90, 22, 22, k); chalkLine(c, 0, -68, 0, -20, k); chalkLine(c, -24, -52, 24, -52, k); chalkLine(c, 0, -20, -16, 20, k); chalkLine(c, 0, -20, 16, 20, k); chalkLine(c, -50, -30, 50, -30, k); c.restore(); }
function chalkHall(c, x, y, k = 1) { chalkRect(c, x, y, 700, 400, k); chalkText: 0; chalkT(c, 'HALL', x + 350, y + 40, 50, k); for (const [dx, dy] of [[0, 140], [0, 280], [700, 140], [700, 280], [300, 0], [300, 400]]) chalkRect(c, x + dx - 14, y + dy - 30, 28, 60, k, { w: 4 }); }
function setOps(c, T, o = {}) { const t = T.t;
  vgrad(c, -BLEED, -BLEED, W + 2 * BLEED, 800 + BLEED, '#2a3a38', '#33443f'); wainscot(c, 800, 880, '#3a2e26'); planks(c, 880, '#3a2e26', 17);
  rect(c, 200, 100, 1340, 690, '#26362e', LW, 4); rect(c, 180, 80, 1380, 730, null, LW + 2, 6); rect(c, 200, 786, 1340, 20, '#6b4a2e', 3);
  c.save(); c.beginPath(); c.rect(200, 100, 1340, 690); c.clip(); c.globalAlpha = .035; for (let i = 0; i < 6; i++) curve(c, 260 + i * 240, 130, 320 + i * 240, 440, 240 + i * 240, 770, 70, '#fff'); c.restore();
  windowFrame(c, 1620, 200, 260, 320, { cols: 2, rows: 2, frame: '#3a2e26', view: (c, x, y, w, h) => { vgrad(c, x, y, w, h, '#10142a', '#2a2c50'); } });
  ln(c, 160, -BLEED, 160, 120, 3); c.beginPath(); c.moveTo(100, 120); c.lineTo(220, 120); c.lineTo(190, 70); c.lineTo(130, 70); c.closePath(); ink(c, '#3f7a4a', 3.4); glow(c, 160, 150, 360, '#ffe6a0', .4); pool(c, 600, 800, 900, 100, '#ffe6a0', .18);
  if (o.board) o.board(c, T); if (o.cast) o.cast(c, T); shadeRect(c, -BLEED, -BLEED, W + 2 * BLEED, H + 2 * BLEED, .1); }
const OPS_WIN = { x: 1620, y: 200, w: 260, h: 320 };
function setRailYard(c, T, o = {}) { const t = T.t, v = o.v || 'dusk_waiting', night = v === 'night_empty', morn = v === 'morning';
  if (night) { sky(c, '#0f1530', '#22305a', '#34305a', 700); stars(c, 50, 12, 380, t); } else if (morn) sky(c, '#8d95a0', '#b4b8bc', '#d5d2c8', 700); else sky(c, '#2a2a52', '#8e5f7a', '#e7a57a', 700);
  if (!morn) glow(c, 1860, 690, 260, '#f2c96e', .35); // the exhibition grounds, far away
  for (let i = 0; i < 4; i++) { const x = 1180 + i * 190; rect(c, x, 600, 170, 150, ['#7a3a34', '#5a4a3a', '#4a5a4a', '#6a4a3a'][i], LW, 3); for (let k = 1; k < 6; k++) ln(c, x + k * 28, 600, x + k * 28, 750, 2, 'rgba(0,0,0,.3)'); }
  fillRectB(c, 750, H, night ? '#2e2c36' : '#4a4856'); ln(c, -BLEED, 750, W + BLEED, 750, LW); for (let x = -BLEED; x < W + BLEED; x += 160) rect(c, x, 900, 90, 8, '#d9d3c0', 0);
  rect(c, 480, 470, 540, 290, '#6b4a2e', LW, 6); poly(c, [[460, 470], [1040, 470], [1000, 420], [500, 420]], '#4a3426', LW); rect(c, 520, 520, 460, 230, night ? '#1a1814' : '#2a2018', 3, 4);
  rect(c, 540, 600, 130, 150, '#3a2e26', 2.6, 3); // hook wall: dust outline of a missing phone
  c.save(); c.setLineDash([6, 6]); c.lineWidth = 3; c.strokeStyle = 'rgba(230,220,200,.45)'; c.beginPath(); c.roundRect(570, 630, 70, 70, 10); c.stroke(); c.restore(); circ(c, 605, 622, 5, '#9a958a', 2); wallClock(c, 900, 600, 40, o.h ?? 8, o.m ?? 20, { icon: night ? 'moon' : undefined, due: o.due, dueK: o.dueK });
  ln(c, 740, 420, 740, 470, 3); c.beginPath(); c.moveTo(700, 500); c.lineTo(780, 500); c.lineTo(760, 470); c.lineTo(720, 470); c.closePath(); ink(c, '#3f7a4a', 3.4); if (!o.lampOff) { glow(c, 740, 520, 340, '#ffe6a0', .5); pool(c, 740, 830, 360, 60, '#ffe6a0', .35); }
  if (o.cast) o.cast(c, T); if (o.lampOff) shadeRect(c, -BLEED, -BLEED, W + 2 * BLEED, H + 2 * BLEED, .55); }
const BOOTH_LAMP = [740, 490, 120];
function setLot(c, T, o = {}) { const t = T.t, v = o.v || 'moving_day', night = v === 'empty_night';
  if (night) { sky(c, '#0f1530', '#22305a', '#34305a', 720); stars(c, 50, 14, 380, t); } else sky(c, '#7a86a8', '#c9a89a', '#f0c89a', 720);
  rect(c, -BLEED, 360, 640, 400, '#8a8478', LW); rect(c, 120, 520, 300, 240, '#3a3226', LW, 4); wallClock(c, 270, 440, 54, o.h ?? 4, o.m ?? 20, { icon: night ? 'moon' : undefined }); rect(c, 100, 760, 340, 30, '#6b6862', LW, 3);
  fillRectB(c, 760, H, night ? '#32303a' : '#5a5862'); ln(c, -BLEED, 760, W + BLEED, 760, LW); for (let x = -BLEED; x < W + BLEED; x += 180) ln(c, x, 780, x + 60, 790, 3, 'rgba(0,0,0,.25)');
  ln(c, 1760, 760, 1760, 520, 8); ln(c, 1860, 760, 1860, 520, 8); rect(c, 1700, 470, 240, 60, '#2f5a4a', LW, 5); sign(c, '→ RAIL YARD', 1820, 500, 28, '#f3ecd8', { maxW: 220 });
  if (night) { streetLamp(c, 900, 760, 360, t, true); } if (o.cast) o.cast(c, T); }
const DOCK_CLOCK = [270, 440, 108], LOT_SIGN = [1820, 500, 240];
function setMarket(c, T, o = {}) { const t = T.t, v = o.v || 'clothing_stall';
  sky(c, '#9aa3ad', '#c4c8cc', '#d9d6cf', 560); for (const [x, col] of [[-100, '#c98f84'], [500, '#c9a05a'], [1100, '#8fa39a'], [1700, '#b97a5a']]) { rect(c, x, 120, 520, 640, col, LW); for (let k = 0; k < 3; k++) rect(c, x + 40 + k * 150, 160, 90, 110, '#4a5a78', 3, 3); }
  fillRectB(c, 760, H, '#a79f8a'); ln(c, -BLEED, 760, W + BLEED, 760, LW);
  if (v === 'clothing_stall') { rect(c, 180, 340, 1560, 420, '#e9dcc0', LW, 3); for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(220 + i * 170, 330); c.lineTo(280 + i * 170, 330); ink(c, null, 0); } rect(c, 200, 360, 1520, 18, '#6b4a2e', 3, 3);
    for (let i = 0; i < 6; i++) { const x = 260 + i * 130; ln(c, x, 378, x, 420, 3); c.beginPath(); c.moveTo(x - 50, 420); c.lineTo(x + 50, 420); c.lineTo(x + 40, 560); c.lineTo(x - 40, 560); c.closePath(); ink(c, ['#6f7f92', '#a8915e', '#7a8a6a', '#8a6a5a', '#9fb0c0', '#b9a27a'][i], 3); }
    circ(c, 1480, 520, 100, '#d9e4ee', LW); circ(c, 1480, 520, 84, '#bcd0e0', 2.6); curtain(c, 1000, 380, 150, 380, '#7c2f33', 1); curtain(c, 1200, 380, 150, 380, '#7c2f33', -1); }
  else { rect(c, 140, 560, 1640, 240, '#6b4a2e', LW, 4); rect(c, 140, 540, 1640, 30, '#8a5f3b', LW, 4); for (let i = 0; i < 4; i++) { rect(c, 200 + i * 400, 160, 320, 360, '#5a4030', 3, 3); for (let r = 0; r < 3; r++) rect(c, 220 + i * 400, 190 + r * 110, 280, 14, '#8a5f3b', 2.6, 3); }
    rect(c, 1500, 460, 200, 90, '#8a8d96', LW, 6); circ(c, 1540, 500, 18, '#e9e3c8', 2.6); rect(c, 1640, 480, 40, 40, '#c9ccd2', 2.6, 3); rect(c, 1260, 180, 280, 200, '#9fc4d8', LW, 4); ln(c, 1400, 180, 1400, 380, 4); ln(c, 1260, 280, 1540, 280, 4); }
  if (o.cast) o.cast(c, T); }
const SHOP_WIN = { x: 1260, y: 180, w: 280, h: 200 };
function setAirport(c, T, o = {}) { const t = T.t; sky(c, '#7fa6c8', '#b6cfdc', '#e8dcc0', 700);
  rect(c, 1180, 280, 760, 440, '#d9d4c8', LW); rect(c, 1160, 250, 800, 40, '#a8a49a', LW, 3); sign(c, 'BIENVENIDOS A MÉXICO', 1560, 340, 40, '#2f3f5a', { maxW: 700 }); circ(c, 1560, 470, 56, '#f3ecdc', LW); ln(c, 1560, 470, 1560, 430, 4); ln(c, 1560, 470, 1590, 480, 3);
  for (const x of [1250, 1860]) { ln(c, x, 720, x, 560, 12, '#6a4a2e'); for (const a of [-1.2, -.5, .2, .9]) curve(c, x, 560, x + Math.cos(a) * 60, 540 + Math.sin(a) * 30, x + Math.cos(a) * 110, 570 + Math.sin(a) * 60, 6, '#4f7a35'); }
  fillRectB(c, 720, H, '#7a7a80'); ln(c, -BLEED, 720, W + BLEED, 720, LW);
  // propeller airliner (porthole anchor row), parked left
  c.save(); c.translate(-60, 0); c.beginPath(); c.ellipse(500, 560, 480, 120, 0, 0, TAU); ink(c, '#d9dde3', LW); c.save(); c.beginPath(); c.ellipse(500, 560, 480, 120, 0, 0, TAU); c.clip(); c.fillStyle = 'rgba(0,0,0,.14)'; c.fillRect(300, 600, 700, 120); rect(c, 60, 540, 880, 18, '#2f5a8a', 0); c.restore(); poly(c, [[860, 520], [980, 380], [1020, 380], [960, 540]], '#c9ccd2', LW); for (let i = 0; i < 9; i++) circ(c, 220 + i * 60, 540, 16, '#8fa3b8', 3.4); poly(c, [[500, 600], [640, 700], [560, 700], [420, 610]], '#c9ccd2', LW); circ(c, 60, 560, 36, '#8a8d96', LW); for (let k = 0; k < 3; k++) { c.save(); c.translate(60, 560); c.rotate(t * 20 + k * 2.1); ell(c, 0, 0, 6, 50, 'rgba(60,60,70,.4)', 0); c.restore(); } c.restore();
  // boarding stairs
  for (let i = 0; i < 6; i++) rect(c, 780 + i * 50, 720 - i * 50, 50, 50 + i * 50, '#a9a39a', 3, 2); ln(c, 780, 600, 1080, 420, 5); ln(c, 780, 720, 1080, 480, 4, 'rgba(0,0,0,0)');
  if (o.cast) o.cast(c, T); }
const PLANE_PORTS = [220, 280, 340, 400].map(x => [x - 60, 540, 32]);
