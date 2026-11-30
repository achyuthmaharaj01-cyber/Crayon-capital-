// ---------- Act 1 (0:00–2:00, S001–S025): cold open + space race. STORYBOARD.md §D Act 1, 32 shots ----------
const Q = cue; const pop = (T, t0, d = .35) => easeOut(T.at(t0, d)); const fade = (T, t0, d = .3) => smooth(T.at(t0, d));
const OFF = (c, ...rgs) => {}; const TQ = (id, w, n = 0, off = 0) => Q(id, w, n, off);
function bubbleWorld(c, text, x, y, tx, ty, p, size = 46) { bubble(c, text, x, y, tx, ty, p, size); }
function thoughtCloud(c, x, y, w, h, p, inner, from) {
  if (p <= 0) return; c.save(); c.globalAlpha = clamp(p * 2.5);
  if (from) [[.3, 10], [.6, 16]].forEach(([k, r], i) => { if (p > .15 + i * .15) circ(c, lerp(from[0], x, k), lerp(from[1], y + h * .4, k), r, '#fbfaf4', 3.4); });
  const s = .6 + .4 * easeOut(p); c.translate(x, y); c.scale(s, s); c.beginPath(); const N = 11;
  for (let i = 0; i <= N; i++) { const a = i / N * TAU, px = Math.cos(a) * w / 2, py = Math.sin(a) * h / 2; if (!i) c.moveTo(px, py); else c.quadraticCurveTo(Math.cos(a - Math.PI / N) * w * .62, Math.sin(a - Math.PI / N) * h * .62, px, py); }
  ink(c, '#fbfaf4', 3.6); inner(c); c.restore();
}
function dimArrow(c, x1, y, x2, p, label, col = '#fbf8ef') { if (p <= 0) return; const x = lerp(x1, x2, easeOut(p)); c.save(); ln(c, x1, y - 16, x1, y + 16, 4, col); ln(c, x1, y, x, y, 4, col); poly(c, [[x1, y], [x1 + 18, y - 9], [x1 + 18, y + 9]], col, 0); if (p > .95) { ln(c, x2, y - 16, x2, y + 16, 4, col); poly(c, [[x2, y], [x2 - 18, y - 9], [x2 - 18, y + 9]], col, 0); } c.globalAlpha = clamp((p - .6) * 3); rect(c, (x1 + x2) / 2 - 120, y - 82, 240, 66, '#efe6cf', 2.6, 8); hand(c, label, (x1 + x2) / 2, y - 48, 52, INK, { shadow: false }); c.restore(); }
function cyclist(c, x, y, t, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); for (const wx of [-70, 70]) { circ(c, wx, -40, 40, null, 4); ln(c, wx, -40, wx + Math.cos(t * 12) * 30, -40 + Math.sin(t * 12) * 30, 2); } ln(c, -70, -40, 0, -90, 4); ln(c, 0, -90, 70, -40, 4); ln(c, 0, -90, 50, -110, 4);
  person(c, { ...extra(5), x: -6, y: -40, s: .7, t, legs: 'sit', sitLeg: 50, shadow: false, arms: { r: [1.9, .1] } }); c.save(); c.translate(-6, -300); ell(c, 0, 0, 70, 22, '#c99a5a', 3.4); for (let i = 0; i < 5; i++) ell(c, -40 + i * 20, -16, 14, 10, '#e2b46a', 2.4); c.restore(); c.restore(); }
function walker(c, preset, x, y, s, t, o = {}) { person(c, { ...preset, x, y, s, t, legs: 'walk', walk: t * 7.5, ...o }); }

// ===== a1_01 traffic: date card, the flatbed noses in, cyclist overtakes
const truckX1 = t => lerp(-760, 380, ease(clamp((t - .3) / 4.6)));
shot({ key: 'a1_01_traffic', at: 0, set: (c, T) => setStreetMx(c, T, { v: 'traffic_dusk', cast: (c, T) => {
    const t = T.t; flatbed(c, truckX1(t), 1010, .55, { t, moving: true, roll: t * 3, lights: true, driver: { ...CAST.driver, expr: 'happy' } });
    const k = T.at(Q('S001', 'crawled'), 2.2); if (k > 0 && k < 1) cyclist(c, lerp(-300, 2200, k), 1050, t, .75);
  } }),
  cams: [[0, 960, 540, 1.0], [Q('S001', 'flatbed'), 700, 760, 1.15, .6], [Q('S001', 'truck'), truckX1(2.9) + 330, 860, 1.6, .5], [Q('S001', 'crawled', 0, .4), truckX1(3.8) + 330, 840, 1.35, .7], [4.6, truckX1(4.9) + 330, 830, 1.4, .6]], push: .01, drift: 0,
  overlay: (c, T) => placeCard(c, 'Late 1959', fade(T, Q('S001', 'late'), .5) * (1 - fade(T, 4.6, .4))),
  out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'horn', t: 1.2, g: -26, len: .6 }, { n: 'whoosh1', t: Q('S001', 'most', 0, -.25), g: -12 });

// ===== a1_02 skyline: "most likely in Mexico City" (dotted, hedged)
shot({ key: 'a1_02_skyline', at: Q('S001', 'most'), set: (c, T) => setSkyline(c, T, { cast: (c, T) => pinDotted(c, 1180, 520, 70, pop(T, Q('S001', 'mexico'), .4), T.t) }),
  cams: [[5.36, 960, 640, 1.0], [Q('S001', 'mexico'), 1240, 520, 1.25, .8], [7.2, 1480, 360, 1.3, .9]], push: .01,
  overlay: (c, T) => placeCard(c, 'Mexico City', fade(T, Q('S001', 'mexico'), .4), { dotted: true, sub: '(most likely)' }),
  out: { type: 'match', d: .9, a: MOON_SKY, b: [1300, 990, 124], size: 380 } });

// ===== a1_03 crate: hubcap → up onto the bed → stencil → ≈ 20 ft
const SLIT = { x: 250, y: -50, w: 150, h: 22 };
shot({ key: 'a1_03_crate', at: Q('S002', 'on'), set: (c, T) => setStreetMx(c, T, { v: 'traffic_dusk', cast: (c, T) => {
    flatbed(c, 300, 1050, 1, { t: T.t, slit: SLIT, lights: true }); dimArrow(c, 360, 668, 1120, T.at(Q('S002', '20'), .7), '≈ 20 ft');
  } }),
  cams: [[8.0, 1300, 990, 3.06], [Q('S002', 'back', 0, .1), 1180, 880, 2.0, .8], [Q('S002', 'crate'), 740, 800, 1.65, .7], [Q('S002', '20'), 760, 760, 1.55, .6], [11.6, 660 + 75, 793, 2.2, .9]], push: .01, drift: 0,
  out: { type: 'push', d: .9, win: { x: 360 + SLIT.x, y: 900 + SLIT.y, w: SLIT.w, h: SLIT.h } } });
SFX.push({ n: 'pencil', t: Q('S002', '20'), g: -14, len: .8 });

// ===== a1_04 x-ray: the Lunik lying inside the crate
shot({ key: 'a1_04_xray', at: Q('S003', 'inside', 0, -.05), set: (c, T) => setBlackStage(c, T, { spot: .5, cast: (c, T) => {
    crate(c, 580, 640, 1, 'xray', { cccpGlow: pop(T, Q('S003', 'soviet'), .4), glow: pop(T, Q('S003', 'rocket'), .5) });
    const sp = T.at(Q('S003', 'rocket'), .8); if (sp > 0 && sp < 1) for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + T.t; poly(c, [[0, -12], [3, -3], [12, 0], [3, 3], [0, 12], [-3, 3], [-12, 0], [-3, -3]].map(([x, y]) => [960 + Math.cos(a) * 240 + x, 545 + Math.sin(a) * 90 + y]), '#fff3c0', 2); }
  } }),
  cams: [[12.4, 960, 545, 2.3], [Q('S003', 'was', 0, .3), 960, 545, 1.15, .7], [Q('S003', 'rocket'), 960, 545, 2.0, .6]], push: .01,
  out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'sparkle', t: Q('S003', 'rocket'), g: -16 }, { n: 'whoosh2', t: Q('S004', 'the', 0, -.25), g: -12 });

// ===== a1_05 driver in the cab, humming; push to the visor slip on "rail"
shot({ key: 'a1_05_driver', at: Q('S004', 'the', 0, -.05), set: (c, T) => setTruckCab(c, T, { v: 'dusk', cast: (c, T) => {
    const t = T.t; person(c, { ...CAST.driver, x: 640, y: 920, s: 1.8, t, legs: 'sit', sitLeg: 60, expr: 'happy', talk: .25 + Math.abs(Math.sin(t * 5)) * .2, look: .8, arms: { l: [.25, .15], r: [1.45, .2, 280] } });
    thoughtCloud(c, 560, 380, 280, 170, pop(T, Q('S004', 'thought'), .4) * (1 - T.at(Q('S004', 'rail'), .3)), c => { for (let i = 0; i < 3; i++) { rect(c, -110 + i * 76, -30, 64, 44, '#8a5a48', 2.6, 3); circ(c, -96 + i * 76, 18, 7, INK, 0); circ(c, -60 + i * 76, 18, 7, INK, 0); } ln(c, -120, 26, 120, 26, 2.4); }, [820, 560]);
  } }),
  cams: [[15.1, 820, 580, 1.05], [Q('S004', 'rail', 0, -.1), CAB_SLIP[0], CAB_SLIP[1], 2.4, .6]], push: .01,
  out: { type: 'dissolve', d: .6 } });
SFX.push({ n: 'tick', t: Q('S004', 'thought'), g: -24 });

// ===== a1_06 card
cardShot('a1_06_card_never', Q('S005', 'he', 0, -.05), 'S005', 'He never got there.', { type: 'dissolve', d: .6 }, { len: 1.6 });

// ===== a1_07 the turn-off: sign, truck pulls over, the tarp
const TRK7 = { x: 160, y: 900, s: .62 };
const truckX7 = t => lerp(-900, TRK7.x, easeOut(clamp((t - Q('S006', 'truck', 0, -.3)) / 1.2)));
function tarpDrop(c, cx, cy, w, h, k) { if (k <= 0) return; const e = easeOut(k); c.save(); c.translate(cx, cy - (1 - e) * 150 * (1 - e)); c.scale(.25 + .75 * e, 1 + .18 * Math.sin(k * Math.PI)); c.translate(-cx, -cy); tarp(c, cx - w / 2, cy + h / 2, w, h); c.restore(); }
shot({ key: 'a1_07_turnoff', at: Q('S006', 'at', 0, -.05), set: (c, T) => setTurnoff(c, T, { v: 'dusk', sedanLights: 1, cast: (c, T) => {
    const t = T.t, x = truckX7(t), thrown = Q('S007', 'thrown'), k = T.at(thrown - .2, .5);
    const st = k >= 1 ? 'tarped' : 'closed'; flatbed(c, x, TRK7.y, TRK7.s, { t, lights: true, moving: x < TRK7.x - 2, state: st, driver: { ...CAST.driver } });
    if (k > 0 && k < 1) tarpDrop(c, x + (60 + CRATE_W / 2) * TRK7.s, TRK7.y - (150 + CRATE_H / 2) * TRK7.s, CRATE_W * TRK7.s, CRATE_H * TRK7.s, k);
    const fling = T.at(Q('S007', 'canvas'), .5);
    person(c, { ...CAST.officer, blank: 1, x: lerp(2100, 520, ease(T.at(Q('S006', 'truck', 0, -.2), 1.4))), y: 960, s: .95, t, arms: { l: [lerp(.2, 2.6, fling * (1 - T.at(thrown + .4, .4))), .1], r: [lerp(.2, 2.4, fling * (1 - T.at(thrown + .4, .4))), .1] } });
    person(c, { ...CAST.officer, blank: 1, x: lerp(-200, 300, ease(T.at(Q('S006', 'truck', 0, -.2), 1.4))), y: 970, s: .95, t, flip: 1, arms: { l: [lerp(.2, 2.6, fling * (1 - T.at(thrown + .4, .4))), .1], r: [lerp(.2, 2.4, fling * (1 - T.at(thrown + .4, .4))), .1] } });
    person(c, { ...CAST.newdriver, x: 1420, y: 780, s: .62, t, flip: 1 });
  } }),
  cams: [[20.3, 1160, 505, 1.6], [Q('S006', 'truck', 0, -.1), 960, 620, 1.0, 1.0], [Q('S007', 'canvas'), 480, 780, 1.55, .8]], push: .01,
  out: { type: 'push', d: .9, win: { x: TRK7.x + 912 * TRK7.s, y: TRK7.y - 410 * TRK7.s, w: 150 * TRK7.s, h: 110 * TRK7.s } } });
SFX.push({ n: 'deflate', t: Q('S006', 'pulled'), g: -20, len: .7 }, { n: 'whoosh3', t: Q('S007', 'thrown'), g: -14 }, { n: 'whoosh2', t: Q('S008', 'a', 0, -.4), g: -16 });

// ===== a1_08 the new man climbs in (sunglasses at night)
shot({ key: 'a1_08_newman', at: Q('S008', 'a', 0, -.05), set: (c, T) => setTruckCab(c, T, { v: 'night', cast: (c, T) => {
    const t = T.t, out = T.at(Q('S008', 'new', 0, -.2), .5), inn = easeOut(T.at(Q('S008', 'climbed', 0, -.1), .6));
    if (out < 1) walker(c, CAST.driver, lerp(640, -300, ease(out)), 920, 1.8, t, { flip: 1, expr: 'neutral' });
    if (inn > 0) person(c, { ...CAST.newdriver, x: lerp(1900, 640, inn), y: 920, s: 1.8, t, legs: 'sit', sitLeg: 60, look: 1, arms: { l: [.25, .15], r: [1.45, .2, 280] } });
  } }),
  cams: [[25.7, 820, 600, 1.0], [Q('S008', 'wheel'), 880, 580, 1.12, .7]], push: .01,
  out: { type: 'whip', d: .45, dir: -1 } });

// ===== a1_09 led away toward the hotel
const trio = t => lerp(380, 1020, ease(clamp((t - 28.2) / 2.2)));
shot({ key: 'a1_09_ledaway', at: Q('S009', 'and', 0, -.05), set: (c, T) => setTurnoff(c, T, { v: 'dusk', hotelFar: 1, sedan: false, cast: (c, T) => {
    const t = T.t, x = trio(t); walker(c, { ...CAST.officer, blank: 1 }, x - 170, 930, .9, t);
    walker(c, CAST.driver, x, 930, .9, t + .3, { expr: 'worried', look: -.5 });
    walker(c, { ...CAST.officer, blank: 1 }, x + 170, 930, .9, t + .6, { hold: (c, hl, hr) => { rect(c, hr[0] - 30, hr[1] - 4, 60, 36, '#7d8088', 3, 6); ln(c, hr[0] - 16, hr[1] - 4, hr[0] + 16, hr[1] - 4, 3); }, arms: { r: [.5, .1] } });
  } }),
  cams: [[28.2, 560, 780, 1.85], [30.1, 1120, 780, 1.85, 1.9]], push: .012, drift: 0,
  out: { type: 'push', d: .7, win: { x: 1560, y: 470, w: 160, h: 120 } } });

// ===== a1_10 hotel room: driver on the bed, the minder deals solitaire
shot({ key: 'a1_10_hotel', at: Q('S009', 'hotel', 0, -.05), set: (c, T) => setHotelRoom(c, T, { clock: false, cast: (c, T) => {
    const t = T.t, lie = T.at(Q('S009', 'night', 0, -.1), .6);
    c.save(); c.translate(300, 560); HATS.flatcap(c, 32, '#6b6b70', {}); c.restore();
    person(c, { ...CAST.driverHotel, x: 600, y: 640, s: 1.05, t, legs: 'sit', sitLeg: 120, expr: lie > .5 ? 'sad' : 'neutral', lean: -lie * 1.2, look: -.3 });
    const seat = pop(T, Q('S009', 'where'), .5); person(c, { ...CAST.minder, x: 1450, y: 760, s: .95, t, legs: 'sit', sitLeg: 110, hold: seat > .5 ? HOLD.cards : null, arms: { l: [.9, .2], r: [.9, .2] } });
    rect(c, 1520, 760, 160, 14, '#6b4a2e', 3); for (let i = 0; i < 4; i++) rect(c, 1540 + i * 30, 740, 22, 30, '#f4f2ea', 2, 3);
  } }),
  cams: [[30.3, 960, 620, 1.25], [Q('S009', 'night', 0, .05), 640, 220, 2.2, 1.0]], push: .01,
  out: { type: 'match', d: .8, a: [640, 300, 60], b: [912, 478, 48], size: 300 } });

// ===== a1_11 "stolen": the tag on the tarp flips
const TRK11 = { x: 420, y: 1010, s: .8 };
shot({ key: 'a1_11_stolen', at: Q('S010', 'the', 0, -.05), set: (c, T) => setStreetMx(c, T, { v: 'empty_night', cast: (c, T) => {
    const t = T.t, mv = T.at(Q('S010', 'program', 0, -.2), 1.4), x = TRK11.x + easeIn(mv) * 300;
    flatbed(c, x, TRK11.y, TRK11.s, { t, lights: true, state: 'tarped', driver: CAST.newdriver });
    const flip = T.at(Q('S010', 'stolen', 0, -.1), .5), tx = x + 470 * TRK11.s, ty = TRK11.y - 230 * TRK11.s;
    ln(c, tx, ty - 60, tx, ty - 10, 2.6, '#cdbb8a'); c.save(); c.translate(tx, ty); c.rotate(Math.sin(t * 2) * .05); c.scale(Math.cos(flip * Math.PI) || .01, 1);
    poly(c, [[-80, -10], [70, -10], [86, 10], [86, 74], [-80, 74]], '#efe2c0', 3); circ(c, 70, 4, 6, '#2a2630', 2);
    if (flip < .5) { sign(c, 'PROPERTY OF:', 0, 16, 18, '#7a2335'); sign(c, 'USSR', 0, 48, 34, INK); }
    else { c.scale(-1, 1); sign(c, 'USSR', 0, 18, 26, '#9a9488'); ln(c, -40, 18, 40, 18, 4, '#a8433a'); hand(c, 'CIA (one night)', 0, 52, 30, '#26324d', { shadow: false }); }
    c.restore();
  } }),
  cams: [[33.1, 912, 478, 2.2], [Q('S010', 'cia', 0, .1), TRK11.x + 470 * TRK11.s, 820, 1.4, .8], [Q('S010', 'stolen', 0, -.1), TRK11.x + 470 * TRK11.s, TRK11.y - 210 * TRK11.s, 2.4, .5], [Q('S010', 'soviet'), TRK11.x + 470 * TRK11.s + 120, 830, 1.3, .9]], push: .01,
  out: { type: 'match', d: .8, a: [TRK11.x + (60 + 380) * TRK11.s + 300, TRK11.y - (150 + 95) * TRK11.s, CRATE_W * TRK11.s], b: [960, 605, CRATE_W], size: 900 } });
SFX.push({ n: 'paper', t: Q('S010', 'stolen'), g: -14, len: .5 });

// ===== a1_12 one night: clock → spotlight → the crate comes apart into a row of parts
const PARTS = [[560, 'sphere'], [800, 'ring'], [1020, 'tank'], [1240, 'tank2'], [1460, 'cap']];
function part(c, kind, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s);
  if (kind === 'sphere') { circ(c, 0, -70, 70, '#c9ccd2', LW); ln(c, -40, -120, -70, -170, 3); ln(c, 40, -120, 70, -170, 3); circ(c, -20, -95, 14, 'rgba(255,255,255,.7)', 0); }
  if (kind === 'ring') { ell(c, 0, -60, 80, 60, '#a9acb4', LW); ell(c, 0, -60, 50, 36, '#08070c', 3); }
  if (kind === 'tank' || kind === 'tank2') { rect(c, -60, -170, 120, 170, kind === 'tank' ? '#b9bcc4' : '#9fa6b2', LW, 50); sign(c, kind === 'tank' ? 'FUEL' : 'OXID.', 0, -85, 24, INK); }
  if (kind === 'cap') { ell(c, 0, -40, 90, 40, '#8f949c', LW); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; circ(c, Math.cos(a) * 70, -40 + Math.sin(a) * 28, 4, INK, 0); } }
  c.restore(); }
function partsRow(c, T, k, flashes = []) { PARTS.forEach(([px, kind], i) => { const e = easeOut(clamp(k * 1.4 - i * .1)); part(c, kind, lerp(960, px, e), 840, .9); }); flashes.forEach(([x, f]) => flashPop(c, x, 720, f, 260)); }
shot({ key: 'a1_12_onenight', at: Q('S011', 'now', 0, -.05), set: (c, T) => setBlackStage(c, T, { spot: fade(T, Q('S011', 'night'), .2), cast: (c, T) => {
    const ap = T.at(Q('S011', 'apart', 0, -.1), .9); wallClock(c, 960, 200, 80, 7, 0, { icon: 'moon' }); c.save(); c.globalAlpha = fade(T, Q('S011', 'one', 0, -.3), .4); c.restore();
    if (ap <= 0) crate(c, 580, 880, 1, 'closed'); else { c.save(); c.globalAlpha = 1 - clamp(ap * 4); crate(c, 580, 880, 1, 'closed'); c.restore(); for (const [sx, a] of [[580, -1], [1340, 1]]) { c.save(); c.translate(sx, 880); c.rotate(a * Math.PI / 2 * easeIn(clamp(ap * 3))); rect(c, a > 0 ? -30 : 0, -190, 30, 190, PINE, 3); c.restore(); } const lk = clamp((ap - .1) / .35); if (lk > 0 && ap < .7) { c.save(); c.globalAlpha = 1 - clamp((ap - .45) / .25); c.translate(960, 780); c.rotate(-Math.PI / 2); lunik(c, 0, 0, .8, { noCCCP: 1 }); c.restore(); } partsRow(c, T, clamp((ap - .35) / .6)); }
  } }),
  cams: [[37.0, 960, 200, 2.0], [Q('S011', 'night'), 960, 600, 1.1, .7], [Q('S011', 'apart', 0, .4), 1080, 700, 1.3, .7]], push: .012,
  out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'tick', t: Q('S011', 'one'), g: -16 }, { n: 'hit', t: Q('S011', 'night'), g: -18 }, { n: 'rocks', t: Q('S011', 'apart'), g: -20, len: .8 });

// ===== a1_13 photograph every piece; back in the box; flash burst
shot({ key: 'a1_13_photo', at: Q('S011', 'photograph', 0, -.08), set: (c, T) => setBlackStage(c, T, { cast: (c, T) => {
    const back = T.at(Q('S011', 'back', 0, -.1), .6), fl = [['photograph', 560], ['every', 1020], ['piece', 1460]].map(([w, x]) => [x, T.at(Q('S011', w), .35)]);
    if (back < 1) { c.save(); c.globalAlpha = 1; PARTS.forEach(([px, kind], i) => part(c, kind, lerp(px, 960, easeIn(back)), 840, .9 * (1 - back * .6))); c.restore(); fl.forEach(([x, f]) => flashPop(c, x, 720, f, 260)); }
    if (back > .5) { c.save(); c.globalAlpha = clamp((back - .5) * 3); crate(c, 580, 880, 1, 'closed'); c.restore(); }
    flashPop(c, 960, 560, T.at(41.95, .5), 420);
  } }),
  cams: [[39.5, 560, 700, 1.25], [Q('S011', 'every'), 1020, 700, 1.25, .5], [Q('S011', 'piece'), 1440, 700, 1.25, .5], [Q('S011', 'back'), 960, 640, 1.08, .6]], push: .01, drift: 0,
  out: { type: 'match', d: .7, a: [960, 560, 360], b: [960, 200, 180], size: 420 } });
SFX.push(...['photograph', 'every', 'piece'].map(w => ({ n: 'flash', t: Q('S011', w), g: -12 })), { n: 'hit', t: Q('S011', 'back', 0, .3), g: -16 });

// ===== a1_14 the Soviet official, 7 a.m., THUNK
shot({ key: 'a1_14_official', at: Q('S011', 'before', 0, -.05), set: (c, T) => setBlackStage(c, T, { sx: 900, cast: (c, T) => {
    const t = T.t, seven = Q('S011', '7'); wallClock(c, 960, 200, 80, lerp(4, 7, ease(T.at(seven - .5, .6))), 0, { icon: t > seven ? 'sun' : 'moon' });
    crate(c, 1060, 900, .9, 'closed'); const walk = ease(T.at(Q('S011', 'soviet', 0, -.3), 1.0)), lift = T.at(Q('S011', 'check', 0, -.1), .3), hit = T.at(Q('S011', 'in'), .12);
    person(c, { ...CAST.checker, x: lerp(-200, 820, walk), y: 940, s: 1.35, t, legs: walk < 1 ? 'walk' : 'stand', walk: t * 7, hold: (c, hl, hr) => { HOLD.clipboard(c, hl, [hl[0] + 10, hl[1]]); if (lift > 0) { c.save(); c.translate(hr[0], hr[1] - 30 * (lift - hit) * (hit < 1 ? 1 : 0)); rect(c, -10, -34, 20, 30, '#7a5232', 2.6, 6); circ(c, 0, -38, 10, '#7a5232', 2.6); rect(c, -18, -6, 36, 12, '#3a2e2a', 2.6, 2); c.restore(); } }, arms: { l: [.6, .2], r: [lerp(.2, 1.3, lift), .1, 100] } });
    stampMark(c, 1240, 760, 'CHECKED', T.at(Q('S011', 'in'), .25), '#7a2335', -.08, 56);
    callout(c, 'a Soviet official', 820, 560, 560, 380, pop(T, Q('S011', 'official'), .4) * (1 - T.at(Q('S011', 'arrived'), .25)), 30);
  } }),
  cams: [[42.3, 960, 200, 1.9], [Q('S011', 'soviet', 0, -.1), 900, 640, 1.15, .8], [Q('S011', '7', 0, -.1), 960, 200, 2.4, .5], [Q('S011', 'check', 0, -.1), 1000, 680, 1.2, .5]], push: .01,
  out: { type: 'dissolve', d: .8 } });
SFX.push({ n: 'stamp', t: Q('S011', 'in'), g: -8 }, { n: 'tick', t: Q('S011', '7'), g: -18 });

// ===== a1_15 title card
shot({ key: 'a1_15_title', at: Q('S012', 'this', 0, -.05), set: c => fillWorld(c, '#050505'), cams: [[47, 960, 540, 1]], push: .006, drift: 0,
  overlay: (c, T) => { glow(c, W / 2, H / 2, 800, '#3a3550', .25); const rows = [['The', 'Night', 'the', 'CIA'], ['Stole', 'a', 'Moon', 'Rocket']]; let n = 0; c.font = '700 110px Caveat';
    rows.forEach((r, ri) => { const full = c.measureText(r.join(' ')).width; let x = W / 2 - full / 2; r.forEach(w => { const a = clamp((T.t - (47.1 + n * .16)) / .2); if (a > 0) { c.save(); c.globalAlpha = a; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = '#f4f0e6'; c.fillText(w, x, 380 + ri * 130 + (1 - a) * 10); c.restore(); } x += c.measureText(w + ' ').width; n++; }); });
    c.save(); c.globalAlpha = .8 * T.at(48.2, .5); bpLunik(c, W / 2, 960, .55, {}); c.restore(); },
  out: { type: 'dissolve', d: .8 } });

// ===== a1_16 why take that risk: folder, calendar rewinds to October 1957
const calStage = t => t < Q('S013', 'two') ? 'DECEMBER 1959' : t < Q('S013', 'years') ? 'OCTOBER 1958' : 'OCTOBER 1957';
shot({ key: 'a1_16_risk', at: Q('S013', 'to', 0, -.05), set: (c, T) => setCiaOffice(c, T, { deskFront: 1, calText: calStage(T.t), calFlip: c => { for (const w of ['two', 'years']) { const k = T.at(Q('S013', w), .5); if (k > 0 && k < 1) { c.save(); c.translate(1370 + k * 300, 330 - k * 200); c.rotate(k * 2); c.globalAlpha = 1 - k; rect(c, -130, -150, 260, 300, '#efe6cf', 3, 4); c.restore(); } } }, cast: (c, T) => {
    const t = T.t; person(c, { ...CAST.analystA, pipe: 1, x: 330, y: 880, s: 1.15, t, expr: t > Q('S013', 'cia') ? 'serious' : 'neutral', lookY: t > Q('S013', 'cia') ? 0 : .8, look: t > Q('S013', 'back') ? 1 : 0 });
    rect(c, 700, 676, 150, 22, '#d9b878', 2.6, 3); stampMark(c, 780, 686, 'RISK', T.at(Q('S013', 'risk'), .25), '#a8433a', -.1, 22);
  } }),
  cams: [[49.7, 620, 600, 1.5], [Q('S013', 'risk', 0, -.1), 780, 690, 2.6, .5], [Q('S013', 'back'), CAL_RECT.x + 130, CAL_RECT.y + 150, 1.8, .45]], push: .01,
  out: { type: 'push', d: .8, win: CAL_RECT } });
SFX.push({ n: 'stamp', t: Q('S013', 'risk'), g: -14 }, { n: 'paper', t: Q('S013', 'two'), g: -14, len: .4 }, { n: 'paper', t: Q('S013', 'years'), g: -14, len: .4 });

// ===== a1_17 October 1957: the R-7 lifts off
const LAUNCH = Q('S014', 'launched'), rise17 = t => Math.pow(clamp((t - LAUNCH - .2) / 2.4), 2) * .45;
shot({ key: 'a1_17_launch57', at: Q('S014', 'in', 0, -.05), set: (c, T) => setLaunchPad(c, T, { v: '1957', flame: T.at(LAUNCH - .3, .4), rise: rise17(T.t), armsOpen: T.at(LAUNCH, .5) }),
  cams: [[55, 960, 560, 1.0], [LAUNCH, 960, 420, 1.15, .6], [58.4, 960, 820 - rise17(58.4) * 1400 - 620, 1.3, .6]], push: .01, drift: 0,
  overlay: (c, T) => placeCard(c, 'October 1957', fade(T, Q('S014', 'october'), .4)),
  out: { type: 'match', d: .7, a: [960, 820 - rise17(58.4) * 1400 - 660, 80], b: [960, 540, 80], size: 300 } });
SFX.push({ n: 'rocks', t: LAUNCH, g: -12, len: 2.2 });

// ===== a1_18 Sputnik orbits; "the first artificial satellite"
const spPos = t => { const a = (t - 58.4) * .55 - 1.2; return [960 + Math.cos(a) * 520, 620 + Math.sin(a) * 200]; };
shot({ key: 'a1_18_sputnik', at: Q('S014', 'sputnik', 0, -.05), set: (c, T) => setSpace(c, T, { cast: (c, T) => {
    const t = T.t, [sx, sy] = spPos(t); earth(c, 960, 620, 240); const k = T.at(Q('S014', 'first'), 1.2);
    if (k > 0) { c.save(); c.setLineDash([10, 10]); c.lineWidth = 3; c.strokeStyle = '#f3ecd8'; c.beginPath(); c.ellipse(960, 620, 520, 200, 0, -1.2, -1.2 + k * TAU); c.stroke(); c.restore(); }
    sputnik(c, sx, sy, .8, -.3);
    callout(c, 'Sputnik: the first artificial satellite', sx, sy - 60, 960, 200, pop(T, Q('S014', 'first'), .4), -30, 54);
  } }),
  cams: [[58.4, spPos(58.4)[0], spPos(58.4)[1], 1.9], [Q('S014', 'first', 0, -.2), 960, 520, 1.08, .9]], push: .008, drift: 0,
  out: { type: 'whip', d: .45, dir: 1 } });
for (let k = 0; k < 6; k++) SFX.push({ n: 'tick', t: 58.6 + k * .5, g: -22 });

// ===== a1_19 the race to the Moon: track, scoreboard tally
function runner(c, x, y, t, vest, col, o = {}) { person(c, { blank: 1, blankCol: '#dcd6cc', coat: col, x, y, s: .5, t, legs: o.run ? 'walk' : 'stand', walk: t * 14, lean: o.lean || 0, shadow: false, ...o }); sign(c, vest, x, y - 70, 18, '#f4f2ea'); }
shot({ key: 'a1_19_race', at: Q('S015', 'then', 0, -.05), set: (c, T) => setSpace(c, T, { cast: (c, T) => {
    const t = T.t; earth(c, 300, 620, 150); moonDisc(c, 1650, 420, 110);
    c.save(); c.beginPath(); c.moveTo(380, 560); c.quadraticCurveTo(1000, 380, 1560, 420); c.lineWidth = 120; c.strokeStyle = '#a8433a'; c.stroke(); c.lineWidth = 3; c.strokeStyle = '#f3ecd8'; c.setLineDash([24, 18]); c.stroke(); c.restore();
    ln(c, 1550, 340, 1560, 500, 4, '#f3ecd8'); curve(c, 1550, 360, 1560, 400 + Math.sin(t * 4) * 8, 1560, 480, 3, '#f3ecd8');
    // scoreboard
    rect(c, 760, 120, 400, 220, '#6b4a2e', LW, 6); rect(c, 780, 140, 360, 180, '#3a2a1e', 3, 4); ln(c, 960, 140, 960, 320, 3, '#cdbb8a'); sign(c, 'USSR', 870, 168, 30, '#e8dcc0'); sign(c, 'USA', 1050, 168, 30, '#e8dcc0');
    const won = Q('S015', 'won'), n = Math.floor(clamp((t - won) / 1.4) * 9); for (let i = 0; i < n; i++) ln(c, 810 + (i % 5) * 22 + (i % 5 === 4 ? -60 : 0), 210 + Math.floor(i / 5) * 50, 820 + (i % 5) * 22 + (i % 5 === 4 ? 30 : 0), 250 + Math.floor(i / 5) * 50, 4, '#f3ecd8'); if (t > won + .7) ln(c, 1050, 210, 1050, 250, 4, '#f3ecd8');
    const go = ease(T.at(Q('S015', '1959'), 3.2)), trip = T.at(Q('S015', 'round'), .4);
    runner(c, lerp(420, 1380, go), 560 - go * 140, t, 'CCCP', '#a8433a', { run: go > 0 && go < 1, lean: go < .02 ? .4 : .1 });
    runner(c, lerp(420, 1100, go) , 600 - go * 120 + trip * 20, t + .2, 'USA', '#3a5a8a', { run: go > 0 && trip === 0, lean: trip ? 1.2 * trip : (go < .02 ? .4 : .1), expr: 'shock' });
  } }),
  cams: [[61.6, 960, 540, 1.0], [Q('S015', 'moon', 0, -.1), 1600, 440, 1.8, .6], [Q('S015', 'soviets', 0, -.2), 960, 260, 1.4, .7], [Q('S015', 'round', 0, -.1), 960, 240, 1.65, .5], [67.6, 300, 620, 1.2, .5]], push: .008,
  out: { type: 'match', d: .7, a: [300, 620, 300], b: [300, 620, 300], size: 420 } });
SFX.push({ n: 'whistle', t: Q('S015', '1959'), g: -20, len: .6 }, { n: 'tick', t: Q('S015', 'won'), g: -16 }, { n: 'hit', t: Q('S015', 'round', 0, .1), g: -18 });

// ===== a1_20 Luna 1 escapes Earth's gravity
const l1 = t => { const e = Q('S016', 'escape'), f = clamp((t - Q('S016', 'luna')) / (e - Q('S016', 'luna'))); if (t <= e) return [lerp(400, 560, f * f), lerp(560, 600, f)]; const g = (t - e) / 2; return [560 + g * 300 + g * g * 1500, 600 - g * 160]; };
shot({ key: 'a1_20_luna1', at: Q('S016', 'in', 0, -.05), set: (c, T) => setSpace(c, T, { cast: (c, T) => {
    const t = T.t; earth(c, 300, 620, 150); moonDisc(c, 1500, 300, 90); const br = T.at(Q('S016', 'escape'), .4);
    c.save(); c.setLineDash([12, 12]); c.lineWidth = 3; c.strokeStyle = '#7fb0e8'; c.globalAlpha = 1 - br; c.beginPath(); c.arc(300, 620, 260 + br * 60, 0, TAU); c.stroke(); c.restore();
    const [x, y] = l1(t); lunaProbe(c, x, y, .7, t * .5); callout(c, 'Luna 1', x, y - 60, x - 180, y - 200, pop(T, Q('S016', 'luna'), .4) * (1 - T.at(Q('S016', 'escape'), .3)), 20);
  } }),
  cams: [[68, 300, 620, 1.4], [Q('S016', 'luna', 0, -.1), 420, 560, 2.6, .6], [Q('S016', 'escape', 0, -.2), 560, 560, 1.6, 1.0], [72.6, 1100, 420, 1.0, .9]], push: .006, drift: 0,
  overlay: (c, T) => placeCard(c, 'January 1959', fade(T, Q('S016', 'january'), .4)),
  out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'pop', t: Q('S016', 'escape'), g: -12 });

// ===== a1_21 Pioneer 4 heads for the Moon
const p4 = t => [lerp(300, 1000, ease(clamp((t - 73.4) / 3.9))), lerp(720, 560, ease(clamp((t - 73.4) / 3.9)))];
shot({ key: 'a1_21_pioneer', at: Q('S017', 'in', 0, -.05), set: (c, T) => setSpace(c, T, { cast: (c, T) => {
    const t = T.t; moonDisc(c, 1560, 480, 130); const [x, y] = p4(t); pioneer(c, x, y, 1, 1.4, { lens: T.at(Q('S017', 'photograph'), .3) });
    callout(c, 'Pioneer 4', x, y - 80, x - 200, y - 240, pop(T, Q('S017', 'pioneer'), .4), 20);
  } }),
  cams: [[73.3, 700, 600, 1.0], [Q('S017', 'pioneer'), p4(Q('S017', 'pioneer') + .4)[0], 600, 2.0, .6], [77.2, 1000, 560, 1.9, 1.6]], push: .006, drift: 0,
  overlay: (c, T) => placeCard(c, 'March 1959', fade(T, Q('S017', 'march'), .4)),
  out: { type: 'match', d: .6, a: [1000, 560, 120], b: [700, 560, 120], size: 300 } });
SFX.push({ n: 'tick', t: Q('S017', 'photograph'), g: -16 });

// ===== a1_22 ...it missed by ≈ 37,000 miles; the black print
const p22 = t => { const k = clamp((t - 77.4) / 3.2); return [lerp(700, 1640, ease(k)), lerp(560, 300, ease(k))]; };
shot({ key: 'a1_22_miss', at: Q('S017', 'but', 0, -.05), set: (c, T) => setSpace(c, T, { cast: (c, T) => {
    const t = T.t; moonDisc(c, 760, 760, 130); const [x, y] = p22(t); pioneer(c, x, y, 1, 1.4, { lens: 1 });
    const k = T.at(Q('S017', '37'), .8); if (k > 0) { c.save(); c.setLineDash([12, 10]); ln(c, 860, 680, lerp(860, 1600, k), lerp(680, 340, k), 4, '#fbf8ef'); c.restore(); if (k > .8) hand(c, '≈ 37,000 miles', 1300, 450, 60, '#fbf8ef', { stroke: 6, strokeCol: 'rgba(22,16,22,.8)', rot: -.4 }); }
    const pr = T.at(Q('S017', 'camera'), .5); if (pr > 0) { c.save(); c.translate(x - 10, y + 80 + pr * 60); c.rotate(.1); rect(c, -60, -10, 120, 100, '#f4f2ea', 3, 2); rect(c, -50, 0, 100, 70, '#0a0a0e', 2); if (t > Q('S017', 'work')) hand(c, '?', 0, 36, 50, '#f4f2ea', { shadow: false }); c.restore(); }
  } }),
  cams: [[77.3, 700, 560, 1.9], [Q('S017', 'passed', 0, .7), 1100, 520, 1.1, .7], [Q('S017', '37'), 1180, 520, .95, .8], [Q('S017', 'camera', 0, -.1), 1630, 450, 2.5, .6]], push: .006, drift: 0,
  out: { type: 'dissolve', d: .9 } });
SFX.push({ n: 'pencil', t: Q('S017', '37'), g: -16, len: .8 }, { n: 'tick', t: Q('S017', 'camera'), g: -16 });

// ===== a1_23 Luna 2 crashes into the Moon
const CRATER = { x: 860, y: 640, w: 220, h: 90 };
shot({ key: 'a1_23_luna2', at: Q('S018', 'in', 0, -.05), set: (c, T) => setSpace(c, T, { cast: (c, T) => {
    const t = T.t, cr = Q('S018', 'crashed'); moonDisc(c, 960, 1500, 860, { craters: 14, glow: false });
    const k = clamp((t - Q('S018', 'luna', 0, -.4)) / (cr - Q('S018', 'luna', 0, -.4)));
    if (t < cr) lunaProbe(c, 970, lerp(80, 660, easeIn(k)), .6, 1.57); else { ell(c, 970, 685, 110 * Math.min(1, (t - cr) * 4), 36, '#bfb6a0', 3.4); for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI + Math.PI, d = (t - cr) * 160; c.save(); c.globalAlpha = clamp(1 - (t - cr)); circ(c, 970 + Math.cos(a) * d, 670 + Math.sin(a) * d * .5, 20 + d * .1, '#cfc6b0', 0); c.restore(); } }
    callout(c, 'Luna 2', 970, lerp(80, 660, easeIn(k)) - 70, 720, 260, pop(T, Q('S018', 'luna'), .4) * (1 - T.at(cr - .3, .2)), 20);
  } }),
  cams: [[83.1, 960, 500, 1.0], [Q('S018', 'luna'), 960, 420, 1.3, .6], [Q('S018', 'lunar'), 970, 690, 2.2, .7]], push: .006, drift: 0,
  overlay: (c, T) => placeCard(c, 'September 1959', fade(T, Q('S018', 'september'), .4)),
  out: { type: 'dissolve', d: .7 } });
SFX.push({ n: 'hit', t: Q('S018', 'crashed'), g: -10 });

// ===== a1_24 the pennant ball, first human-made object to reach the Moon
shot({ key: 'a1_24_pennant', at: Q('S018', 'the', 1, -.05), set: (c, T) => { fillWorld(c, '#8f8a80'); const R = rng(3); for (let i = 0; i < 26; i++) ell(c, R() * 2400 - 240, R() * 1500 - 200, 60 + R() * 140, 20 + R() * 40, '#7d786e', 3); ell(c, 960, 700, 520, 170, '#7a756a', LW);
    const t = T.t, k = T.at(Q('S018', 'first', 0, -.1), 1.0), b = Math.abs(Math.sin(k * Math.PI * 2)) * (1 - k) * 160; c.save(); c.translate(960, 660 - b); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; poly(c, [[0, 0], [Math.cos(a) * 60, Math.sin(a) * 60], [Math.cos(a + .5) * 60, Math.sin(a + .5) * 60]], i % 2 ? '#c9ccd2' : '#a9acb4', 2.4); } circ(c, 0, 0, 14, '#8f949c', 2.4); c.restore();
    callout(c, 'first human-made object to reach the Moon', 960, 600, 960, 300, pop(T, Q('S018', 'object'), .4), 0, 54); },
  cams: [[86.6, 960, 620, 1.2], [Q('S018', 'object'), 960, 560, 1.9, .6]], push: .008,
  out: { type: 'dissolve', d: .9 } });
SFX.push({ n: 'ding', t: Q('S018', 'first'), g: -20 });

// ===== a1_25 4 October 1959: Sputnik ghost "+2 years", Luna 3 lifts off (visual rhyme)
const L3 = Q('S019', 'lifted'), rise25 = t => Math.pow(clamp((t - L3 - .1) / 1.4), 2) * .5;
shot({ key: 'a1_25_launch59', at: Q('S019', 'and', 0, -.05), set: (c, T) => setLaunchPad(c, T, { v: '1959', flame: T.at(L3 - .3, .4), rise: rise25(T.t), armsOpen: T.at(L3, .5), cast: (c, T) => {
    const g = pop(T, Q('S019', 'two'), .5) * (1 - T.at(Q('S019', 'luna'), .5)); if (g > 0) { c.save(); c.globalAlpha = g; dotted(c, () => sputnik(c, 700, 330, .9, -.3), .8); c.restore(); c.save(); c.globalAlpha = g; c.translate(760, 420); rect(c, 0, 0, 170, 60, '#efe2c0', 3, 4); hand(c, '+2 years', 85, 30, 40, '#3a2a22', { shadow: false }); c.restore(); }
  } }),
  cams: [[89.8, 960, 560, 1.0], [Q('S019', 'sputnik', 0, -.2), 720, 370, 1.8, .6], [Q('S019', 'lifted', 0, -.2), 960, 500, 1.0, .7], [95.0, 1500, 260, 1.3, .9]], push: .008, drift: 0,
  overlay: (c, T) => placeCard(c, '4 October 1959', fade(T, Q('S019', 'october'), .4)),
  out: { type: 'match', d: .8, a: MOON_PAD, b: [960, 540, 260], size: 420 } });
SFX.push({ n: 'rocks', t: L3, g: -12, len: 2 });

// ===== a1_26 Luna 3 photographs the far side; the print drifts to Earth
const L3p = t => { const a = (t - 95.2) * 1.1 + 2.2; return [960 + Math.cos(a) * 260, 540 + Math.sin(a) * 90, Math.sin(a) < 0]; };
const PRINT = t => { const k = ease(clamp((t - Q('S019', 'images')) / 1.4)); return [lerp(1180, 620, k), lerp(520, 760, k)]; };
shot({ key: 'a1_26_farside', at: Q('S019', 'sent', 0, -.05), set: (c, T) => setSpace(c, T, { cast: (c, T) => {
    const t = T.t, [px, py, behind] = L3p(t); earth(c, 260, 900, 90);
    if (behind) lunaProbe(c, px, py, .5, t); moonDisc(c, 960, 540, 130); if (!behind) lunaProbe(c, px, py, .5, t);
    flashPop(c, 1180, 520, T.at(Q('S019', 'sent', 0, .3), .4), 200);
    if (t > Q('S019', 'images', 0, -.1)) { const [x, y] = PRINT(t); c.save(); c.translate(x, y); c.rotate(-.08); rect(c, -150, -110, 300, 220, '#f4f2ea', 3.4, 2); rect(c, -130, -90, 260, 180, '#1a1a20', 2); moonDisc(c, 0, 0, 70, { blotch: 1, craters: 14, glow: false, lw: 2 }); c.restore(); }
    callout(c, 'the far side', 960, 420, 700, 220, pop(T, Q('S019', 'far'), .4), -20);
  } }),
  cams: [[95.1, 960, 540, 1.1], [Q('S019', 'images', 0, .2), PRINT(96.6)[0], PRINT(96.6)[1], 2.0, .8], [98.7, PRINT(98.7)[0], PRINT(98.7)[1], 2.1, .5]], push: .006, drift: 0,
  out: { type: 'match', d: .7, a: [PRINT(99.06)[0], PRINT(99.06)[1], 300], b: [870, 540, 190], size: 520 } });
SFX.push({ n: 'flash', t: Q('S019', 'sent', 0, .3), g: -12 });

// ===== a1_27 the newsstand: every front page says LUNIK!
const PAPERS = [[640, 520, -.04, 'WORLD TRIBUNE'], [870, 540, 0, 'THE DAILY COURIER'], [1100, 520, .05, 'THE GLOBE & BUGLE']];
shot({ key: 'a1_27_newsstand', at: Q('S020', 'western', 0, -.05), set: (c, T) => setNewsstand(c, T, { papers: (c, T) => {
    const lk = T.t > Q('S020', 'lunik', 0, -.1);
    PAPERS.forEach(([x, y, r, name], i) => { ln(c, x, 420, x, y - 150, 2, '#cdbb8a'); newspaper(c, x, y, 220, 300, name, lk || i === 1 ? 'LUNIK!' : '. . .', i === 1 && !lk ? (c, cx, cy, w, h) => { fillWorld(c, '#1a1a20'); moonDisc(c, cx, cy, 34, { blotch: 1, glow: false, lw: 2 }); } : (c, cx, cy) => { fillWorld(c, '#3a3a48'); lunik(c, cx, cy + 40, .26, { noCCCP: 1 }); }, r + Math.sin(T.t * 1.4 + i) * .015); });
  }, cast: (c, T) => person(c, { ...extra(2), hat: 'fedora', x: 1500, y: 1000, s: 1.0, t: T.t, hold: HOLD.paper, arms: { l: [.8, .2], r: [.8, .2] }, flip: 1 }) }),
  cams: [[99.0, 870, 540, 2.7], [Q('S020', 'newspapers'), 900, 600, 1.0, 1.2], [Q('S020', 'lunik', 0, -.1), 870, 520, 1.9, .5]], push: .01,
  out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'paper', t: Q('S020', 'lunik'), g: -12, len: .5 });

// ===== a1_28 the listening post
shot({ key: 'a1_28_listening', at: Q('S021', 'american', 0, -.05), set: (c, T) => setListening(c, T, { swivel: T.at(Q('S021', 'track'), .8) * .5, spin: T.t > Q('S021', 'radio', 0, -.3), wiggle: 1 + T.at(Q('S021', 'radio'), .3), cast: (c, T) => {
    person(c, { blank: 1, blankCol: '#cfcfd2', coat: '#4b5368', wear: 'sweater', headTop: 'headphones', x: 1700, y: 900, s: 1.0, t: T.t, legs: 'sit', sitLeg: 100, arms: { l: [2.6, -.1, 70], r: [.9, .2] } });
  } }),
  cams: [[102.3, 500, 560, 1.0], [Q('S021', 'launches', 0, -.1), 1100, 560, 1.0, 1.0], [Q('S021', 'radio', 0, -.2), 1380, 380, 2.1, .6]], push: .01,
  out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'tick', t: Q('S021', 'track'), g: -16 }, { n: 'ret', t: Q('S021', 'radio'), g: -20, len: 1 });

// ===== a1_29 nobody had laid hands on the hardware: empty display case
shot({ key: 'a1_29_nohands', at: Q('S022', 'but', 0, -.05), set: (c, T) => setCiaOffice(c, T, { cast: (c, T) => {
    const t = T.t, g = T.at(Q('S022', 'hands'), .4); person(c, { ...CAST.analystB, x: 560, y: 960, s: 1.15, t, look: .8, arms: { l: [lerp(.2, 1.1, g), .2], r: [lerp(.2, 1.3, g), .2] }, hold: (c, hl, hr) => { if (g > 0) { circ(c, hl[0], hl[1], 12, '#f4f2ea', 2.6); circ(c, hr[0], hr[1], 12, '#f4f2ea', 2.6); } } });
  } }),
  cams: [[106.8, 700, 740, 1.7], [Q('S022', 'hardware', 0, -.2), 1180, 600, 2.2, .6]], push: .01,
  out: { type: 'whip', d: .45, dir: 1 } });

// ===== a1_30 three questions on the blackboard
shot({ key: 'a1_30_questions', at: Q('S023', 'nobody', 0, -.05), set: (c, T) => setAnalystRoom(c, T, { board: (c, T) => {
    const lines = [['factories', 'WHICH FACTORY?', 250], ['together', 'HOW IS IT BUILT?', 390], ['many', 'HOW MANY?', 530]];
    lines.forEach(([w, txt, y]) => { const k = T.at(Q('S023', w, 0, -.3), .6); if (k > 0) { c.save(); c.beginPath(); c.rect(300, y - 60, 820 * k, 120); c.clip(); hand(c, txt, 710, y, 84, '#e9efe9', { shadow: false }); c.restore(); } });
    const ci = T.at(Q('S023', 'many', 0, .3), .5); if (ci > 0) { c.save(); c.lineWidth = 5; c.strokeStyle = '#e9efe9'; c.beginPath(); c.ellipse(710, 530, 260, 70, -.05, -1, -1 + ci * TAU); c.stroke(); c.restore(); }
  }, cast: (c, T) => {
    const t = T.t, sh = T.at(Q('S023', 'existed', 0, -.1), .3) * (1 - T.at(Q('S023', 'existed', 0, .6), .3));
    const ex = T.at(Q('S023', 'existed', 0, -.4), .5); person(c, { ...CAST.analystA, pipe: 1, x: 300, y: 1010 + (1 - ex) * 200, s: lerp(1.0, 1.4, ex), t, look: 1, lookY: -.5 }); person(c, { ...CAST.analystC, x: 1300, y: 1010 + (1 - ex) * 200, s: lerp(1.0, 1.4, ex), t, look: -1, expr: sh > .2 ? 'worried' : 'think', arms: { l: [lerp(.2, 1.9, sh), -.2], r: [lerp(.2, 1.9, sh), -.2] }, headDy: sh * 6 });
  } }),
  cams: [[110.2, 760, 560, 1.0], [Q('S023', 'factories', 0, -.1), 710, 260, 1.7, .5], [Q('S023', 'together', 0, -.1), 710, 400, 1.7, .5], [Q('S023', 'many', 0, -.1), 710, 530, 1.7, .5], [Q('S023', 'many', 0, .6), 710, 530, 1.7, .4], [Q('S023', 'existed', 0, -.1), 800, 700, 1.25, .6]], push: .01,
  out: { type: 'match', d: .7, a: [710, 530, 520], b: [700, 752, 120], size: 360 } });
SFX.push({ n: 'pencil', t: Q('S023', 'factories'), g: -14, len: .6 }, { n: 'pencil', t: Q('S023', 'together'), g: -14, len: .6 }, { n: 'pencil', t: Q('S023', 'many'), g: -14, len: .6 }, { n: 'hit', t: Q('S023', 'many', 0, .7), g: -22 });

// ===== a1_31 the teletype: USSR EXHIBITION TO TOUR ABROAD
shot({ key: 'a1_31_teletype', at: Q('S024', 'then', 0, -.05), set: (c, T) => setAnalystRoom(c, T, { tele: (c, T) => { const k = T.at(Q('S024', 'soviets'), 1.4); c.save(); c.translate(1670, 560); rect(c, -120, -k * 220, 240, k * 220, '#f4f2ea', 2.6); if (k > .4) { sign(c, 'USSR EXHIBITION', 0, -k * 220 + 50, 24, INK, { maxW: 220 }); sign(c, 'TO TOUR ABROAD', 0, -k * 220 + 84, 24, INK, { maxW: 220 }); } c.restore(); },
    board: (c, T) => { hand(c, 'WHICH FACTORY?', 710, 250, 84, '#e9efe9', { shadow: false }); hand(c, 'HOW IS IT BUILT?', 710, 390, 84, '#e9efe9', { shadow: false }); hand(c, 'HOW MANY?', 710, 530, 84, '#e9efe9', { shadow: false }); },
    cast: (c, T) => { const t = T.t, sh = t > Q('S024', 'expected', 0, -.1), lean = T.at(Q('S024', 'something'), .4) * .12;
      [[700, CAST.analystA], [900, CAST.analystB], [1100, CAST.analystC]].forEach(([x, p], i) => person(c, { ...p, pipe: i === 0 && !sh, x, y: 1000, s: 1.0, t, look: 1, lean: -lean, expr: sh ? 'shock' : p.expr }));
      const tip = T.at(Q('S024', 'expected'), .4); c.save(); c.translate(1140, 760); c.rotate(-tip * 1.5); rect(c, -16, -40, 32, 40, '#f4f2ea', 2.6, 4); c.restore(); if (tip > .5) ell(c, 1100, 768, 60 * tip, 8, '#5a3d26', 0);
    } }),
  cams: [[115.6, 700, 752, 1.9], [Q('S024', 'soviets', 0, .3), 1000, 700, 1.5, .8], [Q('S024', 'something', 0, .1), 1700, 400, 2.4, .5], [Q('S024', 'expected', 0, -.1), 900, 780, 1.75, .5]], push: .01,
  out: { type: 'push', d: .8, win: MAP_FRAME } });
SFX.push({ n: 'ret', t: Q('S024', 'soviets'), g: -16, len: 1.4 }, { n: 'pop', t: Q('S024', 'expected'), g: -16 });

// ===== a1_32 the Lunik goes on a world tour
const ROUTE = ['moscow', 'london', 'ny', 'rio', 'cairo', 'delhi', 'tokyo', 'moscow'];
const tourPos = k => { const n = ROUTE.length - 1, i = Math.min(n - 1, Math.floor(k * n)), f = k * n - i; const a = mapXY(ROUTE[i]), b = mapXY(ROUTE[i + 1]); return [lerp(a[0], b[0], ease(f)), lerp(a[1], b[1], ease(f)) - Math.sin(f * Math.PI) * 60]; };
shot({ key: 'a1_32_tour', at: Q('S025', 'they', 0, -.05), set: (c, T) => setMapWall(c, T, { cast: (c, T) => {
    const t = T.t, k = clamp((t - Q('S025', 'world', 0, -.3)) / 1.9);
    c.save(); c.setLineDash([10, 10]); c.lineWidth = 4; c.strokeStyle = '#7a2335'; c.beginPath(); for (let i = 0; i <= 60 * k; i++) { const [x, y] = tourPos(i / 60); i ? c.lineTo(x, y + 30) : c.moveTo(x, y + 30); } c.stroke(); c.restore();
    for (const kk of ROUTE) { const [x, y] = mapXY(kk); circ(c, x, y, 8, '#1b1819', 0); }
    const ap = pop(T, Q('S025', 'sent'), .4); if (ap > 0) { const [x, y] = tourPos(k); c.save(); c.translate(x, y + 30); c.scale(ap, ap); lunik(c, 0, 0, .34, { capHat: 1, noCCCP: 1 }); rect(c, 30, -40, 50, 40, '#8a5f3b', 3, 4); rect(c, 38, -32, 14, 10, '#e2b13c', 0); rect(c, 58, -24, 14, 10, '#7fa04a', 0); c.restore(); }
  } }),
  cams: [[118.7, 960, 540, 1.0], [Q('S025', 'tour', 0, .2), mapXY('moscow')[0], mapXY('moscow')[1], 1.6, .8]], push: .01,
  out: { type: 'push', d: .8, win: { x: mapXY('moscow')[0] - 100, y: mapXY('moscow')[1] - 60, w: 200, h: 120 } } });
SFX.push({ n: 'pop', t: Q('S025', 'sent'), g: -16 }, ...[0, 1, 2, 3, 4, 5].map(i => ({ n: 'tick', t: Q('S025', 'world', 0, -.3) + i * .32, g: -24 })));
