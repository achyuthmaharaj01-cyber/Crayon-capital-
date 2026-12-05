#!/usr/bin/env bash
# Start a new Crayon-style film: scripts/new_video.sh <project_dir> [voiceover.(mp3|wav)] [script.(pdf|txt)]
# Copies the engine scaffold, drops in the voiceover and script, and prints the next steps.
set -euo pipefail
SK="$(cd "$(dirname "$0")/.." && pwd)"; DEST="${1:?usage: new_video.sh <project_dir> [voiceover] [script]}"
[ -e "$DEST" ] && { echo "$DEST exists: refusing to overwrite"; exit 1; }
mkdir -p "$DEST"; cp -r "$SK/scaffold/." "$DEST/"; cp "$SK/references/critic-rubric.md" "$DEST/CRITIC_RUBRIC.md"; cp "$SK/references/team-brief-template.md" "$DEST/TEAM.md"; cp "$SK/references/storyboard-format.md" "$DEST/STORYBOARD_FORMAT.md"
mkdir -p "$DEST/critique" "$DEST/out" "$DEST/build"
if [ -n "${2:-}" ]; then ffmpeg -v error -y -i "$2" -ac 1 -ar 24000 "$DEST/voice/narration.wav"; cp "$2" "$DEST/voice/voiceover.${2##*.}"; fi
if [ -n "${3:-}" ]; then case "$3" in *.pdf) pdftotext -layout "$3" "$DEST/script_raw.txt"; cp "$3" "$DEST/script.pdf";; *) cp "$3" "$DEST/script_raw.txt";; esac; fi
cat <<MSG
Created $DEST. Next (from $DEST):
  1. python3 voice/transcribe.py      # whisper word times (put names in voice/names.txt first)
  2. python3 align.py && python3 build_data.py   # S001.. sentences -> voice/lines.json, web/data.js; read voice/lines.txt
  3. Brief the Director (references/team-roles.md) -> STORYBOARD.md; then build cast, sets, acts; Critic audits each act
  4. node contact.js /tmp/x ; node strips.js /tmp/y ; ./tile.sh /tmp/x /tmp/sheet   # quality gate stills
  5. sound/fetch.sh ; ./run_render.sh (as a managed background task) ; ./make_video.sh with SKIP_RENDER=1
MSG
