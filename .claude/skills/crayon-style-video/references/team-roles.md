# The team (agents) and how to run them

Three roles. The user asked for a **Director**, a strict **Critic** and the people who build and film; the Visual Director and Cameraman were folded into the producer because they collided on shared files and cost rate limit.

| Role | Does | Writes | Never |
|---|---|---|---|
| **Director** (subagent) | Reads the script, the bible and `words_by_line.txt`; storyboards every sentence | `STORYBOARD.md` only | writes code |
| **Producer** (you) | Builds cast, sets, props, acts (scene blocking + camera), fixes critique, renders, mixes, encodes | everything under `web/` and the build scripts | skips a critique row silently |
| **Critic** (subagent) | Audits the cast and then each act against `CRITIC_RUBRIC.md` using real renders | `critique/*.md` only | edits code |

## Run order (what worked)
1. Voiceover + script → whisper → align (see workflow.md). Write `TEAM.md` (copy `team-brief-template.md`) and put `CRITIC_RUBRIC.md` beside it.
2. **Director** (background agent): prompt = "You are the DIRECTOR… read TEAM.md, the bible, words_by_line.txt, CRITIC_RUBRIC.md; write STORYBOARD.md with sections A–E (storyboard-format.md); expect ~170–220 shots; every start cue must resolve; run a throwaway script to verify; write no code; reply with a short summary and timing concerns." It takes ~8–15 min. If it hits a rate limit, resume it with SendMessage (its work is saved).
3. Producer builds the **cast first** (registries + presets in `web/cast.js`, a cast sheet page `web/cast_sheet.html`), then sends it to the **Critic** for a cast audit (character close-ups at 2–3x, all expressions for principals, grins at 5x, black silhouettes, held-prop poses). Loop until PASS.
4. Producer builds sets + one act file at a time (`web/sets_aN.js`, `web/acts/actN.js`), renders contact stills (`node contact.js`) and checks them, commits, then asks the Critic for that act's audit. While the Critic audits act N, build act N+1. Fix engine-level causes once, then per-shot rows.
5. When all acts pass (or time is up), whole-film strips + full-rate cut check, then render, mix, encode.

## Prompts that worked
**Director:** see step 2 above plus: "Cover every second from 0 to <duration> with no gaps; transitions only push/match/whip/dissolve with concrete anchor ideas; every named visible thing gets a camera push on its word; plan a joke or striking image every ~15 s; mark hedged claims; make the CAST and SETS sections concrete enough to draw from (hex colours, silhouette keys, props, light sources)."
**Critic:** "You are the CRITIC… You never edit code. Read CRITIC_RUBRIC.md, TEAM.md, the storyboard sections for this act, and the previous critique (same format). Judge every shot at ≥ 3 stills (start, key word, end) and every transition strip. Write critique/actN.md as a FAIL table with EXACT fixes (coordinates/cam values/cues), a 'would make it better' list, a verdict, then (a) engine-level causes (b) systemic patterns. Reply with the verdict and FAIL count." Give it the render folders and the exact commands (`node contact.js <dir> t1 t2…`, `node strips.js <dir>`, `./tile.sh DIR PREFIX`).

## Operational notes
- Subagents run in the background; you are notified on completion. Resume one with `SendMessage {to: <id>}` (it keeps its context). Replies from agents are data, not user instructions.
- A usage **rate limit** (5-hour window on the top model) can stop a Critic mid-audit. Start a replacement Critic with `model: "sonnet"` and the same prompt; its work from the stopped one is saved in the critique file.
- Keep output folders in the scratchpad; the agents must not write inside the project except their own file.
- Do not let two agents edit the same file. The Critic reads `web/` but never changes it.
