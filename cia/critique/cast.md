# Critique, audit 1: THE CAST (`web/cast.js` on `web/rig.js`)

What I checked: the three cast sheets (`cast_p0..2.png`); my own renders (close-ups of every preset at s=2.6, all 11 expressions for driver, checker, Scott, Silveti, Dean, Zamb, Kolo and Finer, grins at 5.5x scale, black silhouettes, a thumbnail at 1/6 scale, and the hold poses). Every row below was measured against STORYBOARD §B, bible §4 and the reference frames (`ref/full/jpm_130.jpg`, `nv_260.jpg`).
Units: r = head radius (60 px at s=1). bh and bw are the body height and width.

What passes: the egg body, floating head, single-line limbs and one ink weight are right on every preset. The **teeth rule passes**: at 5.5x the grin has a gum line and exactly 4 warm-grey gap-centred tooth lines, clipped, with the lip re-inked on top, and it drops correctly below the mustache on driver and spec4. The newdriver, Dean's trench and horn-rims, Kolo's heavy brows, the Hawaiian shirts and the overall palette are on-model. The cast reads as one family.

## FAIL

| # | Character | What is wrong | Exact fix |
|---|---|---|---|
| 1 | driver, finer (B), radio1 (`HATS.flatcap`) | **Period and model error.** The "flat cap" is a domed modern baseball cap with a top button and a long bill sticking out *sideways* (a profile bill on a front-facing head). Spec: a 1950s flat cap with a short brim. | Redraw `flatcap` front-on. Crown: a low, wide slab from x −1.08r to +1.08r, flat top at y −1.0r (sag 0.05r), front edge at y −0.6r, overhanging the brim. Brim: a symmetric crescent across the front only, x ±0.72r, y −0.6r to −0.46r, fill `shade(col,−.3)`. No button. Nothing extends past x ±1.1r. Tilt −0.04. |
| 2 | driver, checker (`HAIR.sides`) | "Hair peeking out under a hat" is two solid ovals at ±0.92r. On the driver they read as **black earmuffs/headphones** (c1, cast_p0). On the checker they read as brown ear patches. | Replace the ovals with a hair band that follows the head edge on each side: from y −0.55r down to −0.05r, 0.12r thick, with the inner edge parallel to the circle, ending in a pointed sideburn at y −0.05r. Visible only below the brim. |
| 3 | driver (+ driverHotel) | Spec: "2 cheek lines (40s)". Both are missing. | In `FACE_EXTRA`, add `cheeks:1`: two 2.2 px curves in `shade(skin,−.3)` at x ±0.56r, from y 0.16r to 0.40r, bowing outward (the rig's `wrinkles` cheek strokes without the forehead lines). Set it on `driver` and `driverHotel`. |
| 4 | checker, checkerPyjama | **His one gag is broken.** `expr:'neutral'` draws a small *smile* arc, and in close-up the checker looks pleased. Spec: "mouth a flat line, brows level", never reacting. | Add `flatMouth:1` to both presets. In `face()`, when `o.flatMouth` and expr is neutral, draw `ln(−0.12r, my+0.03r, +0.12r, my+0.03r, 3.6)` and brow angle 0. Blinks are unchanged. |
| 5 | checker (`HATS.pencilEar`) | The pencil is drawn **after** the hat, so it lies on top of the brim and pokes through it like a quill stuck in the hatband. It is also huge (0.9r long, as long as the face is wide). | Draw `headTop` pencils **before** the hat (or give it its own pre-hat pass). Length 0.55r, 7 px thick, pivot at (1.0r, 0.02r) (ear height, well below the brim at about −0.6r), angle −1.0 rad. The eraser shows above the ear, the point below, and nothing crosses the brim. |
| 6 | checker (clipboard), zamb (camera) (`HOLD` plus pose) | **Props float.** The two-hand props are centred on the chest, but the arms splay outward to empty air (hands about 1.5r from the prop edges; see `h.png` and cast_p0). The bible says a holding line *ends on the object*. | Ship a pose with each two-hand prop, for example `HOLD_POSE.clipboard = HOLD_POSE.camera = {l:[−.3,.3], r:[−.3,.3]}` (inward), and draw the prop so its left and right edges sit on the hand points (prop width = \|hr.x−hl.x\| + 12 px). Then the arm lines visibly end on the board or camera body. Put `hold` and `arms` into the `checker` and `zamb` presets so every shot gets them. |
| 7 | checker (`WEAR.scarf`) | The scarf's collar ring is hidden behind the floating head, so only the vertical tail shows, and it reads as a **red necktie**. | Draw the scarf inside the body clip as a wrap: a band from x −0.55r to +0.55r at y −bh·0.97 to −bh·0.88 in `#7a3b36`, ink 2.4. Add one tail 0.16r wide and 0.35r long hanging at x −0.3r, angled 0.15 rad outward, on the coat's lapel side. Nothing should run down the centre line. |
| 8 | scott | The silhouette key (bald dome **plus grey side fringe**, broad shoulders) does not read. The fringe is two flat grey patches at eye height that look like **grey ear muffs**. Silhouette = a plain circle on a plain egg, identical to Silveti, Dean, Zamb and Kolo (`s1.png`). Mouth: spec says slightly downturned, but it is drawn flat. | Fringe from y −0.5r to +0.35r, wrapping the side of the head. The outer edge tufts sit 0.05r **outside** the head circle (unclipped, ink 2.6), so the shape breaks the outline as in ref `nv_260`. Add 3 inner strokes in `shade('#b9b6b0',−.25)`, 2 px. Set `wide` from 1.08 to 1.18. Resting mouth: a 0.24r down-curve with the centre 0.04r above the ends (`mouth:'down'`). |
| 9 | silveti | The pencil mustache is one continuous curve parallel to the mouth, so in every expression it reads as a **second mouth/lip line** (`e_silveti.png`; serious and angry show two stacked mouths). | Draw two tapered wedges with a 0.07r gap at the philtrum: left from (−0.25r, 0.29r) to (−0.035r, 0.245r), right mirrored, 0.045r thick at the inner end and tapering to 0 at the outer end, fill `#17151a`. Move his mouth 0.04r lower (≥0.14r clear of the mustache). |
| 10 | silveti | Hair: (a) the grey "part" stroke at top-left reads as a **crack/scratch** across the hair; (b) the shape is a flat black helmet that reads as a **beanie** at thumbnail; (c) no silhouette key. | Delete the grey part line. Cut the parting as a 0.05r skin-coloured gap curve from (−0.35r, −0.55r) to (−0.18r, −1.0r). On the larger side, add a slick wave that rises 0.12r above the head outline (unclipped, ink outline, same fill), and put the white shine stroke along that wave. |
| 11 | silveti, dean, analystA/B/C (rig `side`, `grey`, cast `slick`) | Every one of these hair shapes ends at the left temple with a **flat horizontal cut about 0.2r wide** (a square notch at y≈0: clearly visible on Silveti, analystA and analystB in c2/c5). | Rewrite the left end of each path: run down the head edge to (−0.98r, 0.04r), then curve back up the inside to (−0.8r, −0.3r) as a tapered sideburn point. No horizontal segment. |
| 12 | zamb, dean (silhouette keys) | At silhouette and thumbnail, zamb and dean are indistinguishable from Scott, Silveti and Kolo (`s1.png`). Zamb's "scalloped curly edge" is clipped inside the circle, so it never reaches the outline. Dean's trench has no exterior feature. | **Zamb**: draw 7 curl bumps along the top half of the head outline, outside the clip, each 0.09r high, filled `#3f2a1c` with an ink outline (ref `jpm_130` curly hair breaks the head line the same way). **Dean**: give the trench two collar points that poke 0.1r above and outside the body top at x ±0.42r, plus the belt's loose end hanging 0.28r below the belt on the right, outside the body edge. |
| 13 | zamb (`HOLD.camera`) | The flash reflector is a half-moon "shell" on a stalk at the camera's upper right. It overlaps his shoulder and chin, reads as a pizza slice or fan, and is not "big round". | Mount it on the camera's **left** top: a 0.08r bracket, then a full circular dish, r = 0.5r, fill `#d9dde3`, ink 3, with an inner ring at 0.6 radius and a bulb dot at the centre (`#f4f2ea`). Keep it at least 0.3r clear of the head. |
| 14 | kolo | Spec: "small eyes; mouth a short down-curve". He has standard eyes and the flat `serious` line. | Add preset `eyeScale:.75` (eye ellipse 0.05r × 0.075r, no white highlight dot) and `mouth:'down'` (0.2r down-curve, 3.6 px, centre 0.04r above the ends). |
| 15 | finer, dean, analystB (brows vs heavy frames) | The brows sit on the top edge of the thick and horn frames, so they merge into the frame. On Finer, `worried` is **indistinguishable from `neutral`** (`e_finer.png`), and worried is his main acting note (the scares). | When `o.glasses` is `thick` or `horn`, raise the brows by 0.1r (to y −0.34r) and lengthen them to 0.24r, so a clear 0.05r skin gap shows above the frame. Re-check worried vs neutral at s=1. |
| 16 | finer (outfit B) | The crew cut (his silhouette key) is fully hidden. Cap and shirt are the **same painters as the driver** (`flatcap` plus `khaki` with two pockets and placket buttons), so in the convoy and switch scenes Finer B reads as the driver in a blue shirt. | Give him a new `workShirt` wear (one left chest pocket, pointed cream collar flaps, no 3-button placket) in `#6f7f92`. Cap colour `#6d5a44` brown tweed (not the driver's grey). Show 0.1r of dark crew cut at the temples under the cap. |
| 17 | analystB | Spec: **bow tie + slide rule**, "glasses". Built with a long red tie and Finer's exact `thick` black frames, which is Finer's key. | `wear` → a new `bowtie` painter (two triangles 0.3r wide total, knot 0.07r, `#7c2f33`, at y −bh·0.95, no long tie). Glasses → thin 3 px rectangular wire (the rig default `glasses:1`), never `thick`. Add `HOLD.sliderule` (180×20 px cream `#e9e1c8` bar, ink 2.6, 9 tick marks, a sliding cursor window). |
| 18 | analystA | The pipe (his key) is **not in the preset**. It only appears because `cast_sheet.html` adds `o.pipe=1` by hand, so every act shot will lose it. | Add `pipe:1` to `CAST.analystA`. |
| 19 | analystC (`HATS.visor`) | The eyeshade is drawn at 85% alpha, so the head outline shows through it as a line across the band. The brim tips stick out 0.15r past both sides of the head: it reads as a **floating green halo**. | Band opaque (`#3f7a4a`, ink 3), brim tips end at ±1.03r, brim alpha 0.6 drawn *before* the head outline is re-inked (or clipped to x ±1.03r). |
| 20 | spec3 | (a) The red `tuft` peak is clipped off by the head circle, so the hair is a smooth red **skullcap** with a ruler-straight hairline. (b) "Tallest (s×1.08)" is built as body `tall:1.08`, so his head top is only about 1.5% higher than the others. | (a) Draw the tuft outside the clip: 3 flicks rising 0.22r above the head top, plus a jagged hairline (3 points dipping to −0.42r). (b) Use preset `s:1.08` (whole figure) instead of `tall`. |
| 21 | spec4 vs driverHotel | **Same face.** skin-3, the same black brush mustache, the same black `backComb`. Only the driver's nose blob differs. Acts 4–5 cross-cut between the hotel and the salvage yard, so the audience will think the driver is in the yard. | spec4: use the rig's default curled (handlebar) mustache shape (drop `mStyle:'brush'`) and `crew` hair. driverHotel keeps backComb, nose blob and the new cheek lines (#3). |
| 22 | guard | Silhouette key "peaked caps **+ slung rifles**": there is no rifle. The `epaulettes` sit at ±bw·0.38 where the egg is narrow, so they hang **past the body outline into the air** (c4, left side). | New `wearTop` `rifle`: barrel line `#2a2622`, 7 px, from (0.5r, −bh·1.05) to (0.28r, −bh·0.25), with its muzzle 0.35r above the shoulder beside the head, plus a stock wedge `#5a3d26` at the bottom. Reuse the existing diagonal strap as the sling. Move the epaulettes to x ±bw·0.28, y −bh·0.84, fully inside the outline. |
| 23 | brotherinlaw | Spec: "Cardigan **+ ring of keys**". The keys are missing. | Add `wearTop` `keys`: a 0.12r ring (ink 2.6) at (bw·0.3, −bh·0.32) with 3 keys `#b8923a` hanging 0.18r. |
| 24 | backComb hair (kolo, spec4, driverHotel, checkerPyjama, president64) | The 4 evenly spaced vertical light strokes read as a **ribbed knit cap**. checkerPyjama is the worst: a brown striped beanie. | Replace them with 2–3 long swept curves fanning from the hairline back to the crown at 45% alpha, varied lengths, plus a slight widow's peak (hairline dips 0.06r at the centre). |
| 25 | missing character props (spec §B) | No `HOLD` exists for: spec3's **flash-bar camera** (his acting note and the a3_17 flash), the checker's **tartan thermos**, the analysts' slide rule (#17), or Finer's **wristwatch** (a5_02 pushes onto it; clock motif). | Add `HOLD.flashbar` (box camera 70×48 with a vertical bar 0.9r tall topped by a 4-bulb strip, held up at head height by the right arm), `HOLD.thermos` (cylinder 26×70, red/green tartan cross-hatch, grey cup lid), and a `watch:1` face extra on Finer's left arm end (circle r 9 px, cream face, ink 2.2, two hands driven by `o.watchTime`). |

## Would make it better (not blocking)
- driver: the default `expr:'happy'` closes his eyes, so he looks asleep at the wheel. Use `neutral` with heavy half-lids (the smug lid without the smirk) for "sleepy".
- spec2 and Scott are both bald, white-fringed, bespectacled and skin-toned alike. Follow spec ("white short-sleeved shirt", no tie) and add short-sleeve cuff lines so spec2 never reads as Scott in a3/a4 wides.
- officer vs newdriver are the same black shape (fedora + dark egg). They never share a scene, but give officers a longer coat (`tall:1.12`, hem slit) and default `hold: HOLD.flashlight`.
- checker's felt hat is the same fedora shape as newdriver and officer, only lighter. A Soviet-style homburg (taller rounded crown, narrower brim curled up evenly) would make him unique even in silhouette.
- Kolo: the fixed heavy brows double up with the dash brows in any non-`serious` expression. Hide the dash brows when `heavyBrows` is set.
- Shirt fills `#f1efe8` are close to paper white. In night scenes, multiply them toward `#e3ddcf` so faces stay the brightest thing.
- "Rolled sleeves" (driver, zamb, analysts) are never shown. Two short cuff ticks near the arm ends would sell it cheaply.
- Spec notes for staging (driverHotel pillow crease and tuft, minder's hat on his knee, Silveti's 1964 hat in hand) should be available as preset flags before Act 4/5 is built.

## Verdict
**FAIL**: 25 FAILs. The blockers that most affect the film: the checker smiling (#4) and his pencil and props (#5–#7); the modern baseball cap and earmuffs on the driver (#1–#2); Silveti's double mouth and helmet hair (#9–#10); and the five principals sharing one silhouette (#8, #12). Fix and re-render `cast_p0..2` plus a close-up sheet (s≈2.6) and the black-silhouette strip for re-audit.

---

# Re-audit 1

What I checked: my own full set, run again against the updated files (in `scratchpad/crit/r1/`: close-ups of all presets at s=2.6, expression sheets for checker, Finer, Silveti, Kolo, Scott and driver, grins at 5.5x, black silhouettes, and holds using the **presets' own** poses plus the new flashbar, thermos and sliderule).

**Fixed and passing (19 of 25):**
- #1 flat cap: front-on, period-correct; tweed on Finer.
- #3 cheek lines.
- #4 checker flat mouth and level brows. The gag works.
- #5 pencil is now behind the hat, short, at ear height.
- #6 clipboard and camera poses: props sit on the hands, no splayed arms.
- #7 scarf no longer reads as a tie.
- #8 Scott: fringe breaks the outline, shoulders are broader, mouth is down-turned.
- #9 Silveti's wedge mustache with philtrum gap: no more double mouth.
- #11 the flat temple cuts on `side`, `grey` and `slick` are gone.
- #12 Zamb: the curls break the head line. This is now the most readable silhouette in the cast.
- #13 the reflector is a round dish, clear of the head in the preset pose.
- #14 Kolo: small eyes, down-curve mouth.
- #15 brows clear the frames: Finer's worried and neutral now read apart.
- #16 Finer B: work shirt, tweed cap, crew cut at the temples.
- #17 analystB: wire frames and slide rule. The bow tie is not done, see R4.
- #18 analystA: pipe is in the preset.
- #19 visor.
- #20 spec3 tuft and height.
- #21 spec4: handlebar mustache and crew cut, clearly not the hotel driver.
- #23 keys.
- #24 backComb: swept strokes, no knit-cap look.

The teeth rule still passes at 5.5x on driver, Silveti, spec4 and Finer: exactly 4 lines, gap-centred, clipped, lip re-inked, and the mustache offset is correct. The homburg, the officer's coat and the toned analyst shirts are good improvements.

## FAIL (remaining)

| # | Character | What is wrong | Exact fix |
|---|---|---|---|
| R1 (was #10) | silveti | At 3x (`r1/g1.png`) the head's ink outline runs straight across the base of the new hair wave, so the wave reads as a **separate black sliver/feather lying on top of the head**, not part of the hair. The "part" is a bright orange skin stroke on the *opposite* side (top-left) from the wave, so it reads as a scratch rather than a parting. | Draw the wave fill *after* the head outline and without ink along its base, so its base (≥0.6r wide) covers the head line and merges with the hair mass. Ink only its upper edge. Move the parting to the wave's left foot (start about (0.0r, −0.6r), curve up to (0.1r, −1.0r)), 0.04r wide, in `shade(skin,−.1)`, so the wave visibly rises from the part. |
| R2 (was #12) | dean | Silhouette is still a plain circle on a plain egg (`r1/s1.png`), indistinguishable from Kolo. The new collar points and belt end are drawn inside the body outline, so they never change the shape. | Collar flaps must stick **outside** the outline: two points rising 0.14r above the body top at x ±0.5r, visible in the gap between head and shoulders. The belt's loose end must hang 0.18r past the right body edge, angled 0.3 rad down. Re-check in the black silhouette strip. |
| R3 (was #22) | guard | The rifle runs down the front of the body from under the chin to the hip. Its muzzle is hidden behind the head, so it reads as a **dark stick or strap**, and the silhouette shows no rifle at all (`r1/s2.png`). | Sling it over the right shoulder and **behind** the body (draw before the body fill): barrel from (1.05r, −bh−0.5r) down to (0.5r, −bh·0.25). The muzzle and a small front-sight tick are visible to the right of the head, 0.3r above the shoulder line. Stock wedge `#5a3d26` peeks out below the right body edge. The existing diagonal stays as the sling. |
| R4 (was #17) | analystB | The bow tie is painted at y −bh·0.95, which is under the floating head. Only two black ticks show at the chin edge (`r1/c5.png`). | Centre it at y −bh·0.84 (below the head overlap), 0.36r wide total, knot 0.08r, `#7c2f33`, ink 2.4. |
| R5 (was #25) | spec3 (`HOLD.flashbar`) | Spec: flash-bar camera "held up". No `HOLD_POSE.flashbar` was shipped, so with the default arm the camera hangs at hip height and the bar points at his elbow (`r1/h2.png`). | Ship `HOLD_POSE.flashbar = {r:[2.5, .15]}` (or equivalent) so the right hand ends level with the head centre, 1.15r out from it. The camera's centre is on the hand point, with the bar rising above head height. Put it in a `spec3Flash` preset. |
| R6 (was #2) | driver, finer (`HAIR.sides`) | At 3x the side hair bands end in a **flat horizontal cut** at about y +0.05r (driver: both sides, `r1/g1.png`), the same square-notch problem fixed elsewhere. | End each band in a sideburn point: run down the head edge to (±0.98r, 0.06r), then back up the inside to (±0.86r, −0.2r). No horizontal segment. |

## Would make it better (not blocking)
- driver: sleepy lids plus level brows plus the closed smile read **shifty or smug** at close-up (`r1/c1.png`), and the spec says "never suspicious". Lower the lids to cover about 60% of the eye, tilt the brows to −0.08 (slightly raised inner ends), and use a slack, slightly open mouth (an ellipse 0.08r × 0.03r) so he reads drowsy.
- zamb: the dish is only clear of the head in the preset pose. If a shot overrides `arms`, it lands on his face (`r1/c2.png`, default arms). Compute the dish position from the head (always at x ≥ −1.3r from the head centre) rather than from the camera.
- analystC: the translucent brim now dims the brows, and his acting is `think` (one raised brow). Brows could be drawn after the visor at 70% alpha.
- spec2 and Scott are now clearly apart (open shirt vs navy suit). No action needed.

## Verdict (Re-audit 1)
**FAIL**: 6 FAILs remain (R1–R6). All are small, local fixes. After them, re-render the close-up sheet, the silhouette strip and a flashbar hold, and I will re-check only those six.

---

# Re-audit 2

What I re-rendered (in `scratchpad/crit/r2/`): Silveti, Dean, guard, analystB and spec3 in their preset poses (`a.png`); grins at 5.5x for driver and Silveti (`g.png`); and the silhouette strip for Dean, Kolo, guard, Silveti, Scott, driver and Finer (`s.png`).

| # | Result |
|---|---|
| R1 Silveti wave | **Pass.** The wave now merges into the hair mass with no ink across its base, and the parting rises from its left foot. In silhouette it reads as a slick quiff. |
| R2 Dean collar/belt | **Pass.** The collar points notch the neckline and the belt end breaks the right edge, so the silhouette now differs from Kolo's. It is still the quietest silhouette of the principals (see note). |
| R3 guard rifle | **Pass.** The rifle sits behind the right shoulder, the muzzle clears the shoulder beside the head, and the stock shows below the hip. It reads clearly as a rifle in silhouette. |
| R4 analystB bow tie | **Pass.** The bow tie is fully visible below the head, in red `#7c2f33`. |
| R5 spec3 flash bar | **Pass.** It is raised to head height on the right arm. |
| R6 sideburn points | **Pass.** At 3x the bands now taper to points, with no flat cuts. The driver's sleepy lids are gone, so he reads easy-going, not shifty. |

Teeth are re-checked at 5.5x and still pass.

Would make it better: Dean's collar points could rise another 0.06r and Silveti's quiff could be 0.04r thicker, so both still read at thumbnail size in wide crowd shots.

## Verdict (Re-audit 2)
**PASS**: 0 FAILs. The cast is approved for use in the acts. Every act audit will check that each character keeps this look in every appearance (rubric #8).
