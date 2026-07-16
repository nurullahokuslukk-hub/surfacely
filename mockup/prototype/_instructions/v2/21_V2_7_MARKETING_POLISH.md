# V2.7 — MA marketing polish

Founder-provided MobileAction homepage references (`mockup/prototype/_refs/ma/user/hero.png`, `ads.png`, `source.png`) informed a CSS-only recreation — no MA logos, screenshots, or live data in the public UI.

## Scope

- **SITE_HOME:** Pure white canvas, navy headings (`#000521`), orange hero accent (`#FF9500`), overlapping product collage cards, trust logo row, product section with large blue frame (`#3B82F6`) dashboard mockup, Source Details–style integration block.
- **Workspace:** **Projelerim** moved to top of side nav with colored app icon initials; `data-route` on canvas for overview vs findings vs evidence styling; global KPI strip only on `WS_OVERVIEW`.
- **Try flow:** `v2-try-shell` progress pills, framed analysis stage, collage-style result cards.
- **i18n:** +43 keys (`493` TR/HI parity); `site.hero.accent`, `site.trust.l1–l6`, `site.collage.*`, `site.frame.*`, `site.product.*`, `site.integration.*`, `try.shell.*`.

## Constraints preserved

- Surfacely brand only; 17 routes unchanged; no new npm deps; `package.json`/lock untouched; no network.

## Verify

```bash
cd mockup/prototype
npm run build
node tools/check_v2_locale_parity.mjs
```

Expected: build PASS, `tr=493`, `hi=493`, `PARITY: PASS`.
