---
id: GOV-MAP-001
title: "Surfacely Proje Haritası"
project: "Surfacely"
document_type: "project_map"
version: "1.1.0"
status: "active"
language: "tr"
owner: "Documentation"
created_at: "2026-07-13"
updated_at: "2026-07-13"
depends_on: ["GOV-IDX-001", "ARCH-SYS-001"]
---

# Surfacely Proje Haritası

## Katmanlar

| Katman | Soru | Ana belgeler |
|---|---|---|
| Yönetişim | Kim, neyi değiştirebilir? | `STANDARD.md`, `DECISIONS.md`, `AGENTS.md`, `RULES.md` |
| Durum | Şu an neredeyiz? | `PROJECT_STATE.md`, `TASK_QUEUE.md`, `OPEN_QUESTIONS.md` |
| Ürün | Ne çözüyoruz? | `THESIS.md`, `PRODUCT.md`, `MVP_SCOPE.md`, `FREE_AUDIT.md` |
| Deneyim | Kullanıcı ne görür? | `USER_JOURNEYS.md`, `MOCKUP_SPEC.md` |
| Veri | Ne alınır ve neden? | `DATA_SOURCES.md`, `DATA_DICTIONARY.md`, `CONSENT_AND_PRIVACY.md` |
| İçgörü | Veriden nasıl sonuç çıkar? | `INSIGHT_ENGINE.md` |
| Mimari | Bileşen sınırları nedir? | `SYSTEM_ARCHITECTURE.md` |
| Strateji | Nasıl ayrışır ve nasıl test edilir? | `MOAT.md`, `INDIA_RESEARCH_PLAN.md` |
| Sunum | Uzman ne görecek? | `DEMO_SCRIPT_AYKUT.md` |
| Uygulama | Cursor nasıl ilerler? | `CURSOR_BUILD_PLAN.md`, `CURSOR_HANDOFF.md` |

## Bağımlılık yönü

Kararlar → tez → ürün → kapsam → kullanıcı akışları → mockup → araştırma → teknik fizibilite → kod.

Sonraki katman önceki katmanın korunan kararını sessizce değiştiremez.

## Karar kapıları

- G1 Mockup içeriği: OQ-001, OQ-004, OQ-006, OQ-020 — **tamamlandı** (DEC-2026-011–016).
- G2 Aykut demo hedefi: OQ-019 — **tamamlandı** (DEC-2026-017); OQ-022 veri kaynağı içgörüsü görüşmede test edilecek.
- G3 Hindistan araştırması: ölçüt onayı — açık.
- G4 Veri bağlantısı: sağlayıcı, rıza, saklama ve silme — açık.
- G5 Kod: araştırma ve teknik fizibilite sonrası insan onayı — açık.

## Legacy sınırı

`archive/source_materials/` yalnız geçmiş kararları ve araştırma izini (`SOURCE_` önekli DriftGuard ve diğer tarihsel belgeler) korur. Yeni source-of-truth dosyalarıyla çeliştiğinde güncel `DECISIONS.md` uygulanır; çelişki kaydı silinmez.

