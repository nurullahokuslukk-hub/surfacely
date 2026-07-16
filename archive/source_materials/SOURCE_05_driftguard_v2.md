---
title: "DriftGuard — Ürün Özeti"
project_name: "DriftGuard"
version: "0.2"
date: "2026-05-21"
status: "Pre-MVP / Strategic Frame"
market: "Hindistan (öncelikli), Türkiye (test)"
strategic_target: "MobileAction (InMobi içinde)"
target_users:
  - "Hindistan'daki AI builder kullanıcıları (vibe coder, indie)"
  - "Hindistan'daki orta ölçek indie stüdyolar (ödeyen segment)"
  - "MobileAction/InMobi (stratejik partner, uzun vade)"
thesis: >
  MobileAction İnMobi sayesinde Hindistan'a açılıyor.
  Hindistan'da AI-generated app patlaması var.
  Bu kesişimde, AI builder segmentinin yerli ASO oyuncusu olmak için
  18-24 aylık altın pencere açık.
---

# Ürün

DriftGuard, AI ile üretilmiş mobil uygulamaların **bulunabilirliğini** optimize eden ASO (App Store Optimization) motorudur.

Vibe coder veya AI builder (Lovable, Bolt, Replit, v0, Cursor) kullanıcısı bir app deploy ettiğinde, DriftGuard bu app'in store listing'ini, screenshot'larını, kategori uyumunu ve keyword profilini analiz eder; somut "şu değişikliği yap, şu sıraya çık" önerileri verir.

İç metrik olarak **identity drift** ölçümü vardır — AI'ın eklediği yeni feature'ların app'in semantic kimliğini bozup bozmadığını izler. Ama dışa dönük vaat tek satırla: **"App'in bulunması."**

# Amaç

Üç aşamalı amaç var:

- **2026-2027:** Hindistan'da AI builder segmentinin ASO'da varsayılan aracı olmak. 5.000+ aktif kullanıcı, 50+ ödeyen pilot.
- **2027-2028:** MobileAction/InMobi ile stratejik partnerlik. API entegrasyonu, ortak gidiş-pazar (Hindistan AI builder segmenti).
- **2028-2030:** MobileAction/InMobi tarafından stratejik entegrasyon veya acquihire. Senaryo değerleme aralığı $5M–$30M.

# Hedef Kitle

**Birincil — volume ve dataset:** Hindistan'daki AI builder kullanıcıları. Düşük ARPU ($0–10/ay) ama yüksek hacim. Asıl değeri ödeme değil, dataset birikimi ve community ağı.

**İkincil — gelir:** Hindistan'daki orta ölçek indie stüdyolar. ASO bütçesi $50–500/ay aralığında. Pricing tier'inin asıl müşterisi.

**Üçüncül — stratejik:** MobileAction/InMobi. Müşteri değil; partner ve potansiyel acquirer. Onların Hindistan AI builder segmentine erişim derdine cevap veriyoruz.

# Ürün Mimarisi (Dört Katman)

**Identity Capture.** App'in tüm sinyallerini toplar: store listing, screenshot text, kategori, kullanıcı yorumları, AI builder prompt history (entegrasyon varsa).

**Drift Sentinel.** App'in semantic kimliğindeki değişimi zaman içinde izler. AI'ın eklediği feature'ların ASO skoruna etkisini ölçer. İç metriktir; ürün arayüzünde "monitoring" olarak görünür.

**ASO Engine.** Hero katman. Skor + somut öneri üretir: "Title'a şunu ekle, screenshot 2'deki başlığı değiştir, kategoriyi şu yap." Görünürde olan budur.

**Distribution Layer.** İki yüzü var:
- **AI builder entegrasyonu:** Lovable, Bolt, Replit deployment akışına gömülü "Visibility Check" özelliği
- **API:** İlerde MobileAction ve diğer ASO platformlarının kullanması için

# Nasıl Olacak

**Wedge (ilk saldırı noktası):** Ücretsiz "AI Visibility Audit." URL gir, 60 saniyede skor + 3 somut öneri. Email yok, ödeme yok, kayıt yok. Amaç dataset toplamak ve viral kanıt üretmek.

**Conversion:** Ücretsiz audit kullanıcılarının %3-5'i monitoring tier'ına ($19/ay) geçer. Orta ölçek stüdyolar Pro tier'a ($99-199/ay) geçer.

**Distribution:** AI builder entegrasyonları (öncelik: Lovable, Bolt) + Hindistan indie developer community (indiehackers.in, Replit India grupları, AI builder Discord'ları).

**Stratejik kanal:** Aykut Karaalioğlu üzerinden MobileAction Türkiye ekibiyle erken ilişki. Hedef: API erişimi + "MobileAction-aware" konumlanma.

# Yol Haritası

| Dönem | Hedef |
|---|---|
| 2026 Q4 | Landing page + Türkiye'de 50 audit prototipi. Aykut Karaalioğlu'na ilk outreach. |
| 2027 Q1 | Hindistan community'sinde 500 ücretsiz audit. İlk 10 pilot ödeyen müşteri. |
| 2027 Q2-Q3 | Lovable veya Bolt ile partnership görüşmesi. MobileAction API erişim talebi. |
| 2027 Q4 | İlk AI builder entegrasyonu live. 2.000 aktif kullanıcı. |
| 2028 Q1-Q2 | MobileAction ile stratejik partnerlik formalleşmesi. Hindistan'da 5.000 kullanıcı, 100 ödeyen. |
| 2028 Q3-Q4 | Dataset moat görünür hale gelir (50M+ observation). Acquihire/entegrasyon görüşmeleri başlar. |
| 2029-2030 | Olası exit penceresi. |

# Buraya Nasıl Geldik

**v0.1 (Mayıs 2026 ilk hali).** DriftGuard ilk olarak "AI feature drift'i önle" tezi etrafında kurgulandı. Dört katmanlı genel sistem (Identity Engine, Feature Drift Detection, ASO Optimization, API). Hedef: MobileAction acquisition. Pazar: Hindistan, ICP: vibe coder.

**v1.0 değerlendirmesi.** İlk strateji turunda iki kritik gerçek netleşti:
1. MobileAction 7 Mayıs 2026'da InMobi tarafından satın alındı. Acquirer mantığı değişti.
2. Apple WWDC 25'te semantic tag sistemini kendisi açıkladı. Layer 1 doğrudan rekabete giriyor.

Bu turda tez genişletildi: "Agent Discovery Optimization" kategorisi, app.json açık standartı önerisi, AppTweak/Appfigures alternatif acquirer'ları gündeme geldi.

**v2.0 (bu doküman).** İkinci turda iki kısıt yeniden seçildi:
- Pazar: yalnızca Hindistan
- Acquirer: yalnızca MobileAction (InMobi içinde)

Bu kısıtlar altında doğru tez şu şekilde sıkıştırıldı: MobileAction'ın InMobi sayesinde Hindistan'a açılma derdi var. Hindistan'da AI-generated app patlaması var. DriftGuard bu iki gerçeğin tam kesişiminde duruyor. Kısa vadede painkiller (Hindistan AI builder segmentine erişim), uzun vadede yapısal pozisyon (2028 yayıncı tabanını şimdiden tutmak).

Aykut Karaalioğlu'nun gençlere mentorluk verdiği bilgisi, API erişimi + erken ilişki hipotezini güçlendirdi. 16 yaş, bu spesifik fırsatta dezavantaj değil, distinct bir avantaj olarak tanımlandı.

# Açık Sorular

- Hindistan'daki AI builder kullanıcı kütlesi gerçekten 2027'de 500K+ olacak mı? Doğrulama gerekli.
- MobileAction Türkiye ekibi API erişimini hangi koşulda açar?
- Lovable veya Bolt'tan hangisi Hindistan kullanıcı yoğunluğunda daha güçlü?
- ASO Engine'in çıktısı LLM-based optimization'dan ne ile farklılaşır? Tek başına LLM call'ı yeterli mi, değilse hangi spesifik mimari katman gerekli?

# Sonraki Adım

Aykut Karaalioğlu'na atılacak ilk outreach mesajının hazırlanması. Mesaj somut bir teknik soru içermeli; mentorluk talebi içermemeli.
