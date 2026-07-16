---
id: GOV-FDM-001
title: "Surfacely Kurucu Karar Matrisi"
project: "Surfacely"
document_type: "founder_decision_matrix"
version: "1.0.0"
status: "decision_required"
language: "tr"
owner: "Founder"
created_at: "2026-07-13"
updated_at: "2026-07-13"
depends_on: ["GOV-OPEN-001", "OPS-TASK-001", "UX-MOCK-001"]
---

# Surfacely Kurucu Karar Matrisi

## Amaç

Mockup içerik üretimini bloke eden kararları tek yerde toplar. “Önerilen” etiketi karar değildir; yalnız mevcut tez, veri minimizasyonu ve düşük risk ilkelerine göre hazırlanmış başlangıç önerisidir.

## Karar özeti

| Karar | Seçenekler | Önerilen | Neyi açar? |
|---|---|---|---|
| FD-001 İlk audit nesnesi | Yalnız yayımlanmış / yalnız yayımlanmamış / iki mod | İki mod, yayımlanmış ana yol | M02 ve demo hikâyesi |
| FD-002 İlk audit kimliği | Kayıtsız / e-posta / hesap | Kayıtsız ilk değer | Onboarding ve veri politikası |
| FD-003 Audit çıktı seti | Minimal / dengeli / ayrıntılı | Dengeli | M05–M07 |
| FD-004 Skor | Tek skor / alt skorlar / skorsuz | Skorsuz veya temsili alt boyutlar | Bulgu kartı |
| FD-005 Derin audit verisi | Export / OAuth / API key | Export-first | M08–M09 |
| FD-006 Sentetik proje | Üç aday | Aday B | Bütün demo metni |
| FD-007 Aykut görüşme hedefi | Geri bildirim / veri sorusu / erişim talebi | Geri bildirim + tek veri sorusu | Demo kapanışı |
| FD-008 Ham sohbet saklama | Saklama / kısa süre / işlem sonrası sil | İşlem sonrası silme yönü | Gizlilik metni |

## Karar sırası

FD-001 → FD-003 → FD-004 → FD-006 → FD-002/005/008 → FD-007.

## Onay kuralı

Kurucu her karar için seçenek kodu, varsa değişiklik ve kısa gerekçe verir. Onaydan sonra:

1. `DECISIONS.md` için change request hazırlanır.
2. `OPEN_QUESTIONS.md` ilgili maddeleri `Resolved` olur.
3. `TASK_QUEUE.md` bağımlı görevleri `ready` durumuna taşınır.
4. Paket 7 içeriği yazılır.

## Bilinçli kapsam dışı

Fiyatlandırma, Hindistan pazar eşikleri ve gerçek sağlayıcı seçimi bu mockup karar paketinde kilitlenmez.

