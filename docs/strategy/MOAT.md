---
id: STR-MOAT-001
title: "Surfacely Savunulabilirlik Tezi"
project: "Surfacely"
document_type: "moat_strategy"
version: "1.0.0"
status: "approved_direction_not_proven"
language: "tr"
owner: "Strategy"
created_at: "2026-07-13"
updated_at: "2026-07-13"
depends_on: ["PROD-THS-001", "DATA-INS-001", "GOV-DEC-001"]
---

# Surfacely Savunulabilirlik Tezi

## 1. Ana ayrım

Surfacely'nin bugünkü belgeleri veya gelecekteki ilk mockup'ı moat değildir. Savunulabilirlik, izinli ve kaliteli bir öğrenme döngüsünün zaman içinde birikmesiyle oluşabilir.

## 2. Kolay kopyalanabilir katmanlar

- Landing page ve audit akışı.
- Genel LLM analizi.
- Keyword veya açıklama önerisi.
- Tekil semantic/clarity skoru.
- Kamuya açık metadata toplama.
- Genel prompt şablonu.

Bu özellikler yararlı olabilir; tek başına kalıcı savunma değildir.

## 3. Potansiyel moat zinciri

> Bağlam → kanıt → bulgu → öneri → kullanıcı kararı → uygulanan değişiklik → ölçülen sonuç → kalibre edilmiş öğrenme

Zincirdeki kayıtlar proje, zaman ve kaynakla ilişkilendirilirse Surfacely hangi önerinin hangi bağlamda işe yarayıp yaramadığını daha iyi öğrenebilir.

## 4. Savunma katmanları

| Katman | Değer | Şart |
|---|---|---|
| Workflow lock-in | Audit geçmişi ve karar hafızası | Kullanıcıya gerçek tekrar değeri |
| Proprietary feedback | Kabul/ret/düzenleme sinyalleri | Açık izin ve kaliteli etiket |
| Outcome calibration | Öneri-sonuç karşılaştırması | Güvenilir metrik ve zaman |
| Domain schema | Builder-to-discovery veri modeli | Tutarlı sözlük ve kanıt izi |
| Distribution trust | Topluluk/partner güveni | Kanıtlanmış sonuç ve şeffaflık |

## 5. Moat olmayan yanılsamalar

- Büyük miktarda ham sohbet saklamak.
- Kullanıcı izni olmadan veri biriktirmek.
- Yalnız kamu metadata'sını kopyalamak.
- Model sağlayıcısını moat sanmak.
- Çok agent kullanmayı farklılaşma saymak.
- Doğrulanmamış kullanıcı sayısını network effect olarak göstermek.

## 6. Ölçüm

Moat oluşumu ancak şu sinyallerle tartışılabilir:

- Tekrar kullanılan proje oranı.
- Sonucu ölçülebilen öneri sayısı.
- Kullanıcı kararlarının kaliteyi artırması.
- Aynı problemde öneri güveninin zamanla kalibre olması.
- Yeni kullanıcıya, genel araçtan daha iyi sonuç sağlayan bağlamsal öğrenme.

Hedef eşikler henüz belirlenmemiştir.

## 7. Riskler

- Sonuç verisine erişilememesi.
- Kullanıcının takibi sürdürmemesi.
- Veri kalitesinin düşük olması.
- Gizlilik maliyetinin üründen yüksek olması.
- Öneri-sonuç ilişkisinde confounder'lar.
- Büyük platformların benzer döngüyü kendi verisiyle kurması.

## 8. Kopyalanma tepkisi

Rakip ekranı veya skoru kopyalarsa ürün tezi terk edilmez. Kullanıcı için en güçlü kanıt ve sonuç döngüsüne odaklanılır. Kapsam genişletme ayrı karar gerektirir.

