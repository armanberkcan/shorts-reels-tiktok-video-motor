#!/bin/bash
# usage: kapak.sh <video-dir> [<video-dir>...]  -> <video-dir>/kapak.jpg (1080x1920 JPEG, still Reels cover)
# Text: instagram.md "## Kapak metni" (missing -> error). Badge = "<brand> · <series>" (brand: REELS_MARKA or git-ignored marka.ad; series: REELS_SERILER or git-ignored seriler.local.json; missing parts dropped, none -> no badge). Look = the video's
# cfg theme. Needs index.html + words.js from reels.sh (-k is enough). Old kapak.jpg -> _eski only after the new one worked.
source "$(dirname "$0")/lib.sh"
[ $# -gt 0 ] || { sed -n '2,4p' "$0"; exit 2; }
fail=0
for d in "$@"; do
  if [ ! -f "$d/index.html" ] || [ ! -f "$d/words.js" ]; then echo "HATA: $d/index.html veya words.js yok (önce reels.sh -k)" >&2; fail=1; continue; fi
  if node "$H/film.js" "$d" kapak "$d/kapak.part.jpg"; then eski "$d" "$d/kapak.jpg"; mv "$d/kapak.part.jpg" "$d/kapak.jpg"; echo "$d/kapak.jpg"
  else echo "!! HATA: $d" >&2; fail=1; fi
done
exit $fail
