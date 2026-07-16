# Surfacely SpeakSprint Prototip — Build Plan (TASK-006)

Bu belge TASK-006 etkileşimli sentetik prototipinin inşa planıdır. Yalnız plan;
kod veya prototype içermez. Aşama 2–7 bu planı ve `99_STATE.md`'yi okuyarak ilerler.

## 1. Amaç ve sınır

- `scope: interactive_synthetic_prototype_only`.
- Tüm çalışma yalnız `mockup/prototype/` altında yapılır.
- Production backend, API, OAuth, hesap, veritabanı, ödeme, analytics ve deployment yok.
- `archive/`, `docs/`, `workflows/`, root Markdown ve `mockup/fixtures/` değiştirilmez.
- Bütün proje/sohbet/performans verisi sentetiktir ve öyle etiketlenir.

## 2. Teknoloji seçimi

- React + TypeScript + Vite.
- Dependency minimum; yönlendirme ve durum için ağır kütüphane eklenmez.
- Runtime network isteği yok; tüm veri yerel sentetik fixture'lardan gelir.
- State yerel React state + sınırlı `localStorage` (yalnız dil ve hareket tercihi).

## 3. Dosya ağacı (yalnız `mockup/prototype/`)

```text
mockup/prototype/
├── public/brand/            # onaylı logo kaynağı + işlenmiş logo, favicon
├── src/
│   ├── app/                 # AppShell, yönlendirme/akış durumu
│   ├── components/          # yeniden kullanılabilir kart, buton, durum etiketi, dialog
│   ├── data/                # fixture'lardan türetilmiş tipli sentetik veri
│   ├── i18n/                # tr.ts, hi.ts, locale seçici
│   ├── screens/             # M01–M12 ekranları
│   ├── styles/              # tema, kontrast, responsive yardımcıları
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── README.md
```

## 4. Aşama planı (2–6)

### Aşama 2 — Scaffold
- Giriş: `AGENTS.md`, bu plan, `99_STATE.md`, `02_SCAFFOLD.md`.
- Çıktı: Vite + React + TS iskeleti; derlenen boş AppShell + M01 placeholder; `public/brand/`.
- Kapı: `npm install` ve `npm run build` başarılı; root'a build dosyası konmaz.

### Aşama 3 — Marka ve yerelleştirme
- Giriş: `99_STATE.md`, bu plan, `docs/experience/MOCKUP_COPY.md`, `03_BRAND_AND_I18N.md`.
- Çıktı: alpha doğrulanmış `surfacely-mark.png` + favicon; `tr.ts`/`hi.ts` tipli sözlükler;
  Ayarlar paneli (dil, hareketi azalt, demoyu sıfırla, hakkında); kalıcı sentetik durum etiketi.
- Kapı: locale anahtar eşitliği, eksik/fallback metin 0, `npm run build`, 1440/390 px taşma yok,
  Devanagari kırpılmıyor.

### Aşama 4 — Ana akış M01–M07
- Giriş: `MOCKUP_COPY.md`, `SCREEN_STATE_MATRIX.md`, `SYNTHETIC_DEMO_PROJECT.md`, `AUDIT_EXAMPLE.md`.
- Çıktı: tıklanabilir `M01→M07`; published ana CTA + pre-launch ikincil mod; hesap/e-posta öncesi
  ilk değer; M04 açıkça simüle; M05 üç sentetik bulgu, toplam skor yok; M06 Gözlem/Kanıt/Yorum/
  Güven nedeni/Öneri/Eksik kanıt alanları; F-001 kabul (F-002 düzenle, F-003 sonra reddet); her
  fixture `synthetic`/`source_type`/`not_real_user_data` taşır.
- Kapı: ana yol M01–M07 tıklanır; dil M06'da değişince açık bulgu korunur; F-001 karta yansır;
  klavye focus görünür; 1440/390 px taşma yok; `npm run build`.

### Aşama 5 — Derin akış M08–M12 ve alternatif durumlar
- Giriş: `USER_JOURNEYS.md`, `FREE_AUDIT.md`, `SYNTHETIC_FIXTURES.md`, `AUDIT_EXAMPLE.md`,
  `AYKUT_DEMO_FINAL.md`.
- Çıktı: `M08→M09→M10→M11` + opsiyonel `M12`. M08 export-first, dosya `speaksprint-demo-project-export.zip`,
  OAuth kapalı/gelecek, API key yok, export reddedilip özete dönülebilir. M09 before/after, EV-DEMO-01/02/03
  sentetik etiketli. M10 baseline→öneri→karar→değişiklik→sonuç, varsayılan `Not measured`, korelasyon
  ≠ nedensellik uyarısı. M11 yalnız yerel UI state değiştiren veri kontrolleri; silme süresi hukuki taahhüt
  değil. Alternatif durumlar iki dilde: desteklenmeyen URL, yetersiz kanıt, düşük güven, export reddi,
  simüle okuma hatası, öneri reddi, belirsiz sonuç.
- Kapı: M01–M11 kesintisiz; F-001 accepted / F-002 edited / F-003 rejected üretilebilir; dil M08'de
  değişince export seçimi korunur; Ayarlar ve dialog'lar klavyeyle; `npm run build`.

### Aşama 6 — Doğrulama ve hedefli düzeltme
- Giriş: `99_STATE.md`, `PROTOTYPE_ACCEPTANCE_TESTS.md`, bu plan, `06_VERIFY_AND_FIX.md`.
- Çıktı: 17 kabul kontrolünün pass/fail kanıtı; yalnız kanıtlanan hatanın hedefli düzeltmesi.
- Kapı: kritik karar ve dürüstlük testleri geçmezse sonuç `failed`; gizlenmez.

## 5. Logo kararı

- Onaylı koyu grafit dış yüzeyli; turuncu/pembe/mor/mavi iç katmanlı kıvrımlı yüzey logosu.
- Kaynak `public/brand/surfacely-mark-source.png` korunur; final `surfacely-mark.png`.
- Yalnız nötr/dama önizleme deterministik olarak alpha'ya çevrilir; şekil, oran ve renk değişmez.
- Kullanım: sol üst header'da logo + HTML metni `Surfacely`, favicon, M04'te ölçülü; kartlarda tekrar yok.
- Güvenilir alpha ayrımı yapılamazsa Aşama 3 durur ve `phase_03: failed` yazılır; logo uydurulmaz.

## 6. Yerelleştirme kararı (tr + hi)

- İki UI dili: `tr` (varsayılan) ve `hi`. Founder override'ı `90_SOURCE_MAP.md` önceliğiyle uygulanır;
  `MOCKUP_SPEC.md`'deki eski İngilizce-UI notunun yerine geçer (`99_STATE.md` documentation_delta ile uyumlu).
- Tüm görünür metin tipli locale sözlüklerinden gelir; `tr.ts` ve `hi.ts` aynı anahtarlara sahiptir.
- Çevrilmez: `Surfacely`, `SpeakSprint`, F/EV kimlikleri, fixture değerleri.
- Hindi için yerel Devanagari font; runtime font isteği yok; uzun metin sabit yükseklikte kırpma.
- Dil değişimi ekran/demo durumunu sıfırlamaz; yalnız dil ve hareket tercihi `localStorage`'da.

## 7. Kapsam dışı

- Production özellikleri, gerçek entegrasyon, canlı platform bağlantısı.
- Ana deneyimde toplam sayısal skor (yalnız ayrı varyantta temsili alt boyut, açık etiketle).
- Yeni ürün özelliği veya stratejik karar.
- Canonical/root belgeleri, `mockup/fixtures/` ve `TASK-006` durumunun değiştirilmesi.

## 8. Bilinen riskler

- Logo kaynağındaki dama deseninden güvenilir alpha ayrımı.
- Hindi (Devanagari) metinlerin dar görünümde taşması.
- `tr`/`hi` anahtar kayması ve eksik çeviri.
- Kapsam genişlemesi (sessizce production yönüne kayma).
- Sentetik/demo etiketinin bazı ekranlarda kaybolması.

## 9. Kapı teyidi

- Plan production özelliği içermiyor.
- Canonical belgeler değiştirilmiyor.
- Published ana yol ve SpeakSprint korunuyor.
- Ana deneyimde toplam skor yok.
- Export-first derin denetim korunuyor.
