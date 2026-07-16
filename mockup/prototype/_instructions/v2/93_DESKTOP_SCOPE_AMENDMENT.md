# Surfacely Experience V2 — Desktop Scope Amendment

```yaml
id: V2-AMD-DESKTOP-001
document_type: founder_scope_amendment
status: active
authorized_by: Founder
authorized_at: "2026-07-15"
supersedes_in_part:
  - "V2_SCREEN_MAP.md mobile_düzeni for Try/Workspace/ALT (product surfaces)"
  - "09_WORKSPACE_SHELL.md mobile bottom/compact navigation"
  - "10_FINDINGS_AND_AI.md mobile board adaptation as full product"
  - "12_RESPONSIVE_A11Y_PARITY.md full product at 768/390"
  - "07/08/11/13 overflow matrices that required full Try/Workspace at 390/768"
does_not_supersede:
  - "SITE_HOME mobile readability at 390/768"
  - "V1 functional baseline and ?experience=v1"
  - "No real auth/backend/API/OAuth/database/payment/deployment"
amends:
  - "91_FOUNDER_DECISIONS.md"
  - "92_ROUTE_AND_STATE_CONTRACT.md"
  - "00_START_HERE.md"
  - "V2_BUILD_PLAN.md"
  - "V2_SCREEN_MAP.md"
  - "V2_COPY_CONTRACT.md"
  - "07_NO_ACCOUNT_TRY.md … 14_FINAL_REPORT_AND_PACKAGE.md (viewport/gate clauses)"
```

## 1. Founder kararı (2026-07-15)

Founder, Aşama 06 R3 açık/renkli/ürün odaklı masaüstü tanıtım tasarımını **Aşama 06 görsel baseline** olarak onaylar.

Yeni kesin ürün kapsamı:

1. `SITE_HOME` tanıtım sitesi **390 px dahil** telefonda okunabilir ve kullanılabilir kalır.
2. **Try, Workspace ve ALT_STATES** ürün deneyimleri **yalnız masaüstünde** çalışır.
3. **1024 px ve üzeri** tam ürün deneyimidir.
4. **1024 px altındaki** bütün `SITE_HOME` dışı V2 route’larında TR/HI yerelleştirilmiş **“Masaüstünde devam edin”** kapısı gösterilir.
5. Kapıda zorunlu:
   - Açıklayıcı bir `h1`
   - En az 1024 px bilgisayar ekranı gerektiğini anlatan doğal TR/HI metin
   - “Tanıtım sitesine dön” eylemi
   - Dil ve erişilebilirlik ayarlarına ulaşım
6. Kapı **yeni bir route değildir**.
7. Kapı **route veya session state’i temizlemez**.
8. Ekran yeniden ≥1024 px olduğunda kullanıcı **aynı route ve aynı state** ile devam eder.
9. **User-agent sniffing yok.** Tek merkezi **viewport guard** (`matchMedia` / CSS viewport) kullanılır.
10. Mobil workspace rail, mobil board, bottom navigation veya mobil IDE varyantı **geliştirilmez**.
11. **390/768 doğrulaması** yalnız `SITE_HOME` ve desktop-required gate içindir.
12. Tam ürün akışları **1024, 1280, 1440 ve 1920 px** genişliklerinde doğrulanır.

## 2. Breakpoint davranışı

| Genişlik | SITE_HOME | Try / Workspace / ALT |
|---|---|---|
| ≥1024 px | Tam tanıtım | Tam ürün deneyimi |
| 768 px | Okunabilir / kullanılabilir | Desktop-required gate (ürün UI render edilmez) |
| 390 px | Okunabilir / kullanılabilir | Desktop-required gate (ürün UI render edilmez) |

Tam ürün doğrulama matrisı: **1024 / 1280 / 1440 / 1920**.  
Küçük ekran matrisi: **768 + 390** → yalnız `SITE_HOME` + gate.

## 3. Route / state koruması

- Viewport guard yalnız **görsel katmanı** değiştirir.
- `V2SessionState.route` ve diğer ephemeral alanlar gate sırasında **değişmez**.
- Gate “Tanıtım sitesine dön” eylemi kullanıcı tıklayana kadar `SET_ROUTE` üretmez.
- Resize ≥1024 → önceki route/screen aynı session state ile yeniden render edilir.
- Resize state korunur: `route`, `selectedFindingId`, `decisions`, `hasSeenFirstValue` — `authOrigin` yoktur (TASK-021).
- Dil/ayarlar gate üzerinden açılabilir; locale/reduceMotion değişimi route’u bozmaz.

## 4. Uygulama sınırı

**Yapılır**

- Merkezi `DesktopRequiredGate` (veya eşdeğeri) — `SITE_HOME` hariç tüm V2 product route’ları.
- Gate copy anahtarları (`desktopGate.*`) TR/HI parity.
- Desktop workspace: rail + canvas + koşullu inspector (≥1024).

**Yapılmaz**

- Bottom navigation
- Mobil rail / mobil board / mobil IDE
- 1024 altı Try/Workspace ürün layout’u
- User-agent sniffing
- Gate için ayrı route kimliği

## 5. Önceki mobil ürün hükümleri

Aşağıdaki tarihsel maddeler **superseded (kısmen)** olarak işaretlenir; silinmez:

- `V2_SCREEN_MAP.md` içindeki Try/WS/ALT `mobile_düzeni` / `tablet_düzeni` ürün layout beklentileri → gate ile değiştirilir.
- `09_WORKSPACE_SHELL.md` “Mobile: bottom/compact navigation…” → **yapılmaz**.
- `10_FINDINGS_AND_AI.md` “mobile'da board…” tam ürün beklentisi → **yapılmaz**; 768/390’da gate.
- `12_RESPONSIVE_A11Y_PARITY.md` “390: mobil review/decision modu” ve “768: tablet inspector drawer” tam ürün → **amended**: 390/768 yalnız SITE_HOME + gate; tam ürün 1024+.
- Aşama 07/08/11/13’teki “390/1440 overflow” ifadeleri → **amended**: 390 overflow yalnız SITE_HOME + gate; ürün overflow 1024+.

## 6. Copy bütçesi etkisi

Yeni anahtarlar (Aşama 07 ile birlikte veya öncesinde eklenebilir; parity zorunlu):

| key | amaç |
|---|---|
| `desktopGate.title` | h1 |
| `desktopGate.body` | ≥1024 px gerekliliği |
| `desktopGate.backToSite` | Tanıtım sitesine dön |

Toplam V2 key bütçesi: **315 → 318** (üç yeni `desktopGate.*` anahtarı).

## 7. Doğrulama (DPC ile birlikte)

- 1024+: **14 route** ürün veya site davranışı.
- &lt;1024: `SITE_HOME` dışı route’larda gate görünür; ürün canvas/rail yok.
- Resize round-trip: route + finding/decision + `hasSeenFirstValue` korunur.
- UA string’e göre branch yok (kaynak taraması).
- TR/HI gate metinleri doğal ve eşit key.

## 8. Aşama 06 kapanış yetkisi

Bu amendment ile birlikte Founder, `phase_06_founder_visual_approval` için **passed** yetkisini verir; `TD-V2-MKT-VISUAL-01` → **resolved**. Top-level `phase_06` → **passed**. Aşama 07+ kodu ancak bu kapanış `99_STATE.md`’ye yazıldıktan sonra başlar.

## Historical / superseded — do not execute (17-route / Auth era)

Aşağıdaki hükümler TASK-021 öncesi auth route dönemine aittir; yaşayan akışta **çalıştırılmaz**.

- Try / Auth / Workspace / ALT (AUTH_* route'ları kaldırıldı).
- 1024+: 17 route ürün veya site davranışı.
- Resize round-trip: route + finding/decision/**authOrigin** korunur.
