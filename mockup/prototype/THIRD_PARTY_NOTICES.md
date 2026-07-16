# Third-party notices — Surfacely mockup prototype

This file documents third-party material bundled with the local synthetic mockup
under `mockup/prototype/`. No production product is shipped from this tree.

## Fonts

### Noto Sans Devanagari

- Package: `@fontsource/noto-sans-devanagari` (weights 400, 700 imported)
- Upstream: Google Noto Fonts
- License: SIL Open Font License 1.1 (OFL-1.1)
- Purpose: Locally bundled Devanagari glyphs for Hindi UI (`html[lang="hi"]`)
- Network: No Google Fonts or other external font requests at runtime
- Import: `src/v2/styles/foundation.css` via `@import "@fontsource/noto-sans-devanagari/400.css"` and `700.css`

OFL license text is included with the npm package under
`node_modules/@fontsource/noto-sans-devanagari/LICENSE`.

## Other runtime dependencies

- React / ReactDOM — MIT
- Vite / Vitest / Playwright / axe-core — used for local build and verification only

No analytics, auth, payment, or third-party API SDKs are included.
