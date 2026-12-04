#!/usr/bin/env bash
# Claude Code Stop hook: test kırmızıysa exit 2 ile Claude'u işe döndürür.
GIRDI="$(cat)"
# Döngü koruması: hook zaten bir kez blokladıysa tekrar bloklama.
if printf '%s' "$GIRDI" | grep -q '"stop_hook_active"[[:space:]]*:[[:space:]]*true'; then exit 0; fi
KOK="$(cd "$(dirname "$0")/../.." && pwd)"
CIKTI="$(bash "$KOK/kontrol.sh" hizli 2>&1)" && exit 0
# Bağlam şişmesin diye yalnız hata satırları ve ilk 20 satır.
printf '%s\n' "$CIKTI" | grep -v '^== ' | head -n 20 >&2
exit 2
