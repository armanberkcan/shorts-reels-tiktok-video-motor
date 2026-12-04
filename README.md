# reels-motor

1080x1920 kısa video (Reels/TikTok) motoru: `cfg.js` + seslendirme -> HTML sahneler -> MP4.

- Katkı akışı ve kurulum: [CONTRIBUTING.md](CONTRIBUTING.md)
- Yeni animasyon bölümü (sahne türü) eklemek: [KATKI.md](KATKI.md)
- Kullanım (skill): `skills/reels-video-maker/SKILL.md`
- Tema: cfg'de tek alan `tema:'haber'|'neon'|'sade'` (dosyalar `assets/themes/`, yoksa bugünkü varsayılan görünüm). Öncelik: motor varsayılanı < tema < cfg `theme:{...}`. Token listesi `assets/engine.html` `:root`; yeni tema = `assets/themes/<ad>.js` (`THEMES.<ad>={...}`, 18 HyperFrames token'ı zorunlu, `tests/test_tema.py` denetler). Telif: [NOTICE](NOTICE)
- Üst ilerleme çubuğu varsayılan kapalı; gerekirse cfg `bar:true`.
- Kapak: `bash scripts/kapak.sh <video-dir>` -> `kapak.jpg` (1080x1920 sabit kare; metin `instagram.md` "## Kapak metni", rozet = "<marka> · <seri>" (seri eşlemesi film.js `SERI`; kişisel seriler depo kökünde git'e girmeyen `seriler.local.json` dosyasına `{"klasör": "rozet"}` ya da `REELS_SERILER` ile verilen yola eklenir; eksik parça düşer, ikisi de yoksa rozet yok), görünüm = videonun teması; metin x 90-990, y 420-1500 güvenli bölgede; önce `reels.sh -k`). İsteğe bağlı marka robotu: şeffaf PNG yolu `REELS_ROBOT` ortam değişkeninde ya da depo kökünde git'e girmeyen `marka.yol` dosyasında (tek satır); yoksa robotsuz. Görsel depoya konmaz
- Kapak marka adı (isteğe bağlı, kişisel): depo kökünde `marka.ad` dosyasına tek satır hesap adınızı yazın (`echo Hesap Adim > marka.ad`) ya da `REELS_MARKA` ortam değişkenini verin. Dosya git'e girmez (.gitignore); yoksa rozette marka adı çıkmaz.
- Kontrol: `bash kontrol.sh` (Windows: `Kontrol.bat`)

- Lisans: MIT ([LICENSE](LICENSE)); uyarlanan tema token'ları Apache-2.0 ([NOTICE](NOTICE)).
