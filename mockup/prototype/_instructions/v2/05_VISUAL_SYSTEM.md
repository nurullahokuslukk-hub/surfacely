# Aşama 05 — özgün, renkli V2 görsel sistemi

## Amaç

MobileAction benzeri enerji ve veri zenginliğini taşıyan, ancak Surfacely'ye özgü ve erişilebilir bir V2 tasarım sistemi ile yeniden kullanılabilir UI primitive'leri kur.

## Giriş koşulu

- `phase_04` `passed` veya kabul edilebilir açıklanmış warning.
- V2 task gerçek queue'da `in_progress`.
- V1 ve `?experience=v2` build/smoke geçiyor.

## Tasarım ilkeleri

- Mevcut logo renklerini ve graphite/ink temelini incele; marka dışı bir tema uydurma.
- Derin nötr zemin, canlı mavi/cyan ana vurgu ve kontrollü coral/lime/violet yardımcı vurgularla renk rolleri tanımla.
- Renkler dekor değil semantik role sahip olsun; durum bilgisi ayrıca ikon/metin taşır.
- Büyük ürün preview'ları, katmanlı yüzeyler, hafif grid/gradient ve veri yoğun kartlar kullan; okunabilirliği koru.
- Harici görsel, web fontu, ikon paketi veya lisansı belirsiz asset ekleme.
- CSS/native SVG ile tamamen özgün mini grafikler üret; başka sitenin ekranını veya bileşenini kopyalama.

## Zorunlu tokenlar

- Color: canvas, surface 1/2/3, text primary/secondary, border, focus, brand, accent set, success/warning/danger/info.
- Type: display, heading, body, label, mono/data; Devanagari satır yüksekliği ve fallback stack.
- Space, radius, shadow, border, container, z-index ve motion duration/easing.
- Reduced-motion karşılıkları.
- Light/dark theme zorunlu değildir; tek tutarlı tema yeterlidir.

## Zorunlu primitive/bileşenler

- Button/link, icon button, badge/status pill, card/panel.
- Section heading, metric/data card, mini chart ve accessible data summary.
- Segmented control, tabs, filter chip, disclosure.
- Data table/list row, empty/loading/error/skeleton.
- Dialog/drawer ve toast/inline notice.
- Product preview frame ve persistent synthetic label.
- Workspace rail, topbar ve inspector için yalnız yapısal primitive'ler.

Native HTML öğelerini öncele. Her interactive primitive keyboard, focus-visible, disabled/loading ve aria sözleşmesi taşısın.

## Bu aşamada yapılmayacaklar

- Tam marketing sayfası yazma.
- Auth/workspace işlevini tamamlama.
- Findings board veya AI helper davranışını ekleme.
- Varsayılan deneyimi V2'ye çevirme.

V2 iskeleti içinde küçük bir component showcase kullanılabilir; final navigasyonda görünmesin ve Aşama 13 öncesi kaldırılmalı.

## Doğrulama

- Build ve locale parity.
- Token kullanım taraması; rastgele tekrar eden magic color değerlerini raporla.
- Tab/Shift+Tab, focus-visible, disclosure, segmented control ve dialog smoke.
- `prefers-reduced-motion`/ayar davranışı.
- TR ve Hindi örnekleriyle clipping/line-height.
- 390 ve 1440 px'de showcase yatay taşma 0.
- Yeni dependency/network/asset isteği 0.

Sonucu V2 `99_STATE.md` içine yaz, raporla ve dur.
