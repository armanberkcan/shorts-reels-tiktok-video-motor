#!/bin/bash
# usage: reels.sh [-k] <video-dir> [<video-dir>...]
# Per dir: index.html <- engine, align voice MP3 -> words.json, gen.py real -> words.js, probe,
# control sheet (0.3 s before each scene end), render -> sessiz.mp4, mux -> final.mp4, duration check.
# -k: stop after the control sheet (check frames before the long render). No MP3: estimated timing, implies -k.
# Needs in each dir: cfg.js, script.txt, one *.mp3 (voice*.mp3 preferred if several).
source "$(dirname "$0")/lib.sh"
k=0; [ "$1" = "-k" ] && { k=1; shift; }
[ $# -gt 0 ] || { sed -n '2,6p' "$0"; exit 2; }
fail=0
for d in "$@"; do (
  set -e; d="$(cd "$d" && pwd)"; echo "== $d"; shopt -s nullglob
  [ -f "$d/cfg.js" ] && [ -f "$d/script.txt" ] || { echo "cfg.js / script.txt eksik" >&2; exit 1; }
  eski "$d" "$d/index.html"; "$PY" "$H/build.py" "$d/index.html"  # engine.html + assets/scenes/*.js -> one file
  m=("$d"/voice*.mp3); [ ${#m[@]} -eq 0 ] && m=("$d"/*.mp3)
  [ ${#m[@]} -gt 1 ] && { echo "birden cok MP3: ${m[*]}" >&2; exit 1; }
  kk=$k
  if [ ${#m[@]} -eq 1 ]; then eski "$d" "$d/words.json"; "$PY" "$H/align.py" "${m[0]}" "$d/script.txt" "$d/words.json"; "$PY" "$H/gen.py" "$d" real "$(ffprobe -v error -show_entries format=duration -of csv=p=0 "${m[0]}")"
  else echo "MP3 yok: tahmini zamanlama"; "$PY" "$H/gen.py" "$d" est; kk=1; fi
  node "$H/probe.js" "$d"
  bash "$H/sheet.sh" "$d"
  [ $kk -eq 1 ] && exit 0
  dur=$(grep -o 'DUR=[0-9.]*' "$d/words.js" | cut -d= -f2)
  bash "$H/render.sh" "$d" "$dur" sessiz.mp4 >/dev/null
  bash "$H/mux.sh" "$d/sessiz.mp4" "${m[0]}" "$d/final.mp4"
  echo "sure: hedef $dur / video $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$d/final.mp4") / ses $(ffprobe -v error -show_entries format=duration -of csv=p=0 "${m[0]}")"
)  # not "( ) ||": that would switch off set -e inside the subshell
  [ $? -eq 0 ] || { echo "!! HATA: $d" >&2; fail=1; }; done
exit $fail
