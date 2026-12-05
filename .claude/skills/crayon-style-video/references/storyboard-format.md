# Storyboard format (what the Director writes: STORYBOARD.md)

Target: one row per ~3–6 s shot (median ~3.5 s, none over ~7.5 s without internal camera moves). A 12-minute film is ~200 shots, 25–30 reusable sets, ~20 recurring characters.

## Sections
**A. VISION**: tone, pacing per act, 5–8 **recurring motifs** (a prop with states, a silhouette used for match cuts, a clock, a deadpan character, a paper trail, callbacks), a **colour script** per act, and the **hedge system** (how reported / disputed / unconfirmed / imagined claims look; see the bible §11.1).
**B. CAST** (era-accurate): one row per recurring character: id, who, **silhouette key** (hat / hair / glasses / coat), fill colours (hex), face/hair, personality, acting note. Mark claims that are hedged in the script. Jeff-style living journalists are never drawn.
**C. SETS** (reusable, with variants): id, description and key props, light sources, variants, anchors (shapes a match/push will use).
**D. SHOT LIST**, one table per act, columns:
`key | start cue | sentences | set | cast in frame | action beats (Sxxx 'word' → what happens) | camera intent | on-screen text | out transition | notes`
Every second 0 → duration is covered, each shot starts where the previous one's start cue lands, every shot starts inside its act's time range, ★ marks a visual joke or striking image (at least one per ~15 s).
**E. RISKS**: hard-to-draw things and how to simplify them in this flat style.

## Cue notation
`Sxxx 'word'` = `cue('Sxxx','word')`; `'word'#2` = second occurrence = `cue('Sxxx','word',1)`. Whisper spellings only (normalised a–z0–9). List the quirks found in `voice/words_by_line.txt` at the top: misheard names, numbers (`20` for "twenty"), words spoken at the start of the next sentence, sentences where a word is missing. Never cue on a short word unless it is unique in the sentence. Verify every start cue resolves (a throwaway script with the same rule as `cue()` in film.js), starts increase, and no two whips run back to back more than twice.

## Transitions per shot (`out`)
`push` (through a window/door/frame: give the window's rectangle), `match` (give anchor A and anchor B as `[x, y, size]` plus the screen `size`), `whip` (± direction), `dissolve` (time skips, sepia in/out, d), `irisEnd` on the last shot. Short shots (≤ 2 s) use d ≤ 0.45.
