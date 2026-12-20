# Shorts/Reels/TikTok Video Motor

[English](README.md) | Türkçe

[![License: MIT](https://img.shields.io/github/license/armanberkcan/shorts-reels-tiktok-video-motor)](LICENSE)
[![Release](https://img.shields.io/github/v/release/armanberkcan/shorts-reels-tiktok-video-motor)](https://github.com/armanberkcan/shorts-reels-tiktok-video-motor/releases)

<img src="assets/demo.gif" width="270" alt="Demo: motorla üretilmiş örnek Reels videosundan 9 saniyelik kesit">

1080x1920 kısa video (Instagram Reels / YouTube Shorts / TikTok) motoru: sorular → `cfg.js` + seslendirme → HTML sahneler → MP4.
Claude Code skill'i (`/reels-sorulu`) önce konu, amaç, kitle, platform, ton, kanca, CTA ve sesi sorar; motor bu seçime göre çalışır.

## Kurulum
1. Gerekenler: Node.js, Python 3, Google Chrome, Git (Windows'ta Git Bash), [Claude Code](https://claude.com/claude-code), [gitleaks](https://github.com/gitleaks/gitleaks) (PATH'te ya da `GITLEAKS=<yol>`; `kontrol.sh` ve pre-commit kullanır).
2. `npm ci` (yalnız `playwright-core`; tarayıcı indirmez, kurulu Chrome'u kullanır).
3. ffmpeg: `tools/ffmpeg/bin/` altında ya da PATH'te `ffmpeg` ve `ffprobe` olmalı (Windows: gyan.dev "essentials" arşivini `tools/ffmpeg/` olarak aç); yoksa betikler açık mesajla durur.
   - Yazı tipi (isteğe bağlı): [Poppins](https://fonts.google.com/specimen/Poppins) (SIL OFL 1.1) sisteme kurulursa kullanılır, yoksa Inter / sans-serif. Görsel regresyon referansları (`tests/golden`) Poppins'siz üretildi; Poppins kuruluysa farkı referans hatası sayma.
4. Skill'i bağla (kopya değil; motor kökünü bağın gerçek yolundan bulur):
   - Windows: `mklink /J "%USERPROFILE%\.claude\skills\reels-sorulu" "<depo>\skills\reels-sorulu"`
   - macOS/Linux: `ln -s "<depo>/skills/reels-sorulu" ~/.claude/skills/reels-sorulu`
5. Claude Code'da `/reels-sorulu` yaz. Skill yalnız elle çağrılınca çalışır (`disable-model-invocation`).

## Ses ve anahtarlar
- Motor hiçbir API anahtarı okumaz. Seslendirme için Claude'a **kendi** ElevenLabs bağlayıcınızı bağlayın (kredi sizin hesabınızdan) ya da kendi MP3'ünüzü video dizinine koyun.
- Anahtar, ses kimliği, marka adı depoya girmez (`.gitignore`). Kişisel ayarlar yalnız yerel dosya/ortam değişkeni:
  `marka.ad` / `REELS_MARKA` (kapak rozet adı), `seriler.local.json` / `REELS_SERILER` (`{"klasör": "rozet"}`).

## Kullanım (elle)
```bash
python scripts/brief.py <dizin>/brief.json   # cevaplar -> cfg alanları, süre, senaryo bütçesi
bash scripts/reels.sh -k <dizin>              # kontrol görseli sheet.jpg
bash scripts/reels.sh <dizin>                 # final.mp4
bash scripts/kapak.sh <dizin>                 # kapak.jpg (metin: instagram.md "## Kapak metni")
```
- Platform: cfg `platform:'reels'|'shorts'|'tiktok'` → altyazı yeri, sahne katmanı altyazının üstüne sığacak kadar küçülür; güvenli alt sınırı aşan ya da altyazıyla 0,3 sn+ çakışan öğe **hata** (render durur), süre sınırı uyarı (`assets/platformlar.json`).
  Platform değerleri reklam rehberi ve sektör kaynaklarına dayanır; organik video için resmi piksel değeri yayımlanmıyor. Kaynaklar: [Meta Reels reklamları](https://developers.facebook.com/documentation/ads-commerce/marketing-api/creative/reels-ads) (alt %35), [YouTube Shorts süresi](https://support.google.com/youtube/answer/15424877?hl=en) (3 dk), [Google güvenli alan şablonu](https://services.google.com/fh/files/misc/universalsafezones-youtube.pdf), [TikTok TopView](https://ads.tiktok.com/help/article/tiktok-reservation-topview?lang=en), [Socialync TikTok](https://www.socialync.io/tools/safe-zones/tiktok) (sektör). Belirsiz değerler dosyada `shortcut:` notuyla işaretli.
- Dil: cfg `dil:'tr'|'en'` (varsayılan `tr`).
- Tema: cfg `tema:'haber'|'neon'|'sade'` (`assets/themes/`). Öncelik: motor varsayılanı < tema < cfg `theme:{...}`.
- 3B sahne (isteğe bağlı): Three.js tabanlı tür kullanan videoya three.js kendiliğinden gömülür ve WebGL ekran kartsız (SwiftShader) çizilir; kullanmayan için ek kurulum yok. Sözleşme: `references/sahneler.md` "3B sahne türü".
- Ayrıntı: `skills/reels-sorulu/references/`. Örnekler: `examples/`.

## Katkı ve kontrol
- Katkı akışı: [CONTRIBUTING.tr.md](CONTRIBUTING.tr.md); yeni sahne türü: [KATKI.md](KATKI.md).
- Güvenlik bildirimi: [SECURITY.md](SECURITY.md) (özel açık bildirimi).
- Kontrol: `bash kontrol.sh` (Windows: `Kontrol.bat`): testler, görsel regresyon, sözdizimi, `.bat` güvenlik satırı, gitleaks, npm audit.

## Lisans
MIT ([LICENSE](LICENSE)). Uyarlanan tema token'ları Apache-2.0: [NOTICE](NOTICE).
