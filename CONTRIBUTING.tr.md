# Katkı akışı

1. **İş al.** `IYILESTIRME.md` "Açık" altındaki maddenin başına takma adını yaz (`- [ad] (tarih, video) sorun — çözüm`) ve bunu tek başına commit'le; adı olan maddeye başkası başlamaz.
2. **Dal aç.** `git switch -c <ad>/<kisa-konu>`; `main`'e doğrudan commit yok.
3. **Değiştir.** En küçük eksiksiz değişiklik. Yeni sahne türü `assets/scenes/<tur>.js`: adımlar ve kurallar [KATKI.md](KATKI.md); başka türün dosyasına dokunma.
4. **Test.** `bash kontrol.sh` (Windows: `Kontrol.bat`) yeşil olmalı: birim testler, görsel regresyon (`tests/test_golden.py`), sözdizimi, `.bat` güvenlik satırı, gitleaks, npm audit.
   - Claude Code Stop hook'u (`.claude/hooks/stop-kontrol.sh`) `kontrol.sh hizli` çalıştırır, yalnız `scripts/`, `assets/`, `tests/` ya da `kontrol.sh` son yeşil koşudan beri değiştiyse; değişiklik yoksa ya da node/python yoksa atlar. Kırmızıysa Claude işe döner.
   - Görsel fark bilerek yapıldıysa `tests/_golden_out/<örnek>/diff_*.png`'ye bak, sonra `python tests/test_golden.py --guncelle` ve yeni referansları aynı commit'e koy; commit mesajında nedenini yaz.
   - Referanslar Chrome sürümüne ve yazı tiplerine bağlıdır. Senin makinende değişiklik yapmadan da fark çıkıyorsa referansı güncelleme; sahibine bildir.
5. **Değişiklik isteği.** Dalı paylaş, açıklamada ne değişti, neden, test çıktısının son satırı (`SONUÇ: TAMAM`) olsun.
6. **Onay.** Depo sahibi inceler ve birleştirir. Biten maddeyi `IYILESTIRME.md`'den sil.

## Özel onay gerekenler
`.githooks/`, `.claude/` (hook'lar, ayarlar), `kontrol.sh`, `Kontrol.bat` ve `scripts/` altındaki betikler makinede komut çalıştırır. Bunlardaki her değişiklik, birleştirilmeden önce **depo sahibinin açık onayından** geçer: ağ erişimi, dosya silme, depo dışına yazma ya da gizli bilgi okuma eklenmez.

## Depoya girmeyecekler
Video içerikleri (senaryo, ses, render), API anahtarları, ses seçimleri, kişisel notlar, `node_modules/`, `tools/` (`.gitignore`'a bak).

## Kurulum (yeni makine)
`npm ci` (playwright-core; Chrome kurulu olmalı), ffmpeg essentials'ı `tools/ffmpeg/` altına aç, `git config core.hooksPath .githooks`, gitleaks PATH'te olsun (ya da `GITLEAKS=<yol>`). Yazı tipi: README Kurulum 3. Skill: `skills/reels-sorulu` klasörünü `~/.claude/skills/reels-sorulu`'e junction/sembolik bağla (Windows: `mklink /J`).
