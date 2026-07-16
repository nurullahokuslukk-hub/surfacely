---
id: UX-MOCK-001
title: "Surfacely Etkileşimli Mockup Spesifikasyonu"
project: "Surfacely"
document_type: "mockup_spec"
version: "1.3.0"
status: "approved_for_prototype"
language: "tr"
owner: "Product Design"
created_at: "2026-07-13"
updated_at: "2026-07-16"
depends_on: ["PROD-MVP-001", "UX-JRN-001", "PROD-FREE-001", "DATA-PRV-001"]
---

# Surfacely Etkileşimli Mockup Spesifikasyonu

## 1. Çıktı tanımı

Masaüstü öncelikli, tıklanabilir bir ürün prototipi. Gerçek analiz, API, OAuth, depolama veya kullanıcı hesabı içermez. Bütün proje, sohbet ve performans verileri sentetik olarak etiketlenir.

V2.5: Analiz katmanlı pipeline animasyonu (CSS orbit/stagger/beam); çelişki paneli; kapsam→çıktı haritası; bulgu motor zinciri; derin audit diff; izlemeden yeniden tarama. Hepsi sentetik.

V2.7: Ana site MA marketing referansı (beyaz/navy/turuncu accent, collage, trust, mavi çerçeveli dashboard, Source Details); workspace’te Projelerim üstte; try teşhis adımları progress pill + framed stage. Keys 493.

## 2. Demo omurgası

> Değer önerisi → proje girişi → veri kapsamı → simüle audit → bulgu → öneri kararı → isteğe bağlı derin bağlam → değişen bulgu → gelecekte sonuç takibi → veri kontrolü

## 3. Ekran sözleşmesi

| ID | Ekran | Ana eylem | Zorunlu içerik |
|---|---|---|---|
| M01 | Landing | Audit başlat | Kısa değer önerisi, Hindistan ICP, “demo” etiketi |
| M02 | Proje girişi | URL/açıklama ekle | Published ve pre-launch modları (DEC-2026-011); published ana demo yolu |
| M03 | Veri kapsamı | Kapsamı onayla | Kaynak, amaç, zorunlu/isteğe bağlı ayrımı |
| M04 | Analiz | Sonuca ilerle | “Simüle ediliyor” ifadesi; sahte canlı API dili yok |
| M05 | Audit özeti | Bulgu aç | Öncelik, güven ve eksik veri özeti; toplam skor yok |
| M06 | Bulgu ayrıntısı | Öneriyi incele | Gözlem, kanıt, çıkarım, öneri |
| M07 | Kullanıcı kararı | Kabul/düzenle/reddet/ertele | Karar açıklaması |
| M08 | Derin audit | Veri türü seç | Export-first (DEC-2026-015); OAuth yalnız gelecek yönü, API key yok |
| M09 | Karşılaştırma | Yeni bulguyu gör | Ek verinin neyi değiştirdiği |
| M10 | Sonuç döngüsü | Gelecek görünümünü incele | Önce/sonra; korelasyon uyarısı |
| M11 | Veri kontrolü | Bağlantı kes/sil | Ham ve türetilmiş veri ayrımı |
| M12 | Proje geçmişi | Audit sürümü seç | İsteğe bağlı ekran |

## 4. Bulgu kartı bileşenleri

- Bulgu başlığı.
- Öncelik etiketi.
- Güven seviyesi ve nedeni.
- Kaynak türü.
- Doğrudan gözlem.
- Olası çıkarım.
- Beklenen etki hipotezi.
- Öneri.
- Kullanıcı kararı.
- Ölçüm durumu.

Ana deneyimde tek toplam skor kullanılmaz (DEC-2026-014); değer kanıt kartları, öncelik ve güven ile taşınır. Yalnız ayrı bir varyantta temsili alt boyutlar gösterilebilir ve bunlar açıkça “temsili” olarak etiketlenir. Doğrulanmamış tek toplam skor hiçbir yerde kullanılmaz.

## 5. Zorunlu durumlar

- Yeterli veri.
- Eksik veri.
- Düşük güven.
- Desteklenmeyen URL.
- Kullanıcının ek veriyi reddetmesi.
- Kullanıcının öneriyi reddetmesi.

Sistem eksik veride sonuç uydurmaz.

## 6. Sentetik demo veri paketi

Tek bir tutarlı örnek proje kullanılmalıdır:

- Proje özeti.
- Hedef kullanıcı.
- Temsili listing.
- Seçilmiş birkaç sentetik builder konuşması.
- Üç örnek bulgu.
- Bir kabul, bir düzenleme ve bir ret kararı.
- Temsili önce/sonra görünümü.

Sentetik demo projesi SpeakSprint'tir (DEC-2026-016 / OQ-020); kategori ve hikâye `SYNTHETIC_DEMO_PROJECT.md` ve `SYNTHETIC_FIXTURES.md` içinde tanımlıdır. SpeakSprint tamamen kurgusaldır; gerçek marka, kişi veya özel veri kullanılmaz.

## 7. Görsel sistem yönü

- Apple HIG'e yakın açıklık, hiyerarşi ve erişilebilirlik.
- Renk tek başına durum taşımaz; ikon ve metinle desteklenir.
- Kritik izinlerde açık fiil kullanılır.
- Mobil görünüm bozulmamalı; ilk sunum masaüstünde yapılabilir.
- V1 arayüz dilleri Türkçe (varsayılan) ve Hindi'dir. İngilizce kaynak kanıt temaları, marka adları ve F/EV kimlikleri çevrilmez.
- `MOCKUP_COPY.md` V1 için korunmuş özgün İngilizce referans girdisidir; uygulanmış TR/HI runtime metni (`src/i18n/tr.ts`, `src/i18n/hi.ts`) eşdeğer canonical yerelleştirme seti değildir.

Kesin renk, tipografi ve marka sistemi ayrı tasarım kararıdır.

## 8. Prototip kabul testi

- Ana yol baştan sona tıklanır.
- Geri dönüşler çalışır.
- Her ek veri isteğinin amacı görünürdür.
- Simülasyon etiketi kaybolmaz.
- Kanıt ile öneri arasında iz kurulabilir.
- Veri bağlantısı olmadan temel değer görülebilir.
- Silme/bağlantı kesme görünürdür.
- Aykut demo akışı on dakikadan kısa bir anlatı olarak prova edilebilir; kesin süre sunum öncesinde belirlenir.

## 9. İçerik kararlarının durumu

Mockup içeriğini bloke eden kurucu kararları alınmıştır:

- OQ-001 (audit kapsamı) → published + pre-launch modları, published ana yol (DEC-2026-011).
- OQ-004 (örnek audit çıktıları) → üç dengeli sentetik bulgu (DEC-2026-013).
- OQ-006 (skor kullanımı) → skorsuz ana deneyim, temsili varyant (DEC-2026-014).
- OQ-020 (sentetik proje) → SpeakSprint (DEC-2026-016).

Bu belge artık içerik seçimi tarafından bloke değildir. Kalan tek kapı, mockup çalışmasının başlamasından önce Documentation Architecture V1 checkpoint'idir. Bu belge prod audit algoritmasını veya gerçek entegrasyonu tanımlamaz; yalnız etkileşimli mockup içeriğini tanımlar.

