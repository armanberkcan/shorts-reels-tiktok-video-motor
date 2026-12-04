# cfg.js şeması

```js
const CFG={dur:DUR,words:WORDS,
 platform:'reels',                               // isteğe bağlı: reels | shorts | tiktok (assets/platformlar.json): altyazı yeri, probe güvenli bölge + süre sınırı uyarısı; yoksa eski görünüm, kontrol yok
 dil:'tr',                                       // isteğe bağlı: tr (varsayılan) | en; kelime eşleşmesi bu dilde küçük harfe çevrilir (tr: I->ı)
 tema:'neon',                                    // isteğe bağlı: haber | neon | sade (assets/themes/); yoksa varsayılan görünüm
 theme:{a:'#22e1ff',b:'#9b6bff',c:'#ff5fd2',bl1:'#6a3dff',bl2:'#00c2ff',bl3:'#ff3dbb'}, // isteğe bağlı: temanın üstüne tek tek token
 scenes:[ {type:'hook',...}, {type:'...',from:'Kelime',cap:true,...}, ..., {type:'cta',from:'Sen$',...} ]};
```

`platform`, `dil`, `tema` satırını elle seçme: `brief.py` çıktısındaki `cfg` değerini aynen yaz.
Platform değerleri reklam rehberi ve sektör kaynaklarına dayanır (organik için resmi piksel değeri yok; dosyadaki `_not`/`kaynak`). Altyazı yükselince sahne katmanı orantılı küçülür; sağdaki platform butonları ve üst bölge kontrol edilmez.
`dil:'en'` için `gen.py` tahmini hızı ve `align.py` sayı okunuşu Türkçe ayarlı kalır (yalnız zamanlama tahmini etkilenir; gerçek sesle hizalama noktalama duraklarına dayanır).

Tema seçiliyse cfg'deki palet renkleri (`#ffe14a` sarı, `#25d366` yeşil, `#ff4d5e` kırmızı, `#b9b3e6` soluk, `#22e1ff`, `#9b6bff`, `#ff5fd2`) temanın karşılığına döner; başka hex (ör. `#5b6cff`) bilinçli renk olarak aynen kalır.

`cfg.js`'i Write aracıyla yaz; Git Bash heredoc'u tipografik tırnakta (“ ’) bozuluyor.

## Zaman anahtarları
Her şey kelimeye bağlanır, saniyeye değil:

- `'robot'`: sahnenin başından itibaren bu harflerle başlayan ilk kelime (büyük-küçük harf duyarsız).
- `'En#2'`: ikinci eşleşme. `'Sen$'`: tam kelime eşleşmesi. Sayı (`0.7`): sahne başından saniye.
- `from` bir sahnenin başladığı kelimedir ve **önceki sahnenin kullandığı son anahtar kelimeden sonra** aranır (önceki sahnenin `from`, `at`, `...At`, `until`, `punchFrom` değerleri). `#2` yalnızca aynı kelime iki sahne arasında da geçiyorsa gerekir (`probe.js` çıktısındaki sınırlara bak).
- `cap:true` o sahnede vurgulu alt yazıyı açar. `hook` ve `cta` sahnelerinde kapalı bırak.
- Öğe anahtarını (`numAt`, `stampAt`) cümlenin son kelimesine bağlama; öğe ekranda çok kısa kalır.

## Zamanlama
- Tahmini (`gen.py est`): ≈15,3 karakter/sn, cümle sonunda 0,35 sn, virgülde 0,15 sn durak; başka ses için `gen.py <dizin> est <karakter/sn>`.
- Video süresi = ses + sabit 0,5 sn kuyruk (son kelimedeki cta butonu okunsun diye).
- Elle adım adım: `python scripts/gen.py <dizin> real` + `scripts/sheet.sh`, `render.sh`, `mux.sh`.
- Kontrol görseli her sahnenin bitişinden 0,3 sn önceki kareyi gösterir (satırda en fazla 5); belirli anlar için `sheet.sh <dizin> t1,t2,...`.
