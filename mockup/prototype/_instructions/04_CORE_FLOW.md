# Aşama 4 — Ana denetim akışı M01–M07

## Ön koşul

`phase_01`–`phase_03` passed olmalı.

## Oku

- `99_STATE.md`
- `90_SOURCE_MAP.md` içindeki Aşama 4 bölümü
- `docs/experience/MOCKUP_COPY.md`
- `docs/experience/SCREEN_STATE_MATRIX.md`
- `mockup/fixtures/SYNTHETIC_DEMO_PROJECT.md`
- `mockup/fixtures/AUDIT_EXAMPLE.md`
- Bu dosya

## Uygula

Tıklanabilir ana yol:

`M01 → M02 → M03 → M04 → M05 → M06 → M07`

- Published ana CTA; Pre-launch görünür ikincil mod.
- İlk değer hesap/e-posta öncesinde gösterilir.
- M04 açıkça simüle analizdir; network isteği yoktur.
- M05 üç sentetik bulgu gösterir; toplam sayısal skor yoktur.
- M06'da Gözlem, Kanıt, Yorum, Güven nedeni, Öneri ve Eksik kanıt ayrı alanlardır.
- Ana yol F-001'i açar ve kabul eder.
- F-002 düzenlenebilir; F-003 daha sonra reddedilebilir.
- Her fixture nesnesi `synthetic`, `source_type`, `not_real_user_data` alanlarını taşır.
- Tüm UI Türkçe ve Hindi sözlüklerinden gelir; orijinal İngilizce listing yalnız kaynak kanıt olarak kalabilir.
- Geri navigasyon ve demo sıfırlama çalışır.

Component'leri yeniden kullanılabilir tut; ekran başına kopya AppShell oluşturma.

## Doğrula

- Ana yol M01'den M07'ye tıklanıyor.
- Dil M06'da değiştirilince açık bulgu korunuyor.
- F-001 kararı karta yansıyor.
- Klavye focus görünür.
- 1440 ve 390 px'te taşma yok.
- `npm run build` geçiyor.

`99_STATE.md` içinde `phase_04` ve doğrulama kanıtını güncelle; dur. Sonraki dosya: `05_DEEP_FLOW_AND_STATES.md`.

