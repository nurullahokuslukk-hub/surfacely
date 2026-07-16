# Surfacely SpeakSprint — Prototype (TASK-006 / V2)

Interactive **synthetic** prototype. Local-only: no backend, no API client, no
auth, no database, no analytics, and no runtime network requests. All project,
chat and performance data is synthetic and labeled as such.

Scope is limited to `mockup/prototype/`. See `BUILD_PLAN.md`, `V2_BUILD_PLAN.md`
and `_instructions/` for the phased build process.

## Stack

- React + TypeScript
- Vite 6.4.3 (build + dev server)
- esbuild 0.28.1
- @vitejs/plugin-react 5.2.0

Dependencies are kept minimal by design.

## Getting started

**Minimum Node:** `^20.19.0 || ^22.12.0 || >=24.0.0` (see `package.json` `engines`).

```bash
cd mockup/prototype
npm install
npm run dev      # local dev server
npm run build    # type-check + production build (outputs to dist/)
npm run preview  # preview the production build
```

## Tests

Synthetic mockup only: tests exercise labeled fixtures and local UI behavior,
not live store data, auth, or backend integrations.

### Clean test sequence (from scratch)

Requires Node `^20.19.0 || ^22.12.0 || >=24.0.0`.

```bash
npm ci
npm run test:browsers   # or: npx playwright install chromium
npm run build
npm test
npm run test:e2e
npm run test:a11y
```

`npm ci` does **not** download Playwright browsers; run `npm run test:browsers`
once (or `npx playwright install chromium`) before e2e/a11y.

- `npm test` — unit tests + locale/CSS guard scripts
- `npm run test:e2e` — Playwright e2e
- `npm run test:a11y` — accessibility smoke
- `npm run test:ci` — `build` + `test` + `test:e2e` + `test:a11y` (browsers must already be installed)

## Experience switch

- Default URL → **V2** (marketing → no-account try → first value → workspace)
- `?experience=v1` → V1 (M01–M12 frozen functional baseline)
- `?experience=v2` → V2 (explicit; same as default)
- Unknown `experience` value → V2

V2 account/audit/finding state is ephemeral (not written to storage). Locale and
reduced-motion preferences remain the only permitted persistence.

## Structure

```text
mockup/prototype/
├── public/brand/   # approved logo + favicon
├── src/
│   ├── app/         # AppShell, V1Experience, experience switch
│   ├── components/  # shared V1 UI
│   ├── data/        # typed synthetic fixtures (shared with V2 adapter)
│   ├── i18n/        # tr / hi dictionaries (V1 baseline 218 keys)
│   ├── screens/     # V1 M01–M12 + ALT
│   ├── styles/      # theme, contrast, responsive helpers
│   ├── v2/          # V2 full experience (routes, session state, screens)
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Current status

V2 full sentetik mockup complete (Aşama 01–14 + V2.1–V2.7). V2 is default;
V1 preserved via `?experience=v1`. India validation: `?experience=v2&market=in`.
TASK-024 bağımsız re-audit FAILED; TASK-025 remediation complete; status
`ready_for_independent_reaudit` (Cursor self-verification — pending independent re-audit).
V2 locale parity: **598/598/598** (TR/HI/en-IN); 14 routes; auth debt removed.
India desk research COMPLETE; field BLOCKED/PENDING independent pass; production CLOSED.
Live: https://surfacely-india-mockup.vercel.app/?experience=v2&market=in
See `_instructions/v2/99_STATE.md`, `V2_BUILD_REPORT.md` and `V2_VERIFICATION_REPORT.md`.

`tools/process_logo.py` documents the deterministic alpha cleanup used to derive
`surfacely-mark.png` from the approved source (requires Pillow in an isolated venv).

Third-party notices (including bundled `@fontsource/noto-sans-devanagari`): `THIRD_PARTY_NOTICES.md`.
