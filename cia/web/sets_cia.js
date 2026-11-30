// ---------- shared props for "The Night the CIA Stole a Moon Rocket" (STORYBOARD §A motifs, §C shared props) ----------
const CRATE_W = 760, CRATE_H = 190;
const PINE = '#c9a66b';
// motif 1: the crate. (x, y) = bottom-left corner. states: closed | tarped | roof_open | roof_open_tarp | resealed | xray
function crate(c, x, y, s = 1, state = 'closed', o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s); const w = CRATE_W, h = CRATE_H, t = o.t || 0;
  const xray = state === 'xray';
  if (xray) { c.setLineDash([10, 9]); c.globalAlpha = .9; c.beginPath(); c.rect(0, -h, w, h); c.fillStyle = 'rgba(201,166,107,.12)'; c.fill(); c.lineWidth = 3.2; c.strokeStyle = '#e8d9b8'; c.stroke(); for (let k = 1; k < 5; k++) { c.beginPath(); c.moveTo(0, -h + k * h / 5); c.lineTo(w, -h + k * h / 5); c.stroke(); } c.setLineDash([]); c.globalAlpha = 1;
    if (o.inside !== false) { c.save(); c.translate(w / 2, -h / 2); c.scale(1, .6); lunik(c, 0, 0, 1.95, { rot: -Math.PI / 2, glow: o.glow ?? 0, cccpGlow: o.cccpGlow ?? 0 }); c.restore(); } c.restore(); return; }
  if (state !== 'tarped') {
    rect(c, 0, -h, w, h, PINE, LW);
    for (let k = 1; k < 5; k++) ln(c, 0, -h + k * h / 5, w, -h + k * h / 5, 2.2, shade(PINE, -.35));
    c.save(); c.beginPath(); c.rect(0, -h, w, h); c.clip(); c.globalAlpha = .25; for (let i = 0; i < 18; i++) curve(c, i * 47, -h, i * 47 + 30, -h / 2, i * 47 + 6, 0, 1.4, shade(PINE, -.4)); c.restore();
    for (const bx of [0, w / 2 - 12, w - 24]) rect(c, bx, -h, 24, h, shade(PINE, -.08), 3);
    for (const [bx, by] of [[0, -h], [w - 34, -h], [0, -34], [w - 34, -34]]) rect(c, bx, by, 34, 34, '#4a4a50', 3, 2);
    if (o.slit) { rect(c, o.slit.x, o.slit.y, o.slit.w, o.slit.h, '#1a1410', 2.4); }
    sign(c, 'MODELS OF ASTRONOMIC APPARATUS', 200, -h * .52, 34, '#1d1a1a', { maxW: 296 });
    sign(c, 'CCCP', w * .76, -h * .62, 36, '#1d1a1a'); sign(c, 'No. 1', w * .76, -h * .3, 26, '#1d1a1a');
    if (state === 'roof_open' || state === 'roof_open_tarp') { rect(c, w * .2, -h - 6, w * .5, 10, '#1a1410', 0); for (let i = 0; i < 3; i++) rect(c, w * .78 + i * 6, -h - 14 - i * 12, w * .2, 12, PINE, 2.6, 2); }
    if (state === 'roof_open_tarp') { ln(c, w * .2, -h, w * .2, -h - 120, 4); ln(c, w * .7, -h, w * .7, -h - 120, 4); c.beginPath(); c.moveTo(w * .14, -h - 4); c.quadraticCurveTo(w * .2, -h - 136, w * .45, -h - 118); c.quadraticCurveTo(w * .7, -h - 136, w * .76, -h - 4); c.closePath(); ink(c, '#6b6a3e', LW); glow(c, w * .45, -h - 40, 200, '#fff4d0', .25 + (o.flash || 0) * .6); }
    if (state === 'resealed') for (let i = 0; i < 12; i++) circ(c, 40 + i * 60, -h + 8, 3.4, '#f3ecd8', 0);
  } else tarp(c, 0, 0, w, h);
  c.restore();
}
// motif 4: olive canvas tarp over a w x h box (bottom-left origin)
function tarp(c, x, y, w, h, o = {}) {
  const col = '#6b6a3e'; c.beginPath(); c.moveTo(x - 18, y + 4); c.lineTo(x - 6, y - h - 10); c.quadraticCurveTo(x + w * .25, y - h - 30, x + w * .5, y - h - 16); c.quadraticCurveTo(x + w * .75, y - h - 30, x + w + 6, y - h - 10); c.lineTo(x + w + 18, y + 4);
  for (let i = 10; i >= 0; i--) c.lineTo(x + w * i / 10, y + 4 + (i % 2) * 10); c.closePath(); ink(c, col, LW);
  for (let i = 1; i < 6; i++) curve(c, x + w * i / 6, y - h - 18, x + w * i / 6 + 20, y - h / 2, x + w * i / 6 - 8, y, 2.4, shade(col, -.35));
  for (const rx of [w * .2, w * .5, w * .8]) ln(c, x + rx, y - h - 20, x + rx + 6, y + 8, 3.4, '#cdbb8a');
}
// motif 5: the Lunik (canonical silhouette). (x, y) = base centre (or centre when rot). w = 120*s, h = 312*s
function lunik(c, x, y, s = 1, o = {}) {
  c.save(); c.translate(x, y); if (o.rot) { c.rotate(o.rot); c.translate(0, 156); } c.scale(s, s);
  if (o.dotted) { c.setLineDash([12, 9]); c.globalAlpha = .75; }
  const col = o.col || '#c9ccd2', w = 120;
  if (o.glow) glow(c, 0, -156, 260, '#dfe8ff', .5 * o.glow);
  // body + blunt cone nose
  const path = () => { c.beginPath(); c.moveTo(-w / 2, 0); c.lineTo(-w / 2, -220); c.lineTo(-w * .3, -300); c.quadraticCurveTo(0, -318, w * .3, -300); c.lineTo(w / 2, -220); c.lineTo(w / 2, 0); c.closePath(); };
  path(); ink(c, o.dotted ? null : col, 0); if (!o.dotted) { c.save(); path(); c.clip(); c.fillStyle = 'rgba(0,0,0,.14)'; c.fillRect(w * .12, -330, w, 340); ln(c, -w * .3, -200, -w * .3, -20, 5, 'rgba(255,255,255,.35)'); c.restore(); }
  path(); ink(c, null, LW);
  ln(c, -w / 2, -220, w / 2, -220, 2.6); ln(c, -w / 2, -150, w / 2, -150, 2.2, shade(col, -.35)); ln(c, -w / 2, -70, w / 2, -70, 2.2, shade(col, -.35));
  for (const wx of [-26, 0, 26]) circ(c, wx, -258, 9, o.windowsLit ? '#f2c96e' : '#2b3550', 2.6);
  for (let i = 0; i < 9; i++) circ(c, -w / 2 + 8 + i * (w - 16) / 8, -10, 2.6, shade(col, -.5), 0);
  if (!o.noCCCP) { c.save(); if (o.cccpGlow) { c.shadowColor = '#ff5040'; c.shadowBlur = 18 * o.cccpGlow; } sign(c, 'CCCP', 0, -110, 26, o.cccpGlow ? '#e0483c' : '#a8433a', { rot: o.rot ? Math.PI / 2 : 0 }); c.restore(); }
  if (o.capHat) { c.save(); c.translate(0, -312); HATS.flatcap(c, 52, '#7a2e2e', { hatTilt: -.2 }); c.restore(); }
  c.restore();
}
function pedestal(c, x, y, w = 220, h = 120, col = '#7a2335') { rect(c, x - w / 2, y, w, h, col, LW, 4); rect(c, x - w / 2 - 16, y - 16, w + 32, 22, shade(col, .1), LW, 4); rect(c, x - w / 2 - 20, y + h - 4, w + 40, 18, shade(col, -.2), LW, 4); }
// 1950s cab-over flatbed, facing right. (x, y) = ground under the rear of the bed. Returns anchors.
function flatbed(c, x, y, s = 1, o = {}) {
  const t = o.t || 0, G = '#3f5a46'; c.save(); c.translate(x, y); c.scale(s, s);
  groundShadow(c, 560, 4, 620, .3);
  const rock = o.moving ? Math.sin(t * 9) * 1.2 : 0; c.translate(0, rock);
  rect(c, 0, -150, 900, 30, '#3a3226', LW, 2); rect(c, 0, -122, 900, 18, '#2a2a30', 3, 2);
  // cab
  c.beginPath(); c.moveTo(880, -120); c.lineTo(880, -410); c.quadraticCurveTo(882, -440, 920, -442); c.lineTo(1060, -442); c.quadraticCurveTo(1110, -440, 1118, -380); c.lineTo(1130, -160); c.quadraticCurveTo(1132, -120, 1100, -118); c.closePath(); ink(c, G, LW);
  c.save(); c.clip(); c.fillStyle = 'rgba(0,0,0,.16)'; c.fillRect(1060, -460, 100, 360); c.restore();
  rect(c, 912, -410, 150, 110, o.cabLit ? '#e9c98e' : '#2c3550', 3.4, 8); // door window (push anchor)
  ln(c, 902, -290, 902, -140, 2.6, shade(G, -.4)); ln(c, 1070, -290, 1070, -140, 2.6, shade(G, -.4)); rect(c, 1000, -250, 40, 8, '#a9a9ad', 2, 3);
  rect(c, 1080, -380, 40, 90, '#2c3550', 3, 6); circ(c, 1118, -186, 22, o.lights ? '#fff3c0' : '#e9e3c8', 3.4);
  if (o.lights) { cone(c, 1140, -186, 30, 500, 600, '#fff1c8', .0); c.save(); c.translate(1140, -186); c.rotate(-Math.PI / 2); cone(c, 0, 0, 40, 260, 700, '#fff1c8', .22); c.restore(); glow(c, 1118, -186, 120, '#fff3c0', .6); }
  rect(c, 1100, -150, 46, 20, '#a9a9ad', 3, 4);
  if (o.driver) { c.save(); c.beginPath(); c.rect(912, -410, 150, 110); c.clip(); person(c, { ...o.driver, x: 985, y: -150, s: .5, t, shadow: false }); c.restore(); }
  // wheels (hubcap anchors)
  for (const wx of [200, 330, 1000]) { circ(c, wx, -60, 62, '#1d1c20', LW); circ(c, wx, -60, 30, '#b9bcc4', 3.4); circ(c, wx, -60, 9, '#7d8088', 2); const a = (o.roll || 0); ln(c, wx + Math.cos(a) * 14, -60 + Math.sin(a) * 14, wx + Math.cos(a) * 26, -60 + Math.sin(a) * 26, 2.4, '#7d8088'); }
  c.beginPath(); c.moveTo(130, -120); c.quadraticCurveTo(265, -190, 400, -120); ink(c, G, 3.6);
  if (o.cargo !== false) crate(c, 60, -150, 1, o.state || 'closed', o);
  c.restore();
  return { hub: [x + 1000 * s, y - 60 * s, 60 * s], hubRear: [x + 200 * s, y - 60 * s, 60 * s], door: { x: x + 912 * s, y: y - 410 * s, w: 150 * s, h: 110 * s }, crate: { x: x + 60 * s, y: y - 150 * s, w: CRATE_W * s, h: CRATE_H * s } };
}
function sedan(c, x, y, s = 1, col = '#232226', o = {}) { // rounded 1950s sedan, facing right; (x,y) ground centre
  c.save(); c.translate(x, y); c.scale(s * (o.flip ? -1 : 1), s); groundShadow(c, 0, 4, 260, .3);
  c.beginPath(); c.moveTo(-250, -50); c.quadraticCurveTo(-258, -120, -190, -128); c.lineTo(-120, -132); c.quadraticCurveTo(-80, -210, 10, -212); c.quadraticCurveTo(100, -212, 140, -136); c.lineTo(220, -126); c.quadraticCurveTo(262, -118, 258, -60); c.quadraticCurveTo(250, -38, 220, -36); c.lineTo(-230, -36); c.quadraticCurveTo(-252, -38, -250, -50); ink(c, col, LW);
  c.save(); c.clip(); c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(-260, -90, 540, 60); c.restore();
  c.beginPath(); c.moveTo(-96, -134); c.quadraticCurveTo(-64, -194, 0, -196); c.lineTo(0, -134); c.closePath(); ink(c, o.lit ? '#e9c98e' : '#3a4a68', 3); c.beginPath(); c.moveTo(16, -134); c.lineTo(16, -196); c.quadraticCurveTo(90, -194, 118, -136); c.closePath(); ink(c, o.lit ? '#e9c98e' : '#3a4a68', 3);
  if (o.hats) for (const hx of [-50, 60]) { c.save(); c.translate(hx, -150); HATS.fedora(c, 26, '#26232a', {}); c.restore(); }
  ln(c, -240, -82, 250, -82, 3, shade(col, .35)); for (const wx of [-150, 150]) { circ(c, wx, -36, 40, '#1d1c20', LW); circ(c, wx, -36, 18, '#b9bcc4', 3); }
  circ(c, 246, -86, 12, o.lights ? '#fff3c0' : '#e9e3c8', 2.6); if (o.lights) glow(c, 256, -86, 120, '#fff3c0', .5);
  c.restore();
}
// motif 2: wall clock. h, m in clock time; opts.icon 'moon' | 'sun'
function wallClock(c, x, y, r, h, m, o = {}) {
  circ(c, x, y, r + 10, o.rim || '#5a3d26', LW); circ(c, x, y, r, '#f3ecdc', 3.4);
  for (let i = 0; i < 12; i++) { const a = i * TAU / 12; ln(c, x + Math.cos(a) * r * .82, y + Math.sin(a) * r * .82, x + Math.cos(a) * r * .94, y + Math.sin(a) * r * .94, i % 3 ? 2.4 : 4); }
  if (o.icon === 'moon') { c.save(); c.beginPath(); c.arc(x, y + r * .42, r * .16, 0, TAU); c.fillStyle = '#e8d9a8'; c.fill(); c.beginPath(); c.arc(x + r * .07, y + r * .38, r * .14, 0, TAU); c.fillStyle = '#f3ecdc'; c.fill(); c.restore(); }
  if (o.icon === 'sun') { circ(c, x, y + r * .42, r * .1, '#e2b13c', 2); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; ln(c, x + Math.cos(a) * r * .15, y + r * .42 + Math.sin(a) * r * .15, x + Math.cos(a) * r * .21, y + r * .42 + Math.sin(a) * r * .21, 2, '#e2b13c'); } }
  const ma = (m / 60) * TAU - Math.PI / 2, ha = ((h % 12) + m / 60) / 12 * TAU - Math.PI / 2;
  ln(c, x, y, x + Math.cos(ha) * r * .5, y + Math.sin(ha) * r * .5, 6); ln(c, x, y, x + Math.cos(ma) * r * .78, y + Math.sin(ma) * r * .78, 4); circ(c, x, y, 6, INK, 0);
  if (o.due) { c.save(); c.translate(x + r * .9, y + r * .7); c.rotate(.12); rect(c, -10, 0, 150, 70, '#f3e6c4', 2.6, 3); sign(c, 'DUE BACK', 65, 18, 20, '#7a2335'); sign(c, '7:00 A.M.', 65, 46, 26, INK); if (o.returned) { c.rotate(-.25); c.save(); c.strokeStyle = '#2e6b8a'; c.lineWidth = 4; c.strokeRect(0, 10, 140, 44); c.restore(); sign(c, 'RETURNED', 70, 34, 28, '#2e6b8a'); } c.restore(); }
}
// screen-space hedge tags (STORYBOARD §A): kind 'maysh' | 'silveti' | 'finer' | 'q'. a = 0..1 swing-in
function hedgeTag(c, kind, a, t = 0) {
  if (a <= 0) return; const x = 1580, y = 150, sw = Math.sin(t * 2.2) * .04 * (1 - .5 * a); c.save(); c.globalAlpha = clamp(a * 2); c.translate(x, y - (1 - easeOut(a)) * 60); c.rotate(sw - .05);
  if (kind === 'maysh') { ln(c, 0, -110, 0, -40, 2.2, '#efe6cf'); poly(c, [[-150, -40], [130, -40], [150, -10], [150, 50], [-150, 50]], '#efe2c0', 3.4); circ(c, 126, -14, 8, '#2a2630', 2); hand(c, 'according to Maysh', -4, 8, 44, '#3a2a22', { shadow: false }); }
  if (kind === 'finer') { poly(c, [[-160, -46], [-60, -46], [-46, -70], [40, -70], [54, -46], [160, -46], [160, 50], [-160, 50]], '#d9b878', 3.4); hand(c, "Finer's report", 0, 6, 44, '#3a2a22', { shadow: false }); }
  if (kind === 'silveti') { c.beginPath(); c.roundRect(-160, -46, 320, 92, 20); ink(c, '#f3e6c4', 3.4); poly(c, [[60, 44], [90, 80], [96, 44]], '#f3e6c4', 3.4); c.fillStyle = '#f3e6c4'; c.fillRect(58, 36, 40, 10); hand(c, "Silveti's account", 0, 2, 44, '#3a2a22', { shadow: false }); }
  if (kind === 'q') { c.beginPath(); c.roundRect(-130, -40, 260, 80, 14); ink(c, '#efe6cf', 3.2); hand(c, o_q || 'unconfirmed', 0, 2, 40, '#3a2a22', { shadow: false }); }
  c.restore();
}
let o_q = '';
// sepia grade for "Silveti's account" (screen space, call from overlay); k = 0..1
function sepia(c, k) { if (k <= 0) return; c.save(); c.globalCompositeOperation = 'color'; c.globalAlpha = .78 * k; c.fillStyle = '#9c7a4e'; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'multiply'; c.globalAlpha = .18 * k; c.fillStyle = '#b08a5a'; c.fillRect(0, 0, W, H); c.restore(); }
// dotted hypothetical: run fn with dashed ink at 60% opacity
function dotted(c, fn, a = .6) { c.save(); c.setLineDash([11, 9]); c.globalAlpha = a; fn(); c.restore(); }
function pinDotted(c, x, y, r = 34, a = 1, t = 0) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.setLineDash([8, 7]); const pr = r * (1 + Math.sin(t * 3) * .05); circ(c, x, y, pr, 'rgba(255,240,220,.18)', 4); c.setLineDash([]); hand(c, '?', x, y + 2, r * 1.3, '#f3e6c4', { stroke: 5, strokeCol: 'rgba(22,16,22,.8)' }); c.restore(); }
function flashPop(c, x, y, k, r = 220) { if (k <= 0 || k >= 1) return; const a = Math.sin(k * Math.PI); glow(c, x, y, r * (.6 + k), '#ffffff', .9 * a); c.save(); c.globalAlpha = a; for (let i = 0; i < 10; i++) { const an = i * TAU / 10; ln(c, x + Math.cos(an) * r * .3 * (1 + k), y + Math.sin(an) * r * .3 * (1 + k), x + Math.cos(an) * r * .55 * (1 + k), y + Math.sin(an) * r * .55 * (1 + k), 5, '#fffbe8'); } c.restore(); }
function stampMark(c, x, y, text, k, col = '#a8433a', rot = -.12, size = 64) { if (k <= 0) return; const sc = 1 + (1 - easeOut(k)) * .8; c.save(); c.translate(x, y); c.rotate(rot); c.scale(sc, sc); c.globalAlpha = clamp(k * 3) * .92; c.font = `700 ${size}px Kalam`; const w = c.measureText(text).width + 40; c.lineWidth = 6; c.strokeStyle = col; c.strokeRect(-w / 2, -size * .62, w, size * 1.24); sign(c, text, 0, 2, size, col); c.restore(); }
function callout(c, text, tx, ty, lx, ly, a, bow = 30, size = 58) { if (a <= 0) return; const z = window.CAM ? window.CAM.z : 1; size = size * clamp(1 / (z * .9), .35, 1); [lx, ly] = clampTextToView(c, text, lx, ly, size, 'center'); c.save(); c.globalAlpha = clamp(a * 1.6); hand(c, text, lx, ly, size, '#fbf8ef', { stroke: Math.max(4, size * .1), strokeCol: 'rgba(22,16,22,.8)' }); arrow(c, lx, ly + size * .6, tx, ty, bow, clamp(a * 1.3)); c.restore(); }
function placeCard(c, text, a, o = {}) { if (a <= 0) return; c.save(); c.globalAlpha = a; if (o.dotted) { c.font = '700 84px Caveat'; c.setLineDash([6, 6]); c.lineWidth = 3; c.strokeStyle = '#fbf8ef'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 14; c.strokeText(text, 80, 92); c.setLineDash([]); } else hand(c, text, 80, 92, 84, '#fbf8ef', { align: 'left', stroke: 6, strokeCol: 'rgba(22,16,22,.8)' }); if (o.sub) hand(c, o.sub, 86, 160, 44, '#e8dcc0', { align: 'left', stroke: 5, strokeCol: 'rgba(22,16,22,.8)' }); c.restore(); }
// black text card: words appear on their spoken word (sequential match within lines `ids`)
function cardWords(c, T, ids, text, o = {}) {
  c.fillStyle = '#050505'; c.fillRect(0, 0, W, H); glow(c, W / 2, H / 2, 800, '#3a3550', .25);
  const words = text.split(' '); const pool = [].concat(ids).flatMap(id => LINES[id].words); let j = 0; const times = words.map(w => { const n = normW(w); for (let q = j; q < Math.min(pool.length, j + 4); q++) if (normW(pool[q].w) === n || (n.length > 3 && normW(pool[q].w).startsWith(n.slice(0, 4)))) { j = q + 1; return pool[q].s; } return null; });
  let last = T.s.start; times.forEach((v, i) => { if (v == null) times[i] = last + .05; last = times[i]; });
  const size = o.size || 96; c.font = `700 ${size}px Caveat`; const rows = []; let cur = []; words.forEach((w, i) => { const test = [...cur, w].join(' '); if (c.measureText(test).width > W * .74 && cur.length) { rows.push(cur); cur = []; } cur.push([w, i]); }); rows.push(cur);
  const lh = size * 1.18, y0 = H / 2 - (rows.length - 1) * lh / 2 + (o.dy || 0); const z = 1 + .03 * clamp(T.lt / Math.max(1, T.s.end - T.s.start));
  c.save(); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-W / 2, -H / 2);
  rows.forEach((r, ri) => { const full = c.measureText(r.map(x => x[0]).join(' ')).width; let x = W / 2 - full / 2; r.forEach(([w, i]) => { const a = clamp((T.t - times[i] + .02) / .18); if (a > 0) { c.save(); c.globalAlpha = a; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = '#f4f0e6'; c.fillText(w, x, y0 + ri * lh + (1 - a) * 8); c.restore(); } x += c.measureText(w + ' ').width; }); });
  c.restore(); if (o.after) o.after(c, T);
}
// a card shot: black, static camera, words on their spoken word, subtitle suppressed for its time range
function cardShot(key, at, ids, text, out = { type: 'dissolve', d: .6 }, o = {}) {
  shot({ key, at, set: c => fillWorld(c, '#050505'), overlay: (c, T) => cardWords(c, T, ids, text, o), cams: [[at, 960, 540, 1]], push: 0, drift: 0, out, card: 1 });
  if (!o.keepSub) SUBSKIP.push([at - .05, at + (o.len || 2.2)]);
}
// ---- space objects
function earth(c, x, y, r, o = {}) { circ(c, x, y, r, '#3c6fa0', 0); c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip(); const R = rng(o.seed || 4); c.fillStyle = '#6f8a52'; for (let i = 0; i < 7; i++) { c.beginPath(); c.ellipse(x + (R() - .5) * r * 1.6, y + (R() - .5) * r * 1.6, r * (.15 + R() * .25), r * (.1 + R() * .2), R() * 3, 0, TAU); c.fill(); }
  c.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 5; i++) { c.beginPath(); c.ellipse(x + (R() - .5) * r * 1.7, y + (R() - .5) * r * 1.7, r * .2, r * .05, R(), 0, TAU); c.fill(); }
  c.beginPath(); c.arc(x - r * .35, y - r * .3, r * 1.1, 0, TAU); c.rect(x - r * 3, y - r * 3, r * 6, r * 6); c.fillStyle = 'rgba(5,10,30,.45)'; c.fill('evenodd'); c.restore(); circ(c, x, y, r, null, LW); glow(c, x, y, r * 1.35, '#7fb0e8', .18); }
function moonDisc(c, x, y, r, o = {}) { circ(c, x, y, r, o.col || '#e8e0c8', 0); c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip(); const R = rng(o.seed || 9); for (let i = 0; i < (o.craters ?? 9); i++) { const cr = r * (.06 + R() * .14); circ(c, x + (R() - .5) * r * 1.5, y + (R() - .5) * r * 1.5, cr, o.blotch ? '#9a9486' : '#d4cbb0', 2, '#b9b09a'); }
  if (o.shade !== false) { c.beginPath(); c.arc(x - r * .4, y - r * .25, r * 1.1, 0, TAU); c.rect(x - r * 3, y - r * 3, r * 6, r * 6); c.fillStyle = 'rgba(20,20,40,.3)'; c.fill('evenodd'); } c.restore(); circ(c, x, y, r, null, o.lw ?? LW); if (o.glow !== false) glow(c, x, y, r * 1.6, '#fff6dc', .2); }
function sputnik(c, x, y, s = 1, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); for (const a of [2.5, 2.75, 3.55, 3.8]) ln(c, 0, 0, Math.cos(a) * 170, Math.sin(a) * 40 + 20, 3.4); circ(c, 0, 0, 40, '#d9dde3', LW); c.save(); c.beginPath(); c.arc(0, 0, 40, 0, TAU); c.clip(); circ(c, 14, 10, 34, 'rgba(0,0,0,.15)', 0); c.restore(); circ(c, -14, -14, 8, 'rgba(255,255,255,.8)', 0); c.restore(); }
function lunaProbe(c, x, y, s = 1, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); for (const a of [-2.6, -2.2, 2.2, 2.6]) ln(c, 0, 0, Math.cos(a) * 120, Math.sin(a) * 120, 3); circ(c, 0, 0, 46, '#c9ccd2', LW); ln(c, -46, 0, 46, 0, 2.4, '#8f949c'); sign(c, 'CCCP', 0, 18, 20, '#c8433a'); c.restore(); }
function pioneer(c, x, y, s = 1, rot = 0, o = {}) { // gold cone on a short cylinder with a whip antenna and a stub dish: reads as a probe, not a pennant
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); ln(c, 0, -60, 0, -120, 3); circ(c, 0, -122, 5, '#c9ccd2', 2);
  poly(c, [[0, -62], [30, 30], [-30, 30]], '#d9b048', LW); rect(c, -34, 30, 68, 46, '#b8923a', LW, 6); rect(c, -28, 76, 56, 14, '#8a6a2a', 3, 3); sign(c, 'USA', 0, 52, 20, '#26324d');
  c.beginPath(); c.ellipse(46, 56, 20, 8, -.3, 0, TAU); ink(c, '#c9ccd2', 2.6); if (o.lens) rect(c, -9, 90, 18, 8 + o.lens * 16, '#3a3a42', 2.4); c.restore(); }
function r7(c, x, y, s = 1, o = {}) { // R-7 with strap-on boosters; (x,y) = base centre
  c.save(); c.translate(x, y); c.scale(s, s); const col = '#d9dde3';
  for (const sx of [-1, 1]) { poly(c, [[sx * 38, 0], [sx * 70, 0], [sx * 56, -260], [sx * 40, -300]], shade(col, -.08), LW); }
  rect(c, -38, -520, 76, 520, col, LW); rect(c, -30, -600, 60, 80, col, LW); poly(c, [[-30, -600], [0, -680], [30, -600]], col, LW);
  ln(c, -38, -300, 38, -300, 2.4); ln(c, -38, -420, 38, -420, 2.4); sign(c, 'CCCP', 0, -200, 26, '#c8433a', { rot: -Math.PI / 2 });
  if (o.flame) { const f = o.flame; c.save(); c.translate(0, 0); const fl = 1 + Math.sin((o.t || 0) * 30) * .06; c.scale(1, fl); c.beginPath(); c.moveTo(-70, 0); c.quadraticCurveTo(-60, 140 * f, 0, 260 * f); c.quadraticCurveTo(60, 140 * f, 70, 0); c.closePath(); ink(c, '#f0a24a', 3); c.beginPath(); c.moveTo(-36, 0); c.quadraticCurveTo(0, 150 * f, 36, 0); c.closePath(); ink(c, '#ffe08a', 0); c.restore(); glow(c, 0, 60, 420 * f, '#ffb45a', .6 * f); }
  c.restore();
}
// newspaper sheet with a headline + photo frame (photo draw fn)
function newspaper(c, x, y, w, h, name, head, photo, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); rect(c, -w / 2, -h / 2, w, h, '#ece6d4', 3.4, 2); sign(c, name, 0, -h / 2 + 26, 22, '#2a2a30', { maxW: w - 30 }); ln(c, -w / 2 + 14, -h / 2 + 44, w / 2 - 14, -h / 2 + 44, 2); sign(c, head, 0, -h / 2 + 84, w * .2, '#1b1819', { maxW: w - 30 });
  const pw = w * .64, ph = h * .38; rect(c, -pw / 2, -h / 2 + 116, pw, ph, '#bdb7a5', 2.4); if (photo) { c.save(); c.beginPath(); c.rect(-pw / 2, -h / 2 + 116, pw, ph); c.clip(); photo(c, 0, -h / 2 + 116 + ph / 2, pw, ph); c.restore(); }
  for (let i = 0; i < 6; i++) ln(c, -w / 2 + 16, -h / 2 + 136 + ph + i * 14, w / 2 - 16 - (i % 3) * 20, -h / 2 + 136 + ph + i * 14, 1.6, '#8a8678'); c.restore(); }
