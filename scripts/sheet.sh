#!/bin/bash
# usage: sheet.sh <video-dir> [t1,t2,...]  -> <video-dir>/sheet.jpg (frames in a grid of up to 5 per row)
# without times: one frame 0.3 s before each scene ends (the fullest moment of every scene)
source "$(dirname "$0")/lib.sh"; d=$1
shopt -s nullglob; eski "$d" "$d"/shot_*.jpg
n=$(node "$H/film.js" "$d" shots "${2:-ends}") || exit 1
eski "$d" "$d/sheet.jpg"  # only after the shots worked: a failed run keeps the old sheet
ins=(); lay=(); r=$(( (n+4)/5 )); c=$(( (n+r-1)/r ))  # <=5 per row, rows filled evenly: 5 -> 1x5, 6 -> 2x3, 8 -> 2x4
for ((i=0;i<n;i++)); do ins+=(-i "$d/shot_$i.jpg"); lay+=("$((i%c*360))_$((i/c*640))"); done
if [ "$n" -eq 1 ]; then f="scale=360:640"; else f="$(for ((i=0;i<n;i++)); do printf '[%d]scale=360:640[v%d];' $i $i; done)$(for ((i=0;i<n;i++)); do printf '[v%d]' $i; done)xstack=inputs=$n:layout=$(IFS='|'; echo "${lay[*]}"):fill=black"; fi
ffmpeg -y -loglevel error "${ins[@]}" -filter_complex "$f" -frames:v 1 "$d/sheet.jpg" && echo "$d/sheet.jpg"
