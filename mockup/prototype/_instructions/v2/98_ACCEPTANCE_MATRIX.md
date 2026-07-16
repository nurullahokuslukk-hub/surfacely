# V2 kabul matrisi

Her aşama yalnız ilgili satırları kanıtlar. Aşama 13 tüm matrisi bağımsız olarak yeniden çalıştırır.

## Yönetişim ve baseline

- [ ] R2 baseline ZIP SHA-256: `5b5bffddef44eec5ce648f0a324b928c20defa963911c9bbd8fc3c4fcd472dcb`.
- [ ] V1 post-correction source-tree SHA-256 tarihsel kayıt olarak `34484bb511be91747ac8e59939ebb4de39f1891555212a15ee1d3c9ac21893eb`; üzerine yazılmadı.
- [ ] Root dosyaları tam olarak `AGENTS.md`, `INDEX.md`, `PROJECT_STATE.md`, `README.md`.
- [ ] V1 `BUILD_PLAN.md`, `PROTOTYPE_BUILD_REPORT.md`, V1 `99_STATE.md` ve tarihsel doğrulama kayıtları yeniden yazılmadı.
- [ ] `archive/` ve `mockup/fixtures/` değişmedi.
- [ ] V2 belgeleri ayrı `V2_*` dosyalarıdır.

## Teknik sınırlar

- [ ] `npm ci` temiz geçici kopyada başarılı.
- [ ] `npm run build` başarılı; TypeScript kontrolü geçiyor.
- [ ] Yeni dependency yok; package.json ve geçerli prototype lockfile değişmediyse hashleri korunuyor.
- [ ] Vite 8 major yükseltmesi yok.
- [ ] Runtime `fetch`/XHR/WebSocket 0; gerçek API/OAuth/auth/backend/database/payment/deployment/analytics yok.
- [ ] Secret, token, gerçek kişi verisi veya gerçek kullanıcı içeriği yok.

## Ana ürün akışı

- [ ] Site ana sayfası ürünün kime, hangi problemi, nasıl çözdüğünü anlaşılır anlatıyor.
- [ ] Site ekranında ürünün gerçek mock yüzeyleri, veri kartları ve sentetik tablolar görünüyor.
- [ ] Ana `Şimdi dene` CTA'sı hesap sormadan `TRY_INPUT` akışına gidiyor.
- [ ] Deneme akışı input → scope → simüle analiz → üç bulgu sonucuna tıklanabilir ilerliyor.
- [ ] İlk değer hesap gerektirmeden teslim ediliyor; en az bir finding detayına girilebiliyor.
- [ ] `Kaydet ve devam et` doğrudan workspace'e gidiyor; deneme state'i ve kararlar korunuyor.

## Workspace

- [ ] Sol rail sade; audit grubu açılıp kapanabilir ve klavyeyle çalışır.
- [ ] Overview, audits, findings, evidence, history ve data controls tıklanabilir.
- [ ] Findings ilk açılışta listedir; board'a ve geri listeye geçer.
- [ ] Görünüm geçişi seçimi, filtreyi ve karar state'ini kaybetmez.
- [ ] Finding detay/inspector observation→evidence→inference→recommendation→decision→outcome zincirini gösterir.
- [ ] Sağ inspector yalnız bağlam olduğunda görünür; küçük ekranda drawer/modal davranışına dönüşür.
- [ ] Terminal, sahte file tree veya chat-first ana deneyim yok.

## AI yardımcı

- [ ] Yalnız seçili finding/evidence bağlamında açılıyor.
- [ ] Sentetik/mock etiketi taşıyor.
- [ ] Her öneri ilgili kanıt kimliğini gösteriyor.
- [ ] Kullanıcı adına accept/edit/reject yapmıyor.
- [ ] Kanıt, metrik veya entegrasyon uydurmuyor.
- [ ] Gerçek model çağrısı veya network isteği yok.

## Veri ve iddia sınırları

- [ ] Her demo nesnesi `synthetic`, `source_type`, `not_real_user_data` metadata'sı taşıyor veya eşdeğer merkezi garantiye sahip.
- [ ] Bütün ekranlarda kalıcı sentetik prototip işareti var.
- [ ] Tek toplam skor, yüzdelik garanti veya sonuç garantisi yok.
- [ ] Outcome varsayılanı `not measured`; niteliksel etiketler illustrative.
- [ ] Fiyat, müşteri logosu, testimonial ve pazar metrikleri doğrulanmadıysa gösterilmiyor.
- [ ] Deep audit export-first; whole account/raw chats/password/API key/token hariç.

## TR/HI, responsive ve erişilebilirlik

- [ ] Türkçe varsayılan; yalnız `tr` ve `hi` destekleniyor.
- [ ] `node tools/check_locale_parity.mjs` missing=0, extra=0, empty/fallback=0.
- [ ] Her görünür ürün metni dictionary üzerinden geliyor; İngilizce yalnız açıkça kaynak kanıtı olarak `lang="en"` ile korunabilir.
- [ ] Dil değişiminde route, selected finding, kararlar, view mode ve export seçimi korunuyor.
- [ ] 1440, 1024, 768 ve 390 px genişliklerde belgesel yatay taşma yok.
- [ ] Veri tablosu zorunlu yatay kaydırma kullanıyorsa kendi etiketli bölgesi içinde kalıyor.
- [ ] Keyboard, focus-visible, dialog/drawer focus, Escape ve focus return çalışıyor.
- [ ] Reduced motion ayarı animasyonları kaldırıyor veya anlamlı biçimde kısaltıyor.
- [ ] Renk tek başına anlam taşımıyor; kontrast ve Devanagari kırpılması kontrol ediliyor.

## Paketleme

- [ ] `.DS_Store`, `__MACOSX`, `._*`, `.git`, `node_modules`, `dist` temiz ZIP'te yok.
- [ ] Root package.json/package-lock/.gitignore yok.
- [ ] `mockup/prototype/package-lock.json` var ve yalnız gerçek dependency değişikliği varsa kontrollü değişmiş.
- [ ] ZIP bütünlük testi geçiyor; gerçek dosya sayısı ve SHA-256 raporlanıyor.
