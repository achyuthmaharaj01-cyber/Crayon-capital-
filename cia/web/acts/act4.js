// ---------- Act 4 (7:52–10:00, S099–S128): the salvage yard, the roof, inside the nose, the seal. STORYBOARD §D Act 4 ----------
const YT = { x: 330, y: 1000, s: .75 }; // the truck in the yard; the crate is x 375..945, roof y ~745
const yardTruck = (c, T, st, o = {}) => flatbed(c, YT.x, YT.y, YT.s, { t: T.t, state: st || 'tarped', ...o });
const roofMen = (c, T, xs, o = {}) => xs.forEach((x, i) => person(c, { ...(i ? CAST.spec3 : CAST.spec4), hold: null, arms: {}, x, y: 745, s: .62, t: T.t, shadow: false, ...o }));
function cat(c, x, y, s, t, flip) { c.save(); c.translate(x, y); c.scale(s * (flip ? -1 : 1), s); ell(c, 0, -34, 50, 24, '#8a8d96', LW); ln(c, -48, -40, -80, -80 + Math.sin(t * 5) * 8, 7, '#8a8d96'); ln(c, -26, -14, -26, 0, 5); ln(c, 24, -14, 24, 0, 5); circ(c, 52, -58, 24, '#8a8d96', LW); poly(c, [[38, -74], [44, -98], [54, -78]], '#8a8d96', 3); poly(c, [[52, -78], [62, -98], [68, -72]], '#8a8d96', 3); circ(c, 58, -60, 3, INK, 0); c.restore(); }

// ===== a4_01 by early evening a Soviet moon rocket was in American hands
const trk1 = t => lerp(-1100, 700, ease(clamp((t - 472.1) / 3.4)));
shot({ key: 'a4_01_hands', at: Q('S099', 'by', 0, -.05), set: (c, T) => setSkyline(c, T, { cast: (c, T) => { const x = trk1(T.t), nb = T.at(Q('S099', 'rocket'), .8); flatbed(c, x, 1020, .55, { t: T.t, moving: true, roll: T.t * 4, state: 'tarped', lights: true, driver: CAST.newdriver });
    c.save(); c.translate(x + (60 + 600) * .55, 1020 - 340 * .55); c.globalAlpha = nb; c.beginPath(); c.moveTo(-50, 0); c.quadraticCurveTo(-30, -70, 40, -60); c.quadraticCurveTo(80, -40, 70, 0); c.closePath(); ink(c, '#6b6a3e', 3); for (const wx of [20, 40, 60]) circ(c, wx, -34, 4, 'rgba(0,0,0,.25)', 0); c.restore(); } }),
  cams: [[472.1, 960, 640, 1.0], [Q('S099', 'hands', 0, -.2), trk1(475.0) + 300, 900, 1.6, 1.0]], push: .006, overlay: (c, T) => placeCard(c, 'Early evening', fade(T, Q('S099', 'early'), .4)),
  out: { type: 'match', d: .8, a: MOON_SKY, b: [1510, 330, 140], size: 360 } });
SFX.push({ n: 'whoosh1', t: Q('S100', 'and', 0, -.3), g: -18 });

// ===== a4_02 no one on the Soviet side knew it was missing: the checker asleep
shot({ key: 'a4_02_missing', at: Q('S100', 'and', 0, -.05), set: (c, T) => setHotelRoom(c, T, { h: 10, m: 40, bulbOff: true, cast: (c, T) => {
    moonDisc(c, 1510, 330, 70, { glow: false }); c.save(); c.translate(700, 600); c.rotate(-Math.PI / 2); person(c, { ...CAST.checkerPyjama, x: 0, y: 0, s: 1.0, t: T.t, shadow: false, arms: { l: [.1, .1], r: [.1, .1] } }); c.restore(); rect(c, 470, 598, 480, 112, '#7a7d86', 3.4, 12);
    c.save(); c.translate(1150, 690); circ(c, -22, 0, 12, null, 3); circ(c, 22, 0, 12, null, 3); ln(c, -10, 0, 10, 0, 2.6); c.restore(); rect(c, 1090, 640, 70, 40, '#8a5f3b', 2.6, 3); rect(c, 1098, 646, 54, 28, '#f4f2ea', 1.6);
    const z = T.at(Q('S100', 'missing'), 1.4); if (z > 0) { c.save(); c.globalAlpha = 1 - z; hand(c, 'z', 400 - z * 20, 500 - z * 90, 80, '#fbf8ef', { stroke: 5, strokeCol: 'rgba(22,16,22,.8)' }); c.restore(); } } }),
  cams: [[476.1, 700, 620, 1.2], [Q('S100', 'missing', 0, -.1), 1150, 700, 1.8, .8]], push: .006, out: { type: 'push', d: .8, win: { x: 1360, y: 230, w: 300, h: 340 } } });
SFX.push({ n: 'sadhorn', t: Q('S100', 'missing', 0, .2), g: -28, len: 1 });

// ===== a4_03 the truck is driven to a yard surrounded by a 10-foot solid wooden fence
const trk3 = t => lerp(-800, 520, ease(clamp((t - 479.1) / 2.6)));
shot({ key: 'a4_03_fence', at: Q('S101', 'the', 0, -.05), set: (c, T) => setSalvage(c, T, { v: 'dusk_gate', gate: ease(T.at(Q('S101', 'yard'), .8)), cast: (c, T) => {
    flatbed(c, trk3(T.t), 1000, .75, { t: T.t, moving: true, roll: T.t * 4, state: 'tarped', lights: true, driver: CAST.newdriver });
    const d = T.at(Q('S101', '10'), .5); if (d > 0) { c.save(); c.globalAlpha = d; ln(c, 1040, 360, 1040, 780, 4, '#fbf8ef'); ln(c, 1020, 360, 1060, 360, 4, '#fbf8ef'); ln(c, 1020, 780, 1060, 780, 4, '#fbf8ef'); hand(c, '10 ft', 960, 570, 60, '#fbf8ef', { stroke: 6, strokeCol: 'rgba(22,16,22,.8)', rot: -.06 }); c.restore(); person(c, { ...extra(130), x: 1100, y: 800, s: .5, t: T.t, shadow: false }); } } }),
  cams: [[479.1, 960, 560, 1.0], [Q('S101', '10', 0, -.1), 1050, 570, 1.5, .8], [Q('S101', 'fence', 0, -.2), 1100, 570, 1.7, .7]], push: .006, out: { type: 'push', d: .8, win: GATE } });

// ===== a4_04 Finer described it as a salvage yard rented for the night
shot({ key: 'a4_04_rented', at: Q('S102', 'feiner', 0, -.05), set: (c, T) => setSalvage(c, T, { v: 'night', gate: .5, strip: ease(T.at(Q('S102', 'rented'), .4)), cast: (c, T) => yardTruck(c, T, 'tarped') }),
  cams: [[484.2, 960, 560, 1.0], [Q('S102', 'salvage', 0, -.1), 1700, 860, 1.6, .7], [Q('S102', 'rented', 0, -.2), SIGN_RENT[0], SIGN_RENT[1] + 20, 2.2, .7]], push: .006, overlay: tagOv('finer', 'feiner', 'S102'), out: { type: 'dissolve', d: .7 } });
SFX.push({ n: 'paper', t: Q('S102', 'rented', 0, .2), g: -14, len: .4 });

// ===== a4_05 (sepia) Silveti: it belonged to his brother-in-law
shot({ key: 'a4_05_brotherinlaw', at: Q('S103', 'silvetti', 0, -.05), set: (c, T) => setSalvage(c, T, { v: 'dusk_gate', gate: .4, cast: (c, T) => {
    const w = pop(T, Q('S103', 'brother', 0, .2), .3) * (1 - T.at(Q('S103', 'brother', 0, 1.2), .3)); person(c, { ...CAST.silveti, x: 860, y: 1030, s: 1.5, t: T.t, expr: 'smug', arms: { l: [.3, .15], r: [-.9, .2, 70] } }); person(c, { ...CAST.brotherinlaw, x: 1060, y: 1030, s: 1.45, t: T.t, arms: { l: [.3, .1], r: [.2 + 2.2 * w, .1] } });
    callout(c, 'brother-in-law?', 1060, 560, 1260, 360, pop(T, Q('S103', 'brother'), .4), -30); } }),
  cams: [[487.7, 960, 780, 1.25], [Q('S103', 'brother', 0, -.1), 1060, 760, 1.6, .7]], push: .006, overlay: (c, T) => { sepia(c, fade(T, Q('S103', 'silvetti'), .4)); hedgeTag(c, 'silveti', fade(T, Q('S103', 'silvetti'), .4), T.t); }, out: { type: 'dissolve', d: .7 } });

// ===== a4_06 7:30 p.m.: the four specialists arrive
const SPEC4 = [['finer', 1080], ['spec2', 1220], ['spec3', 1360], ['spec4', 1500]];
shot({ key: 'a4_06_730', at: Q('S104', 'at', 0, -.05), set: (c, T) => setSalvage(c, T, { v: 'night', gate: .6, h: 7, m: 30, cast: (c, T) => { yardTruck(c, T, 'tarped');
    SPEC4.forEach(([k, fx], i) => { const p = ease(T.at(Q('S104', 'four', 0, i * .3), 1.2)); person(c, { ...CAST[k], hold: null, arms: {}, x: lerp(1420, fx - 200 + i * 20, p), y: lerp(790, 1030, p), s: lerp(.7, 1.1, p), t: T.t, flip: 1, legs: p < 1 ? 'walk' : 'stand', walk: T.t * 6 + i, expr: 'neutral' }); }); } }),
  cams: [[491.1, 380, 470, 2.2], [Q('S104', 'four', 0, -.2), 1100, 760, 1.5, .9]], push: .006, overlay: (c, T) => placeCard(c, '7:30 p.m.', fade(T, Q('S104', '7'), .4)), out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'tick', t: Q('S104', '7'), g: -16, len: .3 });

// ===== a4_07 a two-man team was already there: security and radios
shot({ key: 'a4_07_radios', at: Q('S105', 'a', 0, -.05), set: (c, T) => setSalvage(c, T, { v: 'night', gate: .4, dial: T.t > Q('S105', 'radios'), cast: (c, T) => { yardTruck(c, T, 'tarped'); const nd = Math.sin(clamp((T.t - Q('S105', 'security')) / .6) * Math.PI);
    person(c, { ...CAST.radio1, x: 240, y: 770, s: .95, t: T.t, legs: 'sit', sitLeg: 20, arms: { l: [.8, .2], r: [.8, .2] }, headDy: 0 }); rect(c, 120, 700, 260, 14, '#6b4a2e', 3, 3);
    person(c, { ...CAST.radio2, x: 1350, y: 880, s: .9, t: T.t, flip: 1, hold: HOLD.walkie, arms: { r: [.9, .2] }, headDy: nd * 6 }); } }),
  cams: [[494.9, 800, 700, 1.2], [Q('S105', 'radios', 0, -.2), 220, 690, 2.2, .7]], push: .006, out: { type: 'whip', d: .45, dir: -1 } });

// ===== a4_08 before anyone touched the crate (Dean taps Finer's arm down)
const ringX = { spec4: 430, spec3: 560, finer: 700, dean: 830, spec2: 960 };
const ring = (c, T, o = {}) => { for (const [k, x] of Object.entries(ringX)) { const base = k === 'dean' ? CAST.dean : CAST[k]; person(c, { ...base, hold: null, arms: {}, x, y: 1040, s: 1.15, t: T.t, expr: 'neutral', ...(o[k] || {}) }); } };
shot({ key: 'a4_08_handsoff', at: Q('S106', 'before', 0, -.05), set: (c, T) => setSalvage(c, T, { v: 'night', gate: .3, h: 7, m: 40, cast: (c, T) => { yardTruck(c, T, 'tarped'); const rc = T.at(Q('S106', 'touched'), .6) * (1 - T.at(Q('S106', 'crate'), .25)), tp = T.at(Q('S106', 'crate'), .25);
    ring(c, T, { finer: { arms: { r: [2.2 * rc + .2, .1] }, look: -1, lean: -.05 * rc }, dean: { arms: { l: [1.7 * tp * (1 - T.at(Q('S106', 'crate', 0, .8), .3)) + .2, .1] } } }); } }),
  cams: [[499.3, 700, 800, 1.3], [Q('S106', 'crate', 0, -.1), 680, 790, 1.45, .6]], push: .006, out: { type: 'dissolve', d: .9 } });

// ===== a4_09 half an hour later: 8:00, spec2 asleep on a tyre; Dean at the knothole
shot({ key: 'a4_09_halfhour', at: Q('S106', 'half', 0, -.05), set: (c, T) => { const dk = ease(T.at(Q('S106', 'followed', 0, -.9), .9)); setSalvage(c, T, { v: 'night', gate: .3, h: 8, m: 0, cast: (c, T) => { yardTruck(c, T, 'tarped');
    for (const [k, x] of [['spec4', 430], ['spec3', 560], ['finer', 700]]) person(c, { ...CAST[k], hold: null, arms: {}, x, y: 1040, s: 1.15, t: T.t }); person(c, { ...CAST.spec2, hold: null, arms: {}, x: 1530, y: 1000, s: 1.1, t: T.t, legs: 'sit', sitLeg: 50, lean: .2, expr: 'sad', headDy: 14 });
    const sz = T.at(Q('S106', 'half', 0, .6), 1.5); c.save(); c.globalAlpha = Math.sin(sz * Math.PI); hand(c, 'z', 1580, 700 - sz * 60, 60, '#fbf8ef', { stroke: 4, strokeCol: 'rgba(22,16,22,.8)' }); c.restore();
    person(c, { ...CAST.dean, x: lerp(830, 1100, dk), y: lerp(1040, 790, dk), s: lerp(1.15, .88, dk), t: T.t, legs: dk > 0 && dk < 1 ? 'walk' : 'stand', walk: T.t * 6, hold: null, arms: { r: [1.0 * dk, .1] }, lean: .05 * dk, expr: 'neutral' }); } }); },
  cams: [[502.2, 380, 470, 2.2], [Q('S106', 'half', 0, .8), 900, 780, 1.0, 1.0], [Q('S106', 'followed', 0, -.1), 1100, 570, 2.4, .6]], push: .006, overlay: (c, T) => placeCard(c, '8:00 p.m.', fade(T, Q('S106', 'half'), .4) * (1 - fade(T, Q('S106', 'followed'), .3))), out: { type: 'whip', d: .45, dir: 1 } });

// ===== a4_10 they climbed onto the roof
const climb = (T, i) => ease(T.at(Q('S107', 'climbed', 0, i * .25), 1.2));
shot({ key: 'a4_10_climb', at: Q('S107', 'then', 0, -.05), set: (c, T) => setSalvage(c, T, { v: 'night', gate: .3, cast: (c, T) => { yardTruck(c, T, 'tarped');
    [[430, CAST.spec4], [880, CAST.spec3]].forEach(([lx, who], i) => { ln(c, lx - 20, 1010, lx + 60, 740, 8); ln(c, lx + 30, 1010, lx + 110, 740, 8); for (let r = 0; r < 6; r++) ln(c, lx - 14 + r * 14 * 0 + (r * 12), 1000 - r * 44, lx + 40 + r * 12, 1000 - r * 44, 5); const p = climb(T, i); person(c, { ...who, hold: null, arms: { l: [2.4, .1], r: [2.4, .1] }, x: lerp(lx - 60, lx + 70, p), y: lerp(1040, 760, p), s: lerp(.95, .62, p), t: T.t, legs: 'walk', walk: T.t * 8, flip: i, shadow: false }); }); } }),
  cams: [[505.5, 660, 800, 1.2], [Q('S107', 'roof', 0, -.2), 660, 720, 1.6, .7]], push: .006, out: { type: 'match', d: .7, a: [660, 740, 420], b: [960, 510, 800], size: 700 } });
SFX.push({ n: 'tick', t: Q('S107', 'climbed'), g: -20, len: .3 });

// ===== a4_11 two-inch boards held down with five-inch spikes
shot({ key: 'a4_11_spikes', at: Q('S107', 'two', 0, -.05), set: (c, T) => setRoof(c, T, { lift: ease(T.at(Q('S107', 'boards'), .8)), cast: (c, T) => {
    const lb = pop(T, Q('S107', 'boards', 0, .1), .4); if (lb > 0) { c.save(); c.globalAlpha = lb; ln(c, 1600, 430, 1600, 470, 3, '#fbf8ef'); hand(c, '2 in.', 1660, 450, 54, '#fbf8ef', { stroke: 6, strokeCol: 'rgba(22,16,22,.8)' }); c.restore(); }
    const sp = ease(T.at(Q('S107', 'spikes', 0, -.2), 1.2)); if (sp > 0) { c.save(); c.translate(960, 560); ln(c, 0, 0, 0, -330 * sp, 12, '#6a6e78'); ln(c, 0, 0, 0, -330 * sp, 5, '#a9acb4'); circ(c, 0, 0, 18, '#4a4e58', 3.4); c.restore(); if (sp > .8) hand(c, '5 in.', 1080, 330, 70, '#ffd98a', { stroke: 6, strokeCol: 'rgba(22,16,22,.8)', rot: -.05 }); } } }),
  cams: [[508.8, 960, 520, 1.5], [Q('S107', 'spikes', 0, -.2), 960, 420, 2.2, .8]], push: .006, out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'whistle', t: Q('S107', 'spikes'), g: -24, len: .8 });

// ===== a4_12 partway through, the street lamps came on
const lampK = T => ease(T.at(Q('S108', 'came'), .6));
shot({ key: 'a4_12_lamps', at: Q('S108', 'partway', 0, -.05), set: (c, T) => setSalvage(c, T, { v: 'night', gate: .3, lamps: lampK(T), cast: (c, T) => { yardTruck(c, T, 'roof_open'); const fz = T.t > Q('S109', 'froze');
    person(c, { ...CAST.spec4, hold: null, x: 560, y: 745, s: .62, t: fz ? 0 : T.t, shadow: false, arms: { l: [fz ? 2.7 : 1.8, .1], r: [fz ? 2.7 : 1.8, .1] } }); person(c, { ...CAST.spec3, hold: null, arms: {}, x: 760, y: 745, s: .62, t: fz ? 0 : T.t, shadow: false, expr: fz ? 'shock' : 'neutral' });
    if (fz) rect(c, 520, 560, 80, 12, '#c9a66b', 2.6, 2); } }),
  cams: [[512.3, 700, 560, 1.0], [Q('S108', 'lamps', 0, -.1), 866, 94, 2.0, .6], [Q('S108', 'came', 0, .2), 800, 300, 1.3, .7], [Q('S109', 'froze', 0, -.1), 660, 600, 1.7, .6]], push: .006,
  out: { type: 'match', d: .7, a: [866, 94, 40], b: [900, 589, 200], size: 220 } });
SFX.push({ n: 'bell', t: Q('S108', 'came'), g: -16, len: .8 });

// ===== a4_13 a few seconds: it looked like an ambush. But no one came (a cat strolls by)
shot({ key: 'a4_13_ambush', at: Q('S110', 'for', 0, -.05), set: (c, T) => setSalvage(c, T, { v: 'lamps_on', gate: .5, cast: (c, T) => { yardTruck(c, T, 'roof_open'); const t = T.t, sw = T.at(Q('S110', 'seconds'), .4), am = T.at(Q('S110', 'ambush'), 1.2);
    person(c, { ...CAST.finer, x: 900, y: 1060, s: 1.9, t, expr: 'worried', sweat: sw > .3, look: Math.sin(t * 7), lookY: -.4, arms: {} }); if (am > 0 && am < 1) for (let i = 0; i < 3; i++) { c.save(); c.globalAlpha = Math.sin(am * Math.PI) * .6; c.fillStyle = '#05040a'; c.translate(lerp(0, 1300, am) + i * 140, 560); c.beginPath(); c.ellipse(0, 0, 40, 90, 0, 0, TAU); c.fill(); c.restore(); }
    const ct = T.at(Q('S111', 'came'), 2.2); if (ct > 0 && ct < 1) cat(c, lerp(1100, 1800, ct), 800, .8, t, 0); } }),
  cams: [[517.6, 900, 700, 1.8], [Q('S111', 'no', 0, -.1), 1400, 650, 1.4, .7]], push: .006, out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'whoosh1', t: Q('S110', 'ambush'), g: -22 });

// ===== a4_14 just the city's lights coming on for the night
shot({ key: 'a4_14_citylights', at: Q('S112', 'it', 0, -.05), set: (c, T) => setStreetMx(c, T, { v: 'lights_on', lampsOff: T.t < 523.2, litP: clamp((T.t - 522) / 2.4) * .6, cast: (c, T) => { rect(c, 880, 1000, 200, 26, '#7a5a3a', 2.6, 2); glow(c, 980, 1010, 90, SODIUM, .5); } }),
  cams: [[522.0, 960, 560, .95], [525.0, 960, 500, 1.1, 3.0]], push: .004, out: { type: 'match', d: .7, a: [1115, 347, 60], b: [660, 735, 60], size: 220 } });

// ===== a4_15 two men lower themselves into the nose of the rocket
shot({ key: 'a4_15_nose', at: Q('S113', 'two', 0, -.05), set: (c, T) => setSalvage(c, T, { v: 'night', gate: .3, cast: (c, T) => { yardTruck(c, T, 'roof_open'); c.save(); c.beginPath(); c.rect(300, 400, 1000, 352); c.clip(); const lw = ease(T.at(Q('S113', 'lowered'), 1.4));
    poly(c, [[600, 800], [640, 720], [680, 800]], '#c9ccd2', 3); [[560, CAST.finer], [740, CAST.spec2]].forEach(([x, p], i) => person(c, { ...p, hold: null, arms: { l: [2.6, .1], r: [2.6, .1] }, x, y: lerp(700, 940, lw), s: .62, t: T.t, shadow: false })); c.restore(); } }),
  cams: [[525.3, 660, 700, 1.6], [Q('S113', 'nose', 0, -.1), 640, 745, 2.2, .7]], push: .006, out: { type: 'whip', d: .45, dir: -1 } });

// ===== a4_16 shoes off so they wouldn't scuff the metal
shot({ key: 'a4_16_shoes', at: Q('S114', 'they', 0, -.05), set: (c, T) => setRoof(c, T, { cast: (c, T) => {
    rect(c, 1200, 400, 200, 200, '#08070c', 3.4, 6); const sh = T.at(Q('S114', 'shoes'), .6); const shoe = (x, y, col) => { ell(c, x, y, 50, 22, col, 3.4); poly(c, [[x - 20, y - 16], [x + 10, y - 40], [x + 40, y - 10]], col, 3); };
    if (sh > 0) { c.save(); c.globalAlpha = sh; shoe(560, 360 + (1 - sh) * -60, '#3a2e26'); shoe(660, 380, '#3a2e26'); shoe(560, 500, '#5a3d26'); shoe(660, 520, '#5a3d26'); c.restore(); }
    const sc = T.at(Q('S114', 'scuff'), .6), mt = T.at(Q('S114', 'metal'), .8); if (sc > 0) { c.save(); c.translate(1300, lerp(160, 470, ease(mt * .7 + sc * .3))); for (const dx of [-36, 36]) { rect(c, dx - 24, -50, 48, 130, '#efe9dc', 3, 20); } circ(c, 36 - 10, 78, 12, '#e9bd92', 2.4); ln(c, 36 - 22, 60, 36 + 2, 60, 2, '#cfc9b8'); c.restore(); } } }),
  cams: [[528.5, 960, 540, 1.4], [Q('S114', 'shoes', 0, -.1), 610, 440, 2.2, .6], [Q('S114', 'metal', 0, -.2), 1300, 470, 2.4, .7]], push: .006, out: { type: 'push', d: .7, win: { x: 1200, y: 400, w: 200, h: 200 } } });

// ===== a4_17 photographing the payload sphere and every marking
shot({ key: 'a4_17_payload', at: Q('S114', 'began', 0, -.05), set: (c, T) => setInside(c, T, { v: 'flash', cast: (c, T) => {
    person(c, { ...CAST.finer, x: 420, y: 1070, s: 1.5, t: T.t, hold: HOLD.camera, arms: { l: [-.05, .25], r: [-.05, .25] }, expr: 'neutral' }); person(c, { ...CAST.spec2, hold: null, arms: {}, x: 1000, y: 1090, s: 1.4, t: T.t, expr: 'neutral' });
    chalkCircle(c, 1630, 545, 190, 70, T.at(Q('S114', 'marking'), .6), { col: '#ff6a5a', w: 6 }); callout(c, 'payload sphere', 1020, 220, 1380, 140, pop(T, Q('S114', 'payload'), .4), -30);
    for (const w of ['photographing', 'payload', 'find']) flashPop(c, 600, 640, T.at(Q('S114', w), .35), 260); } }),
  cams: [[531.5, 1000, 540, 1.0], [Q('S114', 'payload', 0, -.1), SPHERE[0], SPHERE[1], 2.0, .6], [Q('S114', 'marking', 0, -.2), 1630, 540, 2.2, .6]], push: .006, out: { type: 'match', d: .7, a: [1020, 400, 380], b: [1650, 180, 140], size: 380 } });
SFX.push(...['photographing', 'payload', 'find'].map(w => ({ n: 'flash', t: Q('S114', w), g: -12 })));

// ===== a4_18 (according to Maysh) a tarp stretched over the open roof
shot({ key: 'a4_18_tarp', at: Q('S115', 'according', 0, -.05), set: (c, T) => setSalvage(c, T, { v: 'night', gate: .3, cast: (c, T) => { yardTruck(c, T, T.t > Q('S115', 'tarp') ? 'roof_open_tarp' : 'roof_open'); [[1100, CAST.spec3], [1240, CAST.spec4]].forEach(([x, p]) => person(c, { ...p, hold: null, arms: {}, x, y: 1040, s: 1.1, t: T.t })); } }),
  cams: [[536.2, 1650, 220, 1.3], [Q('S115', 'tarp', 0, -.1), 660, 660, 1.6, 1.0], [Q('S115', 'roof', 0, -.1), 660, 700, 1.7, .6]], push: .006, overlay: tagOv('maysh', 'maich', 'S115'), out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'whoosh3', t: Q('S115', 'tarp'), g: -16 });

// ===== a4_19 so the camera flashes wouldn't light up the sky
shot({ key: 'a4_19_sky', at: Q('S115', 'camera', 0, -.05), set: (c, T) => setSalvage(c, T, { v: 'night', gate: .3, cast: (c, T) => { const f = T.t > Q('S115', 'flashes') ? Math.max(0, Math.sin((T.t - Q('S115', 'flashes')) * 9)) : 0; yardTruck(c, T, 'roof_open_tarp', { flash: f }); } }),
  cams: [[539.78, 660, 700, 1.0], [Q('S115', 'sky', 0, -.1), 960, 220, 1.0, 1.0]], push: .004, out: { type: 'match', d: .7, a: [660, 640, 240], b: [1300, 820, 240], size: 300 } });
SFX.push({ n: 'flash', t: Q('S115', 'flashes'), g: -22 }, { n: 'flash', t: Q('S115', 'flashes', 0, .7), g: -22 });

// ===== a4_20 to make sure the camera was working: the test roll
shot({ key: 'a4_20_testroll', at: Q('S116', 'to', 0, -.05), set: (c, T) => setSalvage(c, T, { v: 'night', gate: .3, cast: (c, T) => { yardTruck(c, T, 'roof_open_tarp'); const t = T.t;
    person(c, { ...CAST.spec3, x: 700, y: 1070, s: 1.7, t, hold: HOLD.camera, arms: { l: [-.05, .25], r: [-.05, .25] }, expr: 'neutral' }); rect(c, 1200, 860, 220, 200, '#8a5f3b', LW, 4); c.save(); c.translate(1300, 820); ell(c, 0, 0, 120, 30, '#c9ccd2', LW); rect(c, -120, 0, 240, 100, '#9fa6b2', LW, 6); ell(c, 0, 0, 120, 30, '#d9dde3', 2.6); sign(c, 'TEST ROLL', 0, 56, 30, INK, { maxW: 220 }); c.restore();
    c.save(); c.translate(870, 830); c.rotate(t * 6); ln(c, 0, 0, 30, 0, 6, '#c9ccd2'); circ(c, 32, 0, 8, '#c9ccd2', 2.4); c.restore(); } }),
  cams: [[542.4, 900, 780, 1.6], [Q('S116', 'test', 0, -.1), 1300, 830, 2.3, .7]], push: .006, out: { type: 'whip', d: .45, dir: 1 } });

// ===== a4_21 rushed out by car to be developed
const car4 = t => lerp(-300, 1300, ease(clamp((t - 545.0) / 2.8)));
shot({ key: 'a4_21_race', at: Q('S116', 'rushed', 0, -.05), set: (c, T) => setStreetMx(c, T, { v: 'race', lampsOff: false, cast: (c, T) => {
    rect(c, 1500, 330, 380, 470, '#d9c7a6', LW); rect(c, 1480, 310, 420, 30, '#a9a49a', LW, 3); for (let r = 0; r < 2; r++) for (let k = 0; k < 3; k++) rect(c, 1540 + k * 110, 380 + r * 150, 70, 100, '#f2c96e', 3.4, 3); glow(c, 1690, 480, 360, P.glow, .35); rect(c, 1640, 640, 100, 160, '#3a2e26', LW, 4);
    const x = car4(T.t); for (let i = 0; i < 5; i++) ln(c, x - 300 - i * 40, 880 + i * 12, x - 120, 880 + i * 12, 4, 'rgba(255,255,255,.5)'); sedan(c, x, 960, .8, '#232226', { lights: true }); for (let i = 0; i < 4; i++) { c.save(); c.globalAlpha = .5 - i * .1; circ(c, x - 260 - i * 50, 980 - i * 6, 30 + i * 10, '#c9bfa0', 0); c.restore(); } } }),
  cams: [[545.0, 300, 820, 1.3], [Q('S116', 'car', 0, -.1), 800, 840, 1.5, .8], [546.6, 1400, 700, 1.3, 1.0]], push: .004, drift: 0, out: { type: 'push', d: .7, win: { x: 1580, y: 470, w: 200, h: 160 } } });
SFX.push({ n: 'whoosh2', t: Q('S116', 'rushed'), g: -10 }, { n: 'horn', t: Q('S116', 'car'), g: -22, len: .4 });

// ===== a4_22 (according to Maysh) the Embassy darkroom: it came back good
shot({ key: 'a4_22_darkroom', at: Q('S117', 'according', 0, -.05), set: (c, T) => setDarkroom(c, T, { cast: (c, T) => {
    const gd = ease(T.at(Q('S117', 'good'), .9)); person(c, { ...extra(140), x: 560, y: 1000, s: 1.2, t: T.t, expr: 'neutral', arms: { l: [.8, .2], r: [lerp(.8, 2.4, gd), .1] }, hold: (c, hl, hr) => { if (gd > .5) { c.save(); c.translate(hr[0], hr[1] - 16); rect(c, -8, -4, 16, 26, '#e9bd92', 2.4, 6); rect(c, -6, -22, 10, 22, '#e9bd92', 2.4, 5); c.restore(); } } });
    c.save(); c.translate(1000 - 640 + 480, 612); const pr = ease(T.at(Q('S117', 'good', 0, -.4), 1.4)); c.beginPath(); c.rect(-90, -170, 180, 190); c.clip(); c.translate(0, (1 - pr) * 140); rect(c, -80, -150, 160, 150, '#d9d4c8', 2.6, 2); lunik(c, 0, -10, .3, { noCCCP: 1 }); c.restore(); } }),
  cams: [[547.6, 700, 600, 1.0], [Q('S117', 'embassy', 0, -.4), DR_SEAL[0], DR_SEAL[1], 2.0, .6], [Q('S117', 'good', 0, -.3), 480, 640, 2.2, .7]], push: .006, overlay: tagOv('maysh', 'maich', 'S117'), out: { type: 'dissolve', d: .8 } });
SFX.push({ n: 'ding', t: Q('S117', 'good'), g: -16 });

// ===== a4_23 at the other end: the base cap, two men with wrenches
shot({ key: 'a4_23_basecap', at: Q('S118', 'at', 0, -.05), set: (c, T) => setInside(c, T, { v: 'base', cast: (c, T) => { const t = T.t, tw = Math.sin(t * 5) * (t > Q('S118', 'men') ? 1 : 0);
    person(c, { ...CAST.spec4, x: 200, y: 1080, s: 1.4, t, hold: HOLD.wrench, arms: { r: [1.0 + tw * .2, .1] }, expr: 'neutral' }); person(c, { ...CAST.spec3, hold: HOLD.wrench, x: 1130, y: 1080, s: 1.4, t, flip: 1, arms: { r: [1.0 + tw * .2, .1] }, expr: 'neutral' }); } }),
  cams: [[552.8, 960, 640, 1.2], [Q('S118', 'base', 0, -.1), BASE_RING[0], BASE_RING[1], 1.8, .6]], push: .006, out: { type: 'match', d: .7, a: [760, 560, 300], b: [960, 700, 300], size: 400 } });

// ===== a4_24 held on by about 130 bolts
shot({ key: 'a4_24_130bolts', at: Q('S118', 'held', 0, -.05), set: (c, T) => setInside(c, T, { v: 'base', noRing: 1, cast: (c, T) => {
    const n = Math.floor(clamp((T.t - 556.4) / 1.2) * 130); ell(c, 960, 700, 150, 40, '#8a8d96', LW); rect(c, 810, 700, 300, 150, '#6a6e78', LW, 20); ell(c, 960, 700, 130, 28, '#08070c', 3); for (let i = 0; i < Math.min(n, 40); i++) circ(c, 880 + (i * 37) % 160, 706 + (i % 3) * 4, 6, '#c9ccd2', 2);
    for (let i = 0; i < 5; i++) { const k = ((T.t * 5 + i / 5) % 1); if (n > 0 && n < 130) { circ(c, 960 + Math.sin(i * 3) * 60, 300 + k * 400, 8, '#c9ccd2', 2.6); } }
    rect(c, 1220, 520, 280, 110, '#2a2a30', LW, 8); rect(c, 1240, 540, 240, 70, '#d9d4c8', 2.6, 3); sign(c, '≈' + n, 1360, 576, 52, INK); } }),
  cams: [[556.0, 1000, 640, 1.9]], push: .006, overlay: (c, T) => { const k = pop(T, Q('S118', '130'), .4); if (k > 0) { c.save(); c.globalAlpha = k; hand(c, '≈ 130 bolts', 960, 130, 70, '#fbf8ef', { stroke: 6, strokeCol: 'rgba(22,16,22,.8)' }); c.restore(); } }, out: { type: 'match', d: .7, a: [960, 700, 300], b: [700, 700, 300], size: 400 } });
for (let i = 0; i < 6; i++) SFX.push({ n: 'coin', t: 556.5 + i * .2, g: -22 });

// ===== a4_25 the engine was gone; mounting brackets, fuel and oxidizer tanks remained
shot({ key: 'a4_25_tanks', at: Q('S119', 'the', 0, -.05), set: (c, T) => setBlueprint(c, T, { cast: (c, T) => {
    c.save(); c.strokeStyle = BPW; c.lineWidth = 2.6; c.beginPath(); c.ellipse(700, 700, 150, 50, 0, 0, TAU); c.stroke(); for (let i = 0; i < 12; i++) { c.beginPath(); c.arc(700 + Math.cos(i / 12 * TAU) * 130, 700 + Math.sin(i / 12 * TAU) * 40, 4, 0, TAU); c.stroke(); }
    c.setLineDash([10, 8]); c.strokeRect(540, 330, 320, 260); c.beginPath(); c.arc(700, 460, 60, 0, TAU); c.stroke(); c.setLineDash([]); c.restore();
    const g = pop(T, Q('S119', 'gone'), .4); if (g > 0) { c.save(); c.globalAlpha = g; hand(c, 'gone', 700, 280, 60, BPW, { shadow: false }); c.restore(); }
    const br = T.at(Q('S119', 'brackets'), .5); for (const [x, y] of [[540, 330], [860, 330], [540, 590], [860, 590]]) { c.save(); c.strokeStyle = br > 0 ? '#ffd98a' : BPW; c.lineWidth = br > 0 ? 7 : 3; c.beginPath(); c.moveTo(x + (x < 700 ? 40 : -40), y); c.lineTo(x, y); c.lineTo(x, y + (y < 460 ? 40 : -40)); c.stroke(); c.restore(); }
    for (const [x, t0, txt] of [[1160, 'fuel', 'FUEL'], [1440, 'oxidizer', 'OXIDIZER']]) { const k = T.at(Q('S119', t0), .5); if (k > 0) { c.save(); c.globalAlpha = k; c.strokeStyle = BPW; c.lineWidth = 3; c.beginPath(); c.roundRect(x - 90, 280, 180, 460, 80); c.stroke(); hand(c, txt, x, 510, 46, BPW, { shadow: false }); c.restore(); } } } }),
  cams: [[558.6, 700, 460, 1.8], [Q('S119', 'brackets', 0, -.2), 700, 460, 2.2, .6], [Q('S119', 'fuel', 0, -.2), 1300, 510, 1.6, .8]], push: .006, out: { type: 'whip', d: .45, dir: -1 } });
SFX.push({ n: 'pencil', t: Q('S119', 'engine'), g: -16, len: .6 });

// ===== a4_26 then they ran into a problem (Finer's worried face)
shot({ key: 'a4_26_problem', at: Q('S120', 'then', 0, -.05), set: (c, T) => setInside(c, T, { v: 'by_feel', dim: 1, cast: (c, T) => { const w = T.at(Q('S120', 'problem'), .4); person(c, { ...CAST.finer, x: 900, y: 1090, s: 1.3, t: T.t, expr: w > .3 ? 'worried' : 'neutral', sweat: w > .6, arms: { l: [2.0 * (1 - w) + .6, .1], r: [.5, .1] } }); } }),
  cams: [[565.2, 900, 760, 1.5], [Q('S120', 'problem', 0, -.1), 900, 760, 1.9, .6]], push: .006, out: { type: 'match', d: .6, a: [900, 758, 150], b: [1020, 400, 380], size: 380 } });

// ===== a4_27 the rod, the wire, the Soviet-stamped seal
shot({ key: 'a4_27_seal', at: Q('S121', 'the', 0, -.05), set: (c, T) => setInside(c, T, { v: 'flash', wire: T.at(Q('S121', 'wire'), 1.2), seal: T.t > Q('S121', 'stamped'), cast: (c, T) => callout(c, 'Soviet-stamped seal', 1020, 850, 1380, 740, pop(T, Q('S121', 'seal'), .4), -30) }),
  cams: [[567.4, 1020, 450, 1.2], [Q('S121', 'rod', 0, -.1), 1020, 700, 1.8, .8], [Q('S121', 'wire', 0, -.1), 1020, 770, 2.2, .6], [Q('S121', 'seal', 0, -.3), 1020, 880, 2.6, .6]], push: .006, out: { type: 'dissolve', d: .6 } });

// ===== a4_28 to free the sphere, the wire had to be cut: the cutter standoff
shot({ key: 'a4_28_mustcut', at: Q('S122', 'to', 0, -.05), set: (c, T) => setInside(c, T, { v: 'flash', wire: 1, seal: true, cast: (c, T) => { const op = T.at(Q('S122', 'free'), .5), lk = T.t > Q('S122', 'cut');
    person(c, { ...CAST.finer, x: 440, y: 1090, s: 1.35, t: T.t, expr: lk ? 'worried' : 'neutral', look: lk ? 1 : 0, hold: null, arms: { r: [1.1, .1] } }); person(c, { ...CAST.spec2, hold: null, x: 1600, y: 1090, s: 1.35, t: T.t, flip: 1, expr: lk ? 'worried' : 'neutral', look: lk ? -1 : 0, arms: {} });
    c.save(); c.translate(1020, 760); for (const sg of [-1, 1]) { c.save(); c.rotate(sg * lerp(.05, .5, op) * (lk ? 1 : 1)); rect(c, -8, -110, 16, 110, '#c8433a', 2.6, 4); poly(c, [[-8, 0], [8, 0], [sg * 14, 56], [0, 70]], '#a9acb4', 2.6); c.restore(); } circ(c, 0, 0, 7, '#4a4e58', 2.4); c.restore(); } }),
  cams: [[574.0, 1020, 700, 1.4], [Q('S122', 'cut', 0, -.1), 1020, 760, 2.0, .7]], push: .006, out: { type: 'dissolve', d: .7 } });

// ===== a4_29 a broken seal was exactly the kind of thing a checker would notice (a dotted hypothetical)
shot({ key: 'a4_29_notice', at: Q('S123', 'and', 0, -.05), set: (c, T) => setBlackStage(c, T, { cast: (c, T) => {
    rect(c, 560, 800, 800, 40, '#5a3d26', LW, 4); ln(c, 640, 840, 640, 1080, 8); ln(c, 1280, 840, 1280, 1080, 8); const b = T.at(Q('S123', 'broken'), .4); if (b > 0) { c.save(); c.globalAlpha = b; for (const sg of [-1, 1]) { c.save(); c.translate(960 + sg * 40, 790 + sg * 4); c.rotate(sg * .3); c.beginPath(); c.arc(0, 0, 36, sg > 0 ? -1.5 : 1.6, sg > 0 ? 1.6 : 4.7); c.closePath(); ink(c, '#a8433a', LW); c.restore(); } sign(c, 'CCCP', 950, 770, 14, '#f4e2c0'); c.restore(); }
    const k = easeOut(T.at(Q('S123', 'checker'), .8)), nt = T.at(Q('S123', 'notice'), .3); dotted(c, () => person(c, { ...CAST.checker, x: lerp(1600, 1180, k), y: 1060, s: 1.3, t: T.t, lean: -.12 * k, flip: 1, expr: nt > .3 ? 'think' : 'neutral', hold: (c, hl, hr) => { c.save(); c.translate(hr[0] - 20, hr[1] - 30); circ(c, 0, 0, 34, 'rgba(200,225,245,.3)', 4); ln(c, 24, 24, 60, 60, 8, '#5a3d26'); c.restore(); }, arms: { l: [.3, .15], r: [1.1, .2] } }), .65); } }),
  cams: [[577.0, 1100, 760, 1.2], [Q('S123', 'notice', 0, -.2), 1180, 620, 1.8, .8]], push: .006, out: { type: 'match', d: .7, a: [1000, 640, 160], b: [1020, 880, 76], size: 300 } });

// ===== a4_30 SNIP: they cut it (1.4 s punch)
shot({ key: 'a4_30_snip', at: Q('S124', 'they', 0, -.05), set: (c, T) => { const sn = T.at(Q('S124', 'cut'), .1), sh = sn > 0 ? Math.exp(-(T.t - Q('S124', 'cut')) * 9) * 10 : 0; c.save(); c.translate(Math.sin(T.t * 90) * sh, Math.cos(T.t * 80) * sh); setInside(c, T, { v: 'flash', wire: 1, seal: true, cast: (c, T) => { const cl = ease(sn), sp = T.at(Q('S124', 'cut', 0, .05), .3);
      c.save(); c.translate(1020, 760); for (const sg of [-1, 1]) { c.save(); c.rotate(sg * lerp(.5, .02, cl)); rect(c, -8, -110, 16, 110, '#c8433a', 2.6, 4); poly(c, [[-8, 0], [8, 0], [sg * 14, 56], [0, 70]], '#a9acb4', 2.6); c.restore(); } c.restore();
      if (sp > 0) { ln(c, 1020, 770, 1020 - 80 * sp, 700 - 30 * sp, 5, '#c9ccd2'); ln(c, 1020, 770, 1020 + 80 * sp, 700 - 30 * sp, 5, '#c9ccd2'); } } }); c.restore(); },
  cams: [[581.38, 1020, 790, 2.6]], push: .004, drift: 0, out: { type: 'whip', d: .4, dir: 1 } });
SFX.push({ n: 'hit', t: Q('S124', 'cut'), g: -6 });

// ===== a4_31 station officers had already said they could reproduce the seal, stamp and wire
shot({ key: 'a4_31_forgers', at: Q('S125', 'station', 0, -.05), set: (c, T) => setWorkbench(c, T, { cast: (c, T) => { [[1500, CAST.zamb], [1680, CAST.dean]].forEach(([x, p], i) => person(c, { ...p, hold: null, arms: {}, x, y: 1060, s: 1.2, t: T.t, flip: 1, expr: 'think' })); } }),
  cams: [[582.8, 1100, 620, 1.2], [Q('S125', 'plastic', 0, -.2), 420, 730, 2.2, .6], [Q('S125', 'stamp', 0, -.2), 700, 730, 2.2, .5], [Q('S125', 'wire', 0, -.2), 1000, 730, 2.4, .5]], push: .006, out: { type: 'match', d: .7, a: [700, 730, 120], b: [1425, 730, 120], size: 260 } });
SFX.push({ n: 'pencil', t: Q('S125', 'stamp'), g: -16, len: .6 });

// ===== a4_32 a duplicate seal delivered to the yard
shot({ key: 'a4_32_delivered', at: Q('S126', 'before', 0, -.05), set: (c, T) => setSalvage(c, T, { v: 'night', gate: .8, cast: (c, T) => { yardTruck(c, T, 'tarped'); const ps = ease(T.at(Q('S126', 'over'), .9)), yd = ease(T.at(Q('S126', 'yard'), .8));
    person(c, { ...extra(150), x: 1760, y: 860, s: .9, t: T.t, flip: 1, arms: { r: [1.6, .1] } }); person(c, { ...CAST.radio2, x: lerp(1250, 1100, yd), y: 880, s: .9, t: T.t, flip: 0, hold: null, arms: { l: [1.4, .1] } });
    const bx = lerp(1700, 1425, ps) - yd * 140, by = 730 + yd * 80; rect(c, bx - 40, by - 30, 80, 60, '#c9a66b', 3, 3); c.save(); c.globalAlpha = T.at(Q('S126', 'duplicate'), .5); circ(c, bx, by, 22, '#a8433a', 3); sign(c, 'DUPLICATE', bx, by + 52, 20, '#fbf8ef', { maxW: 120 }); c.restore(); } }),
  cams: [[588.3, 1400, 780, 1.3], [Q('S126', 'duplicate', 0, -.1), 1425, 740, 2.2, .6]], push: .006, out: { type: 'whip', d: .45, dir: 1 } });

// ===== a4_33 while they worked they found two couplings the Soviets forgot
shot({ key: 'a4_33_couplings', at: Q('S127', 'while', 0, -.05), set: (c, T) => setInside(c, T, { v: 'base', dim: 1, cast: (c, T) => { const k = T.at(Q('S127', 'found'), .6);
    for (const [x, y] of [[960, 900], [1060, 920]]) { circ(c, x, y, 34, '#c9a64a', LW); circ(c, x, y, 18, '#08070c', 3); } cone(c, 400, 760, 30, 160, 700, '#fff3d0', .3 * k); c.save(); c.translate(400, 760); c.rotate(-1.35); cone(c, 0, 0, 24, 220, 700, '#fff3d0', .28); c.restore();
    person(c, { ...CAST.finer, x: 360, y: 1090, s: 1.4, t: T.t, hold: HOLD.flashlight, arms: { r: [1.4, .1] }, expr: 'happy' }); const tg = pop(T, Q('S127', 'forgotten'), .4); if (tg > 0) { c.save(); c.translate(1010, 760); c.scale(tg, tg); poly(c, [[-170, -26], [170, -26], [200, 0], [170, 26], [-170, 26]], '#efe2c0', 3); sign(c, 'forgotten (by the Soviets)', 0, 2, 22, INK, { maxW: 320 }); c.restore(); } } }),
  cams: [[592.5, 800, 700, 1.4], [Q('S127', 'couplings', 0, -.2), 1000, 880, 2.2, .7]], push: .006, out: { type: 'match', d: .7, a: [1000, 910, 100], b: [960, 640, 100], size: 260 } });

// ===== a4_34 those went into a bag, bound for Washington
shot({ key: 'a4_34_bag', at: Q('S128', 'those', 0, -.05), set: (c, T) => setSalvage(c, T, { v: 'night', gate: .3, cast: (c, T) => { const dr = ease(T.at(Q('S128', 'went'), .6));
    c.save(); c.translate(960, 780); c.beginPath(); c.moveTo(-130, -140); c.quadraticCurveTo(-190, -20, -150, 60); c.quadraticCurveTo(0, 100, 150, 60); c.quadraticCurveTo(190, -20, 130, -140); c.closePath(); ink(c, '#a89a6a', LW); c.save(); c.clip(); c.fillStyle = 'rgba(0,0,0,.14)'; c.fillRect(30, -150, 160, 240); c.restore(); ell(c, 0, -140, 130, 32, '#14121c', LW); c.restore();
    for (const [dx, k] of [[-30, 0], [40, .12]]) { const p = clamp(dr * 1.2 - k); if (p < 1) { circ(c, 960 + dx, lerp(300, 650, easeIn(p)), 30, '#c9a64a', LW); circ(c, 960 + dx, lerp(300, 650, easeIn(p)), 15, '#08070c', 3); } }
    ln(c, 840, 660, 780, 760, 4, '#cdbb8a'); const wt = pop(T, Q('S128', 'washington'), .4); if (wt > 0) { c.save(); c.translate(780, 790); c.rotate(.1); c.scale(wt, wt); ln(c, 0, -30, 0, -6, 2.4, '#cdbb8a'); poly(c, [[-80, -6], [60, -6], [80, 14], [80, 60], [-80, 60]], '#efe2c0', 3); circ(c, 62, 8, 6, '#2a2630', 2); sign(c, 'WASHINGTON', 0, 34, 24, INK, { maxW: 140 }); c.restore(); } } }),
  cams: [[598.0, 960, 700, 1.8], [Q('S128', 'washington', 0, -.1), 800, 800, 2.4, .6]], push: .006, out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'bag', t: Q('S128', 'bag'), g: -12 });
