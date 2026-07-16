# Aşama 13 — bağımsız V2 final verification ve yalnız kanıtlı düzeltmeler

## Amaç

Önceki aşama raporlarını doğru varsaymadan, `98_ACCEPTANCE_MATRIX.md` içindeki bütün maddeleri gerçek dosya ve çalışan preview üzerinde bağımsız doğrula. Yalnız kanıtlanan kabul hatalarına hedefli düzeltme yap.

## Giriş koşulu

- Aşama 01–12 sonuçları `passed` veya açıklanmış `passed_with_warnings`.
- V2 task `in_progress`.
- Kritik blocker yok.

## Bağımsızlık kuralı

- V2 `99_STATE.md` önceki iddialar için yalnız kontrol listesi olabilir; kanıt değildir.
- Gerçek dosyaları, build'i, locale aracını ve canlı UI'ı yeniden incele.
- Cursor'ın önceki raporunu, screenshot'ını veya “tamamlandı” ifadesini tek başına kabul etme.

## İzin verilen değişiklik

- Kanıtlanan acceptance failure için en küçük `mockup/prototype/src/` veya style/copy patch'i.
- `mockup/prototype/V2_VERIFICATION_REPORT.md` oluşturma.
- V2 `99_STATE.md` güncelleme.
- Bütün matris geçerse gerçek V2 task'ını `in_progress → review` yapma.

Yeni özellik, genel refactor, dependency, canonical docs, karar değişikliği veya görsel yeniden tasarım yok.

## Doğrulama — zorunlu kontroller

1. Temiz geçici kopyada `npm ci`, `npm run build`, locale parity.
2. Ana TR yolu: site → try → üç sonuç → finding/karar → create mock → state transfer → workspace → list/board → AI helper → deep audit → data/history.
3. Aynı ana yolun HI karşılığı; en az her aile ve bütün state transferleri.
4. Header-login alternatif yolu ve ALT state'ler.
5. Viewport matrisi (amended `93_DESKTOP_SCOPE_AMENDMENT`): 1024/1280/1440/1920 tam ürün; 768/390 SITE_HOME + desktop-required gate on non-site routes; resize route/state korunumu.
6. Keyboard/focus/dialog/drawer/disclosure/segmented control/reduced motion.
7. Logo/favikon yükleme, alpha ve korunan hashler.
8. Sentetik metadata ve her ekranın prototip etiketi.
9. Gerçek kişi/veri/secret/fake proof/fake metric/guarantee taraması.
10. Kaynak + runtime network/API/auth/backend/OAuth/database/payment/deployment/analytics taraması.
11. Root kuralı, canonical/V1 koruma ve package-lock bütünlüğü.
12. V1 `?experience=v1` functional regression smoke.
13. Browser console errors; başarısız resource; duplicate ID; kırık aria ilişki.
14. `98_ACCEPTANCE_MATRIX.md` satırlarının her biri için pass/warning/fail ve kanıt.

## Hata düzeltme döngüsü

Her kanıtlı hata için:

1. Beklenen ve gerçek davranışı yaz.
2. En küçük sorumlu dosyayı belirle.
3. Yalnız o hatayı düzelt.
4. İlgili kontrolü ve build/parity'yi yeniden çalıştır.
5. Regresyon smoke yap.

Üç hedefli denemeden sonra aynı kritik hata sürerse dur; geniş refactor yapma.

## V2_VERIFICATION_REPORT.md

Şunları içersin:

- Verdict: `pass`, `pass_with_warnings` veya `fail`.
- Baseline ve doğrulanan dosya ağacı özeti.
- Build/parity sonuçları.
- Ana akış ve state transfer kanıtları.
- Viewport/a11y tablosu.
- Network/integration/security/synthetic sınır taraması.
- V1 preservation tablosu ve hashler.
- Acceptance matrix sonuçları.
- Yapılan hedefli patchler.
- Açık uyarılar ve V2 final paketine engel olup olmadıkları.

## Çıkış

- Kritik fail varsa task `in_progress` kalır, `phase_13: failed`; paketleme yapma.
- Yalnız kabul edilmiş warninglerle bütün kritik kontroller geçerse task `review`, `phase_13: passed_with_warnings` olabilir.
- Tam geçişte task `review`, `phase_13: passed`.

Raporla ve dur. Aşama 14'e geçme.
