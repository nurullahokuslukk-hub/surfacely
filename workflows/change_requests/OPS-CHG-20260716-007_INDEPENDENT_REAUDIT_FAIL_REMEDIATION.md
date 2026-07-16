---
id: OPS-CHG-20260716-007
title: TASK-025 independent re-audit fail remediation (portability + purity + gitignore)
document_type: change_request
status: cursor_self_verified
task_id: TASK-025
verification_log_id: VER-20260716-007
production_gate: closed
---

# OPS-CHG-20260716-007 — Independent re-audit fail remediation

## Prior independent result

Independent re-audit of TASK-024 package: **FAILED** (2026-07-16).

Findings closed by this change:

- P1-1: Auth-debt checker `PROJECT_STATE.md` path CWD-dependent / prototype-only ZIP not portable
- P1-2: Prototype-only ZIP missing full repo tree + living-doc drift (545 / TASK-022 / India not started)
- P2-1: en-IN purity false-PASS on ASCII Turkish (`Hemen basla`, etc.)
- P1-3: Insufficient `.gitignore` for public GitHub hygiene

## Scope

- Resolve `check_v2_current_flow_auth_debt.mjs` via `import.meta.url` (prototype + repo roots); clear FAIL on missing governance; missing-governance fixture.
- Shared `tools/enin_language_rules.mjs` (NFC + diacritic fold + TR phrase/similarity); Node purity + E2E `localeScan` share rules; adversarial fixtures FAIL.
- Living docs: TR/HI/en-IN **598/598/598**; India desk COMPLETE; field BLOCKED/PENDING independent pass; production CLOSED; live mockup URL unchanged (no redeploy).
- Root + prototype `.gitignore` hardened.
- Full-repo portable ZIP + basename-only sidecar (no GitHub push; no Vercel redeploy).

## Status language

- Actor: Cursor self-verification — pending independent re-audit
- India desk research: COMPLETE
- India field validation: BLOCKED/PENDING independent pass
- Production gate: CLOSED
- Live mockup (unchanged): https://surfacely-india-mockup.vercel.app/?experience=v2&market=in

## Rollback

Restore prior auth-debt / purity checkers and living-doc wording; discard TASK-025 ZIP/sidecar.
