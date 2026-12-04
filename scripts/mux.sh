#!/bin/bash
# usage: mux.sh <silent.mp4> <voice.mp3> <final.mp4>   (video copied, voice normalised to -14 LUFS)
source "$(dirname "$0")/lib.sh"
o=$3; eski "$(dirname "$o")" "$o"
ffmpeg -y -loglevel error -i "$1" -i "$2" -map 0:v -map 1:a -c:v copy -af "loudnorm=I=-14:TP=-1.5,apad" -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "${o%.mp4}.part.mp4" && mv "${o%.mp4}.part.mp4" "$o"
