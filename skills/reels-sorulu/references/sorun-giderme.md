# Sorun giderme

## Probe çıktısı
- **Hata / `sigmiyor:`** → hat o dizinde durur, eski `sheet.jpg` yerinde kalır. `cfg.js` sözdizimi hatasında dosya:satır ve satırın kendisi yazılır.
- **`UYARI:`** (durmaz; görsel yalnız sahne sonunu gösterdiği için zamanlamayı probe tarar): başlıktan sonraki ilk öğe sahneye >2 sn geç giriyor ya da bir öğe sahne bitimine <0,6 sn (hook `p2` için <0,8 sn) kala giriyor → ilgili `...At` kelimesini öne al. Ayrıca: `tag`/`stamp` robotla, bilgi kutusuyla, versus değer yazısıyla ya da alt yazıyla çakışıyor → `tagX/tagY`, `stampX/stampY` değiştir; cta satırı istenen puntonun %75'inin altına küçüldü → metni iki satıra böl; robot kutu etiketi 2 satırı geçiyor → kısalt.
- **`gorunme:`** her sahnede öğelerin ekranda kaldığı süre (sn, öğe kimliği: `p2` = hook vurgusu); elle kelime zamanı dökmeye gerek yok.
- Tahmini zamanlamayla onaylanmış olsa da ses gelince kontrol görseline yeniden bak; gerçek zamanlama taşma/geç giriş getirebilir.

## Ses ve hizalama
- Birden çok MP3 varsa hangisinin bu metne ait olduğunu `python scripts/align.py <mp3> script.txt` çıktısındaki en düşük `cost` değerinden bul.
- `align.py` konuşma tanıma kullanmaz; noktalamayı sesteki duraklara oturtur (ortalama hata ≈ 0,1 sn), sayı anahtarları bozulmaz.
- "Free generations are busy" → aynı turda tekrar deneme; kullanıcıya haber ver ya da sesi sitede üretmesini öner.

## Dosyalara erişim
Bulut çalışma alanı ElevenLabs ve video servislerinin dosya sunucularına erişemeyebilir:
- Kullanıcıdan bir klasör bağlamasını iste; MP3'leri oraya koysun.
- Chrome uzantısı varsa: elevenlabs.io sekmesinde `fetch` ile sesleri alıp tek zip olarak indir (art arda çoklu indirmeyi Chrome engeller).
- Üçüncü taraf "otomatik video" servisleri dışarıdan ses kabul etmeyebilir; göremediğin videoyu "hazır" diye teslim etme.

## Dosya güvenliği
Betikler hiçbir dosyayı silmez: üzerine yazılacak `index.html`, `words.json`, `sc*.mp4`, `shot_*.jpg`, `sheet.jpg`, `sessiz.mp4`, `final.mp4` dizindeki `_eski/` klasörüne numaralı yedekle taşınır; gerekince elle Geri Dönüşüm Kutusu'na gönder. cfg.js yanlışlıkla eski haline dönerse `_eski/` içindeki son onaylı `sheet.jpg` ile karşılaştır.

## Ortam
ffmpeg (`tools/ffmpeg/bin`) ve `python` betiklerin içinde ayarlanır; boşluklu yol sorun değildir. `tools/` ve `node_modules/` depoda yok: ffmpeg essentials'ı `tools/ffmpeg/` altına aç, `npm ci` ile `playwright-core` kur.
