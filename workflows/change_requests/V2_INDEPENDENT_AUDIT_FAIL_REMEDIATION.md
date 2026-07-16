---
id: OPS-CHG-20260716-002
title: "Surfacely Experience V2 — Independent audit fail remediation"
project: "Surfacely"
document_type: "change_request_instruction"
version: "1.0.0"
status: "completed"
language: "tr"
owner: "Orchestrator"
created_at: "2026-07-16"
updated_at: "2026-07-16"
depends_on: ["OPS-CHG-20260716-001", "OPS-TASK-001"]
---

# V2 independent audit fail remediation

TASK-020. TASK-019 paketinin bağımsız audit'i FAILED; bu change request fail bulgularını kapatır. Cursor self-verification — pending independent re-audit.

## Bağımsız audit sonucu (TASK-019 paketi)

Bağımsız audit FAILED. Bu kayıt bağımsız geçiş iddiası değildir; TASK-020 remediation sonrası durum `ready_for_independent_reaudit`.

## Kapsam — kapatılan bulgular

- `--v2-mkt-navy` tanımlandı (`#000521`) — `tokens.css` base + site-theme
- CSS custom property checker eklendi
- Proje ikonları kontrast (vs white): speaksprint `#1d4ed8` (6.70:1), orbitkit `#6d28d9` (7.10:1), nimbus `#c2410c` (5.18:1)
- Full-page Axe (scoped-only değil) — tüm workspace route'ları + 3 proje
- App header landmark düzeltmesi (`section aria-labelledby`)
- VS → `t.try.results.vs`; HI `बनाम`
- V2 parity **575/575**; V1 218/218
- Akış (CURRENT): marketing → no-account try → first value → workspace (mock auth birincil akıştan V2.6'da tarihsel olarak kaldırıldı)
- Toolchain: Vite 6.4.3, esbuild 0.28.1, @vitejs/plugin-react 5.2.0
- Testler: unit+checkers `npm test`; e2e genişletildi; a11y 15 test

## Korunan sınırlar

- V2 varsayılan; V1 `?experience=v1` ile dondurulmuş
- V1 parity 218/218; V2 parity 575/575
- Gerçek entegrasyon yok
- Production kod kapısı kapalı (TASK-010 blocked)
- Hindistan araştırması başlatılmadı
- Root'ta yalnız 4 markdown dosyası
- TASK-019 `completed` durumu ve tamamlanma tarihi değiştirilmedi

## Etkilenen dosyalar

- `README.md`
- `PROJECT_STATE.md`
- `INDEX.md`
- `mockup/prototype/README.md`
- `mockup/prototype/V2_BUILD_PLAN.md`
- `mockup/prototype/V2_BUILD_REPORT.md`
- `mockup/prototype/V2_VERIFICATION_REPORT.md`
- `mockup/prototype/_instructions/v2/99_STATE.md`
- `workflows/TASK_QUEUE.md`
- `workflows/verification/VERIFICATION_LOG.md`
- `workflows/change_requests/V2_INDEPENDENT_AUDIT_FAIL_REMEDIATION.md` (bu dosya)
- `mockup/prototype/src/` (remediation kod değişiklikleri)
- `mockup/prototype/tools/` (checker eklentileri)

## Doğrulama

- `VER-20260716-002`
- Actor: `Cursor self-verification — pending independent re-audit`
- Verdict: `ready_for_independent_reaudit` (bağımsız audit geçişi veya bağımsız re-audit pass değildir)
