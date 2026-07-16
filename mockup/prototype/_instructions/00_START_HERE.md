# Surfacely TASK-006 — Cursor başlangıcı

Bu klasör, tek dev prompt yerine aşamalı bağlam kullanır. Cursor'a bütün dosyaları aynı anda okutma.

## Değişmez sınırlar

- Yalnız `mockup/prototype/` altında çalış.
- Production backend, API, OAuth, hesap, veritabanı, ödeme, analytics ve deployment oluşturma.
- `archive/`, `docs/`, `workflows/`, root Markdown dosyaları ve `mockup/fixtures/` değiştirilemez.
- `TASK-006` durumunu değiştirme; bağımsız kabul sonrası güncellenecek.
- Her aşama sonunda `99_STATE.md` güncellenir ve işlem durur.
- Bir aşama başarısızsa sonraki aşamaya geçilmez.

## Cursor ayarı

- Model: `Opus 4.8 Extra High`
- MAX Mode: açık
- Aşama 1: Plan Mode
- Aşama 2–7: Agent Mode
- Her aşama için **yeni sohbet** aç.

## Çalıştırma sırası

### Sohbet 1 — Plan Mode

Cursor mesajı:

```text
@mockup/prototype/_instructions/01_PLAN_ONLY.md dosyasını uygula. Yalnız plan üret; kod yazma. Aşama bitince STATE dosyasını güncelle ve dur.
```

Planı insan olarak incele. Plan kapsam dışına çıkıyorsa devam etme.

### Sohbet 2 — Scaffold

```text
@mockup/prototype/_instructions/02_SCAFFOLD.md dosyasındaki tek aşamayı uygula. Önce STATE ve BUILD_PLAN dosyalarını oku. Bitince dur.
```

### Sohbet 3 — Marka ve diller

```text
@mockup/prototype/_instructions/03_BRAND_AND_I18N.md dosyasındaki tek aşamayı uygula. Önce STATE dosyasını oku. Bitince dur.
```

### Sohbet 4 — Ana akış

```text
@mockup/prototype/_instructions/04_CORE_FLOW.md dosyasındaki tek aşamayı uygula. Önce STATE dosyasını oku. Bitince dur.
```

### Sohbet 5 — Derin akış ve durumlar

```text
@mockup/prototype/_instructions/05_DEEP_FLOW_AND_STATES.md dosyasındaki tek aşamayı uygula. Önce STATE dosyasını oku. Bitince dur.
```

### Sohbet 6 — Doğrulama ve düzeltme

```text
@mockup/prototype/_instructions/06_VERIFY_AND_FIX.md dosyasını uygula. Yalnız kanıtlanmış hataları düzelt. STATE dosyasını güncelle ve dur.
```

### Sohbet 7 — Teslim raporu

```text
@mockup/prototype/_instructions/07_FINAL_REPORT.md dosyasını uygula. Ürün koduna yeni özellik ekleme; yalnız teslim raporu üret.
```

## Önemli kullanım kuralı

Yeni sohbete önceki sohbetin uzun çıktısını yapıştırma. Devam bilgisi yalnız `99_STATE.md`, `BUILD_PLAN.md` ve ilgili aşama dosyasından okunur.

