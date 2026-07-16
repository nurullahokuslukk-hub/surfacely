---
id: GOV-IDX-001
title: "Surfacely Dokümantasyon İndeksi"
project: "Surfacely"
document_type: "documentation_index"
version: "1.1.5"
status: "active"
language: "tr"
owner: "Documentation"
created_at: "2026-07-13"
updated_at: "2026-07-16"
depends_on: ["GOV-STD-001"]
---

# Surfacely Dokümantasyon İndeksi

## 1. Başlangıç okuma sırası

1. `PROJECT_STATE.md` — Şu an neredeyiz?
2. `DECISIONS.md` — Hangi kararlar kilitli?
3. `THESIS.md` — Hangi kalıcı problemi çözüyoruz?
4. `PRODUCT.md` — Ürün ne ve ne değil?
5. `MVP_SCOPE.md` — Bu aşamada ne yapılacak?
6. `OPEN_QUESTIONS.md` — Neleri henüz bilmiyoruz?
7. `AGENTS.md` — Agent'lar nasıl çalışacak?

## 2. Belge haritası

| Alan | Konum | Dosyalar | Ana gerçek |
|---|---|---|---|
| Yönetişim | kök + `docs/governance/` | `AGENTS.md`, `PROJECT_STATE.md` (kök); `STANDARD.md`, `DECISIONS.md`, `RULES.md`, `FRONTMATTER_RULES.md`, `OPEN_QUESTIONS.md`, `DUPLICATE_RESOLUTION_RULES.md` | Karar, yetki ve durum |
| Ürün | `docs/product/` | `THESIS.md`, `PRODUCT.md`, `MVP_SCOPE.md`, `FREE_AUDIT.md` | Problem, kullanıcı ve kapsam |
| Deneyim | `docs/experience/` | `USER_JOURNEYS.md`, `MOCKUP_SPEC.md`, `MOCKUP_COPY.md`, `SCREEN_STATE_MATRIX.md`, `PROTOTYPE_ACCEPTANCE_TESTS.md` | Akış ve ekranlar |
| Veri | `docs/data/` | `DATA_SOURCES.md`, `DATA_DICTIONARY.md`, `CONSENT_AND_PRIVACY.md`, `INSIGHT_ENGINE.md` | Kaynak, alan ve izin |
| Mimari | `docs/architecture/` | `SYSTEM_ARCHITECTURE.md`, `PROJECT_MAP.md`, `FILE_LOCATION_MAP.md` | Kanıttan öneriye sistem ve harita |
| Strateji ve araştırma | `docs/strategy/`, `docs/research/` | `MOAT.md`; `INDIA_RESEARCH_PLAN.md`; `SURFACELY_INDIA_EVIDENCE_DECISION_PACK_2026-07-16.md`; `SURFACELY_INDIA_FIELD_RESEARCH_KIT_2026-07-16.md` | Savunulabilirlik ve pazar testi; desk research COMPLETE; field BLOCKED/PENDING |
| Sunum | `docs/presentation/` | `DEMO_SCRIPT_AYKUT.md`, `AYKUT_DEMO_FINAL.md` | Uzman demo anlatısı |
| Mockup fixtures | `mockup/fixtures/` | `SYNTHETIC_DEMO_PROJECT.md`, `SYNTHETIC_FIXTURES.md`, `AUDIT_EXAMPLE.md` | Sentetik demo verisi |
| V2 mockup plan ve uygulama | `mockup/prototype/` | `V2_BUILD_PLAN.md`, `V2_BUILD_REPORT.md`, `V2_VERIFICATION_REPORT.md`, `V2_SCREEN_MAP.md`, `V2_COPY_CONTRACT.md`, `_instructions/v2/00_START_HERE.md`, `_instructions/v2/99_STATE.md` | V2 sentetik deneyim (varsayılan); 14 route; TR/HI/en-IN **598/598/598**; TASK-025 `ready_for_independent_reaudit`; live https://surfacely-india-mockup.vercel.app/?experience=v2&market=in |
| Workflow ve uygulama | `docs/workflows/`, `workflows/` | `WORKFLOW_OPERATIONS.md`, `CHANGE_REQUESTS.md`, `VERIFICATION_PROTOCOL.md`, `CURSOR_BUILD_PLAN.md`, `CURSOR_HANDOFF.md`, `CURSOR_MASTER_PROMPT.md`; `workflows/TASK_QUEUE.md` | Repo ve iş akışı kurulumu |
| Handoff | `docs/handoff/` | `FINAL_HANDOFF.md`, `FINAL_MANIFEST.md` | Teslim özeti |
| Arşiv | `archive/` | `source_materials/`, `decision_packets/`, `package_validations/`, `superseded_candidates/` | Tarihsel kaynak ve seçenek paketleri |

## 3. Source-of-truth önceliği

1. Kullanıcının güncel açık kararı.
2. `DECISIONS.md`.
3. Alanın source-of-truth belgesi.
4. `PROJECT_STATE.md`.
5. Araştırma belgeleri.
6. Tarihsel DriftGuard belgeleri.

Çelişki sessizce çözülmez; `OPEN_QUESTIONS.md` veya karar kaydı açılır.

## 4. Durum etiketleri

- `approved_initial`: İlk onaylı yön.
- `active`: Yaşayan belge.
- `draft_*`: Karar veya doğrulama bekliyor.
- `conceptual`: Uygulanmış teknik özellik değil.
- `approved_direction_not_proven`: Stratejik yön; henüz sonuç kanıtı yok.

## 5. Legacy kaynaklar

`SOURCE_` önekli belgeler (eski `driftguard_*` dosyaları dâhil) `archive/source_materials/` altında tarihsel kaynaklardır. Yeni proje adı Surfacely'dir. Legacy belgeler yeni kararları geçersiz kılamaz; tarihsel gerekçe ve karşıt kanıt için korunur.

## 6. Eksik gelecek belgeleri

- `INDIA_STRATEGY.md` — Araştırma sonrası pazar kararı.
- `PRICING.md` — Ödeme isteği doğrulaması sonrası.
- `PROJECT_HISTORY.md` — İsim ve evrim tarihçesi.
- `THREAT_MODEL.md` — Kod kapısından önce.
- `API_FEASIBILITY.md` — Sağlayıcı resmî belgeleriyle.

## 7. Agent başlangıç kuralı

Her agent önce `PROJECT_STATE.md`, `DECISIONS.md`, görev alanı belgesi ve `OPEN_QUESTIONS.md` dosyalarını okur. İş sonunda doğrulama sonucu ve state güncelleme önerisi üretir.

