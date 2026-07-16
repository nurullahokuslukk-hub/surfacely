# Surfacely SpeakSprint — Prototip Teslim Raporu (TASK-006)

**Rapor tarihi:** 2026-07-15  
**Kapsam:** `interactive_synthetic_prototype_only` — yalnız `mockup/prototype/`  
**Ön koşul:** `phase_06: passed` (17/17 kabul kontrolü, bağımsız yeniden doğrulama)  
**Kaynaklar:** `99_STATE.md`, `BUILD_PLAN.md`, `docs/experience/PROTOTYPE_ACCEPTANCE_TESTS.md`, Aşama 7 talimatı

---

## 1. Sonuç

**`pass_with_warnings`**

Tüm kritik karar ve dürüstlük testleri geçti; 17 Aşama-6 kabul kontrolünün tamamı `pass`. Prototip sentetik, yerel-only ve dış sunuma hazır işlevsel V1 baseline olarak teslim edilebilir. Önceki aşamalardan taşınan açık uyarılar (npm audit, Devanagari sistem fontu, localhost viewport kanıtı) gizlenmedi ve bu raporda §13 altında korunuyor.

---

## 2. Oluşturulan/değiştirilen dosyalar

Tüm çalışma yalnız `mockup/prototype/` altında yapıldı. Root, `docs/`, `workflows/`, `archive/` ve `mockup/fixtures/` değiştirilmedi.

### Oluşturulan (seçili)

| Dosya | Aşama |
|---|---|
| `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `.gitignore`, `README.md` | 2 |
| `src/main.tsx`, `src/app/AppShell.tsx`, `src/styles/global.css` | 2–5 |
| `src/i18n/tr.ts`, `src/i18n/hi.ts`, `src/i18n/index.tsx` | 3–5 |
| `src/components/Header.tsx`, `SettingsPanel.tsx`, `StatusLabel.tsx`, `Dialog.tsx` | 3–5 |
| `src/components/FlowNav.tsx`, `DecisionBadge.tsx`, `SyntheticMetaLine.tsx`, `FindingCard.tsx` | 4–5 |
| `src/screens/M01Landing.tsx` … `M07Decision.tsx` | 4 |
| `src/screens/M08DeepExport.tsx` … `M12History.tsx`, `AltStates.tsx` | 5 |
| `src/app/flow.ts`, `src/data/index.ts` | 4–5 |
| `public/brand/surfacely-mark.png`, `favicon.png` | 3 |
| `tools/process_logo.py`, `tools/check_locale_parity.mjs` | 3–6 |

### Değiştirilen (seçili)

| Dosya | Özet |
|---|---|
| `src/app/AppShell.tsx` | Akış yönlendirme M01–M12 + ALT; export seçimi flow state'te |
| `src/i18n/tr.ts`, `src/i18n/hi.ts` | 218 anahtar, M01–M12 + alt durumlar |
| `src/styles/global.css` | Tema, responsive, Devanagari, reduce-motion, erişilebilirlik |
| `src/data/index.ts` | F-001/F-002/F-003, EV-DEMO-01/02/03 sentetik fixture'lar |
| `index.html` | Favicon → `/brand/favicon.png` |

### Bu aşamada (7) eklenen

| Dosya | Açıklama |
|---|---|
| `mockup/prototype/PROTOTYPE_BUILD_REPORT.md` | Bu teslim raporu |

Aşama 6 sonrası kaynak dosyada hedefli düzeltme gerekmedi; ürün kodu bu aşamada değiştirilmedi.

---

## 3. Kullanılan logo kaynak ve final yolları

| Rol | Yol | SHA-256 |
|---|---|---|
| Kaynak (korunan) | `mockup/prototype/public/brand/surfacely-mark-source.png` | `8564fdb72039aa47e1fb52507a6920755ebced9687ed2d9c639063f54763e414` |
| Final (alpha) | `mockup/prototype/public/brand/surfacely-mark.png` | `087cf8b34aed97d10aed99d586d570ba5effdc8a6a6c7b7cb7c3de6e9565c326` |
| Favicon | `mockup/prototype/public/brand/favicon.png` | `619aced4684d09be26dccbf274ce8c60f8fba66c7e36d44ea8ee868f8165f93a` |

**İşleme:** `tools/process_logo.py` — deterministik nötr/parlak alpha anahtarı; şekil, oran ve renk değişmedi.  
**Doğrulama (phase_06):** 1254×1254 RGBA; 4 köşe alpha=0; ~%60.3 şeffaf; header sol üst (~16,19 px); kartlarda tekrar yok; favicon `index.html` linki `/brand/favicon.png`.

---

## 4. Türkçe/Hindi yerelleştirme yapısı

| Özellik | Değer |
|---|---|
| Varsayılan dil | `tr` |
| Desteklenen diller | `tr`, `hi` |
| Sözlük dosyaları | `src/i18n/tr.ts`, `src/i18n/hi.ts` |
| Tip güvenliği | `Dictionary = typeof tr`; `hi: Dictionary` derleme zamanı eşitliği |
| Runtime kontrol | `tools/check_locale_parity.mjs` |
| Anahtar sayısı | 218 / 218 (her iki dil) |
| Eksik/fallback metin | 0 |
| Kalıcılık | Yalnız `localStorage`: `surfacely.prototype.locale`, `surfacely.prototype.reduceMotion` |
| Çevrilmeyen | `Surfacely`, `SpeakSprint`, F/EV kimlikleri, fixture değerleri, İngilizce kaynak kanıt temaları |
| Hindi font | Yerel Devanagari sistem yığını (`Noto Sans Devanagari`, `Nirmala UI`, `Kohinoor Devanagari`, `Devanagari Sangam MN`); runtime web-font isteği yok |
| Davranış | Dil değişimi akış/demo durumunu sıfırlamaz (M06/M08/M11'de doğrulandı) |

---

## 5. Ana akış doğrulaması

### Türkçe (M01→M11)

| Adım | Ekran | Doğrulama |
|---|---|---|
| 1 | M01 Landing | Published ana CTA + pre-launch ikincil; hesap/e-posta öncesi ilk değer |
| 2 | M02 Project Input | Sentetik `apps.example.com` URL; pre-launch mod seçilebilir |
| 3 | M03 Scope | Zorunlu/isteğe bağlı/istenmeyen kapsam |
| 4 | M04 Processing | Simüle analiz etiketi; yalnız yerel timer; ağ isteği yok |
| 5 | M05 Summary | Üç sentetik bulgu; toplam skor yok |
| 6 | M06 Finding Detail | F-001: Gözlem/Kanıt/Yorum/Güven nedeni/Öneri/Eksik kanıt (6 alan) |
| 7 | M07 Decision | F-001 kabul → rozet M05 kartında |
| 8 | M08 Deep Export | Export-first; `speaksprint-demo-project-export.zip`; OAuth kapalı/gelecek |
| 9 | M09 Comparison | Before/after; EV-DEMO-01/02/03 sentetik etiketli |
| 10 | M10 Outcome | Baseline→öneri→karar→değişiklik→sonuç; varsayılan “ölçülmedi” |
| 11 | M11 Data Controls | Yerel UI state; silme süresi hukuki taahhüt değil |

F-002 düzenleme ve F-003 red kararları ayrı oturumlarda üretildi; rozetler M05/M10/M12'de yansıdı.

### Hindi (M01→M11)

Tam akış Hindi'de yürütüldü; M11'de dil değişimi ekran + export seçimini korudu; demo sıfırlama Hindi'de kaldı; Devanagari kırpılmadan render edildi.

### Derin/opsiyonel

- M12 History: hesap gerektirmez; oturum kararları + sentetik önceki snapshot
- Adım göstergesi: çekirdek akış 7 adım; derin iz 4 adım (ayrı etiket)

---

## 6. Alternatif durum doğrulaması

`AltStates.tsx` kataloğu yedi adlandırılmış kenar durumu **tr ve hi** dilinde doğrulandı:

| ID | Durum |
|---|---|
| `unsupported_url` | Desteklenmeyen URL |
| `insufficient_evidence` | Yetersiz kanıt — **sahte sonuç üretilmez** |
| `low_confidence` | Düşük güven |
| `export_rejected` | Export reddi |
| `read_error` | Simüle okuma hatası |
| `recommendation_rejected` | Öneri reddi |
| `ambiguous_outcome` | Belirsiz sonuç |

M08 içinde simüle okuma hatası dalı ve export reddi → M05 dönüşü ayrıca ana akışta test edildi.

---

## 7. Build/lint/test komut ve sonuçları

**Aşama 7 yeniden çalıştırma (2026-07-15):**

```text
cd mockup/prototype && npm run build
→ exit 0
→ tsc --noEmit: pass
→ vite build: 59 modules, dist/ only
→ dist/index.html 0.49 kB | dist/assets/index-*.css 14.18 kB | dist/assets/index-*.js 199.14 kB

cd mockup/prototype && node tools/check_locale_parity.mjs
→ tr keys: 218, hi keys: 218
→ missing: 0, extra: 0, empty/fallback: 0
→ PARITY: PASS
```

| Komut | Durum | Not |
|---|---|---|
| `npm run build` | **pass** | `tsc --noEmit` + Vite production build |
| Lint | **n/a** | `package.json`'da lint script'i yok (tasarım gereği) |
| Test | **n/a** | `package.json`'da test script'i yok (tasarım gereği) |
| `node tools/check_locale_parity.mjs` | **pass** | 218/218 anahtar eşitliği |

---

## 8. Erişilebilirlik ve responsive kontrolü

| Kontrol | Sonuç | Kanıt |
|---|---|---|
| Klavye navigasyonu | pass | Tüm kontroller native `button`/`input`/`textarea`; bulgu kartları tam buton |
| Görünür focus | pass | `:focus-visible` = 2px solid `rgb(37,99,235)` @ 2px offset (CDP forced pseudo-state) |
| Dialog klavye | pass | Escape kapatır; açılışta focus dialog içine; kapanınca tetikleyiciye döner; Tab trap |
| Durum renk dışı | pass | `DecisionBadge`, `StatusLabel`, metin etiketleri |
| `prefers-reduced-motion` | pass | `html[data-reduce-motion=true]` animasyon/transition ~0; M04 kısa timer + statik spinner |
| M04 aria-live | pass | İlerleme `aria-live=polite` bölgesinde |
| 1440 px | pass | `documentElement overflowX = 0` (M11) |
| 390 px | pass | `overflowX = 0` (tr M11, hi M01/M05/M11) |
| Devanagari | pass | Dar görünümde kırpma yok (phase_04/05/06 ölçümü) |

---

## 9. Eksik/karışık çeviri sayısı

| Metrik | Değer |
|---|---|
| `tr` anahtar | 218 |
| `hi` anahtar | 218 |
| `hi`'de eksik | 0 |
| `hi`'de fazla | 0 |
| Boş/fallback (`tr`) | 0 |
| Boş/fallback (`hi`) | 0 |

**Toplam eksik/karışık çeviri: 0**

---

## 10. Backend/API/OAuth/database/payment/deployment/analytics eklenmediği doğrulaması

| Alan | Doğrulama |
|---|---|
| Backend/API client | `src/` grep: 0 `fetch(` / `XMLHttpRequest` / `WebSocket` (yalnız yorum satırlarında “yok” ifadesi) |
| OAuth / API key | M08: read-only bağlantı disabled/gelecek; password/API-key/token hariç tutulur; API key seçeneği yok |
| Database | Yok |
| Payment | Yok |
| Deployment config | Yok (yalnız Vite dev/build) |
| Analytics | Yok |
| Runtime ağ | Tam akış sırasında 0 fetch/xhr; M04 yalnız `setTimeout` |
| Bağımlılıklar | Yalnız `react`, `react-dom` (+ Vite/TS dev) |

`package.json` açıklaması: *"Local-only, no network, no real integrations."*

---

## 11. Değiştirilmeyen canonical alanlar

| Alan | Durum |
|---|---|
| Root `*.md` | Değiştirilmedi (mtime kontrolü, Aşama 7 öncesi) |
| `docs/**/*.md` | Değiştirilmedi |
| `mockup/fixtures/*.md` | Değiştirilmedi |
| `workflows/`, `archive/` | Değiştirilmedi |
| `TASK-006` durumu | Bu rapor TASK-006'yi kapatmaz; bağımsız inceleme beklenir |
| Governance belgeleri (`AGENTS.md`, `DECISIONS.md`, vb.) | Değiştirilmedi |
| Ürün kapsamı / stratejik kararlar | Değiştirilmedi |
| Dependency yükseltmesi | Yapılmadı (npm audit uyarısı bilinçli olarak açık bırakıldı) |

---

## 12. Dokümantasyon farkı: English-only belgelerin kontrollü güncelleme gereksinimi

Prototip UI dili **tr + hi** olarak uygulandı; founder override `90_SOURCE_MAP.md` önceliğiyle `MOCKUP_SPEC.md`'deki eski English-only UI notunun yerine geçti.

**Kontrollü güncelleme gerektiren belgeler (henüz yapılmadı):**

- `docs/experience/MOCKUP_SPEC.md` — UI dili notu
- İlgili English-only mockup/experience belgeleri — post-review yerelleştirme senkronu

Bu fark bilinçli bir `documentation_delta` olarak `99_STATE.md`'de kayıtlı; canonical belgeler bu TASK kapsamında otomatik güncellenmedi.

---

## 13. Açık uyarılar

Önceki aşamalardan taşınan uyarılar **gizlenmedi**, durumları yeniden yazılmadı:

1. **npm audit:** 1 moderate (esbuild) + 1 high (vite), dev-server-only advisory GHSA-67mh-4wv8-2f99. Build geçti; prototip runtime etkilenmiyor. Düzeltme `vite@8` breaking upgrade gerektirir — dependency yükseltmesi TASK-006 kapsamı dışında bilinçli olarak ertelendi.

2. **Hindi font:** Yerel Devanagari sistem font yığını kullanılıyor; bundled font veya runtime web-font isteği yok. macOS'ta doğrulandı; Devanagari fontu olmayan host'ta fallback glif riski var.

3. **Viewport kanıtı:** 1440/390 px overflow ölçümleri localhost Vite preview üzerinde programatik olarak yapıldı (`documentElement scrollWidth − clientWidth = 0`). Fiziksel Cursor browser paneli 1440 px'den dar olabilir.

4. **Dev sunucu modül sayısı:** Doğrulama Vite dev server'da ~40 ayrı ES modül script'i yükler; bu dev-time module serving'dir, uygulama ağ çağrısı değildir. Production build 3 kaynağa bundle edilir.

5. **phase_02/phase_03 geçmiş uyarıları:** `passed_with_warnings` olarak kayıtlı; bu raporda `passed` olarak yeniden yazılmadı.

---

## 14. Yerel çalıştırma komutu

```bash
cd mockup/prototype
npm install
npm run dev
```

Tarayıcıda Vite'ın yazdığı yerel URL'yi açın (genellikle `http://127.0.0.1:5173`).

**Ek doğrulama komutları:**

```bash
cd mockup/prototype && npm run build
cd mockup/prototype && node tools/check_locale_parity.mjs
cd mockup/prototype && npm run preview   # production build önizleme
```

---

*Bu rapor Aşama 7 teslim belgesidir. Ürün kodu, tasarım, canonical belgeler, TASK-006 durumu ve dependency'ler bu aşamada değiştirilmedi.*
