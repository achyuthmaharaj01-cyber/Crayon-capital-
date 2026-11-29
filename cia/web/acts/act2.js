// ---------- Act 2 (2:00–4:59, S026–S058): the exhibition, the first look, the paper trail, Mexico City. STORYBOARD §D Act 2 ----------
const HALL_X = 1640;
function guardRow(c, T, xs, y, s, turnT) { xs.forEach((x, i) => person(c, { ...CAST.guard, x, y, s, t: T.t + i * .3, flip: T.t > turnT ? 1 : 0, shadow: true })); }
function tagOv(kind, w, id, until) { return (c, T) => hedgeTag(c, kind, fade(T, Q(id, w), .5) * (until ? 1 - fade(T, until, .3) : 1), T.t); }
function qTag(text) { return (c, T, w, id) => { o_q = text; hedgeTag(c, 'q', fade(T, Q(id, w), .4), T.t); }; }
function lamps(on) { return on; }
const HOLDS = (c, ...a) => {};
function crateLabelRow(c, T, items) { items.forEach(([txt, x, y, t0]) => { const k = pop(T, t0, .35); if (k > 0) { c.save(); c.translate(x, y - (1 - k) * 30); c.globalAlpha = clamp(k * 3); rect(c, -150, -26, 300, 52, '#efe6cf', 3, 4); sign(c, txt, 0, 2, 28, INK, { maxW: 280 }); c.restore(); } }); }
function spyglass(c, x, y, k) { c.save(); c.translate(x, y); const segs = 1 + Math.floor(k * 6); let px = 0; for (let i = 0; i < segs; i++) { const w = 120, h = 34 - i * 3; rect(c, px, -h / 2, w, h, i % 2 ? '#8a6a2a' : '#b8923a', 3, 3); px += w - 10; } circ(c, px + 2, 0, 24 - segs, 'rgba(200,225,245,.5)', 4); c.restore(); return [x + px + 2, y]; }
function floatRocket(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.lineWidth = 4; c.strokeStyle = '#e9efe9'; c.lineCap = 'round'; c.strokeRect(-140, 0, 280, 40); for (const wx of [-90, 90]) { c.beginPath(); c.arc(wx, 56, 20, 0, TAU); c.stroke(); } c.strokeRect(-20, -120, 40, 120); c.beginPath(); c.moveTo(-20, -120); c.lineTo(0, -170); c.lineTo(20, -120); c.stroke(); c.restore(); }
function chalkSpy(c, x, y, s, k) { if (k <= 0) return; c.save(); c.globalAlpha = clamp(k * 3); c.translate(x, y); c.scale(s, s); c.lineWidth = 4; c.strokeStyle = '#e9efe9'; c.lineCap = 'round'; c.beginPath(); c.arc(0, -90, 18, 0, TAU); c.stroke(); c.beginPath(); c.moveTo(0, -72); c.lineTo(0, -20); c.moveTo(-16, -60); c.lineTo(-26, -30); c.moveTo(16, -60); c.lineTo(26, -30); c.moveTo(0, -20); c.lineTo(-12, 20); c.moveTo(0, -20); c.lineTo(12, 20); c.stroke(); c.beginPath(); c.moveTo(-26, -112); c.lineTo(26, -112); c.stroke(); c.strokeRect(-10, -66, 8, 8); c.strokeRect(2, -66, 8, 8); c.restore(); }

// ===== a2_01 Moscow, 1959
shot({ key: 'a2_01_moscow', at: Q('S026', 'in', 0, -.05), set: (c, T) => setRail(c, T, { cast: (c, T) => { for (let i = 0; i < 4; i++) person(c, { ...extra(i + 20), x: 300 + i * 360, y: 780, s: .55, t: T.t + i, shadow: false }); } }),
  cams: [[120.9, 960, 540, 1.0], [Q('S026', 'moscow'), 960, 110, 1.9, .7], [Q('S026', 'huge'), 960, 640, 1.2, .8]], push: .01,
  overlay: (c, T) => placeCard(c, 'Moscow, 1959', fade(T, Q('S026', '1959'), .4)), out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'whoosh1', t: Q('S026', 'exhibition', 0, -.3), g: -14 });

// ===== a2_02 the crates: INDUSTRY, ECONOMY, ACHIEVEMENTS (HUGE)
const BOXCAR = { x: 1560, y: 664, w: 240, h: 150 };
shot({ key: 'a2_02_crates', at: Q('S026', 'exhibition', 0, -.05), set: (c, T) => setRail(c, T, { cast: (c, T) => {
    [[80, 'industrial', 'INDUSTRY'], [460, 'economic', 'ECONOMY'], [840, 'achievements', 'ACHIEVEMENTS (HUGE)']].forEach(([x, w, txt], i) => { crate(c, x, 780, .42, 'closed'); const k = pop(T, Q('S026', w), .35); if (k > 0) { c.save(); c.translate(x + 160, 560 - (1 - k) * 30); c.globalAlpha = clamp(k * 3); rect(c, -150, -26, 300, 52, '#efe6cf', 3, 4); sign(c, txt, 0, 2, 26, INK, { maxW: 280 }); c.restore(); }
      const tg = pop(T, Q('S026', 'several', 0, i * .3), .3); if (tg > 0) { ln(c, x + 300, 704, x + 300, 704 + 40 * tg, 2.4); rect(c, x + 276, 744, 48, 34 * tg, '#efe2c0', 2.4, 3); } });
    rect(c, BOXCAR.x - 20, 640, 280, 180, '#7a3a34', LW, 6); rect(c, BOXCAR.x, BOXCAR.y, BOXCAR.w, BOXCAR.h, '#120e0c', 3.4, 3);
    person(c, { ...extra(30), x: 420, y: 776, s: .55, t: T.t, shadow: false, arms: { l: [2.5, .1], r: [.3, .1] } }); person(c, { ...extra(31), x: 800, y: 776, s: .55, t: T.t + .4, shadow: false, flip: 1 }); } }),
  cams: [[123.8, 420, 640, 1.35], [Q('S026', 'achievements'), 1000, 640, 1.8, .9], [Q('S026', 'countries'), 960, 600, 1.0, .9]], push: .01,
  out: { type: 'push', d: .8, win: BOXCAR } });

// ===== a2_03 heavy machinery, power stations, nuclear equipment
shot({ key: 'a2_03_machinery', at: Q('S027', 'there', 0, -.05), set: (c, T) => setExhibitHall(c, T, { crowd: 1, crowdN: 4, pressT: Q('S027', 'machinery'), powerT: Q('S027', 'power'), atomSpin: T.t > Q('S027', 'nuclear'), clock: false }),
  cams: [[128.4, 600, 700, 1.1], [Q('S027', 'machinery', 0, -.1), PRESS[0], PRESS[1], 1.6, .5], [Q('S027', 'power', 0, -.1), POWER[0], POWER[1] + 40, 1.8, .5], [Q('S027', 'nuclear', 0, -.1), ATOM[0], ATOM[1] + 40, 1.8, .5]], push: .008, subY: 112,
  out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'hit', t: Q('S027', 'machinery'), g: -12 }, { n: 'sparkle', t: Q('S027', 'power'), g: -18 });

// ===== a2_04 New York, that summer
shot({ key: 'a2_04_newyork', at: Q('S027', 'and', 1, -.05), set: (c, T) => setFacade(c, T, { v: 'new_york', cast: (c, T) => { for (let i = 0; i < 4; i++) person(c, { ...extra(i + 40), x: 700 + i * 160, y: 960, s: .8, t: T.t + i }); } }),
  cams: [[132.5, 960, 540, 1.0], [Q('S027', 'york', 0, -.1), 960, 480, 1.5, .8]], push: .01,
  overlay: (c, T) => placeCard(c, 'New York, summer 1959', fade(T, Q('S027', 'version'), .4)), out: { type: 'push', d: .8, win: { x: 800, y: 560, w: 320, h: 200 } } });
SFX.push({ n: 'horn', t: Q('S027', 'summer'), g: -14, len: .5 });

// ===== a2_05 the star attractions: a gold star lowers over the stage; push on the Sputnik replica
shot({ key: 'a2_05_stage', at: Q('S028', 'the', 0, -.05), set: (c, T) => setExhibitHall(c, T, { v: 'stage', spots: T.t > Q('S028', 'vehicles'), lunik: false, crowd: 1, crowdN: 4, clock: false, cast: (c, T) => {
    const k = easeOut(T.at(Q('S028', 'star'), 1.0)); const y = lerp(-120, 330, k); ln(c, 1420, -300, 1420, y - 60, 3); ln(c, 1520, -300, 1520, y - 60, 3); redStar(c, 1470, y, 90, '#e2b13c'); } }),
  cams: [[136.2, 1500, 560, 1.0], [Q('S028', 'sputnik', 0, -.1), 1420, 710, 2.0, .6]], push: .01, subY: 112, out: { type: 'whip', d: .45, dir: 1 } });

// ===== a2_06 the Lunik on its pedestal: "technically a satellite"? No. UPPER STAGE
shot({ key: 'a2_06_lunik', at: Q('S028', 'and', 0, -.05), set: (c, T) => setExhibitHall(c, T, { v: 'stage', spots: true, crowd: 1, crowdN: 3, clock: false, windowsLit: false, cast: (c, T) => {
    rect(c, 1500, 880, 280, 90, '#efe6cf', 3, 4); sign(c, 'SATELLITE', 1640, 925, 40, INK, { maxW: 250 }); const x = T.at(Q('S029', "wasn't"), .4); if (x > 0) { ln(c, 1520, 892, 1520 + 240 * x, 968, 8, '#a8433a'); ln(c, 1760, 892, 1760 - 240 * x, 968, 8, '#a8433a'); if (x > .8) hand(c, 'UPPER STAGE', 1640, 850, 54, '#a8433a', { stroke: 6, strokeCol: '#efe6cf', rot: -.05 }); } } }),
  cams: [[139.5, 1500, 700, 1.0], [Q('S028', 'lunik', 0, -.05), 1640, 700, 1.6, .5], [Q('S029', 'technically', 0, .1), 1640, 920, 2.4, .6]], push: .008,
  out: { type: 'match', d: .8, a: [1640, 704, 312], b: [1300, 804, 312], size: 700 } });
SFX.push({ n: 'hit', t: Q('S029', "wasn't"), g: -16 });

// ===== a2_07 the upper stage on the blueprint
shot({ key: 'a2_07_upperstage', at: Q('S030', 'it', 0, -.05), set: (c, T) => setBlueprint(c, T, { cast: (c, T) => {
    bpR7(c, 560, 1000, .95); const g = pop(T, Q('S030', 'upper'), .5); c.save(); c.globalAlpha = .55 * g; c.beginPath(); c.rect(560 - 40 * .95, 1000 - 680 * .95, 80 * .95, 160 * .95); c.fillStyle = '#ffffff'; c.fill(); c.restore();
    bpLunik(c, 1300, 960, 1.0, {}); hand(c, 'upper stage', 1300, 330, 54, BPW, { shadow: false }); callout(c, 'this part', 560 + 40, 1000 - 650 * .95, 780, 280, pop(T, Q('S030', 'upper'), .4), -30, 52); const m = pop(T, Q('S030', 'rocket'), .5); if (m > 0) hand(c, 'moon rocket', 560, 1000 - 700 * .95 - 30, 50, BPW, { shadow: false }); } }),
  cams: [[143.8, 560, 400, 1.5], [Q('S030', 'rocket', 0, -.2), 700, 620, .95, .8], [Q('S030', 'freshly', 0, -.4), 1300, 804, 1.2, .8]], push: .008,
  out: { type: 'match', d: .7, a: [1300, 804, 312], b: [1640, 704, 312], size: 640 } });

// ===== a2_08 freshly painted: the janitor, FRESH PAINT
shot({ key: 'a2_08_paint', at: Q('S030', 'freshly', 0, -.05), set: (c, T) => setExhibitHall(c, T, { v: 'stage', spots: true, clock: false, cast: (c, T) => {
    const t = T.t; person(c, { ...extra(50), coat: '#5b6f8a', wear: 'sweater', x: 1480, y: 1010, s: 1.0, t, arms: { r: [1.9 + Math.sin(t * 6) * .3, .1] }, hold: (c, hl, hr) => { ln(c, hr[0], hr[1], hr[0] + 30, hr[1] - 30, 6, '#8a5f3b'); rect(c, hr[0] + 24, hr[1] - 52, 26, 24, '#a8433a', 2.4, 3); } });
    const k = pop(T, Q('S030', 'painted'), .3); c.save(); c.beginPath(); c.rect(1580, 480, 120, 380); c.clip(); const sh = clamp((T.t - Q('S030', 'freshly')) / 2); rect(c, 1580, 560 + (1 - sh) * 200, 120, 40 * sh, '#c8433a', 0); c.restore();
    if (k > 0) { c.save(); c.translate(1780, 960); c.rotate(.05); c.scale(k, k); rect(c, -90, -44, 180, 88, '#e2b13c', 3.4, 4); sign(c, 'FRESH', 0, -14, 30, INK); sign(c, 'PAINT', 0, 20, 30, INK); c.restore(); } } }),
  cams: [[146.0, 1580, 760, 1.4], [Q('S030', 'pedestal', 0, -.1), 1640, 900, 1.8, .7]], push: .01, subY: 112, out: { type: 'whip', d: .45, dir: -1 } });
SFX.push({ n: 'pop', t: Q('S030', 'painted'), g: -16 });

// ===== a2_09 three windows in the nose; a visitor peers in; dive into the middle one
shot({ key: 'a2_09_windows', at: Q('S030', 'with', 0, -.05), set: (c, T) => setExhibitHall(c, T, { v: 'stage', spots: true, clock: false, cast: (c, T) => {
    [['three', -26], ['small', 0], ['windows', 26]].forEach(([w, dx], i) => { const k = T.at(Q('S030', w), .4); if (k > 0 && k < 1.01) { glow(c, 1640 + dx, 602, 60 * (1 + k), '#f2c96e', .8 * (1 - k * .5)); } if (T.t > Q('S030', w)) { circ(c, 1640 + dx, 602, 9, '#f2c96e', 2.6); hand(c, String(i + 1), 1640 + dx, 560, 26, '#fbf8ef', { shadow: false }); } });
    const v = T.at(Q('S030', 'visitors'), .5); person(c, { ...extra(60), x: 1430, y: 1010, s: 1.0, t: T.t, lean: .12 * v, headDy: -10 * v, look: 1 }); } }),
  cams: [[148.2, 1640, 640, 1.4], [Q('S030', 'nose'), 1640, 590, 2.2, .6], [Q('S030', 'inside', 0, -.1), 1640, 602, 2.6, .5]], push: .006,
  out: { type: 'push', d: .8, win: WIN_MID } });
SFX.push(...['three', 'small', 'windows'].map(w => ({ n: 'ding', t: Q('S030', w), g: -20 })));

// ===== a2_10 the analysts: "a mock-up"
shot({ key: 'a2_10_mockup', at: Q('S031', 'most', 0, -.05), set: (c, T) => setAnalystRoom(c, T, { mockup: 1, board: c => { hand(c, 'SOVIET SPACE HARDWARE?', 710, 300, 70, '#e9efe9', { shadow: false }); }, cast: (c, T) => {
    const t = T.t, nod = Math.max(0, Math.sin((t - Q('S031', 'assumed')) * 8)) * (t > Q('S031', 'assumed') && t < Q('S031', 'assumed') + .9 ? 1 : 0);
    [[1000, CAST.analystA], [1200, CAST.analystB], [1400, CAST.analystC]].forEach(([x, p], i) => person(c, { ...p, x, y: 1010, s: 1.0, t, headDy: nod * 8, expr: 'serious', arms: { l: [.7, .3, 62], r: [.7, .3, 62] }, hold: null })); } }),
  cams: [[152.9, 1050, 780, 1.45], [Q('S031', 'mock', 0, -.1), 780, 730, 2.4, .5]], push: .01, subY: 112, out: { type: 'whip', d: .45, dir: 1 } });

// ===== a2_11 no government would parade its real hardware... in front of foreign spies
shot({ key: 'a2_11_parade', at: Q('S032', 'no', 0, -.05), set: (c, T) => setAnalystRoom(c, T, { board: (c, T) => {
    const f = T.at(Q('S032', 'parade'), .8); if (f > 0) { c.save(); c.beginPath(); c.rect(300, 200, 900 * f, 400); c.clip(); floatRocket(c, 560, 400, 1.1); ln(c, 300, 560, 1120, 560, 4, '#e9efe9'); c.restore(); }
    for (let i = 0; i < 4; i++) chalkSpy(c, 760 + i * 100, 590, .5, T.at(Q('S032', 'spies', 0, i * .18), .3)); const n = T.at(Q('S032', 'spies', 0, .9), .5); if (n > 0) { c.save(); c.beginPath(); c.rect(300, 120, 900 * n, 120); c.clip(); hand(c, 'NEVER', 720, 190, 90, '#e9efe9', { shadow: false }); c.restore(); } },
    cast: (c, T) => person(c, { ...CAST.analystA, x: 1250, y: 1000, s: 1.2, t: T.t, look: -1, arms: { l: [.2, .15], r: [2.3 + Math.sin(T.t * 7) * .15, .1] } }) }),
  cams: [[156.1, 760, 560, 1.35], [Q('S032', 'spies', 0, -.1), 840, 520, 2.1, .6]], push: .008,
  out: { type: 'match', d: .7, a: [560, 400, 200], b: [960, 560, 200], size: 420 } });
SFX.push({ n: 'pencil', t: Q('S032', 'parade'), g: -14, len: 1 }, { n: 'pencil', t: Q('S032', 'spies'), g: -14, len: 1 });

// ===== a2_12 a few analysts weren't convinced
shot({ key: 'a2_12_unconvinced', at: Q('S033', 'but', 0, -.05), set: (c, T) => { setAnalystRoom(c, T, { cast: (c, T) => {
    const t = T.t, q = pop(T, Q('S033', 'convinced'), .4); rect(c, 700, 800, 260, 20, '#efe6cf', 2.6, 2); lunik(c, 830, 800, .26, { noCCCP: 1 });
    person(c, { ...CAST.analystC, x: 1000, y: 1010, s: 1.4, t, expr: q > .3 ? 'worried' : 'think', look: -1, arms: { l: [.3, .2], r: [1.2, .2] }, hold: HOLD.magnifier });
    if (q > 0) { c.save(); c.globalAlpha = q; hand(c, '?', 1010, 470 - (1 - q) * 20, 110, '#f4f0e6', { stroke: 6, strokeCol: 'rgba(22,16,22,.8)' }); c.restore(); } } }); shadeRect(c, -BLEED, -BLEED, W + 2 * BLEED, H + 2 * BLEED, .3); },
  cams: [[160.0, 960, 760, 1.5], [Q('S033', 'convinced', 0, -.2), 990, 640, 1.65, .8]], push: .01, out: { type: 'push', d: .8, win: MAP_FRAME } });

// ===== a2_13 one stop on the tour: the hall door is CLOSED
shot({ key: 'a2_13_closed', at: Q('S034', 'so', 0, -.05), set: (c, T) => setFacade(c, T, { v: 'closed_night', flipT: Q('S034', 'closed') }),
  cams: [[162.7, 960, 560, 1.2], [Q('S034', 'closed', 0, -.1), 960, 560, 2.0, .6]], push: .01,
  overlay: (c, T) => placeCard(c, 'One stop on the tour', fade(T, Q('S034', 'tour'), .4)), out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'paper', t: Q('S034', 'closed'), g: -14, len: .4 });

// ===== a2_14 officers tiptoe in the side door
const sneakX = t => lerp(-400, 1280, ease(clamp((t - 166.2) / 3.0)));
shot({ key: 'a2_14_sneak', at: Q('S034', 'a', 0, -.05), set: (c, T) => setFacade(c, T, { v: 'closed_night', flipT: 0, cast: (c, T) => {
    const t = T.t, x = sneakX(t), sh = pop(T, Q('S034', 'quietly'), .3);
    [0, 1, 2].forEach(i => person(c, { ...CAST.officer, x: x - i * 190, y: 980, s: 1.0, t, legs: 'walk', walk: t * 5, headDy: Math.abs(Math.sin(t * 5 + i)) * 4, hold: i === 1 ? HOLD.flashlight : null, arms: i === 0 ? { r: [lerp(.3, 2.7, sh), .1] } : { l: [.3, .1], r: [.5, .1] } }));
    callout(c, 'U.S. intelligence officers', x - 190, 640, x - 230, 340, pop(T, Q('S034', 'intelligence'), .4), 30); } }),
  cams: [[166.1, 600, 700, 1.3], [Q('S034', 'quietly', 0, -.2), 1100, 700, 1.5, 1.1]], push: .008, drift: 0, out: { type: 'push', d: .7, win: { x: 1500, y: 460, w: 180, h: 300 } } });
SFX.push({ n: 'tick', t: Q('S034', 'group'), g: -22 });

// ===== a2_15 24 hours: flashlights find the Lunik, the day spins by
const dayFlip = t => { const k = t - Q('S034', '24'); return k < 0 ? .8 : (Math.floor(k / .3) % 2 ? .12 : .8); };
shot({ key: 'a2_15_24hours', at: Q('S034', 'access', 0, -.05), set: (c, T) => setExhibitHall(c, T, { v: 'after_hours', dark: dayFlip(T.t), h: 9 + Math.max(0, T.t - Q('S034', '24')) * 8, m: Math.max(0, T.t - Q('S034', '24')) * 90, beams: [[1260, 840, 1640, 640], [1360, 840, 1640, 700], [1460, 840, 1660, 760]], cast: (c, T) => { [1260, 1360, 1460].forEach((x, i) => person(c, { ...CAST.officer, x, y: 1050, s: 1.0, t: T.t, hold: HOLD.flashlight, arms: { r: [.9, .1] } })); } }),
  cams: [[169.5, 1380, 760, 1.15], [Q('S034', '24', 0, -.1), 960, 140, 2.2, .5]], push: .008, out: { type: 'dissolve', d: .6 } });
SFX.push({ n: 'clock', t: Q('S034', '24'), g: -18, len: 1.5 });

// ===== a2_16 measured, traced, studied
shot({ key: 'a2_16_measure', at: Q('S035', 'they', 0, -.05), set: (c, T) => setExhibitHall(c, T, { v: 'after_hours', dark: .75, clock: false, cast: (c, T) => {
    const m = T.at(Q('S035', 'measured'), .6); if (m > 0) { ln(c, 1720, 860, 1720, lerp(860, 552, ease(m)), 5, '#e2b13c'); for (let k = 0; k < 8; k++) ln(c, 1712, 860 - k * 40 * ease(m), 1728, 860 - k * 40 * ease(m), 2, '#1b1819'); }
    const w = T.at(Q('S035', 'wiring'), 1.0); if (w > 0) { c.save(); c.shadowColor = '#ff4a3d'; c.shadowBlur = 14; c.beginPath(); c.moveTo(1610, 840); c.bezierCurveTo(1590, 760, 1680, 700, 1650, 600); c.bezierCurveTo(1640, 560, 1620, 580, 1640, 620); c.setLineDash([400, 400]); c.lineDashOffset = 400 * (1 - ease(w)); c.lineWidth = 5; c.strokeStyle = '#ff6a5a'; c.stroke(); c.restore(); }
    [1380, 1500].forEach((x, i) => person(c, { ...CAST.officer, x, y: 1050, s: 1.0, t: T.t, hold: i ? null : HOLD.flashlight, arms: { r: [i ? .3 : .9, .1] } }));
    const sp = T.at(Q('S035', 'structure'), .5); person(c, { ...CAST.officer, x: 1250, y: 1050, s: 1.0, t: T.t, hold: HOLD.paper, arms: { l: [.8, .2], r: [.8, .2] } }); if (sp > 0) for (let k = 0; k < 4; k++) ln(c, 1226, 880 + k * 10, 1262 - k * 6, 880 + k * 10, 2, '#1b1819'); } }),
  cams: [[172.9, 1640, 720, 1.6], [Q('S035', 'wiring', 0, -.1), 1640, 700, 2.0, .6], [Q('S035', 'structure', 0, -.1), 1380, 860, 1.8, .6]], push: .008,
  out: { type: 'match', d: .8, a: [1640, 704, 312], b: [960, 649, 421], size: 700 } });
SFX.push({ n: 'tick', t: Q('S035', 'measured'), g: -16 }, { n: 'pencil', t: Q('S035', 'structure'), g: -16, len: .8 });

// ===== a2_17 the engine and most of the electronics: removed
shot({ key: 'a2_17_removed', at: Q('S036', 'the', 0, -.05), set: (c, T) => setBlueprint(c, T, { cast: (c, T) => {
    const rm = T.at(Q('S036', 'removed'), .8); bpLunik(c, 960, 860, 1.35, { cut: 1, removed: rm });
    const a = pop(T, Q('S036', 'engine'), .4), b = pop(T, Q('S036', 'electronics'), .4); if (a > 0) { hand(c, 'engine' + (rm > .5 ? ': removed' : ''), 1320, 800, 56, BPW, { shadow: false }); arrow(c, 1250, 810, 1050, 800, 20, a, BPW); } if (b > 0) { hand(c, 'most electronics' + (rm > .5 ? ': removed' : ''), 1400, 590, 52, BPW, { shadow: false }); arrow(c, 1250, 600, 1060, 590, 20, b, BPW); } } }),
  cams: [[176.8, 960, 780, 1.8], [Q('S036', 'electronics', 0, -.1), 960, 590, 1.8, .6], [Q('S036', 'removed', 0, .1), 960, 650, 1.1, .8]], push: .008,
  out: { type: 'match', d: .8, a: [960, 649, 421], b: [1640, 704, 312], size: 700 } });
SFX.push({ n: 'pencil', t: Q('S036', 'engine'), g: -16, len: .6 }, { n: 'pencil', t: Q('S036', 'electronics'), g: -16, len: .6 });

// ===== a2_18 no prop: CLANG, rivets, weld seams, production-built (7.5 s, 4 framings)
shot({ key: 'a2_18_noprop', at: Q('S037', 'but', 0, -.05), set: (c, T) => setExhibitHall(c, T, { v: 'after_hours', dark: .6, clock: false, beams: [[1400, 860, 1640, 700], [1500, 860, 1640, 760]], cast: (c, T) => {
    const t = T.t, kn = T.at(Q('S037', 'remained'), .15); [1400, 1500, 1300].forEach((x, i) => person(c, { ...CAST.officer, x, y: 1050, s: 1.0, t, arms: i === 0 ? { r: [lerp(.3, 1.4, kn * (1 - T.at(Q('S037', 'remained', 0, .3), .2))), .1] } : {} }));
    if (t > Q('S037', 'remained') && t < Q('S037', 'remained') + .6) for (let k = 1; k <= 3; k++) { c.save(); c.globalAlpha = 1 - (t - Q('S037', 'remained')) / .6; c.beginPath(); c.arc(1590, 780, 24 * k, -.7, .7); c.lineWidth = 4; c.strokeStyle = '#fbf8ef'; c.stroke(); c.restore(); }
    const tg = pop(T, Q('S037', 'prop'), .4); if (tg > 0) { c.save(); c.translate(1760, 640); c.rotate(.1); c.scale(tg, tg); rect(c, -120, -34, 240, 68, '#efe6cf', 3.4, 4); sign(c, 'NOT A PROP', 0, 2, 36, '#a8433a'); c.restore(); }
    const rv = T.at(Q('S038', 'real'), .6); if (rv > 0) { c.save(); c.globalAlpha = rv; for (let r = 0; r < 4; r++) for (let k = 0; k < 7; k++) circ(c, 1590 + k * 13, 560 + r * 40, 2.6, '#6a6e78', 0); c.restore(); }
    const wd = T.at(Q('S038', 'production'), .6); if (wd > 0) { c.save(); c.globalAlpha = wd; for (const y of [540, 600, 700]) { c.beginPath(); c.moveTo(1580, y); for (let k = 0; k <= 12; k++) c.lineTo(1580 + k * 10, y + (k % 2 ? 4 : -4)); c.lineWidth = 3; c.strokeStyle = '#5a5e68'; c.stroke(); } c.restore(); }
    callout(c, 'production-built', 1640, 660, 1280, 520, pop(T, Q('S038', 'production'), .4), 30); } }),
  cams: [[180.2, 1500, 760, 1.0], [Q('S037', 'prop', 0, -.1), 1700, 700, 2.0, .6], [Q('S038', 'real', 0, -.1), 1640, 640, 2.6, .6], [Q('S038', 'vehicle', 0, .1), 1560, 700, 1.2, .9]], push: .006,
  out: { type: 'dissolve', d: .8 } });
SFX.push({ n: 'hit', t: Q('S037', 'remained'), g: -8 }, { n: 'ding', t: Q('S037', 'prop'), g: -20 });

// ===== a2_19 one day wasn't enough: dawn in the skylights, the clock, a yawn
shot({ key: 'a2_19_oneday', at: Q('S039', 'the', 0, -.05), set: (c, T) => setExhibitHall(c, T, { v: 'after_hours', dark: .5 - .45 * T.at(Q('S039', 'problem'), 1.2), h: 3 + 4 * ease(T.at(Q('S039', 'problem'), 1.5)), m: 0, cast: (c, T) => {
    const t = T.t, y = pop(T, Q('S039', 'enough'), .4), sw = T.at(Q('S039', 'enough'), .6); [1380, 1500, 1260].forEach((x, i) => person(c, { ...CAST.officer, x, y: 1050, s: 1.0, t, expr: sw > .3 ? 'worried' : 'serious', sweat: i === 1 && sw > .3, talk: i === 2 && y > 0 ? .8 : 0, headDy: i === 2 ? y * 6 : 0 })); } }),
  cams: [[187.7, 1400, 760, 1.15], [Q('S039', 'day', 0, -.1), 960, 140, 2.2, .5], [Q('S039', 'enough', 0, -.1), 1400, 780, 1.5, .6]], push: .008,
  out: { type: 'match', d: .7, a: [960, 130, 108], b: [1450, 800, 108], size: 360 } });
SFX.push({ n: 'tick', t: Q('S039', 'day'), g: -16 });

// ===== a2_20 copied some markings, but not enough: WHO?
shot({ key: 'a2_20_markings', at: Q('S040', 'the', 0, -.05), set: (c, T) => setDesk(c, T, { cast: (c, T) => {
    rect(c, 560, 90, 700, 900, '#f1ead6', 3.4, 4); for (let k = 0; k < 14; k++) ln(c, 590, 170 + k * 60, 1230, 170 + k * 60, 1.4, '#c9d2dc'); ln(c, 640, 90, 640, 990, 2, '#e8a0a0');
    c.save(); c.beginPath(); c.arc(1450, 800, 54, 0, TAU); c.lineWidth = 8; c.strokeStyle = 'rgba(120,70,40,.6)'; c.stroke(); c.restore();
    const R = rng(8), n = Math.floor(clamp((T.t - Q('S040', 'copied')) / 1.8) * 5); for (let i = 0; i < n; i++) { const y = 230 + i * 110; c.save(); c.translate(760, y); c.lineWidth = 3; c.strokeStyle = '#3a3a48'; c.strokeRect(-70, -34, 140, 68); c.beginPath(); c.arc(-24, 0, 20, 0, TAU); c.stroke(); sign(c, ['Ж-7', 'ТУ-4', '№ 15', 'ЛЗ', '59'][i], 36, 2, 34, '#3a3a48'); c.restore(); }
    const w = T.at(Q('S040', 'who'), .5); if (w > 0) { c.save(); c.globalAlpha = w; hand(c, 'WHO?', 950, 760, 150, '#a8433a', { shadow: false, rot: -.08 }); arrow(c, 1080, 830, 1120, 940, 30, w, '#a8433a'); c.restore(); } } }),
  cams: [[190.6, 960, 540, 1.0], [Q('S040', 'markings', 0, -.1), 860, 480, 1.8, .6], [Q('S040', 'who', 0, -.2), 960, 740, 1.8, .6]], push: .008, out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'pencil', t: Q('S040', 'copied'), g: -14, len: 1.6 });

// ===== a2_21 a second, much longer look (the spyglass extends and extends)
shot({ key: 'a2_21_longerlook', at: Q('S041', 'they', 0, -.05), set: (c, T) => setExhibitHall(c, T, { v: 'packing', lunik: false, clock: false, dark: .1, cast: (c, T) => {
    crate(c, 1300, 880, .9, 'closed'); const k = easeOut(T.at(Q('S041', 'second', 0, .2), 2.0)); let tip = [1000, 760];
    person(c, { ...CAST.officer, x: 760, y: 1050, s: 1.4, t: T.t, expr: 'serious', hold: (c, hl, hr) => { tip = spyglass(c, hr[0], hr[1] - 10, k); }, arms: { r: [1.55, .1] } }); } }),
  cams: [[195.4, 860, 760, 1.4], [Q('S041', 'longer', 0, .1), 1180, 780, 1.15, 1.4]], push: .008, subY: 112,
  out: { type: 'match', d: .7, a: [1500, 770, 100], b: [700, 600, 100], size: 300 } });
SFX.push({ n: 'slide', t: Q('S041', 'longer'), g: -14, len: 1.5 });

// ===== a2_22 the Soviets would be watching: the poster's eyes, the guards' heads turn
shot({ key: 'a2_22_watching', at: Q('S042', 'and', 0, -.05), set: (c, T) => setExhibitHall(c, T, { v: 'night_guarded', dark: .55, lunik: false, clock: false, cast: (c, T) => {
    const sl = T.at(Q('S042', 'watching'), .4); c.save(); c.translate(700, 560); rect(c, -150, -200, 300, 400, '#c9b48a', LW, 4); rect(c, -130, -180, 260, 360, '#a8433a', 3, 3); circ(c, 0, -20, 90, '#e8d9b8', LW); for (const sx of [-1, 1]) { ell(c, sx * 34, -30, 22, 14, '#fbfaf4', 3); circ(c, sx * 34 + sl * 12, -30, 7, INK, 0); ln(c, sx * 60, -66, sx * 10, -54, 8, INK); } ln(c, -30, 30, 30, 30, 5); sign(c, 'ВНИМАНИЕ', 0, 140, 36, '#f4e2c0', { maxW: 220 }); c.restore();
    guardRow(c, T, [1000, 1160, 1320, 1480, 1640], 1050, 1.0, Q('S042', 'watching')); } }),
  cams: [[198.4, 700, 540, 2.2], [Q('S042', 'soviets', 0, -.2), 1100, 760, 1.05, 1.1]], push: .006, out: { type: 'push', d: .8, win: { x: 900, y: 40, w: 260, h: 120 } } });
SFX.push({ n: 'tick', t: Q('S042', 'watching'), g: -16 });

// ===== a2_23 through paperwork
shot({ key: 'a2_23_paperwork', at: Q('S043', 'the', 0, -.05), set: (c, T) => setCiaOffice(c, T, { case: false, cast: (c, T) => {
    const t = T.t, wob = Math.sin(t * 5) * .02 * (t > Q('S043', 'tracked') ? 1 : 0), pk = pop(T, Q('S043', 'things'), .35);
    c.save(); c.translate(840, 300); c.rotate(.04); rect(c, -70, -90, 140, 180, '#ece6d4', 3, 2); lunik(c, 0, 70, .3, { noCCCP: 1 }); circ(c, 0, -84, 7, '#c8433a', 2); c.restore();
    person(c, { ...CAST.analystB, x: 560, y: 850 + (1 - pk) * 80, s: 1.2, t, expr: pk > .3 ? 'worried' : 'neutral' });
    for (const [x, n] of [[400, 9], [720, 8], [560, 6], [300, 5]]) { c.save(); c.translate(x, 800); c.rotate(wob * (x % 3 - 1)); for (let k = 0; k < n; k++) rect(c, -48 + (k % 2) * 6, -k * 14 - 14, 96, 14, '#f3ecd8', 1.8); c.restore(); } } }),
  cams: [[201.8, 640, 580, 1.15], [Q('S043', 'lunik', 0, -.1), 840, 340, 2.2, .6], [Q('S043', 'things', 0, -.1), 560, 640, 1.5, .6]], push: .008, out: { type: 'whip', d: .45, dir: 1 } });

// ===== a2_24 the manifest
function typed(c, text, x, y, size, k, col = '#1b1819') { const n = Math.floor(text.length * clamp(k)); c.save(); c.font = `700 ${size}px Kalam`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(text.slice(0, n), x, y); c.restore(); }
shot({ key: 'a2_24_manifest', at: Q('S043', 'through', 0, -.05), set: (c, T) => setDesk(c, T, { cast: (c, T) => {
    const sl = easeOut(T.at(Q('S043', 'paperwork'), .7)); c.save(); c.translate(lerp(-700, 0, sl), 0); rect(c, 460, 80, 760, 920, '#f1ead6', 3.4, 4); sign(c, 'SHIPPING MANIFEST', 840, 150, 44, INK, { maxW: 660 }); ln(c, 500, 190, 1180, 190, 2.4);
    for (let r = 0; r < 4; r++) ln(c, 500, 300 + r * 70, 1180, 300 + r * 70, 1.4, '#9aa0aa'); typed(c, 'ITEM  DESCRIPTION', 500, 260, 26, 1); typed(c, '1 CRATE', 500, 340, 30, T.at(Q('S044', 'crate'), .4)); const u = T.at(Q('S044', 'crate', 0, .2), .4); if (u > 0) ln(c, 500, 362, 500 + 130 * u, 362, 3, '#a8433a'); typed(c, 'MODELS OF ASTRONOMIC APPARATUS', 500, 410, 30, T.at(Q('S044', 'models'), 1.6)); c.restore();
    stampMark(c, 1000, 560, 'INTERCEPTED', T.at(Q('S044', 'intercepted'), .25), '#a8433a', -.15, 54);
    c.save(); c.globalAlpha = .9; c.setLineDash([10, 8]); c.lineWidth = 3; c.strokeStyle = '#d8d0b8'; c.strokeRect(1330, 650, 500, 190); c.restore(); } }),
  cams: [[205.7, 960, 540, 1.0], [Q('S044', 'manifest', 0, -.1), 840, 480, 1.6, .6], [Q('S044', 'models', 0, -.1), 880, 400, 2.4, .6]], push: .008, overlay: (c, T) => {},
  out: { type: 'match', d: .6, a: [1580, 745, 500], b: [1580, 745, 500], size: 520 } });
SFX.push({ n: 'paper', t: Q('S043', 'paperwork'), g: -12, len: .5 }, { n: 'stamp', t: Q('S044', 'intercepted'), g: -10 }, { n: 'pencil', t: Q('S044', 'models'), g: -14, len: 1.6 });

// ===== a2_25 dimensions almost identical to the Lunik's: a perfect fit
shot({ key: 'a2_25_identical', at: Q('S044', 'with', 0, -.05), set: (c, T) => setDesk(c, T, { cast: (c, T) => {
    rect(c, 460, 80, 760, 920, '#f1ead6', 3.4, 4); sign(c, 'SHIPPING MANIFEST', 840, 150, 44, INK, { maxW: 660 }); typed(c, '1 CRATE', 500, 340, 30, 1); typed(c, 'MODELS OF ASTRONOMIC APPARATUS', 500, 410, 30, 1);
    c.save(); c.setLineDash([10, 8]); c.lineWidth = 3; c.strokeStyle = '#d8d0b8'; c.strokeRect(1330, 650, 500, 190); c.restore();
    const d = pop(T, Q('S044', 'dimensions'), .4); if (d > 0) { c.save(); c.globalAlpha = d; hand(c, '≈ 20 ft', 1580, 610, 44, '#fbf8ef', { stroke: 5, strokeCol: 'rgba(22,16,22,.8)' }); c.restore(); }
    const k = easeOut(T.at(Q('S044', 'identical', 0, -.2), .9)); c.save(); c.translate(lerp(2100, 1580, k), 745); c.rotate(-Math.PI / 2); dotted(c, () => lunik(c, 0, 0, .75, { col: '#f4f0e6', dotted: 1, noCCCP: 1 }), .9); c.restore();
    const l = pop(T, Q('S044', 'identical', 0, .5), .4); if (l > 0) { c.save(); c.globalAlpha = l; hand(c, '≈ identical', 1580, 900, 62, '#fbf8ef', { stroke: 6, strokeCol: 'rgba(22,16,22,.8)' }); c.restore(); } } }),
  cams: [[212.1, 1500, 740, 1.4], [Q('S044', 'identical', 0, -.2), 1580, 745, 2.0, .6]], push: .008,
  out: { type: 'match', d: .7, a: [1580, 745, 280], b: mapXY('moscow').concat([100]), size: 380 } });
SFX.push({ n: 'ding', t: Q('S044', 'identical', 0, .5), g: -14 });

// ===== a2_26 the nearest station was told to get ready
shot({ key: 'a2_26_nextstop', at: Q('S045', 'the', 0, -.05), set: (c, T) => setMapWall(c, T, { cast: (c, T) => {
    const [mx, my] = mapXY('mexico'), [sx, sy] = mapXY('moscow'), k = T.at(Q('S045', 'station'), 1.4);
    c.save(); c.setLineDash([10, 10]); c.lineWidth = 5; c.strokeStyle = '#a8433a'; c.beginPath(); for (let i = 0; i <= 40 * k; i++) { const f = i / 40; const x = lerp(sx, mx, f), y = lerp(sy, my, f) - Math.sin(f * Math.PI) * 120; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.restore();
    const wb = Math.sin((T.t - Q('S045', 'next')) * 14) * Math.exp(-(T.t - Q('S045', 'next')) * 3) * (T.t > Q('S045', 'next') ? 1 : 0); circ(c, mx + wb * 8, my, 26, 'rgba(255,255,255,.15)', 4);
    c.save(); c.translate(sx, sy); lunik(c, 0, 20, .32, { noCCCP: 1 }); c.restore();
    const tl = easeOut(T.at(Q('S045', 'ready'), .3)); if (tl > 0) { c.save(); c.translate(960, 560); c.rotate(-.06); c.scale(1 + (1 - tl) * .6, 1 + (1 - tl) * .6); c.globalAlpha = clamp(tl * 3); rect(c, -230, -80, 460, 160, '#efe2c0', 3.4, 3); sign(c, 'TELEGRAM', 0, -46, 26, '#7a2335'); sign(c, 'GET READY', 0, 12, 64, INK); c.restore(); } } }),
  cams: [[215.0, 700, 500, 1.2], [Q('S045', 'next', 0, -.1), mapXY('mexico')[0], mapXY('mexico')[1], 2.0, .6], [Q('S045', 'ready', 0, -.1), 960, 540, 1.1, .6]], push: .008, out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'slide', t: Q('S045', 'ready'), g: -12, len: .4 }, { n: 'hit', t: Q('S045', 'ready'), g: -18 });

// ===== a2_27 the CIA has never officially confirmed where: NO COMMENT
shot({ key: 'a2_27_nocomment', at: Q('S046', 'the', 0, -.05), set: (c, T) => setMapWall(c, T, { cast: (c, T) => {
    const [mx, my] = mapXY('mexico'), k = pop(T, Q('S046', 'never'), .5); pinDotted(c, mx, my, 40, k, T.t); if (k < 1) circ(c, mx, my, 26 * (1 - k), 'rgba(255,255,255,.15)', 4);
    const [sx, sy] = mapXY('moscow'); c.save(); c.setLineDash([10, 10]); c.lineWidth = 5; c.strokeStyle = '#a8433a'; c.beginPath(); for (let i = 0; i <= 40; i++) { const f = i / 40; const x = lerp(sx, mx, f), y = lerp(sy, my, f) - Math.sin(f * Math.PI) * 120; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.restore();
    stampMark(c, 1060, 480, 'NO COMMENT', T.at(Q('S046', 'confirmed'), .22), '#a8433a', -.14, 110); } }),
  cams: [[218.2, mapXY('mexico')[0], mapXY('mexico')[1], 2.0], [Q('S046', 'confirmed', 0, -.1), 1000, 520, 1.1, .6]], push: .008, out: { type: 'whip', d: .45, dir: -1 } });
SFX.push({ n: 'stamp', t: Q('S046', 'confirmed'), g: -8 });

// ===== a2_28 Maysh's reporting in MIT Technology Review (hand-lettered cover, no logo)
shot({ key: 'a2_28_maysh', at: Q('S047', 'but', 0, -.05), set: (c, T) => setDesk(c, T, { cast: (c, T) => {
    for (let i = 0; i < 5; i++) { c.save(); c.translate(960 + (i - 2) * 24, 560 + i * 12); c.rotate((i - 2) * .04); rect(c, -250, -330, 500, 660, '#f1ead6', 2.6, 3); for (let k = 0; k < 10; k++) ln(c, -210, -270 + k * 52, 190 - (k % 3) * 40, -270 + k * 52, 1.4, '#9aa0aa'); c.restore(); }
    const sl = easeOut(T.at(Q('S047', 'journalist'), .8)); c.save(); c.translate(960, lerp(1300, 540, sl)); c.rotate(.03); rect(c, -270, -360, 540, 720, '#efe6cf', 3.4, 4); rect(c, -270, -360, 540, 110, '#26324d', 3.4, 4); sign(c, 'MIT Technology Review', 0, -304, 40, '#f4e2c0', { maxW: 500 }); moonDisc(c, 0, -110, 90, { craters: 7, glow: false }); sign(c, 'by Jeff Maysh', 0, 190, 38, INK); ln(c, -200, 130, 200, 130, 2.4); c.restore(); } }),
  cams: [[222.1, 960, 560, 1.0], [Q('S047', 'maich'), 960, 700, 2.3, .6]], push: .008, overlay: tagOv('maysh', 'maich', 'S047'),
  out: { type: 'match', d: .7, a: [960, 430, 180], b: mapXY('mexico').concat([120]), size: 360 } });
SFX.push({ n: 'slide', t: Q('S047', 'journalist'), g: -14, len: .5 });

// ===== a2_29 places it in Mexico City (a dotted pin, never solid)
shot({ key: 'a2_29_mexicopin', at: Q('S047', 'places', 0, -.05), set: (c, T) => setMapWall(c, T, { cast: (c, T) => {
    const [mx, my] = mapXY('mexico'), k = ease(T.at(Q('S047', 'places'), .9)), [sx, sy] = mapXY('moscow'); pinDotted(c, lerp(sx - 200, mx, k), lerp(sy - 200, my, k), 60, 1, T.t);
    const l = pop(T, Q('S047', 'mexico'), .4); if (l > 0) { c.save(); c.globalAlpha = l; hand(c, 'Mexico City ?', mx + 150, my - 90, 70, '#fbf8ef', { stroke: 6, strokeCol: 'rgba(22,16,22,.8)' }); c.restore(); } } }),
  cams: [[227.6, 960, 540, 1.0], [Q('S047', 'mexico', 0, -.1), mapXY('mexico')[0], mapXY('mexico')[1], 2.2, .6]], push: .008,
  out: { type: 'push', d: .8, win: { x: mapXY('mexico')[0] - 110, y: mapXY('mexico')[1] - 70, w: 220, h: 140 } } });

// ===== a2_30 Winston Scott
const scottPose = (t, o = {}) => ({ ...CAST.scott, x: 700, y: 860, s: 1.35, t, legs: 'sit', sitLeg: 20, ...o });
shot({ key: 'a2_30_scott', at: Q('S048', 'there', 0, -.05), set: (c, T) => setEmbassy(c, T, { cast: (c, T) => person(c, scottPose(T.t, { look: .4, arms: { l: [.5, .2], r: [.8 + Math.sin(T.t * 3) * .05, .2] } })) }),
  cams: [[229.7, 960, 580, 1.0], [Q('S048', 'winston', 0, -.1), 720, 600, 1.5, .8]], push: .008,
  overlay: (c, T) => { placeCard(c, 'U.S. Embassy, Mexico City', fade(T, Q('S048', 'there'), .4) * (1 - fade(T, Q('S048', 'scott'), .3))); const [x, y] = toScreen(camNat(T.s, T.t), 700, 520); callout(c, 'Winston Scott', x, y, x + 330, y - 150, pop(T, Q('S048', 'winston'), .4), -30); },
  out: { type: 'whip', d: .45, dir: 1 } });

// ===== a2_31 a former FBI cryptographer from Alabama: three props, each alone
shot({ key: 'a2_31_fbi', at: Q('S048', 'a', 0, -.05), set: (c, T) => setEmbassy(c, T, { wheelSpin: Math.max(0, T.t - Q('S048', 'cryptographer')) * 2.4 }),
  cams: [[232.7, 960, 560, 1.0], [Q('S048', 'fbi', 0, -.1), FBI_CERT[0], FBI_CERT[1], 2.2, .5], [Q('S048', 'cryptographer', 0, -.1), 1060, 800, 2.4, .5], [Q('S048', 'alabama', 0, -.1), 1030, 250, 2.2, .5]], push: .006, subY: 112, out: { type: 'dissolve', d: .6 } });
SFX.push({ n: 'tick', t: Q('S048', 'cryptographer'), g: -16, len: .3 }, { n: 'tick', t: Q('S048', 'cryptographer', 0, .4), g: -16, len: .3 }, { n: 'tick', t: Q('S048', 'cryptographer', 0, .8), g: -16, len: .3 });

// ===== a2_32 late October 1959, Scott calls a 30-year-old officer
shot({ key: 'a2_32_called', at: Q('S049', 'according', 0, -.05), set: (c, T) => setEmbassy(c, T, { cast: (c, T) => { const p = T.at(Q('S049', 'called'), .4); person(c, scottPose(T.t, { arms: { l: [.5, .2], r: [lerp(.8, 2.2, p), .1] }, hold: p > .3 ? ((c, hl, hr) => { rect(c, hr[0] - 14, hr[1] - 20, 28, 40, '#1b1819', 3, 6); }) : null, talk: p > .5 ? VOENV(T.t) * .8 : 0 }));
    const a = pop(T, Q('S049', '30'), .35); if (a > 0) { c.save(); c.translate(980, 500 - (1 - a) * 20); c.globalAlpha = clamp(a * 3); rect(c, -50, -30, 100, 60, '#efe2c0', 3, 4); hand(c, '30', 0, 2, 52, '#3a2a22', { shadow: false }); c.restore(); } } }),
  cams: [[235.7, 900, 620, 1.2], [Q('S049', 'scott', 0, -.1), 740, 620, 1.5, .8]], push: .008, overlay: (c, T) => { hedgeTag(c, 'maysh', fade(T, Q('S049', 'maich'), .5) * (1 - fade(T, Q('S049', 'scott', 0, .3), .3)), T.t); placeCard(c, 'late October 1959', fade(T, Q('S049', 'october'), .4) * (1 - fade(T, Q('S049', 'officer'), .3))); },
  out: { type: 'push', d: .8, win: EMB_WIN } });
SFX.push({ n: 'bell', t: Q('S049', 'called'), g: -20, len: .6 });

// ===== a2_33 Silveti walks to the embassy and flashes his badge
const silvX = t => lerp(-200, 1010, ease(clamp((t - 240.8) / 3.0)));
shot({ key: 'a2_33_arrives', at: Q('S049', 'officer', 0, -.05), set: (c, T) => setStreetMx(c, T, { v: 'embassy_day', cast: (c, T) => {
    rect(c, 880, 300, 620, 500, '#d9c7a6', LW); rect(c, 860, 280, 660, 36, '#a9a49a', LW, 3); for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++) rect(c, 920 + k * 140, 360 + r * 150, 70, 90, '#4a5a78', 3.4, 3); rect(c, 1100, 560, 100, 240, '#3a2e26', LW, 4); circ(c, 1150, 500, 40, '#e2b13c', LW); sign(c, '🦅'.length ? 'U.S.' : '', 1150, 502, 22, '#26324d'); ln(c, 1400, 800, 1400, 420, 6); c.save(); c.translate(1404, 430); c.beginPath(); c.moveTo(0, 0); c.lineTo(110, 18); c.lineTo(110, 98); c.lineTo(0, 80); c.closePath(); ink(c, '#a8433a', 3); c.restore();
    const x = silvX(T.t), b = T.at(Q('S049', 'secret'), .4) * (1 - T.at(Q('S049', 'embassy', 0, -.3), .3)); if (x < 1090) { person(c, { ...CAST.silveti, x, y: 1030, s: 1.45, t: T.t, legs: 'walk', walk: T.t * 6, expr: 'smug', arms: { l: [lerp(.3, 1.5, b), .1], r: [.5, .15] }, hold: b > .3 ? ((c, hl, hr) => poly(c, [[hl[0] - 12, hl[1] - 20], [hl[0], hl[1] - 30], [hl[0] + 12, hl[1] - 20], [hl[0], hl[1] - 4]], '#e2b13c', 2)) : null }); }
    callout(c, "Mexico's secret police", x, 640, x - 140, 400, pop(T, Q('S049', 'secret'), .4) * (x < 1090 ? 1 : 0), 20); } }),
  cams: [[240.7, 560, 780, 1.3], [Q('S049', 'secret', 0, -.1), 900, 780, 1.4, 1.2], [Q('S049', 'embassy', 0, -.1), 1150, 680, 1.8, .6]], push: .008, drift: 0, out: { type: 'push', d: .7, win: { x: 1100, y: 560, w: 100, h: 240 } } });

// ===== a2_34 Eduardo Díaz Silveti (smug cuff-adjust)
const silvPose = (t, o = {}) => ({ ...CAST.silveti, x: 1200, y: 880, s: 1.35, t, flip: 1, legs: 'sit', sitLeg: 20, expr: 'smug', ...o });
shot({ key: 'a2_34_silveti', at: Q('S050', 'his', 0, -.05), set: (c, T) => setEmbassy(c, T, { cast: (c, T) => { person(c, scottPose(T.t, { look: .8, expr: 'serious' })); const cf = T.at(Q('S050', 'eduardo'), .5); person(c, silvPose(T.t, { arms: { l: [lerp(.3, 1.5, Math.sin(cf * Math.PI)), .15], r: [.4, .15] } })); } }),
  cams: [[244.7, 960, 640, 1.2], [Q('S050', 'eduardo', 0, -.1), 1190, 640, 1.5, .7]], push: .008,
  overlay: (c, T) => { const [x, y] = toScreen(camNat(T.s, T.t), 1200, 560); callout(c, 'Eduardo Díaz Silveti', x, y, x - 360, y - 190, pop(T, Q('S051', 'silvetti', 0, -.2), .4), 30); }, out: { type: 'whip', d: .45, dir: -1 } });

// ===== a2_35 Silveti's own telling (sepia): vital to the United States
shot({ key: 'a2_35_vital', at: Q('S051', 'by', 0, -.05), set: (c, T) => setEmbassy(c, T, { cast: (c, T) => { const tp = T.at(Q('S051', 'vital'), .15) * (1 - T.at(Q('S051', 'vital', 0, .3), .2)); person(c, scottPose(T.t, { talk: T.t > Q('S051', 'scott') ? VOENV(T.t) * .9 : 0, arms: { l: [.5, .2], r: [lerp(.8, 1.2, tp), .2] } })); person(c, silvPose(T.t)); } }),
  cams: [[247.5, 960, 640, 1.1], [Q('S051', 'united', 0, -.1), 330, 280, 1.8, .7]], push: .008, overlay: (c, T) => { sepia(c, fade(T, Q('S051', 'silvettis'), .5)); hedgeTag(c, 'silveti', fade(T, Q('S051', 'silvettis'), .5), T.t); },
  out: { type: 'match', d: .7, a: [210, 140, 40], b: [1330, 740, 100], size: 240 } });

// ===== a2_36 warned: if it went wrong ... the globe wobbles, Silveti sweats
shot({ key: 'a2_36_warned', at: Q('S051', 'warned', 0, -.05), set: (c, T) => setEmbassy(c, T, { globeT: Q('S051', 'wrong'), cast: (c, T) => { const l = T.at(Q('S051', 'warned'), .5); person(c, scottPose(T.t, { lean: .12 * l, expr: 'angry', talk: VOENV(T.t) * .8, arms: { l: [.5, .2], r: [.8, .2] } })); person(c, silvPose(T.t, { expr: 'worried', sweat: T.t > Q('S051', 'wrong') })); } }),
  cams: [[252.4, 760, 640, 1.6], [Q('S051', 'wrong', 0, -.1), 1330, 760, 2.4, .6]], push: .006, overlay: (c, T) => { sepia(c, 1); hedgeTag(c, 'silveti', 1, T.t); }, out: { type: 'dissolve', d: .6 } });
SFX.push({ n: 'hit', t: Q('S051', 'wrong'), g: -18 });

// ===== a2_37 black card: World War Three.
cardShot('a2_37_card_ww3', Q('S051', 'start', 0, -.05), ['S051', 'S052'], 'World War Three.', { type: 'dissolve', d: .6 }, { len: 2.0, size: 130 });

// ===== a2_38 Tampico, 19 November 1959
shot({ key: 'a2_38_tampico', at: Q('S052', 'on', 0, -.05), set: (c, T) => setTampico(c, T, { cast: (c, T) => { for (let i = 0; i < 3; i++) person(c, { ...extra(i + 70), x: 1200 + i * 120, y: 900, s: .65, t: T.t + i }); } }),
  cams: [[256.6, 700, 560, 1.0], [Q('S052', 'officers', 0, -.2), 880, 720, 1.2, 1.2]], push: .008, overlay: (c, T) => placeCard(c, 'Tampico, 19 November 1959', fade(T, Q('S052', 'november'), .4)), out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'horn', t: Q('S052', 'november'), g: -20, len: 1 });

// ===== a2_39 Dean and Zambernardi on the bench, reading newspapers with eye-holes
function newsHole(c, x, y, w, h) { c.save(); c.translate(x, y); rect(c, -w / 2, -h / 2, w, h, '#ece6d4', 3, 2); for (let k = 0; k < 5; k++) ln(c, -w / 2 + 10, -h / 2 + 14 + k * 14, w / 2 - 10 - (k % 2) * 14, -h / 2 + 14 + k * 14, 1.4, '#8a8678'); c.restore(); }
shot({ key: 'a2_39_dean_zamb', at: Q('S052', 'his', 0, -.05), set: (c, T) => setTampico(c, T, { cast: (c, T) => {
    for (const [x, who, h] of [[740, CAST.dean, 0], [940, CAST.zamb, 1]]) { person(c, { ...who, x, y: 830, s: 1.0, t: T.t, legs: 'sit', sitLeg: 70, hold: null, arms: { l: [.3, .1, 40], r: [.3, .1, 40] }, glasses: who.glasses }); }
    for (const [x, h] of [[740, 0], [940, 1]]) { newsHole(c, x, 615, 130, 150); for (const sx of [-1, 1]) { ell(c, x + sx * 18, 600, 9, 6, '#1b1819', 0); if (!h && sx > 0) { circ(c, x - 18, 600, 10, '#2a2a30', 2.6); circ(c, x + 18, 600, 10, '#2a2a30', 2.6); } } } } }),
  cams: [[259.5, 840, 640, 1.8], [Q('S052', 'warren', 0, -.1), 760, 640, 2.0, .5], [Q('S052', 'zambranardi', 0, -.2), 920, 640, 2.0, .6]], push: .008,
  overlay: (c, T) => { const cam = camNat(T.s, T.t); let [x, y] = toScreen(cam, 740, 560); callout(c, 'Warren Dean (deputy)', x, y, x - 80, y - 240, pop(T, Q('S052', 'warren'), .4) * (1 - T.at(Q('S052', 'zambranardi', 0, -.3), .3)), 30, 48); [x, y] = toScreen(cam, 940, 560); callout(c, 'Robert Zambernardi', x, y, x + 60, y - 240, pop(T, Q('S052', 'zambranardi'), .4), -30, 48); },
  out: { type: 'match', d: .7, a: [720, 600, 50], b: PORTHOLE.slice(0, 2).concat([40]), size: 220 } });

// ===== a2_40 reportedly watched a Soviet ship unload: the crane swings the stencilled crate out
shot({ key: 'a2_40_unload', at: Q('S052', 'reportedly', 0, -.05), set: (c, T) => setTampico(c, T, { cast: (c, T) => {
    const k = ease(T.at(Q('S052', 'ship'), 1.4)), x = lerp(740, 1180, k), y = lerp(300, 640, k); ln(c, 700 + k * 400, 280, x + 380 * .2, y, 3); crate(c, x - 60, y + 200 * .0 + 190 * .42, .42, 'closed');
    c.save(); c.setLineDash([10, 8]); c.lineWidth = 3.4; c.strokeStyle = '#fbf8ef'; c.strokeRect(700, 780, 300, 160); c.restore(); } }),
  cams: [[263.6, 900, 640, 1.2], [Q('S052', 'ship', 0, -.1), 950, 440, 1.6, .7], [Q('S052', 'tampico', 0, -.1), SIGN_TAMP[0], SIGN_TAMP[1], 2.0, .6]], push: .008, overlay: (c, T) => { o_q = 'reportedly'; hedgeTag(c, 'q', fade(T, Q('S052', 'reportedly'), .4) * (1 - fade(T, Q('S052', 'tampico', 0, .3), .3)), T.t); },
  out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'rocks', t: Q('S052', 'ship'), g: -22, len: 1.2 });

// ===== a2_41 the crates onto a train under guard, bound for the capital
shot({ key: 'a2_41_train', at: Q('S053', 'the', 0, -.05), set: (c, T) => setTampico(c, T, { v: 'train_loading', cast: (c, T) => {
    const go = easeIn(T.at(Q('S053', 'capital', 0, -.2), 2.0)) * 1400; c.save(); c.translate(go, 0);
    [0, 1, 2].forEach(i => { const lk = ease(T.at(Q('S053', 'crates', 0, i * .25), .7)); crate(c, 150 + i * 480, lerp(560, 820, lk), .5, 'closed'); }); person(c, { ...CAST.guard, x: 520, y: 660, s: .9, t: T.t, legs: 'sit', sitLeg: 20, shadow: false, hold: null }); c.restore(); } }),
  cams: [[267.7, 800, 700, 1.1], [Q('S053', 'guard', 0, -.1), 600, 620, 1.8, .6], [Q('S053', 'capital', 0, -.1), SIGN_TAMP[0], 596, 1.7, .6]], push: .008, out: { type: 'dissolve', d: .9 } });
SFX.push({ n: 'hit', t: Q('S053', 'crates'), g: -16 }, { n: 'whistle', t: Q('S053', 'capital'), g: -18, len: 1 });

// ===== a2_42 two days later: the train crosses the plain
const trainX = t => lerp(-1100, 2300, clamp((t - 271.6) / 3.6));
shot({ key: 'a2_42_countryside', at: Q('S054', 'two', 0, -.05), set: (c, T) => setRail(c, T, { v: 'countryside', cast: (c, T) => {
    const x = trainX(T.t); c.save(); c.translate(x, 0); rect(c, 0, 760, 220, 120, '#3f5a46', LW, 8); rect(c, 140, 700, 70, 80, '#2a2a30', LW, 4); ln(c, 40, 760, 40, 690, 12); circ(c, 40, 680, 18, '#b9b9bd', 2.6); for (const wx of [40, 120, 190]) circ(c, wx, 890, 28, '#1d1c20', LW); crate(c, 260, 860, .5, 'closed'); rect(c, 240, 860, 360, 20, '#3a3226', LW, 2); for (const wx of [280, 560]) circ(c, wx, 896, 24, '#1d1c20', LW); const sm = T.t * 3; for (let i = 0; i < 4; i++) { c.save(); c.globalAlpha = .4 - i * .08; circ(c, 40 - i * 40 - ((sm * 20) % 40), 640 - i * 36, 26 + i * 8, '#d9d6cf', 0); c.restore(); } c.restore(); } }),
  cams: [[271.6, 900, 700, 1.0], [Q('S054', 'later', 0, .6), 1300, 740, 1.15, 2.5]], push: .006, drift: 0, overlay: (c, T) => placeCard(c, '21 November 1959', fade(T, Q('S054', 'november'), .4)), out: { type: 'whip', d: .45, dir: 1 } });

// ===== a2_43 the exhibition opened at the Auditorio Nacional: a ribbon cut
shot({ key: 'a2_43_auditorio', at: Q('S054', 'opened', 0, -.05), set: (c, T) => setFacade(c, T, { v: 'auditorio', cast: (c, T) => {
    const cut = T.at(Q('S054', 'opened'), .3); for (const sx of [-1, 1]) curve(c, 960, 770, 960 + sx * 160, 780 + cut * 60, 960 + sx * 320, 770 + cut * 110, 8, '#a8433a');
    for (let i = 0; i < 7; i++) person(c, { ...extra(i + 80), x: 560 + i * 140, y: 1000 + (i % 2) * 20, s: .75, t: T.t + i }); const sc = Math.sin(cut * Math.PI * 3); c.save(); c.translate(960, 770); c.rotate(.2 + sc * .1); ln(c, 0, 0, 40, -40, 5); ln(c, 0, 0, 40, 40, 5); circ(c, -10, -12, 9, null, 3); circ(c, -10, 12, 9, null, 3); c.restore(); } }),
  cams: [[275.0, 960, 560, 1.0], [Q('S054', 'auditorio', 0, -.1), SIGN_AUD[0], SIGN_AUD[1], 1.8, .6]], push: .008, out: { type: 'push', d: .8, win: AUD_DOORS } });
SFX.push({ n: 'pop', t: Q('S054', 'opened'), g: -12 });

// ===== a2_44 more than a million people came through its doors
shot({ key: 'a2_44_million', at: Q('S055', 'according', 0, -.05), set: (c, T) => setFacade(c, T, { v: 'auditorio_doors', countT: Q('S055', 'million'), cast: (c, T) => { for (let i = 0; i < 10; i++) { const x = ((T.t * 90 + i * 150) % 1500) - 100; person(c, { ...extra(i + 90), x: 300 + x, y: 1000, s: .75, t: T.t * 2 + i, legs: 'walk', walk: T.t * 6 + i }); } } }),
  cams: [[278.1, 960, 620, 1.2], [Q('S055', 'million', 0, -.1), 1380, 742, 2.4, .5], [Q('S055', 'doors', 0, -.1), 960, 680, 1.3, .7]], push: .008, overlay: tagOv('maysh', 'maich', 'S055'), out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'crowdtalk', t: Q('S055', 'million'), g: -22, len: 2.5 });

// ===== a2_45 the Soviets weren't taking chances: rope, chain, heavier chain
shot({ key: 'a2_45_chances', at: Q('S056', 'but', 0, -.05), set: (c, T) => setExhibitHall(c, T, { v: 'day_crowd', clock: false, crowd: 1, crowdN: 3, cast: (c, T) => {
    const t = T.t, ch = T.at(Q('S056', 'soviets'), .5), ch2 = T.at(Q('S056', 'chances'), .5);
    for (const sx of [-1, 1]) for (const dy of [0]) { rect(c, 1640 + sx * 220 - 10, 780, 20, 100, '#b8923a', 2.6, 3); circ(c, 1640 + sx * 220, 776, 14, '#b8923a', 2.6); }
    const sag = (x1, x2, y, kind) => { c.beginPath(); c.moveTo(x1, y); c.quadraticCurveTo((x1 + x2) / 2, y + 40, x2, y); c.lineWidth = kind === 'rope' ? 8 : 6; c.strokeStyle = kind === 'rope' ? '#7a2335' : '#6a6e78'; c.stroke(); if (kind !== 'rope') { c.setLineDash([12, 6]); c.lineWidth = kind === 'heavy' ? 10 : 5; c.strokeStyle = '#1b1819'; c.stroke(); c.setLineDash([]); } };
    sag(1420, 1860, 790, ch < .5 ? 'rope' : 'chain'); if (ch2 > 0) { c.save(); c.globalAlpha = ch2; sag(1420, 1860, 830, 'heavy'); c.restore(); }
    person(c, { ...CAST.guard, x: 1380, y: 1050, s: 1.0, t, arms: { r: [lerp(.3, 1.2, Math.sin(ch * Math.PI)), .1] } }); person(c, { ...CAST.guard, x: 1900, y: 1050, s: 1.0, t, flip: 1 }); } }),
  cams: [[282.4, 1560, 780, 1.3], [Q('S056', 'chances', 0, -.1), 1640, 840, 2.0, .6]], push: .008,
  out: { type: 'match', d: .7, a: [1640, 704, 312], b: [1640, 704, 312], size: 560 } });
SFX.push({ n: 'tick', t: Q('S056', 'soviets'), g: -16 }, { n: 'hit', t: Q('S056', 'chances'), g: -16 });

// ===== a2_46 guards ring the Lunik, 24 hours a day
shot({ key: 'a2_46_guards', at: Q('S057', 'they', 0, -.05), set: (c, T) => setExhibitHall(c, T, { v: 'night_guarded', dark: (Math.floor((T.t - 287.8) / .35) % 2 && T.t > 287.8) ? .1 : .7, h: 9 + Math.max(0, T.t - Q('S057', '24')) * 9, m: Math.max(0, T.t - Q('S057', '24')) * 100, cast: (c, T) => guardRow(c, T, [1380, 1500, 1780, 1900, 1260, 2000], 1050, 1.0, 9999) }),
  cams: [[285.8, 1500, 760, 1.0], [Q('S057', '24', 0, -.1), 960, 140, 2.0, .6]], push: .006, out: { type: 'dissolve', d: .8 } });
SFX.push({ n: 'clock', t: Q('S057', '24'), g: -18, len: 1.5 });

// ===== a2_47 the man reportedly responsible: Boris Kolomyakov strides in
const koloX = t => lerp(2000, 1100, ease(clamp((t - 289.8) / 3.2)));
shot({ key: 'a2_47_diplomat', at: Q('S058', 'the', 0, -.05), set: (c, T) => setExhibitHall(c, T, { v: 'night_guarded', dark: .6, clock: false, cast: (c, T) => { guardRow(c, T, [300, 460, 620], 1050, .9, 9999); person(c, { ...CAST.kolo, x: koloX(T.t), y: 1030, s: 1.3, t: T.t, flip: 1, legs: T.t < 293 ? 'walk' : 'stand', walk: T.t * 5, hold: null }); } }),
  cams: [[289.7, 1400, 800, 1.3], [Q('S058', 'diplomat', 0, -.1), 1100, 740, 1.6, .9]], push: .008, overlay: (c, T) => { o_q = 'reportedly'; hedgeTag(c, 'q', fade(T, Q('S058', 'reportedly'), .4) * (1 - fade(T, Q('S058', 'diplomat'), .3)), T.t); },
  out: { type: 'match', d: .6, a: [1100, 708, 160], b: [1100, 708, 160], size: 400 } });

// ===== a2_48 KGB (according to Maysh): the spy shadow on the wall
shot({ key: 'a2_48_kgb', at: Q('S058', 'boris', 0, -.05), set: (c, T) => setExhibitHall(c, T, { v: 'night_guarded', dark: .6, clock: false, cast: (c, T) => {
    const k = easeOut(T.at(Q('S058', 'kgb'), .7)); c.save(); c.globalAlpha = .6 * k; c.fillStyle = '#05040a'; c.translate(1300, 760); c.beginPath(); c.ellipse(0, -330, 60, 70, 0, 0, TAU); c.fill(); c.beginPath(); c.roundRect(-110, -270, 220, 300, 80); c.fill(); c.beginPath(); c.moveTo(-130, -380); c.lineTo(130, -380); c.lineTo(100, -350); c.lineTo(-100, -350); c.closePath(); c.fill(); c.beginPath(); c.roundRect(-60, -470, 120, 100, 14); c.fill(); c.restore();
    person(c, { ...CAST.kolo, x: 1100, y: 1030, s: 1.3, t: T.t, flip: 1 }); callout(c, 'Boris Kolomyakov', 1100, 560, 760, 300, pop(T, Q('S058', 'boris'), .4) * (1 - T.at(Q('S058', 'kgb'), .3)), 30); } }),
  cams: [[294.0, 1100, 740, 1.8], [Q('S058', 'kgb', 0, -.2), 1200, 640, 1.0, 1.2]], push: .006, subY: 112, overlay: tagOv('maysh', 'maich', 'S058'),
  out: { type: 'match', d: .7, a: [1300, 360, 200], b: [1100, 420, 200], size: 420 } });
SFX.push({ n: 'hit', t: Q('S058', 'kgb'), g: -18 });
