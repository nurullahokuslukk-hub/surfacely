---
id: DATA-INS-001
title: "Surfacely İçgörü Motoru Sözleşmesi"
project: "Surfacely"
document_type: "insight_engine"
version: "1.0.0"
status: "conceptual"
language: "tr"
owner: "Product"
created_at: "2026-07-13"
updated_at: "2026-07-13"
depends_on: ["PROD-THS-001", "DATA-SRC-001", "PROD-FREE-001"]
---

# Surfacely İçgörü Motoru Sözleşmesi

## 1. Amaç

Ham verinin hangi aşamalarla açıklanabilir bulgu ve öneriye dönüştürüleceğini tanımlar. Bu bir uygulanmış algoritma değildir.

## 2. İşlem zinciri

> Kaynak → doğrulama → normalizasyon → gözlem → çıkarım → bulgu → öneri → kullanıcı kararı → değişiklik → sonuç

Her aşama önceki aşamaya izlenebilir olmalıdır.

## 3. Nesneler

| Nesne | Tanım |
|---|---|
| Evidence | Kaynağa bağlı veri parçası |
| Observation | Veride doğrudan görülen durum |
| Inference | Gözlemden türetilen olası anlam |
| Finding | Kullanıcı açısından öncelikli problem/fırsat |
| Recommendation | Değerlendirilebilir eylem |
| Decision | Kullanıcının kabul/düzenleme/ret kararı |
| Change | Gerçekleştiği bildirilen veya doğrulanan değişiklik |
| Outcome | Sonradan ölçülen sonuç |

## 4. Güven modeli

Güven yalnız modelin öznel eminliği değildir. Şunlara dayanır:

- Kaynağın seviyesi.
- Verinin güncelliği.
- Kaynaklar arası uyum.
- Eksik alanlar.
- Çıkarım sayısı.
- Sonuç verisinin varlığı.

Mockup'ta `yüksek/orta/düşük` kullanılabilir; üretim formülü açık soru olarak kalır.

## 5. Çelişki yönetimi

Kullanıcı beyanı ile listing farklıysa sistem birini sessizce doğru seçmez. Çelişkiyi gösterir, iki kaynağı etiketler ve kullanıcıdan doğrulama isteyebilir.

## 6. Öneri kuralları

- Kanıtsız öneri üretme.
- Bir öneriyi kesin sonuç olarak sunma.
- Etki ve eforu ayrı değerlendir.
- Kullanıcı bağlamı yoksa güveni düşür.
- Aynı bulguyu farklı kaynaklarla tekrar sayma.
- Kullanıcının reddini hata kabul etme; gerekçeyi öğrenme sinyali say.

## 7. Sonuç öğrenmesi

Savunulabilirlik şu kayıttan doğabilir:

> Önceki durum + bulgu + öneri + kullanıcı kararı + değişiklik + zaman aralığı + sonuç

Korelasyon nedensellik olarak etiketlenmez. Birikmiş öğrenme yalnız uygun izin ve gizlilik kurallarıyla kullanılabilir.

## 8. Mockup örnek çıktısı

Her bulgu kartı: başlık, gözlem, kanıt kaynağı, güven, olası etki, öneri, kullanıcı kararı ve ölçüm durumu içerir. Skor varsa “temsili” olarak etiketlenir.

## 9. Doğrulama gereksinimleri

- Sentetik golden-case örnekleri.
- Aynı girdide tutarlılık testi.
- Eksik veri testi.
- Çelişkili kaynak testi.
- Kanıt bağlantısının kaybolmaması.
- Uydurma kaynak/metric üretmeme testi.
- İnsan incelemesi.

