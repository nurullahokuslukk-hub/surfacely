# Aşama 6 — Bağımsız doğrulama ve hedefli düzeltme

## Ön koşul

`phase_01`–`phase_05` passed olmalı.

## Oku

- `99_STATE.md`
- `docs/experience/PROTOTYPE_ACCEPTANCE_TESTS.md`
- `mockup/prototype/BUILD_PLAN.md`
- Bu dosya

Bu aşamada yeni özellik veya yeniden tasarım ekleme. Yalnız kanıtlanan kabul hatalarını düzelt.

## Kontroller

1. `npm run build`
2. Lint/test script'i varsa çalıştır
3. Locale anahtar eşitliği ve eksik çeviri sayısı
4. Türkçe M01–M11 ana yolu
5. Hindi M01–M11 ana yolu
6. 1440 px ve 390 px görünüm
7. Klavye navigasyonu, focus ve dialog dönüşü
8. `prefers-reduced-motion`
9. Logo alpha, sol üst yerleşim ve favicon
10. Hesap/e-posta öncesinde ilk değer
11. Toplam skor bulunmaması
12. Export-first ve API key bulunmaması
13. Sahte network/API/OAuth bulunmaması
14. Sahte metrik ve sonuç garantisi bulunmaması
15. Sentetik etiketin her ekranda görünmesi
16. Gerçek kişi/veri/secret taraması
17. Root ve canonical belgelerin değişmediği kontrolü

Her kontrol için pass/fail ve kısa kanıt kaydet. Fail gördüğünde yalnız ilgili prototype dosyasını düzeltip kontrolü tekrar çalıştır.

Tüm kritik testler geçmiyorsa sonuç `failed` olmalı; gizleme.

`99_STATE.md` içindeki `phase_06`, `verification`, `commands`, `warnings` alanlarını güncelle ve dur. Sonraki dosya: `07_FINAL_REPORT.md`.

