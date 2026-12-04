#!/bin/bash
# usage: render.sh <video-dir> <duration-seconds> <out-name.mp4>
# Films <video-dir>/index.html in 5 parallel chunks at 30 fps and joins them (no re-encode).
source "$(dirname "$0")/lib.sh"; d=$1; dur=$2; n=5
cd "$d" || exit 1; shopt -s nullglob; eski . sc*.mp4 "$3"
for i in $(seq 0 $((n-1))); do s=$(awk "BEGIN{print int($dur*$i/$n*30+.5)/30}"); e=$(awk "BEGIN{print int($dur*($i+1)/$n*30+.5)/30}"); node "$H/film.js" . render $s $e "sc$i.mp4" & done; wait
for i in $(seq 0 $((n-1))); do [ -f "sc$i.mp4" ] || { echo "parca eksik: sc$i.mp4" >&2; exit 1; }; echo "file sc$i.mp4"; done > list.txt
ffmpeg -y -loglevel error -f concat -i list.txt -c copy "$3" && ffprobe -v error -show_entries format=duration -of csv=p=0 "$3"
