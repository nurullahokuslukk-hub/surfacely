# Aşama 10 — findings workbench, liste/board ve bağlamsal AI yardımcı

## Amaç

Workspace'in ana iş yüzeyini tamamla: aynı finding nesnelerini liste ve board olarak inceleme, kanıt zincirini görme, karar verme ve seçili bağlam üzerinde sentetik AI yardım seçenekleri kullanma.

## Giriş koşulu

- `phase_09` geçti.
- Workspace route/nav/state kabuğu çalışıyor.
- V2 task `in_progress`.

## Findings ana yüzeyi

- İlk açılışta `list` görünümü.
- Erişilebilir segmented control ile `list ↔ board`.
- Arama/filtre yalnız gerçekten uygulanacaksa eklenir; dekoratif kontrol olamaz.
- Liste satırları: başlık, alan, confidence reason özeti, evidence sayısı, karar/outcome durumu.
- Board sütunları süreç durumuna dayanır; örneğin `İncelenecek`, `Karar verildi`, `Takip`. Severity veya etki kanıtlanmış metrik gibi sunulmaz.
- Görünüm değişiminde seçili finding, kararlar, filtre ve scroll mümkün olduğunca korunur.

## Finding detail ve inspector

Tek finding kimliğinden şu ayrı alanları göster:

1. Gözlem.
2. Kanıt ve evidence ID/linkleri.
3. Çıkarım.
4. Güven nedeni ve eksik kanıt.
5. Öneri.
6. Accept/edit/reject kullanıcı kararı.
7. Applied change ve outcome; varsayılan `not measured`.

Edit kararı yerel recommendation taslağını değiştirebilir. Karar hem detail/inspector hem list/board hem overview'da aynı state'ten yansır.

## Bağlamsal AI yardımcı mockup'ı

AI paneli yalnız seçili finding/evidence olduğunda inspector içinde veya ona bağlı drawer'da açılır. Genel boş chat, sürekli sohbet geçmişi ve serbest prompt composer ana deneyim değildir.

Zorunlu hızlı eylemler:

- Kanıtı özetle.
- Bulguyu basitleştir.
- Kanıtları karşılaştır.
- Önerinin dayanağını göster.
- Bir sonraki doğrulama adımını taslakla.

Eylemler sabit sentetik sonuç nesneleri üretir; local state/timer dışında işlem yapmaz. Her sonuç:

- `Sentetik AI yardımcı mockup'ı` etiketi.
- İlgili finding ID ve evidence ID'leri.
- Bilinmeyen/eksik kanıt notu.
- `Kullanıcı kararı gerekir` sınırı.

AI sonucu accept/edit/reject state'ini kendiliğinden değiştiremez. “Uyguladım”, “deploy ettim”, “analiz ettim” gibi gerçek eylem iddiası yoktur.

## Kanıt yüzeyi

`WS_EVIDENCE` evidence tablosu/listesi; source type, related finding, gözlem, kapsam ve sentetik meta gösterir. Evidence seçimi aynı inspector'ı açar. Kaynak İngilizce tema varsa `lang="en"` ile korunur; çevrilmiş açıklama tr/hi dictionary'den gelir.

## Doğrulama

- Varsayılan list; board ve geri list tıklanabilir.
- F-001 accept, F-002 edit, F-003 reject tüm yüzeylerde eşleşiyor.
- Dil değişiminde view mode, finding, filtre, karar ve AI sonucu korunuyor.
- AI hızlı eylemlerinin her biri evidence ID gösteriyor ve network 0.
- AI kullanıcı adına karar vermiyor; source taramasıyla fetch/SDK yok.
- Board/list keyboard, focus, name/role/state doğru (≥1024).
- 1024/1280/1440/1920 overflow; 768/390’da gate — mobil board adaptasyonu **yapılmaz** (`93_DESKTOP_SCOPE_AMENDMENT`).
- Build ve locale parity.

Sonucu `99_STATE.md` içine yaz, raporla ve dur.
