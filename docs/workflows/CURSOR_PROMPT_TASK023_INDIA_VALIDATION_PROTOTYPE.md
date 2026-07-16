# Cursor prompt — TASK-023 India validation prototype

Copy everything below into Cursor. Give Cursor the TASK-022 ZIP and its `.zip.sha256` sidecar. If available, also give it:

- `SURFACELY_INDIA_EVIDENCE_DECISION_PACK_2026-07-16.md`
- `SURFACELY_INDIA_FIELD_RESEARCH_KIT_2026-07-16.md`

---

You are implementing **TASK-023 — India validation prototype and audit-hardening remediation** in the Surfacely repository.

## 0. Authority and non-negotiable status

This prompt authorises:

1. closing the remaining P2 false-PASS surface in the auth-debt checker;
2. adding an **isolated, research-only India validation mode**;
3. adding the documentation and tests required to recruit and test India users;
4. creating a clean, portable audit package.

This prompt does **not** authorise:

- production deployment;
- live auth, payments, Google Play/App Store, analytics, WhatsApp, Telegram, OAuth, or external API integrations;
- automatic publishing or changes to user products;
- processing real personal data;
- deleting or replacing the current V2 experience;
- claiming India product-market fit, validated willingness to pay, or independent audit PASS.

Keep these statuses explicit everywhere:

- `Actor: Cursor self-verification — pending independent re-audit`
- `India desk research: COMPLETE`
- `India field validation: NOT STARTED / pending founder-approved thresholds`
- `Production gate: CLOSED`

## 1. Inputs and preflight

Primary inputs:

- `surfacely_v2_task022_governance_portability_remediated_2026-07-16.zip`
- matching basename-only `.zip.sha256` sidecar

Expected SHA-256:

`1e50eea082d9b7e1e7fcb54bddc12352604d9af5d8ddaa37a38ae5b364918ada`

Before editing:

1. Verify the sidecar from a clean directory using both `shasum -c` and `sha256sum -c` when available.
2. Run `unzip -t`.
3. Extract to a new clean working directory.
4. Read `AGENTS.md` completely.
5. Read root `README.md`, `INDEX.md`, `PROJECT_STATE.md`, the active V2 founder decisions/state/acceptance documents, product thesis/scope, governance decisions/open questions, and India research plan.
6. Inspect the full source, route, i18n, CSS, test, checker, and governance architecture before planning.
7. Record the baseline commands and counts. Do not trust historical reports as current execution evidence.
8. Use a clean `npm ci` with a writable cache. Do not modify the lockfile unless a dependency change is necessary and justified. Prefer no new dependency.

If the ZIP hash or archive integrity fails, stop and report the exact mismatch. Do not continue on a corrupted or ambiguous input.

## 2. Independent warning to remediate first

The living TASK-022 repository passes its current checker, but an independent adversarial probe found a P2 false-PASS surface in:

`mockup/prototype/tools/check_v2_current_flow_auth_debt.mjs`

Broad line-level exemptions such as the presence of `TASK-021`, `TASK-022`, `kaldırıldı`, or similar historical/resolution words can cause an active auth-debt sentence to be ignored.

### Required checker behaviour

1. Remove broad substring-based line exemptions.
2. Historical exceptions must be structural and explicit, for example:
   - a clearly delimited historical block/section;
   - an explicit frontmatter/status field;
   - an exact allowlist entry tied to file path plus stable historical context.
3. A line is never allowed merely because it contains a task ID or words such as `removed`, `resolved`, `historical`, or `kaldırıldı`.
4. Preserve legitimate historical documentation without weakening active-flow checks.
5. The checker must continue scanning every active file already in scope.

### Add negative and positive fixtures

At minimum:

- active `TASK-022 ... mock auth required` → expected FAIL;
- active `mock auth kaldırıldı but login is still required` → expected FAIL;
- active `resolved: create/login route remains primary` → expected FAIL;
- active mixed-language auth debt → expected FAIL;
- correctly delimited historical TASK-019/TASK-020/TASK-021 narrative → expected PASS;
- living no-account flow → expected PASS.

Make fixture execution mandatory inside `npm test`. Print individual expected/actual outcomes. A checker process error must fail the suite.

Do not begin India UI work until this remediation and its tests pass.

## 3. India evidence baseline

The India mode is a validation hypothesis, not a locked production strategy.

Use these evidence-backed constraints:

- GitHub reported 21.9M developers in India in 2025 and >5.2M new developers during the year.
- TRAI reported 1,092.79M internet subscriptions at end-March 2026 and 94.18% mobile-device access.
- StatCounter measured Android at 93.05% of India mobile OS usage in June 2026; label this as traffic-derived, not an installed-base census.
- IAMAI/Kantar found strong Indic-language internet use, but this is not developer-UI preference evidence.
- NPCI shows extremely high UPI usage; INR/UPI are payment hypotheses only.
- Google Play Console and ASO tools are real substitutes.
- Generic LLMs are the most important low-cost substitute.

Primary provisional ICP:

> Serious indie AI builders who own product decisions, used AI coding/app-building tools in the last six months, and have a live beta, published product, or launch within 60 days.

Provisional category:

> Evidence-backed launch-story audit for AI-built products.

The product should find where the product promise, target user, use case, first screen, landing page, and store listing stop telling the same story.

It is not a full ASO suite, rank tracker, IDE, deployment tool, autonomous publisher, or generic chatbot.

## 4. Architecture: isolated market mode

Create an isolated market selector without changing existing default behaviour.

Recommended URL contract:

- current baseline remains unchanged;
- India validation mode: `?experience=v2&market=in`;
- optional price research cell: `priceCell=a|b|c` only inside India mode;
- invalid market or price-cell values must fall back safely and predictably.

Requirements:

1. Do not fork the entire application.
2. Reuse current components and tokens.
3. Keep V1 `?experience=v1` unchanged.
4. Keep all existing route contracts unless a new route is strictly required. Prefer state/components inside the existing try and workspace routes.
5. India state must be serialisable and resettable.
6. Do not create network requests, storage of secrets, or fake integrations.
7. Every India demo result must be marked `synthetic_india_validation` or equivalent in both UI disclosure and source metadata.

## 5. Locale strategy

Add a complete V2 locale for Indian English, named consistently such as `en-IN` / `enIn` according to the existing architecture.

Rules:

1. `en-IN` is the default locale only when `market=in` is active.
2. Existing Turkish and Hindi behaviour outside India mode remains unchanged.
3. India mode exposes English and Hindi. Do not add a fake “Hinglish locale.” Hinglish is research copy only.
4. Preserve existing bundled Devanagari font behaviour and no external font request.
5. No Turkish strings may leak into `en-IN` or Hindi India flows.
6. No English fallback may silently hide missing Hindi keys.
7. Expand V2 locale parity checks to all supported V2 locales; keep V1 TR/HI parity unchanged.
8. Check missing, extra, empty, duplicate, placeholder, and interpolation parity.
9. Update historical locale counts only where current living metrics are stated; label old counts historical.

Do not machine-translate blindly. Use the supplied English copy as the source contract. Existing Hindi may remain where meaning is correct, but India marketing/onboarding strings should be reviewed for naturalness and plain language. Mark final native-language review as a field-validation dependency, not completed work.

## 6. India marketing variant

In `market=in`, use this hierarchy:

Eyebrow:

`For AI-built apps and early products`

H1:

`Build fast. Launch clear.`

Body:

`Find where your product promise, target user, first screen, landing page, and Play listing stop telling the same story.`

Primary CTA:

`Audit my launch story`

Trust line:

`No account for the first finding. No passwords. No auto-publishing.`

Supporting evidence promise:

`Every finding, tied to evidence.`

Requirements:

1. Do not lead with “ASO console” in the India hero. ASO may remain a downstream use case.
2. Do not promise downloads, ranking, growth, or guaranteed scores.
3. Replace any social-proof appearance based on fictional company names with clearly labelled example/demo content or method proof.
4. Keep the CTA visible and usable at 320/360/390/412/430 and desktop widths.
5. Keep the current brand visual system; this is a product-positioning variant, not a new brand.
6. Avoid stereotypes, flags as decoration, tricolour theming, or generic “India” visual clichés.

## 7. India try-flow variant

Extend the existing no-account try path only in `market=in`.

### Required inputs

1. Product stage:
   - Prelaunch
   - Beta
   - Published
2. Platform:
   - Android / Google Play
   - Web / PWA
   - iOS
   - Other
3. User-selected launch surfaces, maximum three:
   - landing/product URL;
   - Google Play URL or draft listing;
   - first-screen/onboarding screenshot placeholder;
   - README or short description.

Prototype constraints:

- Inputs are local/synthetic. Do not upload or fetch the entered URL.
- Explain what each selected input would answer.
- Never ask for passwords, API keys, private repositories, full chat history, or customer data.
- Provide a visible redaction/data-minimisation hint.
- Preserve the no-account first-value path.
- Do not make Google Play mandatory; web and prelaunch builders must be testable.

## 8. India result variant

Show one primary finding first, then optional additional synthetic examples.

The user must be able to distinguish:

1. Source evidence
2. Observation
3. Inference
4. Finding
5. Recommendation
6. User decision

Create platform/stage-aware synthetic examples, such as:

- Prelaunch web: landing page says “AI workspace,” while the first screen is a narrowly scoped invoice assistant.
- Published Android: Play short description targets students, while onboarding targets working professionals.
- Beta: launch post promises automation, while current product requires a manual workflow.

Do not present these as measured facts about real products. Use explicit synthetic disclosure.

The user can accept, reject, or defer a recommendation. Existing decision/history semantics remain intact.

## 9. Price-research surface

Add a non-transactional, research-only price surface controlled by `priceCell`.

| Cell | One-time audit | Builder monthly | Studio monthly |
|---|---:|---:|---:|
| A | ₹499 | ₹999 | ₹4,999 |
| B | ₹999 | ₹1,499 | ₹7,999 |
| C | ₹1,499 | ₹2,499 | ₹11,999 |

Requirements:

- Show only one cell per session/query.
- Label it as a research prototype; no checkout button that implies a real transaction.
- CTA may be `Join a priced pilot` or `Request pilot`, handled locally with no submission.
- No payment gateway code, fake success, or collection of financial data.
- Do not show a recurring plan as recommended; recurring value is an open question.
- Add a `One-time / Per release / Monthly` preference control for moderated testing.

## 10. Mobile, desktop, accessibility, and performance

1. The full India marketing → try → first-result flow must work at 320, 360, 390, 412, and 430px.
2. Deep workspace may remain desktop-required at ≥1024px; explain that boundary clearly.
3. No horizontal overflow.
4. Touch targets ≥44×44 where applicable.
5. Full-document Axe WCAG A/AA passes; do not disable rules.
6. Best-practice landmark pass remains.
7. Logical heading hierarchy and exactly one `h1` per page.
8. Keyboard-only operation and visible focus.
9. English and Devanagari text must not clip at text zoom.
10. No external font, image, analytics, or API request.
11. Add a throttled production-build smoke check where practical; report measured values rather than claiming an unmeasured performance target.

## 11. Test matrix

### Unit/checkers

- Existing unit tests.
- V1 TR/HI parity unchanged.
- V2 TR/HI/en-IN parity.
- Market-query parsing and safe fallback.
- Price-cell parsing and safe fallback.
- Auth-debt checker plus all old/new negative fixtures.
- CSS custom property checker.
- Colour literal/token checker.
- No secret and no runtime external-request scan.

### E2E

- Existing 38 tests remain green unless the test count legitimately increases.
- Baseline V2 flow unchanged without `market=in`.
- V1 smoke unchanged.
- India English and Hindi marketing → try → first result → workspace.
- All product stages and platforms can be selected.
- Maximum-three surface selection is enforced accessibly.
- Price cells A/B/C show correct INR values and never create a request.
- CTA visibility/contrast/bounding box at 320/360/390/412/430/1440.
- No horizontal overflow.
- No console/page errors.
- Runtime external request count remains zero.

### A11y

- Full document, not partial containers.
- India marketing English and Hindi.
- India try default, validation error, and result states.
- Workspace entry/result screens.
- Best-practice landmarks.
- No disabled Axe rules.

If browser binaries are unavailable, use the repository’s documented browser setup. Do not claim E2E/a11y PASS without actually running them.

## 12. Governance and documentation

Create/update the minimum living documents required by `AGENTS.md`.

IDs:

- Task: `TASK-023`
- Change: `OPS-CHG-20260716-005`
- Verification: `VER-20260716-005`

Required truth:

- TASK-022 remains completed with independent result `PASS WITH P2 WARNING`, not a clean independent PASS.
- TASK-023 is Cursor self-verification pending independent re-audit.
- India desk research is complete.
- India field validation has not started.
- All India category, language, price, and recurring-model statements are hypotheses/proposals.
- Production gate remains closed.
- Existing historical exceptions remain historical; do not relabel absent evidence as resolved.

If the two India research Markdown files are supplied, place them under `docs/research/` with their IDs preserved and add valid index links. Do not paraphrase away counter-evidence, thresholds, or production boundaries.

Add an India validation specification documenting:

- market flag contract;
- locale contract;
- stage/platform/surface state;
- synthetic-result contract;
- price-cell contract;
- privacy/data-minimisation disclosure;
- test matrix;
- rollback/removal path.

Keep root Markdown count at the governed value unless `AGENTS.md` explicitly requires otherwise. Avoid duplicate frontmatter IDs and broken links.

## 13. Verification order

Run in a clean temporary copy after implementation:

1. `npm ci`
2. `npm run build`
3. `npm test`
4. `npm run test:e2e`
5. `npm run test:a11y`
6. `npm audit --audit-level=moderate`
7. root Markdown count
8. duplicate frontmatter ID scan
9. broken relative-link scan
10. `src/v2` fetch/XHR/WebSocket/external-request scan
11. secret-pattern scan
12. pollution scan

Do not weaken tests to obtain green output. Fix the product or test only when the test is demonstrably incorrect, and document why.

## 14. Package

Create:

`surfacely_v2_task023_india_validation_prototype_2026-07-16.zip`

and:

`surfacely_v2_task023_india_validation_prototype_2026-07-16.zip.sha256`

Sidecar rules:

- basename only, no absolute path;
- exactly the ZIP hash plus two spaces plus ZIP basename;
- verify with `shasum -c` and `sha256sum -c` from an otherwise empty temporary directory;
- sidecar must not be embedded inside the ZIP.

ZIP must exclude:

- `node_modules`
- `dist`
- `.git`
- `.DS_Store`
- `__MACOSX`
- `._*`
- test artifacts/screenshots unless explicitly required as a small evidence set
- absolute/traversal paths
- nested ZIPs and hash files

Run `unzip -t` and report entry count.

## 15. Final report format

Return exactly these sections with real command outputs and counts:

1. Verdict
2. Independent TASK-022 warning closure
3. India mode architecture
4. India copy/locale changes
5. Try/result/price research changes
6. Changed files
7. Auth-debt negative fixtures
8. Locale parity counts
9. Build/unit/checker results
10. E2E results
11. A11y results
12. Audit/install warnings
13. Runtime network/secret scan
14. Governance status and IDs
15. India research/field-validation boundary
16. ZIP path, basename, entry count, SHA-256, sidecar content
17. Portable sidecar checks
18. Pollution/path checks
19. Remaining bugs/debt/warnings
20. Exact next independent-audit step

The only acceptable overall wording after Cursor completes is:

> `ready_for_independent_reaudit — Cursor self-verification; India validation prototype ready for field testing; production gate closed.`

Never claim independent PASS or India market validation.

---

End of prompt.
