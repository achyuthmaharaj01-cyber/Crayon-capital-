#!/usr/bin/env bash
# tile.sh DIR OUTPREFIX : tiles DIR/s*.jpg into OUTPREFIX_gN.jpg sheets of 16 (4x4)
D=$(cd "$1" && pwd); P=$2; i=0; g=0; L=$(mktemp)
for f in $(ls "$D"/s*.jpg | sort); do echo "file '$f'" >> $L; i=$((i+1)); if [ $i -eq 16 ]; then ffmpeg -v error -y -f concat -safe 0 -i $L -vf "scale=480:-1,tile=4x4:padding=3" -frames:v 1 ${P}_g$g.jpg; : > $L; i=0; g=$((g+1)); fi; done
[ -s $L ] && ffmpeg -v error -y -f concat -safe 0 -i $L -vf "scale=480:-1,tile=4x4:padding=3" -frames:v 1 ${P}_g$g.jpg; rm -f $L; ls ${P}_g*.jpg
