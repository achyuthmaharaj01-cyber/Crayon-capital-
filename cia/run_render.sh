#!/usr/bin/env bash
# keeps restarting the resumable renderer until every frame exists
cd "$(dirname "$0")"
while true; do
  node render.js 8 >> build/render3.log 2>&1
  N=$(ls build/frames | grep -c '^f.*jpg$')
  [ "$N" -ge 45756 ] && break
  sleep 3
done
echo ALLDONE >> build/render3.log
