---
name: reels-video-maker
description: Instagram Reels / TikTok / Shorts için 20-40 saniyelik, dikey (1080x1920), seslendirmeli ve kelime kelime senkron animasyonlu bilgi videosu üretir. Kullanıcı "reels yap", "kısa video yap", "haber/bilgi videosu", "seslendirmeli animasyon video" dediğinde kullan.
---

# Reels video üretimi

Kaynaklı senaryo → ElevenLabs sesi → sese kelime kelime oturan HTML animasyonu (`assets/engine.html` çekirdek + `assets/scenes/<tur>.js`, saf `render(t)`; Playwright kare çeker, ffmpeg birleştirir) → tek MP4.

**Motor kökü (`$M`):** bu klasörün iki üstü; junction ile kuruluysa gerçek yol: `M="$(cd -P "<bu klasör>/../.." && pwd)"`. Aşağıdaki yollar `$M`'e göredir.

**Ayrıntı gerekince oku (her işte değil):** `references/cfg-sema.md` (cfg.js, zaman anahtarları), `references/sahneler.md` (sahne türleri, alanlar, ikonlar, yeni tür ekleme), `references/sorun-giderme.md` (probe hata/uyarıları, dosya erişimi, ses hataları, `_eski/`). Örnekler: `$M/examples/` (robot, dolandiricilik, doktor, meslek); en yakınını kopyala.

## İş akışı
1. **Araştır.** Yalnız kaynakta gördüğün rakam/iddia; şirket iddiası "şirkete göre". Kaynakları listele.
2. **Senaryo** (`script.txt`): 3 sn kanca → 2-3 bilgi bloğu → soruyla biten çağrı. ≈17 karakter = 1 sn; 40 sn'yi geçme. Tonlama etiketi (`[excited] [curious] [surprised] [dramatically] [warmly] [nervous]`) sonraki etikete kadar geçerli; her cümleye koyma. Sayıları yazıldığı gibi bırak; vurgu için tek kelime BÜYÜK.
3. **Ses.** ElevenLabs bağlayıcısı: `creative_list_voices` → `creative_generate_speech` (`eleven_v4`, `generations_count: 1`, önce `estimate_only`). "Free generations are busy" → aynı turda tekrar deneme.
4. **Kelime zamanı.** MP3'ü dizine koy (`voice*.mp3`); hat `align.py` ile hizalar. Bağlayıcıdan geldiyse `creative_transcribe_audio` → `words.json` (`[{text,start,end}]`).
5. **Sahneler** (`cfg.js`): şema `references/cfg-sema.md`, türler `references/sahneler.md`.
   **Tema:** yalnız adı seç, `const CFG={tema:'neon',...}`: `haber` (ciddi haber, lacivert-kırmızı, serif), `neon` (teknoloji, ışıltılı, hızlı), `sade` (minimal, düz grafit, tek mavi). Konu tonuna uymuyorsa alanı yazma (varsayılan mor-neon görünüm). Token değeri yazma; tek renk gerekiyorsa `theme:{...}` override.
6. **Tek komut** (dizinde `cfg.js`, `script.txt`, tek MP3):
   ```bash
   bash "$M/scripts/reels.sh" -k <dizin>...   # yalnız kontrol görseli: <dizin>/sheet.jpg
   bash "$M/scripts/reels.sh" <dizin>...      # tam hat: sessiz.mp4 + final.mp4 (≈30 sn/video)
   ```
   MP3 yoksa tahmini zamanlama kullanılır, render yapılmaz. Önce `-k` ile resme bak (taşma, çakışma, boş sahne); probe `sigmiyor:`/hata verirse o dizinde durur, `UYARI:` satırlarını düzelt (bkz. sorun-giderme).
   Tam hat sonunda `metrikler/uretim.csv`'ye token satırı yazılır (yalnız sayı; takma ad: `git config reels.takmaad <ad>`); özet: `python "$M/scripts/metrik.py" rapor`. Ölçüm doğru olsun diye `reels.sh`'e video dizinini değişkenle değil, açık yolla ver.
7. **Dosya güvenliği.** Betikler silmez; üzerine yazılan dosyalar dizindeki `_eski/` klasörüne taşınır.
8. **Teslim.** Tonlamayı ve özel ad telaffuzunu kullanıcıya kontrol ettir.
9. **Ders çıkar.** İş sırasında bir sorun yaşayıp çözdüysen `$M/DERSLER.md`'ye bir satır gözlem yaz; motorun eksiği ise `$M/IYILESTIRME.md` "Açık" altına. Talimat değil gözlem yaz (ne oldu, ne işe yaradı); kişisel bilgi, yerel yol, anahtar yazma. Sorun yoksa yazma.

## Kalite kontrol
- Süre 20-40 sn; ilk 3 sn kanca; son sahne soru.
- Ekrandaki her rakam senaryo ve kaynakla aynı; temsili öğeleri kullanıcıya belirt.
- Karelerde taşma/çakışma yok, metin güvenli alanda.
- Video süresi = ses + 0,5 sn (son satır `sure:`); probe `UYARI:` kalmadı.
