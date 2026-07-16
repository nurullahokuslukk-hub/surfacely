---
id: OPS-WF-001
title: "Surfacely Dinamik Workflow İşletimi"
project: "Surfacely"
document_type: "workflow_operations"
version: "1.0.0"
status: "conceptual_docs_first"
language: "tr"
owner: "Orchestrator"
created_at: "2026-07-13"
updated_at: "2026-07-13"
depends_on: ["GOV-AGT-001", "ENG-CUR-001", "GOV-RULE-001"]
---

# Surfacely Dinamik Workflow İşletimi

## Görev yaşam döngüsü

`proposed → ready → in_progress → review → blocked|completed → archived`

Yalnız `TASK_QUEUE.md` içindeki `ready` görev çalıştırılır. Aynı görev tek `run_id` ile sahiplenilir.

## Her run için kayıt

```yaml
run_id: RUN-YYYYMMDD-XXX
task_id: TASK-XXX
agent_role: verifier
input_versions: {}
started_at: "ISO-8601"
status: in_progress
outputs: []
checks: []
next_action: ""
```

## Dayanıklılık ilkeleri

- Adımlar idempotent tasarlanır.
- Büyük görev kontrol noktalarına bölünür.
- Retry sayısı sınırlıdır; aynı hata körlemesine tekrarlanmaz.
- Girdi sürümü değişirse eski run devam etmez.
- Agent kapanırsa state dosyasından yeniden başlanır.
- İnsan durdurma ve onay noktaları görünürdür.

## Dosya güncelleme sırası

Görev çıktısı → verifier sonucu → değişiklik talebi → insan onayı gerekiyorsa bekle → patch → tekrar doğrulama → task durumu → project state önerisi.

## Eşzamanlılık

- Aynı source-of-truth dosyasına iki agent yazamaz.
- Research ve mockup bağımsız çalışabilir; karar dosyasına doğrudan yazamaz.
- Birleştirme öncesi girdi sürümleri yeniden kontrol edilir.

## Uzun dönem bakım

- `TASK_QUEUE.md`: güncel durum; geçmiş tamamlananlar aylık arşive taşınır.
- `PROJECT_STATE.md`: kısa ve güncel; ayrıntılı log değildir.
- `VERIFICATION_LOG.md`: append-only.
- `DECISIONS.md`: append-only karar izi.
- Büyük ham agent logları kalıcı ürün hafızası sayılmaz.

Bu belge çalışan scheduler tanımlamaz; Cursor için operasyon sözleşmesidir.

