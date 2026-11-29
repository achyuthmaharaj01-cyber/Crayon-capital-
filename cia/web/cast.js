// ---------- cast: 1957–64 wardrobe registries for the rig + every character preset (STORYBOARD.md §B) ----------
// Registries are read by rig.js hooks: WEAR (clothes painted inside the body clip; wearTop = over the outline),
// HAIR (clipped to the head), GLASSES, HATS (also headTop extras). All in head-radius units, one ink weight.
const DK = (col, k = -.45) => shade(col, k);
const WEAR = {
  suit(c, bw, bh, r, o, coat) {
    poly(c, [[-r * .34, -bh], [r * .34, -bh], [0, -bh * .55]], o.shirt || P.shirt, 0);
    poly(c, [[-r * .09, -bh * .97], [r * .09, -bh * .97], [r * .065, -bh * .64], [0, -bh * .57], [-r * .065, -bh * .64]], o.tie || INK, 0);
    ln(c, -r * .36, -bh, -r * .03, -bh * .53, 2.6, DK(coat)); ln(c, r * .36, -bh, r * .03, -bh * .53, 2.6, DK(coat));
    if (o.pocket) poly(c, [[bw * .2, -bh * .62], [bw * .34, -bh * .62], [bw * .31, -bh * .57], [bw * .24, -bh * .6]], '#f4f2ea', 1.6);
    for (let i = 0; i < 2; i++) circ(c, 0, -bh * (.4 - i * .13), 3.2, DK(coat, -.6), 0);
  },
  openShirt(c, bw, bh, r, o, coat) { poly(c, [[-r * .32, -bh], [r * .32, -bh], [0, -bh * .62]], o.shirt || '#efe3c6', 0); ln(c, -r * .36, -bh, -r * .02, -bh * .55, 2.6, DK(coat)); ln(c, r * .36, -bh, r * .02, -bh * .55, 2.6, DK(coat)); },
  shirtTie(c, bw, bh, r, o, coat) { // shirt sleeves, loosened tie, breast pocket
    poly(c, [[-r * .1, -bh * .9], [r * .1, -bh * .9], [r * .1, -bh * .58], [r * .02, -bh * .5], [-r * .06, -bh * .58]], o.tie || '#4f6b3a', 0);
    poly(c, [[-r * .22, -bh], [0, -bh * .9], [r * .22, -bh]], DK(coat, -.12), 1.8);
    rect(c, bw * .14, -bh * .7, bw * .2, bh * .12, null, 1.8); for (let i = 0; i < 3; i++) circ(c, -r * .02, -bh * (.42 - i * .12), 2.4, DK(coat, -.3), 0);
  },
  khaki(c, bw, bh, r, o, coat) { ln(c, 0, -bh * .95, 0, 0, 2, DK(coat, -.3)); for (const sx of [-1, 1]) rect(c, sx * bw * .26 - bw * .09, -bh * .72, bw * .18, bh * .12, null, 1.8);
    poly(c, [[-r * .24, -bh], [0, -bh * .86], [r * .24, -bh]], '#cbb98a', 1.8); for (let i = 0; i < 3; i++) circ(c, 0, -bh * (.5 - i * .14), 2.6, DK(coat, -.4), 0); },
  trench(c, bw, bh, r, o, coat) {
    poly(c, [[-r * .4, -bh], [-r * .02, -bh * .58], [-r * .42, -bh * .66]], DK(coat, -.12), 2); poly(c, [[r * .4, -bh], [r * .02, -bh * .58], [r * .42, -bh * .66]], DK(coat, -.12), 2);
    rect(c, -bw, -bh * .4, bw * 2, bh * .07, DK(coat, -.25), 2); rect(c, -r * .1, -bh * .41, r * .2, bh * .09, null, 2.2);
    for (const sx of [-1, 1]) for (let i = 0; i < 2; i++) circ(c, sx * r * .2, -bh * (.52 - i * .2), 3, DK(coat, -.5), 0);
  },
  overcoat(c, bw, bh, r, o, coat) { poly(c, [[-r * .3, -bh], [0, -bh * .6], [r * .3, -bh]], o.shirt || '#d9d4c8', 0); ln(c, -r * .42, -bh, -r * .05, -bh * .5, 2.6, DK(coat)); ln(c, r * .42, -bh, r * .05, -bh * .5, 2.6, DK(coat)); ln(c, r * .05, -bh * .5, r * .05, 0, 2, DK(coat, -.3)); },
  doubleBreasted(c, bw, bh, r, o, coat) { poly(c, [[-r * .28, -bh], [r * .28, -bh], [0, -bh * .66]], P.shirt, 0); poly(c, [[-r * .07, -bh * .96], [r * .07, -bh * .96], [0, -bh * .7]], '#141316', 0);
    ln(c, -r * .4, -bh, r * .14, -bh * .45, 2.6, DK(coat, -.6)); ln(c, r * .4, -bh, -r * .02, -bh * .64, 2.6, DK(coat, -.6));
    for (const sx of [-1, 1]) for (let i = 0; i < 2; i++) circ(c, sx * r * .26, -bh * (.4 - i * .14), 3, '#3a383e', 0);
    if (o.pin) circ(c, -r * .3, -bh * .78, 4.5, o.pin, 1.6); },
  uniform(c, bw, bh, r, o, coat) { rect(c, -bw, -bh * .38, bw * 2, bh * .07, '#3b3326', 2); rect(c, -r * .09, -bh * .39, r * .18, bh * .09, '#b8923a', 1.8);
    ln(c, -bw * .4, -bh * .95, bw * .35, -bh * .38, 3, '#3b3326'); ln(c, 0, -bh * .95, 0, -bh * .38, 2, DK(coat, -.3)); for (let i = 0; i < 3; i++) circ(c, 0, -bh * (.82 - i * .14), 3, '#b8923a', 0);
    poly(c, [[-r * .22, -bh], [0, -bh * .9], [r * .22, -bh]], DK(coat, -.2), 1.8); },
  overalls(c, bw, bh, r, o, coat) { const oc = o.overalls || '#3f5a7a'; c.beginPath(); c.moveTo(-bw * .3, -bh * .62); c.lineTo(bw * .3, -bh * .62); c.lineTo(bw * .5, -bh * .3); c.lineTo(bw * .6, 0); c.lineTo(-bw * .6, 0); c.lineTo(-bw * .5, -bh * .3); c.closePath(); ink(c, oc, 2.4);
    ln(c, -bw * .26, -bh * .62, -bw * .3, -bh, 5, oc); ln(c, bw * .26, -bh * .62, bw * .3, -bh, 5, oc); rect(c, -bw * .14, -bh * .56, bw * .28, bh * .12, null, 1.8, 3); circ(c, -bw * .24, -bh * .6, 3, '#b8923a', 0); circ(c, bw * .24, -bh * .6, 3, '#b8923a', 0); },
  hawaiian(c, bw, bh, r, o, coat) { const R = rng(o.seed || 3); c.save(); for (let i = 0; i < 26; i++) { const x = (R() - .5) * bw * 1.1, y = -R() * bh; const fc = o.dots || '#efe3c6'; for (let k = 0; k < 5; k++) { const a = k / 5 * TAU; circ(c, x + Math.cos(a) * 5, y + Math.sin(a) * 5, 3.6, fc, 0); } circ(c, x, y, 2.6, o.dots2 || '#e2b13c', 0); } c.restore();
    poly(c, [[-r * .3, -bh], [0, -bh * .76], [r * .3, -bh]], DK(coat, -.15), 1.8); },
  sweater(c, bw, bh, r, o, coat) { c.save(); c.globalAlpha = .35; for (let x = -bw; x < bw; x += 9) ln(c, x, -bh * .1, x, 0, 1.6, DK(coat, -.4)); c.restore(); ln(c, -bw, -bh * .1, bw, -bh * .1, 2, DK(coat, -.4)); curve(c, -r * .3, -bh * .98, 0, -bh * .86, r * .3, -bh * .98, 3, DK(coat, -.3)); },
  undershirt(c, bw, bh, r, o, coat) { curve(c, -r * .32, -bh, 0, -bh * .78, r * .32, -bh, 2.4, DK(coat, -.25)); ln(c, -bw * .38, -bh * .95, -bw * .38, -bh * .55, 2, DK(coat, -.2)); ln(c, bw * .38, -bh * .95, bw * .38, -bh * .55, 2, DK(coat, -.2)); },
  pyjama(c, bw, bh, r, o, coat) { c.save(); c.globalAlpha = .55; for (let x = -bw; x < bw; x += 22) { c.fillStyle = o.stripe || '#7a9ac0'; c.fillRect(x, -bh, 9, bh); } c.restore(); poly(c, [[-r * .3, -bh], [0, -bh * .8], [r * .3, -bh]], DK(coat, -.1), 1.8); for (let i = 0; i < 3; i++) circ(c, 0, -bh * (.6 - i * .15), 3, '#f4f2ea', 1.4); },
  cardigan(c, bw, bh, r, o, coat) { poly(c, [[-r * .3, -bh], [0, -bh * .62], [r * .3, -bh]], '#efe3c6', 0); ln(c, 0, -bh * .62, 0, 0, 2, DK(coat, -.3)); for (let i = 0; i < 4; i++) circ(c, r * .06, -bh * (.55 - i * .13), 3, DK(coat, -.5), 0); rect(c, -bw * .36, -bh * .3, bw * .2, bh * .12, null, 1.8); },
  // ---- over the outline
  binoculars(c, bw, bh, r, o) { curve(c, -r * .38, -bh * .96, 0, -bh * .62, r * .38, -bh * .96, 2, INK); rect(c, -r * .3, -bh * .66, r * .26, r * .3, '#2a2a30', 2.6, 6); rect(c, r * .04, -bh * .66, r * .26, r * .3, '#2a2a30', 2.6, 6); },
  cameraStrap(c, bw, bh, r, o) { ln(c, -r * .5, -bh * .95, r * .3, -bh * .45, 2.4, '#5a3d26'); rect(c, r * .1, -bh * .5, r * .5, r * .34, '#2a2a30', 2.6, 5); circ(c, r * .35, -bh * .5 + r * .17, r * .11, '#8fa3b8', 2); },
  scarf(c, bw, bh, r, o) { const sc = o.scarfCol || '#7a3b36'; rect(c, -r * .62, -bh * .99, r * 1.24, bh * .1, sc, 2.4, 6); c.save(); c.translate(-r * .3, -bh * .9); c.rotate(.15); rect(c, -r * .08, 0, r * .16, r * .35, sc, 2.4, 3); ln(c, -r * .06, r * .32, r * .06, r * .32, 1.6, shade(sc, .3)); c.restore(); },
  workShirt(c, bw, bh, r, o, coat) { poly(c, [[-r * .3, -bh], [-r * .02, -bh * .9], [-r * .2, -bh * .82]], '#efe3c6', 2); poly(c, [[r * .3, -bh], [r * .02, -bh * .9], [r * .2, -bh * .82]], '#efe3c6', 2); rect(c, -bw * .34, -bh * .72, bw * .2, bh * .12, null, 1.8); ln(c, 0, -bh * .9, 0, -bh * .1, 1.6, DK(coat, -.25)); },
  bowtie(c, bw, bh, r, o) { const tc = o.tie || '#7c2f33'; poly(c, [[-r * .3, -bh * .88], [-r * .04, -bh * .84], [-r * .3, -bh * .78]], tc, 2); poly(c, [[r * .3, -bh * .88], [r * .04, -bh * .84], [r * .3, -bh * .78]], tc, 2); rect(c, -r * .05, -bh * .865, r * .1, bh * .05, tc, 2, 2); for (let i = 0; i < 3; i++) circ(c, 0, -bh * (.6 - i * .14), 2.4, '#c9c4b8', 0); },
  rifle(c, bw, bh, r, o) { c.save(); ln(c, bw * .46, -bh * .22, r * 1.22, -bh * 1.36, 8, INK); ln(c, bw * .46, -bh * .22, r * 1.22, -bh * 1.36, 5, '#2a2622'); c.translate(bw * .44, -bh * .2); c.rotate(.3); poly(c, [[-9, 4], [9, 4], [14, 50], [-12, 50]], '#5a3d26', 2.6); c.restore(); },
  keys(c, bw, bh, r, o) { const x = bw * .3, y = -bh * .32; circ(c, x, y, r * .12, null, 2.6); for (let i = -1; i <= 1; i++) { c.save(); c.translate(x + i * r * .07, y + r * .1); c.rotate(i * .3); rect(c, -2.5, 0, 5, r * .18, '#b8923a', 1.8, 1); circ(c, 0, 0, 4, '#b8923a', 1.6); c.restore(); } },
  trenchTop(c, bw, bh, r, o, coat) { for (const sx of [-1, 1]) poly(c, [[sx * r * .3, -bh * .97], [sx * r * .8, -bh * 1.03], [sx * r * .5, -bh * .8]], DK(coat, -.1), 2.4); c.save(); c.translate(bw * .5, -bh * .38); c.rotate(.22); rect(c, -4, 0, 16, r * .42, DK(coat, -.25), 2.2, 3); c.restore(); },
  badge(c, bw, bh, r, o) { poly(c, [[bw * .2, -bh * .36], [bw * .26, -bh * .42], [bw * .32, -bh * .36], [bw * .26, -bh * .29]], '#e2b13c', 2); },
  epaulettes(c, bw, bh, r, o, coat) { for (const sx of [-1, 1]) rect(c, sx * bw * .28 - r * .16, -bh * .86, r * .32, r * .1, DK(coat, -.25), 2, 3); },
};
const HAIR = {
  fringe(c, r, col) { // bald dome; the grey fringe is drawn outside the head line by HAIR_OUT.fringe
    curve(c, -r * .3, -r * .62, 0, -r * .68, r * .3, -r * .62, 2, 'rgba(120,60,40,.35)'); curve(c, -r * .26, -r * .52, 0, -r * .57, r * .26, -r * .52, 2, 'rgba(120,60,40,.35)'); },
  slick(c, r, col, o) { const hc = col || '#17151a'; // glossy side part: a skin gap for the parting, no crack line
    c.beginPath(); c.moveTo(-r * .98, r * .04); c.quadraticCurveTo(-r * 1.04, -r * 1.12, r * .1, -r * 1.06); c.quadraticCurveTo(r * 1.02, -r * 1.0, r * 1.0, -r * .2); c.quadraticCurveTo(r * .6, -r * .58, -r * .1, -r * .6); c.quadraticCurveTo(-r * .6, -r * .5, -r * .8, -r * .3); c.closePath(); ink(c, hc, 0);
    c.beginPath(); c.moveTo(-r * .16, -r * .6); c.quadraticCurveTo(-r * .14, -r * .8, -r * .12, -r * 1.0); c.lineWidth = r * .05; c.strokeStyle = o && o.skin || P.skin3; c.stroke(); },
  curly(c, r, col) { c.beginPath(); c.moveTo(-r * 1.05, 0); for (let i = 0; i <= 9; i++) { const a = Math.PI + i / 9 * Math.PI; const rr = r * (1.02 + (i % 2) * .06); c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr - r * .02); }
    c.lineTo(r * 1.05, -r * .1); for (let i = 7; i >= 1; i--) { const x = -r * .9 + i * r * .25; c.quadraticCurveTo(x + r * .12, -r * .38, x, -r * .48 + (i % 2) * 4); } c.closePath(); ink(c, col || '#3f2a1c', 0); },
  crew(c, r, col) { // short crew cut: low dome with a soft brushed edge, no stripes
    c.beginPath(); c.moveTo(-r * .99, -r * .2); c.quadraticCurveTo(-r * .95, -r * 1.06, 0, -r * 1.05); c.quadraticCurveTo(r * .95, -r * 1.06, r * .99, -r * .2);
    for (let i = 8; i >= 0; i--) { const x = -r * .99 + i * r * .2475; c.lineTo(x, -r * (.62 + (i % 2) * .05) - Math.sin(i / 8 * Math.PI) * r * .06); } c.closePath(); ink(c, col || '#2a221d', 0);
    curve(c, -r * .4, -r * .92, -r * .1, -r * .98, r * .2, -r * .94, 2, shade(col || '#2a221d', .3)); },
  tuft(c, r, col) { c.beginPath(); c.moveTo(-r * .9, -r * .35); c.quadraticCurveTo(-r * .6, -r * 1.2, r * .2, -r * 1.12); c.quadraticCurveTo(r * .1, -r * 1.3, r * .5, -r * 1.25); c.quadraticCurveTo(r * .95, -r * .9, r * .95, -r * .3); c.quadraticCurveTo(r * .3, -r * .66, -r * .9, -r * .35); ink(c, col || '#b5563a', 0); },
  backComb(c, r, col) { // combed back: widow's peak, 2–3 long swept curves (not a ribbed cap)
    const hc = col || '#1c1a1e'; c.beginPath(); c.moveTo(-r * 1.02, -r * .05); c.quadraticCurveTo(-r * 1.04, -r * 1.12, 0, -r * 1.08); c.quadraticCurveTo(r * 1.04, -r * 1.12, r * 1.02, -r * .05);
    c.quadraticCurveTo(r * .86, -r * .5, r * .3, -r * .62); c.lineTo(0, -r * .56); c.lineTo(-r * .3, -r * .62); c.quadraticCurveTo(-r * .86, -r * .5, -r * 1.02, -r * .05); ink(c, hc, 0);
    c.save(); c.globalAlpha = .45; const hl = shade(hc, .45); curve(c, -r * .1, -r * .62, -r * .3, -r * .9, -r * .7, -r * .86, 2, hl); curve(c, r * .12, -r * .64, r * .2, -r * .95, r * .62, -r * .9, 2, hl); curve(c, -r * .02, -r * .6, 0, -r * .82, -r * .1, -r * 1.02, 1.8, hl); c.restore(); },
  sides(c, r, col) { // hair under a hat: a band hugging each side of the head ending in a pointed sideburn
    for (const sx of [-1, 1]) { c.beginPath(); c.moveTo(sx * r * 1.0, -r * .55); c.quadraticCurveTo(sx * r * 1.05, -r * .2, sx * r * .96, r * .14); c.quadraticCurveTo(sx * r * .9, -r * .1, sx * r * .86, -r * .55); c.closePath(); ink(c, col || '#2a221d', 0); } },
  tuftRed(c, r, col) { c.beginPath(); c.moveTo(-r * 1.0, -r * .3); c.quadraticCurveTo(-r * .9, -r * 1.1, 0, -r * 1.08); c.quadraticCurveTo(r * .9, -r * 1.1, r * 1.0, -r * .3); c.lineTo(r * .6, -r * .5); c.lineTo(r * .3, -r * .42); c.lineTo(0, -r * .56); c.lineTo(-r * .3, -r * .42); c.lineTo(-r * .62, -r * .52); c.closePath(); ink(c, col || '#b5563a', 0); },
};
const HAIR_OUT = {
  fringe(c, r, col) { const fc = col || '#b9b6b0'; for (const sx of [-1, 1]) { c.beginPath(); c.moveTo(sx * r * .95, -r * .5); c.quadraticCurveTo(sx * r * 1.1, -r * .44, sx * r * 1.06, -r * .28); c.quadraticCurveTo(sx * r * 1.14, -r * .14, sx * r * 1.06, -r * .02); c.quadraticCurveTo(sx * r * 1.12, r * .14, sx * r * 1.0, r * .35); c.quadraticCurveTo(sx * r * .9, r * .1, sx * r * .9, -r * .1); c.quadraticCurveTo(sx * r * .88, -r * .35, sx * r * .95, -r * .5); ink(c, fc, 2.6);
    for (let i = 0; i < 3; i++) curve(c, sx * r * .96, -r * .38 + i * r * .22, sx * r * 1.04, -r * .3 + i * r * .22, sx * r * 1.0, -r * .2 + i * r * .22, 2, shade(fc, -.25)); } },
  slick(c, r, col) { const hc = col || '#17151a'; c.beginPath(); c.moveTo(-r * .12, -r * 1.02); c.quadraticCurveTo(r * .4, -r * 1.28, r * .82, -r * 1.0); c.quadraticCurveTo(r * .5, -r * 1.06, -r * .12, -r * 1.02); c.fillStyle = hc; c.fill(); c.beginPath(); c.moveTo(-r * .12, -r * 1.02); c.quadraticCurveTo(r * .4, -r * 1.28, r * .82, -r * 1.0); c.lineWidth = LW; c.strokeStyle = INK; c.lineCap = 'round'; c.stroke(); curve(c, r * .06, -r * 1.1, r * .4, -r * 1.2, r * .68, -r * 1.06, 3, 'rgba(255,255,255,.8)'); },
  curly(c, r, col) { const hc = col || '#3f2a1c', B = [0, 1, 2, 3, 4, 5, 6].map(i => { const a = Math.PI * (1.08 + i * .14); return [Math.cos(a) * r, Math.sin(a) * r]; });
    B.forEach(([x, y]) => circ(c, x, y, r * .16, hc, 2.4)); c.save(); c.beginPath(); c.arc(0, 0, r - 1.5, 0, TAU); c.clip(); B.forEach(([x, y]) => circ(c, x, y, r * .16 + 2, hc, 0)); c.restore(); },
  tuftRed(c, r, col) { const hc = col || '#b5563a'; for (const [x, a, h] of [[-.2, -.3, .22], [.05, 0, .26], [.3, .35, .2]]) { c.save(); c.translate(x * r, -r * .98); c.rotate(a); c.beginPath(); c.moveTo(-r * .1, 0); c.quadraticCurveTo(0, -r * h * 1.3, r * .06, -r * h); c.quadraticCurveTo(r * .04, -r * h * .4, r * .1, 0); c.closePath(); ink(c, hc, 2.4); c.restore(); } },
  crew(c, r, col) {},
};
const GLASSES = {
  round(c, r) { for (const sx of [-1, 1]) { circ(c, sx * r * .3, -r * .02, r * .17, 'rgba(255,255,255,.12)', 3); ln(c, sx * r * .37, -r * .1, sx * r * .3, -r * .07, 2, '#fff'); } ln(c, -r * .13, -r * .04, r * .13, -r * .04, 2.6); ln(c, -r * .47, -r * .05, -r * .96, -r * .12, 2.6); ln(c, r * .47, -r * .05, r * .96, -r * .12, 2.6); },
  rimless(c, r) { c.save(); c.globalAlpha = .9; for (const sx of [-1, 1]) { c.beginPath(); c.roundRect(sx * r * .3 - r * .19, -r * .14, r * .38, r * .24, 6); c.lineWidth = 1.6; c.strokeStyle = 'rgba(40,40,50,.55)'; c.stroke(); ln(c, sx * r * .3 + r * .04, -r * .1, sx * r * .3 + r * .12, -r * .06, 2, '#fff'); } c.restore(); ln(c, -r * .11, -r * .04, r * .11, -r * .04, 2.4); ln(c, -r * .5, -r * .06, -r * .96, -r * .12, 2.2); ln(c, r * .5, -r * .06, r * .96, -r * .12, 2.2); },
  horn(c, r, o) { const col = o.hornCol || '#5a3d26'; for (const sx of [-1, 1]) { c.beginPath(); c.roundRect(sx * r * .3 - r * .2, -r * .16, r * .4, r * .28, 7); c.lineWidth = 6; c.strokeStyle = col; c.stroke(); c.lineWidth = 1.6; c.strokeStyle = INK; c.stroke(); } ln(c, -r * .1, -r * .05, r * .1, -r * .05, 5, col); ln(c, -r * .5, -r * .08, -r * .96, -r * .14, 4, col); ln(c, r * .5, -r * .08, r * .96, -r * .14, 4, col); },
  thick(c, r) { for (const sx of [-1, 1]) { c.beginPath(); c.roundRect(sx * r * .3 - r * .21, -r * .17, r * .42, r * .28, 5); c.lineWidth = 7; c.strokeStyle = INK; c.stroke(); ln(c, sx * r * .3 + r * .06, -r * .11, sx * r * .3 + r * .14, -r * .07, 2.2, '#fff'); } ln(c, -r * .09, -r * .06, r * .09, -r * .06, 6); ln(c, -r * .51, -r * .08, -r * .96, -r * .14, 5); ln(c, r * .51, -r * .08, r * .96, -r * .14, 5); },
  sun(c, r) { for (const sx of [-1, 1]) { c.beginPath(); c.roundRect(sx * r * .3 - r * .22, -r * .16, r * .44, r * .26, 6); ink(c, '#121116', 3); ln(c, sx * r * .3 - r * .12, -r * .1, sx * r * .3 - r * .02, -r * .1, 2, 'rgba(255,255,255,.55)'); } ln(c, -r * .08, -r * .07, r * .08, -r * .07, 4); ln(c, -r * .52, -r * .08, -r * .96, -r * .14, 3.6); ln(c, r * .52, -r * .08, r * .96, -r * .14, 3.6); },
};
const HATS = {
  fedora(c, r, col = '#3a3a3e', o) { c.save(); c.rotate(o.hatTilt ?? -.05); const band = o.bandCol || shade(col, -.45);
    c.beginPath(); c.moveTo(-r * 1.22, -r * .66); c.quadraticCurveTo(0, -r * .9, r * 1.22, -r * .66); c.quadraticCurveTo(r * 1.3, -r * .58, r * 1.12, -r * .55); c.quadraticCurveTo(0, -r * .74, -r * 1.12, -r * .55); c.quadraticCurveTo(-r * 1.3, -r * .58, -r * 1.22, -r * .66); ink(c, col, LW);
    c.beginPath(); c.moveTo(-r * .68, -r * .74); c.quadraticCurveTo(-r * .74, -r * 1.42, -r * .3, -r * 1.48); c.quadraticCurveTo(0, -r * 1.36, r * .3, -r * 1.48); c.quadraticCurveTo(r * .74, -r * 1.42, r * .68, -r * .74); c.closePath(); ink(c, col, LW);
    curve(c, -r * .1, -r * 1.42, 0, -r * 1.22, r * .1, -r * 1.42, 2.2, shade(col, -.4));
    c.beginPath(); c.moveTo(-r * .69, -r * .78); c.lineTo(r * .69, -r * .78); c.lineTo(r * .7, -r * .94); c.lineTo(-r * .7, -r * .94); c.closePath(); ink(c, band, 2.2); c.restore(); },
  felt(c, r, col = '#5c5e66', o) { HATS.fedora(c, r, col, { ...o, hatTilt: .02, bandCol: shade(col, -.3) }); },
  straw(c, r, col = '#d9b86a', o) { HATS.fedora(c, r, col, { ...o, bandCol: '#7a3b36' }); c.save(); c.globalAlpha = .3; for (let i = -5; i <= 5; i++) ln(c, i * r * .11, -r * 1.36, i * r * .12, -r * .96, 1.4, '#8a6a2a'); c.restore(); },
  flatcap(c, r, col = '#6b6b70', o) { c.save(); c.rotate(o.hatTilt ?? -.04); // 1950s flat cap, front-on: low wide slab crown overhanging a short crescent brim
    c.beginPath(); c.moveTo(-r * .72, -r * .6); c.quadraticCurveTo(0, -r * .44, r * .72, -r * .6); c.quadraticCurveTo(0, -r * .56, -r * .72, -r * .6); ink(c, shade(col, -.3), 2.6);
    c.beginPath(); c.moveTo(-r * 1.08, -r * .62); c.quadraticCurveTo(-r * 1.1, -r * .98, -r * .7, -r * 1.0); c.quadraticCurveTo(0, -r * 1.05, r * .7, -r * 1.0); c.quadraticCurveTo(r * 1.1, -r * .98, r * 1.08, -r * .62); c.quadraticCurveTo(0, -r * .66, -r * 1.08, -r * .62); ink(c, col, LW);
    curve(c, -r * .8, -r * .78, 0, -r * .86, r * .8, -r * .78, 2, shade(col, -.25)); if (o.tweed) { c.save(); c.globalAlpha = .25; for (let i = -6; i <= 6; i++) ln(c, i * r * .15, -r * .96, i * r * .15 + r * .1, -r * .66, 1.4, '#000'); c.restore(); } c.restore(); },
  homburg(c, r, col = '#5c5e66', o) { c.save(); c.rotate(o.hatTilt ?? 0); // Soviet-style homburg: tall rounded crown, narrow brim curled up evenly
    c.beginPath(); c.moveTo(-r * 1.0, -r * .6); c.quadraticCurveTo(-r * 1.08, -r * .78, -r * .96, -r * .78); c.quadraticCurveTo(0, -r * .7, r * .96, -r * .78); c.quadraticCurveTo(r * 1.08, -r * .78, r * 1.0, -r * .6); c.quadraticCurveTo(0, -r * .5, -r * 1.0, -r * .6); ink(c, col, LW);
    c.beginPath(); c.moveTo(-r * .66, -r * .7); c.quadraticCurveTo(-r * .72, -r * 1.56, 0, -r * 1.56); c.quadraticCurveTo(r * .72, -r * 1.56, r * .66, -r * .7); c.closePath(); ink(c, col, LW);
    curve(c, -r * .3, -r * 1.48, 0, -r * 1.34, r * .3, -r * 1.48, 2.2, shade(col, -.35)); c.beginPath(); c.moveTo(-r * .67, -r * .74); c.lineTo(r * .67, -r * .74); c.lineTo(r * .68, -r * .9); c.lineTo(-r * .68, -r * .9); c.closePath(); ink(c, shade(col, -.35), 2.2); c.restore(); },
  peaked(c, r, col = '#5d6650', o) { c.save(); c.rotate(o.hatTilt ?? 0); c.beginPath(); c.moveTo(-r * .9, -r * .55); c.quadraticCurveTo(-r * 1.32, -r * 1.12, 0, -r * 1.2); c.quadraticCurveTo(r * 1.32, -r * 1.12, r * .9, -r * .55); c.closePath(); ink(c, col, LW);
    rect(c, -r * .92, -r * .74, r * 1.84, r * .2, '#c8433a', 2.4); c.beginPath(); c.moveTo(-r * .84, -r * .55); c.quadraticCurveTo(0, -r * .3, r * .84, -r * .55); c.quadraticCurveTo(0, -r * .48, -r * .84, -r * .55); ink(c, '#1c1b1f', 2.6);
    circ(c, 0, -r * .86, r * .09, '#c8433a', 1.6); c.restore(); },
  visor(c, r, col = '#3f7a4a', o) { c.beginPath(); c.moveTo(-r * .97, -r * .32); c.quadraticCurveTo(0, -r * .52, r * .97, -r * .32); c.lineTo(r * .99, -r * .18); c.quadraticCurveTo(0, -r * .38, -r * .99, -r * .18); c.closePath(); ink(c, col, 3);
    c.save(); c.globalAlpha = .6; c.beginPath(); c.moveTo(-r * .9, -r * .2); c.quadraticCurveTo(0, -r * .4, r * .9, -r * .2); c.lineTo(r * 1.0, -r * .04); c.quadraticCurveTo(0, -r * .2, -r * 1.0, -r * .04); c.closePath(); ink(c, col, 2.4); c.restore(); },
  headphones(c, r) { curve(c, -r * 1.02, -r * .2, 0, -r * 1.6, r * 1.02, -r * .2, 6, '#2a2a30'); for (const sx of [-1, 1]) { c.beginPath(); c.roundRect(sx * r * 1.0 - r * .16, -r * .38, r * .32, r * .46, 8); ink(c, '#3a3a42', 2.6); } },
  pencilEar(c, r) { c.save(); c.translate(r * 1.0, r * .02); c.rotate(-1.0); rect(c, -r * .3, -3.5, r * .5, 7, '#e2b13c', 2); rect(c, -r * .36, -3.5, r * .07, 7, '#e6a0a0', 1.6); poly(c, [[r * .2, -3.5], [r * .28, 0], [r * .2, 3.5]], '#e9c98e', 1.4); c.restore(); },
};

// ---- character presets (STORYBOARD §B). Use: person(c, {...CAST.scott, x, y, s, t, expr})
const CAST = {
  driver: { skin: P.skin3, coat: '#a8915e', wear: 'khaki', wide: 1.12, hat: 'flatcap', hatCol: '#6b6b70', hair: 'sides', hairCol: '#1c1a1e', mustache: '#1c1a1e', mStyle: 'brush', noseCol: '#8a5a3a', cheeks: 1, seed: 21, expr: 'neutral' },
  driverHotel: { skin: P.skin3, coat: '#f4f2ea', wear: 'undershirt', wide: 1.12, hair: 'backComb', hairCol: '#1c1a1e', mustache: '#1c1a1e', mStyle: 'brush', noseCol: '#8a5a3a', cheeks: 1, seed: 21 },
  newdriver: { skin: P.skin2, coat: '#232226', wear: 'suit', tie: '#141316', hat: 'fedora', hatCol: '#3a3a3e', glasses: 'sun', seed: 22, expr: 'serious' },
  checker: { skin: P.skin1, coat: '#7d8088', wear: ['overcoat', 'scarf'], scarfCol: '#7a3b36', wide: .9, tall: 1.12, hat: 'homburg', hatCol: '#5c5e66', preHat: 'pencilEar', glasses: 'round', hair: 'sides', hairCol: '#8a7a6a', flatMouth: 1, seed: 23, expr: 'neutral', hold: (c, hl, hr) => HOLD.clipboard(c, hl, hr), arms: { l: [-.05, .25], r: [-.05, .25] } },
  checkerPyjama: { skin: P.skin1, coat: '#c9d4e2', wear: 'pyjama', wide: .9, tall: 1.12, hair: 'backComb', hairCol: '#8a7a6a', flatMouth: 1, seed: 23, expr: 'neutral' },
  scott: { skin: P.skin1, coat: '#26324d', wear: 'suit', tie: '#7c2f33', pocket: 1, wide: 1.18, hair: 'fringe', hairCol: '#b9b6b0', glasses: 'rimless', mouth: 'down', seed: 31, expr: 'serious' },
  silveti: { skin: P.skin3, coat: '#5b4334', wear: 'openShirt', shirt: '#efe3c6', wide: .94, hair: 'slick', hairCol: '#17151a', wedgeStache: '#17151a', mouthDy: .06, seed: 32, expr: 'smug' },
  dean: { skin: P.skin1, coat: '#a8916a', wear: 'trench', wearTop: ['binoculars', 'trenchTop'], hair: 'side', hairCol: '#c9a45a', glasses: 'horn', seed: 33, expr: 'neutral' },
  zamb: { skin: P.skin2, coat: '#e8e2d4', wear: 'shirtTie', tie: '#4f6b3a', hair: 'curly', hairCol: '#3f2a1c', seed: 34, expr: 'think', hold: (c, hl, hr) => HOLD.camera(c, hl, hr), arms: { l: [-.05, .25], r: [-.05, .25] } },
  kolo: { skin: P.skin1, coat: '#1f1e22', wear: 'doubleBreasted', pin: '#c8433a', wide: 1.06, hair: 'backComb', hairCol: '#141316', eyeScale: .75, mouth: 'down', seed: 35, expr: 'serious', heavyBrows: 1, arms: { l: [-.05, .05, 40], r: [-.05, .05, 40] } },
  finerTourist: { skin: P.skin1, coat: '#2f7f7a', wear: 'hawaiian', wearTop: 'cameraStrap', hat: 'straw', hair: 'crew', hairCol: '#2a221d', glasses: 'thick', seed: 36, expr: 'worried' },
  finer: { skin: P.skin1, coat: '#6f7f92', wear: 'workShirt', hat: 'flatcap', hatCol: '#6d5a44', tweed: 1, hair: 'sides', hairCol: '#2a221d', glasses: 'thick', watch: 1, seed: 36, expr: 'neutral' },
  finerBare: { skin: P.skin1, coat: '#6f7f92', wear: 'workShirt', hair: 'crew', hairCol: '#2a221d', glasses: 'thick', watch: 1, seed: 36, expr: 'neutral' },
  spec2: { skin: P.skin2, coat: '#e8e2d4', wear: 'openShirt', shirt: '#e8e2d4', wide: 1.2, hair: 'tufts', glasses: 'round', seed: 37, expr: 'think' },
  spec2Tourist: { skin: P.skin2, coat: '#d9773a', wear: 'hawaiian', wide: 1.2, hair: 'tufts', glasses: 'round', seed: 37, expr: 'neutral' },
  spec3: { skin: P.skin1, coat: '#6b4a2e', wear: 'openShirt', s: 1.08, hair: 'tuftRed', hairCol: '#b5563a', seed: 38, expr: 'neutral', freckles: 1, hold: (c, hl, hr) => HOLD.flashbar(c, hl, hr), arms: { l: [.2, .15], r: [2.4, .1, 100] } },
  spec3Tourist: { skin: P.skin1, coat: '#d9b84a', wear: 'hawaiian', dots: '#f4f2ea', dots2: '#d2464f', s: 1.08, hair: 'tuftRed', hairCol: '#b5563a', freckles: 1, seed: 38, expr: 'happy' },
  spec4: { skin: P.skin3, coat: '#d9d4c8', wear: 'overalls', overalls: '#3f5a7a', hair: 'crew', hairCol: '#1c1a1e', mustache: '#1c1a1e', s: .92, seed: 39, expr: 'neutral' },
  spec4Tourist: { skin: P.skin3, coat: '#d77a9a', wear: 'hawaiian', hair: 'crew', hairCol: '#1c1a1e', mustache: '#1c1a1e', s: .92, seed: 39, expr: 'neutral' },
  radio1: { skin: P.skin2, coat: '#2c3140', wear: 'sweater', hat: 'flatcap', hatCol: '#3a3a42', headTop: 'headphones', seed: 41, expr: 'serious' },
  radio2: { skin: P.skin3, coat: '#2c3140', wear: 'sweater', hair: 'crew', hairCol: '#1c1a1e', seed: 42, expr: 'neutral' },
  analystA: { skin: P.skin1, coat: '#e8e2d4', wear: 'shirtTie', tie: '#26324d', hair: 'grey', pipe: 1, seed: 43, expr: 'serious' },
  analystB: { skin: P.skin2, coat: '#e8e2d4', wear: 'bowtie', tie: '#7c2f33', hair: 'side', hairCol: '#1c1a1e', glasses: true, seed: 44, expr: 'neutral' },
  analystC: { skin: P.skin1, coat: '#e8e2d4', wear: 'shirtTie', tie: '#4f6b3a', hair: 'side', hairCol: '#6a4a2e', hat: 'visor', seed: 45, expr: 'think' },
  officer: { skin: P.skin1, coat: '#2c3140', wear: 'overcoat', tall: 1.12, hat: 'fedora', hatCol: '#3a3a3e', seed: 46, expr: 'serious' },
  guard: { blank: 1, blankCol: '#cfcfd2', coat: '#5d6650', wear: 'uniform', wearTop: ['epaulettes', 'rifle'], hat: 'peaked', hatCol: '#5d6650', seed: 47 },
  minder: { blank: 1, blankCol: '#cfcfd2', coat: '#2a2a30', wear: 'suit', tie: '#3a3a3e', seed: 48 },
  brotherinlaw: { blank: 1, blankCol: '#d9cfc2', coat: '#8a5f3b', wear: 'cardigan', wearTop: 'keys', seed: 49 },
  president64: { skin: P.skin3, coat: '#1f1e22', wear: 'suit', hair: 'backComb', hairCol: '#141316', seed: 50 },
};
// blank-faced extras with varied period colours
const EXTRA_COATS = ['#5b4334', '#4b5368', '#6d3b3b', '#3f4f3a', '#7a6a52', '#2c3140', '#8a5f3b', '#55657e'];
function extra(i, o = {}) { const R = rng(i * 7 + 3); const hats = [null, 'fedora', 'flatcap', null, 'straw'];
  return { blank: 1, blankCol: ['#d6d5d8', '#cfcfd2', '#dcd6cc'][i % 3], coat: EXTRA_COATS[i % EXTRA_COATS.length], wear: ['suit', 'openShirt', 'khaki', 'overcoat', 'sweater'][i % 5], tie: '#3a3a3e', hat: hats[Math.floor(R() * hats.length)], hatCol: ['#3a3a3e', '#6b6b70', '#5b4334'][i % 3], seed: 100 + i, s: .9 + R() * .15, ...o }; }

// ---- held props (hold callbacks get hand positions in body space)
const HOLD = {
  clipboard: (c, hl, hr) => { const w = Math.max(70, Math.abs(hr[0] - hl[0]) + 12), h = w * 1.28; c.save(); c.translate((hl[0] + hr[0]) / 2, Math.min(hl[1], hr[1]) - h * .3); rect(c, -w / 2, -h / 2, w, h, '#8a5f3b', 3.2, 4); rect(c, -w / 2 + 8, -h / 2 + 10, w - 16, h - 20, '#f4f2ea', 2); rect(c, -14, -h / 2 - 6, 28, 14, '#a9a9ad', 2.4, 3); for (let i = 0; i < 5; i++) ln(c, -26, -28 + i * 14, 24 - (i % 2) * 14, -28 + i * 14, 1.8, '#9aa0aa'); c.restore(); },
  stamp: (c, hl, hr) => { c.save(); c.translate(hr[0], hr[1]); rect(c, -10, -34, 20, 30, '#7a5232', 2.6, 6); circ(c, 0, -38, 10, '#7a5232', 2.6); rect(c, -18, -6, 36, 12, '#3a2e2a', 2.6, 2); c.restore(); },
  camera: (c, hl, hr) => { const w = Math.max(70, Math.abs(hr[0] - hl[0]) + 12); c.save(); c.translate((hl[0] + hr[0]) / 2, (hl[1] + hr[1]) / 2 - 10); c.scale(w / 80, w / 80); rect(c, -40, -26, 80, 52, '#2a2a30', 3.2, 6); circ(c, 0, 0, 18, '#8fa3b8', 3); circ(c, 0, 0, 9, '#1b1819', 0); rect(c, -36, -40, 8, 16, '#8a8d96', 2); circ(c, -40, -70, 30, '#d9dde3', 3); circ(c, -40, -70, 18, null, 2); circ(c, -40, -70, 6, '#f4f2ea', 2); c.restore(); },
  walkie: (c, hl, hr) => { c.save(); c.translate(hr[0], hr[1]); rect(c, -14, -50, 28, 56, '#3a3a42', 2.8, 5); ln(c, 8, -50, 12, -96, 3); rect(c, -8, -40, 16, 12, '#7f9a6a', 1.6, 2); c.restore(); },
  wrench: (c, hl, hr) => { c.save(); c.translate(hr[0], hr[1]); c.rotate(-.5); rect(c, -6, -70, 12, 72, '#a9a9ad', 2.6, 4); c.beginPath(); c.arc(0, -78, 16, Math.PI * .25, Math.PI * 1.75); ink(c, '#a9a9ad', 2.6); c.restore(); },
  magnifier: (c, hl, hr) => { c.save(); c.translate(hr[0], hr[1]); ln(c, 0, 0, 22, -40, 7, '#5a3d26'); circ(c, 34, -62, 26, 'rgba(200,225,245,.35)', 4); c.restore(); },
  paper: (c, hl, hr) => { c.save(); c.translate((hl[0] + hr[0]) / 2, (hl[1] + hr[1]) / 2 - 30); c.rotate(-.06); rect(c, -40, -52, 80, 104, '#f4f2ea', 2.6, 2); for (let i = 0; i < 6; i++) ln(c, -28, -36 + i * 13, 28 - (i % 3) * 10, -36 + i * 13, 1.8, '#9aa0aa'); c.restore(); },
  flashlight: (c, hl, hr) => { c.save(); c.translate(hr[0], hr[1]); c.rotate(-1.1); rect(c, -8, -46, 16, 50, '#3a3a42', 2.6, 4); rect(c, -12, -58, 24, 14, '#a9a9ad', 2.4, 3); c.restore(); },
  flashbar: (c, hl, hr) => { c.save(); c.translate(hr[0], hr[1]); rect(c, -35, -24, 70, 48, '#2a2a30', 3, 5); circ(c, 0, 0, 14, '#8fa3b8', 2.6); ln(c, 26, -24, 26, -78, 5, '#7d8088'); rect(c, 4, -96, 46, 18, '#c9ccd2', 2.6, 3); for (let i = 0; i < 4; i++) circ(c, 10 + i * 11, -87, 4, '#f4f2ea', 1.4); c.restore(); },
  thermos: (c, hl, hr) => { c.save(); c.translate(hr[0], hr[1]); rect(c, -13, -70, 26, 70, '#8a3a36', 2.6, 6); c.save(); c.globalAlpha = .5; for (let i = 0; i < 4; i++) { ln(c, -13, -60 + i * 16, 13, -60 + i * 16, 2, '#3f6a4a'); } ln(c, -4, -70, -4, 0, 2, '#3f6a4a'); ln(c, 6, -70, 6, 0, 2, '#3f6a4a'); c.restore(); rect(c, -15, -84, 30, 16, '#8a8d96', 2.4, 4); c.restore(); },
  sliderule: (c, hl, hr) => { c.save(); c.translate((hl[0] + hr[0]) / 2, Math.min(hl[1], hr[1]) - 6); c.rotate(-.05); rect(c, -90, -10, 180, 20, '#e9e1c8', 2.6, 2); for (let i = 0; i < 9; i++) ln(c, -80 + i * 20, -10, -80 + i * 20, -3, 1.4); rect(c, -10, -13, 22, 26, 'rgba(200,225,245,.4)', 2, 2); c.restore(); },
  cards: (c, hl, hr) => { c.save(); c.translate((hl[0] + hr[0]) / 2, (hl[1] + hr[1]) / 2 - 16); for (let i = -2; i <= 2; i++) { c.save(); c.rotate(i * .16); rect(c, -14, -44, 28, 40, '#f4f2ea', 2, 3); c.restore(); } c.restore(); },
};
// face extras (rig hook): heavy brows (Kolomyakov), freckles (spec3), pipe (analystA), pillow crease (driver, Act 5)
function FACE_EXTRA(c, o, r, t) {
  const look = (o.look || 0) * r * .1;
  if (o.heavyBrows) for (const sx of [-1, 1]) { c.beginPath(); c.moveTo(sx * r * .45 + look, -r * .3); c.lineTo(sx * r * .1 + look, -r * .2); c.lineTo(sx * r * .1 + look, -r * .13); c.lineTo(sx * r * .45 + look, -r * .22); c.closePath(); ink(c, '#141316', 2); }
  if (o.freckles) { c.save(); c.globalAlpha = .45; for (const [x, y] of [[-.5, .18], [-.42, .24], [-.56, .26], [.5, .18], [.42, .24], [.56, .26]]) circ(c, x * r, y * r, 2.4, '#9a5a3a', 0); c.restore(); }
  if (o.pipe) { c.save(); c.translate(r * .2, r * .44); ln(c, 0, 0, r * .4, r * .1, 5, '#3f2a1c'); rect(c, r * .36, -r * .12, r * .2, r * .26, '#5a3d26', 2.6, 4); c.restore(); }
  if (o.cheeks) for (const sx of [-1, 1]) curve(c, sx * r * .56, r * .16, sx * r * .64, r * .28, sx * r * .56, r * .4, 2.2, shade(o.skin || P.skin1, -.3));
  if (o.sleepy && o.expr !== 'shock' && o.expr !== 'happy') for (const sx of [-1, 1]) { const cx = sx * r * .3 + look; c.fillStyle = o.skin || P.skin1; c.fillRect(cx - r * .1, -r * .16, r * .2, r * .13); ln(c, cx - r * .09, -r * .03, cx + r * .09, -r * .03, 3); }
  if (o.wedgeStache) for (const sx of [-1, 1]) poly(c, [[sx * r * .035, r * .245], [sx * r * .25, r * .29], [sx * r * .035, r * .29]], o.wedgeStache, 1.4);
  if (o.crease) curve(c, -r * .62, r * .02, -r * .5, r * .12, -r * .58, r * .26, 2.4, '#d98a8a');
}
Object.assign(window, { WEAR, HAIR, HAIR_OUT, GLASSES, HATS, CAST, HOLD }); // rig hooks read these from window
