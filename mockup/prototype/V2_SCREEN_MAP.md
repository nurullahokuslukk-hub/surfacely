# Surfacely Experience V2 — Screen Map

Kaynak: `_instructions/v2/92_ROUTE_AND_STATE_CONTRACT.md`, `91_FOUNDER_DECISIONS.md`, `98_ACCEPTANCE_MATRIX.md`, `06`–`11` aşama talimatları, `V2_BUILD_PLAN.md`.

Her route aynı şemayı kullanır. Uygulanmayan alan: `Uygulanmaz — <neden>`. Belirsiz ifade (`tercihen`, `nadiren`, `önceki`, `devre dışı veya`) yoktur.

---

## Session state ekleri (V2)

`92_ROUTE_AND_STATE_CONTRACT.md` tabanına ek zorunlu alanlar:

| Alan | Tip | Anlam |
|---|---|---|
| `hasSeenFirstValue` | `boolean` | `TRY_FINDING` en az bir kez açıldıysa `true` |

### İlk-değer kapısı

- `hasSeenFirstValue === false` iken `try.results.saveContinue` (`Kaydet ve devam et`) **devre dışı**.
- `TRY_FINDING` açılınca `hasSeenFirstValue = true`.
- Kapı transition #8, `TRY_RESULTS` kabulü ve copy anahtarları (`try.results.saveContinue`, `try.results.saveContinueDisabledHint`, `try.results.skipSave`) ile aynı kuralı taşır.
- `Şimdilik kaydetme` (`try.results.skipSave`): workspace’e gitmez; `TRY_RESULTS` üzerinde kalır; audit/finding/decision state korunur.

### Rail disclosure ≠ WS_AUDITS

- Sol rail `Auditler` disclosure: yalnız navigasyon davranışı (`auditGroupExpanded`); route değildir.
- `WS_AUDITS`: aktif audit + sentetik geçmiş audit listesi/özeti, audit detail, deep-audit CTA.

---

## Ana transition tablosu — marketing → try → first value → workspace

| # | From | Trigger | To | State yazımı / koruma |
|---|---|---|---|---|
| 1 | `SITE_HOME` | Birincil CTA `Şimdi dene` | `TRY_INPUT` | locale, reduceMotion |
| 2 | `SITE_HOME` | Header / hero `Konsolu aç` | `WS_OVERVIEW` | `enterWorkspace`; locale; ana deneme yolu değildir |
| 3 | `TRY_INPUT` | Devam (published/prelaunch geçerli) | `TRY_SCOPE` | projectMode, projectInput |
| 4 | `TRY_SCOPE` | Simüle denetimi çalıştır (zorunlu kapsam açık) | `TRY_ANALYSIS` | auditScope |
| 5 | `TRY_ANALYSIS` | Yerel timer tamam | `TRY_RESULTS` | analysisComplete=true; findings[F-001..003] |
| 6 | `TRY_RESULTS` | Bulgu kartı | `TRY_FINDING` | selectedFindingId; **hasSeenFirstValue=true** |
| 7 | `TRY_FINDING` | Karar veya Geri | `TRY_RESULTS` | decisions map; hasSeenFirstValue kalır true |
| 8a | `TRY_RESULTS` | `Kaydet ve devam et` (yalnız hasSeenFirstValue=true) | `WS_OVERVIEW` | findings/decisions/selection/export korunur |
| 8b | `TRY_RESULTS` | `Şimdilik kaydetme` | `TRY_RESULTS` (kalır) | workspace’e gitmez; state korunur |
| 8c | `TRY_RESULTS` | `Kaydet ve devam et` (hasSeenFirstValue=false) | Geçiş yok | CTA disabled; hint gösterilir |
| 9 | `WS_*` | Rail item veya disclosure satırı | diğer `WS_*` | selection, findingsView, auditGroupExpanded, export |
| 10 | `WS_*` | Profil menüsü `Siteye dön` | `SITE_HOME` | route değişir; locale + reduceMotion korunur |

**Değişmezler:** İlk değer workspace öncesi. `Kaydet ve devam et` yalnız hasSeenFirstValue sonrası ve doğrudan workspace açar. Header Konsolu aç ana CTA değildir. Ağ yok. Demo reset: ephemeral temizlenir; locale + reduceMotion kalır.

---

## Route şema alanı (zorunlu — her route)

`kimlik`, `aile`, `kullanıcı_amacı`, `giriş_state`, `çıkış_state`, `birincil_cta`, `ikincil_cta`, `kesin_geri_hedefi`, `desktop_düzeni`, `tablet_düzeni`, `mobile_düzeni`, `empty`, `loading`, `error`, `simulated`, `sentetik_etiket`, `inspector`, `kabul_kriteri`

> **Masaüstü amendment (2026-07-15):** `93_DESKTOP_SCOPE_AMENDMENT.md`. `SITE_HOME` dışında `tablet_düzeni` / `mobile_düzeni` ürün layout satırları **superseded** — &lt;1024 px’te desktop-required gate; ürün UI render edilmez. SITE_HOME `mobile_düzeni` (390 okunabilir) **korunur**. Tam ürün doğrulama: 1024/1280/1440/1920.

> **V2.1 (2026-07-15):** SITE_HOME `site-api` Developer bölümü + `WS_DATA` api paneli (yeni route yok). Scroll/sticky remediation. 14 route (TASK-021: dorman giriş route'ları kaldırıldı).

> **V2.5 (2026-07-15):** TRY_ANALYSIS katmanlı motion; TRY_RESULTS çelişki+kapsam haritası; bulgu motor zinciri; audits diff; overview re-audit. Copy 442. Yeni route yok.

---

## 1. SITE_HOME

| Alan | Değer |
|---|---|
| kimlik | `SITE_HOME` |
| aile | Site |
| kullanıcı_amacı | Ürünün kime, hangi problemi, nasıl çözdüğünü anlatmak; ürün yüzeylerini göstermek; hesapsız denemeye geçirmek |
| giriş_state | İlk yükleme veya marketing’e dönüş; `locale`; `reduceMotion` |
| çıkış_state | Birincil: `TRY_INPUT`. İkincil: `WS_OVERVIEW` (`enterWorkspace`) |
| birincil_cta | `site.ctaTry` → `TRY_INPUT` |
| ikincil_cta | `site.ctaLogin` → `WS_OVERVIEW`; header anchor scroll (ürün / işleyiş / veri sınırları) |
| kesin_geri_hedefi | Uygulanmaz — kök route; tarayıcı geri history’ye bağlıdır, uygulama içi geri CTA yoktur |
| desktop_düzeni | 1440: full-bleed hero + büyük ürün preview; ardından zorunlu sekiz bölüm (hero, ilk değer, ürün yüzeyleri, veri zenginliği, nasıl çalışır, güven, final CTA, footer) tek akış |
| tablet_düzeni | 1024: hero tek kolon; preview stack; anchor header sıkışık satır |
| mobile_düzeni | 390: hero + sticky CTA grubu; bölümler dikey; üç panel yok |
| empty | Uygulanmaz — marketing içeriği her zaman dolu sentetik preview taşır |
| loading | Uygulanmaz — statik site; ağ yok |
| error | Uygulanmaz — site route’unda form/submit yok |
| simulated | Ürün preview, tablo ve grafik `synthetic_marketing_preview` / fixture; canlı veri yok |
| sentetik_etiket | Persistent global (`status.persistent`) + preview chip (`site.hero.previewLabel`) |
| inspector | Kapalı — site shell inspector kullanmaz |
| kabul_kriteri | Anlatım anlaşılır; gerçek mock yüzeyler görünür; birincil CTA hesapsız `TRY_INPUT`; sahte fiyat/garanti/yüzde yok; TR/HI copy contract anahtarları |

---

## 2. TRY_INPUT

| Alan | Değer |
|---|---|
| kimlik | `TRY_INPUT` |
| aile | Try |
| kullanıcı_amacı | Published URL veya prelaunch açıklama ile deneme projesini başlatmak |
| giriş_state | `SITE_HOME` birincil CTA; `projectMode` varsayılan `published`; SpeakSprint demo değeri hazır |
| çıkış_state | Geçerli input → `TRY_SCOPE` (`projectMode`, `projectInput` yazılır) |
| birincil_cta | `try.input.continue` → `TRY_SCOPE` |
| ikincil_cta | Published / Prelaunch sekmesi (`try.input.published` / `try.input.prelaunch`) |
| kesin_geri_hedefi | `SITE_HOME` |
| desktop_düzeni | Merkez form max ~720px; demo değeri görünür |
| tablet_düzeni | Aynı form; genişlik daraltılmış |
| mobile_düzeni | Tam genişlik form; sekmeler üstte |
| empty | Boş input → validation empty mesajı; route boş canvas değildir |
| loading | Uygulanmaz — yerel form; ağ yok |
| error | `try.input.errUrl` veya `try.input.errShort` |
| simulated | Demo URL/değer sentetik (`apps.example.com` / SpeakSprint) |
| sentetik_etiket | Demo chip + persistent |
| inspector | Kapalı |
| kabul_kriteri | Hesap yok; published ana yol; hesap ekranına programatik geçiş yok |

---

## 3. TRY_SCOPE

| Alan | Değer |
|---|---|
| kimlik | `TRY_SCOPE` |
| aile | Try |
| kullanıcı_amacı | Gerekli / isteğe bağlı / istenmeyen kanıt ayrımını görmek ve simüle denetime geçmek |
| giriş_state | `TRY_INPUT` dolu; `projectMode` + `projectInput` set |
| çıkış_state | Zorunlu kapsam açık → `TRY_ANALYSIS` (`auditScope` yazılır) |
| birincil_cta | `try.scope.run` → `TRY_ANALYSIS` |
| ikincil_cta | Kapsam toggle’ları (required açık kalmalı; excluded kapalı kalır) |
| kesin_geri_hedefi | `TRY_INPUT` (projectMode/projectInput korunur) |
| desktop_düzeni | Checklist + açıklama iki kolon veya geniş tek kolon |
| tablet_düzeni | Tek kolon checklist |
| mobile_düzeni | Tek kolon; CTA altta |
| empty | Uygulanmaz — scope satırları her zaman listelenir |
| loading | Uygulanmaz — anlık UI |
| error | Zorunlu kapsam kapalıysa CTA engeli + `try.scope.errRequired` |
| simulated | Uygulanmaz — kapsam seçimi yerel; timer yok |
| sentetik_etiket | Scope satır meta + persistent |
| inspector | Kapalı |
| kabul_kriteri | API key / password / whole account satırları excluded; export-first sınır görünür |

---

## 4. TRY_ANALYSIS

| Alan | Değer |
|---|---|
| kimlik | `TRY_ANALYSIS` |
| aile | Try |
| kullanıcı_amacı | Yerel simüle analizi izlemek; ağ çağrısı olmadan sonuçlara geçmek |
| giriş_state | `TRY_SCOPE` onay; `auditScope` set |
| çıkış_state | Timer tamam → `TRY_RESULTS` (`analysisComplete=true`, findings[3]) |
| birincil_cta | Uygulanmaz — otomatik ilerleme; kullanıcı CTA’sı yok |
| ikincil_cta | Uygulanmaz — analiz sırasında ikincil eylem yok |
| kesin_geri_hedefi | `TRY_SCOPE` (geri etkin; auditScope ve project* korunur; timer iptal edilir) |
| desktop_düzeni | Adım listesi + `try.analysis.label` |
| tablet_düzeni | Aynı adım listesi |
| mobile_düzeni | Aynı; progress dikey |
| empty | Uygulanmaz — adımlar sabit |
| loading | Simüle progress (`setTimeout`); `reduceMotion=true` → kısa/statik adım |
| error | Uygulanmaz — bu route’ta hata dalı yok (read_error ALT/deep’te) |
| simulated | Yalnız local timer; “simüle / ağ yok” zorunlu |
| sentetik_etiket | `try.analysis.label` + persistent |
| inspector | Kapalı |
| kabul_kriteri | fetch/XHR 0; sahte canlı API dili yok |

---

## 5. TRY_RESULTS

| Alan | Değer |
|---|---|
| kimlik | `TRY_RESULTS` |
| aile | Try |
| kullanıcı_amacı | İlk değeri üç finding ile göstermek; finding açmak; workspace’e geçmeyi veya ertelemeyi seçmek |
| giriş_state | `analysisComplete=true`; findings F-001..003; `hasSeenFirstValue` false veya true |
| çıkış_state | Kart → `TRY_FINDING`. `Kaydet ve devam et` (hasSeenFirstValue=true) → `WS_OVERVIEW`. `Şimdilik kaydetme` → aynı route’ta kalır |
| birincil_cta | `try.results.saveContinue` → `WS_OVERVIEW` **yalnız** `hasSeenFirstValue=true`; aksi halde disabled + `try.results.saveContinueDisabledHint` |
| ikincil_cta | `try.results.openFinding` → `TRY_FINDING`; `try.results.skipSave` → workspace’e gitmez; opsiyonel `ALT_STATES` kataloğu |
| kesin_geri_hedefi | `TRY_SCOPE` (findings korunur; analysisComplete korunur) |
| desktop_düzeni | Üst özet + üç finding kartı list; toplam skor yok |
| tablet_düzeni | Kartlar stack |
| mobile_düzeni | Kartlar dikey; CTA grubu altta |
| empty | Uygulanmaz — her zaman üç sentetik finding |
| loading | Uygulanmaz — sonuçlar hazır |
| error | Uygulanmaz — bu route’ta submit yok |
| simulated | Uygulanmaz — analiz bu route’tan önce tamamlandı |
| sentetik_etiket | Kart meta + `try.results.subtitle` + persistent |
| inspector | Kapalı — try tek kolon; detay `TRY_FINDING` |
| kabul_kriteri | İlk değer; skor yok; saveContinue kapısı hasSeenFirstValue; skipSave workspace’e götürmez |

---

## 6. TRY_FINDING

| Alan | Değer |
|---|---|
| kimlik | `TRY_FINDING` |
| aile | Try |
| kullanıcı_amacı | Observation→evidence→inference→confidence→recommendation→missing→decision zincirini incelemek ve karar vermek |
| giriş_state | `selectedFindingId` set; **girişte `hasSeenFirstValue=true` yazılır** |
| çıkış_state | Geri veya karar sonrası → `TRY_RESULTS` (`decisions` güncel) |
| birincil_cta | `try.finding.accept` / `edit` / `reject` (en az biri çalışır) |
| ikincil_cta | `try.finding.later`; kanıt linkleri (aynı finding bağlamı) |
| kesin_geri_hedefi | `TRY_RESULTS` |
| desktop_düzeni | Altı alan + karar satırı tek kolon |
| tablet_düzeni | Aynı tek kolon |
| mobile_düzeni | Aynı; karar CTA’ları altta |
| empty | `selectedFindingId=null` ise anında `TRY_RESULTS`’a yönlendir |
| loading | Uygulanmaz — yerel state |
| error | Uygulanmaz — karar yerel; ağ yok |
| simulated | Uygulanmaz — finding fixture hazır |
| sentetik_etiket | Alan meta + persistent |
| inspector | Kapalı — try kabuğunda sağ inspector yok |
| kabul_kriteri | Karar `decisions` map’e yazılır; hasSeenFirstValue true kalır; AI otomatik karar yok |

---

## 7. WS_OVERVIEW

| Alan | Değer |
|---|---|
| kimlik | `WS_OVERVIEW` |
| aile | Workspace |
| kullanıcı_amacı | Audit durumu, karar dağılımı, son değişiklikler ve niteliksel outcome özetini görmek |
| giriş_state | `enterWorkspace` (site/try) veya rail Genel bakış |
| çıkış_state | Rail/disclosure ile diğer `WS_*` |
| birincil_cta | `ws.overview.nextFindings` → `WS_FINDINGS` |
| ikincil_cta | `ws.overview.openAudits` → `WS_AUDITS` |
| kesin_geri_hedefi | Uygulanmaz — workspace kök canvas; çıkış rail ile yapılır, tek “geri” CTA yok |
| desktop_düzeni | Rail + canvas; inspector kapalı (seçim yok) |
| tablet_düzeni | Dar rail veya icon+label; canvas |
| mobile_düzeni | Bottom/compact nav + tek canvas; üç panel yan yana yok |
| empty | Karar yoksa dağılım sıfır etiketleri; boş proje yok (seed veya try state var) |
| loading | Uygulanmaz — türetilmiş sayılar anlık |
| error | Uygulanmaz — overview submit/network yok; sayılar yerel state’ten türetilir |
| simulated | Overview sayıları findings/decisions’tan deterministik |
| sentetik_etiket | Topbar `ws.header.synthetic` + persistent |
| inspector | Kapalı — seçili finding/evidence yok |
| kabul_kriteri | Terminal/file tree/chat-first yok; sahte yüzde artış yok |

---

## 11. WS_AUDITS

| Alan | Değer |
|---|---|
| kimlik | `WS_AUDITS` |
| aile | Workspace |
| kullanıcı_amacı | Aktif audit ve sentetik geçmiş audit listesi/özetini görmek; audit detail ve deep-audit CTA’sını kullanmak |
| giriş_state | Rail `Auditler` satırı veya overview CTA; `auditGroupExpanded` navigasyon state’i ayrıdır |
| çıkış_state | Deep CTA → deep export yüzeyi (aynı route içi panel veya adım). Finding özeti → `WS_FINDINGS` |
| birincil_cta | `ws.audits.deepExplore` (`Derin analizi keşfet`) — export-first deep |
| ikincil_cta | Geçmiş snapshot satırı seç; aktif audit detail sekmesi |
| kesin_geri_hedefi | `WS_OVERVIEW` (üst geri veya eşdeğer chrome) |
| desktop_düzeni | Canvas: aktif audit detail + sentetik geçmiş listesi; deep panel |
| tablet_düzeni | Liste üstte, detail altta |
| mobile_düzeni | Liste → detail stack; deep tam ekran adım |
| empty | `ws.audits.empty` — oturumda aktif sentetik audit yoksa (seed sonrası beklenmez; yine de metin hazır) |
| loading | Uygulanmaz — local fixture |
| error | Deep `exportScenario=read_error` dalında `ws.audits.readError` |
| simulated | Geçmiş snapshot zamanları sentetik; gerçek sync yok |
| sentetik_etiket | Audit satır meta + persistent |
| inspector | Kapalı — audit listesi inspector açmaz; finding seçilince findings route’u kullanır |
| kabul_kriteri | Disclosure yalnız nav; route list/detail/deep CTA tanımlar; API key/whole account/raw chat hariç; export-first |

**Not:** Sol rail disclosure `aria-expanded` + `auditGroupExpanded` session alanı navigasyon davranışıdır; `WS_AUDITS` route kimliği değildir.

---

## 12. WS_FINDINGS

| Alan | Değer |
|---|---|
| kimlik | `WS_FINDINGS` |
| aile | Workspace |
| kullanıcı_amacı | Aynı Finding[] nesnelerini list (varsayılan) veya board’da incelemek |
| giriş_state | Rail Bulgular; `findingsView` varsayılan `list` |
| çıkış_state | Kart seçimi → `WS_FINDING` (`selectedFindingId`) |
| birincil_cta | List\|Board segmented (`ws.findings.list` / `ws.findings.board`) |
| ikincil_cta | Finding satırı/kart seç |
| kesin_geri_hedefi | `WS_OVERVIEW` |
| desktop_düzeni | Liste veya board sütunları; seçimde sağ inspector |
| tablet_düzeni | Liste; inspector drawer olabilir |
| mobile_düzeni | Liste öncelik; board etiketli yatay bölge veya tek sütun adaptasyonu; review/decision modu |
| empty | Filtre sonucu boşsa `ws.findings.emptyFilter` (filtre yoksa üç finding) |
| loading | Uygulanmaz — Finding[] bellek state’inde hazır; async yükleme yok |
| error | Uygulanmaz — liste/board yerel render; ağ veya submit hatası yok |
| simulated | Uygulanmaz — fixture hazır |
| sentetik_etiket | Kart meta + persistent |
| inspector | `selectedFindingId` set ise açık; yoksa kapalı |
| kabul_kriteri | Aynı Finding[]; görünüm değişiminde seçim/karar korunur; severity doğrulanmış metrik değildir |

---

## 13. WS_FINDING

| Alan | Değer |
|---|---|
| kimlik | `WS_FINDING` |
| aile | Workspace |
| kullanıcı_amacı | Tek finding detayı, karar ve bağlamsal AI yardımcı |
| giriş_state | `selectedFindingId` set |
| çıkış_state | Geri → `WS_FINDINGS` |
| birincil_cta | Accept / edit / reject karar eylemleri |
| ikincil_cta | AI hızlı eylemler (inspector); kanıt linkleri → evidence bağlamı |
| kesin_geri_hedefi | `WS_FINDINGS` |
| desktop_düzeni | Canvas detay + sağ inspector (özet, kanıt, karar, AI) |
| tablet_düzeni | Canvas + inspector drawer |
| mobile_düzeni | Tek canvas; inspector drawer/modal; Escape + focus return |
| empty | selectedFindingId null → `WS_FINDINGS` |
| loading | AI eyleminde kısa local timer + `ai.loading` |
| error | Uygulanmaz — AI sentetik sabit sonuç; ağ hatası yok |
| simulated | AI sonuçları sabit sentetik nesne |
| sentetik_etiket | `ai.badge` + finding/evidence meta |
| inspector | Zorunlu açık (seçili finding); AI yalnız burada |
| kabul_kriteri | AI karar vermez; her sonuç evidence ID + bilinmeyen kanıt notu + kullanıcı kararı sınırı |

---

## 14. WS_EVIDENCE

| Alan | Değer |
|---|---|
| kimlik | `WS_EVIDENCE` |
| aile | Workspace |
| kullanıcı_amacı | Kanıt tablosu/listesi; source type, related finding, gözlem, kapsam, sentetik meta |
| giriş_state | Rail Kanıtlar |
| çıkış_state | Kanıt seçimi inspector; bağlı finding → `WS_FINDING` |
| birincil_cta | Kanıt satırı seç |
| ikincil_cta | Related finding linki |
| kesin_geri_hedefi | `WS_OVERVIEW` |
| desktop_düzeni | Tablo/liste + koşullu inspector |
| tablet_düzeni | Tablo yatay scroll etiketli bölge |
| mobile_düzeni | Kart listesi; inspector drawer |
| empty | `ws.evidence.empty` |
| loading | Uygulanmaz — kanıt satırları sentetik fixture’dan anlık; async yükleme yok |
| error | Uygulanmaz — evidence listesinde ağ/submit hatası yok; deep read_error WS_AUDITS’te |
| simulated | Uygulanmaz — kanıtlar zaten sentetik fixture; ayrı timer/simülasyon adımı yok |
| sentetik_etiket | Kaynak tema İngilizce ise `lang="en"`; açıklama TR/HI dictionary |
| inspector | Seçili evidence’ta açık |
| kabul_kriteri | İngilizce yalnız kaynak fixture; çevrilmiş açıklama contract’tan |

---

## 15. WS_HISTORY

| Alan | Değer |
|---|---|
| kimlik | `WS_HISTORY` |
| aile | Workspace |
| kullanıcı_amacı | Bu oturum kararları ile açıkça sentetik önceki snapshot’ı ayırmak |
| giriş_state | Rail Geçmiş |
| çıkış_state | Snapshot satırı → ilgili finding/audit bağlamı (`WS_FINDING` / `WS_AUDITS`) |
| birincil_cta | Oturum kararı satırını aç |
| ikincil_cta | Sentetik prior snapshot satırı |
| kesin_geri_hedefi | `WS_OVERVIEW` |
| desktop_düzeni | İki bölüm: bu oturum / sentetik prior |
| tablet_düzeni | Stack bölümler |
| mobile_düzeni | Stack |
| empty | `ws.history.empty` — henüz karar yoksa oturum bölümü boş; prior yine sentetik gösterilebilir |
| loading | Uygulanmaz — oturum kararları ve prior snapshot bellekten anlık; async yükleme yok |
| error | Uygulanmaz — history yüzeyi salt okunur yerel liste; form/submit hatası yok |
| simulated | Prior zaman/sync sentetik; gerçek backend geçmişi iddiası yok |
| sentetik_etiket | `ws.history.priorLabel` + persistent |
| inspector | Kapalı — history satırı inspector zorunlu açmaz |
| kabul_kriteri | Correlation≠causation notu; hesap zorunlu değil notu; yüzde garanti yok |

---

## 16. WS_DATA

| Alan | Değer |
|---|---|
| kimlik | `WS_DATA` |
| aile | Workspace |
| kullanıcı_amacı | Kapsamı görmek; selected export kaldırmak; silme talebi mock; read-only connection kapalı |
| giriş_state | Rail Veri kontrolleri |
| çıkış_state | Confirm sonrası aynı route (local state); scope gör → TRY_SCOPE benzeri salt okunur panel |
| birincil_cta | `ws.data.viewScope` / `ws.data.removeExport` / `ws.data.requestDelete` |
| ikincil_cta | `ws.data.connectionClosed` (disabled future) |
| kesin_geri_hedefi | `WS_OVERVIEW` |
| desktop_düzeni | Kontroller listesi + confirmation dialog |
| tablet_düzeni | Aynı |
| mobile_düzeni | Aynı; dialog tam ekran |
| empty | Export yoksa `ws.data.exportEmpty` |
| loading | Uygulanmaz — veri kontrol eylemleri anlık local state; async yükleme yok |
| error | Confirm iptal değil; dialog `ws.data.confirm` / `ws.data.cancel` |
| simulated | Read-only connection gelecekte/kapalı; gerçek silme yok |
| sentetik_etiket | Ham/türetilmiş ayrım notu + persistent |
| inspector | Kapalı |
| kabul_kriteri | API key yok; yalnız UI state; keyboard dialog Escape/focus return |

---

## 17. ALT_STATES

| Alan | Değer |
|---|---|
| kimlik | `ALT_STATES` |
| aile | Alternatif durumlar |
| kullanıcı_amacı | V1’deki yedi edge state’i V2 kabuğunda TR+HI tıklanabilir katalog olarak doğrulamak |
| giriş_state | Catalog girişi veya try sonuçlarından opsiyonel link; locale set |
| çıkış_state | Seçilen alt state açıklama + recovery CTA; recovery → ilgili try/workspace route |
| birincil_cta | Katalogdan state seç |
| ikincil_cta | Her state’in recovery CTA’sı (`alt.*.recovery`) |
| kesin_geri_hedefi | Gelinen route: try ise `TRY_RESULTS`; workspace ise `WS_OVERVIEW`. Catalog kökünden açıldıysa `SITE_HOME` |
| desktop_düzeni | Sol katalog + sağ açıklama |
| tablet_düzeni | Katalog üstte |
| mobile_düzeni | Liste → detay stack |
| empty | Uygulanmaz — yedi state her zaman listelenir |
| loading | Uygulanmaz — katalog ve state metinleri yerel dictionary’den anlık; async yükleme yok |
| error | State’lerin kendisi hata/edge simülasyonu; ayrı form error yok |
| simulated | Her state sentetik durum etiketi taşır |
| sentetik_etiket | `alt.*.badge` + persistent |
| inspector | Kapalı |
| kabul_kriteri | Yedi state TR+HI; `insufficient_evidence` sonuç uydurmaz; her birinde açıklama + recovery CTA |

### Yedi ALT state (zorunlu)

| State id | Recovery hedefi (kesin) |
|---|---|
| `unsupported_url` | `TRY_INPUT` |
| `insufficient_evidence` | `TRY_SCOPE` (kapsamı genişlet; sonuç uydurma) |
| `low_confidence` | `TRY_FINDING` / `WS_FINDING` (eksik kanıt incele) |
| `export_rejected` | `WS_DATA` / deep export yeniden seç |
| `read_error` | `WS_AUDITS` deep — normal import dalı |
| `recommendation_rejected` | `WS_FINDINGS` |
| `ambiguous_outcome` | `WS_HISTORY` |

---

## Route sayımı (CURRENT — 14)

| Aile | Kimlikler | Adet |
|---|---|---:|
| Site | SITE_HOME | 1 |
| Try | TRY_INPUT, TRY_SCOPE, TRY_ANALYSIS, TRY_RESULTS, TRY_FINDING | 5 |
| Workspace | WS_OVERVIEW, WS_AUDITS, WS_FINDINGS, WS_FINDING, WS_EVIDENCE, WS_HISTORY, WS_DATA | 7 |
| Alt | ALT_STATES | 1 |
| **Toplam** | | **14** |

`92_ROUTE_AND_STATE_CONTRACT.md` ile eksiksiz kapsama. Her route’ta 18 şema alanı dolu veya `Uygulanmaz — neden` ile işaretli.

## Historical / superseded — do not execute (mock auth)

TASK-021 öncesi `AUTH_CREATE`, `AUTH_LOGIN`, `AUTH_SUCCESS` route'ları ve auth state alanları kaldırıldı. Eski talimat: `08_MOCK_AUTH_TRANSITION.md`. Ana transition tablosuna auth satırı eklenmez.
