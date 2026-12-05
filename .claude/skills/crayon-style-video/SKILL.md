---
name: crayon-style-video
description: Make a Crayon Capital style animated video (flat 2D code-drawn "egg-people" cartoon, muted lamp-lit sets, handwritten captions, 60 fps motion-blurred camera, push/match/whip/dissolve transitions, never a hard cut) from any script, voiceover or PDF. Runs the full studio workflow with a Director (storyboard) and a strict Critic (audits every act). Use whenever the user asks for an explainer, documentary, story or animated video in the Crayon / egg-people / "this type of animation" style, gives a script or voiceover to turn into a video, or wants the style, characters, camera, transitions or render settings changed.
---

# Crayon style video (studio workflow)

Everything needed to produce a film in this style lives in this skill. The repo's two finished films are the reference implementations: `crayon_style/` (Tulip Mania demo, 3 min) and `cia/` (12:43 documentary, 199 shots, 11 sets, 25 characters). Read `references/design-bible.md` before drawing anything.

## Start a new video
```bash
bash .claude/skills/crayon-style-video/scripts/new_video.sh <project_dir> [voiceover.mp3] [script.pdf|txt]
```
This copies the engine (`scaffold/`), the Critic rubric, team brief and storyboard format, converts the voiceover and extracts the script. Then follow `references/workflow.md`.

No voiceover? Put the lines in `script.json` and run `voice/tts_kokoro.py` (Kokoro). With a voiceover, never alter its words or timing.

## The process (one line each; details in references/)
1. **Time the voice:** `voice/transcribe.py` → `align.py` → `build_data.py` (sentences S001… with word times, mouth envelope). `workflow.md`
2. **Director agent** reads the script, bible and `words_by_line.txt` and writes `STORYBOARD.md` (every second covered, every beat keyed to a spoken word). `team-roles.md`, `storyboard-format.md`
3. **Producer (you)** builds the cast (`cast.js` registries), sets and one act file per story act, keying every beat with `cue(id, word)`. `character-bible.md`, `engine-api.md`
4. **Critic agent** audits the cast, then each act on real stills, writing a FAIL table of exact fixes; fix, re-check, loop until PASS. `critic-rubric.md` (copied as `CRITIC_RUBRIC.md`)
5. **Quality gate:** `node contact.js`, `node strips.js`, tile the sheets and look at every one. Only then render.
6. **Render / mix / encode:** `./run_render.sh` as a managed background task (60 fps, resumable), `sound/fetch.sh` + `sfx_export.js` + `mix.py` (−14 LUFS), `SKIP_RENDER=1 ./make_video.sh`. Deliver a 720p60 copy if the master is over ~100 MB.
7. **Improve:** log failures in the bible's generation log, move reusable fixes into `scaffold/`, update `references/lessons-learned.md`, commit and push.

## Hard rules (the user asked for these; never regress)
- **No hard cuts, no split screens or inset panels.** Transitions are only those of the first render: `push` through a window, `match` cut, `whip`, `dissolve` (+ `irisEnd`). Every transition is keyed to a spoken word and has a sound.
- **Name on screen ⇒ camera moves to it** in the same shot, on that word. When the script says "a loyal dog" and the dog is in frame, push in on the dog. Never add a panel for it.
- **Teeth stay inside the mouth:** clip, exactly 4 gap-centred tooth lines, lip re-inked on top, grin lower under a moustache. Check grins at 3–5×.
- **60 fps animated-movie smoothness:** `SHUTTER .5`, `SAMPLES 4`, `SMEAR_K .5`, interpolated mouth envelope, eased cameras. No 30 fps, no blur-off shortcuts.
- **Characters 45–60% of frame height**, text always inside the camera view, hedged claims drawn as hedges (tags, dotted figures), a joke or striking image every ~15 s, no dead holds.
- **Team:** a Director (storyboard) and a strict Critic (every act, real stills) only; the producer builds. The Critic never edits code.
- **Renders:** run as a managed background task (detached processes die at turn end), resumable, and never overwrite an earlier output.

## Where things are
- `scaffold/` engine template: `web/{core,rig,film,props,cast,subfix,sets_main}.js`, `web/acts/`, `render.js contact.js strips.js snap.js tile.sh mix.py sfx_export.js align.py build_data.py run_render.sh make_video.sh voice/ sound/fetch.sh`.
- `references/`: `workflow.md` (phases + commands), `team-roles.md` (agent roles and prompts), `team-brief-template.md`, `storyboard-format.md`, `critic-rubric.md`, `engine-api.md`, `character-bible.md`, `design-bible.md` (canonical bible; the repo copy is `crayon_style/DESIGN_BIBLE.md`, keep them in sync), `lessons-learned.md`.
- `scripts/new_video.sh` project bootstrapper.
- Setup (cloud sandbox has Chromium, ffmpeg): `pip install faster-whisper soundfile pyloudnorm` (+ `kokoro-onnx` and models in `~/models` only when no voiceover), `pdftotext`, Playwright (`require('playwright')`).
