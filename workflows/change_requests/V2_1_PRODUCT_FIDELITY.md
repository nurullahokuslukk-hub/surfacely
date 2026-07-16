---
id: OPS-CHG-20260715-003
title: "Surfacely Experience V2.1 — Ürün sadakati, scroll fix, sentetik API yüzeyi"
project: "Surfacely"
document_type: "change_request_instruction"
version: "1.0.1"
status: "completed"
language: "tr"
owner: "Founder"
created_at: "2026-07-15"
updated_at: "2026-07-15"
depends_on: ["GOV-STATE-001", "OPS-TASK-001", "OPS-CHG-20260715-002"]
---

# V2.1 — ürün sadakati, scroll fix, sentetik API yüzeyi

## Amaç

V2 mühüründen sonra Founder-yetkili polish: SITE_HOME kayma/scroll düzeltmesi, marketing + workspace ürün sadakati, sentetik Developer/API yüzeyi. Gerçek ağ/auth/backend yok. API anahtarı toplanmaz.

## Founder onay

Plan onayı (2026-07-15): implementasyon yetkili. TASK-011 tarihsel `completed` korunur; yeni iş TASK-012.

## Target files

- `mockup/prototype/src/v2/**` (site, workspace, i18n, styles)
- `mockup/prototype/V2_COPY_CONTRACT.md`, `V2_SCREEN_MAP.md`, `V2_BUILD_PLAN.md`
- `mockup/prototype/_instructions/v2/15_V2_1_PRODUCT_FIDELITY.md`, `99_STATE.md`
- `workflows/TASK_QUEUE.md` (TASK-012)
- `PROJECT_STATE.md` (kapanışta türetilmiş)
- İsteğe bağlı kısa hiza notu: `docs/product/PRODUCT.md` (mockup Developer yüzeyi; L4 kapsam genişletmesi değil)

## Korunan

- 17 V2 route kimliği (yeni route yok; API = SITE_HOME bölümü + WS_DATA paneli)
- package.json / package-lock.json
- Gerçek fetch/API/OAuth/database/payment
- V1 baseline ve tarihsel hashler
- Desktop amendment (`93_DESKTOP_SCOPE_AMENDMENT.md`)

## Validation

- build + V1/V2 locale parity
- SITE_HOME overflow 0 (390/1440); sticky anchor düzgün
- WS_DATA API paneli; network scan 0
- Yeni TD’ler resolved

## Durma

Yeni dependency, Vite major, gerçek entegrasyon veya API anahtarı akışı gerekirse dur.
