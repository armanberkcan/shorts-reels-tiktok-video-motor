#!/usr/bin/env bash
# Yerel doğrulama. bash kontrol.sh -> test + sözdizimi + gitleaks + npm audit; bash kontrol.sh hizli -> yalnız test + sözdizimi (Stop hook)
cd "$(dirname "$0")" || exit 1
GITLEAKS="${GITLEAKS:-$HOME/araclar/gitleaks/8.30.1/gitleaks.exe}"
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

if [ "$1" != "hizli" ]; then
  adim "gitleaks (git geçmişi)"
  if [ -x "$GITLEAKS" ]; then "$GITLEAKS" git --redact --no-banner . || bas gitleaks
  else bas "gitleaks (bulunamadı: $GITLEAKS)"; fi
  adim "npm audit (yalnız rapor)"
  npm audit --audit-level=high || bas "npm audit"
fi

[ "$HATA" = 0 ] && echo "SONUÇ: TAMAM" || echo "SONUÇ: HATA VAR"
exit "$HATA"
