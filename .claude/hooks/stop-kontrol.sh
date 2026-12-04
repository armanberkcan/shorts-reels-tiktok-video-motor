#!/usr/bin/env bash
# Claude Code Stop hook: test kırmızıysa exit 2 ile Claude'u işe döndürür.
# Yalnız motor dosyaları (scripts, assets, tests, kontrol.sh) son yeşil koşudan beri değiştiyse çalışır; node/python yoksa sessiz geçer.
GIRDI="$(cat)"
# Döngü koruması: hook zaten bir kez blokladıysa tekrar bloklama.
if printf '%s' "$GIRDI" | grep -q '"stop_hook_active"[[:space:]]*:[[:space:]]*true'; then exit 0; fi
KOK="$(cd "$(dirname "$0")/../.." && pwd)"
command -v node >/dev/null && { command -v python >/dev/null || command -v python3 >/dev/null; } || exit 0
cd "$KOK" || exit 0
Y=(scripts assets tests kontrol.sh)
# İzlenen dosyaların içerik özeti: HEAD + commit'lenmemiş fark + izlenmeyen yeni dosyalar.
OZET="$({ git rev-parse HEAD; git diff HEAD -- "${Y[@]}"; git ls-files -o --exclude-standard -- "${Y[@]}" | while IFS= read -r f; do echo "$f"; cat "$f"; done; } 2>/dev/null | git hash-object --stdin)"
DAMGA="$(git rev-parse --git-dir 2>/dev/null)/stop-kontrol.ozet"
[ -n "$OZET" ] && [ "$(cat "$DAMGA" 2>/dev/null)" = "$OZET" ] && exit 0
CIKTI="$(bash "$KOK/kontrol.sh" hizli 2>&1)" && { [ -n "$OZET" ] && printf '%s' "$OZET" > "$DAMGA"; exit 0; }
# Bağlam şişmesin diye yalnız hata satırları ve ilk 20 satır.
printf '%s\n' "$CIKTI" | grep -v '^== ' | head -n 20 >&2
exit 2
