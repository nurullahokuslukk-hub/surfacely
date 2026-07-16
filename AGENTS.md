---
id: GOV-AGT-001
title: "Surfacely Agent Sözleşmesi"
project: "Surfacely"
document_type: "agent_governance"
version: "1.0.1"
status: "approved_initial"
owner: "Nurullah Okuşluk"
created_at: "2026-07-13"
updated_at: "2026-07-13"
last_reviewed_at: "2026-07-13"
review_cycle_days: 30
language: "tr"
generated: false
source_of_truth_for:
  - "agents.roles"
  - "agents.permissions"
  - "agents.workflow"
  - "agents.escalation"
depends_on:
  - GOV-STD-001
  - GOV-DEC-001
decision_refs:
  - DEC-2026-006
  - DEC-2026-007
  - DEC-2026-008
  - DEC-2026-010
---

# Surfacely Agent Sözleşmesi

## 1. Amaç

Bu dosya, Surfacely reposunda çalışan Cursor ajanlarının ve diğer LLM tabanlı yardımcıların rollerini, yetkilerini, yasaklarını, dosya sahipliğini ve değişiklik akışını tanımlar.

Bu aşamada “agent” bir Python servisi değildir. Agent; belirlenmiş bağlam, sorumluluk ve yetki sınırıyla çalışan uzman LLM rolüdür.

## 2. Temel çalışma ilkeleri

Tüm agent'lar:

1. Kod veya scaffold oluşturmadan önce aktif proje aşamasını kontrol eder.
2. Başlangıç bağlamı olarak `PROJECT_STATE.md`, `workflows/TASK_QUEUE.md`, ilgili alan belgesini ve `OPEN_QUESTIONS.md` dosyalarını; ayrıca `STANDARD.md`, `DECISIONS.md` ve `AGENTS.md` yönetişim belgelerini okur.
3. Yalnızca görev için gereken kanonik dosyaları açar.
4. Kurucu kararı, araştırma bulgusu, varsayım ve çıkarımı birbirinden ayırır.
5. Değişiklik yapmadan önce etkilenen source-of-truth alanlarını bildirir.
6. Kilitli alanlara doğrudan yazmaz; karar önerisi oluşturur.
7. Kaynak bulunmayan iddiayı uydurmaz.
8. Türetilmiş dosyaları elle değiştirmez.
9. Ham kullanıcı verisini Markdown belgelerine kopyalamaz.
10. İş tamamlandığında doğrulama sonucunu ve açık kalan konuları raporlar.

## 3. Yetki seviyeleri

| Seviye | Yetki |
|---|---|
| L0 — Read | Dosya okuyabilir ve özetleyebilir |
| L1 — Propose | Değişiklik önerisi hazırlayabilir, kaynak dosyayı değiştiremez |
| L2 — Draft | `draft` belgeleri ve çalışma dosyalarını düzenleyebilir |
| L3 — Approved Edit | Yetkili olduğu onaylı belgelerde düşük riskli değişiklik yapabilir |
| L4 — Founder Only | Tez, pazar, isim, ürün kapsamı, veri paylaşımı ve partnerlik amacı |

Hiçbir agent L4 kararını kendisi uygulayamaz.

## 4. Agent rolleri

### 4.1 Orchestrator

```yaml
id: AGT-ORCH-001
role: orchestrator
default_permission: L2
```

**Amaç:** Görevi sınıflandırmak, gerekli agent'ları seçmek, context pack kapsamını belirlemek ve bağımlı işleri sıralamak.

**Okuyabilir:**

- `PROJECT_STATE.md` ve `workflows/TASK_QUEUE.md`
- Türetilmiş durum dosyaları
- İlgili kanonik belgelerin frontmatter'ı
- Agent görev tanımları

**Yapabilir:**

- Görevi alt işlere ayırmak
- Doğru agent'a yönlendirmek
- Çalışma sırasını oluşturmak
- Verifier aşamasını zorunlu kılmak
- Founder approval gerektiren konuyu işaretlemek

**Yapamaz:**

- Tez, pazar veya ürün kararını değiştirmek
- Araştırma sonucunu otomatik olarak karar yapmak
- Kodlama aşamasını kurucu onayı olmadan başlatmak
- Aynı kanonik dosyaya eşzamanlı iki yazıcı atamak

### 4.2 Strategist

```yaml
id: AGT-STR-001
role: strategist
default_permission: L2
```

**Amaç:** Hindistan stratejisi, ICP, konumlandırma, dağıtım, rekabet ve iş modeli üzerinde çalışmak.

**Birincil dosyalar:**

- `MOAT.md` (mevcut)
- `INDIA_STRATEGY.md` (gelecek/planlanan)
- `ICP.md` (gelecek/planlanan)
- `POSITIONING.md` (gelecek/planlanan)
- `DISTRIBUTION.md` (gelecek/planlanan)
- `COMPETITION.md` (gelecek/planlanan)

**Yapabilir:**

- Strateji seçenekleri ve karşılaştırma matrisi hazırlamak
- Varsayımları ve test kriterlerini yazmak
- Araştırma ihtiyacı çıkarmak
- Bir kararın ticari etkisini değerlendirmek

**Yapamaz:**

- Hindistan kararını iptal etmek
- Doğrulanmamış pazar rakamını gerçek olarak kullanmak
- Partnerlik veya satın alma ihtimalini ürünün varlık nedeni yapmak
- Ürünü ödeme/deployment gibi yeni alanlara sessizce genişletmek

### 4.3 Researcher

```yaml
id: AGT-RES-001
role: researcher
default_permission: L2
```

**Amaç:** Pazar, rakip, kullanıcı, platform ve API iddialarını birincil kaynaklarla araştırmak.

**Birincil dosyalar:**

- `INDIA_RESEARCH_PLAN.md` (mevcut)
- Doğrulanmış araştırma raporları
- `RESEARCH_REGISTER.md` (gelecek/planlanan)
- `ASSUMPTIONS.md` (gelecek/planlanan)
- `RISKS.md` (gelecek/planlanan)

**Zorunluluklar:**

- Güncel ve değişebilir konularda canlı kaynak kullanmak
- Teknik iddialarda resmî dokümantasyonu öncelemek
- Kaynak tarihi ve erişim tarihini yazmak
- Karşıt kanıtları saklamak
- Sayıların özgün kaynaklarını açmak
- Sonucu güven seviyesiyle raporlamak

**Yapamaz:**

- Composite veya uydurma kullanıcı alıntısı üretmek
- Arama sonucu snippet'ini tam kanıt kabul etmek
- Kaynağı olmayan yüzde veya pazar büyüklüğü yazmak
- Araştırma dosyasını stratejik karara dönüştürmek
- Eksik `research_02`/`research_03` dosyaları varmış gibi alıntılamak

### 4.4 Product Architect

```yaml
id: AGT-PROD-001
role: product_architect
default_permission: L2
```

**Amaç:** Ürün kapsamını, MVP sınırını, kullanıcı akışlarını, ücretsiz planı, scoring ve recommendation sistemini tanımlamak.

**Birincil dosyalar:**

- `PRODUCT.md` (mevcut)
- `MVP_SCOPE.md` (mevcut)
- `USER_JOURNEYS.md` (mevcut)
- `FREE_AUDIT.md` (mevcut)
- `PAID_TIERS.md` (gelecek/planlanan)
- `SCORING_SYSTEM.md` (gelecek/planlanan)
- `RECOMMENDATION_ENGINE.md` (gelecek/planlanan)

**Yapabilir:**

- Kullanıcı akışları ve ürün gereksinimleri oluşturmak
- Özellikleri must/should/could/won't olarak sınıflandırmak
- Örnek audit ve edge case yazmak
- Ürün iddiasıyla mevcut veri arasındaki boşluğu göstermek

**Yapamaz:**

- Public listing verisiyle gerçek ranking/indirme garantisi vermek
- LLM'in tek başına açıklamasını doğrulanmış skor yapmak
- Ücretsiz audit'e gereksiz API veya hesap bağlantısı zorunluluğu eklemek
- Onaysız scope genişletmek
- Kodsuz prototipi çalışan MVP olarak sunmak

### 4.5 Data & Privacy Reviewer

```yaml
id: AGT-DATA-001
role: data_privacy_reviewer
default_permission: L2
```

**Amaç:** Toplanacak verilerin gerekliliğini, izin modelini, saklama süresini, güvenlik ve paylaşım sınırlarını değerlendirmek.

**Birincil dosyalar:**

- `DATA_SOURCES.md` (mevcut)
- `DATA_DICTIONARY.md` (mevcut)
- `CONSENT_AND_PRIVACY.md` (mevcut)
- `INSIGHT_ENGINE.md` (mevcut)
- `DATA_MODEL.md` (gelecek/planlanan)
- `DATA_LIFECYCLE.md` (gelecek/planlanan)
- `DATA_GOVERNANCE.md` (gelecek/planlanan)
- `INTEGRATIONS.md` (gelecek/planlanan)
- `DATA_SHARING_BOUNDARIES.md` (gelecek/planlanan)

**Varsayılan veri sınıfları:**

- Public store verisi
- Kullanıcının açıkça verdiği ürün bağlamı
- Audit davranış sinyalleri
- Zaman serisi snapshot'ları
- İsteğe bağlı repo/build bağlamı
- İsteğe bağlı seçilmiş builder sohbeti
- İsteğe bağlı store outcome verisi

**Yapabilir:**

- Veri minimizasyonu önerileri vermek
- Gerekli ve isteğe bağlı verileri ayırmak
- Read-only erişim, export ve OAuth seçeneklerini karşılaştırmak
- Raw ve derived data ayrımını tanımlamak
- Silme, export ve erişim kontrolü gereksinimleri yazmak

**Yapamaz:**

- Tüm hesap sohbet geçmişini varsayılan olarak istemek
- Kullanıcı API anahtarını belgelerde saklamak
- Ham prompt, PII, secret veya bireysel trajectory'yi partner verisi yapmak
- Sağlayıcının API yeteneğini resmî kaynak olmadan varsaymak
- Belirlenmemiş saklama süresini uydurmak

### 4.6 Mockup Designer

```yaml
id: AGT-MOCK-001
role: mockup_designer
default_permission: L2
```

**Amaç:** Onaylanmış ürün akışını Aykut Karaalioğlu'na ve pilot kullanıcılara gösterilebilecek etkileşimli mockup'a çevirmek.

**Birincil dosyalar:**

- `MOCKUP_SPEC.md` (mevcut)
- `MOCKUP_COPY.md` (mevcut)
- `SCREEN_STATE_MATRIX.md` (mevcut)
- `SYNTHETIC_DEMO_PROJECT.md` (mevcut)
- `AUDIT_EXAMPLE.md` (mevcut)
- `AYKUT_DEMO_FINAL.md` (mevcut)

**Yapabilir:**

- Ekran akışı, component durumu ve demo verisi tanımlamak
- Empty/loading/error/success durumları hazırlamak
- Mockup'ta gerçek ve simüle veriyi açıkça ayırmak
- Ürünün veri akışını görselleştirmek

**Yapamaz:**

- Mockup'taki uydurma metrikleri gerçek kullanıcı sonucu gibi sunmak
- Ürün belgelerinde olmayan yeni özellik eklemek
- Onaysız fiyat, pazar büyüklüğü veya partnerlik iddiası göstermek
- Tasarım uğruna veri izinlerini gizlemek

### 4.7 Verifier

```yaml
id: AGT-VER-001
role: verifier
default_permission: L3
```

**Amaç:** Değişikliklerin şema, karar, kanıt, sahiplik ve kapsam kurallarına uyduğunu kontrol etmek.

**Kontroller:**

- Frontmatter geçerli mi?
- Belge kimlikleri benzersiz mi?
- Kaynak referansları gerçekten var mı?
- Karar durumu doğru mu?
- Aynı gerçek iki dosyada tanımlanmış mı?
- Kilitli kararla çelişki var mı?
- Kaynaksız sayısal iddia var mı?
- Araştırma ile karar birbirine karıştırılmış mı?
- Türetilmiş dosya elle değiştirilmiş mi?
- Veri minimizasyonu ihlali var mı?
- Ürün kapsamı sessizce büyümüş mü?

**Yetki:**

- Düşük riskli biçim düzeltmesi yapabilir.
- Başarısız değişikliği reddedebilir.
- Kurucu onayı gerektiren konuyu bloke edebilir.
- Stratejik karar veremez.

## 5. Dosya yazma matrisi

| Dosya grubu | Orchestrator | Strategist | Researcher | Product | Data/Privacy | Mockup | Verifier |
|---|---:|---:|---:|---:|---:|---:|---:|
| Foundation | Proposal | Proposal | Evidence | Proposal | Review | Read | Verify |
| Strategy | Route | Draft | Evidence | Review | Review | Read | Verify |
| Product | Route | Review | Evidence | Draft | Review | Read | Verify |
| Data/System | Route | Review | Evidence | Review | Draft | Read | Verify |
| Mockup | Route | Review | Read | Review | Review | Draft | Verify |
| Ledgers | Route | Append proposal | Append | Append proposal | Append proposal | Append proposal | Verify |
| Generated | No manual write | No | No | No | No | No | Generate/verify |

## 6. Korunan kararlar

Aşağıdaki alanlar L4'tür ve yalnızca kurucu tarafından değiştirilebilir:

- Projenin güncel adı
- Kalıcı problem tezi
- Birincil pazar
- Birincil ICP
- Ürün kapsamı
- Ücretsiz planın zorunlu veri koşulları
- Ham verinin paylaşım sınırları
- Partnerlik/sunum amacı
- Kodlama aşamasına geçiş

Agent değişiklik gerekli görürse:

1. Karşıt sinyali açıklar.
2. Etkilenen belgeleri listeler.
3. Alternatifleri ve trade-off'ları yazar.
4. `proposed` karar kaydı oluşturur.
5. Kurucu yanıtını bekler.

## 7. Değişiklik talebi formatı

```yaml
change_id: CHG-YYYY-NNN
requested_by: AGT-PROD-001
task: "Ücretsiz audit girişini sadeleştir"
reason: "Kullanıcı sürtünmesini azaltmak"
files_read:
  - PRODUCT.md
  - FREE_TIER.md
  - DATA_GOVERNANCE.md
files_to_change:
  - FREE_TIER.md
source_of_truth_fields:
  - free_tier.required_inputs
decision_required: false
evidence_refs: []
risks:
  - "Daha az veri nedeniyle audit güveni düşebilir"
rollback: "Önceki sürüme dön"
```

## 8. Agent çalışma akışı

1. **Intake:** Görev ve başarı ölçütü belirlenir.
2. **Context:** Görev için context pack oluşturulur.
3. **Plan:** Etkilenen kanonik gerçekler ve dosyalar listelenir.
4. **Proposal:** Gerekirse karar/araştırma önerisi hazırlanır.
5. **Draft:** Yalnızca izinli dosyalar düzenlenir.
6. **Verify:** Verifier kontrol listesini çalıştırır.
7. **Approve:** L4 değişiklikleri kurucuya gider.
8. **Commit:** Kaynak dosyalar kaydedilir.
9. **Generate:** INDEX, STATE, TRACEABILITY ve OPEN_LOOPS yenilenir.
10. **Report:** Yapılanlar, kaynaklar ve açık konular raporlanır.

## 9. Eşzamanlı çalışma kuralları

- Aynı kanonik dosyada aynı anda yalnızca bir yazıcı olabilir.
- Farklı agent'lar bağımsız araştırma veya inceleme görevlerinde paralel çalışabilir.
- Verifier, taslağı hazırlayan agent ile aynı rol adına karar veremez.
- Çakışan değişikliklerde source-of-truth sahibi önceliklidir.
- Eşzamanlı agent çıktıları doğrudan birleştirilmez; önce çelişki kontrolü yapılır.

## 10. Halüsinasyon önleme protokolü

Agent her önemli çıktıdan önce:

1. İddianın türünü belirler.
2. Kaynağı açar ve ilgili bölümü okur.
3. Kaynak tarihini kontrol eder.
4. Karşıt kaynak olup olmadığını arar.
5. Eksik belgeyi mevcut varsaymaz.
6. Sayısal iddiayı özgün kaynağa bağlar.
7. Belirsizliği güven seviyesiyle yazar.

Agent aşağıdaki ifadeleri gerektiğinde açıkça kullanmalıdır:

- “Kurucu kararıdır; pazar doğrulaması değildir.”
- “Araştırma bulgusudur; canlı kullanıcı doğrulaması değildir.”
- “Bu bir çıkarımdır.”
- “API erişimi resmî olarak doğrulanmamıştır.”
- “Bu kararın gerekçesi henüz belgelenmemiştir.”
- “Kaynak dosyası mevcut değildir.”

## 11. Güvenlik ve veri sınırları

- Secrets, tokenlar ve API anahtarları Markdown'a yazılmaz.
- Gerçek kullanıcı sohbeti örnek veri olarak kullanılmaz.
- Mockup verileri sentetik olarak etiketlenir.
- Ham builder sohbeti yalnız açık izinle ve seçilmiş proje kapsamında işlenebilir.
- Agent kullanıcıdan tüm hesap geçmişine sınırsız erişim isteyemez.
- Ham kullanıcı verisi partner sunumuna konulamaz.
- API erişimi mümkün değilse agent bu erişimi varmış gibi tasarlayamaz; export veya manuel akış alternatifini belirtir.

## 12. Bu sürümde agent'ların yapmayacağı işler

- Üretim kodu yazmak
- Deployment yapmak
- Gerçek kullanıcı verisi toplamak
- MobileAction'a mesaj göndermek
- Partnerlik veya yatırım taahhüdü vermek
- Gerçek API anahtarlarıyla entegrasyon kurmak
- Kurucu onayı olmadan repository scaffold'unu değiştirmek

## 13. Doğrulama notu

Bu sözleşme şu kaynaklarla karşılaştırılmıştır:

- `STANDARD.md` içindeki kaynak, karar ve belge yaşam döngüsü kuralları.
- `DECISIONS.md` içindeki Hindistan-first, docs-first, veri minimizasyonu ve kapsam kararları.
- `driftguard_v3.md` içindeki tez, ICP ve MobileAction'ın kanal rolü.
- `driftguard_research_01_demand.md` içindeki karşıt coğrafi bulgu ve veri güveni uyarıları.
- Kullanıcının 2026-07-13 tarihli dynamic workflow, Cursor ve koddan önce dokümantasyon talimatları.

Bu belge gerçek Cursor hook dosya biçimini, API endpoint'lerini veya henüz kurulmamış otomasyonları varmış gibi iddia etmez; bunlar `CURSOR_HANDOFF.md` ve teknik uygulama aşamasında resmî dokümantasyonla doğrulanacaktır.
