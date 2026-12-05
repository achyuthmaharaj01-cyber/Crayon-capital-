# End-to-end workflow: script/voiceover → finished Crayon-style film

Start with `scripts/new_video.sh <dir> [voiceover] [script.pdf|txt]` (copies the scaffold, converts the voiceover, extracts the script). Everything below runs inside that directory. Setup once: `pip install faster-whisper soundfile pyloudnorm` (+ `kokoro-onnx` and `~/models/kokoro-v1.0.onnx`, `voices-v1.0.bin` only when there is no voiceover), `node` with Playwright and Chromium (pre-installed in the cloud sandbox), `ffmpeg`, `pdftotext`.

## 0. Intake
- The voiceover is fixed: never change words or timing. If there is only a script, make the voice with `voice/tts_kokoro.py` (needs `script.json`).
- Read the whole script once. List the names, numbers, places, hedges ("reportedly", "according to…", "later claimed"), recurring objects and the act breaks.

## 1. Timing
1. `python3 voice/transcribe.py` → `voice/words.json` + `voice/env.json` (mouth envelope). Put proper names in `voice/names.txt` first.
2. `python3 align.py` splits `script_raw.txt` into sentences S001… and aligns each to the whisper words (difflib) → `voice/lines.json`, `voice/lines.txt`. Check "matched ≥ 95%" and no mismatches.
3. `python3 build_data.py` → `web/data.js` (`VO`, `VOENV`). Also write `voice/words_by_line.txt` (one sentence + each word@time per line) for the Director.
4. Fix subtitle spellings in `web/subfix.js` (whisper hears "Maysh" as "Maich"). Note words whisper moves across sentence boundaries.

## 2. Storyboard (Director) → `STORYBOARD.md`. See team-roles.md and storyboard-format.md.

## 3. Cast
Build presets in `web/cast.js` from the registries (character-bible.md). Cast sheet page → `node snap.js web/cast_sheet.html out.png 'drawCast(0)'`. Critic audit until PASS; commit.

## 4. Build act by act
For each act: sets in `web/sets_aN.js`; shots in `web/acts/actN.js` (one `shot()` per storyboard row; every beat keyed with `cue`); register the files in `web/index.html`; `node contact.js <dir>` (2 stills per shot; prints the shot table and MISSING cues; fix every missing cue); tile with `./tile.sh DIR PREFIX` and look at every sheet; commit/push; ask the Critic; fix (engine-level causes first); re-check the changed shots.
Sound effects: `SFX.push({n, t, g, len})` next to each shot; available names are in `sound/fetch.sh`.

## 5. Quality gate (before the long render)
`node contact.js` for stills at every named beat; `node strips.js <dir>` for 9-frame strips across every transition (no ghosting, anchors aligned, no grey mush); character height 45–60%; no clipping; no dead holds.

## 6. Render → mix → encode
- `sound/fetch.sh` (once), then `node sfx_export.js && python3 mix.py` (→ `build/mix.wav`, −14 LUFS; a few minutes; independent of the frames).
- `./run_render.sh` **as a managed background task** (Bash `run_in_background`): resumable keep-alive loop, `WORKERS=8`, ≈ 20 fps (12.7 min film ≈ 45.7k frames ≈ 38 min, ~11 GB). Detached `nohup`/`setsid` processes get killed when the turn ends.
- `SKIP_RENDER=1 ./make_video.sh` refuses to encode if any frame is missing, applies the soft glow, encodes H.264/AAC, writes `out/<project>_vN.mp4` and never overwrites.
- Verify: `ffprobe` (1920×1080, 60/1, duration = voiceover), and cuts at **full frame rate**: `ffmpeg -i V -vf "scale=160:-1,select='gt(scene,0.25)',showinfo" -an -f null -` (list intentional flicker; fix real cuts).
- Deliver: 1080p60 is ~450 MB (too big to upload). Also make `ffmpeg -i V -vf scale=1280:720 -c:v libx264 -preset fast -crf 30 -r 60 -c:a aac -b:a 96k -movflags +faststart V_720p.mp4` (~65 MB) and send that; keep the master on disk.

## 7. Iterate
Fix the Critic's rows, delete the frames of changed shots (`build/frames/fNNNNN.jpg` for their time range) and re-run `run_render.sh` (it only renders missing frames), re-mix if SFX changed, re-encode. Log what failed and what you changed in the bible's generation log, fix it in the engine so the next film starts better, commit and push.
