---
id: ARCH-SYS-001
title: "Surfacely Kavramsal Sistem Mimarisi"
project: "Surfacely"
document_type: "conceptual_architecture"
version: "1.0.0"
status: "conceptual_no_code"
language: "tr"
owner: "Architecture"
created_at: "2026-07-13"
updated_at: "2026-07-13"
depends_on: ["PROD-MVP-001", "DATA-SRC-001", "DATA-PRV-001", "DATA-INS-001", "DATA-DICT-001"]
---

# Surfacely Kavramsal Sistem Mimarisi

## 1. Statü

Bu belge teknoloji seçimi veya çalışan altyapı değildir. Mockup sonrasında kurulabilecek sistemin sorumluluk sınırlarını tanımlar.

## 2. Bileşenler

| Bileşen | Sorumluluk |
|---|---|
| Experience | Onboarding, audit, bulgu, izin ve sonuç ekranları |
| Consent Gateway | Kapsam, rıza, bağlantı kesme ve silme talepleri |
| Source Adapters | Kullanıcı girişi, export ve yetkili platform kaynakları |
| Ingestion | Format doğrulama, secret/zararlı içerik kontrolleri |
| Evidence Store | Kaynaklı ve sürümlü kanıt kayıtları |
| Insight Engine | Gözlem, çıkarım, bulgu ve öneri üretimi |
| Decision Loop | Kullanıcı kararı, değişiklik ve sonuç ilişkisi |
| Audit Log | Erişim ve kritik işlem izi |
| Governance | Politika, sözlük, sürüm ve kalite kapıları |

## 3. Veri akışı

1. Kullanıcı proje ve audit kapsamını seçer.
2. Consent Gateway izin kaydını oluşturur.
3. İzinli adapter yalnız seçilen kapsamı okur.
4. Ingestion veriyi doğrular ve sınıflandırır.
5. Evidence Store kaynağı ve zamanı korur.
6. Insight Engine kanıta bağlı çıktı üretir.
7. Kullanıcı öneri hakkında karar verir.
8. Gelecekte değişiklik ve sonuç kaydı eklenir.
9. Silme/bağlantı kesme politikası ilgili kayıtları işler.

## 4. Güven sınırları

- Tarayıcı ile backend.
- Surfacely ile üçüncü taraf sağlayıcı.
- Ham veri ile türetilmiş bulgu.
- Bir kullanıcının/projenin verisi ile diğerleri.
- Üretim verisi ile sentetik demo verisi.

## 5. Uzun süren workflow yönü

Gelecekteki dinamik işler crash-safe ve tekrar çalıştırılabilir adımlara ayrılmalıdır:

- `ingest_source`
- `validate_scope`
- `extract_evidence`
- `generate_findings`
- `human_or_user_review`
- `record_decision`
- `measure_outcome`

Her adım benzersiz run ID, giriş sürümü, çıktı sürümü ve hata durumu taşır. Bir agent doğrudan `DECISIONS.md` veya korunan ürün tezini değiştiremez.

## 6. Mockup mimarisi

İlk mockup yalnız Experience katmanını ve sentetik durum geçişlerini temsil eder. Consent, adapter, depolama, model ve sonuç ölçümü çalışmaz. Arayüzde bu özellikler demo/simülasyon olarak işaretlenir.

## 7. Kod öncesi karar kapıları

- Kesin ücretsiz audit sözleşmesi.
- İlk gerçek veri kaynağı.
- Sağlayıcı erişim fizibilitesi.
- Saklama/silme politikası.
- Tehdit modeli.
- Model sağlayıcısı ve veri işleme koşulları.
- Hindistan araştırma sonucu.
- İnsan onayının gerekli olduğu noktalar.

## 8. İlk teknik kapsam dışı

Kubernetes, Terraform, canary deployment, çoklu agent servisi, prod CI/CD, ödeme, gerçek OAuth ve gerçek API adapter'ları. Bunlar ürün doğrulamasından önce kurulmaz.

## 9. Mimari kalite ilkeleri

- Kaynak izlenebilirliği.
- En az yetki.
- İdempotent workflow adımları.
- Sürümlü şema ve prompt.
- Sentetik/gerçek veri ayrımı.
- İnsan tarafından durdurulabilirlik.
- Silme ve bağlantı kesmenin tasarımın parçası olması.

