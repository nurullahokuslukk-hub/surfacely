---
id: OPS-CHG-20260716-006
title: TASK-024 en-IN semantic localisation remediation
document_type: change_request
status: independent_reaudit_failed
task_id: TASK-024
verification_log_id: VER-20260716-006
production_gate: closed
independent_result: FAILED
remediated_by: TASK-025
---

# OPS-CHG-20260716-006 — en-IN live localisation remediation

## Scope

- Full Indian English rewrite of `src/v2/i18n/enIn.ts` (598 keys; Turkish UI = 0).
- Mandatory `tools/check_v2_enin_language_purity.mjs` with adversarial fixtures.
- Visible-text E2E scan for India en-IN across marketing/try/workspace/price cells.
- Single authoritative document language (`bootDocumentLang` + `DocumentLangSync`).
- Redeploy of public static mockup to existing `surfacely-india-mockup` Vercel project.

## Independent result

**FAILED** (2026-07-16). Closed by TASK-025 / OPS-CHG-20260716-007.

## Status language

- Actor: historical Cursor self-verification; independent result FAILED
- India desk research: COMPLETE
- India field validation: BLOCKED/PENDING independent pass
- Production gate: CLOSED

## Rollback

Revert `enIn.ts`, document-lang helpers, purity checker, and E2E specs; redeploy prior TASK-023 artifact if needed.
