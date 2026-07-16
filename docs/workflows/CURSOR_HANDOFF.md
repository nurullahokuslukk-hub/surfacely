---
id: ENG-HAND-001
title: "Surfacely Cursor Devir Belgesi"
project: "Surfacely"
document_type: "cursor_handoff"
version: "1.0.0"
status: "ready_for_scaffold_after_founder_review"
language: "tr"
owner: "Engineering"
created_at: "2026-07-13"
updated_at: "2026-07-13"
depends_on: ["ENG-CUR-001", "GOV-LOC-001", "OPS-WF-001", "OPS-VER-001"]
---

# Surfacely Cursor Devir Belgesi

## Cursor'a görev

Onaylı Markdown belgelerinden Surfacely dokümantasyon reposunu ve mockup için boş iskeleti kur. Ürün kodu yazma.

## Başlamadan oku

`README.md`, `PROJECT_STATE.md`, `DECISIONS.md`, `INDEX.md`, `AGENTS.md`, `RULES.md`, `FILE_LOCATION_MAP.md`, `TASK_QUEUE.md`.

## İzin verilenler

- Klasör ve Markdown yerleşimi.
- Link ve frontmatter doğrulama.
- Sentetik fixture klasörü ve açıklaması.
- Workflow şablonları.
- Kırık referans düzeltme önerisi.
- Düşük riskli yazım düzeltmesi.

## Yasaklar

- Backend/frontend ürün kodu.
- Gerçek API/OAuth entegrasyonu.
- Veri tabanı, ödeme veya deployment.
- Gerçek kullanıcı verisi.
- Pazar, tez, ICP ve kapsam kararını değiştirme.
- Açık sorulara kurucu yerine cevap verme.
- DriftGuard arşivini silme veya yeniden yazma.

## İlk teslim kriterleri

- `FILE_LOCATION_MAP.md` ile uyumlu ağaç.
- Kök başlangıç dosyaları.
- Bütün ID ve link kontrollerinin raporu.
- Boş olmayan `TASK_QUEUE.md`.
- Append-only verification log şablonu.
- Mockup klasöründe gerçek/sentetik ayrımı açıklaması.
- Kod veya bağımlılık kurulmadığına dair açık rapor.

## Durma koşulları

Çelişkili karar, eksik source-of-truth, dosya kaybı riski, korunan alana değişiklik veya gerçek entegrasyon gereksinimi bulunduğunda dur ve change request üret.

## Teslim mesajı şablonu

```text
Oluşturulan/taşınan dosyalar:
Doğrulama sonucu:
Açık riskler:
İnsan kararı gerekenler:
Sonraki güvenli görev:
```

