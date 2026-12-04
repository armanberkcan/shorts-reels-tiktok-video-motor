---
name: reels-sorulu
description: Kullanıcıya kısa bir soru akışı (konu, amaç, kitle, platform, ton, kanca, CTA, ses) sorup cevaplara göre Instagram Reels / YouTube Shorts / TikTok için dikey (1080x1920), seslendirmeli, kelime kelime senkron animasyonlu bilgi videosu üretir. Kullanıcı /reels-sorulu yazınca çalışır.
disable-model-invocation: true
---

# Sorulu reels üretimi

Soru akışı → `brief.json` → kaynaklı senaryo → ses → sese kelime kelime oturan HTML animasyonu (`assets/engine.html` + `assets/scenes/<tur>.js`; Playwright kare çeker, ffmpeg birleştirir) → tek MP4.

**Motor kökü (`$M`):** bu klasörün iki üstü; junction/sembolik bağla kuruluysa önce bağı çöz, sonra çık: `M="$(cd -P "<bu klasör>" && cd ../.. && pwd)"` (`cd -P "<bu klasör>/../.."` bağı çözmeden `~/.claude`'a çıkar). Aşağıdaki yollar `$M`'e göredir.

**Ayrıntı gerekince oku:** `references/cfg-sema.md` (cfg.js, zaman anahtarları, platform, dil), `references/sahneler.md` (sahne türleri), `references/sorun-giderme.md`. Örnekler: `$M/examples/`.

## 0. Sor (her videoda, koddan önce)
Tek mesajda sor; kullanıcının isteğinde zaten olan cevabı tekrar sorma. 1-4 zorunlu; 5-7 için varsayılanı öner, onaylat.

| # | Soru | `brief.json` alanı | Seçenekler / varsayılan |
|---|------|--------------------|-------------------------|
| 1 | Konu ve tek ana mesaj ne? | `konu`, `mesaj` | serbest metin (kaynak/link varsa al) |
| 2 | Amaç ne? | `amac` | `bilgilendir`, `guven`, `satis`, `takip` |
| 3 | Hedef kitle kim? | `kitle` | serbest metin |
| 4 | Platform ve süre? | `platform`, `sure` | `reels`, `shorts`, `tiktok`; süre boşsa platform varsayılanı (`assets/platformlar.json`) |
| 5 | Duygu / ton? | `ton` | `merak` (vars.), `saskinlik`, `ciddi`, `heyecan`, `sakin` |
| 6 | Açılış kancası? | `kanca` | boş = sen 2 öneri yaz, kullanıcı seçsin |
| 7 | CTA ve ses/görsel? | `cta`, `ses`, `dil`, `tema` | cta `yorum` (vars.), `takip`, `kaydet`, `link`, `yok`; ses `elevenlabs` (vars.), `mp3` (kendi sesi), `yok`; dil `tr` (vars.), `en`; tema boşsa tondan seçilir, `varsayilan` = motorun kendi görünümü |

Cevapları video dizinine `brief.json` olarak yaz (Write aracıyla), sonra:
```bash
python "$M/scripts/brief.py" <dizin>/brief.json
```
Çıktı: `cfg` (cfg.js'e girecek `platform`, `dil`, `tema` alanları), `sure`, `karakter` (senaryo bütçesi), doldurulmuş varsayılanlar. `HATA:` → kullanıcıya o soruyu yeniden sor.

## İş akışı
1. **Araştır.** Yalnız kaynakta gördüğün rakam/iddia; şirket iddiası "şirkete göre". Kaynakları listele.
2. **Senaryo** (`script.txt`, `dil` dilinde): kanca (6. cevap) → amaca göre 2-3 bilgi bloğu → CTA (7. cevap). Uzunluk ≈ `karakter` (etiketler hariç); kitleye göre kelime seç; ton etiketi (`[excited] [curious] [surprised] [dramatically] [warmly] [nervous]`) `ton` cevabına uysun, her cümleye koyma. Sayıları yazıldığı gibi bırak; vurgu için tek kelime BÜYÜK.
3. **Ses** (`ses` cevabı):
   - `elevenlabs`: kullanıcının kendi ElevenLabs bağlayıcısı: `creative_list_voices` → `creative_generate_speech` (`generations_count: 1`, önce `estimate_only`). Seçtiğin sesi kullanıcıya söyle. "Free generations are busy" → aynı turda tekrar deneme.
   - `mp3`: kullanıcının MP3'ünü dizine `voice.mp3` olarak koyması istenir.
   - `yok`: tahmini zamanlama; yalnız kontrol görseli çıkar, render yok.
   Anahtar isteme, yazma, yazdırma.
4. **Kelime zamanı.** MP3 dizinde ise hat `align.py` ile hizalar. Bağlayıcıdan geldiyse `creative_transcribe_audio` → `words.json` (`[{text,start,end}]`).
5. **Sahneler** (`cfg.js`): `const CFG={dur:DUR,words:WORDS,<brief cfg>,scenes:[...]}`; şema `references/cfg-sema.md`, türler `references/sahneler.md`. Son sahne `cta`, metni 7. cevaba uysun.
6. **Tek komut** (dizinde `cfg.js`, `script.txt`, tek MP3):
   ```bash
   bash "$M/scripts/reels.sh" -k <dizin>   # yalnız kontrol görseli: <dizin>/sheet.jpg
   bash "$M/scripts/reels.sh" <dizin>      # tam hat: sessiz.mp4 + final.mp4
   ```
   Önce `-k` ile resme bak (taşma, çakışma, boş sahne). Probe hata verirse durur; `UYARI:` satırlarını düzelt. Platform hataları (render durur): `platform alt guvenli siniri asiyor`, `alt yaziyla cakisiyor` (öğeyi yukarı al ya da o sahnede `cap:false`); uyarı: `video N sn, <platform> siniri` (senaryoyu kısalt).
7. **Dosya güvenliği.** Betikler silmez; üzerine yazılan dosyalar dizindeki `_eski/` klasörüne taşınır.
8. **Teslim.** Tonlamayı, özel ad telaffuzunu ve temsili öğeleri kullanıcıya kontrol ettir.
9. **Ders çıkar.** Çözdüğün bir sorun varsa `$M/DERSLER.md`'ye bir satır gözlem; motorun eksiği ise `$M/IYILESTIRME.md` "Açık" altına. Kişisel bilgi, yerel yol, anahtar yazma.

## Kalite kontrol
- Süre platform sınırında (`brief.py` çıktısı); ilk 3 sn kanca; son sahne CTA.
- Ekrandaki her rakam senaryo ve kaynakla aynı.
- Karelerde taşma/çakışma yok; probe'da platform uyarısı kalmadı.
- Video süresi = ses + 0,5 sn (son satır `sure:`).
