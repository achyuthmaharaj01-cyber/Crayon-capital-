# Character bible (egg-people) and wardrobe registry

Canonical rules live in `design-bible.md` §4 and §11.3; this file is the working cheat-sheet.

## Rig rules (never break)
- Head = perfect circle r=60 floating on an egg body (no neck). Body width 1.75r, height 2.4r. Arms = ONE ink line each, no hands (line ends on the held prop). Legs = two ink lines, no feet.
- Eyes = small vertical ovals; brows = short dashes (they carry the emotion). Extras = blank face. Named characters keep ONE silhouette feature across every scene (hat, hair, glasses, colour of coat).
- **Teeth (grin):** clip to the mouth, exactly 4 gap-centred tooth lines at ±0.06 r and ±0.17 r, warm grey `#a39b90`, lip outline re-inked on top. Never lines poking outside the mouth. Check grins at 3–5× zoom.
- Size on screen: character 45–60 % of frame height → `s × z ≈ 1.45–1.8` (s=1 ≈ 310 px tall).
- Faces change on the key word only; bodies mostly hold; breathing 3.2 s; blink every 3–5 s; lip sync from `VOENV(T.t)`.
- Hedged/uncertain people (claims "reportedly", "according to"): dotted outline figures and hollow dotted pins with `?`; the person who made the claim carries a luggage tag with their name (hedge table: design-bible §11.1).

## Wardrobe registries (cast.js; rig.js reads them from `window`)
- `WEAR` (`wear:'name'` or array; `wearTop` = overlay items drawn on top): suit, openShirt, shirtTie, khaki, trench, overcoat, doubleBreasted, uniform, overalls, hawaiian, sweater, undershirt, pyjama, cardigan, workShirt, bowtie; overlays: binoculars, cameraStrap, scarf, rifle, keys, trenchTop, badge, epaulettes.
- `HAIR` (drawn under hats): fringe, slick, curly, crew, tuft(s), backComb, sides, tuftRed, side, grey. `HAIR_OUT` = the outline-over-hat variants (fringe, slick, curly, tuftRed, crew).
- `GLASSES`: round, rimless, horn, thick, sun. `HATS`: fedora, felt, straw, flatcap, homburg, peaked, visor, headphones, pencilEar (`hat:` full hats, `headTop:` headgear, `preHat:` item under the hat).
- `HOLD` (callbacks given hand positions): clipboard, stamp, camera, walkie, wrench, magnifier, paper, flashlight, flashbar, thermos, sliderule, cards. Usage: `hold:(c,hl,hr)=>HOLD.camera(c,hl,hr), arms:{l:[-.05,.25], r:[-.05,.25]}`.
- Face extras (`FACE_EXTRA`): `heavyBrows, freckles, pipe, cheeks, sleepy, wedgeStache, crease`. Moustaches: `mustache:'#hex'`, `mStyle:'brush'`.
- Dimensions: `wide` (body width factor), `tall`, `s` (scale), `eyeScale`, `mouth:'down'`, `flatMouth`, `mouthDy`, `seed` (unique per character: drives idle phase and small variations).

## Casting a new film
1. Give each named character: skin (`P.skin1..3`), `coat` colour not used by a neighbour, one hat/hair/glasses signature, one prop or tell (pipe, tag, clipboard), a `seed`.
2. Make a **role variant** for each costume change (`driver` / `driverHotel`, `finer` / `finerTourist` / `finerBare`) with the same seed, face and silhouette.
3. Group roles (guards, minders, radio staff) with blank faces and a coat colour, distinct by headgear. Crowd = `extra(i)` (varied coats, blank faces).
4. Build `web/cast_sheet.html` (all presets in a row, expressions, grins at 5×, black silhouette check) → `node snap.js` → Critic.
5. Add new items by adding a key to the registry in `cast.js` (drawn in body space; fill first then one stroke `LW`), never by special-casing a shot.

## Film cast reference (Moon Rocket film, `cia/web/cast.js`)
driver (khaki, flat cap, brush moustache), newdriver (black suit, fedora, sunglasses), checker (overcoat, scarf, homburg, round glasses, deadpan), scott (navy suit, rimless glasses, down mouth), silveti (open shirt, slick hair, wedge stache, sepia hedge), dean (trench, binoculars, horn glasses), zamb (camera, curly), kolo (double-breasted, heavy brows, red pin), finer + tourist/bare variants (thick glasses, watch), spec2/3/4 (+ Tourist variants, Hawaiian shirts), radio1/2, analystA/B/C, officer, guard (blank), minder, brotherinlaw, president64.
