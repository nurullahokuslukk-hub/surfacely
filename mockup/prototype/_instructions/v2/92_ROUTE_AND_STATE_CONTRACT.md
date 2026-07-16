# V2 route ve state sözleşmesi

Bu sözleşme URL router kütüphanesi zorunlu kılmaz. React içi route/state modeli yeterlidir. Yeni dependency ekleme.

## CURRENT — exact flow authority (TASK-021)

Yaşayan akış: **marketing (`SITE_HOME`) → hesapsız deneme (`TRY_*`) → ilk değer (`TRY_FINDING` / `hasSeenFirstValue`) → workspace (`WS_*`)**. Aktif route sayısı **14**; `AUTH_*` route kimlikleri yoktur. `enterWorkspace` doğrudan `WS_OVERVIEW` açar; ara hesap adımı yok.

## 1. Görünüm aileleri

| Aile | Zorunlu görünüm kimlikleri | Amaç |
|---|---|---|
| Site | `SITE_HOME` | Ürünü anlat, ürün yüzeylerini göster, hesapsız denemeye geçir. |
| Try | `TRY_INPUT`, `TRY_SCOPE`, `TRY_ANALYSIS`, `TRY_RESULTS`, `TRY_FINDING` | İlk değeri hesap istemeden teslim et. |
| Workspace | `WS_OVERVIEW`, `WS_AUDITS`, `WS_FINDINGS`, `WS_FINDING`, `WS_EVIDENCE`, `WS_HISTORY`, `WS_DATA` | IDE benzeri workbench deneyimi. |
| Alternatif durumlar | `ALT_STATES` | V1'deki yedi edge state'i V2 kabuğunda doğrula. |

İsimler uygulama içinde eşdeğer typed union ile uygulanabilir; anlam değiştirilemez.

**Toplam route sayısı:** 14 (`SITE_HOME` + 5 Try + 7 Workspace + `ALT_STATES`).

## 2. Tek oturumluk state

V2'nin geçici state'i en az şunları taşır:

```ts
type ViewMode = "list" | "board";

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
  findingsView: ViewMode;
  auditGroupExpanded: boolean;
  exportSelection: ExportSelection;
  exportScenario: "normal" | "read_error";
  hasSeenFirstValue: boolean;
  dataPanel: "controls" | "api";
  activeProjectId: DemoProjectId;
}
```

Gerçek uygulama tipi mevcut veri modeliyle uyarlanabilir. Finding tek merkezi nesnedir; liste, board, detail, evidence ve AI yardımcı aynı kimliği kullanır.

Workspace chrome'da sabit sentetik demo kimliği (`DEMO_WORKSPACE_IDENTITY`) gösterilir; auth profili veya oturum semantiği yoktur.

## 3. Workspace geçiş değişmezleri

- `Kaydet ve devam et` (`try.results.saveContinue`) doğrudan `WS_OVERVIEW` açar (`enterWorkspace`).
- Header `Konsolu aç` (`site.ctaLogin`) doğrudan workspace açar; ara hesap adımı yok.
- Ana `Şimdi dene` CTA'sı doğrudan hesapsız akışa gider.
- `hasSeenFirstValue === false` iken `saveContinue` devre dışıdır; `TRY_FINDING` açılınca `true` olur.
- Profil menüsündeki `returnToSite` yalnız `SITE_HOME` route'una döner; sign-out/auth semantiği yok.

## 4. Kalıcılık sınırı

V1'de izinli locale ve reduced-motion tercihleri dışında localStorage kullanma. Audit, bulgu, karar veya AI çıktısını kalıcılaştırma. Sayfa yenilenince bunların kaybolması prototip sınırı olarak görünür biçimde belirtilebilir.

## 5. Workspace yapısı

- Üst bar: proje bağlamı, sentetik etiket, dil/ayar, sabit demo kimliği.
- Sol rail: `Genel bakış`, açılabilir `Auditler`, `Bulgular`, `Kanıtlar`, `Geçmiş`, `Veri kontrolleri`.
- Ana canvas: seçilen route'un esas işi.
- Sağ inspector: yalnız seçili finding/evidence bağlamı olduğunda açılır; özet, kanıt bağları, karar ve bağlamsal AI yardımcı taşır.
- Tam ekran terminal, kalıcı chat paneli ve sahte repo/file tree yoktur.
- **Masaüstü amendment (`93_DESKTOP_SCOPE_AMENDMENT.md`):** Workspace (ve Try/ALT) yalnız ≥1024 px’te render edilir. &lt;1024 px’te desktop-required gate gösterilir; mobil bottom nav / mobil rail yapılmaz. Gate route değiştirmez ve session state’i temizlemez.

## 5b. Desktop-required gate (amended 2026-07-15)

- Uygulandığı aileler: Try, Workspace, ALT (`SITE_HOME` hariç).
- Gate bir `V2Route` değildir.
- Viewport &lt;1024 → gate; ≥1024 → aynı `route` + state ile ürün UI.
- User-agent sniffing yok.

## 6. Findings modeli

- Varsayılan `list`.
- `board` geçişi erişilebilir bir segmented control ile yapılır.
- Görünüm değişiminde filtre, seçili finding ve kararlar korunur.
- Board sütunları süreç/karar durumuna göre olabilir; severity'yi doğrulanmış ölçüm gibi sunmaz.
- Finding detayında ayrık alanlar: gözlem, kanıt, çıkarım, güven nedeni, öneri, eksik kanıt, karar ve outcome durumu.

## Historical — superseded mock auth (TASK-021 öncesi)

Aşağıdaki `AUTH_CREATE`, `AUTH_LOGIN`, `AUTH_SUCCESS` route'ları ve `authMode` / `signedInMock` / `mockProfile` / `authOrigin` state alanları kaldırıldı. Eski talimatlar: `08_MOCK_AUTH_TRANSITION.md`.
