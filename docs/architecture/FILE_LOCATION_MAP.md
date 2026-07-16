---
id: GOV-LOC-001
title: "Surfacely Dosya Yerleşim Haritası"
project: "Surfacely"
document_type: "file_location_map"
version: "1.2.0"
status: "active"
language: "tr"
owner: "Documentation"
created_at: "2026-07-13"
updated_at: "2026-07-13"
depends_on: ["ENG-CUR-001", "GOV-MAP-001"]
---

# Surfacely Dosya Yerleşim Haritası

## Kök dosyalar

| Dosya | Neden kökte? |
|---|---|
| `README.md` | İnsan başlangıç noktası |
| `AGENTS.md` | Agent başlangıç ve yetki sözleşmesi |
| `PROJECT_STATE.md` | En güncel çalışma durumu |
| `INDEX.md` | Belge navigasyonu |

## `docs/` yerleşimi

| Klasör | Dosyalar |
|---|---|
| `docs/governance/` | `STANDARD.md`, `DECISIONS.md`, `RULES.md`, `FRONTMATTER_RULES.md`, `OPEN_QUESTIONS.md`, `DUPLICATE_RESOLUTION_RULES.md` |
| `docs/product/` | `THESIS.md`, `PRODUCT.md`, `MVP_SCOPE.md`, `FREE_AUDIT.md` |
| `docs/experience/` | `USER_JOURNEYS.md`, `MOCKUP_SPEC.md`, `MOCKUP_COPY.md`, `SCREEN_STATE_MATRIX.md`, `PROTOTYPE_ACCEPTANCE_TESTS.md` |
| `docs/data/` | `DATA_SOURCES.md`, `DATA_DICTIONARY.md`, `CONSENT_AND_PRIVACY.md`, `INSIGHT_ENGINE.md` |
| `docs/architecture/` | `SYSTEM_ARCHITECTURE.md`, `PROJECT_MAP.md`, `FILE_LOCATION_MAP.md` |
| `docs/strategy/` | `MOAT.md`, gelecekte `INDIA_STRATEGY.md`, `PRICING.md` |
| `docs/research/` | `INDIA_RESEARCH_PLAN.md` ve doğrulanmış araştırma çıktıları |
| `docs/presentation/` | `DEMO_SCRIPT_AYKUT.md`, `AYKUT_DEMO_FINAL.md` |
| `docs/workflows/` | `WORKFLOW_OPERATIONS.md`, `CHANGE_REQUESTS.md`, `VERIFICATION_PROTOCOL.md`, `CURSOR_BUILD_PLAN.md`, `CURSOR_HANDOFF.md`, `CURSOR_MASTER_PROMPT.md` |
| `docs/handoff/` | `FINAL_HANDOFF.md`, `FINAL_MANIFEST.md` |

## Operasyon dosyaları

- `workflows/TASK_QUEUE.md`: yaşayan görev durumu.
- `workflows/verification/`: append-only doğrulama ve taşıma raporları (`MIGRATION_REPORT.md`, `DUPLICATE_REPORT.md`, `VERIFICATION_LOG.md`).
- `workflows/change_requests/`: tek değişiklik talebi başına dosya.
- `mockup/fixtures/`: yalnız açıkça sentetik örnek veri (`SYNTHETIC_DEMO_PROJECT.md`, `SYNTHETIC_FIXTURES.md`, `AUDIT_EXAMPLE.md`).

## Arşiv yerleşimi

| Klasör | İçerik |
|---|---|
| `archive/source_materials/` | `SOURCE_` ile başlayan tarihsel/araştırma kaynakları (`.md`, `.pdf`, `.docx`); değiştirilmez |
| `archive/decision_packets/` | Onaylanmış kararların tarihsel seçenek paketleri |
| `archive/package_validations/` | `VALIDATION.md` ve `PACKAGE_02`–`PACKAGE_08` doğrulama raporları |
| `archive/superseded_candidates/` | Seçilmeyen tekrar kopyaları; `unclassified/` alt klasörü listede olmayan dosyalar için |

## Tarihsel kaynak adı → gerçek arşiv yolu eşlemesi

Append-only kayıtlarda (`DECISIONS.md`, `STANDARD.md` doğrulama notları vb.) geçen eski DriftGuard dosya adları tarihsel referanstır ve yeniden yazılmaz. Bu adlar aşağıdaki tablo üzerinden gerçek arşiv konumuna çözülür:

| Tarihsel ad | Gerçek arşiv yolu |
|---|---|
| `driftguard_full_memory.md` | `archive/source_materials/SOURCE_04_driftguard_full_memory.md` |
| `driftguard_v2.md` | `archive/source_materials/SOURCE_05_driftguard_v2.md` |
| `driftguard_system_map.md` | `archive/source_materials/SOURCE_06_driftguard_system_map.md` |
| `driftguard_research_01_demand.md` | `archive/source_materials/SOURCE_07_driftguard_research_01_demand.md` |
| `driftguard_v3.md` | `archive/source_materials/SOURCE_08_driftguard_v3.md` |

Bu tablo, tarihsel adları güncel karar kaynağı yapmaz; yalnız arşivdeki fiziksel konuma işaret eder.

## Taşıma kuralı

Cursor taşıma öncesinde link haritası çıkarır, tek patch içinde yolları günceller, kırık link kontrolü yapar ve `INDEX.md` ile `PROJECT_STATE.md` güncelleme önerisi üretir.

