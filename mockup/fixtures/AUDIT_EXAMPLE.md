---
id: UX-AUD-001
title: "SpeakSprint Sentetik Audit Örneği"
project: "Surfacely"
document_type: "synthetic_audit_example"
version: "1.0.0"
status: "approved_for_prototype"
language: "tr"
owner: "Product"
created_at: "2026-07-13"
updated_at: "2026-07-13"
depends_on: ["UX-DEMO-002", "UX-FIX-001", "DATA-INS-001"]
---

# SpeakSprint Sentetik Audit Örneği

## F-001 — Ana kullanım durumu görünmüyor

- **Observation:** Listing, genel AI dersleri ve vocabulary araçlarını öne çıkarıyor.
- **Evidence:** Sentetik listing snapshot.
- **Inference:** Kısa konuşma pratiği dışarıdan ayırt edilemiyor.
- **Confidence:** Orta; yalnız listing ve kurucu beyanı mevcut.
- **Recommendation:** Subtitle ve ilk açıklama bölümünde kısa, senaryo temelli konuşma pratiğini test et.
- **Decision:** Accepted.
- **Outcome:** Not measured.

## F-002 — Hedef kullanıcı fazla geniş

- **Observation:** “For everyone” ifadesi, beyan edilen genç profesyonel odağıyla uyuşmuyor.
- **Evidence:** Subtitle + sentetik hedef kullanıcı beyanı.
- **Inference:** Kullanıcı kendisi için olduğunu hızlı anlamayabilir.
- **Confidence:** Orta.
- **Recommendation:** İş görüşmesi ve workplace speaking bağlamını görünür hâle getir.
- **Decision:** Edited — yalnız iş görüşmesine daraltmak yerine iş iletişimi üst başlığı kullanılacak.
- **Outcome:** Not measured.

## F-003 — Derin bağlam listing'e bağlı değil

- **Observation:** Export'ta beş dakikalık voice scenario teması tekrar ediyor; listing bunu belirtmiyor.
- **Evidence:** EV-DEMO-02 sentetik export sinyali.
- **Inference:** En somut ürün mekanizması değer önerisinden kopuk.
- **Confidence:** Yüksek — sentetik demo içindeki iki kaynak uyumlu; gerçek dünya kanıtı değildir.
- **Recommendation:** İlk görsel veya açıklamada “5-minute speaking scenarios” mesajını test et.
- **Decision:** Rejected — kurucu süreyi katı vaat olarak kullanmak istemiyor.
- **Outcome:** Not measured.

## Skor varyantı

Ana ekran skor kullanmaz. Ayrı prototip varyantında `Identity clarity`, `Audience specificity` ve `Evidence completeness` yalnız temsili nitel seviyelerle gösterilir; toplam puan yoktur.

