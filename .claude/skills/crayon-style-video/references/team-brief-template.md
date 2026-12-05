# <FILM TITLE>: production brief (read this first)

A <MM:SS> documentary (1920x1080, 60 fps, 180° shutter motion blur) in the **Crayon Capital** style. Every frame is drawn in code on an HTML canvas.
The voiceover is fixed: `voice/narration.wav` (the client's file). Do not change the words or timing.

## Sources of truth
- `<skill>/references/design-bible.md` (style: line, colour, egg-people, sets, type, camera, transitions, §11 documentary rules) and `<skill>/references/character-bible.md`.
- `<skill>/SKILL.md` (rules the client has asked for; do not regress them).
- `voice/words_by_line.txt`: every sentence (S001…) with each spoken word and its start time; `voice/lines.txt`.
- `script_raw.txt` / `script.pdf`: the script.
- Team: **Director** → `STORYBOARD.md`; the **producer** builds cast, sets, scenes and camera (`web/cast.js`, `web/sets_*.js`, `web/acts/actN.js`); **Critic** → `critique/actN.md`, auditing every scene and sending fixes back.

## Client rules (non-negotiable)
1. **No hard cuts.** Every shot change is `push` (through a window/door/frame), `match` (shape to shape), `whip` (same direction) or `dissolve` (time skips). The last shot uses `irisEnd`. No split screens, inset panels or collages.
2. **When the narration names something already on screen, the camera pushes in on it, on that word, in the same shot.** Frame the subject alone. Nobody is cut by the frame edge; nothing pokes in from outside.
3. Characters fill **45–60% of frame height** in character shots. Subtitles never sit on a face.
4. Teeth (any grin): clipped to the mouth, exactly 4 gap-centred lines, lip re-inked on top (in `rig.js`; use `expr: 'grin'`).
5. The camera is never fully static: keyed framings eased together plus a slow push and drift (`camNat`).
6. Every beat and every transition fires on a spoken word: `cue('S012','word', nth, offset)`. Words are normalised (lowercase a–z0–9); use the whisper spelling from `words_by_line.txt` (names are often misheard; list them in the Director's notation section).
7. Documentary honesty: visuals never assert more than the words (hedge system in the bible §11.1).

## Engine API
See `<skill>/references/engine-api.md`.

## Acts (each act file owns its time range)
| Act | Sentences | Time | Content |
|---|---|---|---|
| 1 | | | |

## File ownership
- `STORYBOARD.md`: Director only. `critique/*.md`: Critic only (reads and renders previews, never edits code). Everything under `web/` and the build scripts: the producer.

## The bar
Peak quality, rewatchable: the dense, deadpan, prop-and-label humour of the references, recurring visual motifs, clear geography, every beat landing on its word.
