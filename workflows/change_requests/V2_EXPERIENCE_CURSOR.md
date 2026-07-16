---
id: OPS-CHG-20260715-002
title: "Surfacely Experience V2 — Modüler Full Mockup Talimatı"
project: "Surfacely"
document_type: "change_request_instruction"
version: "1.0.1"
status: "completed"
language: "tr"
owner: "Orchestrator"
created_at: "2026-07-15"
updated_at: "2026-07-15"
depends_on: ["GOV-STATE-001", "OPS-TASK-001", "OPS-WF-001", "OPS-VER-001"]
---

# Surfacely Experience V2 — modüler full mockup talimatı

## Amaç

Kabul edilmiş V1 functional baseline'dan, pazarlama sitesi ile başlayan ve hesapsız ilk değeri mock hesap geçişi üzerinden IDE benzeri workspace'e taşıyan **full tıklanabilir Surfacely Experience V2 mockup'ı** üretmek.

Bu change request'in varlığı uygulama izni değildir. Aşama 01 ve 02 plan/doğrulama olarak yürütülür. Founder, Aşama 02 çıktısını ayrıca kabul etmeden Aşama 03 yönetişim kapısı uygulanmaz; gerçek V2 görevi `ready` olmadan Aşama 04+ ürün kodu uygulanmaz.

## Founder tarafından seçilen kapsam

- Findings: liste varsayılan + board geçişi.
- Navigasyon: sade sol menü + açılabilir audit grubu.
- Dil: Türkçe + Hindi tam eşitlik.
- AI: bağlamsal, tamamen sentetik yardımcı mockup'ı.
- Görsel yön: etkileyici, renkli ve veri açısından zengin; MobileAction hissinden ilham alabilir ancak özgün Surfacely tasarımı olmalıdır.
- Ana akış: marketing → no-account try → first value → mock create/login → workspace.

## Target files

Planlama aşaması yalnız şunları oluşturabilir:

- `mockup/prototype/V2_BUILD_PLAN.md`
- `mockup/prototype/V2_SCREEN_MAP.md`
- `mockup/prototype/V2_COPY_CONTRACT.md`
- `mockup/prototype/_instructions/v2/99_STATE.md` güncellemesi

Founder Aşama 03 yönetişim kapısını onayladıktan sonra Aşama 04+ değişiklik alanı:

- `mockup/prototype/src/`
- `mockup/prototype/README.md`
- gerekliyse `mockup/prototype/index.html`
- `mockup/prototype/V2_*` plan/rapor belgeleri
- V2 `99_STATE.md`

Final kapanışta ve yalnız Aşama 13 verification geçtikten sonra kontrollü değişiklik alanı:

- `workflows/TASK_QUEUE.md` — gerçek V2 görevinin izinli yaşam döngüsü
- `workflows/verification/VERIFICATION_LOG.md` — yalnız append-only final kayıt
- `PROJECT_STATE.md` — gerçek kaynaklardan deterministik türetilmiş güncel görünüm
- `workflows/change_requests/V2_EXPERIENCE_CURSOR.md` — doğrulanmış kapanış status/sürümü

Varsayılan olarak `package.json` ve `package-lock.json` değişmez. Yeni dependency gerekli görülürse uygulama yapmadan önce gerekçe, risk ve alternatifi raporla; dur.

## Korunan dosyalar

- Root dört dosya ve bütün canonical docs, ayrı insan onayı olmadan değiştirilmez.
- `archive/`, `mockup/fixtures/`, V1 `_instructions/`, V1 `BUILD_PLAN.md`, V1 `PROTOTYPE_BUILD_REPORT.md` değiştirilmez.
- Tarihsel baseline hashleri korunur; V2 sonunda ayrı V2 source-tree/ZIP hashleri eklenir.
- Geçerli `mockup/prototype/package-lock.json`, marka kaynak/final dosyaları ve favicon gereksiz yere değiştirilmez.
- `workflows/TASK_QUEUE.md`, gerçek bir task kaydı ve Founder onayı olmadan değiştirilmez. V2 için yeni task ID veya durum uydurulmaz.

## Risk

`medium`: geniş UI değişimi, state migrasyonu ve responsive workspace düzeni vardır; ancak tamamen yerel ve geri alınabilir mockup kapsamındadır.

## Reversibility

`true`: V1 R2 ZIP ve tarihsel hashler geri dönüş baseline'ıdır. Her aşama küçük patch ve ayrı gate ile ilerler.

## Validation plan

- Her görünür aşamada `npm run build`.
- Her copy değişiminde `node tools/check_locale_parity.mjs`.
- Ana akışın TR ve HI tıklanabilir doğrulaması.
- 1440/1024/768/390 responsive ve keyboard/focus/reduced-motion kontrolü.
- Runtime network kaynağı kontrolü ve kaynak kod entegrasyon taraması.
- V1 koruma hashleri, root kuralı ve temiz ZIP doğrulaması.
- Tam matris: `mockup/prototype/_instructions/v2/98_ACCEPTANCE_MATRIX.md`.

## Rollback plan

Başarısız aşamada sonraki aşamaya geçme. Yalnız o aşamanın patch'ini geri al veya düzelt; V1 tarihsel dosyalarına dokunma. Baseline'a tam dönüş gerekirse doğrulanmış R2 ZIP'i yeniden aç ve V2 talimat/çıktılarını ayrı sakla.

## Durma koşulları

Aşağıdakilerden biri oluşursa değişiklik yapmayı bırak ve raporla:

- Aşama giriş koşulu sağlanmıyor.
- Founder'ın açık plan/onay mesajı olmadan Aşama 03 veya sonrasında ilerlenmesi isteniyor.
- Canonical kararlarla seçilmiş Founder kararları çelişiyor.
- Gerçek entegrasyon, yeni veri amacı, secret veya production altyapısı gerekiyor.
- Yeni dependency veya Vite major yükseltmesi zorunlu görünüyor.
- V1 korunan hash/dosyalar beklenmedik biçimde değişmiş.
- Root kuralını bozmak gerekiyor.
- TR/HI eşitliği, build veya kritik ana akış geçmiyor.
- Sentetik veri gerçek kullanıcı/veri iddiasıyla karışıyor.

## Uygulama biçimi

Kesin aşama sırası ve kısa Cursor promptu için `mockup/prototype/_instructions/v2/00_START_HERE.md` dosyasını izle. Tek sohbet içinde iki aşama çalıştırma.
