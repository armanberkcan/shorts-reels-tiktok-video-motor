# reels-motor

1080x1920 kısa video (Instagram Reels / YouTube Shorts / TikTok) motoru: sorular → `cfg.js` + seslendirme → HTML sahneler → MP4.
Claude Code skill'i (`/reels-sorulu`) önce konu, amaç, kitle, platform, ton, kanca, CTA ve sesi sorar; motor bu seçime göre çalışır.

## Kurulum
1. Gerekenler: Node.js, Python 3, Google Chrome, Git (Windows'ta Git Bash), [Claude Code](https://claude.com/claude-code).
2. `npm ci` (yalnız `playwright-core`; tarayıcı indirmez, kurulu Chrome'u kullanır).
3. ffmpeg: `tools/ffmpeg/bin/` altında `ffmpeg` ve `ffprobe` olmalı (Windows: gyan.dev "essentials" arşivini `tools/ffmpeg/` olarak aç).
4. Skill'i bağla (kopya değil; motor kökünü bağın gerçek yolundan bulur):
   - Windows: `mklink /J "%USERPROFILE%\.claude\skills\reels-sorulu" "<depo>\skills\reels-sorulu"`
   - macOS/Linux: `ln -s "<depo>/skills/reels-sorulu" ~/.claude/skills/reels-sorulu`
5. Claude Code'da `/reels-sorulu` yaz. Skill yalnız elle çağrılınca çalışır (`disable-model-invocation`).

## Ses ve anahtarlar
- Motor hiçbir API anahtarı okumaz. Seslendirme için Claude'a **kendi** ElevenLabs bağlayıcınızı bağlayın (kredi sizin hesabınızdan) ya da kendi MP3'ünüzü video dizinine koyun.
- Anahtar, ses kimliği, marka görseli depoya girmez (`.gitignore`). Kişisel ayarlar yalnız yerel dosya/ortam değişkeni:
  `marka.ad` / `REELS_MARKA` (kapak rozet adı), `marka.yol` / `REELS_ROBOT` (şeffaf PNG yolu), `seriler.local.json` / `REELS_SERILER` (`{"klasör": "rozet"}`).

## Kullanım (elle)
```bash
python scripts/brief.py <dizin>/brief.json   # cevaplar -> cfg alanları, süre, senaryo bütçesi
bash scripts/reels.sh -k <dizin>              # kontrol görseli sheet.jpg
bash scripts/reels.sh <dizin>                 # final.mp4
bash scripts/kapak.sh <dizin>                 # kapak.jpg (metin: instagram.md "## Kapak metni")
```
- Platform: cfg `platform:'reels'|'shorts'|'tiktok'` → altyazı yeri, güvenli alt sınır ve süre sınırı uyarısı (`assets/platformlar.json`; değerler yaklaşık, resmi ölçü değil).
- Dil: cfg `dil:'tr'|'en'` (varsayılan `tr`).
- Tema: cfg `tema:'haber'|'neon'|'sade'` (`assets/themes/`). Öncelik: motor varsayılanı < tema < cfg `theme:{...}`.
- Ayrıntı: `skills/reels-sorulu/references/`. Örnekler: `examples/`.

## Katkı ve kontrol
- Katkı akışı: [CONTRIBUTING.md](CONTRIBUTING.md); yeni sahne türü: [KATKI.md](KATKI.md).
- Kontrol: `bash kontrol.sh` (Windows: `Kontrol.bat`): testler, görsel regresyon, sözdizimi, gitleaks, npm audit.

## Lisans
MIT ([LICENSE](LICENSE)). Uyarlanan tema token'ları Apache-2.0: [NOTICE](NOTICE).
