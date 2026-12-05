# Crayon Capital

This repo makes **Crayon Capital style animated videos**: flat 2D code-drawn "egg-people" cartoons, muted lamp-lit sets, handwritten captions, 60 fps motion-blurred camera, push/match/whip/dissolve transitions, never a hard cut.

**Whenever the user asks for a video, animation, explainer or documentary (especially from a script, voiceover or PDF), use the `crayon-style-video` skill** (`.claude/skills/crayon-style-video/SKILL.md`) and follow its studio workflow: Director agent (storyboard) + strict Critic agent (audits every act) + you as producer. Bootstrap with:

```bash
bash .claude/skills/crayon-style-video/scripts/new_video.sh <project_dir> [voiceover.mp3] [script.pdf|txt]
```

Non-negotiable rules (details in the skill's `references/lessons-learned.md`):
- No hard cuts, split screens or inset panels. Only push / match / whip / dissolve transitions, keyed to spoken words.
- When the script names something already in frame, push the camera onto it in the same shot.
- Teeth stay inside the mouth (clip + 4 gap-centred lines). 60 fps, 180° shutter blur. Characters 45–60% of frame height.
- Never change a supplied voiceover. Render as a managed background task; never overwrite an earlier output.

Reference films: `crayon_style/` (Tulip Mania) and `cia/` (12:43 documentary). Canonical bible: `crayon_style/DESIGN_BIBLE.md` (copy kept in the skill's `references/design-bible.md`; keep both in sync).
