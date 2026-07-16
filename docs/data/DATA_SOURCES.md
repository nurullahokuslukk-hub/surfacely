---
id: DATA-SRC-001
title: "Surfacely Veri Kaynakları"
project: "Surfacely"
document_type: "data_sources"
version: "1.0.0"
status: "draft_verified_sources"
language: "tr"
owner: "Data"
created_at: "2026-07-13"
updated_at: "2026-07-13"
depends_on: ["GOV-DEC-001", "PROD-DEF-001", "GOV-OPEN-001"]
---

# Surfacely Veri Kaynakları

## 1. Amaç

Bu belge hangi verinin alınabileceğini, ne işe yarayacağını ve erişim durumunu ayırır. “Teknik olarak mümkün”, “sağlayıcı tarafından izinli” ve “kullanıcı tarafından onaylı” aynı şey değildir.

## 2. Kaynak matrisi

| Kaynak | Örnek veri | Amaç | Erişim yönü | MVP durumu |
|---|---|---|---|---|
| Kullanıcı girişi | Proje açıklaması, hedef kullanıcı, URL | İlk bağlam | Form | Sentetik demo |
| Kamuya açık listing | Ad, açıklama, kategori, görseller | Dış kimlik analizi | Kamuya açık sayfa veya izinli yöntem | Sentetik/manual |
| App Store Connect | Uygulama metadata'sı, toplu raporlar | Sahip olunan uygulamayı inceleme | Yetkili App Store Connect API | Gelecek araştırması |
| Kullanıcı export'u | Seçilmiş proje dosyaları ve sohbet export'u | Derin bağlam | Kullanıcı kontrollü yükleme | Mockup akışı |
| Builder bağlantısı | Seçilmiş proje bağlamı | Niyet ve değişim sinyali | Read-only OAuth varsa | Doğrulanmadı |
| Ürün/repo verisi | README, yapı, sürüm notu | Gerçek ürün davranışına yaklaşmak | Seçimli yükleme/izin | Gelecek |
| Sonuç metrikleri | Gösterim, sayfa görüntüleme, indirme | Öneri-sonuç takibi | Platform raporu | Gelecek |
| Kullanıcı kararı | Kabul, düzenleme, ret | Öğrenme döngüsü | Surfacely arayüzü | Mockup'ta gösterilir |

## 3. Kaynak güven seviyeleri

- **E0 — Sentetik:** Yalnız demo; gerçek kanıt değildir.
- **E1 — Kullanıcı beyanı:** Niyeti gösterir; gerçek davranışı tek başına kanıtlamaz.
- **E2 — Kamuya açık metadata:** Dışarıdan görünen mevcut durumu gösterir.
- **E3 — Yetkili proje verisi:** Kullanıcının seçtiği proje bağlamını gösterir.
- **E4 — Platform sonucu:** Toplu performans sonucunu gösterir; nedeni tek başına kanıtlamaz.
- **E5 — Karşılaştırmalı zaman serisi:** Değişimle sonucu ilişkilendirir; nedensellik yine ayrıca değerlendirilir.

## 4. Geçmiş sohbetlerin sınırı

Sohbet geçmişi niyet, özellik değişimi, tekrarlanan sorun ve hedef kullanıcı sinyali sağlayabilir. Uygulamanın gerçekten çalıştığını, listing'in güncel olduğunu, kullanıcı algısını veya performans sonucunu tek başına kanıtlamaz.

Varsayılan yaklaşım:

1. Temel audit için sohbet isteme.
2. Derin audit'te seçilmiş proje export'u sun.
3. Sağlayıcı resmî olarak destekliyorsa read-only ve dar kapsamlı bağlantıyı değerlendir.
4. Ham API anahtarı isteme.
5. Tüm hesap geçmişini toplama.

## 5. Resmî olarak doğrulananlar

- Apple, App Store Connect API ile uygulama metadata yönetimi ve toplu rapor erişimi sunar. Bu erişim kullanıcının Apple yetkilendirmesine bağlıdır.
- Apple, yayımlanan uygulamalar için veri toplama pratiklerinin App Store Connect'te açıklanmasını ister.
- Bu kontroller hiçbir AI builder sağlayıcısının tüm sohbet geçmişini API ile sunduğunu doğrulamamıştır.

## 6. Kaynak kabul kapısı

Bir kaynak prod tasarımına alınmadan önce:

- Resmî dokümantasyon URL'si,
- Yetkilendirme yöntemi,
- Okuma/yazma kapsamı,
- Veri türleri,
- Rate limit ve maliyet,
- Saklama ve silme etkisi,
- Sağlayıcı şartları,
- Kullanıcı onayı

belgelenmelidir.

## 7. Resmî kaynaklar

- Apple App Store Connect API: https://developer.apple.com/documentation/appstoreconnectapi
- Apple App Metadata: https://developer.apple.com/documentation/appstoreconnectapi/app-metadata
- Apple App Privacy Details: https://developer.apple.com/app-store/app-privacy-details/

Erişim yetenekleri kodlama öncesinde yeniden doğrulanmalıdır.

