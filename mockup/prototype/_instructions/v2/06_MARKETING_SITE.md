# Aşama 06 — etkileyici Surfacely tanıtım sitesi

## Amaç

Surfacely'nin ne olduğunu, hangi sorunu çözdüğünü ve ürünün nasıl göründüğünü ilk bakışta anlatan; renkli, veri açısından zengin, özgün ve tıklanabilir V2 tanıtım sitesini tamamla.

## Giriş koşulu

- `phase_05` geçti.
- V2 task `in_progress`.
- Tasarım primitive'leri build/parity/a11y smoke testlerinden geçti.

## Zorunlu sayfa yapısı

1. **Header:** logo, ürün/işleyiş/veri sınırları anchor linkleri, dil/ayar, ikincil mock `Giriş`, birincil `Şimdi dene`.
2. **Hero:** tek net değer önerisi, kısa açıklama, iki CTA ve büyük gerçek ürün preview kompozisyonu.
3. **İlk değer vaadi:** hesap açmadan üç sentetik bulguya ulaşma akışını açıkla; garanti veya süre yüzdesi verme.
4. **Ürün yüzeyleri:** findings listesi, evidence zinciri, karar state'i ve outcome/history yüzeylerini özgün preview kartlarıyla göster.
5. **Veri zenginliği:** yalnız sentetik olarak etiketlenmiş mini tablo, niteliksel trend/dağılım grafiği ve audit akış özeti. Grafik için erişilebilir metin özeti ekle.
6. **Nasıl çalışır:** seçili kanıt → bulgu → öneri → kullanıcı kararı → ölçülen/ölçülmeyen sonuç zinciri.
7. **Güven ve sınırlar:** veri-minimum, export-first deep audit, sentetik demo ve kullanıcı kararı vurgusu.
8. **Final CTA:** `Şimdi dene`; hesap ekranına değil `TRY_INPUT` route'una gider.
9. **Footer:** ürün sınırı, sentetik mockup etiketi ve gerekli iç navigasyon; uydurma şirket/adres/yasal link ekleme.

## Görsel kalite

- Hero ve ürün preview'ı büyük, katmanlı ve renkli olmalı; yalnız metin + üç kartlık jenerik landing page yapma.
- Yüksek bilgi yoğunluğunu boşluk, tipografi ve semantik renklerle yönet.
- Preview içindeki tablo/grafik/finding verileri gerçek fixture nesnelerinden veya açık `synthetic_marketing_preview` kaynağından gelsin.
- Dekoratif öğeler pointer interaction'ı engellemesin ve reduced-motion altında sabitlensin.
- MobileAction'ın marka, metin, ekran görüntüsü veya özgün layout'unu kopyalama.

## Copy ve iddia sınırı

- Bütün metinler onaylı `V2_COPY_CONTRACT.md` anahtarlarından tr/hi gelir.
- Sahte fiyat, plan, müşteri logosu, testimonial, kullanıcı sayısı, yüzde artış, “kanıtlandı” veya garanti yok.
- “AI” kullanılıyorsa bağlamsal yardım olarak tanımla; otonom ürün veya gerçek çalışan model iddiası yapma.
- “3 bulgu” yalnız demo sonucunun gözlemlenebilir sayısıdır; pazar/başarı metriği değildir.

## Geçiş davranışı

- Aşama sonunda varsayılan URL V2 `SITE_HOME` olabilir.
- `?experience=v1` geri dönüşü korunur ve görünür final navigasyona eklenmez.
- `Şimdi dene` → `TRY_INPUT` placeholder/route; Aşama 07 davranışı gelene kadar açık hazırlık state'i gösterebilir.
- Header `Giriş` → `AUTH_LOGIN` placeholder; ana akışın önüne auth koyma.

## Doğrulama

- Build, locale parity, source/network taraması.
- Header anchor'ları, iki CTA, dil/ayar ve geri navigasyon tıklanabilir.
- TR/HI site kopyası tam ve dil değişiminde scroll/route bozulmuyor.
- 1440, 1024, 768, 390 px'de yatay document overflow 0.
- Hero preview, grafik ve tablo screen reader için anlamlı özet taşıyor.
- Reduced-motion, keyboard ve focus-visible çalışıyor.
- Gerçek dışı iddia taraması: `%`, fiyat sembolleri, “müşteri”, “garanti”, dış logo/URL eşleşmelerini elle incele.

Sonucu `99_STATE.md` içine yaz, raporla ve dur.

