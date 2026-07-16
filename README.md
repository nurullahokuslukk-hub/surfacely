---
id: GOV-README-001
title: "Surfacely Repository Girişi"
project: "Surfacely"
document_type: "repository_readme"
version: "1.0.6"
status: "active"
language: "tr"
owner: "Founder"
created_at: "2026-07-13"
updated_at: "2026-07-16"
depends_on: ["GOV-IDX-001", "GOV-STATE-001"]
---

# Surfacely

Surfacely, AI builder kullanıcılarının uygulamalarını doğru anlatma, bulunabilirlik problemlerini teşhis etme ve iyileştirme sonuçlarını zaman içinde öğrenme problemine odaklanan docs-first bir ürün projesidir.

## Güncel durum

- Ürün adı: Surfacely.
- Birincil pazar kararı: Hindistan.
- Birincil ICP: Serious Indie AI builder kullanıcıları.
- Aşama: V1 sentetik prototip functional baseline olarak donduruldu (`?experience=v1`). Surfacely Experience V2 full sentetik mockup tamamlandı (Aşama 01–14 + V2.1–V2.7); varsayılan deneyim V2. India validation: `?experience=v2&market=in`. TASK-019–021 bağımsız FAIL; TASK-024 bağımsız re-audit **FAILED**; TASK-025 remediation tamamlandı; durum `ready_for_independent_reaudit` (Cursor self-verification — pending independent re-audit). V2: 14 route, **TR/HI/en-IN 598/598/598**, current product/code debt 0. Canlı mockup: https://surfacely-india-mockup.vercel.app/?experience=v2&market=in.
- Çalışan production ürün, gerçek API veya gerçek kullanıcı verisi: Yok.
- Kod kapısı: V2 yalnız sentetik mockup; production kod (TASK-010) blocked. India desk research: **COMPLETE**. Field testing: **BLOCKED/PENDING** independent pass. Production gate: **CLOSED**.

## Live interactive mockup

[View the Surfacely India mockup](https://surfacely-india-mockup.vercel.app/?experience=v2&market=in)

Static interactive prototype using synthetic demo data. No account required. This is not a production product.

## İlk okunacaklar

1. `PROJECT_STATE.md`
2. `DECISIONS.md`
3. `INDEX.md`
4. `THESIS.md`
5. `PRODUCT.md`
6. `MVP_SCOPE.md`
7. `OPEN_QUESTIONS.md`
8. `AGENTS.md`

## Ana kurallar

- Bilinmeyen bilgi uydurulmaz.
- Araştırma bulgusu kurucu kararı sayılmaz.
- DriftGuard belgeleri tarihsel kaynaktır.
- Mockup verisi sentetiktir.
- Korunan kararlar insan onayı olmadan değiştirilemez.
- Agent, görevi tamamlamadan önce doğrulama protokolünü çalıştırır.

## Repo kullanımı

Dosya yerleri `FILE_LOCATION_MAP.md`, çalışma akışı `WORKFLOW_OPERATIONS.md`, biçim `FRONTMATTER_RULES.md`, genel sınırlar `RULES.md` ve Cursor başlangıcı `CURSOR_HANDOFF.md` tarafından yönetilir.
