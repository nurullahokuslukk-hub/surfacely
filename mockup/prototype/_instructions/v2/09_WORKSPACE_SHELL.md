# Aşama 09 — IDE benzeri Surfacely workspace kabuğu

## Amaç

Kod editörü taklidi olmayan; kanıt inceleme, bulgu kararı ve audit geçmişi için hafif bir workbench/IDE hissi veren tıklanabilir workspace kabuğunu kur.

## Giriş koşulu

- `phase_08` geçti.
- Auth success → `WS_OVERVIEW` state aktarımı çalışıyor.
- V2 task `in_progress`.

## Zorunlu shell

### Topbar

- Surfacely marka işareti.
- Aktif sentetik proje/audit bağlamı.
- Global sentetik mockup etiketi.
- Dil/ayar ve mock profil menüsü.

### Sol rail

Bu sıra korunur:

1. Genel bakış.
2. `Auditler` erişilebilir disclosure grubu; içinde mevcut ve örnek geçmiş audit satırları.
3. Bulgular.
4. Kanıtlar.
5. Geçmiş.
6. Veri kontrolleri.

Audit grubu ilk kullanışta makul biçimde açık olabilir; aç/kapa state'i session state'te korunur. Kalıcı repo/file tree, terminal ve sahte klasörler yoktur.

### Ana canvas

- `WS_OVERVIEW`: audit durumu, finding karar dağılımı, son değişiklikler ve niteliksel outcome özeti.
- `WS_AUDITS`: audit listesi/özet yüzeyi; deep davranış Aşama 11'de.
- `WS_FINDINGS`, `WS_EVIDENCE`, `WS_HISTORY`, `WS_DATA`: tıklanabilir, doğru empty/preview yüzeyleri; tam özellikleri sonraki aşamalarda gelir.

### Sağ inspector

Yalnız seçili finding/evidence bağlamında görünür. Bu aşamada yapısal placeholder olabilir; gerçek finding/AI içeriği Aşama 10'da gelir. Context yoksa canvas gereksiz daraltılmaz.

## Workspace bilgi modeli

- Tek proje seçici yeterlidir; gerçek çoklu tenant/account sistemi yapma.
- Audit kimlikleri ve zamanları sentetik/illustrative olarak etiketlenir.
- Overview sayıları yalnız mevcut üç finding/karar state'inden deterministik türetilir.
- Sahte performans metriği veya yüzde artış yok.
- Aktif route, seçili nav ve header bağlamı birbirine eşit olmalı.

## Responsive yön

> **Amended by `93_DESKTOP_SCOPE_AMENDMENT.md` (2026-07-15).** Aşağıdaki tarihsel tablet/mobil ürün maddeleri superseded’dır.

- Desktop (≥1024): rail + canvas + koşullu inspector — **tam ürün**.
- ~~Tablet: dar rail…~~ → **superseded**: &lt;1024’te desktop-required gate; ürün UI render edilmez.
- ~~Mobile: bottom/compact navigation…~~ → **superseded / yasak**: bottom nav, mobil rail, mobil IDE geliştirilmez.
- 390/768 doğrulaması yalnız SITE_HOME + gate; tam ürün 1024/1280/1440/1920.
- Ayrıntılı a11y remediation Aşama 12'de; bu aşamada ≥1024 temel yapı overflow üretmemeli.

## Doğrulama

- Auth sonrası overview doğru state ile açılıyor.
- Bütün rail item'ları route değiştiriyor; browser refresh zorunlu değil.
- Audit disclosure mouse/keyboard/Enter/Space ile çalışıyor ve `aria-expanded` doğru.
- Route/dil değişiminde audit disclosure ve selection state korunuyor.
- Overview kartlarındaki değerler fixture/decision state'inden türetiliyor.
- Inspector yalnız context olduğunda açılıyor; Escape/focus return drawer kullanımında doğru.
- Build, parity, no-network, 1024/1280/1440 overflow smoke; 768/390’da gate (ürün layout değil). (`93_DESKTOP_SCOPE_AMENDMENT`)

Sonucu `99_STATE.md` içine yaz, raporla ve dur.

