---
id: UX-PAT-001
title: "Surfacely Prototip Kabul Testleri"
project: "Surfacely"
document_type: "prototype_acceptance_tests"
version: "1.0.0"
status: "ready_for_verification"
language: "tr"
owner: "Verifier"
created_at: "2026-07-13"
updated_at: "2026-07-13"
depends_on: ["UX-COPY-001", "UX-STATE-001", "OPS-VER-001"]
---

# Surfacely Prototip Kabul Testleri

## Ana yol

- Published app CTA → SpeakSprint girişi → kapsam → audit → F-001 → kabul → export → yeni bulgu → outcome → data controls tamamlanır.

## Karar testleri

- Published ve pre-launch modları görünür.
- İlk audit hesap/e-posta istemeden değer gösterir.
- Üç sentetik bulgu görünür.
- Ana deneyimde toplam skor yoktur.
- Skor varyantı temsili olarak etiketlidir.
- Derin audit yöntemi export-first'tür.
- API key seçeneği yoktur.
- Aykut demo kapanışı geri bildirim + veri sorusudur.

## Dürüstlük testleri

- Her ekranda demo/sentetik bağlam kaybolmaz.
- Gerçek API/OAuth bağlantısı ima edilmez.
- Sonuç garantisi verilmez.
- Korelasyon nedensellik olarak yazılmaz.
- Ham sohbet silme yönü prod hukuki taahhüt gibi sunulmaz.

## Erişilebilirlik testleri

- Klavye ile ana akış.
- Görünür focus.
- Renk dışında durum etiketi.
- Okunabilir kontrast.
- Kontrollerin açık isimleri.

## Başarısızlık kuralı

Kritik karar veya dürüstlük testlerinden biri başarısızsa prototip dış sunuma hazır değildir.

