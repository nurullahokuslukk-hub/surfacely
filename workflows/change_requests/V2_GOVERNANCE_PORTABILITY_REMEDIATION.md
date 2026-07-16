---
id: OPS-CHG-20260716-004
title: "Surfacely Experience V2 — Governance + portable seal remediation"
project: "Surfacely"
document_type: "change_request_instruction"
version: "1.0.0"
status: "completed"
language: "tr"
owner: "Orchestrator"
created_at: "2026-07-16"
updated_at: "2026-07-16"
depends_on: ["OPS-CHG-20260716-003", "OPS-TASK-001"]
---

# V2 governance + portable seal remediation

TASK-022. TASK-021 paketinin bağımsız re-audit'i FAILED; bu change request governance drift ve portability bulgularını kapatır. Cursor self-verification — pending independent re-audit.

## Bağımsız re-audit sonucu (TASK-021 paketi)

Bağımsız re-audit FAILED. Runtime/product geçti; aktif yüksek öncelikli belgeler mock-auth akışını hâlâ zorunlu gösteriyordu; checker kapsamı yetersizdi; sidecar taşınabilir değildi.

## Kapsam — kapatılan bulgular

- Aktif `91_FOUNDER_DECISIONS.md` akışı auth’suz (Try/Workspace/ALT)
- Aktif `93_DESKTOP_SCOPE_AMENDMENT.md` auth’suz; 14 route; resize state authOrigin yok
- Aktif `98_ACCEPTANCE_MATRIX.md` hesap gerektirmeden ilk değer + doğrudan workspace
- `PROJECT_STATE.md` kilitli karar satırı Try/Workspace/ALT
- `99_STATE.md` “30 auth keys removed; 545 living V2 keys remain” düzeltmesi
- `check_v2_current_flow_auth_debt.mjs` genişletildi + 5 negatif fixture
- `try-results-hi-1440.png` screenshot adı/viewport uyumu
- Portable sidecar: basename-only GNU format

## Korunan sınırlar

- V2 varsayılan; V1 `?experience=v1` ile dondurulmuş
- V1 parity 218/218; V2 parity 545/545
- Gerçek entegrasyon yok
- Production kod kapısı kapalı (TASK-010 blocked)
- Hindistan araştırması başlatılmadı
- Tarihsel kanıtlar silinmedi; historical/superseded bloklar korundu

## Verification

- `VER-20260716-004`
- Actor: Cursor self-verification — pending independent re-audit
