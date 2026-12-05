# Crayon Capital — Design Bible (v7)

Reverse-engineered from two reference videos:
- **REF-A** "J.P. Morgan: The Most Powerful Man in America" (16:40, 1280x720, 30 fps)
- **REF-B** "NVIDIA Scandal Explained Like You're 5" (14:30, 1280x720, 30 fps)

Method: contact sheets every 6 s (~310 stills), full-res stills, 6 fps motion strips, 8-frame strips around 12 cuts, ffmpeg scene detection (524 cuts), and pixel palette clustering over 1 frame / 10 s. Everything here is measured or read off those frames. Where we **deliberately depart** from the references, it is marked **⟶ OURS**.

---

## 1. The look in one sentence
Flat 2D "egg-people" cartoons drawn with one uniform near-black ink line on top of dense, muted, fully-furnished rooms lit by warm practical lights. The style is quiet and deadpan, and the jokes land through props, labels and tiny facial changes.

## 2. Line
| Property | Measured | Our spec (1920x1080) |
|---|---|---|
| Ink colour | #0c0c0c to #1e1c1c, never pure black on fills | `INK = #1b1819` |
| Character outline | ~3 px at 720p | **4.6 px** |
| Background outline | same weight as characters (one weight for the whole frame) | **4.6 px**; small detail lines 2.6 px |
| Interior detail (wrinkles, book spines, wood grain) | ~1.5 px, often a darker tint of the fill, not ink | 2.2 px, `shade(fill, -0.35)` |
| Joins / caps | round | round |
| Wobble / boil | none: clean vector lines, no line boil | none |

## 3. Colour
Measured from pixel clusters (share of all pixels):
- **REF-A** (period piece): ink/black 19%, warm browns #543c24 / #3c2424 / #6c543c (wood, furniture) ~15%, greys #3c3c3c–#b4b4b4 (stone, suits) ~14%, cream walls #fce4b4 / #fce4cc, desaturated sky #9ccce4. Mean saturation 57/255.
- **REF-B** (modern): deep navy/indigo night #243c6c / #24243c / #243c54 / #0c243c, slate #546c84, warm wood #543c24 / #b48454, parchment #e4e4cc / #ccccb4. Mean saturation 75/255.
- Both: mean value ~122/255, so the frames are **mid-dark**. Bright colour is held back for accents (brand greens, flag red, money green, lamp gold).

### Palette tokens (ours)
```
ink      #1b1819   paper    #efe6cf   cream wall #f3dfb2   parchment #e6e1c6
wood-d   #3f2a1c   wood     #5a3d26   wood-l     #8a5f3b   wood-hi    #b48454
stone-d  #3a3a3e   stone    #6b6b70   stone-l    #a9a9ad   marble     #d9d6cf
night-1  #141c33   night-2  #22305a   dusk-1     #3c3a62   dusk-2     #8e5f7a  dusk-3 #e7a57a
slate    #546c84   teal-d   #1f3b3b   moss       #4f6b3a   leaf       #6f8f45
skin-1   #f6d7b5   skin-2   #e9bd92   skin-3     #b98058   skin-4     #7e5236
suit-blk #232226   suit-nvy #26324d   suit-brn   #5b4334   shirt      #f4f2ea
accent-red #c8433a accent-gold #e2b13c money #5f9e57  glow #ffd98a
```
Rules: no pure white except eye highlights and subtitle text. No saturated fills over 35% of the frame. One accent per shot.

### Light
- Practical lights (lamps, candles, windows, street lanterns) get a **soft additive glow** (radial, screen blend, 25–45%), and the area under them gets a warm pool.
- Night/dusk exteriors: vertical sky gradient (indigo → mauve → peach), lit windows as flat warm rectangles, a few stars.
- Spotlight cone on black for "a person alone" beats (REF-A 0:18).
- A light **vignette** on every frame (REF-B especially).

### Texture
REF-B fills carry a faint paper/grain texture and the walls show soft gradients. **Spec:** a full-frame monochrome grain at 4% (static per shot, so it does not crawl), plus a gentle top-to-bottom gradient on large wall fills.

## 4. Characters ("egg-people")
Proportions in head-radius units (r):

| Part | Spec |
|---|---|
| Head | Perfect circle, radius **r**. It floats: no neck, and its bottom edge sits on or just over the top of the body. |
| Body | Egg/bullet shape, width ≈ **1.75 r**, height ≈ **2.4 r**, narrow rounded top, wide rounded bottom. Clothing is *painted on*: jacket fill, white shirt V, tie, lapel lines, button dots. |
| Arms | **One ink line** (same 4.6 px weight), from the body side at ~30% down. Gentle curve, length ≈ 1.4 r, no hands, a rounded line end. Holding something: the line ends on the object. Usually hangs at the sides, half hidden. |
| Legs | **Two ink lines**, length ≈ 1.1 r, spaced ~0.45 r, no feet (tiny forward tick allowed). |
| Shading | Head: soft darker crescent on the side away from the key light (fill × 0.88). Body: same crescent. No highlights except a white glint on glasses. |
| Face | Small **vertical-oval dot eyes** (0.07 r × 0.10 r) at y ≈ −0.02 r, spacing ±0.30 r. **Short dash brows**, angle carries emotion. Mouth: small arc or line. Nose: usually none; a "named" character may have a small pink/brown nose blob. Age: 2–3 curved forehead wrinkles, cheek lines, white side hair. |
| Hair | Shapes clipped to the head circle: side-part cap, grey swept hair with inner strokes, white side tufts (old men), bun, long hair falling behind the body. |
| Hats | Top hat, bowler: drawn last, sitting on the head and slightly tilted. |
| Extras / crowd | Same rig with a **blank face** (no features), light grey #cfcfd2 or white head; this keeps the eye on named characters. |
| Glasses | Thin rectangular frames, ink 3 px, with a white glint. |
| Teeth (grin) | Mouth is a closed lip shape (upper lip curve + lower lip curve). Fill it off-white and **clip to the mouth shape**. Inside the clip, draw one gum line plus **exactly 4** tooth lines at ±0.06 r and ±0.17 r. They are centred on a gap (two front teeth, never a line down the middle), 1.4 px, warm grey `#a39b90`, never ink-black. Each line gets shorter toward the corners so nothing crowds the narrow ends. Re-ink the lip outline **on top** (3.2 px) so it covers where the lines meet it. Tooth lines never cross or poke past the lip line. With a mustache, the grin sits 0.14 r lower so the mustache never overlaps the teeth. Check at 3x zoom before shipping. |

### Personality through minimal means
- **Protagonist**: neutral-serious resting face, slightly lowered brows; the expression changes on the key word only.
- **Elder / authority**: angled brows, wrinkles, downturned mouth, slow blinks.
- **Villain / schemer**: grin showing teeth (white band with ink tooth lines), narrowed eyes, brows angled in.
- **Comic beat**: a tiny reaction (sweat drop, "?" marks, wide oval eyes) instead of big body acting.

### Acting and motion (from the 6 fps strips)
- Mostly **limited animation**: bodies are held still, faces change, arms swing on emphasis, props pop in.
- Mouth flaps while a character "speaks" (subtitle or bubble present), 2–3 shapes.
- Blinks every 3–5 s, 2 frames closed.
- Walks are scissor steps of the two leg lines with a 2–3 px body bob.
- Props: thrown objects arc in, bags drop and squash, papers slide.
- **⟶ OURS (improvements)**: add **idle breathing** (body scale-Y 1.0 → 1.012, 3.2 s), **secondary motion** (tie and hair lag 2 frames), **anticipation** before arm raises (5% dip), ease-out arrivals with no overshoot on props, and **lip sync from the voice envelope** instead of a sine flap.

## 5. Sets and props
- **Dense, believable rooms**: wainscoting panels, bookshelves with varied coloured spines, framed pictures, curtains with folds, lamps, rugs, flags, windows with a city at night.
- Perspective: simple one-point; floor planes slightly tilted. The camera sits at eye level or a little above.
- Labels on props tell the joke: "U.S. ECONOMY" on a temple, "CLASSIFIED" folder, name plates, "No. 2" desk sign.
- Exteriors: building facades straight-on, sky gradient, small trees as clustered blobs, parked cars as simple side views.

## 6. Typography
| Use | Look | Our font |
|---|---|---|
| Narration subtitles | White handwritten italic, mid-low screen, soft dark drop shadow | Caveat 700, 58 px, shadow 0 3px 10px rgba(0,0,0,.55) |
| Date/place card | Top-left, same hand, larger ("Washington, 2022") | Caveat 700, 76 px |
| Name call-out | Hand-lettered name + curved arrow pointing at the character | Caveat 700, 60 px + 4.6 px arrow |
| Speech bubble | White rounded rectangle, ink border, small tail | Caveat 700, 46 px dark |
| Signage / props | Hand-drawn caps | Kalam 700 |
| Black text card | White hand script centred on pure black, word by word | Caveat 700, 96 px |

## 7. Camera and editing
Measured shot lengths: **REF-A** median 4.1 s (p10 1.9 s, p90 7.7 s), 210 shots; **REF-B** median 2.6 s (p10 1.5 s, p90 4.2 s), 314 shots. Both use **hard cuts** almost everywhere, a slow 3–5% push on most shots, an occasional pan across a wide set, and short black text cards.

### ⟶ OURS: no hard cuts. Every shot change is one of:
1. **Match cut (shape)**: the outgoing shot pushes into an anchor shape (a bulb, a coin, a clock face, a head). The incoming shot starts framed on a shape of the same size, position and silhouette, then blends across ~8 frames while both cameras keep moving.
2. **Push-through**: the camera flies into a window, door or frame. The window's shape becomes a mask that grows to reveal the next scene.
3. **Whip pan**: a 10–12 frame directional move, with motion blur from accumulated offset copies, that carries the same direction into the next shot.
4. **Foreground wipe**: a character or object crosses the lens; the next shot is revealed behind its trailing edge.
5. **Iris / light-out**: a circle closes on the subject (chapter ends only).
6. **Morph-dissolve**: a slow 18–24 frame blend while both shots move the same way (used rarely, for time skips).

Rules: camera motion is continuous across every transition (the outgoing direction = the incoming direction). Easing is cubic in-out, and no shot is fully static (min push 2%, drift 8 px/s). Every transition fires on a spoken word.

**Camera follows the words, inside the frame.** When the narration names something that is already in the scene (the dog, the house, a prop), the camera **pushes in on it** in that same shot, on that word. Never add a split screen, inset or extra panel to show something the frame already holds. Frame the subject alone: everyone else is fully in frame or fully out, never cut by the edge, and nothing pokes in from outside (a stray arm, a half head). When the camera moves back, it settles where the subject that just left is fully out of frame.

**Render at 60 fps, with film motion blur.** This does not change the camera tracking or the transitions above. Every output frame averages **4 sub-frames over a 180° shutter** (half the frame interval), as a film camera does, so pans, pushes, walks and whips blur naturally and still areas stay crisp. Whip pans halve their built-in smear (`SMEAR_K = .5`), because the shutter supplies the rest. The lip-sync envelope is interpolated, so mouths move on every frame. Settings: `FPS` in `web/core.js`, and `SHUTTER`/`SAMPLES` in `web/film.js`.

## 8. Sound
Voice first. Music bed ~20 dB under the voice and ducked during speech. Soft whooshes on whips and pushes, pops on prop arrivals, room tone in interiors. Final mix at −14 LUFS with a −1 dBFS ceiling.

## 9. Quality gate (run on every render)
1. Contact sheet of every shot, plus 9-frame strips across **every transition**.
2. Check: nothing important is clipped by the frame edge, subtitles never sit on a face, every character has a readable silhouette, at most one accent colour, and no frame is static for over 0.5 s.
3. Log what failed in §10 and fix it in the engine (not per shot), so the next video starts better.

## 10. Generation log (improve every generation)
| Gen | What changed | Why |
|---|---|---|
| v1 | Bible, egg-people rig, sets, transition compositor, word-keyed shots | first build |
| v2 | Cameras ~1.5x tighter (characters now 45–60% of frame height); date card hides its duplicate subtitle; pot arrives *with* the trader; scale counts to 10; chart label moved off the title; chalk smudge cut to 3.5% | gen-1 stills: characters at ~30% of frame read as tiny next to the refs |
| v3 | **Match cut** now eases into anchor A, holds both shapes in register for the blend, then eases out of anchor B (was crossfading mid-move = ghosting). **Push-through** maps the next shot to the window's width so it lands exactly full-frame (no fade). **Whip** is a true side-by-side pan with blur capped at 170 px (was a grey smear for ~6 frames). Chart→winter time-skip uses a dissolve. Subtitles get a soft dark stroke so they read on snow | gen-2 transition strips |
| v3 result | `out/tulip_mania_v1.mp4` 50.7 s 1080p30. ffmpeg scene detection: **0 hard cuts** (max frame-to-frame score 0.145; threshold 0.25; refs had 210 and 314). −14.0 LUFS | |
| v4 | Teeth clipped inside the lip line (rule in §4). Render at 60 fps. Fixed a v1 cue bug (`cue('L4','one',1)` never existed, so the pot handoff fired at line start). Mixer: fade length clamps to short effects | user notes on v3 |
| v5 | **Teeth**: 4 gap-centred tooth lines that shorten toward the corners, clipped, lip re-inked on top; grin drops below a mustache (§4). **Smoothness**: 60 fps plus 180° shutter motion blur (4 sub-frames per frame), whip smear halved to match, interpolated lip sync (§7.5). Camera and transitions unchanged | user: teeth lines poked out of the mouth; keep camera and transitions, make it look like a 60 fps animated film |
| v6 | **Camera and transitions restored to v3 (the first render)**: the transition library, split screens and panels were removed (`web/transitions.js` deleted, `film.js`/`shots.js` back to the v3 compositor). Kept: teeth (§4), 60 fps + shutter blur, interpolated lip sync, pot-handoff cue fix. **Dog beat**: on "a loyal dog" the camera pushes in to 2.6x on the dog, which is already in the room (no inset). The dog moved right so the close-up holds the dog alone; Pieter keeps his arm down so nothing pokes into the shot; the "bad idea" framing settles with the dog fully out of frame. Rule added to §7 | user: zoom into the dog, don't add a panel; transitions should match the first render |
| v6 result | `out/tulip_mania_v4.mp4` 50.7 s, 1080p, 60 fps with motion blur, the same 10 shots and transitions as v3, −14 LUFS | |
| next | Chart labels should pop when the line reaches the point, not on the word; make the "missing buyer" ghost outline stronger; add a foreground-wipe transition type; add room tone | v3 review |

## 11. Documentary extension (v7, from the 12:43 "Moon Rocket" film)
Everything above still applies. A long, factual film adds these rules.

### 11.1 Documentary honesty: how hedged claims look (one system, used everywhere)
| Script says | Picture does |
|---|---|
| "according to <journalist>" | a small cream **luggage tag** on a string, top-right, hand-lettered `according to <name>`; swings in on the name word |
| "<person> later claimed / said / in his account" | whole frame in **sepia** (desaturate + warm multiply) plus a speech-bubble tag `<Name>'s account`; entered and left by **dissolve** only |
| "<person>'s report" | manila **folder-tab** tag `<Name>'s report` |
| "reportedly / probable / possibly / most likely" | **dotted outlines**, hand-lettered `?`, a *hollow dotted ring* instead of a solid map pin. Never a solid pin for anything unconfirmed |
| hypotheticals, imagined scenes, a lie or cover story | figures drawn with a **dotted ink outline at 60% fill**; add `"quote marks"` to the card |
| "disputed" | grey `DISPUTED` stamp across the claimant's pages |
| a living journalist | never drawn; only a byline on a plain magazine and the tag |
Never show a clock time, number or place the script does not state. Invent newspaper and company names instead of using real ones.

### 11.2 Recurring motifs (plan 5–8 before storyboarding)
One prop with several **states** (a crate: closed / tarped / roof_open / roof_open_tarp / resealed); one **silhouette** reused as the match-cut anchor (the rocket); a **clock** through the night (only at the times the script states); one **deadpan character** who never reacts (same pose and face every time; the payoff is that he still doesn't); the **moon** as a match anchor; a **paper trail** (manifests, stamps, tags); **callbacks** (a `NO COMMENT` stamp at the start and end; a library card `DUE BACK` that is later stamped `RETURNED`).

### 11.3 Period cast system (details in the character bible)
Clothes, hair, glasses, hats and held props are **registries** (`WEAR`, `HAIR`, `HAIR_OUT`, `GLASSES`, `HATS`, `HOLD`) hooked into `person()`; each named character is a preset in `CAST` that must stay identical in every shot; extras are blank-faced (`extra(i)`). Every principal needs a unique **silhouette key** (hat / hair / glasses / coat). Test by rendering all as black shapes at thumbnail size.

### 11.4 Text rules
- World-space text is **clamped inside the camera view** (`hand()` and `callout()` do this using `window.CAM`), so a label can never be cut by the frame edge. Callouts shrink with zoom (`size / (z * .9)`, min .35).
- Subtitles live at the bottom (`subY` 968) unless a face, a key label or a clock sits there; use `subY: 112` only when the top is empty. Date/place cards top-left, same hand.
- Fonts are Latin subsets. Cyrillic and a few accents fall back to a system font; check every accented name.
- `glow()` and `rgba()` take 6-digit hex only (`#fff` produces NaN and breaks the frame).

### 11.5 Staging rules found by audit
1. **Edges:** every character and named prop is fully in frame or fully out at every moment, including the first and last frame of a push. Before a push on a prop, check the frame bounds `x ± 960/z`, `y ± 540/z` against nearby heads, hands and hats.
2. **Sitting characters:** seat first, then draw a front panel (desk front, cab door) *after* the person so legs are hidden; never let a standing figure's feet land on a tabletop.
3. **Held props** end on the hand: size the prop to the hand-to-hand span; lengthen the arm (`arms.r = [ang, bend, len]`) rather than floating the prop.
4. **Match / push anchors:** `a` and `b` must be the same *object* at the same screen size; put nothing over a push `win`; make the window big enough to see (≥ 150 px).
5. **Named things get a push on their word**, alone in frame. Probes, props and numbers at 30 px in a wide shot do not count.
6. **Cab / room interiors** must read as the place (bench seat, wheel on a column, dashboard) or the shot looks like a living room.
7. Character height: `s * z ≈ 1.45–1.8` gives 45–60% of frame height (a person at `s = 1` is ~310 px).
8. Tarps and cloth: opaque, tween 3 shapes (bundle → unfurl → settled); never fade alpha.

### 11.6 Pipeline facts worth remembering
- A 12:43 film = 199 shots, 45,756 frames at 60 fps with 4 shutter sub-frames: ~21 min of render per 24k frames with 8 workers (≈ 20 fps), ~11 GB of JPG frames. Render in a **managed background task**; detached shell processes are killed when the turn ends. The renderer is resumable (it skips existing frames).
- Check hard cuts at **full frame rate** (`scene > .25`); a 10 fps check mis-flags whips and flashes. Intentional flicker (day/night skylights) will show up; list it.
- The mix (Mixkit bed 20 dB under voice, ducking, −14 LUFS, −1 dBFS ceiling) takes a few minutes and does not need the frames.
- A 1080p60 film of this length is ~450 MB: too big to upload. Also encode a 720p60 CRF 30 copy (~65 MB).

## 12. Generation log, part 2 (documentary)
| Gen | What changed | Why |
|---|---|---|
| v7 | Documentary pipeline: whisper-aligned sentences (S001…), Director storyboard (199 shots, cue notation), Critic rubric with per-act audits, period wardrobe registries, hedge system, sepia and dotted-figure helpers, chalkboard helpers, text clamping inside the camera view, callout scaling, opaque tarp, cab bench and steering column, desk-front hook, `run_render.sh` keep-alive, `tile.sh`, `new_video.sh` scaffold | first long film; Critic audits of the cast (25 then 6 FAILs → pass) and Act 1 (40 FAILs, mostly edges, text and anchors) |
| v7 result | `lunik_heist_v1.mp4` 12:42, 1080p60, −14 LUFS, 199 shots. At full frame rate only 12 frames exceed the cut threshold: 10 are the intentional skylight flicker, 3 candidate cuts remain | first cut; Acts 2–5 audits still open |
