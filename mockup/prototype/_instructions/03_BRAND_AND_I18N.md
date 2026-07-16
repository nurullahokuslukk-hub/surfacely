# Aşama 3 — Onaylı marka ve yerelleştirme

## Ön koşul

`phase_01` ve `phase_02` passed olmalı.

## Oku

- `99_STATE.md`
- `mockup/prototype/BUILD_PLAN.md`
- `docs/experience/MOCKUP_COPY.md`
- Bu dosya

## Logo

Kaynak: `public/brand/surfacely-mark-source.png`

Bu, onaylanan koyu grafit dış yüzeyli; turuncu, pembe, mor ve mavi iç katmanlı kıvrımlı yüzey logosudur. Başka logo üretme.

Kaynak PNG'de gerçek alpha yerine açık renkli önizleme dama deseni bulunabilir. Önce dosya biçimini ve köşe piksellerini denetle:

- Alpha zaten doğruysa kaynağı değiştirmeden `surfacely-mark.png` olarak kopyala.
- Dama deseni piksellere gömülüyse yalnız nötr, yüksek parlaklıktaki arka planı deterministik olarak alpha'ya çevir.
- Renkli/grafit logonun şeklini, oranını ve rengini değiştirme.
- Kaynak dosyayı koru.
- Son dosyada alpha kanalı ve şeffaf köşeleri doğrula.
- Güvenilir ayırma yapılamıyorsa dur ve `phase_03: failed` yaz; logo uydurma.

Kullanım:

- Sol üst header: logo + HTML metni olarak `Surfacely`
- Favicon
- M04 işlem göstergesinde ölçülü kullanım
- Her karta dekoratif olarak tekrar etme

## Diller

Yalnız iki UI dili:

- `tr`: Türkçe, varsayılan
- `hi`: हिन्दी

Tüm görünür UI metni typed locale sözlüklerinden gelmeli. `tr.ts` ve `hi.ts` aynı anahtarlara sahip olmalı. `Surfacely`, `SpeakSprint`, F/EV kimlikleri ve fixture değerleri çevrilmez.

Hindi için yerel Devanagari destekli font kullan; runtime Google Fonts isteği yapma. Uzun Hindi metinleri sabit yükseklikte kırpma.

Header sağ üstte Ayarlar/सेटिंग्स açılır paneli oluştur:

- Dil: Türkçe / हिन्दी
- Hareketi azalt
- Demoyu sıfırla
- Bu prototip hakkında

Dil değişimi mevcut ekran ve demo durumunu sıfırlamasın. Yalnız `surfacely.prototype.locale` ve hareket tercihi localStorage'da tutulabilir. `document.documentElement.lang` güncellensin.

Kalıcı durum etiketi iki dilde mevcut olsun:

- TR: `Sentetik prototip • Demo verisi • Canlı platform bağlantısı yok`
- HI: `सिंथेटिक प्रोटोटाइप • डेमो डेटा • कोई लाइव प्लेटफ़ॉर्म कनेक्शन नहीं`

## Doğrula

- Locale anahtar eşitliği kontrolü
- Eksik/fallback metin sayısı 0
- `npm run build`
- Header ve Ayarlar 1440 px ile 390 px'te taşmıyor
- Devanagari karakterleri kırpılmıyor

`99_STATE.md` içindeki `phase_03`, `logo`, `locales` ve uyarıları güncelle; dur. Sonraki dosya: `04_CORE_FLOW.md`.

