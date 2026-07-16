---
id: DATA-PRV-001
title: "Surfacely Rıza ve Gizlilik Tasarımı"
project: "Surfacely"
document_type: "privacy_design"
version: "1.0.0"
status: "draft_not_legal_advice"
language: "tr"
owner: "Data"
created_at: "2026-07-13"
updated_at: "2026-07-13"
depends_on: ["DATA-SRC-001", "PROD-FREE-001", "GOV-OPEN-001"]
---

# Surfacely Rıza ve Gizlilik Tasarımı

## 1. Statü

Bu belge ürün tasarım standardıdır, hukuki görüş değildir. Üretim öncesinde Hindistan'da yetkin hukuk/gizlilik incelemesi ve yürürlük tarihi kontrolü gerekir.

## 2. Temel ilkeler

- Amaç belirtilmeden veri alma.
- Gerekenden fazlasını alma.
- Zorunlu ve isteğe bağlı veriyi ayır.
- Bağlantıdan önce kapsamı göster.
- Read-only ve proje kapsamlı erişimi tercih et.
- Kullanıcıya görüntüleme, bağlantı kesme ve silme kontrolü ver.
- Ham veri ile türetilmiş bulguyu ayır.
- Güvenlik ve saklama süresini ürün gereksinimi olarak ele al.

## 3. İzin katmanları

| İzin | Örnek | Ayrı onay? |
|---|---|---|
| Audit işleme | Kullanıcının verdiği proje verisini analiz etme | Evet, audit başında |
| Derin veri erişimi | Seçilmiş export veya bağlantı | Evet |
| Sonuç takibi | Platform metriklerini zaman içinde alma | Evet |
| Ürün geliştirme | Veriyi toplu/anonim öğrenmede kullanma | Ayrı ve isteğe bağlı |
| Pazarlama | E-posta veya iletişim | Ayrı ve isteğe bağlı |

Bir iznin reddi, gerekli olmadığı sürece temel audit'i engellememelidir.

## 4. Rıza ekranında gösterilecekler

- Hangi veri türü.
- Hangi proje/hesap kapsamı.
- Hangi amaç.
- Zorunlu mu isteğe bağlı mı.
- Ne kadar süre tutulacağı — karar verilince.
- Kimlerle veya hangi işlemcilerle paylaşılacağı.
- Nasıl geri çekileceği ve silineceği.

## 5. Sohbet verisi için ek koruma

- Tüm hesap yerine seçilmiş proje.
- Secret, parola, token ve kişisel içerik için filtre/uyarı.
- Ham içeriği kalıcı saklamama varsayılanı.
- Mümkünse ham metin yerine gerekli türetilmiş sinyali saklama.
- Kullanıcıya içe aktarılacak kapsamı önizletme.

## 6. Silme modeli — karar taslağı

| Veri | Önerilen yön | Kesin durum |
|---|---|---|
| Ham export/sohbet | İşlem sonrası sil veya kısa süre | Açık karar |
| Kamu metadata snapshot'ı | Audit sürümü için saklama | Açık karar |
| Bulgular | Kullanıcı hesabı/projesiyle bağlı | Açık karar |
| Kullanıcı kararları | Öğrenme döngüsü için saklama | Açık karar |
| Toplu anonim istatistik | Yeniden tanımlama riski incelenmeli | Açık karar |

## 7. Hindistan düzenleme kontrolü

Hindistan Digital Personal Data Protection Act 2023 dijital kişisel verinin hukuka uygun amaçlarla işlenmesini düzenler. Digital Personal Data Protection Rules 2025 hükümleri farklı tarihlerde yürürlüğe girecek biçimde yayımlanmıştır. Ürün açılışında hangi hükümlerin yürürlükte olduğu ayrıca doğrulanmalıdır.

Özellikle çocuklara ilişkin hükümler yaş doğrulama ve ebeveyn rızası tasarımını etkileyebilir. Surfacely'nin hedef yaş politikası ayrıca belirlenmeden çocuk verisi işleme varsayılmamalıdır.

## 8. Apple gereklilik yönü

Apple, uygulama yayınlayan geliştiricilerin veri toplama pratiklerini App Store Connect'te açıklamasını ve üçüncü tarafların topladığı verileri de hesaba katmasını ister. Surfacely iOS uygulamasına dönüşürse gerçek veri akışı ile App Privacy beyanı eşleşmelidir.

## 9. Güvenlik asgarileri — gelecekte

- Aktarımda ve saklamada şifreleme.
- En az yetki.
- Secret'ların loglanmaması.
- Erişim audit kaydı.
- Tenant/proje ayrımı.
- İhlal müdahale süreci.
- Alt işlemci envanteri.

Bu maddeler mockup'ta gerçek güvenlik uygulanmış anlamına gelmez.

## 10. Resmî kaynaklar

- India DPDP Act 2023: https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf
- DPDP Rules 2025 sayfası: https://www.meity.gov.in/documents/act-and-policies/digital-personal-data-protection-rules-2025-gDOxUjMtQWa
- Apple App Privacy Details: https://developer.apple.com/app-store/app-privacy-details/
- Apple Privacy HIG: https://developer.apple.com/design/human-interface-guidelines/privacy

