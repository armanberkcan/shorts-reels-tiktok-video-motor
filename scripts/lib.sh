# sourced by every script: local ffmpeg on PATH, python command, no-delete helper
H="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
export PATH="$H/../tools/ffmpeg/bin:$PATH"
command -v ffmpeg >/dev/null && command -v ffprobe >/dev/null || { echo "HATA: ffmpeg/ffprobe bulunamadı: tools/ffmpeg/bin/ altına koy ya da PATH'e ekle (README Kurulum 3)" >&2; exit 1; }
PY=$(command -v python || command -v python3)  # Windows: "python3" is a Store stub, prefer python
# eski <dir> <file...>: move existing files into <dir>/_eski (numbered backups, never deletes)
eski(){ local d=$1; shift; local f; for f in "$@"; do [ -e "$f" ] && mkdir -p "$d/_eski" && mv --backup=numbered "$f" "$d/_eski/"; done; return 0; }
