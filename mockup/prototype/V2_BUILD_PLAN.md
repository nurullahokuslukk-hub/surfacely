# Surfacely Experience V2 — Build Plan

Bu belge V2 plan paketinin parçasıdır. Ayrıntılı ekranlar: `V2_SCREEN_MAP.md`. TR/HI görünür metin: `V2_COPY_CONTRACT.md`. **Technical Debt Gate** bu dosyanın zorunlu bölümüdür; dördüncü belge yoktur.

Kaynak önceliği: `91_FOUNDER_DECISIONS.md` → `93_DESKTOP_SCOPE_AMENDMENT.md` (masaüstü kapsam; mobil ürün hükümlerini supersede) → `92_ROUTE_AND_STATE_CONTRACT.md` → `98_ACCEPTANCE_MATRIX.md` → bu plan.

---

## 1. Baseline kimliği ve korunan hashler

| Kimlik | Değer |
|---|---|
| Change request | `OPS-CHG-20260715-002` |
| R2 ZIP SHA-256 (tarihsel claim) | `5b5bffddef44eec5ce648f0a324b928c20defa963911c9bbd8fc3c4fcd472dcb` |
| V1 post-correction source-tree SHA-256 | `34484bb511be91747ac8e59939ebb4de39f1891555212a15ee1d3c9ac21893eb` |
| Hash üzerine yazma | Yasak; V2 sonunda ayrı V2 hashleri eklenir |
| Root dosyalar | `AGENTS.md`, `INDEX.md`, `PROJECT_STATE.md`, `README.md` |
| R2 artifact diskte | Absent (TD-V2-004); repo içine konmaz |

### Tarihsel checkpoint hashleri (Aşama 04–05 — yaşayan değer değildir)

Aşağıdaki hashler **tarihsel checkpoint** olarak korunur; güncel paket doğrulaması için kullanılmaz. Güncel paket hash'i yalnız Aşama 14+ dış sidecar'da tutulur (TASK-022 portable sidecar politikası).

| Dosya | SHA-256 (tarihsel checkpoint) |
|---|---|
| `mockup/prototype/package-lock.json` | `5d2884be54a269cb28807be081e73b714ed741f677c9f69cc3af03cdbf6f9a4a` |
| `mockup/prototype/package.json` | `dd2c149c3d35b685739bd7e9084c227efe03f50853bd4db333a66a51304e12ad` |
| Logo source | `8564fdb72039aa47e1fb52507a6920755ebced9687ed2d9c639063f54763e414` |
| Logo final | `087cf8b34aed97d10aed99d586d570ba5effdc8a6a6c7b7cb7c3de6e9565c326` |
| Favicon | `619aced4684d09be26dccbf274ce8c60f8fba66c7e36d44ea8ee868f8165f93a` |

Korunan yollar: `archive/`, `mockup/fixtures/`, V1 `_instructions/`, V1 `BUILD_PLAN.md`, V1 `PROTOTYPE_BUILD_REPORT.md`, V1 `99_STATE.md`, canonical docs (ayrı Founder onayı olmadan), `src/` V1 (Aşama 04+ yalnız izinli giriş noktaları).

**Rollback temeli:** Eksik R2 ZIP’e bağımlı değildir. Korunan V1 source tree + `?experience=v1` yolu kullanılır.

---

## 2. Founder seçimleri ve kapsam dışı

### Seçimler → izlenebilirlik

| Seçim | Ekran / state | Kabul |
|---|---|---|
| Liste varsayılan + board | `WS_FINDINGS`, `findingsView` | Aynı finding kimliği; seçim/karar korunur |
| Sade rail + açılır audit | Shell disclosure `auditGroupExpanded`; route `WS_AUDITS` ayrı | Disclosure klavye erişilebilir; route list/detail/deep |
| TR + HI tam eşitlik | Tüm route’lar; `locale` | `V2_COPY_CONTRACT` **598** key living (TR/HI/en-IN); tarihsel: 318/346/368/397/442/450/493/545/564/572/575 at that change |
| Masaüstü ürün (≥1024) | Try/WS/ALT | &lt;1024 gate; SITE_HOME mobil kalır (`93_DESKTOP_SCOPE_AMENDMENT`) |
| Bağlamsal AI mock | Inspector / `WS_FINDING` | Sentetik; karar vermez; kanıt ID |
| Marketing → try → first value → workspace | Transition + `hasSeenFirstValue` + `enterWorkspace` | İlk değer hesap gerektirmeden; `Kaydet ve devam et` doğrudan workspace |
| Renkli özgün Surfacely görsel | Aşama 05–06 | MobileAction kopyası yok |

### Kapsam dışı (yapılmaz)

- Gerçek auth/backend/API/OAuth/database/payment/deployment/analytics
- `fetch` / XHR / WebSocket / provider SDK / secret
- Vite 8 major upgrade; doğrulanmamış font/dependency
- Sahte fiyat, logo, testimonial, garanti yüzdesi
- Terminal, sahte file tree, chat-first IDE
- Tek toplam skor; İngilizce UI dili
- V1 tarihsel hash / V1 rapor üzerine yazma

> Not (Aşama 02.5): TD-V2-005/006 `CURSOR_*` remediation Founder onayıyla uygulandı ve `resolved` kapatıldı.


---

## 3. Aşama 04–14 sırası, yazma sınırı, rollback

| Aşama | Dosya | Yazma alanı | Rollback noktası |
|---|---|---|---|
| 04 | `04_APP_FOUNDATION.md` | `src/v2/**` iskelet; `src/main.tsx` / `AppShell` giriş köprüsü; `README.md` notu | V2 import’u kaldır; `?experience` varsayılanı V1; korunan V1 source tree |
| 05 | `05_VISUAL_SYSTEM.md` | `src/v2/styles/**`, `src/v2/components/**` | V2 stilleri disconnect |
| 06 | `06_MARKETING_SITE.md` | `src/v2/screens/site/**`; varsayılan experience→v2 (preview sonrası) | Site route’u kapat; V1 default + `?experience=v1` |
| 07 | `07_NO_ACCOUNT_TRY.md` | `src/v2/screens/try/**` | Try route’ları kaldır; V1 tree + `?experience=v1` |
| 09 | `09_WORKSPACE_SHELL.md` | Workspace shell + rail | Shell’i stub’a indir |
| 10 | `10_FINDINGS_AND_AI.md` | Findings list/board, inspector, AI mock | Findings UI’ı stub |
| 11 | `11_DEEP_HISTORY_AND_STATES.md` | Evidence/history/data/ALT | Alt route’ları kapat |
| 12 | `12_RESPONSIVE_A11Y_PARITY.md` | Hedefli CSS/a11y/i18n fix | Yalnız o patch’i geri al |
| 13 | `13_VERIFY_AND_FIX.md` | Yalnız kanıtlı bugfix | Fix’i revert |
| 14 | `14_FINAL_REPORT_AND_PACKAGE.md` | `V2_*` rapor; izinli TASK/VER/STATE kapanışı | Rapor sakla; kodu V1 tree + `?experience=v1` ile geri al. **Aşama 14 V2 ZIP, TD-V2-004 R2 artifact yerine geçmez.** |

Her aşama sonunda **DPC-01–12** zorunlu. Fail → sonraki aşamaya geçme.

**Aşama 04 girişi (zorunlu hepsi):** `phase_03` = `passed` + gerçek V2 task (`TASK-011`) = `ready` + `phase_02_5` = `passed` (TD-V2-005/006 `resolved`) + ayrı Founder Aşama 04 onay mesajı.

---

## 4. Additive V1→V2 migration

1. **Aşama 04–05:** V1 varsayılan. `?experience=v2` V2 iskeleti preview.
2. **Aşama 06 sonrası:** V2 varsayılan. `?experience=v1` Aşama 13’e kadar V1 geri dönüşü.
3. Router kütüphanesi yok; query veya eşdeğer React state bayrağı.
4. Bayrak açılınca Technical Debt Gate’e `debt_id` (ör. TD-V2-MIG-01); kapanış Aşama 13 doğrulama + Aşama 14 politika kaydı.
5. V1 `src/` ekranları silinmez; V2 `src/v2/` additive.

---

## 5. Önerilen `src/v2/` modül ağacı

```text
mockup/prototype/src/v2/
├── app/           # V2AppShell, experience switch, route map
├── state/         # V2SessionState, reducers, selectors
├── routes/        # route ids ↔ screen components
├── components/    # Rail, Inspector, FindingCard, Board, AIHelper, …
├── screens/
│   ├── site/      # SITE_HOME
│   ├── try/       # TRY_*
│   └── workspace/ # WS_* + ALT_STATES
├── data/          # V1 fixtures adaptörleri (kopya model yok)
├── i18n/          # tr.ts / hi.ts / enIn.ts — V2_COPY_CONTRACT **598** anahtar (living); tarihsel: 270/318/545/575 at that change
└── styles/        # tokens, layout, workspace, motion
```

V1 `src/i18n`, `src/data`, `src/components` paylaşılabilir adaptörlerle; ikinci finding modeli yasak.

---

## 6. Merkezi finding / fixture / state yeniden kullanım

| Kaynak | V2 kullanımı |
|---|---|
| `src/data` SpeakSprint findings F-001..003 | Tek `Finding[]`; list+board+detail+AI aynı id |
| `mockup/fixtures/*` | Canonical sentetik; runtime kopyası türetilir, yeniden yazılmaz |
| Karar map | `decisions[FindingId]` tek kaynak |
| Export / ALT | V1 anlamları; V2 kabuğunda yeniden sunulur |
| i18n | V1 anahtarları korunur (V1 baseline); V2 yeni anahtarlar `V2_COPY_CONTRACT` (**598** living; tarihsel: 270/318/545/575 at that change) |

**Kural:** Board ayrı veri modeli değildir. Duplicate fixture/finding/state → DPC-06 fail.

### V2SessionState — zorunlu ekler (`92` tabanı üstüne)

```ts
interface V2SessionState {
  route: V2Route;
  locale: "tr" | "hi";
  reduceMotion: boolean;
  projectMode: "published" | "prelaunch";
  projectInput: string;
  auditScope: Record<string, boolean>;
  analysisComplete: boolean;
  findings: Finding[];
  decisions: Record<FindingId, "accepted" | "edited" | "rejected" | null>;
  selectedFindingId: FindingId | null;
  findingsView: "list" | "board";
  auditGroupExpanded: boolean; // rail disclosure ONLY — not WS_AUDITS route
  exportSelection: ExportSelection;
  exportScenario: "normal" | "read_error";
  hasSeenFirstValue: boolean; // true after TRY_FINDING opened ≥1
  dataPanel: "controls" | "api";
  activeProjectId: DemoProjectId;
}
```

**İlk-değer kapısı:** `hasSeenFirstValue === false` iken `Kaydet ve devam et` disabled. `Şimdilik kaydetme` workspace'e gitmez; `TRY_RESULTS` üzerinde kalır.

**enterWorkspace:** Header `Konsolu aç` veya `Kaydet ve devam et` doğrudan `WS_OVERVIEW` açar; ara hesap adımı yok.

**WS_AUDITS vs disclosure:** Disclosure = navigasyon. `WS_AUDITS` = aktif + sentetik geçmiş list/özet, detail, deep CTA.

### Historical / superseded — do not execute (mock auth state)

TASK-021 öncesi kaldırılan alanlar: `authMode`, `signedInMock`, `mockProfile`, `authOrigin`. Eski talimat: `08_MOCK_AUTH_TRANSITION.md`.

---

## 7. Dependency planı

- Yeni dependency varsayılanı: **0**
- Stack: mevcut React + TypeScript + Vite + CSS + native SVG
- Router / state lib / UI kit / chart / font paketi yok (Founder onayı olmadan)
- `package.json` / lockfile hashleri korunur; değişim DPC-02 + Founder gerekçesi

---

## 8. Doğrulama kapıları

| Kapı | Ne zaman |
|---|---|
| `npm run build` | Her kod aşaması |
| V1 `node tools/check_locale_parity.mjs` | Koruma: **V1 baseline parity** (218/218); V2 contract’ı doğrulamaz |
| V2 key parity (tr.ts/hi.ts/enIn.ts ↔ contract 598 living) | Her V2 copy değişimi |
| DPC-01–12 | Aşama 04–14 sonu |
| Ana akış TR + HI | Aşama 07–10 ve 13 |
| 1024/1280/1440/1920 tam ürün + 768/390 SITE_HOME+gate + a11y | Aşama 12–13 (supersedes prior 1440/1024/768/390 full-product matrix; see `93_DESKTOP_SCOPE_AMENDMENT.md`) |
| Network / entegrasyon tarama | Aşama 13 |
| Root + temiz ZIP | Aşama 14 |
| `98_ACCEPTANCE_MATRIX.md` tam | Aşama 13 bağımsız |

### Aşama 04–14 paket hash politikası

Self-referential archive hash hatasını önlemek için (TD-V2-PKG-01):

1. Bütün repo yazmaları tamamlanır.
2. `npm ci` (temiz kopya), `npm run build`, locale parity ve ilgili DPC doğrulamaları çalıştırılır.
3. Temiz ZIP repo **dışına** oluşturulur (`.git`, `node_modules`, `dist`, `.DS_Store`, `__MACOSX`, `._*` hariç).
4. ZIP oluşturulduktan sonra **hiçbir repo dosyası değiştirilmez** (post-seal edit yasak).
5. Nihai ZIP SHA-256 yalnız repo dışındaki `<artifact>.zip.sha256` sidecar dosyasında ve Aşama 14 final raporunda tutulur.
6. ZIP kendi nihai hash'ini kendi içeriğinde authoritative alan olarak **saklamaz** (`99_STATE.md` içinde final hash yazılmaz).

Sidecar biçimi (tek satır, GNU `shasum` uyumlu):

```text
<sha256_hex>  <filename>.zip
```

Doğrulama: `shasum -a 256 -c <artifact>.zip.sha256` → `OK`

---

## 9. Risk tablosu

| Risk | Etki | Azaltma |
|---|---|---|
| State kaybı workspace geçişinde | First value kaybolur | `hasSeenFirstValue` + `enterWorkspace`; Aşama 07/09 test |
| Locale drift | TR/HI/en-IN eşitsiz | Copy contract **598** (living) + DPC-05; tarihsel: 270/318/545/575 at that change |
| Üç panel mobil sıkışma | Kullanılamaz workspace | Mobil review/decision modu (Aşama 09/12) |
| V1 regresyon | Baseline kırılır | `?experience=v1` Aşama 13’e kadar; V1 source tree |
| Sentetik/gerçek karışması | Güven ihlali | Persistent synthetic label; metadata |
| Sahte auth/AI algısı | Yanlış prod izlenimi | Simülasyon etiketleri; AI karar vermez |
| Stale CURSOR_* docs | Yanlış task state | TD-V2-005/006 → Aşama 02.5’te `resolved` (ENG-CUR-001 v1.2.0; ENG-PROMPT-001 v2.1.0 superseded) |
| R2 artifact absent | Canlı re-hash yok | TD-V2-004; rollback V1 tree’ye dayanır |

---

## 10. Documentation delta

| Belge | Rol |
|---|---|
| `docs/experience/MOCKUP_COPY.md` | V1 İngilizce **referans**; UI sözleşmesi değil; çevrilmez |
| `V2_COPY_CONTRACT.md` | V2 görünür UI için **canonical TR + HI + en-IN** (**598** key living; tarihsel: 270/318/545/575 at that change) |
| `docs/experience/MOCKUP_SPEC.md` | V1 TR/HI gerçeği + English-reference framing |
| İngilizce | Yalnız kaynak kanıt temaları; `lang="en"` |
| V1 218/218 | **V1 baseline parity** — V2_COPY_CONTRACT’ı doğrulamaz |

V2’de üçüncü UI dili (EN) eklenmez.

---

## Technical Debt Gate

Her warning veya ertelenen iş aşağıda sınıflandırılır. Sınıflandırılmamış warning, owner’sız borç veya belirsiz “daha sonra” kapanışı varsa `phase_02` passed yapılamaz.

İzinli durumlar: `resolved` | `accepted_until_trigger` | `accepted_warning` | `blocker`

### Durum sözlüğü (kesin)

| Durum | Anlam |
|---|---|
| `resolved` | Kapanış testi geçti; borç kapandı |
| `accepted_until_trigger` | Bilinen borç; tetikleyiciye kadar açık |
| `accepted_warning` | Founder/final kabul **çözüm değildir**; kalıcı kabul edilmiş uyarı / disposition |
| `blocker` | Sonraki aşama girişi engellenir |

### Mevcut borç envanteri

| debt_id | kategori | gerçek kanıt | mevcut etkisi | hangi aşamayı bloke ettiği | neden şimdi çözülmediği | owner | kesin kapanış aşaması veya tetikleyicisi | doğrulanabilir kapanış testi | durum |
|---|---|---|---|---|---|---|---|---|---|
| TD-V2-001 | dependency | `npm audit` Vite/esbuild GHSA-67mh-4wv8-2f99; Vite 8 yasak | Dev-server advisory; runtime ağ yok | Bloke etmez | Major upgrade breaking | Engineering / Verifier | TASK-019/020 toolchain upgrade | Vite 6.4.3 + esbuild 0.28.1; npm audit 0 → **`resolved`** (2026-07-16) | **resolved** |
| TD-V2-002 | UX portability | Local Devanagari system stack; bundle font yok | Glyph fallback riski | Bloke etmez | Lisanssız font yasak | Mockup Designer | TASK-019 bundled `@fontsource/noto-sans-devanagari` OFL | Bundled font + THIRD_PARTY_NOTICES → **`resolved`** (2026-07-16) | **resolved** |
| TD-V2-003 | documentation | V1 `99_STATE` phase_02/03 `passed_with_warnings` | Tarihsel uyarı (V1) | Bloke etmez | V1 kayıt üzerine yazılmaz | Verifier | **Historical exception (V1)** — kalıcı tarihsel; V2’de miras uyarı | V1 satırlar değişmemiş | accepted_until_trigger |
| TD-V2-004 | operational | R2 ZIP diskte absent; tarihsel SHA `5b5bffd…` | Canlı re-hash yok | Aşama 14 artifact re-hash kapısı (yoksa warning) | Repo’ya ZIP konmaz | Founder / Verifier | **Historical operational exception** — yalnız tarihsel R2 artifact geri yüklenir **ve** `shasum -a 256` = `5b5bffddef44eec5ce648f0a324b928c20defa963911c9bbd8fc3c4fcd472dcb` | Hash eşleşmesi → `resolved`. **Aşama 14 V2 ZIP bunun yerine geçmez** ve TD-V2-004’ü resolve etmez. Rollback R2’ye bağlı değildir (V1 source tree + `?experience=v1`). **NOT resolved.** | accepted_until_trigger |
| TD-V2-005 | documentation | Tarihsel: `CURSOR_BUILD_PLAN.md` (ENG-CUR-001) TASK-006=`ready` stale; SoT completed | Stale operasyon metni (kapatıldı) | Artık bloke etmez | Aşama 02.5’e kadar sessiz düzeltme yasaktı | Founder + Orchestrator | **Aşama 02.5** uygulandı (2026-07-15) | Kapanış: ENG-CUR-001 id korundu; v1.1.0→**1.2.0**; `status: active`; TASK-006=`completed`; TASK-011=`ready`; V2 gate sırası yazıldı; `rg 'TASK-006.*ready'` → 0 | **resolved** |
| TD-V2-006 | documentation | Tarihsel: `CURSOR_MASTER_PROMPT.md` (ENG-PROMPT-001) TASK-006=`ready` stale | Tek seferlik migration promptu stale (kapatıldı) | Artık bloke etmez | Aşama 02.5’e kadar sessiz düzeltme yasaktı | Founder + Orchestrator | **Aşama 02.5** uygulandı (2026-07-15) | Kapanış: ENG-PROMPT-001 id korundu; v2.0.0→**2.1.0**; `status: superseded`; banner → `../../mockup/prototype/_instructions/v2/00_START_HERE.md`; tarihsel gövde korundu; `rg 'TASK-006.*ready'` → 0 | **resolved** |
| TD-V2-MIG-01 | compatibility | `?experience=v1\|v2` query bayrağı (Aşama 04); Aşama 06’dan itibaren V2 varsayılan | V2 default; V1 `?experience=v1` | Bloke etmez | Additive migration; kapanış 13/14 | Engineering / Mockup Designer | Aşama 13/14 tamamlandı; V2 varsayılan politika kayıtlı | `?experience=v1` V1 smoke; default V2 recorded → **`resolved`** (2026-07-16) | **resolved** |
| TD-V2-PKG-01 | documentation/operational | Aşama 04 r1 ZIP: embedded `65c1c2…` ≠ sealed artifact `6cd3e1…` (self-referential hash evidence) | Yanlış authoritative hash riski | Artık bloke etmez | Post-seal 99_STATE sync | Verifier / Engineering | **Aşama 04 packaging remediation** (2026-07-15) | `final_zip_hash_policy: external_sidecar_only`; r1 non-authoritative kayıt korundu; r2+ hash yalnız `.sha256` sidecar; `shasum -a 256 -c` OK | **resolved** |
| TD-V2-SHOWCASE-01 | compatibility/development | Aşama 05 geçici component showcase; Aşama 06’da SITE_HOME marketing varsayılan yüzey oldu | Artık bloke etmez | Debug `?v2debug=showcase` ile erişilebilir | Mockup Designer / Engineering | **Aşama 06** (2026-07-15) | default/?experience=v2 = SITE_HOME ≠ showcase; showcase yalnız `?v2debug=showcase` | **resolved** |
| TD-V2-A11Y-01 | accessibility | Aşama 05 r1 audit: h1=0; hard-coded Workspace/Inspector aria; loading button name "…" | WCAG/parity riski | Artık bloke etmez | Aşama 05 remediation turu | Engineering / Verifier | **Aşama 05 audit remediation r2** (2026-07-15) | h1=1; Workspace/Inspector aria=0; loading name localized | **resolved** |
| TD-V2-PORTAL-01 | compatibility/accessibility | V2Dialog portal V1 white panel; --v2-* boş | V2 dialog tema/lang kırığı | Artık bloke etmez | Portal .v2-theme scope | Engineering | **Aşama 05 audit remediation r2** | computed panel rgb(26,35,50); lang tr/hi | **resolved** |
| TD-V2-CSS-01 | maintenance | r1: duplicate tokens/v2-prep/index.css; **r2 bağımsız audit yeniden açtı:** `components.css` self-import `@import "./components.css"` | CSS drift / circular import riski | Artık bloke etmez | r2 seal sonrası self-import kaçtı | Engineering | **Aşama 05 seal-correction r3** (2026-07-15) | components.css `@import`=0; foundation tokens+components import=1+1; self-import=0 | **resolved** |
| TD-V2-DOCSYNC-01 | documentation | PROJECT_STATE/README/INDEX/CURSOR_BUILD_PLAN V2 drift | Operasyonel yanlış okuma | Artık bloke etmez | Docs sync turu | Orchestrator / Verifier | **Aşama 05 audit remediation r2** | yaşayan tablolar TASK-011 in_progress; V2 Aşama 04–05 tamam | **resolved** |
| TD-V2-EVIDENCE-01 | documentation/verification | r1: kontrast min iddiası; **r2 bağımsız audit yeniden açtı:** yanlış `files_deleted` ledger + raporlanan ZIP hash ≠ sidecar | Yanlış audit/seal kanıtı | Artık bloke etmez | r2 ledger/hash drift | Verifier | **Aşama 05 seal-correction r3** (2026-07-15) | deletion ledger yalnız index.css; 11 dosya present; r3 sidecar authoritative | **resolved** |
| TD-V2-MKT-VISUAL-01 | visual/marketing | Aşama 06 r1: koyu/internal-dashboard görünümü; Founder visual review r1 reddi | Marketing site Founder görsel onayı bloke | Artık bloke etmez | Founder visual approval + V2.7 marketing polish | Mockup Designer | Aşama 06 redesign r2 + Founder visual approval + TASK-018 marketing polish | Açık renkli SaaS landing + hero ürün mockup + Founder onayı → **`resolved`** (2026-07-15/16) | **resolved** |
| TD-V2-MKT-COPY-01 | copy/marketing | Aşama 06 r1: ürün vaadi ve çalışma biçimi ilk ekranda yetersiz | Değer anlatımı zayıf | Artık bloke etmez | Redesign r2 copy uygulandı | Mockup Designer | **Aşama 06 redesign r2** (2026-07-15) | Hero 5 sn’de ne/kim/problem/çıktı/CTA | **resolved** |
| TD-V2-MKT-DISCLOSURE-01 | copy/marketing | Aşama 06 r1: demo/sentetik uyarıları ürün mesajını bastırıyor | Hiyerarşi bozulması | Artık bloke etmez | Disclosure sadeleştirildi | Mockup Designer | **Aşama 06 redesign r2** (2026-07-15) | Tek “Örnek proje” + trust/footer notu; persistent banner SITE_HOME’da yok | **resolved** |
| TD-V2-MOBILE-LOCALE-01 | accessibility/responsive | 390px altında ayar/dil `display:none` | Locale erişilemez | Artık bloke etmez | Mobil settings remediation | Engineering | **Aşama 06 redesign r2** (2026-07-15) | 390px’te V2IconButton settings + TR↔HI | **resolved** |
| TD-V2-TOKEN-01 | maintenance | `site.css` içinde tokens.css dışı renk literal’leri | Token sızıntısı | Artık bloke etmez | Token remediation | Engineering | **Aşama 06 redesign r2** (2026-07-15) | `rg` color literal scan tokens dışı = 0 | **resolved** |
| TD-V2-VISUAL-EVIDENCE-01 | verification | Önceki screenshot stitched/full-page sticky birleştirme; viewport boyutları bağımsız doğrulanamıyor | Kanıt güvenilirliği | Artık bloke etmez | Viewport kanıt politikası | Verifier | **Aşama 06 redesign r2** (2026-07-15) | Dört viewport screenshot + gerçek boyut doğrulama; stitching yok | **resolved** |
| TD-V2-SITE-PORTAL-01 | compatibility/theme | SITE_HOME settings V2Dialog portal only got `.v2-theme`; light `.v2-site-theme` missing → dark workspace panel | Marketing settings dialog wrong theme | Artık bloke etmez | Additive `themeClassName` on V2Dialog | Engineering | **Aşama 06 micro-remediation r3** (2026-07-15) | Portal backdrop includes `v2-site-theme`; panel bg = light `--v2-surface-2` rgb(238,243,250); TD-V2-PORTAL-01 not rewritten | **resolved** |
| TD-V2-SETTINGS-TOGGLE-01 | accessibility/layout | `.v2-settings-panel__row` column flex stretched checkbox ~277×13 on mobile | Broken control affordance | Artık bloke etmez | Dedicated toggle grid + fixed checkbox | Engineering | **Aşama 06 micro-remediation r3** (2026-07-15) | Checkbox 18×18; aligned beside label; TR/HI copy untouched | **resolved** |
| TD-V2-MODAL-SCROLL-01 | accessibility/ux | V2Dialog open did not lock `document.body` overflow | Background scroll under modal | Artık bloke etmez | V2Dialog-only scroll lock + restore | Engineering | **Aşama 06 micro-remediation r3** (2026-07-15) | open→overflow hidden; close/unmount restores previous; V1 Dialog untouched | **resolved** |
| TD-V2-MOBILE-EVIDENCE-01 | verification | r2 audit: missing unstitched HI 390×844 hero with dialog closed; stitched/retina captures | Evidence reliability | Artık bloke etmez | Five discrete viewport captures | Verifier | **Aşama 06 micro-remediation r3** (2026-07-15) | TR 1440/1024 closed + HI 390 hero closed + settings open + product closed; exact dims; no stitch | **resolved** |
| TD-V2-SCROLL-01 | UX | SITE_HOME sticky/overflow-x clip + soft-section negative margin → kayma/yatay kayma | Marketing scroll fidelity | Artık bloke etmez | scroll-margin 6.5rem; overflow-x hidden; soft margin 0 | Engineering | **V2.1 TASK-012** (2026-07-15) | overflow 0 @390/1440; anchors clear sticky | **resolved** |
| TD-V2-FIDELITY-01 | product mock | Marketing preview rail eksik overview/data; workspace ile kopuk | Ürün sadakati | Artık bloke etmez | Preview rail + API section | Mockup Designer | **V2.1 TASK-012** | Hero rail matches workspace IA | **resolved** |
| TD-V2-API-MOCK-01 | product mock | Developer/API yüzeyi yoktu | API vaadi görünür değil | Artık bloke etmez | site-api + WS_DATA api panel; no network/keys | Mockup Designer | **V2.1 TASK-012** | Synthetic endpoints + try mock; fetch=0 | **resolved** |

### Gate özeti

- Sınıflandırılmamış **current product/code** warning: **0**
- Owner’sız borç: **0**
- Belirsiz kapanış: **0**
- Şu an `blocker`: **0**
- **Current product/code debt:** **0** (TASK-025 auth-debt + en-IN purity checkers geçerse)
- **Historical exceptions:** TD-V2-003 (V1 documentation); TD-V2-004 (R2 ZIP absent — NOT resolved)
- TD-V2-001 / TD-V2-002: **resolved** (TASK-019/020 toolchain + bundled font)
- TD-V2-MIG-01: **resolved** (Aşama 13/14; V2 default)
- TD-V2-MKT-VISUAL-01: **resolved** (Founder visual approval 2026-07-15; TASK-018 marketing polish)
- TD-V2-SCROLL-01 / FIDELITY-01 / API-MOCK-01: **resolved** (V2.1 TASK-012)
- `phase_06`: **passed**; TASK-011 **completed**; TASK-012–025 V2 polish/remediation **completed**
- Living status: **ready_for_independent_reaudit** (Cursor self-verification — pending independent re-audit; TASK-025; TASK-024 independent FAILED)
- India desk research: **COMPLETE**; field: **BLOCKED/PENDING** independent pass; production gate: **CLOSED**
- Live mockup: https://surfacely-india-mockup.vercel.app/?experience=v2&market=in

### Historical / superseded — do not execute (Aşama 08 mock auth)

| Aşama | Dosya | Yazma alanı | Rollback noktası |
|---|---|---|---|
| 08 | `08_MOCK_AUTH_TRANSITION.md` | `src/v2/screens/auth/**`; state taşıma | Auth route’ları kaldır; try results’ta kal |

Aşama 08 TASK-021 ile superseded — auth route'ları ve dictionary kaldırıldı; yaşayan akış `enterWorkspace` kullanır.

### TD-V2-005 / TD-V2-006 — kapanış kaydı

| debt_id | Dosya | Uygulanan disposition | Sürüm | Kanıt |
|---|---|---|---|---|
| TD-V2-005 | `docs/workflows/CURSOR_BUILD_PLAN.md` (`ENG-CUR-001`) | Kontrollü güncelleme: TASK-006 completed; TASK-011 ready; V2 gate sırası; Aşama 04 giriş koşulları; TASK-010≠TASK-011 ayrımı | **1.2.0** / `status: active` / `updated_at: 2026-07-15` | `rg 'TASK-006.*ready'` = 0; id ENG-CUR-001 |
| TD-V2-006 | `docs/workflows/CURSOR_MASTER_PROMPT.md` (`ENG-PROMPT-001`) | Superseded + görünür banner → `00_START_HERE.md`; tarihsel migration gövdesi korundu; stale ready kaldırıldı | **2.1.0** / `status: superseded` / `updated_at: 2026-07-15` | Banner yolu gerçek dosyaya gider; `rg 'TASK-006.*ready'` = 0; id ENG-PROMPT-001 |

**Aşama 02.5 onay cümlesi (uygulandı):**

```text
Aşama 02.5’i açıkça onaylıyorum: TD-V2-005 ve TD-V2-006 remediation uygulansın. Yalnız dokümantasyon borçlarını kapat; Aşama 04’e veya ürün koduna geçme.
```

---

## Aşama 04–14 borç önleme kontrolleri (DPC-01–12)

| check_id | kontrol | fail eşiği |
|---|---|---|
| DPC-01 | Kapsam dışı dosya değişikliği | ≠ 0 |
| DPC-02 | Açıklamasız yeni dependency | herhangi yeni dep |
| DPC-03 | TODO/FIXME/HACK/@ts-ignore / kontrolsüz `any` | kapanışsız yeni eşleşme |
| DPC-04 | Hard-coded görünür UI metni | ≠ 0 (`lang=en` kanıt hariç) |
| DPC-05 | TR/HI parity kaybı | missing/extra/empty ≠ 0 |
| DPC-06 | Duplicate fixture/finding/state | ikinci model |
| DPC-07 | İzin dışı localStorage | locale/reduceMotion dışı; parola yasak |
| DPC-08 | Console error | ≠ 0 |
| DPC-09 | Gerçek network/API/auth | gerçek çağrı ≠ 0 |
| DPC-10 | Placeholder / compatibility flag kapanışsız | kapanış aşaması yok |
| DPC-11 | Build regresyonu | exit ≠ 0 |
| DPC-12 | Ana akış regresyonu | kritik kırık |

Compatibility bayrakları (`?experience=*`) için aynı aşamada `debt_id` zorunlu; kapanış Aşama 13/14.

---

## Plan referansları

- Ekranlar: `./V2_SCREEN_MAP.md`
- Copy: `./V2_COPY_CONTRACT.md` (**598** key living; tarihsel: 270/318/545/575 at that change; V1 218 = baseline parity only)
- Founder: `./_instructions/v2/91_FOUNDER_DECISIONS.md`
- Route/state: `./_instructions/v2/92_ROUTE_AND_STATE_CONTRACT.md`
- Kabul: `./_instructions/v2/98_ACCEPTANCE_MATRIX.md`
- Change request: `../../workflows/change_requests/V2_EXPERIENCE_CURSOR.md`
