---
id: OPS-MIG-001
title: "Surfacely Dokümantasyon Taşıma Raporu"
project: "Surfacely"
document_type: "migration_report"
version: "1.0.1"
status: "active"
language: "tr"
owner: "Documentation"
created_at: "2026-07-13"
updated_at: "2026-07-13"
depends_on: ["ENG-PROMPT-001", "GOV-LOC-001", "OPS-VER-001"]
---

# Surfacely Dokümantasyon Taşıma Raporu

Bu rapor `CURSOR_MASTER_PROMPT.md` (ENG-PROMPT-001) uygulanarak yapılan düz inbox → kesin mimari taşımasını belgeler. Hiçbir dosya silinmemiştir; taşıma dosya kaybı olmadan tamamlanmıştır.

## 1. Özet

- Başlangıç: 67 belge tek düz klasörde (root).
- Sonuç: Master prompt'taki kesin klasör yapısı kuruldu; 67 belgenin tümü hedefine taşındı.
- Root'ta yalnız 4 başlangıç dosyası kaldı: `README.md`, `AGENTS.md`, `PROJECT_STATE.md`, `INDEX.md`.
- Ek olarak 3 doğrulama raporu `workflows/verification/` altında üretildi.
- Tahmin yürütülmedi: her dosya master prompt listesindeki açık bir hedefe eşlendi; listede olmayan dosya bulunmadı.

## 2. Oluşturulan klasör yapısı

```text
surfacely/
├── README.md, AGENTS.md, PROJECT_STATE.md, INDEX.md
├── docs/
│   ├── governance/ product/ experience/ data/ architecture/
│   ├── strategy/ research/ presentation/ workflows/ handoff/
├── mockup/fixtures/
├── workflows/ (TASK_QUEUE.md, change_requests/, verification/)
└── archive/ (source_materials/, decision_packets/, package_validations/, superseded_candidates/unclassified/)
```

## 3. Taşınan dosyalar (kaynak → hedef)

### Kökte kalan (4)

| Dosya | Konum |
|---|---|
| `README.md` | kök (değişmedi) |
| `AGENTS.md` | kök (değişmedi) |
| `PROJECT_STATE.md` | kök (değişmedi) |
| `INDEX.md` | kök (yol/ağaç bilgisi güncellendi) |

### `docs/governance/` (6)

`STANDARD.md`, `DECISIONS.md`, `RULES.md`, `FRONTMATTER_RULES.md`, `OPEN_QUESTIONS.md`, `DUPLICATE_RESOLUTION_RULES.md`

### `docs/product/` (4)

`THESIS.md`, `PRODUCT.md`, `MVP_SCOPE.md`, `FREE_AUDIT.md`

### `docs/experience/` (5)

`USER_JOURNEYS.md`, `MOCKUP_SPEC.md`, `MOCKUP_COPY.md`, `SCREEN_STATE_MATRIX.md`, `PROTOTYPE_ACCEPTANCE_TESTS.md`

### `mockup/fixtures/` (3, sentetik)

`SYNTHETIC_DEMO_PROJECT.md`, `SYNTHETIC_FIXTURES.md`, `AUDIT_EXAMPLE.md`

### `docs/data/` (4)

`DATA_SOURCES.md`, `DATA_DICTIONARY.md`, `CONSENT_AND_PRIVACY.md`, `INSIGHT_ENGINE.md`

### `docs/architecture/` (3)

`SYSTEM_ARCHITECTURE.md`, `PROJECT_MAP.md`, `FILE_LOCATION_MAP.md`

### `docs/strategy/` (1)

`MOAT.md`

### `docs/research/` (1)

`INDIA_RESEARCH_PLAN.md`

### `docs/presentation/` (2)

`DEMO_SCRIPT_AYKUT.md`, `AYKUT_DEMO_FINAL.md`

### `docs/workflows/` (6)

`WORKFLOW_OPERATIONS.md`, `CHANGE_REQUESTS.md`, `VERIFICATION_PROTOCOL.md`, `CURSOR_BUILD_PLAN.md`, `CURSOR_HANDOFF.md`, `CURSOR_MASTER_PROMPT.md`

### `workflows/` (1)

`TASK_QUEUE.md`

### `docs/handoff/` (2)

`FINAL_HANDOFF.md`, `FINAL_MANIFEST.md`

### `archive/decision_packets/` (7)

`FOUNDER_DECISION_MATRIX.md`, `AUDIT_SCOPE_OPTIONS.md`, `AUDIT_OUTPUT_OPTIONS.md`, `SCORING_POLICY_OPTIONS.md`, `SYNTHETIC_DEMO_OPTIONS.md`, `AYKUT_GOAL_OPTIONS.md`, `DECISION_RESPONSE_TEMPLATE.md`

### `archive/package_validations/` (8)

`VALIDATION.md`, `PACKAGE_02_VALIDATION.md` … `PACKAGE_08_VALIDATION.md`

### `archive/source_materials/` (10, `SOURCE_` önekli)

`SOURCE_01_bilissel_zorluklar_sentez.md`, `SOURCE_02_MobileAction_2030_Birlesik_Rapor.docx`, `SOURCE_03_Claude.pdf`, `SOURCE_04_driftguard_full_memory.md`, `SOURCE_05_driftguard_v2.md`, `SOURCE_06_driftguard_system_map.md`, `SOURCE_07_driftguard_research_01_demand.md`, `SOURCE_08_driftguard_v3.md`, `SOURCE_09_mobileaction_analiz_raporu_tr.md`, `SOURCE_10_surfacely_full_context_handoff.md`

## 4. Değiştirilen referanslar

Repoda gerçek göreli Markdown link'i (köşeli parantez metni + parantez içinde `.md` hedefi biçiminde) veya `./` / `../` yol referansı bulunmadı; dosya adları yalnız inline `code` metni olarak geçtiği için taşımadan sonra kırılan link olmadı. Yalnızca yol/ağaç bilgisi taşıyan iki türetilmiş/harita dosyası yeni gerçeğe göre güncellendi:

| Dosya | Değişiklik | Sürüm |
|---|---|---|
| `docs/architecture/FILE_LOCATION_MAP.md` | `docs/` yerleşim tablosu tüm alt klasörlerle güncellendi; `docs/guides/` → `docs/workflows/`; `archive/legacy_driftguard/` → `archive/source_materials/`; arşiv yerleşim tablosu eklendi | 1.0.0 → 1.1.0, `proposed_for_cursor` → `active` |
| `INDEX.md` | Belge haritasına `Konum` sütunu ve yeni klasörler eklendi; legacy kaynak notu `archive/source_materials/` olarak güncellendi; mevcut `MOCKUP_COPY.md` "eksik gelecek belgeleri" listesinden çıkarıldı | 1.0.0 → 1.1.0 |

`PROJECT_STATE.md` içinde yol/ağaç bilgisi bulunmadığından (dosyalar yalnız ad ile anılıyor) içerik değiştirilmedi. Stratejik metin, karar içeriği ve ürün kapsamı hiçbir dosyada değiştirilmedi. Frontmatter `depends_on` alanları belge ID'si olduğundan yola dönüştürülmedi.

## 5. İnsan kararı gereken noktalar

Bu taşımada çelişki, tekrar eden güncel belge, listede olmayan dosya veya korunan kararı etkileyen durum bulunmadı; bu nedenle durma koşulu tetiklenmedi ve kurucu kararı gereken açık nokta oluşmadı.

Not: `FILE_LOCATION_MAP.md`'nin taşımadan önceki eski hâli, master prompt yapısından farklı bir taslaktı (ör. `docs/guides/`, `archive/legacy_driftguard/`, `workflows/VERIFICATION_LOG.md`). Master prompt Bölüm 20 bu haritayı yeni gerçekle uyumlulaştırmayı açıkça istediği için bu bir çelişki değil, beklenen bir güncellemedir.

## 6. Post-audit notu (2026-07-13, dokümantasyon remediation)

Bu tarihsel taşıma kaydı değiştirilmemiştir. Taşımadan sonra bağımsız bir dokümantasyon audit'i yapılmış ve bulunan tutarsızlıklar ayrı bir remediation görevinde düzeltilmiştir. Özet:

- Frontmatter standardı `STANDARD.md` ve `FRONTMATTER_RULES.md` arasında kompakt çekirdek + isteğe bağlı genişletilmiş model olarak birleştirildi.
- Eksik `updated_at` alanları eklendi; ilgili belgelerin sürümleri yükseltildi.
- Yaşayan mockup/durum belgeleri (`PROJECT_STATE.md`, `MOCKUP_SPEC.md`, `FREE_AUDIT.md`, `DEMO_SCRIPT_AYKUT.md`) DEC-2026-011–018 ile eşitlendi.
- Eski yol referansları (`archive/legacy_driftguard/`, `docs/guides/`, eski build ağacı) gerçek yapıyla düzeltildi.
- `FINAL_MANIFEST.md`'ye frontmatter eklendi (GOV-MAN-001).
- Sentetik fixture sözleşmesi tam etiketlenmiş YAML nesnelerine dönüştürüldü.
- Doğrulama günlüğüne `VER-20260713-002` remediation kaydı ve `DUPLICATE_REPORT.md`'ye SOURCE_10 düzeltmesi eklendi.

Ayrıntılı sonuçlar `VERIFICATION_LOG.md` içindeki `VER-20260713-002` kaydındadır. Documentation Architecture V1 checkpoint için son bağımsız doğrulama ayrıca yapılacaktır.
