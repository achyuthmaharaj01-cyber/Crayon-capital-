#!/usr/bin/env bash
# Keeps restarting the resumable renderer until every frame exists.
# Run it as a MANAGED BACKGROUND TASK (Bash run_in_background): detached shell processes die when the turn ends.
cd "$(dirname "$0")"; mkdir -p build
EXPECTED=$(python3 -c "import json,math;print(math.ceil(json.load(open('voice/lines.json'))['duration']*60))")
while true; do
  node render.js "${WORKERS:-8}" >> build/render.log 2>&1
  N=$(ls build/frames | grep -c '^f.*jpg$')
  [ "$N" -ge "$EXPECTED" ] && break
  sleep 3
done
echo ALLDONE >> build/render.log
