# Aşama 14 — V2 kapanışı, kontrollü state güncellemesi ve temiz ZIP

## Amaç

Bağımsız verification geçtikten sonra V2 full mockup'ını raporla, ayrı V2 hashleri üret, append-only doğrulama kaydını ekle, gerçek workflow durumlarını kapat ve temiz teslim ZIP'i oluştur.

## Giriş koşulu

- `phase_13` `passed` veya Founder'ın açıkça kabul ettiği `passed_with_warnings`.
- `V2_VERIFICATION_REPORT.md` mevcut ve verdict'i fail değil.
- Gerçek V2 task satırı `review`.
- Mevcut kullanıcı mesajı yalnız Aşama 14 final kapanışına açık izin veriyor.

Koşul yoksa hiçbir status'u `completed` yapma; ZIP oluşturma; dur.

## İzin verilen final değişiklikleri

- Oluştur: `mockup/prototype/V2_BUILD_REPORT.md`.
- Güncelle: V2 `99_STATE.md`.
- Append-only ekle: `workflows/verification/VERIFICATION_LOG.md`.
- Güncelle: gerçek V2 task satırı `review → completed`, patch sürüm ve tarih.
- Güncelle: `workflows/change_requests/V2_EXPERIENCE_CURSOR.md` status `completed`, patch sürüm ve tarih.
- Yeniden üret: `PROJECT_STATE.md`, yalnız gerçek task/state/verification kaynaklarından türetilmiş kısa güncel görünüm olarak.

`DECISIONS.md`, `INDEX.md`, V1 rapor/state belgeleri, archive ve fixtures değişmez. PROJECT_STATE güncellemesi yeni ürün kararı ekleyemez; yalnız V2 mockup gerçekliğini ve production kapılarının hâlâ kapalı olduğunu yansıtır.

## Kapanış sırası

1. Korunan dosya/hash/root kontrollerini tekrar çalıştır.
2. V2 task'ını `completed` yap; TASK-010 `blocked` kalır.
3. Change request'i yalnız patch+verification kanıtı varsa `completed` yap.
4. PROJECT_STATE'i deterministik yeniden üret:
   - V2 full sentetik mockup tamamlandı/verdict.
   - Gerçek auth/backend/API/OAuth/database/payment/deployment/analytics hâlâ yok.
   - TR/HI güncel parity sayısı.
   - V1 functional baseline tarihsel olarak korunuyor.
   - Sıradaki adım Founder ürün/UX değerlendirmesi; production kod kapısı açılmaz.
   - Güncelleme günlüğüne tek yeni kapanış satırı; eski satırları silme.
5. V2 product-source hashini hesapla.
6. `VERIFICATION_LOG.md` ve `V2_BUILD_REPORT.md` hariç post-V2 source-tree hashini hesapla.
7. `V2_BUILD_REPORT.md` yaz.
8. Gerçek mevcut verification ID'lerini oku; çakışmayan bir sonraki ID ile `VERIFICATION_LOG.md` sonuna tek kayıt append et. Eski kaydı düzenleme/taşıma.
9. V2 `99_STATE.md` phase_14/final verification alanlarını güncelle.
10. Repo dışında temiz ZIP oluştur ve doğrula.

## Hash kuralları

Tarihsel V1 hashlerini değiştirme. Ayrı alanlar üret:

- `v2_product_source_sha256`: `mockup/prototype/src/`, ilgili `public/` assetleri ve build config/package manifestlerinin göreli POSIX path + NUL + bytes + NUL sıralı SHA-256 toplamı; `node_modules`/`dist` hariç.
- `post_v2_source_tree_sha256`: bütün repo gerçek dosyaları; `.git`, `.DS_Store`, `__MACOSX`, `._*`, `node_modules`, `dist`, `workflows/verification/VERIFICATION_LOG.md` ve `mockup/prototype/V2_BUILD_REPORT.md` hariç; aynı sıralı yöntem.

Hariç tutulanları raporda açıkça yaz. Hash hesaplandıktan sonra hash kapsamındaki dosyaları değiştirme; değişirse yeniden hesapla.

## V2_BUILD_REPORT.md

- Verdict.
- Uygulanan Aşama 01–14 özeti.
- Ekran/route ve ana akış.
- Founder seçimlerinin gerçekleşme tablosu.
- Build/parity/viewport/a11y/network sonuçları.
- V1 koruma hashleri.
- Yeni V2 product/tree hashleri ve yöntem.
- Açık warningler.
- Gerçek task/change request durumu.
- ZIP'in repo dışında üretileceği ve ZIP hashinin sidecar/final Cursor çıktısında raporlanacağı notu. ZIP hashini ZIP içindeki rapora sonradan yazıp circular artifact oluşturma.

## Doğrulama ve temiz ZIP

ZIP'i repo root'unun dışında üret. İsim önerisi:

`surfacely_experience_v2_mockup.zip`

Hariç tut:

- `.git/`
- `.DS_Store`
- `__MACOSX/`
- `._*`
- `node_modules/`
- `dist/`

`mockup/prototype/package-lock.json` mutlaka dâhil; root package-lock/package.json/.gitignore yok.

Doğrula:

- ZIP bütünlük testi exit 0.
- Yasaklı girdi sayıları 0.
- ZIP root'unda yalnız dört `.md` dosya.
- Gerçek dosya sayısı raporlandı.
- Prototype lockfile mevcut ve beklenen/raporlanan hashte.
- SHA-256 ve `.sha256` sidecar repo dışında.

## Final verdict ve durma

- Bütün kritik kapılar geçerse `pass` veya yalnız açıkça listelenmiş non-blocking warninglerle `pass_with_warnings`.
- Task/change request `completed`, V2 `phase_14` passed, PROJECT_STATE güncel.
- Herhangi bir kritik failde status kapatma ve final ZIP yok.

Final çıktıda değişen/oluşan dosyalar, build/parity, V1 koruma, V2 hashleri, ZIP yolu/hash, warningler ve durma koşulunu raporla. **Yeni V3, production kodu, gerçek entegrasyon veya deployment'a geçme. Dur.**
