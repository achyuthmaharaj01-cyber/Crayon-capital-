# Engine API (scaffold/web: core.js, rig.js, props.js, cast.js, film.js)

World = 1920×1080 plus `BLEED = 320` px on every side (sets draw into it; the camera stays inside). 60 fps, 4 sub-frames per frame over a 180° shutter (`SHUTTER`, `SAMPLES` in film.js; `SMEAR_K` halves whip smear).

## Shots (film.js)
```js
shot({ key, at, set(c, T), cams: [[t, x, y, z, dur?], ...], push, drift, out, subY, overlay(c, T, cam), irisEnd })
```
- `at`: absolute start (seconds); use `cue(...)`. Shots from all act files are sorted and `resolve()` runs once in index.html. A shot ends where the next starts.
- `cams`: keyed world framings (`x,y` = centre, `z` = zoom, `dur` = ease length ending at the key time, default ≤ 1.1 s) eased together; plus constant slow `push` (default .012 per second) and `drift` (px/s, default 6). Use keys at word cues to move on a word.
- `T`: `{t, lt, s, at(t0, dur) → 0..1 ramp starting at t0, since(t0)}`. Helpers: `lerp ease easeOut easeIn smooth clamp rng(seed)`.
- `overlay`: screen-space cards (date/place card, tags, sepia). `subY`: subtitle baseline (default 968; use 112 only when the bottom is busy).
- `out` (transition to the NEXT shot, centred on the boundary): `{type:'push', d, win:{x,y,w,h}}` fly into a window in this shot; `{type:'match', d, a:[x,y,size], b:[x,y,size], size}` shape A in this shot to shape B in the next, both framed to `size` screen px; `{type:'whip', d:.45, dir:±1}`; `{type:'dissolve', d}`. Last shot: `irisEnd:{t0, d, world:[x,y]}`.
- `cue(id, word, n = 0, off = 0)`: time of the n-th occurrence of `word` in sentence `id` (+off). Missing cues are listed in `MISSING` (contact.js prints them).
- `SFX.push({n, t, g, len})`: effect name (file in sound/sfx), time, gain dB, max length. `SUBSKIP.push([t0, t1])` suppresses subtitle chunks starting in the range (use for black text cards). `cardShot(key, at, ids, text, out, o)` (a black card with words appearing on their spoken word) is in the film's `sets_cia.js`: copy it if needed.
- `window.CAM` is the live camera while a shot draws its world: `hand()`/`callout()` clamp world text inside the view.

## People (rig.js, cast.js)
`person(c, o)`: `x,y` = ground point between the legs; `s` scale (1 ≈ 310 px tall, head radius 60); `t` time; `expr` neutral serious angry worried sad shock smug sly happy grin think; `look`,`lookY` (-1..1); `talk` (0..1, use `VOENV(T.t)`); `arms:{l:[ang,bend,len?], r:[…]}` (ang from straight down, + = outward; the line ends on a held prop); `hold(c, handL, handR, bodyH)`; `legs:'stand'|'walk'|'sit'` (+ `walk` phase, `sitLeg`); `flip`, `lean`, `headDy`, `sweat`, `blank`/`blankCol` (extras), `crease`, `freckles`, `pipe`, `watch`/`watchTime`. Wardrobe via registries (character-bible.md): `wear`, `wearTop`, `hair`, `hat`, `headTop`, `preHat`, `glasses`, `mustache`+`mStyle`, `wide`, `tall`, `eyeScale`, `mouth:'down'`, `flatMouth`, `heavyBrows`, `wedgeStache`. `dog(c, {x,y,t,s,sit,mood,tilt,wag,flip,tongue})`.

## Drawing helpers (core.js, props.js)
Ink: `rect circ ell poly ln curve ink` (fill first, then one uniform stroke `LW=4.6`; `INK`); `shade(hex,k)`, `rgba(hex,a)` (6-digit hex only!). Light: `glow pool cone shadeRect vgrad finish vignette`. Type: `hand(c,text,x,y,size,col,{align,stroke,rot})` (Caveat, clamped to view), `sign(c,text,x,y,size,col,{maxW,rot})` (Kalam), `arrow`, `bubble`, `callout` (in film props). Palette `P.*`. Set building blocks: `sky stars cloud snow planks wainscot windowFrame frame table barrel curtain stepGable cobbles fillRectB lantern candle coinStack` and prop sets (bulb, onion, tulip, pot, chalkboard, balance).

## Tools
`node contact.js DIR [t…]` (2 stills per shot, or stills at the given times; prints the shot table and MISSING cues) · `node strips.js DIR` (9-frame strip across every transition) · `node snap.js page.html out.png 'jsExpr()'` (render any page, e.g. a cast sheet) · `./tile.sh DIR PREFIX` (4×4 sheets of every `s*.jpg`; name files with zero-padded indices so they sort) · `node render.js N` (resumable frame export) · `python3 mix.py` · `./make_video.sh`.
