# Lessons learned (do not repeat these)

## Client feedback → permanent rules
1. **Teeth must stay inside the mouth.** Clip + 4 gap-centred lines + re-inked lip. (v2)
2. **60 fps animated-movie feel.** Render 60 fps with 180° shutter, 4 sub-frames; eased cameras; no 24 fps steps.
3. **When the script names something already in the frame, push the camera onto it in the same shot.** Never add an inset panel, split screen or second frame (the dog incident). Details like this matter.
4. **Camera and transitions are those of render #1** (`tulip_mania_v1`, commit b9f8faa): push-through-a-window, match-cut, whip, dissolve. No transition library, no hard cuts, no panels.
5. Voiceover and script are fixed. Never edit words/timing; key everything to `cue(...)`.

## Pipeline hazards
- **Detached render processes die when the turn ends.** Run `run_render.sh` as a managed background task (Bash `run_in_background`), not `nohup &`.
- Check hard cuts at **full fps** (a 10 fps check flags false positives); list intended flicker.
- Upload limit: a 450 MB master is rejected; send a 720p60 CRF30 copy (~65 MB).
- Subagent usage limits: if the Critic's model is rate limited, restart it with `model: "sonnet"`; resume with SendMessage when the window resets. Keep two agent roles at most; the Visual Director/Cameraman roles collided on files and were folded into the producer.
- Whisper needs float32 16 kHz arrays (pass `soundfile` data, not a path) when using metadata options; names go in `voice/names.txt`.
- Whisper moves words across sentence boundaries; use the aligned `words_by_line.txt`, and fix subtitle spellings in `subfix.js`.
- `rgba()/glow()` need 6-digit hex (`#fff` → NaN colour).
- Regex lookbehinds must be fixed width (Python `re`): use alternated lookbehinds.
- Bulk block-replace edits can duplicate tokens (`badge(c,  badge(c,`) → run `node --check` on every JS file after edits.
- Mix: −14 LUFS / −1 dBFS true peak; build the mix independently of the frames.
- Render ~20 fps with 8 workers; do the quality gate on stills first, do not iterate on the full render.

## Visual patterns the Critic keeps failing (check before asking for an audit)
Text outside the camera view; anchors not aligned in match cuts; characters under 45 % or over 65 % of frame; props floating (no ground contact); empty hold > 4 s (give a drift, a blink or a prop reaction); named-on-screen object with no push; two characters with the same silhouette; flat lighting on night scenes (add `pool`/`cone`/`glow`); headline text over busy detail.

## Improve every generation
After each film: add what failed to `design-bible.md` generation log, move generally useful sets/props/rig features into `scaffold/web`, and update this file.
