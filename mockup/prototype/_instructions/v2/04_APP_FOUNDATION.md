# Aşama 04 — V2 uygulama temeli ve kayıpsız state omurgası

## Amaç

Mevcut V1'i çalışır bırakırken V2 route/state mimarisini additive olarak kur. Bu aşamada pazarlama tasarımını, auth ekranını veya workspace özelliklerini tamamlamaya çalışma.

## Giriş koşulu

- `phase_03: passed`.
- `99_STATE.md` içindeki gerçek `v2_task_id`, `TASK_QUEUE.md` içinde `ready` olmalı.
- Mevcut kullanıcı mesajı yalnız Aşama 04'ü çalıştırma izni vermeli.

## Başlangıç workflow güncellemesi

Gerçek V2 task satırını `ready → in_progress` yap; izinli yaşam döngüsünü ve dosya sürümlemesini uygula. TASK-010'a dokunma. Bu aşama sonrasında görev, Aşama 14 kapanana kadar `in_progress` kalır; erken `completed` yapma.

## Uygulama

1. Mevcut V1 `Flow` davranışını `V1Experience` gibi açık bir sınır içine çıkar; davranışını yeniden tasarlama.
2. `src/v2/` altında planlanan modül ağacının en küçük çalışan iskeletini oluştur.
3. `92_ROUTE_AND_STATE_CONTRACT.md` ile uyumlu typed `V2Route` ve tek `V2SessionState`/reducer omurgası kur.
4. Finding, decision ve export tiplerinde mevcut merkezi V1 veri nesnelerini yeniden kullan veya uyum katmanı yaz; fixture kopyalama.
5. Geçici seçim kuralı:
   - Varsayılan deneyim V1 kalır.
   - `?experience=v2` V2 iskeletini açar.
   - `?experience=v1` açık V1 geri dönüşüdür.
6. V2 iskeletinde yalnız erişilebilir, yerelleştirilmiş bir “V2 hazırlık” yüzeyi ve route debug özeti göster; final sayfa kopyası uydurma.
7. Locale ve reduced-motion provider'ını ortak tut. V2 route/state, dil değişiminde remount edilmemeli.
8. Mock account, password, audit veya bulgu state'ini localStorage'a yazma.

## Dosya ve dependency sınırı

- Yalnız `mockup/prototype/src/`, gerekirse prototype `README.md`, V2 `V2_BUILD_PLAN.md` uygulama notu ve V2 `99_STATE.md`.
- package.json/lockfile değiştirme.
- Router veya state library ekleme.
- Canonical/V1 rapor belgelerine dokunma.

## Doğrulama

- `npm run build`.
- `node tools/check_locale_parity.mjs`.
- Varsayılan URL V1'i, `?experience=v1` V1'i, `?experience=v2` V2 iskeletini açıyor.
- V1 ana M01→M05 smoke akışı çalışıyor.
- V2 route değişimi ve tr↔hi geçişi state kaybetmiyor.
- Kaynak ve runtime network çağrısı yok.
- TASK_QUEUE satırı `in_progress`, TASK-010 `blocked`.

## Çıkış

Yalnız Aşama 04 kanıtlarını V2 `99_STATE.md` içine yaz. V1 regresyonu, parity veya build hatası varsa `failed`; sonraki aşamaya geçmeden hedefli düzelt veya dur. Başarılıysa raporla ve dur.

