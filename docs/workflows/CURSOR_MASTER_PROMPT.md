---
id: ENG-PROMPT-001
title: "Surfacely Cursor Ana Kurulum Promptu"
project: "Surfacely"
document_type: "cursor_master_prompt"
version: "2.1.0"
status: "superseded"
language: "tr"
owner: "Founder"
created_at: "2026-07-13"
updated_at: "2026-07-15"
depends_on: ["ENG-HAND-001", "GOV-LOC-001", "OPS-VER-001", "GOV-DUP-001"]
---

# Surfacely Cursor Ana Kurulum Promptu V2

> **Bu dosya tamamlanmış tek seferlik inbox migration promptudur; tekrar çalıştırılmamalıdır.**
>
> Güncel V2 başlangıcı: [`../../mockup/prototype/_instructions/v2/00_START_HERE.md`](../../mockup/prototype/_instructions/v2/00_START_HERE.md)
>
> Eski “ready” iddiası kaldırıldı. Güncel SoT (`workflows/TASK_QUEUE.md`): TASK-006 = `completed`. Aşağıdaki gövde migration anının tarihsel snapshot’ıdır; yeniden çalıştırılmamalıdır.

Bu klasör Surfacely projesinin düz dokümantasyon inbox'ıdır. Önce hiçbir dosyayı silmeden envanter çıkar; sonra aşağıdaki kesin mimariyi kur ve dosyaları belirtilen hedeflere taşı.

## 1. Kesin yasaklar

Bu görevde ürün kodu, frontend, backend, API, OAuth, veritabanı, ödeme, deployment, agent servisi veya mockup kodu yazma. Paket yöneticisi çalıştırma ve dependency kurma.

Korunan kararları değiştirme: Surfacely adı, Hindistan birincil pazarı, Serious Indie ICP, docs-first süreç, DEC-2026-011–018, veri minimizasyonu ve kod kapısı.

## 2. Önce okunacaklar

Sırasıyla `AGENTS.md`, `PROJECT_STATE.md`, `DECISIONS.md`, `README.md`, `RULES.md`, `DUPLICATE_RESOLUTION_RULES.md`, `FILE_LOCATION_MAP.md`, `FINAL_MANIFEST.md` ve bu dosyayı oku.

## 3. Kurulacak kesin klasör yapısı

```text
surfacely/
├── README.md
├── AGENTS.md
├── PROJECT_STATE.md
├── INDEX.md
├── docs/
│   ├── governance/
│   ├── product/
│   ├── experience/
│   ├── data/
│   ├── architecture/
│   ├── strategy/
│   ├── research/
│   ├── presentation/
│   ├── workflows/
│   └── handoff/
├── mockup/
│   └── fixtures/
├── workflows/
│   ├── TASK_QUEUE.md
│   ├── change_requests/
│   └── verification/
└── archive/
    ├── source_materials/
    ├── decision_packets/
    ├── package_validations/
    └── superseded_candidates/
```

## 4. Kökte kalacak dosyalar

- `README.md` → `README.md`
- `AGENTS.md` → `AGENTS.md`
- `PROJECT_STATE.md` → `PROJECT_STATE.md`
- `INDEX.md` → `INDEX.md`

## 5. Yönetişim

`docs/governance/` altına taşı:

- `STANDARD.md`
- `DECISIONS.md`
- `RULES.md`
- `FRONTMATTER_RULES.md`
- `OPEN_QUESTIONS.md`
- `DUPLICATE_RESOLUTION_RULES.md`

## 6. Ürün

`docs/product/` altına taşı:

- `THESIS.md`
- `PRODUCT.md`
- `MVP_SCOPE.md`
- `FREE_AUDIT.md`

## 7. Deneyim ve mockup spesifikasyonu

`docs/experience/` altına taşı:

- `USER_JOURNEYS.md`
- `MOCKUP_SPEC.md`
- `MOCKUP_COPY.md`
- `SCREEN_STATE_MATRIX.md`
- `PROTOTYPE_ACCEPTANCE_TESTS.md`

## 8. Sentetik mockup fixture'ları

`mockup/fixtures/` altına taşı:

- `SYNTHETIC_DEMO_PROJECT.md`
- `SYNTHETIC_FIXTURES.md`
- `AUDIT_EXAMPLE.md`

Bu klasördeki her veri sentetik kalmalıdır.

## 9. Veri ve gizlilik

`docs/data/` altına taşı:

- `DATA_SOURCES.md`
- `DATA_DICTIONARY.md`
- `CONSENT_AND_PRIVACY.md`
- `INSIGHT_ENGINE.md`

## 10. Mimari ve proje haritaları

`docs/architecture/` altına taşı:

- `SYSTEM_ARCHITECTURE.md`
- `PROJECT_MAP.md`
- `FILE_LOCATION_MAP.md`

## 11. Strateji

`docs/strategy/` altına taşı:

- `MOAT.md`

## 12. Araştırma

`docs/research/` altına taşı:

- `INDIA_RESEARCH_PLAN.md`

## 13. Sunum

`docs/presentation/` altına taşı:

- `DEMO_SCRIPT_AYKUT.md`
- `AYKUT_DEMO_FINAL.md`

## 14. Workflow ve Cursor belgeleri

`docs/workflows/` altına taşı:

- `WORKFLOW_OPERATIONS.md`
- `CHANGE_REQUESTS.md`
- `VERIFICATION_PROTOCOL.md`
- `CURSOR_BUILD_PLAN.md`
- `CURSOR_HANDOFF.md`
- `CURSOR_MASTER_PROMPT.md` — işlemin sonunda buraya taşınabilir

`TASK_QUEUE.md` dosyasını `workflows/TASK_QUEUE.md` konumuna taşı.

## 15. Final handoff

`docs/handoff/` altına taşı:

- `FINAL_HANDOFF.md`
- `FINAL_MANIFEST.md`

## 16. Onaylanmış kararların tarihsel seçenek paketleri

Aşağıdaki dosyalar artık güncel karar kaynağı değildir; `archive/decision_packets/` altına taşı:

- `FOUNDER_DECISION_MATRIX.md`
- `AUDIT_SCOPE_OPTIONS.md`
- `AUDIT_OUTPUT_OPTIONS.md`
- `SCORING_POLICY_OPTIONS.md`
- `SYNTHETIC_DEMO_OPTIONS.md`
- `AYKUT_GOAL_OPTIONS.md`
- `DECISION_RESPONSE_TEMPLATE.md`

Silme; karar geçmişi olarak koru.

## 17. Paket doğrulama raporları

Aşağıdakileri `archive/package_validations/` altına taşı:

- `VALIDATION.md`
- `PACKAGE_02_VALIDATION.md`
- `PACKAGE_03_VALIDATION.md`
- `PACKAGE_04_VALIDATION.md`
- `PACKAGE_05_VALIDATION.md`
- `PACKAGE_06_VALIDATION.md`
- `PACKAGE_07_VALIDATION.md`
- `PACKAGE_08_VALIDATION.md`

## 18. Kaynak materyaller

Adı `SOURCE_` ile başlayan bütün `.md`, `.pdf` ve `.docx` dosyalarını `archive/source_materials/` altına taşı. Bunların içeriğini yeniden yazma ve güncel karar kaynağı yapma.

## 19. Tekrar eden veya eşleşmeyen dosyalar

1. Aynı isim veya ID varsa `DUPLICATE_RESOLUTION_RULES.md` uygula.
2. Güncel canonical kopyayı yukarıdaki hedefe taşı.
3. Seçilmeyen kopyayı silmeden `archive/superseded_candidates/` altına taşı.
4. Yukarıdaki listede olmayan dosyayı tahminle yerleştirme; `archive/superseded_candidates/unclassified/` altına taşı ve raporla.

Canonical göstergeler (tarihsel migration snapshot — migration anı için yazılmıştır):

- `DECISIONS.md` sürümü en az `1.1.0` olmalı ve DEC-2026-011–018 bulunmalı.
- `PROJECT_STATE.md` sürümü en az `1.2.0` olmalı.
- `TASK_QUEUE.md` içinde TASK-006 migration tamamlanma hedefi olarak işlenmişti. **Güncel SoT:** TASK-006 = `completed` (2026-07-15). Bu promptu yeniden çalıştırma.
- `SYNTHETIC_DEMO_PROJECT.md` SpeakSprint'i tanımlamalı.

## 20. Taşıma sonrası güncellemeler

- Bütün Markdown dosya referanslarını yeni göreli yollara göre güncelle.
- Frontmatter `depends_on` alanları belge ID'si olduğu için onları dosya yoluna dönüştürme.
- `INDEX.md`, `FILE_LOCATION_MAP.md` ve gerekirse `PROJECT_STATE.md` içindeki yol/ağaç bilgilerini yeni gerçekle uyumlu hâle getir.
- Stratejik metin, karar içeriği veya ürün kapsamını değiştirme.

## 21. Doğrulama

Şunları çalıştır ve sonucu kaydet:

- UTF-8 kontrolü.
- Frontmatter ayrıştırma.
- Benzersiz ID.
- Bütün `depends_on` ID'lerinin varlığı.
- Kırık göreli Markdown link/referansı.
- Aynı canonical dosyadan birden fazla kopya kalmaması.
- SOURCE dosyalarının yalnız arşivde olması.
- DEC-2026-011–018 ve SpeakSprint kararlarının korunması.
- Root'ta yalnız dört başlangıç Markdown dosyasının kalması.

## 22. Oluşturulacak raporlar

- `workflows/verification/MIGRATION_REPORT.md`
- `workflows/verification/DUPLICATE_REPORT.md`
- `workflows/verification/VERIFICATION_LOG.md`

Raporlarda taşınan dosyalar, arşivlenen kopyalar, değiştirilen referanslar, test sonuçları ve insan kararı gereken noktalar bulunmalı.

## 23. Durma koşulları

Aynı ID için anlamı farklı iki güncel belge, eksik source-of-truth, veri kaybı riski veya korunan kararı etkileyen çelişki bulursan seçim yapmadan dur ve sor.

Bu görev yalnız dokümantasyon mimarisi tamamlanıp doğrulama raporu verildiğinde biter.
