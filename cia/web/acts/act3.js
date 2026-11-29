// ---------- Act 3 (4:59–7:52, S059–S098): the weak spot, the plan, the specialists, the switch, the deadpan checker. STORYBOARD §D Act 3 ----------
function chalkL(c, text, x, y, size, k = 1, col = CHALK) { if (k <= 0) return; c.save(); c.font = `700 ${size}px Caveat`; const w = c.measureText(text).width; c.beginPath(); c.rect(x - 10, y - size, (w + 20) * clamp(k), size * 2); c.clip(); c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(text, x, y); c.restore(); }
const kk = (T, id, w, n = 0, d = .5, off = 0) => T.at(Q(id, w, n, off), d);
// the plan chain on the board (a3_02 builds it, a3_03 shows it complete)
function planChain(c, T, st) { const box = (x, txt, k) => { chalkRect(c, x, 380, 220, 160, k); chalkT(c, txt, x + 110, 460, 46, k); };
  box(280, 'HALL', st.hall); box(660, 'CRATES', st.crates); box(1040, 'TRUCKS', st.trucks);
  chalkLine(c, 500, 460, 660, 460, st.crates, { w: 5 }); chalkLine(c, 880, 460, 1040, 460, st.trucks, { w: 5 }); chalkLine(c, 1260, 460, 1340, 460, st.end, { w: 5 });
  if (st.end > 0) { chalkMan(c, 1420, 540, 1.1, st.end); chalkLine(c, 1380, 520, 1470, 520, st.end, { w: 6 }); }
  if (st.weak > 0) { chalkCircle(c, 1420, 450, 110, 130, st.weak, { col: '#ffd98a', w: 6 }); chalkT(c, 'WEAK SPOT', 1420, 300, 56, st.weak, { col: '#ffd98a' }); } }
const planState = (T, over = {}) => ({ hall: 1, crates: 1, trucks: 1, end: 1, weak: 0, ...over });

// ===== a3_01 breaking in at night was impossible
shot({ key: 'a3_01_impossible', at: Q('S059', 'breaking', 0, -.05), set: (c, T) => setOps(c, T, { board: (c, T) => {
    const k = kk(T, 'S059', 'hall', 0, .6, -.3); chalkHall(c, 400, 230, k); [[400, 370], [400, 510], [1100, 370], [1100, 510], [700, 230], [700, 630]].forEach(([x, y], i) => chalkX(c, x - (x < 700 ? 60 : -60), y + (y > 400 && y < 600 ? 0 : y < 400 ? -40 : 40), 24, T.at(299.9 + i * .1, .25)));
    const n = T.at(Q('S059', 'night'), 1.2); if (n > 0) chalkStroke(c, c => { c.moveTo(170, 440); c.lineTo(lerp(170, 330, clamp(n * 3)), 440); }, 1, { dash: 1, w: 5 }); },
    cast: (c, T) => { const im = T.at(Q('S059', 'impossible'), .5); if (im > 0) { c.save(); c.beginPath(); c.rect(240, 360, 1100 * im, 200); c.clip(); chalkT(c, 'IMPOSSIBLE', 800, 460, 170, 1, { col: '#ff8a7a', rot: -.08 }); c.restore(); } } }),
  cams: [[299.6, 860, 460, 1.2], [Q('S059', 'impossible', 0, -.1), 800, 460, 1.7, .6]], push: .008, out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'pencil', t: 299.7, g: -14, len: 1.2 }, { n: 'hit', t: Q('S059', 'impossible'), g: -16 });

// ===== a3_02 so the Americans stopped looking at the exhibition... after it closed
shot({ key: 'a3_02_after', at: Q('S060', 'so', 0, -.05), set: (c, T) => setOps(c, T, { board: (c, T) => {
    const er = T.at(Q('S060', 'stopped'), .9), hall = 1 - er; if (hall > 0) { c.save(); c.beginPath(); c.rect(240 + 1100 * er, 200, 1100, 500); c.clip(); chalkHall(c, 400, 230, 1); c.restore(); } if (er > 0 && er < 1) { c.save(); c.translate(240 + 1100 * er, 450); c.rotate(-.1); rect(c, -40, -60, 80, 120, '#c9a66b', 3, 8); rect(c, -40, 30, 80, 30, '#3a3a42', 3, 6); c.restore(); }
    planChain(c, T, { hall: T.at(Q('S060', 'started'), .5), crates: T.at(Q('S060', 'started', 0, .5), .5), trucks: T.at(Q('S060', 'started', 0, 1.0), .5), end: 0, weak: 0 });
    const ac = T.at(Q('S060', 'after'), .6); if (ac > 0) { chalkT(c, 'AFTER IT CLOSES', 760, 300, 80, ac, { col: '#ffd98a' }); chalkLine(c, 560, 340, 330, 380, ac, { w: 6, col: '#ffd98a' }); } } }),
  cams: [[302.5, 860, 440, 1.2], [Q('S060', 'started'), 760, 450, 1.3, .8], [Q('S060', 'after', 0, -.2), 600, 330, 1.8, .6]], push: .008, out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'slide', t: Q('S060', 'stopped'), g: -16, len: .8 }, { n: 'pencil', t: Q('S060', 'started'), g: -14, len: 1.2 });

// ===== a3_03 the weak spot at the end of the line
shot({ key: 'a3_03_weakspot', at: Q('S061', 'they', 0, -.05), set: (c, T) => setOps(c, T, { board: (c, T) => { planChain(c, T, planState(T, { end: 1, weak: T.at(Q('S061', 'weak'), .6) })); chalkT(c, 'AFTER IT CLOSES', 760, 300, 80, 1, { col: '#ffd98a' }); } }),
  cams: [[308.1, 1100, 450, 1.3], [Q('S061', 'weak', 0, -.1), 1400, 470, 1.9, .7], [Q('S061', 'line', 0, -.1), 1420, 480, 2.4, .5]], push: .008,
  out: { type: 'push', d: .8, win: { x: 280, y: 390, w: 240, h: 180 } } });
SFX.push({ n: 'pencil', t: Q('S061', 'weak'), g: -14, len: .8 });

// ===== a3_04 the show ended: crated
shot({ key: 'a3_04_crated', at: Q('S062', 'when', 0, -.05), set: (c, T) => setExhibitHall(c, T, { v: 'packing', lunik: false, clock: false, bannerK: ease(T.at(Q('S062', 'ended'), 1.4)), cast: (c, T) => {
    for (const [x, w] of [[500, 160], [650, 120], [1450, 200]]) ell(c, x, 1000, w, 18, '#d9b878', 2.4);
    crate(c, 700, 900, .8, 'closed'); const h = T.at(Q('S062', 'crated'), .18), sw = Math.sin(clamp(h) * Math.PI);
    person(c, { ...extra(100), x: 1500, y: 1040, s: 1.0, t: T.t, flip: 1, legs: T.t > Q('S062', 'crated') - 1 ? 'walk' : 'stand', walk: T.t * 6, arms: { r: [1.5 + sw * .6, .1] }, hold: (c, hl, hr) => { c.save(); c.translate(hr[0], hr[1]); c.rotate(-.8 + sw * 1.2); ln(c, 0, 0, 0, -50, 6, '#8a5f3b'); rect(c, -16, -66, 32, 18, '#6a6e78', 2.6, 3); c.restore(); } });
    person(c, { ...extra(101), x: 1200, y: 1040, s: 1.0, t: T.t + 1 }); } }),
  cams: [[311.2, 1000, 640, 1.15], [Q('S062', 'crated', 0, -.2), 900, 800, 1.9, .6]], push: .008, out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'hit', t: Q('S062', 'crated'), g: -10 }, { n: 'whoosh1', t: Q('S062', 'ended'), g: -22 });

// ===== a3_05 loaded onto trucks, driven to a rail yard
const lotTruck = (c, T, x, st, off = 0) => flatbed(c, x + off, 900, .4, { t: T.t, state: st || 'closed', moving: off > 1 });
shot({ key: 'a3_05_trucks', at: Q('S062', 'loaded', 0, -.05), set: (c, T) => setLot(c, T, { cast: (c, T) => { const dr = ease(T.at(Q('S062', 'driven'), 2.0)) * 1500; lotTruck(c, T, 240); lotTruck(c, T, 700); lotTruck(c, T, 1160, 'closed', dr); } }),
  cams: [[314.0, 960, 700, 1.0], [Q('S062', 'trucks', 0, -.1), 700, 760, 1.35, .6], [Q('S062', 'rail', 0, -.3), LOT_SIGN[0], LOT_SIGN[1], 2.0, .8]], push: .008, out: { type: 'whip', d: .45, dir: 1 } });

// ===== a3_06 a single Soviet checker logs each crate (THUNK)
const checkerPose = (t, o = {}) => ({ ...CAST.checker, x: 740, y: 836, s: 1.3, t, legs: 'sit', sitLeg: 20, ...o });
function checkerTable(c) { rect(c, 600, 820, 280, 22, '#8a6a4a', LW, 3); ln(c, 630, 842, 600, 930, 6); ln(c, 850, 842, 880, 930, 6); }
shot({ key: 'a3_06_checker', at: Q('S063', 'there', 0, -.05), set: (c, T) => setRailYard(c, T, { cast: (c, T) => {
    const t = T.t, lg = Math.sin(t * 6) * (t > Q('S063', 'log') && t < Q('S063', 'log') + 1 ? 1 : 0), st = T.at(Q('S063', 'arrived'), .15);
    person(c, checkerPose(t, { arms: { l: [-.05, .25], r: [-.05, .25] }, headDy: st * 5 })); checkerTable(c); rect(c, 790, 790, 40, 30, '#7a5232', 2.6, 4);
    const rl = easeOut(T.at(Q('S063', 'crate', 0, -.3), 1.2)); flatbed(c, lerp(-900, 120, rl), 960, .42, { t, moving: rl < 1, state: 'closed', lights: true });
    callout(c, 'the Soviet checker', 740, 600, 520, 380, pop(T, Q('S063', 'checker'), .4) * (1 - T.at(Q('S063', 'log'), .3)), -30); stampMark(c, 900, 760, 'CHECKED', T.at(Q('S063', 'arrived'), .2), '#7a2335', -.1, 34); } }),
  cams: [[317.0, 900, 640, 1.15], [Q('S063', 'checker', 0, -.1), 740, 650, 1.6, .7], [Q('S063', 'crate', 0, -.2), 520, 700, 1.3, .8]], push: .008,
  out: { type: 'match', d: .7, a: [740, 490, 120], b: [605, 665, 120], size: 300 } });
SFX.push({ n: 'stamp', t: Q('S063', 'arrived'), g: -8 }, { n: 'pencil', t: Q('S063', 'log'), g: -16, len: .8 });

// ===== a3_07 no way to contact his colleagues
shot({ key: 'a3_07_nophone', at: Q('S064', 'the', 0, -.05), set: (c, T) => setRailYard(c, T, { cast: (c, T) => {
    person(c, checkerPose(T.t, { arms: { l: [-.05, .25], r: [-.05, .25] } })); checkerTable(c); const np = pop(T, Q('S064', 'contact'), .4); if (np > 0) { c.save(); c.globalAlpha = np; hand(c, 'no phone', 640, 585, 30, '#fbf8ef', { stroke: 4, strokeCol: 'rgba(22,16,22,.8)', align: 'center' }); c.restore(); }
    const g = T.at(Q('S064', 'grounds'), 1.2); if (g > 0) { c.save(); c.setLineDash([12, 12]); c.lineWidth = 5; c.strokeStyle = '#fbf8ef'; c.beginPath(); c.moveTo(860, 700); c.lineTo(860 + 1000 * g, 700); c.stroke(); c.restore(); if (g > .6) chalkX(c, 1300, 700, 36, 1, '#ff8a7a'); } } }),
  cams: [[320.5, 740, 640, 1.2], [Q('S064', 'contact', 0, -.1), 605, 665, 2.2, .6], [Q('S064', 'colleagues', 0, .3), 960, 600, 1.0, 1.0], [Q('S064', 'grounds'), 960, 620, .86, .9]], push: .006,
  out: { type: 'push', d: .7, win: { x: 690, y: 690, w: 100, h: 135 } } });

// ===== a3_08 no schedule: the blank page, then his deadpan face
shot({ key: 'a3_08_schedule', at: Q('S065', 'and', 0, -.05), set: (c, T) => setRailYard(c, T, { cast: (c, T) => {
    person(c, checkerPose(T.t, { arms: { l: [-.05, .25], r: [-.05, .25] }, hold: null })); checkerTable(c);
    const fl = Math.floor(clamp((T.t - Q('S065', 'telling')) / .5)); c.save(); c.translate(740, 757); rect(c, -62, -80, 124, 160, '#8a5f3b', 3, 4); rect(c, -54, -70, 108, 140, '#f4f2ea', 1.8); rect(c, -14, -88, 28, 14, '#a9a9ad', 2, 3); sign(c, 'SCHEDULE', 0, -48, 14, INK); for (let r = 0; r < 4; r++) ln(c, -40, -20 + r * 22, 40, -20 + r * 22, 1.2, '#c9d2dc'); const f = T.at(Q('S065', 'telling', 0, .3), .35); if (f > 0 && f < 1) { c.save(); c.rotate(-f * .6); c.translate(0, -f * 20); c.globalAlpha = 1 - f; rect(c, -54, -70, 108, 140, '#f4f2ea', 1.8); c.restore(); } c.restore(); } }),
  cams: [[326.5, 740, 757, 3.6], [Q('S065', 'arrive'), 740, 640, 1.7, .9]], push: .006, out: { type: 'match', d: .7, a: [740, 757, 100], b: [870, 445, 700], size: 700 } });
SFX.push({ n: 'page', t: Q('S065', 'telling', 0, .3), g: -16 }, { n: 'page', t: Q('S065', 'telling', 0, .8), g: -16 });

// ===== a3_09 the train was ruled out; the truck, circled hard
shot({ key: 'a3_09_train_out', at: Q('S066', 'intercepting', 0, -.05), set: (c, T) => setOps(c, T, { board: (c, T) => {
    const k = kk(T, 'S066', 'train', 0, .8, -.3); c.save(); c.translate(400, 500); chalkRect(c, -150, -70, 200, 70, k); chalkRect(c, 50, -110, 70, 110, k); chalkRect(c, -90, -100, 40, 30, k); for (const wx of [-110, -50, 10, 80]) chalkCircle(c, wx, 20, 22, 22, k); chalkRect(c, -300, -50, 130, 50, k); c.restore(); chalkX(c, 380, 450, 150, T.at(Q('S066', 'ruled'), .5));
    const fr = kk(T, 'S066', 'freight', 0, .8, -.3); c.save(); c.translate(900, 560); chalkRect(c, -120, -80, 240, 80, fr); for (const wx of [-70, 70]) chalkCircle(c, wx, 20, 22, 22, fr); chalkLine(c, 0, -80, 0, -300, fr); chalkLine(c, 0, -300, 160, -300, fr); chalkLine(c, 160, -300, 160, -240, fr); c.restore(); chalkX(c, 900, 440, 110, T.at(Q('S066', 'freight', 0, .8), .5));
    const tr = kk(T, 'S067', 'truck', 0, .5, -.1); chalkTruck(c, 1330, 520, 1.9, tr); for (let i = 0; i < 3; i++) chalkCircle(c, 1330, 430, 190 + i * 14, 140 + i * 10, T.at(Q('S067', 'truck', 0, .15 + i * .22), .3), { w: 7, col: '#ffd98a' }); } }),
  cams: [[330.5, 450, 480, 1.6], [Q('S066', 'freight', 0, -.2), 900, 460, 1.7, .7], [Q('S067', 'truck', 0, -.1), 1330, 450, 2.0, .6]], push: .006, out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'pencil', t: Q('S066', 'train'), g: -14, len: .8 }, { n: 'hit', t: Q('S066', 'ruled'), g: -16 }, { n: 'pencil', t: Q('S067', 'truck'), g: -14, len: 1 });

// ===== a3_10 the plan was simple... and nearly impossible (the chalk snaps)
shot({ key: 'a3_10_plan', at: Q('S068', 'the', 0, -.05), set: (c, T) => setOps(c, T, { board: (c, T) => { chalkLine(c, 400, 450, 400 + 700 * kk(T, 'S068', 'simple', 0, 1.0), 450, 1, { w: 8 }); if (T.t > Q('S068', 'impossible')) chalkLine(c, 1100, 450, 1150, 470, 1, { w: 8 }); },
  cast: (c, T) => { const t = T.t, sn = T.at(Q('S068', 'impossible'), .3), wr = T.at(Q('S068', 'simple'), 1.0), lk = sn > .3 ? 1 : 0;
    person(c, { ...CAST.scott, x: 560, y: 1030, s: 1.25, t, arms: { l: [.3, .15], r: [lerp(2.0, 1.5, wr) + Math.sin(t * 9) * .1 * (wr < 1 ? 1 : 0), .1] } }); person(c, { ...CAST.dean, x: 860, y: 1030, s: 1.25, t, look: lk ? 1.0 : -.3, expr: lk ? 'worried' : 'neutral' }); person(c, { ...CAST.zamb, x: 1160, y: 1030, s: 1.25, t, hold: null, arms: {}, look: lk ? -1 : -.3, expr: lk ? 'worried' : 'think' });
    if (sn > 0) { c.save(); c.translate(660 + sn * 20, 760 + sn * sn * 200); c.rotate(sn * 3); rect(c, -20, -5, 40, 10, '#f4f0e6', 2, 2); c.restore(); } } }),
  cams: [[337.3, 860, 720, 1.3], [Q('S068', 'impossible', 0, -.1), 720, 720, 1.7, .6]], push: .008, out: { type: 'push', d: .8, win: { x: 300, y: 200, w: 600, h: 400 } } });
SFX.push({ n: 'pencil', t: Q('S068', 'simple'), g: -14, len: 1 }, { n: 'hit', t: Q('S068', 'impossible'), g: -20 });

// ===== a3_11 steps 1–2    a3_12 steps 3–4    a3_13 steps 5–7 (the list builds across three shots)
const STEPS = [['1. LAST TRUCK OUT', 'S069', 'last', 200], ['2. TAKE IT ON THE WAY', 'S070', 'take', 290], ['3. HIDE IT OVERNIGHT', 'S071', 'hide', 380], ['4. TAKE IT APART', 'S072', 'take', 470], ['5. PHOTOGRAPH EVERYTHING', 'S072', 'photograph', 560], ['6. PUT IT BACK', 'S072', 'put', 650], ['7. DELIVER BEFORE THE CHECKER RETURNS', 'S072', 'deliver', 740]];
function stepList(c, T, upTo) { STEPS.forEach(([txt, id, w, y], i) => { if (i < upTo) chalkL(c, txt, 260, y, 60, i === upTo - 1 || true ? T.at(Q(id, w, 0, -.1), .7) : 1); });
  const art = (i, f) => { const k = T.at(Q(STEPS[i][1], STEPS[i][2], 0, .4), .8); if (i < upTo) f(k); };
  art(0, k => { for (let j = 0; j < 4; j++) chalkTruck(c, 1000 + j * 130, 220, .5, k); chalkCircle(c, 1000 + 3 * 130, 195, 60, 50, k, { col: '#ffd98a', w: 5 }); });
  art(1, k => { chalkLine(c, 1000, 330, 1400, 300, k, { w: 6 }); chalkLine(c, 1400, 300, 1360, 260, k); chalkLine(c, 1400, 300, 1350, 330, k); });
  art(2, k => { chalkTruck(c, 1080, 420, .8, k); chalkCircle(c, 1360, 400, 30, 24, k); chalkLine(c, 1360, 420, 1360, 440, k); });
  art(3, k => { chalkLine(c, 1050, 440, 1250, 520, k, { w: 6 }); chalkLine(c, 1050, 520, 1250, 440, k, { w: 6 }); chalkCircle(c, 1060, 430, 18, 18, k); chalkCircle(c, 1060, 530, 18, 18, k); });
  art(4, k => { chalkRect(c, 1050, 520, 240, 160, k); for (const [dx, dy] of [[0, 0], [240, 0], [0, 160], [240, 160]]) { chalkLine(c, 1050 + dx, 520 + dy, 1050 + dx + (dx ? -30 : 30), 520 + dy, k, { w: 6 }); chalkLine(c, 1050 + dx, 520 + dy, 1050 + dx, 520 + dy + (dy ? -30 : 30), k, { w: 6 }); } });
  art(5, k => { chalkStroke(c, c => { c.moveTo(1300, 640); c.quadraticCurveTo(1200, 580, 1100, 650); }, k, { w: 6 }); chalkLine(c, 1100, 650, 1130, 620, k); chalkLine(c, 1100, 650, 1140, 665, k); });
  art(6, k => { chalkMan(c, 1250, 800, .6, k); c.save(); c.translate(1420, 700); chalkCircle(c, 0, 0, 70, 70, k); chalkLine(c, 0, 0, 0, -45, k); chalkLine(c, 0, 0, 30, 20, k); chalkT(c, '7:00 A.M.', 0, 100, 40, k); c.restore(); }); }
shot({ key: 'a3_11_steps12', at: Q('S069', 'make', 0, -.05), set: (c, T) => setOps(c, T, { board: (c, T) => stepList(c, T, 2) }),
  cams: [[341.6, 760, 300, 1.4], [Q('S070', 'take', 0, -.2), 900, 320, 1.4, .7]], push: .008, out: { type: 'whip', d: .45, dir: 1 } });
shot({ key: 'a3_12_steps34', at: Q('S071', 'hide', 0, -.05), set: (c, T) => setOps(c, T, { board: (c, T) => stepList(c, T, 4) }),
  cams: [[346.0, 900, 420, 1.4], [Q('S072', 'take', 0, -.2), 900, 520, 1.4, .8]], push: .008, out: { type: 'push', d: .8, win: { x: 1050, y: 520, w: 240, h: 160 } } });
shot({ key: 'a3_13_steps57', at: Q('S072', 'photograph', 0, -.05), set: (c, T) => setOps(c, T, { board: (c, T) => stepList(c, T, 7) }),
  cams: [[350.1, 900, 520, 1.3], [Q('S072', 'deliver', 0, -.1), 950, 700, 1.5, .8], [Q('S072', 'morning', 0, -.2), 1420, 700, 2.3, .6]], push: .006, out: { type: 'push', d: .8, win: OPS_WIN } });
SFX.push(...[['S069', 'last'], ['S070', 'take'], ['S071', 'hide'], ['S072', 'take'], ['S072', 'photograph'], ['S072', 'put'], ['S072', 'deliver']].map(([i, w]) => ({ n: 'pencil', t: Q(i, w), g: -16, len: .8 })));

// ===== a3_14 four specialists fly in: four heads in four portholes
const planeX = t => lerp(200, 1300, ease(clamp((t - 355.6) / 3.4)));
const portPos = (t, i) => [planeX(t) - 270 + i * 90, 430];
shot({ key: 'a3_14_flewin', at: Q('S073', 'for', 0, -.05), set: (c, T) => setStreetMx(c, T, { v: 'embassy_day', cast: (c, T) => {
    const x = planeX(T.t); c.save(); c.translate(x, 400); c.beginPath(); c.ellipse(0, 0, 360, 80, 0, 0, TAU); ink(c, '#d9dde3', LW); c.save(); c.beginPath(); c.ellipse(0, 0, 360, 80, 0, 0, TAU); c.clip(); c.fillStyle = 'rgba(0,0,0,.14)'; c.fillRect(-360, 20, 720, 80); rect(c, -360, 10, 720, 12, '#2f5a8a', 0); c.restore(); poly(c, [[-40, -20], [20, -170], [60, -170], [50, -20]], '#c9ccd2', LW); poly(c, [[-300, -20], [-340, -120], [-300, -120], [-230, -30]], '#c9ccd2', LW); circ(c, 380, 0, 26, '#8a8d96', LW); c.restore();
    [[P.skin1, '#b5563a'], [P.skin2, '#cfcfd2'], [P.skin1, '#2a221d'], [P.skin3, '#1c1a1e']].forEach(([sk, hc], i) => { const [px, py] = portPos(T.t, i); circ(c, px, py, 30, '#2a3550', 3.4); const k = T.at(Q('S073', 'four'), .4 + i * .15); if (k > 0) { c.save(); c.beginPath(); c.arc(px, py, 28, 0, TAU); c.clip(); circ(c, px, py + 6, 22 * k, sk, 0); ell(c, px, py - 10, 20 * k, 9 * k, hc, 0); circ(c, px - 8, py + 2, 2.4, INK, 0); circ(c, px + 8, py + 2, 2.4, INK, 0); c.restore(); } }); } }),
  cams: [[355.6, 800, 420, 1.0], [Q('S073', 'four', 0, -.2), planeX(358.0) - 180, 430, 2.3, .8]], push: .006, drift: 0, out: { type: 'match', d: .7, a: [planeX(359.0) - 90, 430, 64], b: [1400, 260, 128], size: 260 } });
SFX.push({ n: 'whoosh2', t: 355.7, g: -16 });

// ===== a3_15 "Finer's report": the Factory Markings Center
shot({ key: 'a3_15_fmc', at: Q('S073', 'from', 0, -.05), set: (c, T) => setDesk(c, T, { cast: (c, T) => {
    const op = ease(T.at(Q('S073', 'finers'), .8)); rect(c, 500, 150, 1000, 760, '#d9b878', LW, 6); rect(c, 520, 170, 960, 720, '#f1ead6', 2.6, 3); rect(c, 500, 130, 340, 36, '#d9b878', LW, 6); sign(c, "FINER'S REPORT", 670, 148, 26, INK);
    for (let r = 0; r < 6; r++) ln(c, 580, 360 + r * 70, 1380 - (r % 3) * 80, 360 + r * 70, 1.4, '#9aa0aa'); typed(c, 'FACTORY MARKINGS CENTER', 580, 300, 44, T.at(Q('S073', 'factory'), 1.1)); sign(c, 'SECRET', 980, 220, 56, '#a8433a'); circ(c, 1400, 260, 64, null, 5); c.save(); c.strokeStyle = '#a8433a'; c.lineWidth = 5; c.beginPath(); c.arc(1400, 260, 64, 0, TAU); c.stroke(); c.restore(); sign(c, 'SECRET', 1400, 262, 24, '#a8433a');
    c.save(); c.translate(0, -op * 80); c.restore(); } }),
  cams: [[358.9, 980, 540, 1.0], [Q('S073', 'factory', 0, -.1), 900, 300, 2.2, .6]], push: .008, overlay: tagOv('finer', 'report', 'S073'), out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'paper', t: Q('S073', 'finers'), g: -14, len: .5 }, { n: 'pencil', t: Q('S073', 'factory'), g: -14, len: 1.2 });

// ===== a3_16 reading stamps, labels and serial numbers on enemy equipment
shot({ key: 'a3_16_expertise', at: Q('S074', 'their', 0, -.05), set: (c, T) => setDesk(c, T, { cast: (c, T) => {
    rect(c, 560, 270, 800, 540, '#6a6e78', LW, 14); for (const [x, y] of [[600, 310], [1320, 310], [600, 770], [1320, 770]]) circ(c, x, y, 10, '#4a4e58', 3);
    circ(c, 800, 470, 60, '#7d8190', 3.4); sign(c, 'ЦК-5', 800, 470, 36, '#c8433a'); rect(c, 920, 400, 260, 120, '#d9d4c8', 3, 3); sign(c, 'СССР / ИЗД. 7', 1050, 440, 24, INK, { maxW: 230 }); sign(c, 'ГОСТ 59', 1050, 488, 24, INK); rect(c, 960, 600, 320, 70, '#c9ccd2', 3, 3); sign(c, '№ 4471-Ж', 1120, 636, 38, INK);
    chalkCircle(c, 800, 470, 90, 90, T.at(Q('S074', 'stamps'), .5), { col: '#ff6a5a', w: 5 }); chalkCircle(c, 1050, 460, 160, 90, T.at(Q('S074', 'labels'), .5), { col: '#ff6a5a', w: 5 }); chalkCircle(c, 1120, 635, 190, 56, T.at(Q('S074', 'serial'), .5), { col: '#ff6a5a', w: 5 });
    const pos = [[800, 470], [1050, 460], [1120, 636]], i = T.t < Q('S074', 'labels') ? 0 : T.t < Q('S074', 'serial') ? 1 : 2, j = Math.min(2, i + 1), f = i === 0 ? ease(T.at(Q('S074', 'expertise'), .8)) : 1; const mx = i === 0 ? lerp(400, 800, f) : pos[i][0], my = i === 0 ? lerp(300, 470, f) : pos[i][1]; circ(c, mx + 10, my - 10, 70, 'rgba(200,225,245,.3)', 5); ln(c, mx + 60, my + 40, mx + 130, my + 120, 12, '#5a3d26');
    const en = pop(T, Q('S074', 'enemy'), .4); if (en > 0) { c.save(); c.translate(960, 880); c.rotate(-.03); c.scale(en, en); poly(c, [[-170, -30], [150, -30], [180, 0], [150, 30], [-170, 30]], '#efe2c0', 3); sign(c, 'ENEMY EQUIPMENT', -10, 2, 32, '#a8433a', { maxW: 300 }); c.restore(); } } }),
  cams: [[362.8, 700, 440, 1.4], [Q('S074', 'stamps', 0, -.2), 800, 470, 2.0, .5], [Q('S074', 'labels', 0, -.2), 1050, 460, 1.8, .5], [Q('S074', 'serial', 0, -.2), 1120, 636, 1.9, .5], [Q('S074', 'enemy', 0, -.1), 960, 700, 1.4, .6]], push: .006,
  out: { type: 'match', d: .7, a: [1120, 636, 140], b: [160, 540, 64], size: 260 } });
SFX.push({ n: 'pencil', t: Q('S074', 'stamps'), g: -14, len: .5 }, { n: 'pencil', t: Q('S074', 'labels'), g: -14, len: .5 }, { n: 'pencil', t: Q('S074', 'serial'), g: -14, len: .5 });

// ===== a3_17 posing as vacationers: four tourists, grinning, flash
const TOUR = [['finerTourist', 1000], ['spec2Tourist', 1140], ['spec3Tourist', 1280], ['spec4Tourist', 1420]];
shot({ key: 'a3_17_tourists', at: Q('S075', 'according', 0, -.05), set: (c, T) => setAirport(c, T, { cast: (c, T) => {
    TOUR.forEach(([k, fx], i) => { const t0 = Q('S075', 'arrived', 0, i * .35), d = ease(T.at(t0, 1.3)), g = ease(T.at(t0 + 1.3, .8)); const x = d < 1 ? lerp(520, 760, d) : lerp(760, fx, g), y = d < 1 ? lerp(500, 720, d) : lerp(720, 1000, g), pose = T.t > Q('S075', 'vacationers');
      person(c, { ...CAST[k], x, y, s: 1.0, t: T.t, legs: d < 1 || g < 1 ? 'walk' : 'stand', walk: T.t * 7 + i, expr: pose ? 'grin' : 'happy', arms: pose ? { l: [.5, .2], r: [.5, .2] } : { l: [.3, .1], r: [.3, .1] } }); });
    flashPop(c, 1420, 640, T.at(Q('S075', 'vacationers', 0, .5), .4), 300); } }),
  cams: [[368.0, 800, 640, 1.1], [Q('S075', 'vacationers', 0, -.2), 1200, 780, 1.5, .9]], push: .008, overlay: tagOv('maysh', 'maich', 'S075'), out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'flash', t: Q('S075', 'vacationers', 0, .5), g: -10 }, { n: 'crowdtalk', t: Q('S075', 'arrived'), g: -24, len: 2 });

// ===== a3_18 a 29-year-old Russian speaker: Sydney Wesley Finer
shot({ key: 'a3_18_finer', at: Q('S076', 'one', 0, -.05), set: (c, T) => setAirport(c, T, { cast: (c, T) => { person(c, { ...CAST.finerTourist, x: 1100, y: 1010, s: 1.0, t: T.t, expr: T.t > Q('S076', 'russian') ? 'happy' : 'worried', talk: T.t > Q('S076', 'russian') && T.t < Q('S076', 'russian') + 1.2 ? VOENV(T.t) : 0, arms: { l: [.3, .1], r: [T.t > Q('S076', 'russian') ? 1.9 : .3, .1] } });
    bubble(c, "Dobryy den'!", 1330, 560, 1160, 700, pop(T, Q('S076', 'russian'), .4), 46); } }),
  cams: [[372.0, 1100, 800, 1.2], [Q('S076', '29', 0, -.1), 1100, 800, 1.6, .8]], push: .008, overlay: (c, T) => { const [x, y] = toScreen(camNat(T.s, T.t), 1100, 560); callout(c, 'Sydney Wesley Finer, 29', x, y, x - 360, y - 170, pop(T, Q('S076', 'sidney'), .4), 30, 54); }, out: { type: 'dissolve', d: .8 } });

// ===== a3_19 Zambernardi works out what the photographers need
function opsTable(c) { rect(c, 360, 830, 1200, 40, '#6b4a2e', LW, 4); ln(c, 420, 870, 420, 1020, 8); ln(c, 1500, 870, 1500, 1020, 8); }
shot({ key: 'a3_19_zamb_list', at: Q('S077', 'zamburnardi', 0, -.05), set: (c, T) => setOps(c, T, { cast: (c, T) => {
    const t = T.t, ticks = Math.floor(clamp((t - Q('S077', 'photographers')) / 1.2) * 4);
    person(c, { ...CAST.zamb, x: 900, y: 1030, s: 1.3, t, expr: 'think', look: 1, hold: (c, hl, hr) => HOLD.paper(c, hl, [hl[0] + 6, hl[1]]), arms: { l: [.3, .25], r: [1.0 + Math.sin(t * 3) * .1, .2] } }); opsTable(c);
    c.save(); c.translate(1220, 790); rect(c, -140, -200, 280, 190, '#f4f2ea', 3, 2); sign(c, 'CHECKLIST', 0, -176, 22, INK); ['camera', 'film', 'FLASH', 'tripod'].forEach((tx, i) => { ln(c, -110, -134 + i * 34, 60, -134 + i * 34, 1.4, '#9aa0aa'); sign(c, tx, -40, -144 + i * 34, 18, INK); if (i < ticks) { ln(c, -124, -134 + i * 34, -114, -124 + i * 34, 4, '#3f7a4a'); ln(c, -114, -124 + i * 34, -96, -150 + i * 34, 4, '#3f7a4a'); } }); c.restore(); } }),
  cams: [[377.2, 960, 780, 1.4], [Q('S077', 'photographers', 0, -.1), 1060, 780, 1.45, .6]], push: .008, out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'pencil', t: Q('S077', 'photographers', 0, .2), g: -16, len: .4 });

// ===== a3_20 a flash that could recharge fast
shot({ key: 'a3_20_flash', at: Q('S077', 'including', 0, -.05), set: (c, T) => setOps(c, T, { cast: (c, T) => {
    const t = T.t, f1 = T.at(Q('S077', 'flash'), .4), f2 = T.at(Q('S077', 'fast'), .4), dz = t > Q('S077', 'flash', 0, .3);
    person(c, { ...CAST.zamb, x: 640, y: 1030, s: 1.25, t, arms: { l: [-.05, .25], r: [-.05, .25] } }); person(c, { ...CAST.dean, x: 1100, y: 1030, s: 1.25, t, flip: 1, expr: dz ? 'shock' : 'neutral', arms: { l: [.3, .15], r: [.3, .15] } });
    if (dz) for (const sx of [-1, 1]) { c.save(); c.translate(1100 + sx * 20, 1030 - 330); c.lineWidth = 3; c.strokeStyle = INK; c.beginPath(); for (let a = 0; a < 12; a += .3) { c.lineTo(Math.cos(a + t * 6) * a * 1.2, Math.sin(a + t * 6) * a * 1.2); } c.stroke(); c.restore(); }
    flashPop(c, 700, 790, f1, 300); flashPop(c, 700, 790, f2, 300); const wh = Math.max(Math.sin(f1 * Math.PI), Math.sin(f2 * Math.PI)); c.save(); c.globalAlpha = wh * .85; c.fillStyle = '#fff'; c.fillRect(-BLEED, -BLEED, W + 2 * BLEED, H + 2 * BLEED); c.restore(); } }),
  cams: [[380.4, 870, 780, 1.25], [Q('S077', 'recharge'), 870, 760, 1.35, .9]], push: .008, out: { type: 'match', d: .7, a: [960, 540, 400], b: [1480, 520, 200], size: 420 } });
SFX.push({ n: 'flash', t: Q('S077', 'flash'), g: -8 }, { n: 'sparkle', t: Q('S077', 'recharge'), g: -22 }, { n: 'flash', t: Q('S077', 'fast'), g: -8 });

// ===== a3_21 local clothes (one still in a Hawaiian shirt)
shot({ key: 'a3_21_clothes', at: Q('S078', 'the', 0, -.05), set: (c, T) => setMarket(c, T, { v: 'clothing_stall', cast: (c, T) => {
    const t = T.t, out = T.at(Q('S078', 'local'), 1.0), st = T.at(Q('S078', 'stand'), .5), back = ease(T.at(Q('S078', 'stand', 0, .4), .8));
    [['finer', 900, 0], ['spec2', 700, .2], ['spec4', 1100, .4]].forEach(([k, fx, d]) => { const p = ease(T.at(Q('S078', 'local', 0, d), .9)); person(c, { ...CAST[k], x: lerp(1160, fx, p), y: 1030, s: 1.05, t, hat: k === 'finer' ? CAST.finer.hat : null, legs: p < 1 ? 'walk' : 'stand', walk: t * 6, expr: 'neutral' }); });
    const p3 = ease(T.at(Q('S078', 'local', 0, .6), .9)), x3 = lerp(1160, 1300, p3) - back * 140; person(c, { ...CAST.spec3Tourist, x: x3, y: 1030, s: 1.15, t, expr: st > .3 ? 'worried' : 'happy', legs: p3 < 1 ? 'walk' : 'stand', walk: t * 6 }); } }),
  cams: [[383.4, 1000, 760, 1.15], [Q('S078', 'wouldn', 0, -.2), 1100, 780, 1.3, .8]], push: .008, out: { type: 'whip', d: .45, dir: 1 } });

// ===== a3_22 ladders, ropes, drop lights
function counterItem(c, kind, x, k) { if (k <= 0) return; const dy = (1 - easeOut(k)) * -60; c.save(); c.translate(x, 548 + dy); c.globalAlpha = clamp(k * 3);
  if (kind === 'ladder') { for (const sx of [-26, 26]) ln(c, sx, 0, sx + 24, -260, 8, '#8a5f3b'); for (let i = 0; i < 6; i++) ln(c, -22 + i * 4, -30 - i * 40, 28 + i * 4, -30 - i * 40, 5, '#a8794a'); }
  if (kind === 'rope') { for (let i = 0; i < 4; i++) { ell(c, 0, -20 - i * 14, 56 - i * 4, 24, null, 6, 0); } ell(c, 0, -20, 56, 24, null, 2, 0); }
  if (kind === 'lights') for (const sx of [-50, 50]) { circ(c, sx, -50, 30, '#fff1c8', 3.4); for (let i = -2; i <= 2; i++) ln(c, sx + i * 12, -78, sx + i * 12, -22, 2.4); ln(c, sx, -80, sx, -130, 4); }
  if (kind === 'pinch') { ln(c, -80, -10, 80, -50, 12, '#5a5e68'); poly(c, [[70, -70], [100, -50], [76, -30]], '#5a5e68', 3); }
  if (kind === 'wrench') for (let i = 0; i < 4; i++) { c.save(); c.translate(-60 + i * 40, -4); rect(c, -6, -70 + i * 8, 12, 70 - i * 8, '#a9a9ad', 2.6, 3); c.beginPath(); c.arc(0, -78 + i * 8, 14, Math.PI * .2, Math.PI * 1.8); ink(c, '#a9a9ad', 2.6); c.restore(); }
  if (kind === 'puller') { ln(c, -60, -10, 40, -100, 10, '#5a5e68'); poly(c, [[30, -110], [70, -110], [50, -80]], '#7d818c', 3); }
  c.restore(); }
shot({ key: 'a3_22_ladders', at: Q('S079', 'then', 0, -.05), set: (c, T) => setMarket(c, T, { v: 'ferreteria', cast: (c, T) => {
    person(c, { blank: 1, blankCol: '#dcd6cc', coat: '#8a7a5a', wear: 'sweater', x: 1000, y: 700, s: 1.0, t: T.t, legs: 'sit', sitLeg: 10, shadow: false });
    counterItem(c, 'ladder', 300, T.at(Q('S079', 'ladders'), .25)); counterItem(c, 'rope', 560, T.at(Q('S079', 'ropes'), .25)); counterItem(c, 'lights', 800, T.at(Q('S079', 'droplets'), .25));
    person(c, { ...CAST.spec4, x: 1560, y: 1040, s: 1.1, t: T.t, flip: 1, expr: 'happy' }); } }),
  cams: [[386.4, 420, 600, 1.8], [Q('S079', 'ropes', 0, -.2), 580, 640, 1.8, .6], [Q('S079', 'droplets', 0, -.2), 830, 650, 1.8, .6]], push: .006, out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'hit', t: Q('S079', 'ladders'), g: -14 }, { n: 'bag', t: Q('S079', 'ropes'), g: -16 }, { n: 'hit', t: Q('S079', 'droplets'), g: -18 });

// ===== a3_23 a pinch bar, metric wrenches, a nail puller; the receipt
shot({ key: 'a3_23_tools', at: Q('S079', 'pinch', 0, -.05), set: (c, T) => setMarket(c, T, { v: 'ferreteria', cast: (c, T) => {
    person(c, { blank: 1, blankCol: '#dcd6cc', coat: '#8a7a5a', wear: 'sweater', x: 1200, y: 700, s: 1.0, t: T.t, legs: 'sit', sitLeg: 10, shadow: false });
    counterItem(c, 'pinch', 940, T.at(Q('S079', 'pinch'), .25)); counterItem(c, 'wrench', 1100, T.at(Q('S079', 'metric'), .25)); counterItem(c, 'puller', 1300, T.at(Q('S079', 'nail'), .25));
    const rg = T.at(Q('S079', 'puller', 0, .1), .3), rc = ease(T.at(Q('S079', 'puller', 0, .3), 1.4)); if (rg > 0) { c.save(); c.beginPath(); c.rect(1500, 560, 200, 600 * rc); c.clip(); rect(c, 1520, 540, 160, 1000, '#f4f2ea', 2.6, 2); for (let i = 0; i < 24; i++) ln(c, 1536, 580 + i * 24, 1664 - (i % 3) * 28, 580 + i * 24, 1.6, '#9aa0aa'); c.restore(); }
    person(c, { ...CAST.spec4, x: 560, y: 1040, s: 1.1, t: T.t, expr: 'happy' }); } }),
  cams: [[389.3, 1120, 640, 1.7], [Q('S079', 'puller', 0, .2), 1100, 700, 1.1, 1.3]], push: .006, out: { type: 'push', d: .8, win: SHOP_WIN } });
SFX.push({ n: 'hit', t: Q('S079', 'pinch'), g: -16 }, { n: 'bag', t: Q('S079', 'metric'), g: -16 }, { n: 'hit', t: Q('S079', 'nail'), g: -16 }, { n: 'coins', t: Q('S079', 'puller', 0, .15), g: -14, len: 1.2 }, { n: 'paper', t: Q('S079', 'puller', 0, .4), g: -16, len: 1 });

// ===== a3_24 station officers photograph the crate
shot({ key: 'a3_24_photocrate', at: Q('S080', 'station', 0, -.05), set: (c, T) => setLot(c, T, { cast: (c, T) => {
    crate(c, 112, 760, .42, 'closed'); sedan(c, 1200, 900, .9, '#232226'); const f = T.at(Q('S080', 'built'), .35);
    person(c, { ...CAST.minder, x: 820, y: 1000, s: 1.15, t: T.t, flip: 1, hold: (c, hl, hr) => { c.save(); c.translate(hr[0] - 30, hr[1] - 20); rect(c, -30, -20, 60, 40, '#2a2a30', 3, 5); rect(c, -120, -12, 100, 24, '#3a3a42', 3, 4); circ(c, -120, 0, 14, '#8fa3b8', 2.6); c.restore(); }, arms: { l: [.8, .2], r: [1.2, .1] } });
    person(c, { ...CAST.minder, x: 1000, y: 1000, s: 1.1, t: T.t, flip: 1 }); flashPop(c, 760, 960, f, 240); } }),
  cams: [[392.6, 760, 740, 1.15], [Q('S080', 'crate', 0, -.2), 272, 650, 1.8, .6]], push: .008, out: { type: 'match', d: .7, a: [272, 650, 320], b: [960, 555, 760], size: 620 } });
SFX.push({ n: 'flash', t: Q('S080', 'built'), g: -12 });

// ===== a3_25 bolted from the inside: the only way in is the roof
shot({ key: 'a3_25_roof', at: Q('S081', 'it', 0, -.05), set: (c, T) => setBlueprint(c, T, { cast: (c, T) => {
    c.save(); c.strokeStyle = BPW; c.lineWidth = 3; c.strokeRect(580, 460, 760, 190); for (let k = 1; k < 5; k++) { c.beginPath(); c.moveTo(580, 460 + k * 38); c.lineTo(1340, 460 + k * 38); c.globalAlpha = .4; c.stroke(); c.globalAlpha = 1; } c.restore();
    const b = T.at(Q('S081', 'bolted'), 1.0); for (let i = 0; i < 12; i++) { if (i / 12 > b) break; for (const y of [480, 630]) { c.save(); c.strokeStyle = BPW; c.lineWidth = 2; c.beginPath(); c.arc(610 + i * 62, y, 7, 0, TAU); c.stroke(); ln(c, 604 + i * 62, y, 616 + i * 62, y, 1.6, BPW); c.restore(); } }
    const lb = pop(T, Q('S081', 'inside'), .4); if (lb > 0) { c.save(); c.globalAlpha = lb; hand(c, 'bolted from inside', 960, 740, 64, BPW, { shadow: false }); c.restore(); }
    const rf = T.at(Q('S081', 'roof'), .6); if (rf > 0) { c.save(); c.globalAlpha = rf; c.strokeStyle = '#ffd98a'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(960, 250); c.lineTo(960, 420); c.moveTo(920, 380); c.lineTo(960, 430); c.lineTo(1000, 380); c.stroke(); hand(c, 'way in', 1180, 330, 60, '#ffd98a', { shadow: false }); c.restore(); } } }),
  cams: [[396.3, 960, 560, 1.2], [Q('S081', 'inside', 0, -.1), 760, 560, 2.0, .6], [Q('S081', 'roof', 0, -.1), 960, 440, 1.8, .6]], push: .006, out: { type: 'dissolve', d: .8 } });

// ===== a3_26 the day the exhibits were moved: the Lunik held back
shot({ key: 'a3_26_heldback', at: Q('S082', 'on', 0, -.05), set: (c, T) => setLot(c, T, { h: 4, m: 5, cast: (c, T) => {
    const t = T.t, mv = Q('S082', 'moved'), a = ease(T.at(mv, 2.0)), b = ease(T.at(mv + .8, 2.0)); flatbed(c, lerp(560, 2600, a), 900, .4, { t, moving: a > 0 && a < 1, state: 'closed' }); flatbed(c, lerp(1060, 2600, b), 900, .4, { t, moving: b > 0 && b < 1, state: 'closed' });
    crate(c, 112, 760, .42, 'closed'); const hd = ease(T.at(Q('S082', 'held'), .8)); person(c, { ...extra(110), x: lerp(900, 480, hd), y: 1000, s: 1.1, t, legs: hd < 1 ? 'walk' : 'stand', walk: t * 6, flip: 1, arms: { l: [1.5 * hd + .2, .05], r: [1.5 * hd + .2, .05] } }); } }),
  cams: [[400.8, 760, 700, 1.0], [Q('S082', 'lunik', 0, -.1), 300, 680, 1.6, .7]], push: .008, out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'horn', t: Q('S082', 'moved'), g: -24, len: .5 });

// ===== a3_27 the last truck out: a sheet of newspaper blows past
shot({ key: 'a3_27_lasttruck', at: Q('S082', 'until', 0, -.05), set: (c, T) => setLot(c, T, { h: 4, m: 50, cast: (c, T) => {
    flatbed(c, 620, 920, .6, { t: T.t, state: 'closed', driver: CAST.newdriver, lights: true }); const k = (T.t - 404.0) / 3.0; c.save(); c.translate(lerp(-200, 2200, clamp(k)), 880 - Math.abs(Math.sin(T.t * 3)) * 90); c.rotate(T.t * 5); rect(c, -40, -30, 80, 60, '#ece6d4', 2.6, 2); for (let i = 0; i < 4; i++) ln(c, -30, -18 + i * 12, 30 - i * 4, -18 + i * 12, 1.4, '#8a8678'); c.restore(); } }),
  cams: [[404.0, 960, 700, 1.0], [Q('S082', 'last', 0, -.1), 1000, 760, 1.5, .8]], push: .008, out: { type: 'dissolve', d: .8 } });

// ===== a3_28 (sepia) Silveti claimed his men helped
shot({ key: 'a3_28_claimed', at: Q('S083', 'silvetti', 0, -.05), set: (c, T) => setLot(c, T, { h: 4, m: 30, cast: (c, T) => {
    streetLamp(c, 760, 760, 360, T.t, false); const w = T.at(Q('S083', 'claimed'), .3) * (1 - T.at(Q('S083', 'claimed', 0, .3), .3)), tp = T.at(Q('S083', 'men'), .4);
    person(c, { ...CAST.silveti, x: 900, y: 1030, s: 1.5, t: T.t, lean: -.08, expr: w > .3 ? 'happy' : 'smug', arms: { l: [.4, .15], r: [.2, .15] } });
    [[580, 0], [1250, 1]].forEach(([x, fl]) => person(c, { ...CAST.brotherinlaw, coat: '#3a3a42', wear: 'suit', wearTop: null, x, y: 1010, s: 1.2, t: T.t, flip: fl, hat: 'fedora', hatCol: '#3a3a3e', arms: { l: [.2, .1], r: [lerp(.2, 2.3, tp), .1] } }));
    flatbed(c, 1500, 900, .5, { t: T.t, state: 'closed' }); c.save(); c.translate(1990, 640); c.rotate(-.5); rect(c, -150, -90, 300, 180, '#3f5a46', LW, 6); c.restore(); } }),
  cams: [[407.5, 900, 780, 1.4], [Q('S083', 'men'), 1000, 780, 1.3, .8]], push: .008, overlay: (c, T) => { sepia(c, fade(T, Q('S083', 'silvetti'), .5)); hedgeTag(c, 'silveti', fade(T, Q('S083', 'silvetti'), .5), T.t); },
  out: { type: 'push', d: .7, win: { x: 1840, y: 550, w: 300, h: 180 } } });

// ===== a3_29 filed down a part in the truck's engine
shot({ key: 'a3_29_filed', at: Q('S084', 'in', 0, -.05), set: (c, T) => { fillWorld(c, '#3a3226'); pool(c, 960, 540, 900, 500, '#ffe6a0', .25); rect(c, 560, 320, 800, 520, '#5a5e68', LW, 20); for (let i = 0; i < 4; i++) { rect(c, 620 + i * 190, 360, 140, 220, '#7d818c', 3.4, 10); circ(c, 690 + i * 190, 650, 22, '#3a3e48', 3.4); } for (let i = 0; i < 7; i++) ln(c, 600 + i * 120, 620, 650 + i * 120, 700, 14, '#2a2c34'); ln(c, 700, 330, 900, 250, 12, '#8a8d96'); ln(c, 1180, 330, 1000, 250, 12, '#8a8d96');
    const t = T.t, fl = T.at(Q('S084', 'filed'), 1.8), s = Math.sin(t * 22) * (fl > 0 && fl < 1 ? 1 : 0); ln(c, 1900, 500, 1500 + s * 30, 560, 10, '#c9a64a'); c.save(); c.translate(1500 + s * 30, 560); c.rotate(-.1); rect(c, -140, -14, 140, 28, '#8a8d96', 3, 3); for (let i = 0; i < 10; i++) ln(c, -130 + i * 12, -14, -126 + i * 12, -4, 1.4); c.restore();
    if (fl > 0 && fl < 1) for (let i = 0; i < 10; i++) { const a = (t * 7 + i) % 1; circ(c, 1360 + a * 60 + Math.sin(i) * 20, 560 + a * 90 * (i % 2 ? 1 : -.4), 4 * (1 - a), '#ffd98a', 0); } },
  cams: [[410.8, 960, 560, 1.4], [Q('S084', 'engine', 0, -.2), 1200, 560, 2.3, .7]], push: .008, overlay: (c, T) => { sepia(c, 1); hedgeTag(c, 'silveti', fade(T, Q('S084', 'account'), .5), T.t); }, out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'pencil', t: Q('S084', 'filed'), g: -12, len: 1.6 });

// ===== a3_30 it wouldn't start until a replacement arrived around five (about 5 p.m.)
const clockM = t => lerp(0, 60, clamp((t - Q('S084', 'five', 0, -.6)) / .8));
shot({ key: 'a3_30_wontstart', at: Q('S084', 'so', 0, -.05), set: (c, T) => setLot(c, T, { h: T.t < Q('S084', 'five', 0, -.6) ? 4 : 4 + clockM(T.t) / 60, m: T.t < Q('S084', 'five', 0, -.6) ? 50 : (50 + clockM(T.t) * 10 / 60) % 60, cast: (c, T) => {
    const t = T.t, sw = T.at(Q('S084', 'start'), .5), cy = ease(T.at(Q('S084', 'replacement'), 1.2)); flatbed(c, 540, 900, .65, { t, state: 'closed', cabLit: true, driver: { ...CAST.driver, expr: sw > .3 ? 'worried' : 'neutral', sweat: sw > .6 } });
    if (cy > 0) { c.save(); c.translate(lerp(2100, 1500, cy), 960); for (const wx of [-60, 60]) { circ(c, wx, -36, 36, null, 4); ln(c, wx, -36, wx + Math.cos(t * 12) * 26, -36 + Math.sin(t * 12) * 26, 2); } ln(c, -60, -36, 0, -90, 4); ln(c, 0, -90, 60, -36, 4); person(c, { ...extra(120), x: -4, y: -36, s: .65, t, legs: 'sit', sitLeg: 40, shadow: false, arms: { r: [1.8, .1] } }); rect(c, 30, -170, 50, 40, '#c9a66b', 2.6, 3); c.restore(); } } }),
  cams: [[414.9, 760, 760, 1.3], [Q('S084', 'replacement', 0, -.3), 1100, 800, 1.1, 1.0], [Q('S084', 'five', 0, -.4), 270, 440, 2.2, .7]], push: .006, overlay: (c, T) => { sepia(c, 1); hedgeTag(c, 'silveti', 1, T.t); placeCard(c, 'about 5 p.m.', fade(T, Q('S084', 'five'), .4)); },
  out: { type: 'match', d: .7, a: [270, 440, 108], b: [1500, 300, 108], size: 360 } });
SFX.push({ n: 'tick', t: Q('S084', 'start', 0, .1), g: -14, len: .3 }, { n: 'tick', t: Q('S084', 'start', 0, .6), g: -14, len: .3 }, { n: 'bell', t: Q('S084', 'five'), g: -20, len: .6 });

// ===== a3_31 that detail comes only from Silveti ... disputed
shot({ key: 'a3_31_disputed', at: Q('S085', 'that', 0, -.05), set: (c, T) => setDesk(c, T, { cast: (c, T) => {
    for (let i = 0; i < 3; i++) { c.save(); c.translate(900 + i * 16, 540 + i * 10); c.rotate((i - 1) * .03); rect(c, -330, -440, 660, 880, '#f1ead6', 3, 3); c.restore(); } sign(c, 'ACCOUNT OF E. D. SILVETI', 900, 160, 40, INK, { maxW: 560 }); for (let r = 0; r < 12; r++) ln(c, 600, 250 + r * 56, 1180 - (r % 4) * 50, 250 + r * 56, 1.4, '#9aa0aa'); typed(c, 'Eduardo Díaz Silveti', 600, 230, 34, 1); typed(c, 'my men filed down a part', 600, 300, 30, T.at(Q('S085', 'detail'), 1.5));
    circ(c, 1500, 300, 54, '#7a5232', 3.4); circ(c, 1500, 300, 38, '#5a3d26', 2.4); rect(c, 1480, 330, 40, 90, '#7a5232', 3, 5); stampMark(c, 900, 600, 'DISPUTED', T.at(Q('S085', 'disputed'), .22), '#6a6e78', -.1, 96); } }),
  cams: [[419.5, 960, 540, 1.1], [Q('S085', 'silvetti', 0, -.1), 850, 300, 1.8, .6], [Q('S085', 'disputed', 0, -.2), 900, 600, 1.5, .6]], push: .008, overlay: (c, T) => { sepia(c, 1); hedgeTag(c, 'silveti', 1, T.t); }, out: { type: 'dissolve', d: .8 } });
SFX.push({ n: 'stamp', t: Q('S085', 'disputed'), g: -8 });

// ===== a3_32 the truck finally pulls out; one CIA car ahead
const convX = t => lerp(200, 1100, ease(clamp((t - Q('S086', 'pulled')) / 2.6)));
shot({ key: 'a3_32_convoy', at: Q('S086', 'when', 0, -.05), set: (c, T) => setStreetMx(c, T, { v: 'traffic_dusk', cast: (c, T) => {
    const x = convX(T.t), lead = ease(T.at(Q('S086', 'car'), 1.2)); flatbed(c, x, 1010, .55, { t: T.t, moving: true, roll: T.t * 4, state: 'tarped', lights: true, driver: CAST.newdriver }); sedan(c, lerp(-400, x + 1100, lead), 960, .62, '#141416', { lights: true, hats: 1 });
    callout(c, 'CIA car', x + 1100, 800, x + 900, 540, pop(T, Q('S086', 'car', 0, .5), .4), 20); } }),
  cams: [[424.5, 640, 820, 1.2], [Q('S086', 'car', 0, -.1), 1300, 820, 1.5, 1.2]], push: .008, drift: 0, out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'horn', t: Q('S086', 'pulled'), g: -22, len: .4 });

// ===== a3_33 and another followed behind: a tiny parade
shot({ key: 'a3_33_behind', at: Q('S086', 'and', 0, -.05), set: (c, T) => setStreetMx(c, T, { v: 'traffic_dusk', cast: (c, T) => {
    const x = 1100 + (T.t - 428.5) * 40, tuck = ease(T.at(Q('S086', 'another'), 1.0)); flatbed(c, x, 1010, .55, { t: T.t, moving: true, roll: T.t * 4, state: 'tarped', lights: true, driver: CAST.newdriver }); sedan(c, x + 1100, 960, .62, '#141416', { lights: true, hats: 1 }); sedan(c, lerp(-300, x - 330, tuck), 980, .62, '#141416', { lights: true, hats: 1 }); } }),
  cams: [[428.5, 1000, 800, 1.2], [Q('S086', 'behind', 0, -.2), 1100, 780, .95, 1.0]], push: .006, drift: 0, out: { type: 'push', d: .7, win: { x: 1730, y: 770, w: 160, h: 80 } } });

// ===== a3_34 no Soviet escort: Dean, the rear-view mirror, an empty road (and a dog)
shot({ key: 'a3_34_noescort', at: Q('S087', 'their', 0, -.05), set: (c, T) => { vgrad(c, -BLEED, -BLEED, W + 2 * BLEED, H + 2 * BLEED, '#241e22', '#3a2e2a'); rect(c, -BLEED, 820, W + 2 * BLEED, 400, '#2a2024', LW); for (let i = 0; i < 5; i++) { glow(c, 200 + i * 400, 120, 200, '#ffd98a', .12); } rect(c, 140, 30, 1640, 24, '#1a1416', LW, 8);
    // windscreen strip with dusk road
    rect(c, 360, 90, 1200, 220, '#2a2c50', LW, 20); vgrad(c, 380, 110, 1160, 180, '#3c3a62', '#c98a78'); ln(c, 960, 110, 960, 290, 2, 'rgba(255,255,255,.1)');
    // mirror (anchor) with a live scene
    ln(c, 1040, 40, 1040, 70, 8); rect(c, 880, 60, 320, 120, '#8fa3b8', LW, 24); c.save(); c.beginPath(); c.roundRect(890, 70, 300, 100, 18); c.clip(); vgrad(c, 890, 70, 300, 100, '#6a6a88', '#c9a89a'); fillRectB(c, 140, 200, '#4a4856'); const tk = clamp(1 - T.at(Q('S088', 'weren', 0, .2), .2) * 0); flatbed(c, 940 + Math.sin(T.t * 1.2) * 4, 160, .09, { t: T.t, state: 'tarped', lights: true }); const dg = T.at(Q('S088', "weren't", 0, .1), 1.2); if (dg > 0) dog(c, { x: lerp(1160, 920, dg), y: 168, t: T.t, s: .2, flip: 1 }); ln(c, 1040, 200, 1040, 170, 3, 'rgba(255,255,255,.4)'); c.restore();
    const t = T.t, tw = ease(T.at(Q('S087', 'see'), .5)), bn = ease(T.at(Q('S087', 'soviets'), .6)); person(c, { ...CAST.dean, x: 520, y: 1030, s: 1.5, t, flip: tw > .5 ? 1 : 0, lean: .1 * tw, arms: { l: [.3, .1], r: [lerp(.3, 1.9, bn), .1] }, hold: bn > .3 ? ((c, hl, hr) => { c.save(); c.translate(hr[0], hr[1] - 40); rect(c, -34, -16, 28, 32, '#2a2a30', 2.6, 6); rect(c, 6, -16, 28, 32, '#2a2a30', 2.6, 6); c.restore(); }) : null });
    ln(c, 1500, 1000, 1500, 820, 12, '#2a2a30'); c.save(); c.translate(1500, 900); c.beginPath(); c.ellipse(0, 0, 180, 40, 0, 0, TAU); ink(c, '#3a3a42', 8); c.restore(); },
  cams: [[430.8, 760, 640, 1.3], [Q('S087', 'escorting', 0, -.2), 1040, 120, 2.6, .8]], push: .006, subY: 1010, out: { type: 'match', d: .7, a: [1040, 120, 260], b: [1160, 505, 260], size: 300 } });
SFX.push({ n: 'pop', t: Q('S088', "weren't", 0, .2), g: -22 });

// ===== a3_35 the last possible turnoff, again: night variant (rhyme with Act 1)
const trk35 = t => lerp(-900, 160, easeOut(clamp((t - Q('S089', 'truck', 0, -.5)) / 1.4)));
shot({ key: 'a3_35_turnoff2', at: Q('S089', 'at', 0, -.05), set: (c, T) => setTurnoff(c, T, { v: 'night', sedanLights: 1, sedan: true, cast: (c, T) => { const x = trk35(T.t); flatbed(c, x, TRK7.y, TRK7.s, { t: T.t, lights: true, moving: x < TRK7.x - 2, state: 'closed', driver: CAST.newdriver }); person(c, { ...CAST.dean, x: 1360, y: 790, s: .62, t: T.t, flip: 1 }); } }),
  cams: [[435.9, 1160, 505, 1.6], [Q('S089', 'truck', 0, -.2), 960, 620, 1.0, 1.0]], push: .01, out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'deflate', t: Q('S089', 'stopped'), g: -20, len: .7 });

// ===== a3_36 the canvas goes over the crate (now we know who throws it)
shot({ key: 'a3_36_tarp2', at: Q('S090', 'a', 0, -.05), set: (c, T) => setTurnoff(c, T, { v: 'night', sedanLights: 1, cast: (c, T) => {
    const t = T.t, th = Q('S090', 'crate', 0, -.1), k = T.at(th - .5, .5), st = k >= 1 ? 'tarped' : 'closed', fling = T.at(Q('S090', 'canvas'), .5); flatbed(c, TRK7.x, TRK7.y, TRK7.s, { t, lights: true, state: st, driver: CAST.newdriver }); if (k > 0 && k < 1) tarpDrop(c, TRK7.x + (60 + CRATE_W / 2) * TRK7.s, TRK7.y - (150 + CRATE_H / 2) * TRK7.s, CRATE_W * TRK7.s, CRATE_H * TRK7.s, k);
    person(c, { ...CAST.dean, x: 700 + (1 - fling) * 100, y: 960, s: .95, t, arms: { l: [lerp(.2, 2.6, fling * (1 - T.at(th + .3, .4))), .1], r: [lerp(.2, 2.4, fling * (1 - T.at(th + .3, .4))), .1] } }); person(c, { ...CAST.radio1, x: 260 - (1 - fling) * 80, y: 970, s: .95, t, flip: 1, arms: { l: [lerp(.2, 2.6, fling * (1 - T.at(th + .3, .4))), .1], r: [lerp(.2, 2.4, fling * (1 - T.at(th + .3, .4))), .1] } }); } }),
  cams: [[440.2, 480, 780, 1.55]], push: .008, out: { type: 'push', d: .8, win: { x: TRK7.x + 912 * TRK7.s, y: TRK7.y - 410 * TRK7.s, w: 150 * TRK7.s, h: 110 * TRK7.s } } });
SFX.push({ n: 'whoosh3', t: Q('S090', 'canvas'), g: -14 });

// ===== a3_37 a new driver takes the wheel (sunglasses at night, again)
shot({ key: 'a3_37_newdriver2', at: Q('S091', 'a', 0, -.05), set: (c, T) => setTruckCab(c, T, { v: 'night', cast: (c, T) => { const inn = easeOut(T.at(Q('S091', 'took', 0, -.5), .7)); person(c, { ...CAST.newdriver, x: lerp(1900, 860, inn), y: 920, s: 1.8, t: T.t, legs: 'sit', sitLeg: 60, look: 1, arms: { l: [.25, .15], r: [1.45, .2, 120] } }); } }),
  cams: [[442.2, 860, 600, 1.0], [Q('S091', 'wheel'), 1000, 580, 1.12, .7]], push: .01, out: { type: 'whip', d: .45, dir: -1 } });

// ===== a3_38 the original driver is escorted to a hotel room for the night
shot({ key: 'a3_38_hotel2', at: Q('S092', 'the', 0, -.05), set: (c, T) => setHotelRoom(c, T, { h: 9, m: 10, cast: (c, T) => {
    const t = T.t, dr = ease(T.at(Q('S092', 'escorted'), 1.2)), sit = ease(T.at(Q('S092', 'night', 0, -.3), .6)), door = ease(T.at(Q('S092', 'escorted', 0, -.3), .5));
    rect(c, 1760, 260, 190, 520, '#3a2e26', LW, 4); c.save(); c.translate(1760, 260); c.transform(1 - door * .8, 0, -door * .1, 1, 0, 0); rect(c, 0, 0, 190, 520, '#5a4030', LW, 4); c.restore();
    person(c, { ...CAST.minder, x: lerp(1700, 1560, sit), y: 780, s: .95, t, legs: sit > .8 ? 'sit' : 'stand', sitLeg: 110, hold: sit > .8 ? HOLD.cards : null, arms: sit > .8 ? { l: [.9, .2], r: [.9, .2] } : {} }); if (sit > .8) { c.save(); c.translate(1500, 690); HATS.fedora(c, 24, '#26232a', {}); c.restore(); }
    person(c, { ...CAST.driver, x: lerp(1700, 760, dr), y: 860, s: 1.1, t, legs: dr < 1 ? 'walk' : 'stand', walk: t * 6, expr: 'sad', flip: dr < 1 ? 1 : 0 }); } }),
  cams: [[444.3, 1000, 620, 1.15], [Q('S092', 'hotel', 0, -.1), 1100, 600, 1.0, .8], [Q('S092', 'night', 0, -.2), 1000, 250, 2.0, .8]], push: .008, out: { type: 'match', d: .7, a: [1000, 250, 108], b: [900, 600, 88], size: 360 } });

// ===== a3_39 on borrowed time: the library card under the booth clock
shot({ key: 'a3_39_borrowed', at: Q('S093', 'from', 0, -.05), set: (c, T) => setRailYard(c, T, { h: 8, m: 20, cast: (c, T) => {
    const sl = easeOut(T.at(Q('S093', 'borrowed'), .8)); rect(c, 850, 665, 160, 56, '#3a2e26', 3, 4); c.save(); c.beginPath(); c.rect(850, 600, 160, 125); c.clip(); c.translate(0, (1 - sl) * 80); rect(c, 862, 640, 136, 70, '#f3e6c4', 2.6, 3); sign(c, 'DUE BACK:', 930, 660, 14, '#7a2335'); sign(c, '7:00 A.M.', 930, 688, 22, INK); c.restore(); rect(c, 850, 705, 160, 18, '#3a2e26', 3, 4);
    person(c, checkerPose(T.t, { arms: { l: [-.05, .25], r: [-.05, .25] } })); checkerTable(c); } }),
  cams: [[448.98, 900, 600, 2.0], [Q('S093', 'borrowed', 0, -.3), 930, 650, 2.3, .8], [Q('S093', 'time', 0, -.1), 930, 680, 2.9, .6]], push: .006, out: { type: 'dissolve', d: .8 } });
SFX.push({ n: 'tick', t: Q('S093', 'moment'), g: -14, len: .3 }, { n: 'slide', t: Q('S093', 'borrowed'), g: -16, len: .4 });

// ===== a3_40 if anyone looked: nothing to find (a dotted hypothetical searcher)
shot({ key: 'a3_40_nothing', at: Q('S094', 'if', 0, -.05), set: (c, T) => setLot(c, T, { v: 'empty_night', h: 9, m: 10, cast: (c, T) => {
    const k = ease(T.at(Q('S094', 'anyone'), 2.0)), x = lerp(-200, 740, k); dotted(c, () => person(c, { ...CAST.guard, blank: 1, x, y: 1000, s: 1.1, t: T.t, legs: k < 1 ? 'walk' : 'stand', walk: T.t * 6, hold: HOLD.flashlight, arms: { r: [1.2, .1] } }), .6);
    const bm = T.at(Q('S094', 'truck'), .5); c.save(); c.translate(x + 120, 880); c.rotate(.5); cone(c, 0, 0, 20, 360 * bm, 600 * bm, '#fff3d0', .3); c.restore(); if (k > .5) hand(c, '?', x, 580, 90, '#fbf8ef', { stroke: 6, strokeCol: 'rgba(22,16,22,.8)' });
    ell(c, 1050, 920, 14 + Math.sin(T.t * 2) * 1, 6, '#1b1819', 0); for (const y of [880, 930]) { ln(c, 800, y, 1300, y + 16, 5, 'rgba(0,0,0,.45)'); } circ(c, 1050, 884 + ((T.t * 3) % 1) * 30, 4, '#1b1819', 0); } }),
  cams: [[452.7, 700, 760, 1.05], [Q('S094', 'nothing', 0, -.2), 1050, 900, 2.2, .7]], push: .006, out: { type: 'whip', d: .45, dir: 1 } });

// ===== a3_41 at the rail yard the checker waited for more trucks. None came.
shot({ key: 'a3_41_waits', at: Q('S095', 'at', 0, -.05), set: (c, T) => setRailYard(c, T, { v: 'night_empty', h: 9, m: 30, cast: (c, T) => {
    const t = T.t, pk = Q('S095', 'trucks'); person(c, checkerPose(t, { arms: { l: [-.05, .25], r: [-.05, .25] }, look: t > pk && t < Q('S096', 'none') ? -1 : 0 })); checkerTable(c);
    if (t > Q('S096', 'none', 0, -.2)) { const k = (t - Q('S096', 'none', 0, -.2)) / 1.2; c.save(); c.translate(lerp(-100, 1500, clamp(k)), 880 - Math.abs(Math.sin(t * 4)) * 50); c.rotate(t * 6); rect(c, -26, -20, 52, 40, '#ece6d4', 2.4, 2); c.restore(); } } }),
  cams: [[457.1, 900, 650, 1.1], [Q('S095', 'checker', 0, -.1), 740, 640, 1.6, .7], [Q('S095', 'trucks', 0, -.1), 520, 700, 1.5, .7], [Q('S096', 'none', 0, -.1), 740, 640, 1.6, .6]], push: .006, out: { type: 'dissolve', d: .8 } });
SFX.push({ n: 'tick', t: Q('S096', 'none'), g: -22, len: .2 }, { n: 'tick', t: Q('S096', 'none', 0, .3), g: -22, len: .2 }, { n: 'tick', t: Q('S096', 'none', 0, .6), g: -22, len: .2 });

// ===== a3_42 he packed up his papers, closed the briefcase, pulled the lamp chain
shot({ key: 'a3_42_packs', at: Q('S097', 'eventually', 0, -.05), set: (c, T) => setRailYard(c, T, { v: 'night_empty', h: 9, m: 50, lampOff: T.t > Q('S097', 'went', 0, .2), cast: (c, T) => {
    const t = T.t, pk = T.at(Q('S097', 'packed'), .8), bc = T.at(Q('S097', 'papers'), .6); person(c, checkerPose(t, { arms: { l: [.3, .25], r: [lerp(.3, 1.2, Math.sin(pk * Math.PI)), .2] }, hold: null })); checkerTable(c);
    for (let i = 0; i < 5; i++) rect(c, 640 + i * 4, 806 - i * 4 - (1 - pk) * 8, 120, 8, '#f3ecd8', 1.6, 1); rect(c, 700, 780 - bc * 20, 140, 40 + bc * 20, '#4a3426', 3, 5); const ch = T.at(Q('S097', 'went'), .4); ln(c, 700, 500, 700, 590 + Math.sin(ch * Math.PI) * 20, 3); circ(c, 700, 596 + Math.sin(ch * Math.PI) * 20, 5, '#e2b13c', 2); } }),
  cams: [[463.0, 740, 650, 1.4], [Q('S097', 'papers', 0, -.1), 740, 760, 2.0, .6], [Q('S097', 'went', 0, -.3), 740, 600, 1.5, .6]], push: .006, out: { type: 'match', d: .7, a: [740, 490, 120], b: [790, 540, 120], size: 300 } });
SFX.push({ n: 'paper', t: Q('S097', 'packed'), g: -14, len: .5 }, { n: 'tick', t: Q('S097', 'went', 0, .15), g: -12, len: .2 });

// ===== a3_43 supper alone at the café window; back to his hotel under the neon
const chkW = t => lerp(790, 1115, ease(clamp((t - Q('S097', 'back')) / 1.6)));
shot({ key: 'a3_43_supper', at: Q('S097', 'supper', 0, -.05), set: (c, T) => setStreetMx(c, T, { v: 'empty_night', cast: (c, T) => {
    const t = T.t, eat = T.t < Q('S097', 'back'); rect(c, 700, 520, 180, 150, '#f2c96e', 3.4, 4); glow(c, 790, 600, 160, P.glow, .4);
    if (eat) { c.save(); c.beginPath(); c.rect(700, 520, 180, 150); c.clip(); ln(c, 790, 520, 790, 540, 2); circ(c, 790, 546, 14, '#fff1c8', 2); person(c, { ...CAST.checker, x: 790, y: 700, s: .5, t, legs: 'sit', sitLeg: 20, shadow: false, hold: null, arms: { l: [.8, .2], r: [.8, .2] } }); rect(c, 760, 670, 60, 8, '#8a6a4a', 2, 2); ell(c, 790, 664, 16, 5, '#e9e3c8', 2); c.restore(); } else { const x = chkW(t); if (x < 1110) person(c, { ...CAST.checker, x, y: 820, s: .72, t, legs: 'walk', walk: t * 5, hold: null, arms: { l: [.3, .15], r: [.3, .15] } }); } } }),
  cams: [[465.3, 790, 600, 1.6], [Q('S097', 'back', 0, .2), 900, 680, 1.5, .9], [Q('S097', 'hotel', 0, -.1), 1115, 640, 1.4, .8]], push: .006, drift: 0, out: { type: 'whip', d: .45, dir: 1 } });

// ===== a3_44 CIA officers watched him all night
shot({ key: 'a3_44_watch', at: Q('S098', 'cia', 0, -.05), set: (c, T) => setStreetMx(c, T, { v: 'empty_night', cast: (c, T) => {
    const t = T.t, off = T.t > Q('S098', 'night'), yaw = T.at(Q('S098', 'back'), .5); rect(c, 1000, 420, 80, 100, off ? '#2a3150' : '#f2c96e', 3.4, 3); if (!off) glow(c, 1040, 470, 120, P.glow, .4);
    sedan(c, 560, 940, 1.1, '#141416', { hats: 1, lights: false }); c.save(); c.translate(500, 760); rect(c, -14, -50, 28, 30, '#2a2a30', 2.6, 5); c.restore(); c.save(); c.translate(660, 770); rect(c, -10, -34, 20, 40, '#8a3a36', 2.6, 4); const pr = Math.sin(yaw * Math.PI); c.rotate(.3 * pr); ln(c, 0, 0, 20, 40, 4, '#5a3d26'); c.restore();
    c.save(); c.globalAlpha = yaw; hand(c, 'zzz', 470, 700, 40, '#fbf8ef', { stroke: 4, strokeCol: 'rgba(22,16,22,.8)' }); c.restore(); } }),
  cams: [[468.3, 700, 800, 1.4], [Q('S098', 'night', 0, -.2), 1030, 480, 1.8, .8], [Q('S098', 'back', 0, -.1), 700, 800, 1.4, .8]], push: .006, out: { type: 'dissolve', d: .9 } });
SFX.push({ n: 'tick', t: Q('S098', 'night'), g: -18, len: .2 });
