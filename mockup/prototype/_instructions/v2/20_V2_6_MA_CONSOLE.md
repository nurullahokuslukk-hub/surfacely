# V2.6 — MobileAction-inspired light console restyle

## Design notes

- **Visual language:** Light enterprise ASO SaaS (canvas `#F5F7FA`, white cards, brand blue `#2F6BFF`, success green `#12B76A`). Inspired by MA Keyword Tracking / ASO Overview public UI — **Surfacely** brand only; no MA logo/name in product chrome.
- **Marketing (`SITE_HOME`):** White header, blue primary CTA, feature rows, soft dashboard preview frames. Dark geo/mesh/console-stage removed via `v2-ma-site` overrides.
- **Workspace:** Dual sidebar (icon rail + grouped text nav), MA-style topbar (decorative search, settings, bell, avatar), app identity header card, light KPI strip replacing dark monitor strip.
- **Tokens:** `.v2-theme`, `.v2-site-theme`, `.v2-workspace-command` rewritten to light palette in `tokens.css`. Dark lime/obsidian command theme removed.

## Primary flow change — mock auth removed

- **`enterWorkspace.ts`:** Sets demo profile `{ displayName: "Demo Builder", initials: "DB" }` and routes to `WS_OVERVIEW` (or given route).
- **`SiteHomeScreen`:** `ctaLogin` → open console via `enterWorkspace`; Try CTA unchanged.
- **`TryScreen`:** `saveContinue` → `enterWorkspace` (no `AUTH_CREATE`).
- **`AuthScreen`:** Brief redirect notice + auto `enterWorkspace`; password form not shown in primary UX.
- **Sign out:** `SIGN_OUT_MOCK` → `SITE_HOME` (unchanged).
- **`AUTH_*` routes:** Still registered (17 routes); unused in primary UX.

## Files touched

- `src/v2/styles/tokens.css`, `ma.css` (new), `foundation.css`, `components.css`, `ma.css` site overrides
- `src/v2/screens/workspace/WorkspaceScreen.tsx`, `site/SiteHomeScreen.tsx`, `try/TryScreen.tsx`, `auth/AuthScreen.tsx`
- `src/v2/utils/enterWorkspace.ts` (new)
- `src/v2/i18n/tr.ts`, `hi.ts` (+8 keys → 450)
- `tools/check_v2_locale_parity.mjs` (`EXPECTED_KEY_COUNT=450`)

## Constraints preserved

- No new npm dependencies; 17 V2 routes; desktop gate ≥1024; TR/HI parity; no real auth/network/API.
