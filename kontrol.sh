#!/usr/bin/env bash
# Yerel doğrulama. bash kontrol.sh -> test + sözdizimi + gitleaks + npm audit; bash kontrol.sh hizli -> yalnız test + sözdizimi (Stop hook)
cd "$(dirname "$0")" || exit 1
GITLEAKS="${GITLEAKS:-$(command -v gitleaks)}"  # PATH, or GITLEAKS=<path>
HATA=0
adim() { echo "== $1"; }
bas() { echo "!! $1 BAŞARISIZ"; HATA=1; }
PY="$(command -v python || command -v python3)"

adim "test (birim + görsel regresyon tests/golden)"
for t in tests/test_*.py; do "$PY" "$t" || bas "$t"; done

adim "sözdizimi (bash -n, node --check, py_compile)"
for f in scripts/*.sh; do bash -n "$f" || bas "$f"; done
for f in scripts/*.js; do node --check "$f" || bas "$f"; done
"$PY" -m py_compile scripts/*.py || bas py_compile

adim ".bat: harici komut yerel klasörden çalışmasın (NoDefaultCurrentDirectoryInExePath)"
for f in *.bat; do grep -qi '^set "*NoDefaultCurrentDirectoryInExePath=1' "$f" || bas "$f (set NoDefaultCurrentDirectoryInExePath=1 yok)"; done

if [ "$1" != "hizli" ]; then
  adim "gitleaks (git geçmişi)"
  if [ -x "$GITLEAKS" ]; then "$GITLEAKS" git --redact --no-banner . || bas gitleaks
  else bas "gitleaks bulunamadı: PATH'e ekle ya da GITLEAKS=<yol> (README Kurulum)"; fi
  adim "npm audit (yalnız rapor)"
  npm audit --audit-level=high || bas "npm audit"
fi

[ "$HATA" = 0 ] && echo "SONUÇ: TAMAM" || echo "SONUÇ: HATA VAR"
exit "$HATA"
