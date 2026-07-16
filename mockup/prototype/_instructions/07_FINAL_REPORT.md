# Aşama 7 — Teslim raporu

## Ön koşul

`phase_06`, `passed` veya `passed_with_warnings` olmalı. `failed` ise yalnız başarısızlık raporu yazılır.

## Oku

- `99_STATE.md`
- `mockup/prototype/BUILD_PLAN.md`
- `docs/experience/PROTOTYPE_ACCEPTANCE_TESTS.md`
- Bu dosya

Ürün koduna yeni özellik ekleme. Yalnız `mockup/prototype/PROTOTYPE_BUILD_REPORT.md` oluştur.

## Rapor yapısı

1. Sonuç: `pass`, `pass_with_warnings` veya `fail`
2. Oluşturulan/değiştirilen dosyalar
3. Kullanılan logo kaynak ve final yolları
4. Türkçe/Hindi yerelleştirme yapısı
5. Ana akış doğrulaması
6. Alternatif durum doğrulaması
7. Build/lint/test komut ve sonuçları
8. Erişilebilirlik ve responsive kontrolü
9. Eksik/karışık çeviri sayısı
10. Backend/API/OAuth/database/payment/deployment/analytics eklenmediği doğrulaması
11. Değiştirilmeyen canonical alanlar
12. Dokümantasyon farkı: English-only belgelerin kontrollü güncelleme gereksinimi
13. Açık uyarılar
14. Yerel çalıştırma komutu

`TASK-006`, governance belgeleri veya proje state'i değiştirilmez. Bağımsız inceleme beklenir.

Rapor yazıldıktan sonra `99_STATE.md` içindeki `phase_07` alanını rapor sonucuyla uyumlu biçimde güncelle ve dur.
