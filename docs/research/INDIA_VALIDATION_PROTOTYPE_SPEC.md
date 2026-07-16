---
id: DOC-INDIA-VAL-001
title: India validation prototype specification
document_type: product_spec
status: cursor_self_verified
task_id: TASK-023
production_gate: closed
---

# India validation prototype specification

## Market contract

| Query | Effect |
|---|---|
| (none) | Baseline V2 unchanged |
| `?experience=v2&market=in` | India validation mode |
| `?priceCell=a\|b\|c` | Research price cell (only with `market=in`) |

Invalid values fall back safely (no market / no price cell).

## Locale contract

- Default India locale: `en-IN` (`enIn`)
- Optional: Hindi (`hi`)
- Turkish not exposed in India mode settings
- Parity: TR/HI/en-IN — 598 keys each (includes `india.*`)

## Try-flow state

- `indiaStage`: prelaunch | beta | published
- `indiaPlatform`: android | web | ios | other
- `indiaSurfaces`: up to 3 of landing | play | screenshot | readme
- All inputs local/synthetic; no fetch/upload

## Synthetic result contract

- Label: `synthetic_india_validation`
- Evidence chain: source → observation → inference → finding → recommendation → user decision

## Price cell contract

| Cell | One-time | Builder | Studio |
|---|---:|---:|---:|
| A | ₹499 | ₹999 | ₹4,999 |
| B | ₹999 | ₹1,499 | ₹7,999 |
| C | ₹1,499 | ₹2,499 | ₹11,999 |

Research only — no payment gateway.

## Privacy

- No passwords, API keys, private repos, full chat history, or customer data by default.
- Redaction hint shown before sharing screenshots/copy.

## Test matrix

See TASK-023 prompt: unit checkers, 49 E2E, 15 a11y, auth-debt adversarial fixtures.

## Boundaries

- Not production deployment
- Not field validation complete
- Not PMF / validated WTP claims
