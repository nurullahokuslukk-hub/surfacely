# Aşama 12 — responsive, erişilebilirlik ve TR/HI tam eşitlik

## Amaç

Yeni özellik eklemeden bütün V2 akışını masaüstü ürün matrisi, SITE_HOME+gate küçük ekran matrisi, keyboard/screen-reader ve Türkçe/Hindi eşitliği açısından sistematik biçimde düzelt.

> **Desktop amendment üstündür:** `93_DESKTOP_SCOPE_AMENDMENT.md`. Bu dosyadaki tarihsel “tablet/mobile full product” maddeleri superseded’dır.

## Giriş koşulu

- `phase_11` geçti.
- Ana V2 yüzeylerinin tamamı tıklanabilir (≥1024).
- V2 task `in_progress`.

## Değişiklik sınırı

Yalnız kanıtlanan responsive, accessibility, copy parity, desktop-gate veya state-preservation hatalarını düzelt. Yeni ürün özelliği, yeni sayfa, görsel yeniden yön, mobil IDE veya dependency ekleme.

## Viewport matrisi (amended)

**Tam ürün (≥1024):**

- 1024 / 1280 / 1440 / 1920 — site + try + auth + workspace + ALT ürün UI.

**Küçük ekran:**

- 768 / 390 — `SITE_HOME` okunabilir/kullanılabilir; SITE_HOME dışı route’larda desktop-required gate; ürün UI render edilmez.

Kritik route’lar (ürün doğrulaması ≥1024): site hero, try input/scope/results/finding, auth create/login, workspace overview, findings list/board, finding inspector, evidence, deep export, history, data controls, ALT state.

`documentElement.scrollWidth - clientWidth` 0 olmalı (SITE_HOME tüm genişliklerde; ürün yalnız ≥1024; gate 390/768).

## Mobil / tablet ürün davranışı — YAPILMAZ

Tarihsel maddeler (bottom nav, mobil rail, inspector drawer as product, board single-column) **superseded**. Yerine: merkezi viewport gate; resize’da route/state korunur.

## Accessibility matrisi

- Landmark/headings sırası; tek anlamlı `h1` (gate’te de h1).
- Skip link.
- Native button/link/form; isim/role/value/state.
- Tab ve Shift+Tab sırası.
- `:focus-visible` en az 2 px ve yüksek kontrast.
- Dialog/drawer focus giriş, trap, Escape, tetikleyiciye dönüş.
- Disclosure `aria-expanded/controls`.
- Segmented control/tabs keyboard semantics.
- Form label, help, error association ve live region.
- Grafik/tablo erişilebilir özetleri.
- Status değişimlerinde ölçülü `aria-live`.
- Renk tek anlam kanalı değil.
- Reduced motion: dekoratif hareket yok; gerekli loading state statik alternatif taşır.
- Gate: dil/ayar erişimi; “Tanıtım sitesine dön”.

## TR/HI eşitliği

- `tr` canonical shape, `hi: Dictionary` compile-time eşitliği korunur.
- V1 + V2 locale parity araçları; missing=0, extra=0, empty/fallback=0.
- JSX/TSX hard-coded kullanıcı metni temizliği.
- Dil değişimi: site/try/auth/workspace route’u, selected finding, decision, list/board, filters, audit disclosure, export selection ve AI result korunur (gate açıkken de).

## Doğrulama

Build/parity’den sonra amended viewport+a11y matrisi. Console error/warning sınıflandır. V1 `?experience=v1` TR/HI smoke.

Bulunan ve düzeltilen her hata için `before → fix → recheck` kısa kanıtını `99_STATE.md` Aşama 12 bölümüne yaz. Geçmeyen kritik kontrol varsa `failed`; sonraki aşamaya geçme.

Sonucu raporla ve dur.
