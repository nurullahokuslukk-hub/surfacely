---
id: OPS-CHG-20260715-001
title: "Surfacely V1 Final Remediation — Cursor Uygulama Talimatı"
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

# Surfacely V1 Final Remediation — Cursor Uygulama Talimatı

## 0. Dosyanın yeri ve çalışma modu

Bu dosyayı repo root'una koyma. Kesin hedef:

`workflows/change_requests/V1_REMEDIATION_CURSOR.md`

Cursor'da **Agent Mode** kullan. Bu dosyayı eksiksiz oku; sonra aşağıdaki sırayı aynen uygula. Yeni ürün kararı verme, kapsam genişletme ve V2 işine geçme.

Bu talimat, Founder'ın 2026-07-15 tarihinde genel olarak onayladığı V1 remediation kapsamını uygular. Listelenmeyen bir değişiklik gerektiğinde kendiliğinden karar verme; durma koşulunu uygula.

## 1. Amaç

Yalnızca şu V1 kapanış işlerini tamamla:

1. Stale `99_STATE.md` özetlerini düzelt.
2. Kabul edilen bağımsız V1 final auditini append-only doğrulama günlüğüne kaydet.
3. TASK-006'yı gerçek workflow sözleşmesindeki `completed` durumuna uzlaştır.
4. Türetilmiş `PROJECT_STATE.md` dosyasını güncel kaynaklardan yeniden üret.
5. English-only V1 referans kopyası ile uygulanmış TR/HI arayüz arasındaki documentation delta'yı doğru çerçevele.
6. Yalnız geçici/paketleme kirliliğini temizle.
7. Build, locale parity, root kuralı, korunan dosyalar ve temiz ZIP'i doğrula.
8. Tarihsel baseline hashlerini değiştirmeden ayrı post-remediation hashleri üret.

V1 ürün kodu, görsel tasarım ve kilitli ürün kararları değişmeyecek.

## 2. Önce okunacak gerçek dosyalar

Sırayla oku:

1. `AGENTS.md`
2. `PROJECT_STATE.md`
3. `docs/governance/STANDARD.md`
4. `docs/governance/RULES.md`
5. `docs/governance/FRONTMATTER_RULES.md`
6. `docs/workflows/WORKFLOW_OPERATIONS.md`
7. `docs/workflows/CHANGE_REQUESTS.md`
8. `docs/workflows/VERIFICATION_PROTOCOL.md`
9. `workflows/TASK_QUEUE.md`
10. `workflows/verification/VERIFICATION_LOG.md`
11. `mockup/prototype/_instructions/99_STATE.md`
12. `mockup/prototype/_instructions/90_SOURCE_MAP.md`
13. `mockup/prototype/BUILD_PLAN.md`
14. `mockup/prototype/PROTOTYPE_BUILD_REPORT.md`
15. `docs/experience/MOCKUP_SPEC.md`
16. `docs/experience/MOCKUP_COPY.md`
17. `docs/architecture/FILE_LOCATION_MAP.md`
18. `docs/workflows/CURSOR_MASTER_PROMPT.md` içindeki root teslim kuralı

Doğrulanmış task yaşam döngüsü:

`proposed → ready → in_progress → review → blocked|completed → archived`

TASK-006 için kullanılacak durum `completed` olacaktır. `frozen`, `ready_for_v2` veya başka bir task durumu uydurma. “V1 functional baseline” ifadesi task durumu değil, proje durumu metnidir.

## 3. Kesin root kuralı

Remediation sonunda repo root'unda dosya olarak yalnız şunlar bulunmalıdır:

- `README.md`
- `AGENTS.md`
- `PROJECT_STATE.md`
- `INDEX.md`

Root'a `.gitignore`, ZIP, hash sidecar, yeni Markdown, lockfile veya başka dosya ekleme.

Paket temizliği için yalnız:

- mevcut `mockup/prototype/.gitignore`,
- geçici dosya/dizin temizliği,
- ZIP dışlama kuralları

kullanılacaktır.

`V1_REMEDIATION_CURSOR.md` root'ta bulunuyorsa uygulamaya başlamadan önce `workflows/change_requests/` altına taşı. Hedef klasör yoksa dur; yeni mimari uydurma.

## 4. Değiştirilebilecek dosyalar

Yalnız şu yaşayan dosyalarda içerik değişikliği yapabilirsin:

- `workflows/change_requests/V1_REMEDIATION_CURSOR.md`
- `mockup/prototype/_instructions/99_STATE.md`
- `workflows/verification/VERIFICATION_LOG.md`
- `workflows/TASK_QUEUE.md`
- `PROJECT_STATE.md` — yalnız türetilmiş yeniden üretim adımı olarak
- `docs/experience/MOCKUP_SPEC.md`
- `docs/experience/MOCKUP_COPY.md`

Mevcut `mockup/prototype/.gitignore` zaten `node_modules`, `dist` ve `.DS_Store` girdilerini taşımalıdır. Bu girdileri doğrula; dosyayı gereksiz yere değiştirme. Girdilerden biri eksikse yalnız eksik olanı ekleyebilirsin.

## 5. Kesinlikle korunacaklar

Aşağıdakileri değiştirme, silme veya yeniden üretme:

- `README.md`
- `AGENTS.md`
- `INDEX.md`
- `docs/governance/DECISIONS.md`
- `docs/product/` altındaki bütün dosyalar
- `docs/data/` altındaki bütün dosyalar
- `mockup/fixtures/` altındaki bütün sentetik fixture belgeleri
- `archive/` altındaki bütün tarihsel kaynaklar
- `mockup/prototype/BUILD_PLAN.md`
- `mockup/prototype/PROTOTYPE_BUILD_REPORT.md`
- `mockup/prototype/package.json`
- `mockup/prototype/package-lock.json`
- `mockup/prototype/tsconfig.json`
- `mockup/prototype/vite.config.ts`
- `mockup/prototype/index.html`
- `mockup/prototype/src/` altındaki bütün ürün kaynakları
- `mockup/prototype/public/brand/` altındaki logo/favikon dosyaları
- `mockup/prototype/tools/` altındaki araçlar
- Aşama 1–7 tarihsel durumları; özellikle `phase_02` ve `phase_03: passed_with_warnings`
- Mevcut baseline ve logo hash değerleri

Özellikle `mockup/prototype/package-lock.json` dosyasını silme veya değiştirme. Beklenen SHA-256:

`5d2884be54a269cb28807be081e73b714ed741f677c9f69cc3af03cdbf6f9a4a`

Şunları yapma:

- Vite 8 major yükseltmesi
- `npm audit fix` veya `npm audit fix --force`
- Yeni dependency
- V1 ürün kodu ya da görsel tasarım değişikliği
- Gerçek auth/backend/API/OAuth/database/payment/deployment/analytics
- Lisansı doğrulanmamış font ekleme
- Kilitli karar veya ürün kapsamı değişikliği
- V2 talimat dosyaları veya V2 kodu oluşturma

## 6. Preflight ve çakışma kontrolü

Değişiklikten önce:

1. Repo root'unu doğrula.
2. Varsa Git durumunu kaydet.
3. İzinli hedef dosyalarda kullanıcıya ait açıklanmamış değişiklik varsa dur.
4. Korunan dosyaların başlangıç hashlerini kaydet.
5. `mockup/prototype/package-lock.json` hashini yukarıdaki değerle karşılaştır; farklıysa dur.
6. Orijinal post-phase-07 ZIP baseline hashini tarihsel referans olarak kullan; üzerine yazma:

   `2a88f94c36c1c3f291cf67d6a5f6b9f0d007f4150cfb1d9c1ca1bd1bc5d7b075`

Preflight sırasında dosya düzeltme; önce kanıtı tamamla.

## 7. Uygulanacak patchler

### 7.1 `99_STATE.md`

Dosya: `mockup/prototype/_instructions/99_STATE.md`

Yalnız şu güncel özetleri değiştir:

```diff
-packet_version: "1.0.0"
+packet_version: "1.0.1"

-current_phase: "06"
+current_phase: "07"

-  key_parity: "passed (phase_04: 103 keys each, 0 missing, 0 extra)"
+  key_parity: "passed (phase_06: 218 keys each, 0 missing, 0 extra, 0 empty/fallback)"
```

`primary_flow_hi` özetini, anlamı değiştirmeden şu güncel kanıtla değiştir:

`passed (M01→M11 fully localized in phase_06; 218/218 keys, 0 missing, 0 extra, 0 empty/fallback)`

`documentation_delta` girdisini şu anlamla güncelle:

`V1 MOCKUP_COPY.md remains an English reference input; V2 must establish a canonical tr/hi copy contract before V2 implementation.`

Şunları değiştirme:

- `phase_01`–`phase_07` sonuçları
- logo kaynak/final/favikon hashleri
- Aşama 4–6 tarihsel evidence blokları
- V1 warnings

### 7.2 Kabul edilen V1 final audit kaydı

Dosya: `workflows/verification/VERIFICATION_LOG.md`

- Eski kayıtları değiştirme; dosya append-only kalacak.
- Frontmatter `version` değerini `1.1.0` → `1.2.0` yap.
- `updated_at` değerini `2026-07-15` yap.
- Yeni kayıt ekle:

```yaml
verification_id: VER-20260715-001
scope:
  - "Post-phase-07 V1 independent final audit"
source_zip_sha256: "2a88f94c36c1c3f291cf67d6a5f6b9f0d007f4150cfb1d9c1ca1bd1bc5d7b075"
checks_failed: []
warnings:
  - "Vite/esbuild dev-server advisory preserved; no major upgrade"
  - "Hindi uses a local Devanagari system-font stack"
  - "Viewport evidence remains limited to the recorded V1 verification method"
  - "Governance state and packaging pollution require remediation"
  - "English reference copy versus tr/hi runtime documentation_delta remains explicit"
verdict: pass_with_warnings
notes: >
  Founder accepted the independent V1 final audit on 2026-07-15.
  V1 is frozen as the functional baseline, not accepted as the final visual design.
```

Bu aşamada post-remediation hash uydurma; `VER-20260715-002` yalnız bütün kontroller geçtikten sonra eklenecek.

### 7.3 TASK-006 kapanışı

Dosya: `workflows/TASK_QUEUE.md`

```diff
-version: "1.1.0"
+version: "1.1.1"

-updated_at: "2026-07-13"
+updated_at: "2026-07-15"

-| TASK-006 | Etkileşimli mockup üret | ready | Mockup Designer | TASK-005 | Review |
+| TASK-006 | Etkileşimli mockup üret | completed | Mockup Designer | TASK-005 | V1 final audit kabul edildi (2026-07-15) |
```

TASK-010 `blocked` kalmalı. TASK-006'nın tamamlanması production kod kapısını açmaz; TASK-009 ve Founder kapısı korunur.

### 7.4 `PROJECT_STATE.md` yeniden üretimi

`PROJECT_STATE.md`, `STANDARD.md` uyarınca türetilmiş görünümdür. Serbest bir metin düzenlemesi yapma. Önce `99_STATE.md`, `VERIFICATION_LOG.md` ve `TASK_QUEUE.md` güncellensin; sonra Verifier adımı olarak bu kaynaklardan deterministik biçimde yeniden üret.

Frontmatter:

```diff
-version: "1.2.1"
+version: "1.3.0"

-updated_at: "2026-07-13"
+updated_at: "2026-07-15"
```

Yeni durum metni şu gerçekleri açıkça taşımalı:

- Documentation Architecture V1 tamamlandı.
- TASK-006 etkileşimli sentetik prototip V1 tamamlandı.
- Kabul edilen V1 final audit sonucu `pass_with_warnings`.
- V1 functional baseline olarak donduruldu; final görsel tasarım olarak kabul edilmedi.
- Production ürünü yok; `mockup/prototype/` altında yerel ve tamamen sentetik çalışan prototip var.
- Gerçek auth/backend/API/OAuth/database/payment/deployment/analytics yok.
- Türkçe varsayılan + Hindi; son parity 218/218.
- TASK-006 `completed`; TASK-010 `blocked`.
- Sıradaki güvenli adım: bu remediation'ın post-verification/hash kapanışı, ardından yalnız V2 Markdown talimat paketinin hazırlanması.
- V2 kodu başlamadı.

Şu eski ifadeler güncel gerçek olarak kalmamalı:

- `Docs-first ürün tanımlama; kod yok.`
- `Çalışan ürün yok.` ifadesinin production/prototip ayrımı yapmayan hâli
- `Mockup henüz üretilmedi.`
- `TASK-006 ... ready`

Güncelleme günlüğündeki eski kayıtları silme. 2026-07-15 için yeni, kısa bir append-only kayıt ekle.

### 7.5 Documentation delta çerçevesi

Dosya: `docs/experience/MOCKUP_SPEC.md`

- `version: 1.1.0` → `1.2.0`
- `updated_at: 2026-07-15`
- Şu eski satırı kaldır:

  `İngilizce arayüz hedefi Hindistan stratejisiyle uyumludur; belge dili Türkçedir.`

- Yerine şu anlamı ekle:

  `V1 arayüz dilleri Türkçe (varsayılan) ve Hindi'dir. İngilizce kaynak kanıt temaları, marka adları ve F/EV kimlikleri çevrilmez.`

- Ayrıca `MOCKUP_COPY.md` dosyasının V1 için korunmuş özgün İngilizce referans girdisi olduğunu; uygulanmış TR/HI runtime metninin eşdeğer canonical yerelleştirme seti olmadığını belirt.

Dosya: `docs/experience/MOCKUP_COPY.md`

- İngilizce gövdeyi çevirmeden ve yeniden yazmadan koru.
- `version: 1.0.0` → `1.1.0`
- `updated_at: 2026-07-15`
- Başlığın altına yalnız şu kapsam notunu ekle:

```text
Kapsam notu: Bu belge V1 için korunmuş özgün İngilizce referans girdisidir.
Uygulanan V1 görünür metinleri src/i18n/tr.ts ve src/i18n/hi.ts içinde
218/218 eşitlikle bulunur. Bu dosya retroaktif olarak çevrilmeyecek;
V2 için ayrı canonical TR/HI copy contract oluşturulacaktır.
```

Bu değişiklik yeni ürün kararı değildir; `90_SOURCE_MAP.md` içindeki açık Founder TR/HI override'ını canonical dokümantasyonla hizalar.

## 8. Yalnız geçici içeriklerin temizlenmesi

### 8.1 Silinebilecekler

Yalnız aşağıdakileri temizleyebilirsin:

- Repo içindeki bütün `.DS_Store` dosyaları
- Repo içindeki bütün `__MACOSX/` metadata dizinleri
- `mockup/prototype/node_modules/`
- `mockup/prototype/dist/`
- Beklenmeyen kök `package-lock.json`, ancak yalnız aşağıdaki güvenlik kontrolü geçerse

Kök `package-lock.json` için beklenen tarihsel dosya:

- Boyut: 88 bayt
- SHA-256: `79b1525d6943e0a2e9eb88f14f35c67766596afbc945ee3f74da2453216115f0`
- Kök `package.json`: bulunmamalı

Kökte `package.json` varsa veya kök lockfile hash/biçimi beklenenden farklıysa lockfile'ı silme; dur ve raporla.

### 8.2 Silinmeyecekler

- `mockup/prototype/package-lock.json`
- `mockup/prototype/package.json`
- Herhangi bir `src/`, `public/brand/`, `tools/`, fixture, canonical belge veya archive içeriği
- Kullanıcıya ait açıklanmamış dosya

### 8.3 Root `.gitignore` yasağı

Root `.gitignore` oluşturma. Mevcut `mockup/prototype/.gitignore` ile çalış ve ZIP oluştururken aşağıdaki dışlamaları kullan:

- `.DS_Store`
- `__MACOSX/`
- `.git/`
- `node_modules/`
- `dist/`

## 9. Doğrulama

### 9.1 Root dosyaları

Repo root'unda bulunan dosya adlarını sırala. Beklenen küme tam olarak:

```text
AGENTS.md
INDEX.md
PROJECT_STATE.md
README.md
```

Fark varsa `pass` verme.

### 9.2 Korunan dosya diff/hash kontrolü

- `mockup/prototype/package.json` değişmemeli.
- `mockup/prototype/package-lock.json` SHA-256 değeri değişmemeli.
- `mockup/prototype/src/` altında değişiklik olmamalı.
- Logo kaynak/final/favikon hashleri değişmemeli.
- `BUILD_PLAN.md` ve `PROTOTYPE_BUILD_REPORT.md` değişmemeli.
- `DECISIONS.md`, `archive/` ve `mockup/fixtures/` değişmemeli.

Git varsa yalnız izinli dosyalar ve izinli geçici temizleme değişiklikleri görünmeli. İlgisiz kullanıcı değişikliklerini düzeltme veya geri alma.

### 9.3 Build ve locale parity — geçici kopyada

Temiz repo ağacını yeniden kirletmemek için build'i geçici bir kopyada çalıştır:

```bash
tmp_root="$(mktemp -d)"
rsync -a \
  --exclude '.git' \
  --exclude '.DS_Store' \
  --exclude '__MACOSX' \
  --exclude 'node_modules' \
  --exclude 'dist' \
  ./ "$tmp_root/surfacely/"

cd "$tmp_root/surfacely/mockup/prototype"
npm ci
npm run build
node tools/check_locale_parity.mjs
```

Beklenen:

- `npm ci`: dependency dosyalarını değiştirmeden tamamlanır.
- `npm run build`: exit 0; `tsc --noEmit` + Vite build geçer.
- Locale parity: `tr=218`, `hi=218`, missing=0, extra=0, empty/fallback=0.

`npm ci` veya build için Vite major upgrade yapma. Ağ/registry sorunu yüzünden doğrulama çalışmazsa sonucu uydurma; dur ve raporla.

Geçici doğrulama dizini repo değildir ve final ZIP'e eklenmez.

### 9.4 Stale metin ve kapsam taraması

Şunları doğrula:

- `99_STATE.md`: `current_phase: "07"` ve güncel 218/218 üst özeti.
- `TASK_QUEUE.md`: TASK-006 `completed`, TASK-010 `blocked`.
- `PROJECT_STATE.md`: “mockup henüz üretilmedi” yok; production/prototip ayrımı var.
- `MOCKUP_SPEC.md`: İngilizce UI hedefi yok; TR/HI gerçeği var.
- `MOCKUP_COPY.md`: İngilizce gövde korunmuş ve kapsam notu var.
- Gerçek auth/backend/API/OAuth/database/payment/deployment/analytics eklenmemiş.
- Sentetik veri ve “canlı platform bağlantısı yok” sınırı değişmemiş.

## 10. Post-remediation hashleri ve final doğrulama kaydı

### 10.1 Change request durumunu kapat

Bütün kontroller geçerse bu dosyanın frontmatter'ını en son aşamada şöyle güncelle:

- `version: "1.0.1"`
- `status: "completed"`
- `updated_at: "2026-07-15"`

Kontrollerden biri geçmezse `completed` yapma.

### 10.2 Normalize source-tree hash

Hashin kendi kaydını değiştirmesiyle döngü oluşmaması için normalize source-tree hash kapsamından yalnız şu dosyayı hariç tut:

`workflows/verification/VERIFICATION_LOG.md`

Ayrıca yalnız geçici/generated içerikleri hariç tut:

- `.git/`
- `.DS_Store`
- `__MACOSX/`
- `node_modules/`
- `dist/`

Yöntem: göreli POSIX dosya yoluna göre sırala; her dosya için `path + NUL + file_bytes + NUL` akışını SHA-256 ile hashle. Yöntemi doğrulama kaydına yaz.

### 10.3 `VER-20260715-002`

`workflows/verification/VERIFICATION_LOG.md` sonuna, eski kayıtları değiştirmeden ekle:

```yaml
verification_id: VER-20260715-002
scope:
  - "V1 governance and clean-package remediation"
baseline_ref: VER-20260715-001
post_remediation_source_tree_sha256: "GERCEK_HESAPLANAN_DEGER"
hash_scope_exclusions:
  - "workflows/verification/VERIFICATION_LOG.md"
  - ".git/.DS_Store/__MACOSX/node_modules/dist"
checks_passed:
  - "Root contains exactly README.md, AGENTS.md, PROJECT_STATE.md and INDEX.md"
  - "TASK-006 completed; TASK-010 remains blocked"
  - "PROJECT_STATE regenerated from current verified sources"
  - "TR/HI documentation delta correctly framed"
  - "Temporary packaging pollution removed"
  - "Build and 218/218 locale parity passed in a temporary copy"
checks_failed: []
warnings:
  - "Vite/esbuild advisory preserved; no major upgrade"
  - "Hindi system-font fallback risk preserved"
  - "Historical V1 viewport limitation preserved"
verdict: pass_with_warnings
```

Gerçek hash hesaplanmadan placeholder bırakma. Kontrol başarısızsa bu başarı kaydını ekleme.

### 10.4 Temiz ZIP

Final repo değişiklikleri ve `VER-20260715-002` tamamlandıktan sonra ZIP'i repo root'unun dışında oluştur.

Önerilen çıktı:

`../surfacely_v1_post_remediation.zip`

ZIP'e şunları alma:

- `.git/`
- `.DS_Store`
- `__MACOSX/`
- `node_modules/`
- `dist/`

macOS için `COPYFILE_DISABLE=1` kullan. ZIP dışlamalarını ayrıca açıkça ver; yalnız ortam değişkenine güvenme.

ZIP'i şu kapılarla doğrula:

1. Bütünlük testi geçiyor.
2. Yasaklı metadata/generated yolları sıfır.
3. ZIP içindeki repo root'unda yalnız dört zorunlu dosya var.
4. `mockup/prototype/package-lock.json` mevcut ve hash aynı.
5. Kök `package-lock.json` yok.

Final ZIP SHA-256 değerini hesapla. Bu değer repo içine geri yazılmayacak; aksi hâlde ZIP hash döngüsü oluşur. Şu iki yerde raporla:

- Cursor final mesajı
- İsteğe bağlı `../surfacely_v1_post_remediation.zip.sha256` sidecar'ı; repo dışında

Tarihsel baseline hashlerini hiçbir dosyada değiştirme.

## 11. Korunacak V1 uyarıları

Remediation başarılı olsa bile final verdict `pass_with_warnings` kalabilir. Şunları kapatılmış gibi gösterme:

1. Vite/esbuild dev-server advisory.
2. Hindi'nin bundle edilmemiş sistem Devanagari fontlarına dayanması.
3. V1 viewport doğrulamasının kayıtlı yöntem sınırı.
4. `phase_02` ve `phase_03` tarihsel `passed_with_warnings` durumları.
5. V1 English reference copy'nin retroaktif çevrilmemesi; tam canonical TR/HI copy contract'ın V2 işi olması.

## 12. Durma koşulları

Aşağıdakilerden biri olursa doğaçlama düzeltme yapmadan dur:

- Root kuralını uygulamak `.gitignore` veya başka yeni root dosyası gerektiriyorsa.
- Kök `package-lock.json` beklenen 88 bayt/known hash dosyası değilse veya kök `package.json` varsa.
- `mockup/prototype/package-lock.json` yoksa veya beklenen hash farklıysa.
- Korunan/canonical dosyalarda açıklanmamış kullanıcı değişikliği varsa.
- Remediation için `DECISIONS.md`, tez, pazar, ICP, ürün kapsamı veya V1 ürün kodu değişikliği gerekiyorsa.
- Gerçek entegrasyon, dependency yükseltmesi veya lisanssız font ihtiyacı ortaya çıkarsa.
- Build veya locale parity başarısız olursa.
- Tarihsel baseline/hash kaydını değiştirmek gerekirse.
- Silinecek bir içeriğin yalnız geçici/generated olduğundan emin değilsen.
- Root dışındaki kullanıcı dosyalarını veya unrelated değişiklikleri geri almak gerekirse.
- V2 talimatı ya da V2 kodu oluşturma ihtiyacı doğarsa.

Durduğunda:

- Başarısızlığı gizleme.
- Yeni status uydurma.
- Destructive reset/checkout yapma.
- Tamamlanmamış change request'i `completed` yapma.
- Kanıt, etkilenen dosyalar ve önerilen bir sonraki güvenli adımla rapor ver.

## 13. Final rapor formatı

Cursor final mesajı yalnız şu başlıkları içersin:

1. **Verdict:** `pass_with_warnings` veya `fail`
2. **Değiştirilen dosyalar**
3. **Silinen geçici içerikler**
4. **Korunan dosyalar ve hashler**
5. **Root doğrulaması**
6. **Build ve TR/HI parity sonucu**
7. **Post-remediation source-tree SHA-256**
8. **Temiz ZIP yolu ve SHA-256**
9. **Açık bırakılan V1 uyarıları**
10. **Durma koşulu oluştuysa kanıtı**

Sonraki adıma kendiliğinden geçme. V2 Markdown paketi veya V2 kodu oluşturma; kullanıcıya dön ve bekle.
