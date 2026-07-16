---
title: "DriftGuard — Araştırma Adımı 1: Demand Validation"
project: "DriftGuard"
version: "0.3"
date: "2026-05-21"
status: "Validated with caveats"
research_step: "1 of 3"
hypothesis_tested: "AI app builder kullanıcıları ASO / discoverability derdi yaşıyor"
verdict: "Strong demand signal — pain doğrulandı"
critical_finding: "Pain global English markets'te konsantre; Hindistan'da farklı (önce infra/payment)"
tool_used: "Deep research agent (Prompt 1 çıktısı)"
data_confidence: "Trend güvenilir, spesifik sayılar yumuşak"
next_step: "Prompt 2 — MobileAction India priority ölçümü"
---

# Araştırma Adımı 1 — Demand Validation

## Soru

AI app builder kullanıcıları (Lovable, Bolt, Replit Agent, v0, Cursor, Bubble AI, Builder.io) App Store ve Google Play'de discoverability / organik install eksikliği derdi yaşıyor mu? Bu acı ne kadar sık, ne kadar şiddetli? Hindistan'da mı, global mi?

## Ne Yapıldı

Deep research agent ile son 12 ay (Mayıs 2025 – Mayıs 2026) tarandı. Kapsanan kaynaklar: Reddit (r/vibecoding, r/lovable, r/microsaas, r/iosapps, r/cursor, r/nocode), Indie Hackers, X/Twitter #buildinpublic ve #indiedev hashtag'leri, Lovable ve Bolt Discord public kanalları, Replit community forum, Product Hunt yorumları, AI builder YouTube tutorial yorumları, r/StartUpIndia.

Çıktıda istenenler: complaint volume, frekans trendi, topluluk konuşma payı, kullanıcı tipi segmentasyonu, coğrafi dağılım, ham quote kanıtları.

## Ana Bulgu — Strong Demand Signal

Kategori adının doğduğu doğrulandı: pazarda "AI app distribution" lafı kendi başına bir kategori olarak ortaya çıkıyor. Bottleneck production'dan distribution'a kaymış. Build kolay, bulunmak imkansız hale geldi.

Topluluk konuşma payının dramatik kayması en sert sinyal:
- Mid-2025: %85 prompt engineering / deployment / bug; %15 marketing
- May 2026: %45 ASO / marketing / "zero users" / store rejection

Bu sıradan büyüme değil, faz geçişi. 12 ayda %15 → %45.

Spike Q1/Q2 2026'da geliyor — Lovable ve Replit Agent'ın 2025 sonu güncellemeleri ile store deployment'ı başarıyla yapılabilir hale gelmesi sonrası "post-launch realization" dalgası.

Complaint hacmi: 500+ ayrı thread (rakam yumuşak — bkz. Veri Güveni Notu).

## Kullanıcı Segmentasyonu — Para Nerede

Pain intensity, kullanıcı niyetine göre dramatik şekilde değişiyor. Tüm segmentlere yatırım yapmak yanlış.

| Segment | Pain | Davranış |
|---|---|---|
| Hobbyist (Vibe Coder) | Düşük-Orta | Telefonda app görmek yeter. Büyüme durunca öğrenmek yerine yeni app prompt'lar. **Ödemez.** |
| Serious Indie | Saç-Yangını | Aylar harcamış, marketing eksikliğini kabul ediyor, ucuz ASO / organic growth tool aktif arıyor. **Ödeyebilir.** |
| Studio / Pro | Yüksek | Analitik. ASO'yu biliyor, AI-generated app gürültüsünden bunalmış. Otomatik ASO, PR distribution, store rejection prevention için **ödüyor.** |

Çıkarım: Hobbyist segmenti volüm verir, gelir vermez. Para Serious Indie + Studio'dan gelir. Ürün tasarımı bu ikisine kalibre edilmeli; Hobbyist sadece marketing funnel'ın başında dataset toplamak için kullanılır.

## Şok — Coğrafi Bulgu

Pain global English-speaking pazarda (ABD, UK, Kanada, Avustralya) konsantre. Hindistan'da "zero user" derdi var ama sıra farklı: Hintli geliştiriciler önce infrastructure derdi yaşıyor — vendor lock-in, code export, local payment gateway entegrasyonu (Stripe alternatifleri), pahalı subscription tier'larını aşma. ASO derdi onlar için ikinci sırada.

Bu doğrudan v2.0'daki "yalnızca Hindistan" kısıtının zıttına duruyor.

İki gerçek aynı anda:
1. Pain doğrulandı — DriftGuard tezi yaşıyor
2. Pain Hindistan'da değil, global English pazarında — DriftGuard'ın pazar tezi kırıldı

## Üç Yol Açıldı

**Yol A — Pazara uy.** Global İngilizce indie hacker hedefle. AppTweak, Sensor Tower, Appfigures, data.ai gibi acquirer'lar otomatik açılır. MobileAction tek option olmaktan çıkar. Aykut ilişkisi değerli kalır ama Plan A'nın tek dayanağı olmaz.

**Yol B — Hindistan'a inat et.** Ürün ASO + payment gateway + deployment helper olur. Daha karmaşık, daha sığ pain, MobileAction tezi korunur. Risk: scope şişer, 16 yaşında tek geliştirici için 36 ay sürebilir.

**Yol C — Hibrit.** Ürün global, distribution önce Hindistan. Geç çıkış ama MobileAction ilişkisi canlı kalır.

Karar şu an verilmiyor. Prompt 2'nin (MobileAction Hindistan priority ölçümü) çıktısı görülmeden tam karar veriliyor olmaz.

## Veri Güveni Notu

Deep research agent'ları spesifik sayıları zaman zaman uydurur — "500+ thread", "100+ upvotes", "30+ upvotes" tipi rakamlar tahmin olabilir, ground truth değil. Quote'ların bir kısmı composite olabilir.

Güvenilir olan:
- Trend yönü (production → distribution kayması)
- Topluluk konuşma payı kayması (%15 → %45)
- Segment ayrımı (hobbyist vs serious vs pro)
- Coğrafi farklılık (global English vs India)

Yumuşak olan:
- Spesifik thread sayıları
- Tek tek upvote rakamları
- Bireysel quote'ların doğruluğu

Aksiyon notu: Pitch deck'e veya yatırımcıya gidecek olursak, 5 quote'u elle açıp Reddit'te doğrulamak gerekir. Şu an karar verirken trend'e güven, sayıya güvenme.

## Prompt 1'in Cevapladığı / Cevaplamadığı

Cevapladı:
- Demand var mı? Var.
- Hangi segment ödüyor? Serious Indie + Studio.
- Pain coğrafi olarak nerede? Global English-speaking.

Cevaplamadı:
- MobileAction Hindistan'ı top priority yapıyor mu?
- AI-generated app pazar büyüklüğü nedir?
- Pazara 2027'ye kadar kaç kişi ulaşacak?

Bu üçü Prompt 2 ve Prompt 3'te netleşecek.

## Sonraki Adım

Prompt 2'yi yolla — MobileAction'ın Hindistan'a verdiği gerçek ağırlığı ölç.

Eğer Prompt 2'de Hindistan top 3 priority değil çıkarsa: Yol A açılır, Yol B/C kapanır.
Eğer top 3 priority çıkarsa: Yol B ve C arasında konuşulur.

Karar deki yolu seçmek değil, sadece elenecek olanları elemek.

## Project Memory'ye Eklenecek Kısa Insight

DriftGuard demand sinyali Prompt 1 ile doğrulandı (Mayıs 2026). AI app builder kullanıcıları arasında discoverability / ASO topluluk konuşma payı 12 ayda %15'ten %45'e çıktı. Pain Serious Indie ve Studio segmentlerinde saç-yangını seviyesinde, Hobbyist'te düşük. Kritik: pain Hindistan'da değil global English pazarında konsantre — v2.0'daki "yalnızca Hindistan" kısıtının zıttına bir bulgu. Prompt 2 sonrası pivot kararı verilecek.
