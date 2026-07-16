---
id: PROD-SCR-001
title: "Surfacely Skorlama Politikası Seçenekleri"
project: "Surfacely"
document_type: "scoring_policy_options"
version: "1.0.0"
status: "decision_required"
language: "tr"
owner: "Product"
created_at: "2026-07-13"
updated_at: "2026-07-13"
depends_on: ["DATA-INS-001", "GOV-FDM-001"]
---

# Surfacely Skorlama Politikası Seçenekleri

## FD-004 — Skor kullanımı

### A — Tek toplam skor

- Kolay anlaşılır ve paylaşılabilir.
- Ancak formül doğrulanmadan sahte hassasiyet üretir.
- Tek sayının farklı problemleri gizleme riski yüksektir.

### B — Alt boyutlar

- Örnek: identity clarity, audience fit, evidence completeness.
- Hangi alanda problem olduğunu gösterir.
- Boyutlar ve formül henüz doğrulanmadığı için mockup'ta “temsili” olmalıdır.

### C — Skorsuz kanıt kartları — en güvenli başlangıç

- Öncelik ve güven etiketi kullanılır.
- Formül uydurma riski yoktur.
- Paylaşılabilir tek sayı etkisi azalır.

## Öneri

İlk uzman mockup'ında C kullan; paylaşılabilir skor ihtiyacını test etmek için ayrı bir B varyantı hazırla. A ancak gerçek veri, kalibrasyon ve kullanıcı testi sonrası değerlendirilmelidir.

## Skor varsa zorunlu açıklamalar

- Boyut tanımı.
- Kullanılan veri.
- Eksik veri etkisi.
- Güncellik.
- Güven aralığı veya nitel güven.
- Skorun sonuç garantisi olmadığı.

## Yasaklar

- Rastgele ondalıklı puan.
- Kaynaksız benchmark.
- Skoru App Store sonucu veya gelir tahmini gibi sunma.
- Derin audit bağlanınca otomatik olarak daha yüksek skor gösterme.

