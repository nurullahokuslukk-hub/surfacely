---
id: GOV-STD-001
title: "Surfacely Dokümantasyon ve Yönetişim Standardı"
project: "Surfacely"
document_type: "governance_standard"
version: "1.1.0"
status: "approved_initial"
owner: "Nurullah Okuşluk"
created_at: "2026-07-13"
updated_at: "2026-07-13"
last_reviewed_at: "2026-07-13"
review_cycle_days: 30
language: "tr"
generated: false
source_of_truth_for:
  - "documentation.rules"
  - "frontmatter.schema"
  - "evidence.policy"
  - "document.lifecycle"
depends_on: []
decision_refs:
  - DEC-2026-007
---

# Surfacely Dokümantasyon ve Yönetişim Standardı

## 1. Amaç

Bu dosya, Surfacely projesinde insanlar, Cursor ajanları ve diğer LLM'ler tarafından oluşturulan tüm Markdown belgelerinin nasıl yazılacağını, doğrulanacağını, güncelleneceğini ve birbirine bağlanacağını tanımlar.

Hedefler:

- Bir gerçeğin yalnızca tek bir kanonik dosyada yaşaması.
- Eski ve yeni kararların birbirine karışmasını önlemek.
- Araştırma bulgusu, kurucu kararı, varsayım ve öneriyi ayırmak.
- Aylar süren geliştirmede LLM bağlam kaybını azaltmak.
- Türetilmiş durum dosyalarını kaynak belgelerden yeniden üretilebilir hâle getirmek.
- Halüsinasyonları kaynak ve güven sınıflarıyla görünür kılmak.

## 2. Normatif terimler

Bu belgede:

- **ZORUNLU:** İhlal edilemez kuraldır.
- **YASAK:** Uygulanmaması gereken davranıştır.
- **ÖNERİLEN:** Güçlü varsayılan uygulamadır; sapma gerekçelendirilmelidir.
- **KANONİK:** İlgili gerçeğin tek yetkili kaynağıdır.
- **TÜRETİLMİŞ:** Kanonik kaynaklardan otomatik oluşturulan ve elle değiştirilmeyen dosyadır.

## 3. Kaynak hiyerarşisi

Çelişki hâlinde aşağıdaki sıra uygulanır:

1. Kullanıcının/kurucunun en son açık kararı.
2. `DECISIONS.md` içindeki yürürlükteki ve onaylanmış karar.
3. `status: approved` olan kanonik kaynak dosyası.
4. Doğrulanmış birincil araştırma kaynağı.
5. Proje içindeki eski araştırma ve strateji belgeleri.
6. LLM önerileri ve çıkarımları.

Alt seviyedeki kaynak, üst seviyedeki kaynağı sessizce değiştiremez.

## 4. Belge sınıfları

| Sınıf | Örnek | Güncelleme yöntemi |
|---|---|---|
| Kanonik kaynak | `THESIS.md`, `PRODUCT.md`, `INDIA_STRATEGY.md` | İnceleme ve gerekiyorsa kurucu onayı |
| Append-only kayıt | `DECISIONS.md`, `CHANGELOG.md`, `RESEARCH_REGISTER.md` | Eski kayıt değiştirilmez; yeni kayıt eklenir |
| Türetilmiş görünüm | `INDEX.md`, `PROJECT_STATE.md`, `TRACEABILITY.md` | Otomatik üretilir; elle düzenlenmez |
| Geçici çalışma | `FOCUS.md` (gelecek/planlanan), çalışma talepleri | Güncel görev için düzenlenebilir; geçmiş Git'te kalır |
| Arşiv | Eski DriftGuard belgeleri | Değiştirilmez; kanonik gerçek sayılmaz |

## 5. Dosya sahipliği

Her kanonik gerçek yalnızca bir dosyada tanımlanmalıdır. Başka dosyalar aynı değeri tekrar yazmak yerine kaynak dosyaya veya karar kimliğine referans vermelidir.

Örnek sahiplik:

| Gerçek | Kanonik sahibi |
|---|---|
| Kalıcı problem tezi | `THESIS.md` |
| Birincil pazar | `INDIA_STRATEGY.md` |
| Hedef kullanıcı | `ICP.md` |
| Ürün kapsamı | `PRODUCT.md` |
| MVP sınırı | `MVP_SCOPE.md` |
| Ücretsiz plan | `FREE_TIER.md` |
| Veri sınıfları | `DATA_MODEL.md` |
| Veri işleme ve paylaşım sınırları | `DATA_GOVERNANCE.md` |
| Agent yetkileri | `AGENTS.md` |
| Belge kuralları | `STANDARD.md` |
| Karar geçmişi | `DECISIONS.md` |

## 6. Zorunlu frontmatter

Tüm yaşayan kanonik Markdown belgeleri aşağıdaki **kompakt çekirdek** şemayı ZORUNLU olarak içerir. Bu şema tekil normatif standarttır ve `FRONTMATTER_RULES.md` (GOV-FM-001) ile aynıdır:

```yaml
---
id: PROD-001
title: "Belge Başlığı"
project: "Surfacely"
document_type: "product"
version: "1.0.0"
status: "draft"
language: "tr"
owner: "Nurullah Okuşluk"
created_at: "YYYY-MM-DD"
updated_at: "YYYY-MM-DD"
depends_on: []
---
```

### 6.0 Genişletilmiş isteğe bağlı alanlar

Aşağıdaki alanlar belge sınıfına göre **isteğe bağlıdır**; yalnız o belge için anlamlıysa eklenir ve uydurulmaz:

- `last_reviewed_at`, `review_cycle_days` — periyodik gözden geçirilen yönetişim belgeleri.
- `generated` — türetilmiş görünüm dosyaları.
- `source_of_truth_for` — bir gerçeğin kanonik sahibi olan belgeler.
- `decision_refs`, `research_refs` — karar veya araştırma kaydına bağlanan belgeler.
- `supersedes` — önceki bir belgeyi değiştiren belgeler.
- `append_only` — yalnız ekleme yapılan kayıt defterleri (`DECISIONS.md` gibi).

Legacy/arşiv belgelerinin eski frontmatter'ı arşivleme sırasında yeniden yazılmaz; bu belgeler kompakt çekirdek zorunluluğunun dışındadır.

### 6.1 Durum değerleri

İzin verilen `status` değerleri:

- `draft`: Henüz onaylanmamış çalışma.
- `in_review`: İnceleniyor.
- `approved`: Yürürlükteki kanonik belge.
- `approved_initial`: İlk yönetişim sürümü; proje geliştikçe tekrar incelenecek.
- `locked`: Agent tarafından doğrudan değiştirilemez.
- `superseded`: Yeni belge veya kararla değiştirilmiş.
- `archived`: Yalnızca tarihsel kayıt.

### 6.2 Sürümleme

- Büyük kapsam veya sahiplik değişikliği: major sürüm (`2.0.0`).
- Yeni bölüm veya anlamlı kural: minor sürüm (`1.1.0`).
- Yazım, bağlantı veya anlamı değiştirmeyen düzeltme: patch (`1.0.1`).

## 7. İddia ve kanıt politikası

Her önemli iddia aşağıdaki sınıflardan biriyle değerlendirilmelidir:

| Sınıf | Anlam | Kullanım |
|---|---|---|
| `founder_decision` | Kurucu tarafından açıkça seçilmiş yön | Karar kimliği gerekir |
| `verified_fact` | Birincil veya güvenilir kaynakla doğrulanmış gerçek | Kaynak gerekir |
| `research_finding` | Araştırma sonucunda bulunan ancak kapsamı sınırlı bulgu | Araştırma kimliği ve güven notu gerekir |
| `working_hypothesis` | Test edilmesi gereken ürün/pazar varsayımı | Doğrulama planı gerekir |
| `inference` | Mevcut verilerden yapılan yorum | Açıkça çıkarım olarak etiketlenir |
| `unknown` | Henüz bilinmeyen alan | Uydurulmaz; açık soru olarak kaydedilir |

### 7.1 Sayısal iddialar

- Kaynaksız pazar büyüklüğü, kullanıcı sayısı, büyüme oranı, dönüşüm oranı veya değerleme yazılması YASAKTIR.
- Deep research çıktısındaki rakam, özgün kaynağı açılmadan `verified_fact` olamaz.
- Eksik araştırma dosyasından aktarılan sayı `unverified_secondary_claim` olarak işaretlenmelidir.
- Sunumda kullanılacak her kritik sayı bağımsız olarak yeniden doğrulanmalıdır.

### 7.2 Gelecek tahminleri

- Geleceğe yönelik pazar veya kullanıcı tahmini gerçek gibi yazılamaz.
- Tahmin; kaynak, zaman aralığı, yöntem ve belirsizlik notuyla kaydedilmelidir.

## 8. Karar politikası

- Tez, proje adı, birincil pazar, ürün kapsamı, veri paylaşımı ve partnerlik amacı gibi yüksek etkili alanlar yalnızca kurucu onayıyla değişebilir.
- Agent yeni karar önerisi oluşturabilir ancak kararı yürürlüğe koyamaz.
- Eski karar silinmez. Yeni karar `supersedes` alanıyla eskisini değiştirir.
- Kurucu kararının gerekçesi bilinmiyorsa agent gerekçe uyduramaz; `rationale_status: undocumented` kullanılır.
- Araştırma bulgusu, tek başına kurucu kararını otomatik değiştirmez.

## 9. Araştırma politikası

Her araştırma kaydı şu alanları içermelidir:

- Araştırma sorusu
- Kapsam ve tarih aralığı
- Kullanılan kaynaklar
- Birincil/ikincil kaynak ayrımı
- Ana bulgular
- Karşıt kanıtlar
- Güven seviyesi
- Doğrulanmamış iddialar
- Etkilediği kararlar
- Tekrar doğrulama tarihi

Eksik araştırma belgeleri varmış gibi kullanılamaz. Proje kaynaklarında adı geçen ancak mevcut olmayan `research_02` ve `research_03`, dosyaları bulunana veya araştırma yeniden yapılana kadar kanıt kabul edilmez.

## 10. Türetilmiş dosyalar

Türetilmiş görünüm dosyaları elle serbest düzenlenmez; yalnız yol/ağaç gerçeğiyle hizalanır.

**Mevcut türetilmiş dosyalar (repo kökünde):**

- `INDEX.md` — kök. Dosya kataloğu, kimlik, durum, sahiplik ve bağımlılıklar.
- `PROJECT_STATE.md` — kök. Yalnızca güncel ve yürürlükteki durum.

**Gelecek/generated candidate (henüz oluşturulmadı; mevcutmuş gibi kullanılmaz):**

- `TRACEABILITY.md` — Tez → karar → araştırma → özellik → mockup/test ilişkisi.
- `OPEN_LOOPS.md` — Açık kararlar, varsayımlar, engeller ve süresi geçen incelemeler.
- `CONTEXT_PACK.md` — Aktif görev için gereken sınırlı bağlam.

Bu üç dosya için kesin klasör (ör. olası bir `docs/generated/`) oluşturma kararı henüz verilmemiştir; bu görevde oluşturulmaz.

## 11. Dynamic workflow

### 11.1 Agent başlangıcı

Agent:

1. `AGENTS.md` dosyasını okur.
2. `workflows/TASK_QUEUE.md` içindeki aktif/`ready` görevi okur.
3. `PROJECT_STATE.md`, `OPEN_QUESTIONS.md` ve görev bağlam paketini okur.
4. Yalnızca görevi etkileyen kanonik dosyaları açar.
5. Değiştireceği gerçeklerin sahiplerini belirler.

Not: `FOCUS.md` gelecekte planlanan isteğe bağlı bir geçici çalışma dosyasıdır; başlangıç için zorunlu değildir ve henüz mevcut değildir.

### 11.2 Değişiklik öncesi

- Kilitli alan kontrol edilir.
- Karar gerekip gerekmediği belirlenir.
- Kullanılan kaynaklar listelenir.
- Etkilenecek belgeler belirtilir.
- Geri alınabilir bir değişiklik planı hazırlanır.

### 11.3 Değişiklik sonrası

Sistem şunları doğrulamalıdır:

- Frontmatter şema uyumu
- Benzersiz belge kimlikleri
- Geçerli karar ve araştırma referansları
- Kırık bağlantılar
- Çift source-of-truth tanımları
- Kilitli kararla çelişki
- Kaynaksız sayısal iddialar
- Elle değiştirilmiş türetilmiş dosyalar
- Güncelliğini yitirmiş belgeler

Doğrulama geçerse türetilmiş dosyalar yeniden oluşturulur. Başarısızsa değişiklik birleştirilmez.

## 12. Agent yazım sınırları

- Agent bütün repository'yi gereksiz yere okuyamaz; görev bağlamı kullanılmalıdır.
- Agent araştırma sonucunu otomatik olarak ürün kararı yapamaz.
- Agent kurucu onayı gerektiren alanları sessizce değiştiremez.
- Agent ham sohbet, kaynak kod, API anahtarı veya kişisel veriyi belge içine kopyalayamaz.
- Agent rakip, API veya platform yeteneği uyduramaz.
- Agent belirsizliği gizleyemez; `unknown` veya `working_hypothesis` kullanmalıdır.

## 13. Gizlilik ve veri minimizasyonu

- Yalnızca ürünün sunduğu fayda için gerekli veri toplanmalıdır.
- Builder sohbetleri zorunlu ücretsiz-plan girdisi değildir.
- Ham sohbet verisi, ayrı izin ve açık saklama politikası olmadan kalıcılaştırılamaz.
- Sağlayıcı destekliyorsa ham API anahtarı yerine read-only OAuth tercih edilir.
- Kullanıcı yalnızca analiz edilecek projeyi seçebilmelidir; tüm hesap geçmişi varsayılan olarak alınamaz.
- MobileAction veya başka partnerlerle ham prompt, bireysel trajectory, PII, secret veya kaynak kod paylaşılması yasaktır.

## 14. İsimlendirme ve biçim

- Dosya adları İngilizce ve `UPPER_SNAKE_CASE.md` biçiminde olmalıdır.
- Ana içerik dili Türkçedir; teknik İngilizce terimler gerektiğinde parantezle açıklanır.
- Tarihler ISO 8601 (`YYYY-MM-DD`) biçiminde yazılır.
- Karar kimlikleri `DEC-YYYY-NNN` biçimindedir.
- Araştırma kimlikleri `RES-TOPIC-NNN` biçimindedir.
- Belge kimlikleri kategori önekiyle benzersiz olmalıdır: `GOV`, `THS`, `STR`, `ICP`, `PROD`, `DATA`, `SYS`, `PART`.

## 15. Onay matrisi

| Değişiklik | Agent önerisi | Verifier | Kurucu onayı |
|---|---:|---:|---:|
| Yazım/biçim düzeltmesi | Evet | Evet | Hayır |
| Yeni araştırma kaydı | Evet | Evet | Hayır |
| Çalışma varsayımı ekleme | Evet | Evet | Hayır |
| Ürün özelliği önerme | Evet | Evet | Onaylanırsa yürürlük |
| Tez/pazar/ICP değiştirme | Yalnız proposal | Evet | Zorunlu |
| Veri paylaşım sınırı değiştirme | Yalnız proposal | Evet | Zorunlu |
| Partnerlik amacı değiştirme | Yalnız proposal | Evet | Zorunlu |
| Türetilmiş dosyayı elle değiştirme | Hayır | Reddedilir | Uygulanamaz |

## 16. Bu sürümde bilinçli olarak kapsam dışı bırakılanlar

- Gerçek agent Python servisleri
- Orchestrator/scheduler uygulama kodu
- CI/CD deployment altyapısı
- Kubernetes/Terraform
- Üretim ortamı sır yönetimi
- App Store/Google Play entegrasyon uygulaması
- Builder sohbet geçmişi API uygulaması

Bu alanlar, ürün ve veri kapsamı onaylandıktan sonra ayrı teknik spesifikasyonlarla ele alınacaktır.

## 17. Doğrulama notu

Bu standart aşağıdaki girdilerle karşılaştırılarak hazırlanmıştır:

- Kullanıcının 2026-07-13 tarihli son talimatları: Hindistan-first, docs-first, koddan önce karar ve mockup.
- `driftguard_v3.md`: Kalıcı problem, Hindistan stratejisi, ICP ve MobileAction'ın kanal rolü.
- `driftguard_research_01_demand.md`: Hindistan kararına karşıt coğrafi bulgu ve veri güveni uyarıları.
- `driftguard_v2.md` ve `driftguard_system_map.md`: Tarihsel ürün katmanları ve ücretsiz audit fikri.

Bu belge, eksik araştırma belgelerindeki sayıları doğrulanmış gerçek olarak kullanmaz.
