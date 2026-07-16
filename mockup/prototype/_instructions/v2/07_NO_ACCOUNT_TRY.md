# Aşama 07 — hesapsız deneme ve ilk değer

## Amaç

Marketing CTA'sından başlayan, hesap istemeden sentetik audit sonucuna ulaştıran ve kullanıcıya ilk değeri gerçek bir etkileşimle gösteren V2 try akışını tamamla.

## Giriş koşulu

- `phase_06` geçti.
- Varsayılan V2 site ve `?experience=v1` geri dönüşü çalışıyor.
- V2 task `in_progress`.

## Zorunlu akış

1. `SITE_HOME` → `TRY_INPUT`: published/prelaunch modu ve SpeakSprint sentetik örnek girdisi.
2. `TRY_INPUT` → `TRY_SCOPE`: required, optional ve not-requested veri ayrımı.
3. `TRY_SCOPE` → `TRY_ANALYSIS`: yerel ve açıkça simüle ilerleme; network çağrısı yok.
4. `TRY_ANALYSIS` → `TRY_RESULTS`: üç finding, toplam skor olmadan.
5. `TRY_RESULTS` → `TRY_FINDING`: en az bir finding ayrıntısı ve kanıt bağlantıları.
6. `TRY_FINDING` içinde accept/edit/reject etkileşimlerinden en az biri çalışır ve sonuç karta yansır.
7. Kullanıcı sonuçları gördükten ve en az bir finding açtıktan sonra `Kaydet ve devam et` aktifleşir; `AUTH_CREATE` route'una gider.

## V1'den korunacak davranış

- Published/prelaunch modu.
- Scope ve export veri sınırları.
- Yerel timer + reduced-motion davranışı.
- F-001/F-002/F-003 finding kimlikleri ve merkezi sentetik fixture.
- Gözlem, kanıt, çıkarım, güven nedeni, öneri, eksik kanıt alanları.
- Accept/edit/reject karar state'i.
- Back hedefleri, demo reseti, locale değişiminde state korunması.
- “Toplam skor yok” ve “ağ isteği yok” sınırları.

V1 ekranlarını kopyala-yapıştır çoğaltmak yerine aynı domain verisini V2 bileşenleriyle sun. V1 `?experience=v1` akışını regresyonsuz bırak.

## İlk değer tasarımı

- Sonuç ekranında net üst özet, üç finding, evidence kaynağı ve kullanıcı eylemi görünür olsun.
- Varsayılan findings burada liste olabilir; workspace board geçişi Aşama 10'dadır.
- “Kaydet ve devam et” auth'a neden gidildiğini dürüstçe açıklar: bu yalnız mock workspace geçişidir, gerçek hesap/kayıt değildir.
- Kullanıcı `Şimdilik kaydetme` ile sonuçları aynı oturumda incelemeye devam edebilir.

## State sözleşmesi

Project mode/input, scope, completion, findings, decisions, selected finding ve `hasSeenFirstValue` tek V2 session state'te tutulur. Dil değişimi ve try içi back bunları kaybetmez. localStorage'a yazılmaz.

## Doğrulama

- TR ana yolunu butonlarla baştan `AUTH_CREATE` placeholder'a kadar yürü.
- Aynı yolu HI'da yürü; bütün adımlar ve validation metinleri Hindi.
- Auth route'una sonuçtan önce programatik/normal CTA ile gidilmediğini kontrol et; header `Giriş` istisnasını ayrı işaretle.
- Üç karar türünü ayrı dene ve geri dönünce badge/state korunuyor mu?
- Reset ephemeral state'i temizliyor; locale/motion korunuyor mu?
- Build, parity; ≥1024 overflow; 390/768’de Try route’larında desktop-required gate (`93_DESKTOP_SCOPE_AMENDMENT`). Keyboard/focus/reduced-motion.
- Runtime fetch/XHR 0; yalnız local timer.

Kanıtları `99_STATE.md` içine ekle, raporla ve dur.

