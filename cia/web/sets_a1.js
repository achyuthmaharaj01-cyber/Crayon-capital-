// ---------- Act 1 sets (STORYBOARD §C): street_mx, turnoff, truck_cab, hotel_room, black_stage, cia_office, launch_pad,
// space, western_street, listening_post, analyst_room, map_wall. World 1920x1080 + BLEED. o.cast(c, T) draws actors.
const MX_FACADES = ['#c98f84', '#c9a05a', '#d9c7a6', '#8fa39a', '#b97a5a', '#cdb28a', '#a48aa0'];
function streetLamp(c, x, base, h, t, lit = true, globe = 24) { ln(c, x, base, x, base - h, 7); ln(c, x, base - h, x + 46, base - h - 10, 5); circ(c, x + 52, base - h + 8, globe, lit ? '#fff1c8' : '#9aa0aa', 3.4); if (lit) { glow(c, x + 52, base - h + 8, 220, '#ffd98a', .45); pool(c, x + 52, base + 10, 260, 50, '#ffd98a', .3); } return [x + 52, base - h + 8, globe]; }
function torre(c, x, base, s = 1, col = '#3a3654') { c.save(); c.translate(x, base); c.scale(s, s); poly(c, [[-60, 0], [-52, -560], [-30, -600], [30, -600], [52, -560], [60, 0]], col, 0); poly(c, [[-22, -600], [-10, -690], [10, -690], [22, -600]], col, 0); ln(c, 0, -690, 0, -800, 4, col); for (let i = 0; i < 22; i++) { c.fillStyle = 'rgba(242,201,110,.55)'; c.fillRect(-40 + (i % 4) * 22, -540 + Math.floor(i / 4) * 80, 10, 14); } c.restore(); }
function facade(c, x, base, w, h, col, o = {}) {
  rect(c, x, base - h, w, h, col, LW); rect(c, x - 10, base - h - 22, w + 20, 24, shade(col, -.15), LW, 2);
  c.save(); c.beginPath(); c.rect(x, base - h, w, h); c.clip(); c.fillStyle = 'rgba(0,0,0,.14)'; c.fillRect(x + w * .75, base - h, w * .3, h); c.restore();
  const R = rng(o.seed || 1), floors = o.floors || 3, fh = (h - 120) / floors;
  for (let f = 0; f < floors; f++) for (let k = 0; k < (o.cols || 3); k++) {
    const wx = x + w * (k + .5) / (o.cols || 3) - 26, wy = base - h + 30 + f * fh, lit = o.night && R() < (o.litP ?? .45);
    rect(c, wx, wy, 52, fh * .62, lit ? '#f2c96e' : (o.night ? '#2a3150' : '#4a5a78'), 3.2, 3); ln(c, wx + 26, wy, wx + 26, wy + fh * .62, 2, shade(col, -.45));
    if (lit) glow(c, wx + 26, wy + fh * .3, 90, P.glow, .28);
    if (f < floors - 1 && R() < .6) { rect(c, wx - 14, wy + fh * .62, 80, 8, '#2a2626', 2.4); for (let b = 0; b < 6; b++) ln(c, wx - 10 + b * 15, wy + fh * .62, wx - 10 + b * 15, wy + fh * .62 - 26, 2, '#2a2626'); ln(c, wx - 14, wy + fh * .62 - 26, wx + 66, wy + fh * .62 - 26, 2.4, '#2a2626'); }
  }
  if (o.sign) { rect(c, x + 20, base - 112, w - 40, 40, o.signCol || '#efe6cf', 3, 3); sign(c, o.sign, x + w / 2, base - 92, 28, o.signInk || INK, { maxW: w - 60 }); }
  rect(c, x + w * .5 - 44, base - 70, 88, 70, o.night ? '#f2c96e' : '#3a3030', 3.4, 3); if (o.night) glow(c, x + w * .5, base - 40, 120, P.glow, .3);
}
function neon(c, x, y, text, t, on = true) { const fl = on && (Math.sin(t * 23) > -.95); c.save(); rect(c, x - 90, y - 34, 180, 68, '#2a2626', 3.4, 6); c.shadowColor = '#ff4a3d'; c.shadowBlur = fl ? 22 : 0; sign(c, text, x, y, 44, fl ? '#ff6a5a' : '#6a3a3a'); c.restore(); if (fl) glow(c, x, y, 200, '#ff5a4a', .3); }
function road(c, y0, col = '#45434e') { fillRectB(c, y0, H, col); ln(c, -BLEED, y0, W + BLEED, y0, LW); for (let x = -BLEED; x < W + BLEED; x += 160) rect(c, x, y0 + 150, 80, 10, '#d9d3c0', 0); }
function powerLines(c, y, t) { for (let i = 0; i < 3; i++) curve(c, -BLEED, y + i * 14, W / 2, y + 60 + i * 14, W + BLEED, y + i * 14, 2, '#1d1c20'); }
const MX_LAMPS = [180, 860, 1540];
function setStreetMx(c, T, o = {}) {
  const t = T.t, v = o.v || 'traffic_dusk', night = v !== 'traffic_dusk' && v !== 'embassy_day';
  if (v === 'traffic_dusk') sky(c, '#2a2a52', '#8e5f7a', '#e7a57a', 760); else if (v === 'embassy_day') sky(c, '#8fb8d0', '#cfe0e8', '#f0d8b0', 760); else sky(c, '#0f1530', '#22305a', '#3c3a62', 760);
  if (night) stars(c, 60, 2, 420, t);
  torre(c, 1480, 640, .9, v === 'traffic_dusk' ? '#4a4468' : v === 'embassy_day' ? '#9a9fb0' : '#2a2844');
  const xs = [-300, -20, 330, 640, 960, 1290, 1620, 1940];
  xs.forEach((x, i) => facade(c, x, 760, [300, 330, 290, 300, 310, 300, 300, 300][i], 430 + (i % 3) * 50, MX_FACADES[i % MX_FACADES.length], { seed: i + 3, night: night || v === 'traffic_dusk', litP: v === 'blackout' ? 0 : (o.litP ?? .5), sign: ['', 'FARMACIA', '', 'CAFÉ', '', 'ZAPATERÍA', '', ''][i], cols: 3 }));
  neon(c, 1120, 400, 'HOTEL', t, v !== 'blackout');
  powerLines(c, 260, t);
  fillRectB(c, 760, 800, '#8a8378'); ln(c, -BLEED, 760, W + BLEED, 760, 3);
  road(c, 800);
  const lit = v !== 'blackout' && !(o.lampsOff);
  MX_LAMPS.forEach(x => streetLamp(c, x, 800, 330, t, lit));
  if (v === 'traffic_dusk') { // bumper-to-bumper traffic in the far lane
    [[-160, '#7a2e2e'], [260, '#2c3e5a'], [1280, '#c9b48a'], [1700, '#4f6b3a']].forEach(([x, col], i) => sedan(c, x + Math.sin(t * .6 + i) * 6, 880, .62, col, { lights: true }));
    // green bus
    c.save(); c.translate(560 + Math.sin(t * .5) * 4, 880); rect(c, 0, -200, 520, 170, '#4f7a5a', LW, 26); for (let i = 0; i < 6; i++) rect(c, 24 + i * 82, -176, 62, 56, '#e9c98e', 3, 6); rect(c, 0, -90, 520, 16, '#e9e3c8', 3); circ(c, 100, -30, 40, '#1d1c20', LW); circ(c, 420, -30, 40, '#1d1c20', LW); sign(c, 'ZÓCALO', 260, -184, 20, '#f3ecd8'); c.restore();
  }
  if (o.cast) o.cast(c, T);
}
function setSkyline(c, T, o = {}) { // rooftops of the city at night, Torre, moon top-right (anchor MOON_SKY)
  const t = T.t; sky(c, '#0f1530', '#2a2c5a', '#5a4a72', 900); stars(c, 90, 7, 500, t);
  moonDisc(c, 1640, 210, 70);
  torre(c, 1180, 900, 1.2, '#2a2844');
  const R = rng(5); for (let i = 0; i < 16; i++) { const x = -300 + i * 160, h = 200 + R() * 220; rect(c, x, 900 - h, 150, h + 200, ['#3a3654', '#34304e', '#40395a'][i % 3], LW); for (let k = 0; k < 6; k++) if (R() < .5) { c.fillStyle = '#f2c96e'; c.fillRect(x + 20 + (k % 3) * 40, 920 - h + Math.floor(k / 3) * 60, 18, 24); }
    if (R() < .4) { ln(c, x + 40, 900 - h, x + 40, 900 - h - 60, 3); poly(c, [[x + 20, 900 - h - 60], [x + 60, 900 - h - 60], [x + 50, 900 - h - 90], [x + 30, 900 - h - 90]], '#4a4060', 2.6); } }
  // tiny headlights crawling below
  for (let i = 0; i < 6; i++) { const x = ((i * 330 + t * 40) % 2400) - 200; glow(c, x, 1010, 40, '#fff3c0', .6); }
  if (o.cast) o.cast(c, T);
}
const MOON_SKY = [1640, 210, 140];
function setTurnoff(c, T, o = {}) { // fork in the road, FERROCARRIL sign under one lamp (anchor SIGN_TURN)
  const t = T.t, v = o.v || 'dusk';
  if (v === 'dusk') sky(c, '#2a2a52', '#8e5f7a', '#e7a57a', 700); else if (v === 'dawn') sky(c, '#6a7a98', '#a9b4c4', '#d9c9b4', 700); else sky(c, '#0f1530', '#22305a', '#34305a', 700);
  if (v !== 'dawn') stars(c, 40, 4, 360, t);
  if (o.hotelFar) { rect(c, 1480, 400, 340, 320, '#c98f84', LW); rect(c, 1460, 380, 380, 30, '#a9695f', LW, 3); rect(c, 1560, 470, 160, 120, '#f2c96e', 3.6, 4); ln(c, 1640, 470, 1640, 590, 3, '#8a6a4a'); ln(c, 1560, 530, 1720, 530, 3, '#8a6a4a'); glow(c, 1640, 530, 220, P.glow, .4); rect(c, 1580, 650, 120, 70, '#3a2e26', 3, 4); neon(c, 1650, 350, 'HOTEL', t); }
  // eucalyptus clusters + adobe wall
  for (const [x, s] of [[120, 1.1], [420, .9], [1240, 1.2], [1820, 1]]) { ln(c, x, 700, x - 6, 520 * s, 10, '#5a4a3a'); for (let k = 0; k < 5; k++) circ(c, x - 70 + k * 35, 480 - (k % 2) * 40 - (s - 1) * 100, 70, ['#4f6b3a', '#5a7a44', '#466238'][k % 3], 3.4); }
  rect(c, -BLEED, 640, W + 2 * BLEED, 60, '#b9906a', LW); for (let x = -BLEED; x < W + BLEED; x += 90) ln(c, x, 640, x, 700, 2, '#8a6a4a');
  fillRectB(c, 700, H, v === 'dawn' ? '#6a6670' : '#3e3c48'); ln(c, -BLEED, 700, W + BLEED, 700, LW);
  c.beginPath(); c.moveTo(900, 700); c.lineTo(1400, 700); c.lineTo(W + BLEED, 820); c.lineTo(W + BLEED, 1000); c.closePath(); c.fillStyle = v === 'dawn' ? '#77737e' : '#4a4856'; c.fill();
  for (let x = -BLEED; x < 900; x += 160) rect(c, x, 880, 80, 8, '#d9d3c0', 0);
  if (v === 'dawn' && o.chalkX) { ln(c, 1180, 900, 1240, 940, 6, '#f3ecd8'); ln(c, 1240, 900, 1180, 940, 6, '#f3ecd8'); }
  const lampOn = v !== 'dawn'; streetLamp(c, 980, 700, 420, t, lampOn, 26);
  // the sign (anchor)
  ln(c, 1140, 700, 1140, 540, 7); rect(c, 1030, 460, 260, 90, '#2f5a4a', LW, 6); sign(c, 'FERROCARRIL →', 1160, 492, 34, '#f3ecd8'); c.save(); c.translate(1100, 530); rect(c, -30, -10, 60, 18, '#f3ecd8', 2, 3); circ(c, -18, 10, 6, '#f3ecd8', 2); circ(c, 18, 10, 6, '#f3ecd8', 2); c.restore();
  if (o.sedan !== false) sedan(c, 1560, 760, .7, '#232226', { lights: v !== 'dawn' && o.sedanLights });
  if (o.cast) o.cast(c, T);
}
const SIGN_TURN = { x: 1030, y: 460, w: 260, h: 90 };
function setTruckCab(c, T, o = {}) { // inside the cab, side view: door window anchor CAB_WIN, visor slip, wheel
  const t = T.t, v = o.v || 'dusk';
  const g = c.createLinearGradient(0, -BLEED, 0, H + BLEED); g.addColorStop(0, v === 'night' ? '#141a30' : v === 'dawn' ? '#5a6a88' : '#3a3258'); g.addColorStop(1, v === 'night' ? '#22305a' : v === 'dawn' ? '#d9c9b4' : '#c98a78'); c.fillStyle = g; c.fillRect(-BLEED, -BLEED, W + 2 * BLEED, H + 2 * BLEED);
  // passing city through the windscreen (right)
  for (let i = 0; i < 8; i++) { const x = ((i * 260 - t * 220) % 2400 + 2400) % 2400 - 300; rect(c, x, 200 + (i % 3) * 30, 180, 600, ['#3a3654', '#4a4468', '#34304e'][i % 3], 3); c.fillStyle = '#f2c96e'; c.fillRect(x + 30, 260 + (i % 3) * 30, 20, 26); c.fillRect(x + 110, 330, 20, 26); }
  const sweep = ((t * .5) % 1); glow(c, lerp(2200, -400, sweep), 400, 500, '#ffd98a', .25);
  // cab interior frame
  c.fillStyle = '#2f4a3a'; c.fillRect(-BLEED, -BLEED, W + 2 * BLEED, 160 + BLEED); c.fillRect(-BLEED, 860, W + 2 * BLEED, 600); c.fillRect(-BLEED, -BLEED, 300 + BLEED, H + 2 * BLEED);
  ln(c, -BLEED, 160, W + BLEED, 160, LW); ln(c, -BLEED, 860, W + BLEED, 860, LW); ln(c, 300, 160, 300, 860, LW);
  rect(c, 1500, 160, 40, 700, '#2f4a3a', LW); // A-pillar
  // dashboard + gauges
  rect(c, 1220, 700, 760, 170, '#3a3226', LW, 10); for (const gx of [1380, 1480]) { circ(c, gx, 760, 36, '#e9e3c8', 3.4); ln(c, gx, 760, gx + 20, 744, 3); } glow(c, 1430, 760, 160, '#ffd98a', .2);
  // steering wheel
  c.save(); c.translate(1250, 640); c.rotate(-.4 + Math.sin(t * .8) * .04); c.beginPath(); c.ellipse(0, 0, 40, 200, 0, 0, TAU); c.lineWidth = 16; c.strokeStyle = INK; c.stroke(); c.lineWidth = 9; c.strokeStyle = '#3a3a42'; c.stroke(); ln(c, 0, 0, 0, 200, 8); c.restore();
  // visor + slip
  rect(c, 1020, 160, 420, 60, '#5a4a3a', LW, 6); c.save(); c.translate(1180, 230); c.rotate(.05); rect(c, -90, 0, 180, 92, '#f3ecd8', 3, 2); sign(c, 'DELIVER TO:', 0, 24, 20, '#7a2335'); sign(c, 'RAIL YARD', 0, 60, 30, INK); c.restore(); rect(c, 1160, 210, 40, 30, '#b8923a', 2.4, 3);
  // mirror + medal
  rect(c, 1560, 180, 160, 60, '#8fa3b8', LW, 20); ln(c, 1640, 240, 1640, 320, 2, '#c9a64a'); circ(c, 1640 + Math.sin(t * 2.4) * 10, 330, 14, '#e2b13c', 2.6);
  // bench seat: back behind the driver, cushion under him; the cab door panel in front hides his legs
  rect(c, 470, 440, 340, 480, '#6b4a2e', LW, 30); rect(c, 420, 880, 440, 70, '#7a5a3a', LW, 14); ln(c, 1250, 700, 1360, 850, 14, INK); ln(c, 1250, 700, 1360, 850, 8, '#3a3a42');
  if (o.cast) o.cast(c, T);
  rect(c, -BLEED, 935, W + 2 * BLEED, 400, '#2f4a3a', LW); ln(c, -BLEED, 960, W + BLEED, 960, 3, 'rgba(0,0,0,.3)'); rect(c, 1300, 1000, 260, 40, '#8a8d96', 3, 6);
}
const CAB_SLIP = [1180, 276, 180];
function setHotelRoom(c, T, o = {}) { // iron bed, bare bulb (anchor BULB_HOTEL), wall clock, HOTEL neon through window
  const t = T.t; const g = c.createLinearGradient(0, -BLEED, 0, 760); g.addColorStop(0, '#6e5a62'); g.addColorStop(1, '#a88a7a'); c.fillStyle = g; c.fillRect(-BLEED, -BLEED, W + 2 * BLEED, 760 + BLEED);
  const R = rng(3); c.save(); c.globalAlpha = .18; for (let y = 40; y < 760; y += 90) for (let x = -BLEED + (y % 180 ? 45 : 0); x < W + BLEED; x += 90) { for (let k = 0; k < 4; k++) circ(c, x + Math.cos(k * 1.57) * 9, y + Math.sin(k * 1.57) * 9, 7, '#f3e6c4', 0); } c.restore();
  planks(c, 760, '#5a4030', 6);
  windowFrame(c, 1360, 230, 300, 340, { cols: 2, rows: 2, frame: '#4a3a3a', view: (c, x, y, w, h) => { vgrad(c, x, y, w, h, '#10142a', '#2a2c50'); const on = Math.sin(t * TAU * 1) > -.2; c.save(); c.shadowColor = '#ff4a3d'; c.shadowBlur = on ? 18 : 0; sign(c, 'HOTEL', x + w / 2, y + h * .55, 60, on ? '#ff6a5a' : '#5a2a2a'); c.restore(); if (on) glow(c, x + w / 2, y + h * .55, 220, '#ff5a4a', .35); } });
  curtain(c, 1320, 200, 90, 420, '#6e7a5a', 1); curtain(c, 1610, 200, 90, 420, '#6e7a5a', -1);
  if (o.clock !== false) wallClock(c, 1000, 250, 56, o.h ?? 9, o.m ?? 40, { icon: 'moon' });
  // bed
  rect(c, 300, 620, 640, 200, '#7a7d86', LW, 16); rect(c, 300, 600, 640, 60, '#8a8d96', 3.4, 16); ell(c, 380, 600, 70, 30, '#f3ecd8', 3.4);
  for (const bx of [290, 940]) { ln(c, bx, 520, bx, 900, 7); } curve(c, 290, 540, 360, 500, 430, 540, 5); ln(c, 290, 560, 290, 900, 5);
  // table + radio + glass
  rect(c, 1060, 700, 200, 20, '#6b4a2e', LW, 3); ln(c, 1080, 720, 1080, 900, 6); ln(c, 1240, 720, 1240, 900, 6); rect(c, 1090, 640, 110, 60, '#7a5a3a', 3.4, 10); circ(c, 1120, 670, 14, '#e9e3c8', 2.4); rect(c, 1210, 650, 30, 50, 'rgba(200,225,245,.5)', 2.6, 3);
  // door + chair
  rect(c, 1760, 260, 190, 520, '#5a4030', LW, 4); circ(c, 1780, 520, 8, '#e2b13c', 2.4);
  // bare bulb
  const lit = o.bulbOff ? 0 : 1; ln(c, 640, -BLEED, 640, 260, 3); rect(c, 628, 250, 24, 22, '#a9a9ad', 2.4, 3); circ(c, 640, 300, 30, lit ? '#fff1c8' : '#c9c4b8', 3.4); if (lit) { glow(c, 640, 300, 420, '#ffd98a', .45); pool(c, 640, 860, 700, 140, '#ffd98a', .25); }
  shadeRect(c, -BLEED, -BLEED, W + 2 * BLEED, H + 2 * BLEED, lit ? .08 : .45);
  if (o.cast) o.cast(c, T);
}
const BULB_HOTEL = [640, 300, 60];
function setBlackStage(c, T, o = {}) { fillWorld(c, '#08070c'); vgrad(c, -BLEED, 700, W + 2 * BLEED, 500, '#121019', '#07060a'); if (o.spot !== false) { const k = o.spot ?? 1; cone(c, o.sx ?? 960, -BLEED, 180, 900, 1060 + BLEED, '#eef4ff', .14 * k); pool(c, o.sx ?? 960, 860, 560, 90, '#eef4ff', .28 * k); } if (o.cast) o.cast(c, T); }
function setCiaOffice(c, T, o = {}) { // Washington office at night: blinds, flag, filing cabinets, desk lamp, calendar (anchor CAL_RECT), display case
  const t = T.t; vgrad(c, -BLEED, -BLEED, W + 2 * BLEED, 740 + BLEED, '#26324d', '#33405e'); wainscot(c, 740, 860, '#3a3226'); planks(c, 860, '#4a3a2c', 9);
  // window with blinds + night city
  rect(c, 180, 150, 440, 420, '#141a30', LW); c.save(); c.beginPath(); c.rect(180, 150, 440, 420); c.clip(); for (let i = 0; i < 6; i++) { c.fillStyle = '#2a3150'; c.fillRect(200 + i * 70, 380 - (i % 3) * 60, 56, 260); c.fillStyle = '#f2c96e'; c.fillRect(214 + i * 70, 420, 10, 14); }
  for (let y = 150; y < 570; y += 22) { c.fillStyle = 'rgba(200,190,160,.55)'; c.fillRect(180, y, 440, 11); } c.restore(); rect(c, 170, 140, 460, 18, '#5a4a3a', LW);
  // flag
  ln(c, 760, 860, 760, 200, 6, '#8a6a2a'); circ(c, 760, 194, 10, '#e2b13c', 2.4); c.save(); c.translate(764, 220); c.beginPath(); c.moveTo(0, 0); for (let i = 0; i <= 10; i++) c.lineTo(i * 26, Math.sin(i * .8 + t * 1.2) * 6 + i * 6); c.lineTo(260, 260); for (let i = 10; i >= 0; i--) c.lineTo(i * 26, 200 + Math.sin(i * .8 + t * 1.2) * 6 + i * 6); c.closePath(); c.clip();
  for (let k = 0; k < 7; k++) { c.fillStyle = k % 2 ? '#efe6cf' : '#a8433a'; c.fillRect(0, k * 40, 270, 40); } c.fillStyle = '#26324d'; c.fillRect(0, 0, 110, 120); c.restore();
  // filing cabinets
  for (const fx of [1580, 1720]) { rect(c, fx, 420, 130, 440, '#7d8088', LW, 3); for (let k = 0; k < 4; k++) { rect(c, fx + 10, 432 + k * 106, 110, 92, '#8a8d96', 2.4, 3); rect(c, fx + 45, 470 + k * 106, 40, 10, '#c9ccd2', 2, 3); } }
  // calendar (anchor)
  rect(c, 1240, 180, 260, 300, '#efe6cf', LW, 4); rect(c, 1240, 180, 260, 70, '#a8433a', 3, 4); sign(c, o.calText || 'DECEMBER 1959', 1370, 216, 30, '#f3ecd8'); for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) rect(c, 1258 + k * 40, 270 + r * 50, 32, 40, null, 1.6);
  if (o.calFlip) o.calFlip(c);
  // display case (S022)
  if (o.case !== false) { rect(c, 1000, 640, 200, 220, '#5a4a3a', LW, 4); c.save(); c.globalAlpha = .9; rect(c, 1010, 440, 180, 200, 'rgba(200,225,245,.18)', 3.4, 4); c.restore(); ln(c, 1030, 460, 1050, 600, 4, 'rgba(255,255,255,.5)'); rect(c, 1030, 660, 140, 36, '#efe6cf', 2.4, 3); sign(c, 'SOVIET HARDWARE (ACTUAL)', 1100, 678, 13, INK, { maxW: 130 }); c.save(); c.globalAlpha = .9; circ(c, 1100, 628, 12, '#9a958a', 1.6); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; ln(c, 1100 + Math.cos(a) * 10, 628 + Math.sin(a) * 8, 1100 + Math.cos(a) * 18, 628 + Math.sin(a) * 14, 1.4, '#9a958a'); } c.restore(); }
  // desk + lamp
  rect(c, 260, 700, 640, 40, '#6b4a2e', LW, 4); rect(c, 280, 740, 120, 140, '#5a3d26', LW); rect(c, 760, 740, 120, 140, '#5a3d26', LW);
  ln(c, 820, 700, 800, 600, 5); c.beginPath(); c.moveTo(740, 600); c.lineTo(860, 600); c.lineTo(830, 560); c.lineTo(770, 560); c.closePath(); ink(c, '#3f7a4a', 3.4); glow(c, 800, 620, 260, '#ffe6a0', .45); pool(c, 700, 712, 340, 40, '#ffe6a0', .35);
  if (o.paper) for (let i = 0; i < 9; i++) { const px = 300 + (i % 5) * 90, h = 80 + (i * 37 % 160); for (let k = 0; k < h / 10; k++) rect(c, px - 30 + (k % 2) * 4, 700 - k * 10 - 10, 70, 10, '#f3ecd8', 1.6); }
  shadeRect(c, -BLEED, -BLEED, W + 2 * BLEED, H + 2 * BLEED, .08);
  if (o.cast) o.cast(c, T);
  if (o.deskFront) { rect(c, 260, 700, 640, 40, '#6b4a2e', LW, 4); rect(c, 280, 740, 120, 140, '#5a3d26', LW); rect(c, 760, 740, 120, 140, '#5a3d26', LW); rect(c, 400, 740, 360, 140, '#4a3020', LW); }
}
const CAL_RECT = { x: 1240, y: 180, w: 260, h: 300 };
function setLaunchPad(c, T, o = {}) { // Kazakh steppe at night; R-7 on its frame; moon top-right (anchor MOON_PAD)
  const t = T.t; sky(c, '#0c1128', '#1c2648', '#3a3a5c', 820); stars(c, 110, o.v === '1959' ? 11 : 3, 560, t); moonDisc(c, 1600, 200, 80);
  fillRectB(c, 820, H, '#4a4a3e'); ln(c, -BLEED, 820, W + BLEED, 820, LW); for (let i = 0; i < 30; i++) ln(c, (i * 97) % 2400 - 300, 840 + (i * 53) % 200, (i * 97) % 2400 - 270, 840 + (i * 53) % 200, 2, '#5f5f4e');
  for (const [x, a] of [[300, -.5], [1700, .45]]) { c.save(); c.translate(x, 820); c.rotate(a + Math.sin(t * .6 + x) * .25); cone(c, 0, 0, 20, 300, -1200, '#eef4ff', .12); c.restore(); }
  rect(c, 1240, 700, 300, 120, '#7d8088', LW, 4); rect(c, 1300, 730, 60, 30, '#f2c96e', 2.6); glow(c, 1330, 745, 120, P.glow, .35);
  const rise = o.rise || 0, ry = 820 - rise * 1400; const fl = o.flame || 0;
  if (fl) { for (let i = 0; i < 8; i++) { const k = (t * .6 + i / 8) % 1; c.save(); c.globalAlpha = (1 - k) * .55 * fl; circ(c, 960 + (i - 4) * 50 * (1 + k), 820 - k * 40, 60 + k * 120, '#b9b4aa', 0); c.restore(); } }
  r7(c, 960, ry, 1, { flame: fl, t });
  for (const sx of [-1, 1]) { c.save(); c.translate(960 + sx * 110, 820); c.rotate(sx * .25 * Math.min(1, rise * 6 + (o.armsOpen || 0))); rect(c, -14, -380, 28, 380, '#8a6a4a', LW); for (let k = 0; k < 6; k++) ln(c, -14, -60 - k * 60, 14, -30 - k * 60, 2.4, '#5a4a3a'); c.restore(); }
  rect(c, 860, 800, 200, 30, '#6b6b70', LW);
  if (o.cast) o.cast(c, T);
}
const MOON_PAD = [1600, 200, 160];
function setSpace(c, T, o = {}) { fillWorld(c, '#070a1a'); stars(c, 160, o.seed || 13, H + 2 * BLEED, T.t); if (o.cast) o.cast(c, T); }
function setNewsstand(c, T, o = {}) { // grey Western street; green kiosk with hanging papers
  const t = T.t; sky(c, '#9aa3ad', '#c4c8cc', '#d9d6cf', 700);
  [[-200, '#8a5a48'], [260, '#7a6a5a'], [1300, '#8a5a48'], [1720, '#6b6b70']].forEach(([x, col], i) => { rect(c, x, 120, 420, 600, col, LW); for (let r = 0; r < 5; r++) for (let k = 0; k < 3; k++) rect(c, x + 50 + k * 120, 160 + r * 104, 70, 70, '#5a6a80', 3, 2); });
  fillRectB(c, 720, 800, '#a9a39a'); road(c, 800, '#5a5862');
  ln(c, 1220, 800, 1220, 360, 7); circ(c, 1220, 340, 26, '#e9e3c8', 3.4);
  // kiosk
  rect(c, 560, 360, 620, 440, '#3f6a4a', LW, 6); poly(c, [[530, 360], [1210, 360], [1170, 300], [570, 300]], '#2f5a3a', LW); sign(c, 'NEWS', 870, 332, 40, '#f3ecd8'); rect(c, 600, 420, 540, 300, '#2a3a2e', 3);
  glow(c, 870, 400, 260, P.glow, .25);
  if (o.papers) o.papers(c, T);
  if (o.cast) o.cast(c, T);
}
function setListening(c, T, o = {}) { // night hill: dish + hut (left), cutaway interior (right, x>1100)
  const t = T.t; sky(c, '#0c1128', '#1c2648', '#2a3050', 800); stars(c, 80, 17, 500, t);
  c.beginPath(); c.moveTo(-BLEED, 820); c.quadraticCurveTo(400, 640, 1000, 760); c.lineTo(1000, H + BLEED); c.lineTo(-BLEED, H + BLEED); c.closePath(); ink(c, '#2f3a2e', LW);
  c.save(); c.translate(360, 700); for (const sx of [-1, 1]) ln(c, 0, 0, sx * 80, 120, 7); ln(c, 0, 0, 0, -120, 14); c.translate(0, -120); c.rotate(-.5 + Math.sin(t * .4) * .25 + (o.swivel || 0)); ln(c, 0, 0, 0, -50, 12); c.beginPath(); c.ellipse(0, -90, 150, 62, 0, 0, TAU); ink(c, '#8f949c', LW); c.beginPath(); c.ellipse(0, -90, 128, 48, 0, 0, TAU); ink(c, '#c9ccd2', 2.6); ln(c, 0, -90, 0, -190, 4); circ(c, 0, -196, 8, '#c9ccd2', 2.4); c.restore();
  rect(c, 620, 600, 300, 200, '#5a4a3a', LW); poly(c, [[600, 600], [940, 600], [770, 500]], '#3a2e26', LW); rect(c, 700, 640, 140, 160, '#f2c96e', 3.4); glow(c, 770, 700, 200, P.glow, .4);
  // interior cutaway (right)
  rect(c, 1080, -BLEED, W + BLEED, H + 2 * BLEED, '#2c2a36', 0); vgrad(c, 1080, -BLEED, 1200, 900 + BLEED, '#3a3448', '#4a4258'); planks(c, 900, '#3a2e26', 4); ln(c, 1080, -BLEED, 1080, H + BLEED, LW);
  rect(c, 1160, 640, 700, 30, '#6b4a2e', LW, 4); ln(c, 1200, 670, 1200, 900, 6); ln(c, 1820, 670, 1820, 900, 6);
  rect(c, 1220, 440, 300, 200, '#7d8088', LW, 8); for (const rx of [1300, 1440]) { c.save(); c.translate(rx, 520); c.rotate(t * (o.spin ? 4 : .2)); circ(c, 0, 0, 56, '#3a3a42', 3.4); for (let i = 0; i < 3; i++) ln(c, 0, 0, Math.cos(i * 2.1) * 50, Math.sin(i * 2.1) * 50, 3, '#8a8d96'); circ(c, 0, 0, 10, '#c9ccd2', 2); c.restore(); }
  rect(c, 1560, 470, 220, 170, '#2a2a30', LW, 10); rect(c, 1580, 490, 180, 110, '#0f2a1a', 3, 6); c.save(); c.beginPath(); for (let x = 0; x <= 180; x += 4) c.lineTo(1580 + x, 545 + Math.sin(x * .12 + t * 10) * 30 * (o.wiggle ?? 1) * Math.sin(x / 180 * Math.PI)); c.lineWidth = 3; c.strokeStyle = '#6fe08a'; c.stroke(); c.restore(); glow(c, 1670, 545, 160, '#6fe08a', .25);
  rect(c, 1700, 600, 50, 40, '#efe6cf', 2.6, 6); rect(c, 1300, 180, 360, 220, '#efe6cf', 3.4, 2); for (let i = 0; i < 6; i++) ln(c, 1320, 220 + i * 28, 1620 - (i % 3) * 50, 220 + i * 28, 2, '#9aa0aa');
  if (o.cast) o.cast(c, T);
}
const HUT_WIN = { x: 700, y: 640, w: 140, h: 160 };
function setAnalystRoom(c, T, o = {}) { // Washington analysis room: blackboard (anchor), framed world map (anchor MAP_FRAME), teletype, lamps
  const t = T.t; vgrad(c, -BLEED, -BLEED, W + 2 * BLEED, 760 + BLEED, '#5a6a7a', '#7a8898'); wainscot(c, 760, 860, '#4a3a2c'); planks(c, 860, '#4a3a2c', 12);
  // world map in frame (anchor)
  frame(c, 1340, 150, 360, 240, (c, x, y, w, h) => { vgrad(c, x, y, w, h, '#6a8aa6', '#5a7a96'); c.fillStyle = '#d9c9a0'; for (const [ex, ey, rx, ry] of [[.22, .35, .12, .14], [.28, .7, .07, .14], [.5, .3, .07, .1], [.52, .6, .07, .14], [.7, .35, .18, .14], [.84, .75, .06, .06]]) { c.beginPath(); c.ellipse(x + ex * w, y + ey * h, rx * w, ry * h, 0, 0, TAU); c.fill(); } });
  // blackboard
  rect(c, 260, 140, 900, 500, '#26362e', LW, 4); rect(c, 240, 120, 940, 540, null, LW, 6); rect(c, 260, 636, 900, 16, '#6b4a2e', 3);
  if (o.board) o.board(c, T);
  // long table + lamps + teletype
  rect(c, 200, 760, 1520, 30, '#6b4a2e', LW, 4); for (const lx of [420, 1000, 1500]) { ln(c, lx, 760, lx, 700, 4); c.beginPath(); c.moveTo(lx - 70, 700); c.lineTo(lx + 70, 700); c.lineTo(lx + 40, 670); c.lineTo(lx - 40, 670); c.closePath(); ink(c, '#3f7a4a', 3.2); glow(c, lx, 720, 200, '#ffe6a0', .35); }
  rect(c, 1560, 600, 220, 160, '#7d8088', LW, 10); rect(c, 1590, 560, 160, 50, '#c9ccd2', 3, 4); if (o.tele) o.tele(c, T);
  if (o.mockup) { lunik(c, 760, 760, .3, {}); c.save(); c.translate(800, 690); c.rotate(-.1); rect(c, 0, -20, 110, 40, '#efe6cf', 2.4, 3); sign(c, 'MOCK-UP', 55, 0, 22, '#a8433a'); c.restore(); }
  if (o.cast) o.cast(c, T);
}
const MAP_FRAME = { x: 1340, y: 150, w: 360, h: 240 };
function worldMap(c, x, y, w, h) { // parchment continents on muted sea (used by map_wall)
  vgrad(c, x, y, w, h, '#7a98b0', '#6a88a2'); c.fillStyle = '#e2d3ad'; c.strokeStyle = INK; c.lineWidth = 3;
  const blobs = [[.2, .32, .12, .15], [.26, .62, .06, .15], [.47, .28, .06, .1], [.5, .58, .07, .16], [.68, .3, .2, .14], [.78, .6, .06, .1], [.86, .74, .06, .06], [.37, .14, .06, .05]];
  for (const [ex, ey, rx, ry] of blobs) { c.beginPath(); c.ellipse(x + ex * w, y + ey * h, rx * w, ry * h, ex * 2, 0, TAU); c.fill(); c.stroke(); }
  c.save(); c.globalAlpha = .2; for (let i = 1; i < 6; i++) { ln(c, x, y + h * i / 6, x + w, y + h * i / 6, 1.4, '#1b1819'); ln(c, x + w * i / 6, y, x + w * i / 6, y + h, 1.4, '#1b1819'); } c.restore();
}
const MAP_PTS = { moscow: [.53, .22], mexico: [.2, .45], ny: [.27, .3], tampico: [.215, .43], washington: [.265, .33], london: [.47, .23], delhi: [.66, .42], tokyo: [.86, .32], rio: [.32, .7], cairo: [.54, .4] };
function setMapWall(c, T, o = {}) { // big world map pinned on cork with clamp lamp. map rect = MAP_W
  const t = T.t; fillWorld(c, '#8a6a4a'); const R = rng(8); c.save(); c.globalAlpha = .3; for (let i = 0; i < 900; i++) circ(c, R() * (W + 2 * BLEED) - BLEED, R() * (H + 2 * BLEED) - BLEED, 1.8, '#5a3d26', 0); c.restore();
  const m = MAP_W; worldMap(c, m.x, m.y, m.w, m.h); rect(c, m.x, m.y, m.w, m.h, null, LW);
  for (const [px, py] of [[m.x + 12, m.y + 12], [m.x + m.w - 12, m.y + 12], [m.x + 12, m.y + m.h - 12], [m.x + m.w - 12, m.y + m.h - 12]]) circ(c, px, py, 10, '#c8433a', 2.4);
  ln(c, 960, -BLEED, 960, 40, 5); c.beginPath(); c.moveTo(900, 40); c.lineTo(1020, 40); c.lineTo(990, 0); c.lineTo(930, 0); c.closePath(); ink(c, '#3f7a4a', 3.4); pool(c, 960, 420, 900, 420, '#ffe6a0', .2);
  if (o.cast) o.cast(c, T);
}
const MAP_W = { x: 160, y: 90, w: 1600, h: 900 };
const mapXY = k => [MAP_W.x + MAP_PTS[k][0] * MAP_W.w, MAP_W.y + MAP_PTS[k][1] * MAP_W.h];
