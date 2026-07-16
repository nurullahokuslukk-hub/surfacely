---
id: OPS-CHG-20260716-001
title: "Surfacely Experience V2 — Independent audit remediation + clean package"
project: "Surfacely"
document_type: "change_request_instruction"
version: "1.0.0"
status: "completed"
language: "tr"
owner: "Orchestrator"
created_at: "2026-07-16"
updated_at: "2026-07-16"
depends_on: ["OPS-CHG-20260715-007", "OPS-TASK-001"]
---

# V2 independent audit remediation + clean package

TASK-019. Cursor self-verification — pending independent audit.

## Kapsam

Bağımsız audit öncesi remediation ve temiz paket hazırlığı:

- Mobil header düzeltmesi
- Hindi AI i18n düzeltmesi
- Kontrast WCAG AA
- Color tokens
- Vite/esbuild toolchain (Vite 6.4.3, esbuild 0.28.1, @vitejs/plugin-react 5.2.0)
- `npm audit --audit-level=moderate`: 0
- Test suite: `npm test` 11, `test:e2e` 21, `test:a11y` 5 — hepsi geçti
- WorkspaceScreen split
- Bundled font `@fontsource/noto-sans-devanagari` (OFL) — `THIRD_PARTY_NOTICES.md`
- Docs drift düzeltmesi

## Korunan sınırlar

- V2 varsayılan; V1 `?experience=v1` ile dondurulmuş
- V1 parity 218/218; V2 parity 572/572
- Gerçek entegrasyon yok
- Production kod kapısı kapalı (TASK-010 blocked)
- Hindistan araştırması başlatılmadı
- Root'ta yalnız 4 markdown dosyası

## Etkilenen dosyalar

- `README.md`
- `PROJECT_STATE.md`
- `INDEX.md`
- `mockup/prototype/README.md`
- `mockup/prototype/V2_BUILD_REPORT.md`
- `mockup/prototype/V2_VERIFICATION_REPORT.md`
- `mockup/prototype/_instructions/v2/99_STATE.md`
- `mockup/prototype/THIRD_PARTY_NOTICES.md`
- `docs/handoff/FINAL_HANDOFF.md`
- `workflows/TASK_QUEUE.md`
- `workflows/verification/VERIFICATION_LOG.md`
- `workflows/change_requests/V2_AUDIT_REMEDIATION.md` (bu dosya)
- `mockup/prototype/src/` (remediation kod değişiklikleri)

## Doğrulama

- `VER-20260716-001`
- Actor: `Cursor self-verification — pending independent audit`
- Verdict: `ready_for_independent_audit` (bağımsız audit geçişi değildir)
