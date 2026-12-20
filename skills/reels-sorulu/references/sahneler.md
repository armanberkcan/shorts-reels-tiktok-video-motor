# Sahne türleri

Yerleşim 1080x1920; içerik y=250-1300 arasında, alt yazı y=1335'te. Alt 400 px ve üst 250 px Instagram arayüzüne bırakılır.

| type | Ne gösterir | Alanlar |
|---|---|---|
| `hook` | Kelime kelime gelen cümle, sonra iki satır dev vurgu (yalnızca ilk sahne) | `punchFrom, punch1, punch2, punch2At, punch2Min, size, size1, size2` (`punch2Min`: vurgu ekranda en az bu kadar sn kalır, varsayılan 0,8; motor `punch2At`'i gerekirse öne çeker) |
| `list` | Yandan kayan satırlar | `chip, items[{tag veya icon, title, sub, at, color, mark:'x'/'check'}], h, gap, top, stamp, stampAt, stampX, stampY` |
| `bignum` | Sayarak büyüyen dev rakam | `chip, value, prefix, suffix, numAt, label, labelAt, size, numTop, labelTop, stamp, stampAt` |
| `ucboyut` | Parçacıklar dönen 3B cismin yüzeyinde toplanır, kamera yaklaşır | `chip, title, titleAt, shape, shapeAt, color, color2, top` (tümü isteğe bağlı, metinler boş, shape ikosa/kup/halka, varsayılan ikosa, shapeAt 0, titleAt shapeAt, gövde var(--a), kenar ve noktalar var(--b), başlık top 1140 px) |
| `versus` | İki sütun grafiği | `chip, bars[2]{label, value, show, color, icon, at}, stamp, stampAt, stampX, stampY` (`icon` isteğe bağlı: yoksa ikon kutusu çizilmez; stamp varsayılanı etiketlerin altı, y=1205) |
| `donut` | İki halka grafik | `chip, rings[2]{pct, show, label, sub, color, at, noCenter}` |
| `columns` | Karşılaştırmalı iki sütun, üçer kutu | `chip, left/right{title, color, at, items[3]{text, icon, at}}` |
| `robot` | El sallayan robot ve etrafında beliren bilgi kutuları | `chip, calls[{label, value, at, until, side:'l'/'r', y, color}], tag, tagAt, tagX, tagY` |
| `teleop` | Üstte robot, altta operatör, arada sinyal | `chip, topTitle, topSub, topAt, botTitle, botSub, botAt, signalAt, stamp, stampAt` |
| `phone` | Çalan telefon; `fakeAt` anında kırmızıya dönüp bozulur (açılış sahnesi) | `caller, initial, sub, fakeAt, stamp` |
| `clone` | Ses dalgası, sayaç halkası, kopyalanan dalga, yüzde | `chip, topLabel, botLabel, startAt, ringAt, secs, pctAt, pct, pctLabel` |
| `transcribe` | Üstte ses dalgası, ok, altta dolan yazı satırları (`wave:true` ise temiz dalga) | `chip, topLabel, botLabel, startAt, botAt, wave, lines, stamp, stampAt, stampX, stampY` |
| `lock` | Kilit, parola noktaları, üç adım | `chip, pwLabel, lockAt, steps[3]{text, at, color}` |
| `record` | Taranan kayıt ve sonuç rozeti (varsayılan hasta kaydı; `ecg:false` kalp grafiği ve tıbbi artıyı kaldırır, CV/sözleşme için) | `chip, title, rows[5], badge, badgeAt, scanAt, resultAt, result, source`, isteğe bağlı `ecg, titleColor` (varsayılan kırmızı) |
| `cta` | Soru satırları ve zıplayan buton (son sahne) | `lines[{text, at, top, size, color, grad}], pill, pillAt, pillTop` (pill isteğe bağlı: yoksa buton ve ok çizilmez) |

**Otomatik sığdırma.** Şu metinler kutusuna/ekrana sığmazsa punto kendiliğinden küçülür (en fazla %60), tek satırlıklar alt satıra inmez: hook `punch1/punch2`, list satır başlıkları (`title`), cta satırları ve butonu, robot kutu metni ve `tag`, record `rows` etiketleri (tek satır), lock `pwLabel` (noktalarla birlikte kutuya) ve adımlar, teleop damgası (damga ve `tag` önce sola kayar). Karakter sınırı yok; uzun metin küçük punto demektir, kısa tut. Sığmayan kalırsa `probe.js` `sigmiyor:` yazar.

İkonlar: `check x warn broom shirt dish doc steth eye user calc kb head chef wrench heart lock phone ask`.

## Yeni sahne türü eklemek
Konu mevcut türlere oturmuyorsa `assets/scenes/<tur>.js` dosyası ekle (`SCENES.<tur>=(s,si,d,id,chipH,chipR)=>{...}`, sığdırma gerekiyorsa `FIT.<tur>=(s,q,T_)=>{...}`); en yakın türü kopyala. Ortak çekirdek `assets/engine.html`; `scripts/build.py` ikisini tek `index.html`'de birleştirir. Sonra `python tests/test_golden.py` (yeni tür için `examples/`'a örnek ekle, `--guncelle`).

- HTML'i bir kez kur, sonra `R.push(t=>{...})` içinde yalnızca stil güncelle. `setTimeout`, CSS animasyonu ya da rastgelelik kullanma; her şey `t` değerinden hesaplanmalı, yoksa render paralel parçalarda tutmaz.
- Giriş için hazır yardımcılar: `pop(el,t,an)`, `rise(el,t,an,süre,dy,dx)`, `p(t,an,süre)`, `eo`, `back`.
- Sahnede 2 saniyeden uzun süre hiçbir şey olmuyorsa bir öğeyi daha erken getir ya da hareket ekle.
- Gerçek şirket logosu, tanınmış karakter ya da gerçek kişi görseli çizme; düz metin ve genel ikon kullan.

## 3B sahne türü (isteğe bağlı, Three.js)
Dosyasında `THREE.` geçen tür 3B sayılır. `build.py` three.js'i (`assets/vendor/three.min.js`, r187, MIT) yalnız cfg bu türlerden birini kullanınca `index.html`'e gömer; `film.js`/`probe.js` o sayfada WebGL'i CPU'da (SwiftShader) çizer, ekran kartı gerekmez. 3B'siz videoda hiçbir şey değişmez.
- Kurulum bir kez; `R.push(t=>{...})` her karede nesne ve kamera durumunu yalnız `t`'den kurar, sonunda `renderer.render(...)`. `THREE.Clock`, `requestAnimationFrame`, `Math.random` yok; rastgelelik `hs(n)`.
- `WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true})`, `setPixelRatio(1)`, `setSize(1080,1920)`; canvas'a id verme (probe id'li öğelerin güvenli bölgesine bakar). Renk tema token'larından (`tok('a')`), yazı HTML katmanında.
- Ekran kartsız kare süresi ~0,1 sn (basit sahne, tek işçi); ağır parçacık/post-processing render'ı uzatır. Denetim: `python tests/test_uc.py` (aynı t → aynı kare).
