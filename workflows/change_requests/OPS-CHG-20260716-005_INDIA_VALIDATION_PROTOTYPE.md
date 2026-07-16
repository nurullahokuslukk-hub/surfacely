---
id: OPS-CHG-20260716-005
title: TASK-023 India validation prototype
document_type: change_request
status: cursor_self_verified
task_id: TASK-023
verification_log_id: VER-20260716-005
production_gate: closed
---

# OPS-CHG-20260716-005 — India validation prototype

## Scope

- P2 auth-debt checker remediation (structural historical blocks only).
- Isolated `?experience=v2&market=in` validation mode with optional `priceCell=a|b|c`.
- V2 locale `en-IN` (`enIn`) with TR/HI/en-IN parity at 598 keys.
- India try-flow: stage, platform, launch surfaces (max 3), synthetic evidence chain.
- Research-only INR price surface (no checkout).
- Governance and field-research kit placement under `docs/research/`.

## Status language

- Actor: Cursor self-verification — pending independent re-audit
- India desk research: COMPLETE
- India field validation: NOT STARTED
- Production gate: CLOSED

## Rollback

Remove `market=in` query handling, `src/v2/india/*`, `src/v2/i18n/enIn.ts`, and India keys under `india.*` in locale files.
