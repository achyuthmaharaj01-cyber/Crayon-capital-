// ---------- Act 5 (10:00–12:43, S129–S166): reassembly, the blackout, the return, the checker, Washington, the legacy, the submarine. STORYBOARD §D Act 5 ----------
const DT = { x: 590, y: 900, s: .62 };            // the prearranged spot: truck stopped on the chalk X
const sockShape = (c, x, y, s, hole) => { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(-18, -70); c.lineTo(18, -70); c.lineTo(18, -10); c.quadraticCurveTo(60, 0, 50, 24); c.lineTo(-18, 24); c.closePath(); ink(c, '#efe9dc', 3); if (hole) circ(c, 40, 14, 9, '#e9bd92', 2.2); ln(c, -18, -56, 18, -56, 2, '#cfc9b8'); c.restore(); };
const darkOverlay = (k, eyes, t, cam) => (c, T) => { if (k(T) <= 0) return; c.save(); c.globalAlpha = k(T); c.fillStyle = '#0b0b12'; c.fillRect(0, 0, W, H); c.restore(); };

// ===== a5_01 taking the rocket apart was the easy part; everything had to go back exactly as it was
const PHOTOS = [[760, 'sphere'], [960, 'ring'], [1160, 'tank'], [1360, 'tank2'], [1560, 'cap']];
shot({ key: 'a5_01_easypart', at: Q('S129', 'taking', 0, -.05), set: (c, T) => setSalvage(c, T, { v: 'lamps_on', gate: .3, cast: (c, T) => { yardTruck(c, T, 'roof_open');
    c.save(); c.beginPath(); c.ellipse(1160, 960, 560, 70, 0, 0, TAU); ink(c, '#6b6a3e', LW); c.restore(); PHOTOS.forEach(([x, kind], i) => { part(c, kind, x, 950, .6); const ph = T.at(Q('S130', 'back', 0, i * .12), .4); if (ph > 0) { c.save(); c.globalAlpha = ph; rect(c, x - 40, 740 - (1 - ph) * 30, 80, 100, '#f4f2ea', 2.4, 2); c.save(); c.beginPath(); c.rect(x - 34, 746, 68, 88); c.clip(); c.fillStyle = '#2a2a30'; c.fillRect(x - 34, 746, 68, 88); part(c, kind, x, 826, .4); c.restore(); c.restore(); } });
    const dust = Math.sin(T.t * 9) * (T.t > Q('S129', 'easy') && T.t < Q('S129', 'easy') + 1.2 ? 1 : 0); person(c, { ...CAST.spec2, hold: null, x: 1740, y: 1050, s: 1.25, t: T.t, flip: 1, expr: T.t > Q('S129', 'easy') ? 'smug' : 'neutral', arms: { l: [1.2 + dust * .2, .1], r: [1.2 - dust * .2, .1] } }); person(c, { ...CAST.spec3, hold: null, arms: {}, x: 420, y: 1050, s: 1.1, t: T.t, expr: 'neutral' }); } }),
  cams: [[601.2, 960, 760, 1.0], [Q('S130', 'exactly', 0, -.1), 960, 880, 2.2, .7]], push: .006, out: { type: 'push', d: .8, win: { x: 520, y: 690, w: 220, h: 120 } } });
SFX.push({ n: 'hit', t: Q('S130', 'back'), g: -22 });

// ===== a5_02 reattaching the payload sphere took nearly an hour (Finer's wristwatch)
shot({ key: 'a5_02_hour', at: Q('S131', 'reattaching', 0, -.05), set: (c, T) => { const lw = ease(T.at(Q('S131', 'payload'), 1.0)); setInside(c, T, { v: 'by_feel', dim: 1, cast: (c, T) => {
    const k = ease(T.at(Q('S131', 'hour'), 1.6)); person(c, { ...CAST.finer, x: 1300, y: 1090, s: 1.3, t: T.t, hold: null, arms: { l: [2.3, .1], r: [.5, .1] }, expr: 'neutral' }); person(c, { ...CAST.spec2, hold: null, arms: {}, x: 700, y: 1090, s: 1.3, t: T.t, expr: 'neutral' });
    ln(c, 1380, 840, 1500, 760, 6); circ(c, 1500, 760, 56, '#f3ecdc', LW); ln(c, 1500, 760, 1500 + Math.sin(k * TAU) * 40, 760 - Math.cos(k * TAU) * 40, 3.4); ln(c, 1500, 760, 1500 + Math.sin(.6 + k * .5) * 26, 760 - Math.cos(.6 + k * .5) * 26, 5); callout(c, 'nearly an hour', 1500, 700, 1260, 560, pop(T, Q('S131', 'nearly'), .4), -30);
    c.save(); c.translate(0, -(1 - lw) * 260); circ(c, 1020, 400, 190, '#c9ccd2', LW); c.restore(); } }); },
  cams: [[607.1, 1100, 700, 1.3], [Q('S131', 'hour', 0, -.2), 1500, 760, 2.6, .8]], push: .006, out: { type: 'whip', d: .45, dir: -1 } });

// ===== a5_03 a metal plate blocked the men's view: working by feel
shot({ key: 'a5_03_byfeel', at: Q('S132', 'a', 0, -.05), set: (c, T) => setInside(c, T, { v: 'by_feel', dim: 1, cast: (c, T) => { const bl = T.at(Q('S132', 'blocked'), .4), ft = ease(T.at(Q('S132', 'feel', 0, -.6), .8)), dg = T.at(Q('S132', 'feel'), .4);
    person(c, { ...CAST.finer, x: 700, y: 1090, s: 1.6, t: T.t, expr: bl > .3 ? 'happy' : 'neutral', hold: null, arms: { l: [.4, .1], r: [lerp(.5, 2.0, ft), .1] } });
    rect(c, 620, 520, 280, 380, '#8a8d96', LW, 10); for (const [x, y] of [[640, 540], [880, 540], [640, 880], [880, 880]]) circ(c, x, y, 7, '#4a4e58', 2.4); circ(c, 760, 780, 60, '#0a0c14', LW);
    if (dg > 0) { c.save(); glow(c, 760, 780, 160, '#ffd98a', .6 * Math.sin(dg * Math.PI)); c.restore(); } } }),
  cams: [[610.4, 800, 700, 1.6]], push: .008, out: { type: 'match', d: .7, a: [760, 780, 120], b: [1020, 880, 76], size: 260 } });
SFX.push({ n: 'ding', t: Q('S132', 'feel'), g: -16 });

// ===== a5_04 the wire rewrapped, the forged seal fitted
shot({ key: 'a5_04_forged', at: Q('S133', 'then', 0, -.05), set: (c, T) => setInside(c, T, { v: 'flash', wire: T.at(Q('S133', 'wire'), 1.0), seal: T.t > Q('S133', 'forged'), cast: (c, T) => { const k = T.at(Q('S133', 'forged'), .3); if (k > 0 && k < 1) flashPop(c, 1020, 880, k, 140);
    const g = pop(T, Q('S133', 'forged'), .4); if (g > 0) { c.save(); c.globalAlpha = g; c.translate(1330, 800); rect(c, -90, -30, 180, 60, '#efe2c0', 3, 4); sign(c, 'forged', 0, 2, 40, '#a8433a'); c.restore(); } } }),
  cams: [[615.4, 1020, 760, 2.2], [Q('S133', 'seal', 0, -.1), 1020, 880, 2.8, .6]], push: .006, out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'tick', t: Q('S133', 'forged'), g: -12, len: .3 });

// ===== a5_05 checking every compartment: a left-behind sock
shot({ key: 'a5_05_check', at: Q('S134', 'the', 0, -.05), set: (c, T) => setInside(c, T, { v: 'by_feel', dim: 1, wire: 1, seal: true, cast: (c, T) => { const t = T.t, pk = ease(T.at(Q('S134', 'left'), .8)); sockShape(c, 1000, 1010 - pk * 180, 1.0, true);
    [[500, CAST.spec2, .3], [1400, CAST.spec4, -.3]].forEach(([x, p, a], i) => { person(c, { ...p, x, y: 1090, s: 1.3, t, hold: HOLD.flashlight, flip: i, arms: { r: [1.1 + Math.sin(t * 2 + i) * .3, .1] }, expr: i && pk > .5 ? 'smug' : 'neutral' }); c.save(); c.translate(x + (i ? -60 : 60), 800); c.rotate(i ? .8 + Math.sin(t * 2 + i) * .3 : -.8 + Math.sin(t * 2) * .3); cone(c, 0, 0, 20, 260, 600, '#fff3d0', .22); c.restore(); }); } }),
  cams: [[618.9, 960, 700, 1.2], [Q('S134', 'left', 0, -.1), 1000, 960, 2.2, .7]], push: .006, out: { type: 'dissolve', d: .8 } });

// ===== a5_06 according to Silveti's account, one more scare
shot({ key: 'a5_06_scare', at: Q('S135', 'according', 0, -.05), set: (c, T) => setSalvage(c, T, { v: 'lamps_on', gate: .5, cast: (c, T) => { yardTruck(c, T, 'resealed'); ln(c, 900, -BLEED, 900, 500, 3); circ(c, 900, 540, 34, '#fff1c8', 3.4); for (let i = -2; i <= 2; i++) ln(c, 900 + i * 11, 508, 900 + i * 11, 572, 2.4); glow(c, 900, 540, 300, SODIUM, .4);
    [[700, CAST.finer], [860, CAST.spec3], [1020, CAST.spec4]].forEach(([x, p], i) => person(c, { ...p, hold: null, arms: {}, x, y: 1040, s: 1.15, t: T.t, look: 1, lean: .06, expr: 'worried' })); } }),
  cams: [[623.4, 900, 780, 1.25]], push: .006, overlay: (c, T) => { sepia(c, 1); hedgeTag(c, 'silveti', fade(T, Q('S135', 'silvettis'), .4), T.t); }, out: { type: 'match', d: .7, a: [900, 540, 140], b: [380, 470, 88], size: 260 } });

// ===== a5_07 around four in the morning the yard went dark (only six white eyes)
const eyePos = [700, 860, 1020].flatMap(x => [x - 20, x + 20]);
shot({ key: 'a5_07_4am', at: Q('S136', 'around', 0, -.05), set: (c, T) => setSalvage(c, T, { v: 'lamps_on', gate: .5, h: 4 - (1 - ease(T.at(Q('S136', 'four'), .6))) * 3, m: 0, cast: (c, T) => { yardTruck(c, T, 'resealed'); [[700, CAST.finer], [860, CAST.spec3], [1020, CAST.spec4]].forEach(([x, p]) => person(c, { ...p, hold: null, arms: {}, x, y: 1040, s: 1.1, t: T.t, expr: 'worried', look: 1 }));
    const dk = ease(T.at(Q('S136', 'dark'), .15)); if (dk > 0) { c.save(); c.globalAlpha = dk; c.fillStyle = '#0b0b12'; c.fillRect(-BLEED, -BLEED, W + 2 * BLEED, H + 2 * BLEED); for (const x of eyePos) { const bl = Math.sin(T.t * 3 + x) > .92 ? .1 : 1; ell(c, x, 767, 7, 11 * bl, '#fbfaf4', 0); } c.restore(); } } }),
  cams: [[627.18, 380, 470, 2.2], [Q('S136', 'dark', 0, .2), 860, 700, 1.0, 1.0]], push: .006, overlay: (c, T) => { sepia(c, 1); hedgeTag(c, 'silveti', 1, T.t); placeCard(c, 'about 4 a.m.', fade(T, Q('S136', 'four'), .4)); },
  out: { type: 'push', d: .7, win: { x: 1060, y: 520, w: 80, h: 80 } } });
SFX.push({ n: 'tick', t: Q('S136', 'dark'), g: -14, len: .3 });

// ===== a5_08 an ordinary Mexico City blackout: one candle
shot({ key: 'a5_08_blackout', at: Q('S137', 'it', 0, -.05), set: (c, T) => setStreetMx(c, T, { v: 'lights_on', lampsOff: T.t > 631.2, litP: .55 * (1 - ease(T.at(Q('S137', 'ordinary'), 1.8))), cast: (c, T) => { const k = ease(T.at(Q('S137', 'blackout'), .8)); shadeRect(c, -BLEED, -BLEED, W + 2 * BLEED, H + 2 * BLEED, .45 * ease(T.at(Q('S137', 'ordinary'), 1.8)));
    if (k > 0) { rect(c, 1090, 310, 52, 74, '#14121c', 3.2, 3); const f = 1 + Math.sin(T.t * 14) * .08; c.save(); c.translate(1116, 372); c.scale(1, f); c.beginPath(); c.moveTo(0, -30); c.quadraticCurveTo(8, -12, 0, 0); c.quadraticCurveTo(-8, -12, 0, -30); ink(c, '#ffcf6a', 1.6); c.restore(); glow(c, 1116, 350, 150 * k, '#ffcf6a', .6 * k); } } }),
  cams: [[630.0, 960, 540, .95], [Q('S137', 'blackout', 0, -.1), 1116, 350, 1.7, .8]], push: .004, overlay: (c, T) => sepia(c, 1), out: { type: 'dissolve', d: .8 } });

// ===== a5_09 the planks went back on; the specialists left at around four
shot({ key: 'a5_09_leave', at: Q('S138', 'the', 0, -.05), set: (c, T) => { const sealed = T.t > Q('S138', 'went'); setSalvage(c, T, { v: 'predawn', gate: T.t < Q('S139', 'left') ? .8 : .8 * (1 - ease(T.at(Q('S139', 'left'), .9))), cast: (c, T) => { yardTruck(c, T, sealed ? 'resealed' : 'roof_open');
    const hm = Math.max(0, Math.sin((T.t - Q('S138', 'planks')) * 9)) * (T.t > Q('S138', 'planks') && T.t < Q('S138', 'went') + .6 ? 1 : 0); person(c, { ...CAST.spec4, hold: null, x: 560, y: 745, s: .62, t: T.t, shadow: false, arms: { r: [1.4 + hm * .9, .1] }, expr: 'neutral' });
    const wk = ease(T.at(Q('S139', 'four'), 1.4)); [[1300, CAST.finer], [1400, CAST.spec2], [1500, CAST.spec3], [1600, CAST.spec4]].forEach(([x, p], i) => { const pos = lerp(x, 1420 + i * 20, wk); if (wk < 1 || i < 0) person(c, { ...p, hold: null, arms: {}, x: 1000 + i * 90 + wk * (1450 - 1000 - i * 90), y: lerp(1040, 800, wk), s: lerp(1.0, .7, wk), t: T.t, legs: 'walk', walk: T.t * 6 + i, flip: 0 }); }); } }); },
  cams: [[633.3, 660, 700, 1.6], [Q('S139', 'specialists', 0, -.2), 1100, 760, 1.0, 1.0]], push: .006, overlay: (c, T) => placeCard(c, '4 a.m.', fade(T, Q('S139', 'four'), .4)), out: { type: 'dissolve', d: .9 } });
SFX.push({ n: 'hit', t: Q('S138', 'planks'), g: -12 }, { n: 'hit', t: Q('S138', 'planks', 0, .6), g: -12 });

// ===== a5_10 at five the truck was taken to the prearranged spot (it stops exactly on the X)
const trk10 = t => lerp(-900, DT.x, easeOut(clamp((t - Q('S140', 'truck', 0, -.4)) / 1.8)));
shot({ key: 'a5_10_spot', at: Q('S140', 'at', 0, -.05), set: (c, T) => setTurnoff(c, T, { v: 'dawn', chalkX: 1, sedan: false, cast: (c, T) => { const x = trk10(T.t); flatbed(c, x, DT.y, DT.s, { t: T.t, moving: x < DT.x - 2, state: 'tarped', driver: CAST.newdriver, lights: false });
    const l = pop(T, Q('S140', 'spot'), .4); if (l > 0) { c.save(); c.globalAlpha = l; hand(c, 'prearranged spot', 1210, 820, 52, '#fbf8ef', { stroke: 6, strokeCol: 'rgba(22,16,22,.8)' }); c.restore(); } } }),
  cams: [[638.1, 960, 620, 1.0], [Q('S140', 'spot', 0, -.1), 1210, 920, 1.8, .7]], push: .006, overlay: (c, T) => placeCard(c, '5 a.m.', fade(T, Q('S140', 'five'), .4)), out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'deflate', t: Q('S140', 'spot'), g: -22, len: .6 });

// ===== a5_11 the original driver returns: pillow crease, hair tuft, his lunch tin
shot({ key: 'a5_11_return', at: Q('S141', 'there', 0, -.05), set: (c, T) => setTurnoff(c, T, { v: 'dawn', chalkX: 1, sedan: false, cast: (c, T) => { flatbed(c, DT.x, DT.y, DT.s, { t: T.t, state: 'tarped', driver: CAST.newdriver });
    const w = ease(T.at(Q('S141', 'driver'), 1.8)), yw = T.at(Q('S141', 'driver', 0, 1.0), .5) * (1 - T.at(Q('S141', 'driver', 0, 1.8), .4)), hd = T.at(Q('S141', 'hotel'), .6);
    person(c, { ...CAST.driver, crease: 1, hair: 'sides', x: lerp(-100, 760, w), y: 1000, s: 1.4, t: T.t, legs: w < 1 ? 'walk' : 'stand', walk: T.t * 6, expr: yw > .3 ? 'shock' : 'neutral', arms: { l: [.3, .15], r: [lerp(.3, 1.2, hd), .1] } }); c.save(); c.translate(760 - 30, 1000 - 360); c.rotate(-.2); ln(c, 0, 0, 14, -26, 5, INK); ln(c, 14, -26, 22, -8, 4, INK); c.restore();
    person(c, { ...CAST.minder, x: 1000, y: 1000, s: 1.2, t: T.t, flip: 1, arms: { r: [lerp(.3, 1.2, hd), .1] }, hold: hd > .2 ? ((c, hl, hr) => rect(c, hr[0] - 24, hr[1] - 10, 48, 30, '#7d8088', 3, 6)) : null }); } }),
  cams: [[641.56, 840, 800, 1.4]], push: .008, out: { type: 'push', d: .8, win: { x: DT.x + 912 * DT.s, y: DT.y - 410 * DT.s, w: 150 * DT.s, h: 110 * DT.s } } });

// ===== a5_12 back behind the wheel, rehearsing his cover story to the mirror
shot({ key: 'a5_12_wheel', at: Q('S141', 'got', 0, -.05), set: (c, T) => setTruckCab(c, T, { v: 'dawn', cast: (c, T) => { const ci = easeOut(T.at(Q('S141', 'wheel', 0, -.5), .7)), rh = T.t > Q('S142', 'story') - .2, md = rh ? (.5 + Math.abs(Math.sin(T.t * 9)) * .4) : 0;
    person(c, { ...CAST.driver, crease: 1, x: lerp(1900, 860, ci), y: 920, s: 1.8, t: T.t, legs: 'sit', sitLeg: 60, look: rh ? 1 : .6, talk: md, expr: 'neutral', arms: { l: [.25, .15], r: [1.45, .2, 120] } }); } }),
  cams: [[644.86, 860, 600, 1.0], [Q('S141', 'rail', 0, -.2), 1000, 580, 1.12, .7], [Q('S142', 'story', 0, -.1), 1000, 560, 1.3, .8], [Q('S142', 'ready', 0, -.1), 1640, 210, 2.4, .6]], push: .006, overlay: tagOv('maysh', 'maeschs', 'S142'), out: { type: 'push', d: .8, win: { x: 1520, y: 170, w: 240, h: 80 } } });
SFX.push({ n: 'rocks', t: Q('S141', 'rail'), g: -26, len: 1 });

// ===== a5_13 the cover story (a dotted lie): he arrived after the yard closed and waited all night
shot({ key: 'a5_13_coverstory', at: Q('S142', 'he', 1, -.05), set: (c, T) => setRailYard(c, T, { v: 'night_empty', h: 9, m: 0, lampOff: true, cast: (c, T) => {
    const ar = ease(T.at(Q('S142', 'arrived'), 1.4)), cl = pop(T, Q('S142', 'closed'), .4), wt = T.at(Q('S142', 'waited'), .5);
    dotted(c, () => flatbed(c, lerp(-900, 140, ar), 960, .55, { t: T.t, state: 'closed' }), .6); if (cl > 0) { c.save(); c.globalAlpha = cl; c.setLineDash([9, 7]); rect(c, 1060, 660, 260, 90, '#efe6cf', 3, 4); sign(c, 'CLOSED', 1190, 706, 52, '#a8433a'); c.restore(); }
    if (wt > 0) dotted(c, () => person(c, { ...CAST.driver, x: 500, y: 770, s: 1.0, t: T.t, legs: 'sit', sitLeg: 20, lean: .2 * T.at(Q('S142', 'cargo'), .8), expr: T.t > Q('S142', 'cargo') ? 'sad' : 'neutral', headDy: T.t > Q('S142', 'cargo') ? 10 : 0 }), .6);
    moonDisc(c, 1560 - T.at(Q('S142', 'cargo'), 2) * 100, 260 + T.at(Q('S142', 'cargo'), 2) * 160, 60, { glow: false }); } }),
  cams: [[651.96, 960, 600, 1.0], [Q('S142', 'cargo', 0, -.1), 600, 780, 1.6, .8]], push: .006, overlay: (c, T) => { c.save(); hand(c, '"cover story"', 80, 92, 76, '#fbf8ef', { align: 'left', stroke: 6, strokeCol: 'rgba(22,16,22,.8)' }); c.restore(); }, out: { type: 'dissolve', d: .8 } });

// ===== a5_14 at seven the Soviet checker arrived for work
const chkIn = t => lerp(-200, 740, ease(clamp((t - Q('S143', 'checker')) / 1.3)));
shot({ key: 'a5_14_seven', at: Q('S143', 'at', 0, -.05), set: (c, T) => setRailYard(c, T, { v: 'morning', h: 7, m: 0, cast: (c, T) => { crate(c, 80, 950, .42, 'resealed'); person(c, { ...CAST.driver, crease: 1, x: 460, y: 960, s: .8, t: T.t, expr: 'happy', sweat: true });
    const x = chkIn(T.t), seated = T.t > Q('S143', 'work', 0, -.3); if (!seated) { person(c, { ...CAST.checker, x, y: 960, s: 1.1, t: T.t, legs: 'walk', walk: T.t * 6, arms: { l: [.3, .1], r: [.5, .1] }, hold: (c, hl, hr) => { rect(c, hl[0] - 26, hl[1] - 6, 52, 40, '#4a3426', 2.6, 4); rect(c, hr[0] - 10, hr[1] - 30, 20, 40, '#8a3a36', 2.6, 5); } }); } else { person(c, checkerPose(T.t, { arms: { l: [-.05, .25], r: [-.05, .25] } })); checkerTable(c); rect(c, 790, 790, 40, 30, '#7a5232', 2.6, 4); } } }),
  cams: [[657.26, 900, 600, 2.2], [Q('S143', 'checker', 0, -.2), 960, 640, 1.0, .8], [Q('S143', 'work', 0, -.2), 740, 650, 1.5, .8]], push: .006, overlay: (c, T) => placeCard(c, '7 a.m.', fade(T, Q('S143', 'seven'), .4)), out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'bell', t: Q('S143', 'seven'), g: -20, len: .6 });

// ===== a5_15 a crate was waiting for him
shot({ key: 'a5_15_crate', at: Q('S144', 'a', 0, -.05), set: (c, T) => setRailYard(c, T, { v: 'morning', h: 7, m: 2, cast: (c, T) => { flatbed(c, 360, 1000, .8, { t: T.t, state: 'resealed' }); person(c, { ...CAST.driver, crease: 1, x: 1500, y: 1040, s: 1.3, t: T.t, expr: 'happy', sweat: true, look: -1 }); } }),
  cams: [[660.7, 900, 760, 1.2], [Q('S144', 'crate', 0, -.1), 760, 830, 1.5, .7]], push: .008, out: { type: 'whip', d: .45, dir: -1 } });

// ===== a5_16 according to Finer's report he showed no surprise (the payoff: the same face)
shot({ key: 'a5_16_nosurprise', at: Q('S145', 'according', 0, -.05), set: (c, T) => setRailYard(c, T, { v: 'morning', h: 7, m: 3, cast: (c, T) => { person(c, checkerPose(T.t, { arms: { l: [-.05, .25], r: [-.05, .25] } })); checkerTable(c); person(c, { ...CAST.driver, crease: 1, x: 1520, y: 1040, s: 1.2, t: T.t, expr: 'happy', sweat: true, look: -1 });
    const q = pop(T, Q('S145', 'showed'), .4); if (q > 0) { c.save(); c.globalAlpha = q; hand(c, '"showed no surprise"', 900, 410, 58, '#fbf8ef', { stroke: 6, strokeCol: 'rgba(22,16,22,.8)' }); c.restore(); } } }),
  cams: [[662.9, 900, 700, 1.2], [Q('S145', 'showed', 0, -.1), 740, 640, 1.8, .7]], push: .006, subY: 112, overlay: tagOv('finer', 'feiners', 'S145'), out: { type: 'match', d: .7, a: [740, 577, 140], b: [900, 780, 140], size: 300 } });

// ===== a5_17 he checked it in: THUNK; a hoist lifts the crate onto a flatcar; the train
shot({ key: 'a5_17_checkedin', at: Q('S146', 'he', 0, -.05), set: (c, T) => setRailYard(c, T, { v: 'morning', h: 7, m: 4, cast: (c, T) => {
    person(c, checkerPose(T.t, { arms: { l: [-.05, .25], r: [-.05, .25] }, hold: null })); checkerTable(c); circ(c, 900, 780, 70, '#7a5232', LW); stampMark(c, 1000, 700, 'CHECKED', T.at(Q('S146', 'checked'), .2), '#7a2335', -.1, 56);
    const h = ease(T.at(Q('S146', 'loaded'), 1.4)); ln(c, 1500, 780, 1500, 330, 10); ln(c, 1500, 340, 1180, 340, 8); ln(c, 1180, 340, 1180, lerp(700, 560, h), 3); crate(c, lerp(1040, 1380, h), lerp(900, 640, Math.sin(h * Math.PI) * 1 * 0 + h * .0 + 0 + (1 - h) * 0) + 0, .3, 'closed'); for (const [x, w] of [[1380, 1]]) { rect(c, 1320, 780, 360, 24, '#3a3226', LW, 2); for (const wx of [1360, 1640]) circ(c, wx, 824, 24, '#1d1c20', LW); }
    [[1120, 1], [1600, 0]].forEach(([x, fl]) => person(c, { ...extra(160 + x % 7), x, y: 960, s: .85, t: T.t, flip: fl, arms: { r: [1.4 + Math.sin(T.t * 4) * .2, .1] } })); } }),
  cams: [[666.4, 940, 740, 2.0], [Q('S146', 'watched', 0, -.1), 1000, 640, 1.0, .9], [Q('S146', 'train', 0, -.1), 1500, 760, 1.4, .6]], push: .006, out: { type: 'whip', d: .45, dir: 1 } });
SFX.push({ n: 'stamp', t: Q('S146', 'checked'), g: -8 });

// ===== a5_18 for one night the Soviet moon rocket had been in American hands: the train leaves, the moon fades
const train18 = t => lerp(-300, 2100, clamp((t - 670.0) / 3.8));
shot({ key: 'a5_18_onenight', at: Q('S147', 'for', 0, -.05), set: (c, T) => setRailMorning(c, T, { moon: 1 - ease(T.at(Q('S147', 'night'), 2.6)), cast: (c, T) => { const x = train18(T.t); c.save(); c.translate(x, 0); rect(c, 0, 760, 220, 120, '#3f5a46', LW, 8); rect(c, 140, 700, 70, 80, '#2a2a30', LW, 4); ln(c, 40, 760, 40, 690, 12); for (const wx of [40, 120, 190]) circ(c, wx, 890, 28, '#1d1c20', LW); crate(c, 260, 860, .5, 'resealed'); rect(c, 240, 860, 360, 20, '#3a3226', LW, 2); for (const wx of [280, 560]) circ(c, wx, 896, 24, '#1d1c20', LW); for (let i = 0; i < 4; i++) { c.save(); c.globalAlpha = .4 - i * .08; circ(c, 40 - i * 40, 640 - i * 36, 26 + i * 8, '#d9d6cf', 0); c.restore(); } c.restore(); } }),
  cams: [[670.0, 900, 700, .95], [Q('S147', 'hands', 0, -.2), train18(673.2) + 420, 800, 1.6, 1.2]], push: .004, drift: 0, out: { type: 'dissolve', d: .7 } });

// ===== a5_19 the man responsible signed it back in without a second look
shot({ key: 'a5_19_signed', at: Q('S148', 'and', 0, -.05), set: (c, T) => setRailYard(c, T, { v: 'morning', h: 7, m: 6, cast: (c, T) => { const sg = T.at(Q('S148', 'signed'), .9), np = ease(T.at(Q('S148', 'second'), .6));
    person(c, checkerPose(T.t, { arms: { l: [-.05, .25], r: [lerp(.3, .7, Math.sin(sg * Math.PI * 3)), .2] }, hold: null })); checkerTable(c); rect(c, 700, 790, 100, 30, '#efe6cf', 2.4, 2); if (sg > 0) { c.beginPath(); c.moveTo(716, 806); for (let i = 0; i < 10 * sg; i++) c.lineTo(716 + i * 7, 806 + Math.sin(i * 1.6) * 6); c.lineWidth = 2.6; c.strokeStyle = '#26324d'; c.stroke(); }
    if (np > 0) { c.save(); c.translate(740, 740 + (1 - np) * 120); rect(c, -80, -90, 160, 130, '#ece6d4', 3, 2); for (let k = 0; k < 6; k++) ln(c, -64, -70 + k * 16, 64 - (k % 2) * 20, -70 + k * 16, 1.4, '#8a8678'); c.restore(); } } }),
  cams: [[674.3, 740, 640, 1.4], [Q('S148', 'signed', 0, -.1), 780, 800, 2.4, .6], [Q('S148', 'look', 0, -.1), 740, 640, 1.4, .7]], push: .006, out: { type: 'dissolve', d: .9 } });
SFX.push({ n: 'pencil', t: Q('S148', 'signed'), g: -14, len: .8 }, { n: 'paper', t: Q('S148', 'second'), g: -16, len: .5 });

// ===== a5_20 back in Washington (a 1.8 s establishing shot)
shot({ key: 'a5_20_washington', at: Q('S149', 'back', 0, -.05), set: (c, T) => setWashington(c, T, {}), cams: [[678.7, 700, 540, 1.0], [679.8, 1450, 520, 1.15, 1.2]], push: .006, drift: 0,
  overlay: (c, T) => placeCard(c, 'Washington', fade(T, Q('S149', 'washington'), .35)), out: { type: 'push', d: .45, win: WASH_WIN } });

// ===== a5_21 analysts go through the photographs and markings
shot({ key: 'a5_21_photos', at: Q('S149', 'analysts', 0, -.05), set: (c, T) => setAnalystRoom(c, T, { board: c => { hand(c, 'FACTORY MARKINGS', 710, 300, 72, '#e9efe9', { shadow: false }); }, cast: (c, T) => {
    [[700, CAST.analystA], [960, CAST.analystB], [1220, CAST.analystC]].forEach(([x, p]) => person(c, { ...p, x, y: 1010, s: 1.2, t: T.t, lean: .12, lookY: .9, arms: { l: [.9, .2], r: [.9, .2] }, hold: null }));
    rect(c, 520, 800, 880, 40, '#dbe6f0', LW, 4); glow(c, 960, 800, 500, '#cfe0ff', .35); for (let i = 0; i < 5; i++) { c.save(); c.translate(620 + i * 160, 790); c.rotate((i - 2) * .06); rect(c, -50, -30, 100, 60, '#f4f2ea', 2.4, 2); circ(c, 0, 0, 14, null, 2); c.restore(); }
    const m = T.at(Q('S149', 'markings'), .5); if (m > 0) { circ(c, 960 + (1 - m) * 100, 790, 36, 'rgba(200,225,245,.35)', 5); ln(c, 986, 816, 1020, 850, 8, '#5a3d26'); } } }),
  cams: [[680.5, 960, 740, 1.4], [Q('S149', 'photographs', 0, -.1), 960, 800, 1.8, .6], [Q('S149', 'markings', 0, -.1), 960, 800, 2.4, .5]], push: .006, out: { type: 'whip', d: .45, dir: 1 } });

// ===== a5_22 they identified the probable factory: a dotted pin
const FACT = (() => { const [x, y] = mapXY('moscow'); return [x + 90, y + 40]; })();
shot({ key: 'a5_22_factory', at: Q('S150', 'they', 0, -.05), set: (c, T) => setMapWall(c, T, { cast: (c, T) => { const k = ease(T.at(Q('S150', 'identified'), .8)); pinDotted(c, FACT[0], lerp(FACT[1] - 300, FACT[1], k), 46, T.at(Q('S150', 'probable'), .3), T.t); c.save(); c.translate(FACT[0] + 40, lerp(FACT[1] - 380, FACT[1] - 80, k)); c.rotate(.2); rect(c, -12, -60, 24, 70, '#e9bd92', 2.4, 8); rect(c, -8, -130, 16, 80, '#232226', 2.4, 4); c.restore();
    const l = pop(T, Q('S150', 'factory'), .4); if (l > 0) { c.save(); c.globalAlpha = l; hand(c, 'probable factory', FACT[0] + 280, FACT[1] - 80, 66, '#fbf8ef', { stroke: 6, strokeCol: 'rgba(22,16,22,.8)' }); c.restore(); } } }),
  cams: [[683.3, 960, 540, 1.0], [Q('S150', 'factory', 0, -.1), FACT[0], FACT[1], 2.0, .7]], push: .006, out: { type: 'whip', d: .45, dir: 1 } });

// ===== a5_23 they named three companies that supplied its electrical parts
shot({ key: 'a5_23_suppliers', at: Q('S151', 'they', 0, -.05), set: (c, T) => setMapWall(c, T, { cast: (c, T) => { pinDotted(c, FACT[0], FACT[1], 46, 1, T.t);
    [0, 1, 2].forEach(i => { const k = easeOut(T.at(Q('S151', 'three', 0, i * .3), .4)); if (k <= 0) return; c.save(); c.translate(1280 + i * 140, 700 + i * 20 - (1 - k) * 80); c.rotate(-.06 + i * .06); c.globalAlpha = clamp(k * 3); rect(c, -62, -80, 124, 160, '#f1ead6', 3, 2); circ(c, 0, -76, 7, '#c8433a', 2); sign(c, 'SUPPLIER ' + (i + 1), 0, -44, 18, INK, { maxW: 110 }); ln(c, 0, 0, 0, 0, 0); c.beginPath(); c.moveTo(10, -20); c.lineTo(-14, 14); c.lineTo(2, 14); c.lineTo(-10, 56); c.lineTo(20, 6); c.lineTo(4, 6); c.closePath(); ink(c, '#e2b13c', 2.4); c.restore(); }); } }),
  cams: [[686.9, 1300, 700, 1.1], [Q('S151', 'electrical', 0, -.1), 1420, 720, 1.8, .7]], push: .006, out: { type: 'match', d: .7, a: [1420, 720, 420], b: [960, 649, 421], size: 700 } });

// ===== a5_24 a system used in this vehicle, and possibly in other Soviet space hardware
shot({ key: 'a5_24_system', at: Q('S152', 'they', 0, -.05), set: (c, T) => setBlueprint(c, T, { cast: (c, T) => { const lit = pop(T, Q('S152', 'system'), .5);
    bpLunik(c, 960, 860, 1.35, { cut: 1 }); if (lit > 0) { c.save(); c.globalAlpha = lit; circ(c, 960, 630, 59, 'rgba(255,255,255,.75)', 3); glow(c, 960, 630, 160, '#ffffff', .45); c.restore(); }
    const ps = T.at(Q('S152', 'possibly'), .8); if (ps > 0) { c.save(); c.globalAlpha = ps; c.setLineDash([10, 8]); for (const [x, y] of [[330, 780], [1590, 780]]) { c.strokeStyle = BPW; c.lineWidth = 2.6; c.beginPath(); c.moveTo(960 + (x < 960 ? -60 : 60), 640); c.lineTo(x + (x < 960 ? 80 : -80), 640); c.stroke(); c.save(); c.translate(x, y); c.scale(.7, .7); c.strokeRect(-40, -300, 80, 300); c.beginPath(); c.moveTo(-40, -300); c.lineTo(0, -380); c.lineTo(40, -300); c.stroke(); c.restore(); } c.setLineDash([]); hand(c, '?', 330, 480, 100, BPW, { shadow: false }); hand(c, '?', 1590, 480, 100, BPW, { shadow: false }); hand(c, 'possibly', 960, 140, 64, BPW, { shadow: false }); c.restore(); } } }),
  cams: [[690.5, 960, 640, 2.0], [Q('S152', 'possibly', 0, -.1), 960, 560, 1.0, 1.2]], push: .006, out: { type: 'match', d: .7, a: [960, 630, 120], b: [1100, 640, 120], size: 300 } });

// ===== a5_25 the fifth stage of its kind ever produced
shot({ key: 'a5_25_fifth', at: Q('S153', 'and', 0, -.05), set: (c, T) => setAnalystRoom(c, T, { board: c => { hand(c, 'WHICH STAGE?', 710, 300, 72, '#e9efe9', { shadow: false }); }, cast: (c, T) => { const fg = T.at(Q('S153', 'thing'), .4); person(c, { ...CAST.analystB, x: 700, y: 1010, s: 1.3, t: T.t, expr: 'happy', arms: { l: [.3, .15], r: [lerp(.3, 2.4, fg), .1] } });
    rect(c, 880, 790, 620, 40, '#dbe6f0', LW, 4); glow(c, 1180, 790, 400, '#cfe0ff', .3); c.save(); c.translate(1160, 740); rect(c, -140, -100, 280, 160, '#f4f2ea', 3, 2); lunik(c, -60, 40, .3, { noCCCP: 1 }); sign(c, '№ 5', 70, -20, 40, INK); c.restore();
    chalkCircle(c, 1230, 720, 66, 40, T.at(Q('S153', 'fifth'), .5), { col: '#ff6a5a', w: 6 }); callout(c, 'the 5th of its kind', 1230, 700, 1400, 470, pop(T, Q('S153', 'fifth'), .4), -30, 52);
    for (let i = 0; i < 5; i++) { const k = T.at(Q('S153', 'produced', 0, i * .08), .3); if (k > 0) { c.save(); c.globalAlpha = k; lunik(c, 1000 + i * 90, 1060, .2, { noCCCP: 1 }); c.restore(); } } } }),
  cams: [[695.4, 760, 740, 1.4], [Q('S153', 'fifth', 0, -.1), 1200, 740, 2.2, .6]], push: .006, out: { type: 'whip', d: .45, dir: 1 } });

// ===== a5_26 it wasn't a one-off showpiece: the MOCK-UP goes in the bin
shot({ key: 'a5_26_showpiece', at: Q('S154', 'it', 0, -.05), set: (c, T) => setAnalystRoom(c, T, { board: c => {}, cast: (c, T) => { const k = ease(T.at(Q('S154', 'showpiece'), .8)), tk = T.at(Q('S154', 'wasn', 0, .1), .6);
    person(c, { ...CAST.analystA, x: 900, y: 1010, s: 1.4, t: T.t, expr: k > .5 ? 'smug' : 'serious', arms: { l: [.3, .15], r: [lerp(.3, 1.9, tk) * (1 - k) + .3, .1] } });
    if (k < 1) { c.save(); c.translate(lerp(760, 1150, k), lerp(760, 860, k * k) - Math.sin(k * Math.PI) * 60); c.rotate(k * 3); lunik(c, 0, 0, .3, { noCCCP: 1 }); c.restore(); }
    c.beginPath(); c.moveTo(1060, 820); c.lineTo(1240, 820); c.lineTo(1210, 1000); c.lineTo(1090, 1000); c.closePath(); ink(c, '#6a6e78', LW); for (let i = 1; i < 4; i++) ln(c, 1066 + i * 4, 830, 1094 + i * 4, 990, 2, 'rgba(0,0,0,.3)'); c.save(); c.translate(1150, 822); rect(c, -50, -20, 110, 40, '#efe6cf', 2.4, 3); sign(c, 'MOCK-UP', 5, 0, 22, '#a8433a'); c.restore(); } }),
  cams: [[700.7, 960, 760, 1.4]], push: .006, out: { type: 'match', d: .7, a: [1150, 840, 200], b: [300, 800, 200], size: 400 } });
SFX.push({ n: 'hit', t: Q('S154', 'showpiece', 0, .6), g: -16 });

// ===== a5_27 it had come off a production line (identical Luniks, numbered 1–5)
shot({ key: 'a5_27_production', at: Q('S155', 'it', 0, -.05), set: (c, T) => setBlueprint(c, T, { cast: (c, T) => { const sc = ((T.t - 703.2) * 160);
    c.save(); c.strokeStyle = BPW; c.lineWidth = 3; c.beginPath(); c.moveTo(-BLEED, 920); c.lineTo(W + BLEED, 920); c.moveTo(-BLEED, 960); c.lineTo(W + BLEED, 960); c.stroke(); c.restore();
    for (let i = 0; i < 7; i++) { const x = 300 + i * 380 - (sc % 380) - 380 + 380; const n = ((i + Math.floor(sc / 380)) % 5) + 1; bpLunik(c, x, 910, .64, {}); hand(c, String(n), x, 780, 54, BPW, { shadow: false }); }
    const l = pop(T, Q('S155', 'production'), .4); if (l > 0) { c.save(); c.globalAlpha = l; hand(c, 'production line', 960, 150, 84, BPW, { shadow: false }); c.restore(); } } }),
  cams: [[703.2, 700, 760, 1.4], [Q('S156', 'mine', 0, -.1), 1000, 760, 1.4, 1.2]], push: .004, out: { type: 'whip', d: .45, dir: -1 } });

// ===== a5_28 knowing how a Lunik was built (the analysts, slide rules, the photo on the corkboard)
shot({ key: 'a5_28_judge', at: Q('S156', 'the', 0, -.05), set: (c, T) => setAnalystRoom(c, T, { board: (c, T) => { c.save(); c.translate(700, 400); c.rotate(-.03); rect(c, -130, -170, 260, 340, '#f4f2ea', 3, 2); lunik(c, 0, 120, .8, { noCCCP: 1 }); circ(c, 0, -160, 8, '#c8433a', 2); c.restore(); const n = T.at(Q('S156', 'analysts'), 1.2); for (let i = 0; i < 6; i++) if (i / 6 < n) hand(c, String(Math.round(100 + i * 337 % 900)), 1000 + (i % 2) * 190, 250 + Math.floor(i / 2) * 120, 54, '#e9efe9', { shadow: false }); },
  cast: (c, T) => { [[1000, CAST.analystA, 0], [1260, CAST.analystB, 1], [1520, CAST.analystC, 2]].forEach(([x, p, i]) => person(c, { ...p, x, y: 1010, s: 1.2, t: T.t, expr: 'think', arms: { l: [.8, .2], r: [.8 + Math.sin(T.t * 3 + i) * .1, .2] }, hold: i === 1 ? HOLD.sliderule : null })); } }),
  cams: [[705.4, 1000, 740, 1.15], [Q('S156', 'lunatic', 0, -.1), 700, 420, 1.8, .7], [Q('S156', 'analysts', 0, -.1), 1100, 700, 1.3, .8]], push: .006, out: { type: 'match', d: .7, a: [820, 570, 140], b: [480, 540, 280], size: 300 } });

// ===== a5_29 the rocket's weight, power, and payload limits (three gauges, red limit lines)
shot({ key: 'a5_29_limits', at: Q('S156', 'judge', 0, -.05), set: (c, T) => setBlueprint(c, T, { cast: (c, T) => {
    const gauge = (x, lbl, t0, ang) => { c.save(); c.strokeStyle = BPW; c.lineWidth = 3; c.beginPath(); c.arc(x, 560, 200, Math.PI * .8, Math.PI * 2.2); c.stroke(); for (let i = 0; i <= 10; i++) { const a = Math.PI * .8 + i / 10 * Math.PI * 1.4; ln(c, x + Math.cos(a) * 170, 560 + Math.sin(a) * 170, x + Math.cos(a) * 200, 560 + Math.sin(a) * 200, 2.4, BPW); }
      const k = ease(T.at(t0, 1.2)), a = Math.PI * .8 + (ang * k + Math.sin(T.t * 11) * .02 * (k > 0 && k < 1 ? 1 : 0)) * Math.PI * 1.4; ln(c, x, 560, x + Math.cos(a) * 150, 560 + Math.sin(a) * 150, 5, BPW); circ(c, x, 560, 10, BPW, 0); hand(c, lbl, x, 840, 60, BPW, { shadow: false }); c.restore(); };
    gauge(480, 'weight', Q('S156', 'weight', 0, -.2), .62); gauge(960, 'power', Q('S156', 'power', 0, -.2), .75);
    c.save(); c.strokeStyle = BPW; c.lineWidth = 3; c.strokeRect(1280, 380, 300, 360); const pk = ease(T.at(Q('S156', 'payload', 0, -.2), 1.0)); c.fillStyle = 'rgba(232,238,245,.35)'; c.fillRect(1280, 740 - 280 * pk, 300, 280 * pk); hand(c, 'payload', 1430, 840, 60, BPW, { shadow: false }); c.restore();
    const lm = T.at(Q('S156', 'limits'), .6); if (lm > 0) { c.save(); c.strokeStyle = '#ff6a5a'; c.lineWidth = 6; c.beginPath(); for (const x of [480, 960]) { const a = Math.PI * .8 + .88 * Math.PI * 1.4; c.moveTo(x + Math.cos(a) * 140, 560 + Math.sin(a) * 140); c.lineTo(x + Math.cos(a) * (140 + 80 * lm), 560 + Math.sin(a) * (140 + 80 * lm)); } c.moveTo(1260, 470); c.lineTo(1260 + 340 * lm, 470); c.stroke(); c.restore(); } } }),
  cams: [[709.66, 480, 560, 2.0], [Q('S156', 'power', 0, -.2), 960, 560, 2.0, .6], [Q('S156', 'payload', 0, -.2), 1430, 560, 2.0, .5]], push: .004, out: { type: 'whip', d: .45, dir: 1 } });

// ===== a5_30 no sign the Soviets had discovered what happened (Finer's report)
shot({ key: 'a5_30_nosign', at: Q('S157', 'in', 0, -.05), set: (c, T) => setDesk(c, T, { cast: (c, T) => {
    const pg = ease(T.at(Q('S157', 'reports'), .8)); for (let i = 0; i < 3; i++) { c.save(); c.translate(900 + i * 14, 540 + i * 10); if (i === 2) c.rotate(-pg * .5); rect(c, -330, -420, 660, 840, '#f1ead6', 3, 3); c.restore(); } for (let r = 0; r < 10; r++) ln(c, 600, 300 + r * 60, 1200 - (r % 3) * 70, 300 + r * 60, 1.4, '#9aa0aa');
    typed(c, 'There is no sign the Soviets discovered', 590, 440, 30, T.at(Q('S157', 'sign', 0, -.5), 1.4)); const u = T.at(Q('S157', 'sign'), .8); if (u > 0) ln(c, 590, 466, 590 + 650 * u, 466, 3.4, '#a8433a'); circ(c, 1400, 260, 64, null, 5); c.save(); c.strokeStyle = '#a8433a'; c.lineWidth = 5; c.beginPath(); c.arc(1400, 260, 64, 0, TAU); c.stroke(); c.restore(); sign(c, 'SECRET', 1400, 262, 24, '#a8433a'); } }),
  cams: [[713.5, 960, 540, 1.1], [Q('S157', 'sign', 0, -.2), 900, 450, 2.2, .7]], push: .006, overlay: tagOv('finer', 'feiner', 'S157'), out: { type: 'match', d: .7, a: [1400, 260, 128], b: mapXY('mexico').concat([128]), size: 280 } });

// ===== a5_31 maybe they found out later (all dotted): how? when?
shot({ key: 'a5_31_maybe', at: Q('S158', 'maeschs', 0, -.05), set: (c, T) => setMapWall(c, T, { cast: (c, T) => { const [mx, my] = mapXY('mexico'), [sx, sy] = mapXY('moscow'), k = T.at(Q('S158', 'found'), 1.4); pinDotted(c, mx, my, 64, 1, T.t);
    c.save(); c.setLineDash([12, 10]); c.lineWidth = 6; c.strokeStyle = '#fbf8ef'; c.beginPath(); for (let i = 0; i <= 40 * k; i++) { const f = i / 40, x = lerp(mx, sx, f), y = lerp(my, sy, f) - Math.sin(f * Math.PI) * 160; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.restore();
    const l = pop(T, Q('S158', 'later'), .4); if (l > 0) { c.save(); c.globalAlpha = l; hand(c, 'found out later?', 960, 300, 74, '#fbf8ef', { stroke: 6, strokeCol: 'rgba(22,16,22,.8)', rot: -.05 }); c.restore(); }
    for (const [w, x, y, rot] of [['how', 640, 780, -.08], ['when', 1280, 780, .08]]) { const q = pop(T, Q('S158', w), .4); if (q > 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(q, q); rect(c, -90, -40, 180, 80, '#efe2c0', 3, 4); hand(c, w + '?', 0, 2, 56, '#3a2a22', { shadow: false }); c.restore(); } } } }),
  cams: [[718.96, 960, 540, 1.0], [Q('S158', 'found', 0, -.1), 960, 440, 1.4, 1.0], [Q('S158', 'how', 0, -.1), 960, 640, 1.2, .8]], push: .006, overlay: tagOv('maysh', 'maeschs', 'S158'), out: { type: 'dissolve', d: .9 } });

// ===== a5_32 the operation stayed secret until 1995 (dust blown off)
shot({ key: 'a5_32_1995', at: Q('S159', 'the', 0, -.05), set: (c, T) => setDesk(c, T, { cast: (c, T) => {
    rect(c, 560, 140, 800, 780, '#d9b878', LW, 6); sign(c, 'SECRET', 960, 300, 90, '#a8433a'); sign(c, "FINER'S REPORT", 960, 520, 48, INK); const d = 1 - ease(T.at(Q('S159', '1995'), .9)); c.save(); c.globalAlpha = .7 * d; const R = rng(7); for (let i = 0; i < 260; i++) circ(c, 560 + R() * 800, 140 + R() * 780, 2 + R() * 5, '#c9c4b8', 0); c.restore();
    if (d < 1) { c.save(); c.globalAlpha = (1 - d) * .8; for (let i = 0; i < 40; i++) { const k = (i / 40 + T.t) % 1; circ(c, 700 + i * 14 + (1 - d) * 600 * k, 400 + Math.sin(i) * 120 - k * 60, 6 * (1 - k), '#d9d4c8', 0); } c.restore(); } } }),
  cams: [[724.3, 960, 540, 1.4], [Q('S159', '1995', 0, -.2), 960, 500, 1.2, .8]], push: .004, overlay: (c, T) => placeCard(c, '1995', fade(T, Q('S159', '1995'), .4)), out: { type: 'push', d: .8, win: { x: 560, y: 140, w: 800, h: 600 } } });
SFX.push({ n: 'whoosh2', t: Q('S159', '1995'), g: -16 });

// ===== a5_33 when Finer's report was declassified
shot({ key: 'a5_33_declassified', at: Q('S159', 'when', 0, -.05), set: (c, T) => setDesk(c, T, { cast: (c, T) => { rect(c, 560, 90, 800, 900, '#f1ead6', 3.4, 4); sign(c, "FINER'S REPORT", 960, 240, 60, INK); ln(c, 640, 300, 1280, 300, 3); for (let r = 0; r < 8; r++) ln(c, 640, 400 + r * 70, 1280 - (r % 3) * 80, 400 + r * 70, 1.4, '#9aa0aa'); stampMark(c, 960, 620, 'DECLASSIFIED', T.at(Q('S159', 'declassified'), .22), '#a8433a', -.1, 90); } }),
  cams: [[727.86, 960, 540, 1.1], [Q('S159', 'declassified', 0, -.2), 960, 620, 2.0, .6]], push: .006, out: { type: 'dissolve', d: .9 } });
SFX.push({ n: 'stamp', t: Q('S159', 'declassified'), g: -8 });

// ===== a5_34 some lines stayed blacked out for another 25 years (the bars peel off)
shot({ key: 'a5_34_redacted', at: Q('S160', 'some', 0, -.05), set: (c, T) => setDesk(c, T, { cast: (c, T) => { rect(c, 560, 90, 800, 900, '#f1ead6', 3.4, 4); const pl = T.at(Q('S160', '25'), 1.6);
    for (let r = 0; r < 12; r++) { const y = 200 + r * 62, w = 640 - (r % 3) * 80; ln(c, 640, y, 640 + w, y, 1.4, '#9aa0aa'); if (r % 2 === 0) { const k = T.at(Q('S160', 'lines'), .5), pk = clamp(pl * 7 - r / 2); c.save(); c.globalAlpha = k * (1 - pk); c.fillStyle = '#0b0b12'; c.fillRect(640 + pk * 60, y - 14 - pk * 18, w, 28); c.restore(); } }
    const n = Math.floor(clamp(pl) * 25); const l = pop(T, Q('S160', '25'), .4); if (l > 0) { c.save(); c.globalAlpha = l; hand(c, '+' + n + ' years', 1560, 220, 90, '#fbf8ef', { stroke: 7, strokeCol: 'rgba(22,16,22,.8)' }); c.restore(); } } }),
  cams: [[730.5, 960, 540, 1.1], [Q('S160', 'blacked', 0, -.2), 960, 540, 2.0, .7]], push: .006, out: { type: 'dissolve', d: .8 } });
SFX.push({ n: 'paper', t: Q('S160', '25'), g: -16, len: 1.2 });

// ===== a5_35 black card
cardShot('a5_35_card_fate', Q('S161', 'silvettis', 0, -.05), 'S161', "Silveti's fate was harder.", { type: 'dissolve', d: .8 }, { len: 2.0, size: 110 });

// ===== a5_36 in 1964 Mexico's new president branded him a traitor (a newspaper)
shot({ key: 'a5_36_traitor', at: Q('S162', 'in', 0, -.05), set: (c, T) => setDesk(c, T, { cast: (c, T) => { const sl = easeOut(T.at(Q('S162', '1964'), .8)); c.save(); c.translate(lerp(-900, 0, sl), 0); rect(c, 460, 70, 1000, 940, '#ece6d4', 3.4, 3); sign(c, 'LA GACETA NACIONAL', 960, 140, 56, '#1b1819', { maxW: 880 }); ln(c, 500, 190, 1420, 190, 3);
    const pr = pop(T, Q('S162', 'president'), .4); if (pr > 0) { c.save(); c.globalAlpha = pr; rect(c, 520, 230, 420, 330, '#bdb7a5', 2.6); c.save(); c.beginPath(); c.rect(520, 230, 420, 330); c.clip(); rect(c, 620, 420, 220, 20, '#6a6e78', 2.4); person(c, { ...CAST.president64, x: 730, y: 560, s: .8, t: T.t, shadow: false, arms: { r: [2.6, .1], l: [.3, .1] }, flip: 0 }); c.restore(); c.restore(); }
    const tr = T.at(Q('S162', 'traitor'), .4); if (tr > 0) { c.save(); c.globalAlpha = tr; sign(c, '¡TRAIDOR!', 1190, 360, 100, '#1b1819', { rot: -.04 }); rect(c, 1080, 430, 180, 150, '#bdb7a5', 2.6); circ(c, 1170, 500, 40, P.skin3, 2.4); ell(c, 1170, 470, 38, 18, '#17151a', 0); c.restore(); } for (let r = 0; r < 9; r++) ln(c, 520, 620 + r * 40, 1420 - (r % 3) * 120, 620 + r * 40, 1.6, '#8a8678'); c.restore(); } }),
  cams: [[736.6, 960, 540, 1.0], [Q('S162', 'traitor', 0, -.2), 1190, 380, 2.0, .6]], push: .006, overlay: (c, T) => placeCard(c, '1964', fade(T, Q('S162', '1964'), .4)), out: { type: 'whip', d: .45, dir: 1 } });

// ===== a5_37 and he fled to Texas
const car37 = t => lerp(-300, 1500, ease(clamp((t - Q('S162', 'fled')) / 2.4)));
shot({ key: 'a5_37_texas', at: Q('S162', 'and', 0, -.05), set: (c, T) => setBorder(c, T, { cast: (c, T) => { const x = car37(T.t); sedan(c, x, 980, .8, '#7a3a34', {}); c.save(); c.translate(x + 10, 980); c.scale(.8, .8); c.beginPath(); c.rect(-40, -200, 150, 70); c.clip(); person(c, { ...CAST.silveti, x: 30, y: -80, s: .38, t: T.t, expr: 'worried', hat: 'fedora', hatCol: '#5b4334', shadow: false }); c.restore(); } }),
  cams: [[740.82, 500, 800, 1.2], [Q('S162', 'texas', 0, -.2), 1400, 560, 1.8, .9]], push: .006, drift: 0, out: { type: 'match', d: .7, a: [1500, 980, 80], b: mapXY('mexico').concat([80]), size: 240 } });
SFX.push({ n: 'whoosh2', t: Q('S162', 'fled'), g: -14 });

// ===== a5_38 to this day the CIA has never confirmed which country: NO COMMENT again
shot({ key: 'a5_38_nocomment2', at: Q('S163', 'and', 0, -.05), set: (c, T) => setMapWall(c, T, { cast: (c, T) => { const [mx, my] = mapXY('mexico'); pinDotted(c, mx, my, 40, 1, T.t); stampMark(c, 1060, 480, 'NO COMMENT', T.at(Q('S163', 'confirmed'), .22), '#a8433a', -.14, 110); } }),
  cams: [[742.7, mapXY('mexico')[0], mapXY('mexico')[1], 2.0], [Q('S163', 'confirmed', 0, -.1), 1000, 520, 1.1, .6], [Q('S163', 'country', 0, -.1), mapXY('mexico')[0], mapXY('mexico')[1], 2.0, .7]], push: .006, out: { type: 'dissolve', d: .8 } });
SFX.push({ n: 'stamp', t: Q('S163', 'confirmed'), g: -8 });

// ===== a5_39 borrowing a Soviet rocket for a single night was bold: RETURNED
const train39 = t => lerp(200, 1400, clamp((t - 748.0) / 3.0));
shot({ key: 'a5_39_returned', at: Q('S164', 'borrowing', 0, -.05), set: (c, T) => setRailMorning(c, T, { moon: 0, cast: (c, T) => { const x = train39(T.t); c.save(); c.translate(x - 300, 0); rect(c, 0, 760, 220, 120, '#3f5a46', LW, 8); rect(c, 140, 700, 70, 80, '#2a2a30', LW, 4); ln(c, 40, 760, 40, 690, 12); for (const wx of [40, 120, 190]) circ(c, wx, 890, 28, '#1d1c20', LW); crate(c, 260, 860, .5, 'resealed'); rect(c, 240, 860, 360, 20, '#3a3226', LW, 2); for (const wx of [280, 560]) circ(c, wx, 896, 24, '#1d1c20', LW);
    c.save(); c.translate(560, 800); c.rotate(.04); const rt = T.at(Q('S164', 'bold'), .22); rect(c, -50, -30, 100, 60, '#f3e6c4', 2.6, 3); sign(c, 'DUE BACK', 0, -14, 12, '#7a2335'); sign(c, '7:00 A.M.', 0, 8, 16, INK); if (rt > 0) { c.save(); c.rotate(-.2); c.scale(1 + (1 - rt) * .6, 1 + (1 - rt) * .6); c.strokeStyle = '#2e6b8a'; c.lineWidth = 3; c.strokeRect(-46, -14, 92, 28); sign(c, 'RETURNED', 0, 2, 20, '#2e6b8a'); c.restore(); } c.restore(); c.restore(); } }),
  cams: [[748.0, 900, 780, 1.0], [Q('S164', 'night', 0, -.2), train39(749.8) + 260, 800, 2.4, .8]], push: .004, drift: 0, out: { type: 'match', d: .7, a: [train39(750.4) + 260, 800, 220], b: [600, 690, 220], size: 300 } });
SFX.push({ n: 'stamp', t: Q('S164', 'bold'), g: -10 });

// ===== a5_40 a few years later: something even more extreme (a folder, an ocean photo)
shot({ key: 'a5_40_next', at: Q('S165', 'but', 0, -.05), set: (c, T) => setCiaOffice(c, T, { case: false, calText: 'JUNE 1968', cast: (c, T) => { const k = easeOut(T.at(Q('S165', 'later'), .7)); c.save(); c.translate(600, 690 - (1 - k) * 200); c.globalAlpha = clamp(k * 3); rect(c, -110, -80, 220, 160, '#d9b878', LW, 4); rect(c, -90, -100, 180, 40, '#d9b878', LW, 4); c.save(); c.translate(30, -10); c.rotate(.06); rect(c, -90, -60, 180, 120, '#f4f2ea', 2.6, 2); c.save(); c.beginPath(); c.rect(-82, -52, 164, 104); c.clip(); vgrad(c, -82, -52, 164, 104, '#2f5a86', '#0c1230'); for (let i = 0; i < 4; i++) ln(c, -82, -30 + i * 24, 82, -30 + i * 24 + Math.sin(i) * 6, 2.4, 'rgba(255,255,255,.4)'); c.restore(); circ(c, -86, -56, 7, '#c8433a', 2); c.restore(); c.restore(); } }),
  cams: [[751.16, 760, 700, 1.2], [Q('S165', 'extreme', 0, -.2), 640, 680, 2.2, .7]], push: .006, out: { type: 'push', d: .8, win: { x: 560, y: 620, w: 240, h: 170 } } });

// ===== a5_41 the submarine, nearly three miles beneath the Pacific; the iris closes on the conning tower
const OC = { start: 755.4, end: 759.6 };
shot({ key: 'a5_41_submarine', at: Q('S165', 'it', 0, -.05), set: (c, T) => setOcean(c, T, { d: clamp((T.t - Q('S165', 'sunken', 0, -.2)) / (Q('S165', 'miles') - Q('S165', 'sunken') + .4)) }),
  cams: [[755.5, 960, 540, 1.0], [Q('S165', 'submarine', 0, -.2), 960, 620, 1.2, 1.2], [Q('S165', 'pacific', 0, -.4), 960, 740, 1.7, 1.4]], push: .004, drift: 0,
  overlay: (c, T) => { const k = pop(T, Q('S165', 'three'), .5); if (k > 0) { c.save(); c.globalAlpha = k; hand(c, '≈ 3 miles down', 960, 130, 80, '#fbf8ef', { stroke: 7, strokeCol: 'rgba(22,16,22,.8)' }); c.restore(); } },
  irisEnd: { t0: Q('S166', 'next', 0, -.05), d: .75, world: [990, 700] } });
SFX.push({ n: 'whoosh1', t: Q('S165', 'sunken'), g: -16 }, { n: 'sadhorn', t: Q('S165', 'submarine'), g: -24, len: 1.4 }, { n: 'whoosh1', t: Q('S166', 'next'), g: -22 });
