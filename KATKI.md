# Yeni animasyon bölümü (sahne türü) eklemek

> **Kural (fork yöntemi):** Bu depoda yalnız okuma (Read) yetkin var; `main`'e doğrudan push yok.
> 1. Depoyu GitHub'da **Fork**'la, kendi fork'unu klonla.
> 2. Fork'unda dal aç: `git switch -c <kisa-konu>` (ör. `sahne-timeline`), değişikliği yap, `git push -u origin sahne-timeline`.
> 3. GitHub'da fork'undan bu deponun `main`'ine pull request gönder.
> 4. Yalnız depo sahibi inceler; `bash kontrol.sh` yeşilse onaylayıp birleştirir.

Genel akış (dal, onay, değişiklik isteği): [CONTRIBUTING.md](CONTRIBUTING.md). Alan listesi: `skills/reels-video-maker/references/sahneler.md`, cfg: `references/cfg-sema.md`.

## Dokunulacak dosyalar
1. `assets/scenes/<tur>.js`: yeni tür. `build.py` klasördeki tüm `.js`'leri `engine.html`'e kendiliğinden ekler; kayıt gerekmez.
2. `skills/reels-video-maker/references/sahneler.md`: tabloya `| \`<tur>\` | ne gösterir | alanlar |` satırı.
3. `examples/<ornek>/cfg.js`: yeni türü kullanan bir sahne (yoksa görsel regresyon kapsamaz). Yeni örnek klasörü açarsan `script.txt` de koy.
4. `tests/golden/<ornek>/`: `python tests/test_golden.py --guncelle` ile yeni referanslar.
`engine.html`, başka türün dosyası, `scripts/` değişmez (değişecekse önce depo sahibine sor).

## İsim ve cfg kuralları
- Dosya adı = tür adı = cfg'deki `type`: yalnız küçük harf `a-z` (`timeline.js` -> `SCENES.timeline`, `{type:'timeline'}`).
- Dosya yalnız `SCENES.<tur>` ve gerekirse `FIT.<tur>` tanımlar; global değişken yok, kimlikler `id('x')` ile.
- `from`, sahnenin başladığı kelimedir ve metinde **önceki sahnenin son anahtar kelimesinden sonra** gelmelidir; yoksa render `sahne N (...) from:'...' bulunamadi` hatasıyla durur.
- Zaman alanları `...At` / `at` / `until` adını taşır ve kelime anahtarı alır (`'robot'`, `'En#2'`, `'Sen$'`) ya da sahne başından saniye; `T(s,anahtar)` ile çevrilir. Saniye sabitine bağlama: ses değişince kayar.
- Varsayılanı olan alanlar isteğe bağlı olsun (`s.top||400`); eski cfg'ler bozulmasın.

## Format bozulmasın
- Tuval 1080x1920. İçerik y=250-1300 arası, alt yazı y=1335; üst 250 ve alt 400 px Instagram arayüzüne ait.
- Animasyon yalnız `R.push(t=>{...})` içinde `t`'den hesaplanır. `setTimeout`, `setInterval`, `requestAnimationFrame`, `Math.random`, `Date.now`, CSS `animation`/`transition`/`@keyframes` yasak: render paralel parçalarda yapılır, kareler tutmaz.
- HTML bir kez `d.innerHTML` ile kurulur; `R.push` içinde yalnız stil değişir.
- Stil: tema renkleri `var(--a)`, `var(--b)`, `var(--c)`, `var(--y)`, ikincil yazı `var(--muted)`, kart `glass` (`--surface`, `--border`, `--radius`); zemin üstü koyu yazı `var(--bg)`, beyaz `var(--fg)`, saydam ton `color-mix(in srgb,var(--fg) 12%,transparent)`; sabit renk yazma, temalar (`assets/themes/`) değiştiremez (bilinçli istisnalar: telefon/robot çizimi, `record` kâğıt kartı, beyaz flaş); mevcut sınıflar (`abs`, `c`, `big`, `grad`, `chip`). Giriş için `pop`, `rise`, `p`, `eo`, `back`. Başlık çipi için `chipH` + `chipR(t)`.
- Uzayabilen metne `FIT.<tur>` ile sığdırma ekle (`fitC`, `shrink`); `probe.js` `sigmiyor:` yazmamalı.
- 2 sn'den uzun durağan an yok; gerçek logo/kişi görseli yok.

## Minimal iskelet (`assets/scenes/baslik.js`)
```js
// scene 'baslik': one big line that rises in at `at`. Fields: chip, text, at, top
SCENES.baslik=(s,si,d,id,chipH,chipR)=>{
  d.innerHTML=chipH+`<div class="abs c big" id="${id('t')}" style="top:${s.top||700}px;font-size:140px">${s.text}</div>`;
  const ta=T(s,s.at);
  R.push(t=>{chipR(t);rise($(id('t')),t,ta,.4,80)});
};
```
cfg (denendi: `examples/robot/cfg.js`'de `robot` ile `teleop` arasına koy; başka videoda `from`/`at` yerine kendi `script.txt`'indeki kelimeleri yaz):
`{type:'baslik',from:'aylık',cap:true,chip:'BAŞLIK',text:'500 DOLAR',at:'civarında'},`

## Ekledikten sonra
1. `python tests/test_sahne.py`: ad, tek tanım, yasak zamanlayıcılar, 1080x1920, sahneler.md ve örnek kaydı.
2. `python tests/test_golden.py`: yeni tür için kırmızı beklenir; kareleri `tests/_golden_out/<ornek>/` altında gözle kontrol et, doğruysa `--guncelle`. Var olan türlerde fark çıkarsa sen bozdun: düzelt.
3. `bash kontrol.sh` (Windows: `Kontrol.bat`) -> son satır `SONUÇ: TAMAM`. Sonra CONTRIBUTING.md 5. adım.

