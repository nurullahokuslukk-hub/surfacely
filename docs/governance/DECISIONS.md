---
id: GOV-DEC-001
title: "Surfacely Karar Defteri"
project: "Surfacely"
document_type: "decision_ledger"
version: "1.1.1"
status: "approved_initial"
owner: "Nurullah Okuşluk"
created_at: "2026-07-13"
updated_at: "2026-07-13"
last_reviewed_at: "2026-07-13"
review_cycle_days: 14
language: "tr"
generated: false
append_only: true
source_of_truth_for:
  - "decision.history"
  - "decision.current_status"
depends_on:
  - GOV-STD-001
decision_refs: []
---

# Surfacely Karar Defteri

## 1. Kullanım kuralı

Bu dosya append-only'dir. Yürürlüğe girmiş eski bir karar silinmez veya geçmişe dönük yeniden yazılmaz. Yeni karar, önceki kararı `supersedes` alanıyla değiştirir.

Durumlar:

- `proposed`: Önerildi, henüz yürürlükte değil.
- `approved`: Kurucu tarafından onaylandı ve yürürlükte.
- `superseded`: Daha yeni bir karar tarafından değiştirildi.
- `rejected`: Değerlendirildi ancak kabul edilmedi.
- `retired`: Artık uygulanmıyor; tarihsel bağlam için saklanıyor.

Kanıt düzeyleri:

- `founder_explicit`: Kurucunun açık talimatı.
- `project_document`: Mevcut proje dosyası.
- `research_with_caveats`: Araştırma var ancak güven sınırlı.
- `inference`: Açıkça yorum/çıkarım.
- `undocumented`: Gerekçe veya kanıt henüz kayıtlı değil.

---

## DEC-2026-001 — Kalıcı problem tezi

```yaml
id: DEC-2026-001
date: 2026-05-21
status: approved
decision_type: thesis
owner: Nurullah Okuşluk
confidence: high
evidence_level: project_document
supersedes: null
affected_docs:
  - THESIS.md
  - PROBLEM.md
  - PRODUCT.md
```

### Karar

Surfacely'nin kalıcı problem tezi, AI builder araçlarıyla uygulama üretmenin kolaylaşmasına karşılık bu uygulamaların bulunma, doğru kategorize edilme ve doğru kullanıcıya ulaşma sorunlarının büyümesidir.

### Gerekçe

Projenin bağlanacağı sabit nokta belirli bir araç, partner veya ürün formu değil; AI-built uygulamaların discoverability problemidir. Çözüm, kanal ve ürün biçimi araştırmaya göre değişebilir.

### Kaynaklar

- `driftguard_v3.md`, “Kalıcı Tez” ve “Pivot Prensipleri”.
- `driftguard_research_01_demand.md`, demand sinyali; güven uyarılarıyla birlikte.

### Sınır

Araştırmadaki spesifik thread, konuşma payı ve pazar rakamları bağımsız doğrulama yapılmadan bu kararın kanıtı olarak sunulamaz.

---

## DEC-2026-002 — Proje adının Surfacely olması

```yaml
id: DEC-2026-002
date: 2026-07-13
status: approved
decision_type: identity
owner: Nurullah Okuşluk
confidence: high
evidence_level: founder_explicit
rationale_status: undocumented
supersedes:
  - DriftGuard
affected_docs:
  - README.md
  - PROJECT_HISTORY.md
  - GLOSSARY.md
```

### Karar

Projenin güncel adı **Surfacely**'dir. **DriftGuard** yalnızca tarihsel isim olarak kullanılacaktır.

### Gerekçe

İsim değişikliğinin kesin gerekçesi henüz kurucu tarafından belgelenmemiştir. Agent'lar “surface/bulunurluk çağrışımı” gibi muhtemel gerekçileri gerçek olarak yazamaz.

### Uygulama

- Yeni belgelerin `project` alanı `Surfacely` olmalıdır.
- DriftGuard belgeleri arşive taşınmalı; içerikleri doğrudan kanonik kabul edilmemelidir.
- Tarihsel anlatım dışında kullanıcıya dönük yeni metinlerde DriftGuard kullanılmamalıdır.

---

## DEC-2026-003 — Hindistan'ın birincil pazar olması

```yaml
id: DEC-2026-003
date: 2026-07-13
status: approved
decision_type: market
owner: Nurullah Okuşluk
confidence: high
evidence_level: founder_explicit
rationale_status: partially_documented
supersedes:
  - "Global English pazarının kilitli olduğu yönündeki önceki handoff kaydı"
affected_docs:
  - INDIA_STRATEGY.md
  - ICP.md
  - DISTRIBUTION.md
  - RESEARCH_REGISTER.md
  - RISKS.md
```

### Karar

Surfacely'nin birincil pazarı **Hindistan** olacaktır.

### Gerekçe

Kurucu, Hindistan-first yönünü açıkça yeniden kilitlemiştir. Ayrıntılı Hindistan araştırması genel ürün mimarisi ve ilk mockup netleştirildikten sonra yürütülecektir.

### Karşıt kanıt

`driftguard_research_01_demand.md`, discoverability acısının Global English pazarlarda daha görünür olduğunu; Hindistan'da payment, deployment ve vendor lock-in sorunlarının daha önce gelebileceğini iddia eder.

Bu bulgu:

- Silinmeyecek.
- `RISKS.md` ve `RESEARCH_REGISTER.md` içinde saklanacak.
- Hindistan kararını otomatik olarak iptal etmeyecek.
- Hindistan araştırmasında test edilecek ana risklerden biri olacaktır.

### Yasak çıkarım

Hindistan'daki diğer problemlerin güçlü çıkması Surfacely'yi otomatik olarak ASO + payment + deployment süper uygulamasına dönüştürmez. Böyle bir genişleme ayrı ürün kararı gerektirir.

---

## DEC-2026-004 — Hedef kullanıcı segmentleri

```yaml
id: DEC-2026-004
date: 2026-07-13
status: approved
decision_type: icp
owner: Nurullah Okuşluk
confidence: medium_high
evidence_level: founder_explicit_and_project_document
supersedes:
  - "Tüm vibe coder kullanıcılarının eşit müşteri olduğu varsayımı"
affected_docs:
  - ICP.md
  - FREE_TIER.md
  - PAID_TIERS.md
```

### Karar

- Birincil hedef: Hindistan'daki **Serious Indie AI builder kullanıcıları**.
- İkincil hedef: Birden fazla uygulama yöneten **Studio/Pro kullanıcıları**.
- Hobbyist segment: Öncelikli gelir müşterisi değil; ücretsiz kullanım, topluluk ve açık izinli öğrenme sinyali sağlayabilir.

### Kaynaklar

- `driftguard_research_01_demand.md`, segment ayrımı; araştırma güven notlarıyla birlikte.
- `driftguard_v3.md`, ICP konsolidasyonu.
- Kurucunun 2026-07-13 tarihli onayı.

### Açık konu

Segmentlerin ödeme isteği ve Hindistan'a özgü fiyatları henüz doğrulanmamıştır.

---

## DEC-2026-005 — MobileAction ve Aykut Karaalioğlu'nun rolü

```yaml
id: DEC-2026-005
date: 2026-07-13
status: approved
decision_type: partnership
owner: Nurullah Okuşluk
confidence: high
evidence_level: founder_explicit_and_project_document
supersedes:
  - "MobileAction'ın tek acquirer olduğu strateji"
affected_docs:
  - MOBILEACTION_VALUE.md
  - AYKUT_PRESENTATION.md
  - PARTNERSHIP_OPTIONS.md
```

### Karar

MobileAction ve Aykut Karaalioğlu, Surfacely'nin varlık nedeni veya tek satın alma hedefi değildir. Rolleri; sektör bilgisi, stratejik geri bildirim, network ve gelecekte değerlendirilebilecek partnerlik kanalıdır.

### Sunum ilkesi

Aykut Karaalioğlu'na gösterilecek çalışma:

- Çalışma mantığını
- Veri akışını
- Kullanıcı değerini
- Veri paylaşım sınırlarını
- Kopyalanabilir ve kopyalanması zor katmanları
- MobileAction için muhtemel stratejik değeri

göstermelidir.

### Açık konu

Sunumdaki birincil talebin yalnızca geri bildirim mi, API/veri erişimi mi, partnerlik mi olacağı henüz nihai olarak belgelenmemiştir.

---

## DEC-2026-006 — Koddan önce dokümantasyon ve mockup

```yaml
id: DEC-2026-006
date: 2026-07-13
status: approved
decision_type: development_process
owner: Nurullah Okuşluk
confidence: high
evidence_level: founder_explicit
supersedes:
  - "Ürün kararları netleşmeden teknik scaffold oluşturma yaklaşımı"
affected_docs:
  - STANDARD.md
  - AGENTS.md
  - MVP_SCOPE.md
  - MOCKUP_SPEC.md
  - CURSOR_HANDOFF.md
```

### Karar

Geliştirme sırası:

1. Strateji, ürün, veri ve yönetişim kararlarını netleştirmek.
2. Kanonik Markdown dosyalarını yazmak.
3. Mockup spesifikasyonunu ve örnek audit çıktılarını hazırlamak.
4. Aykut Karaalioğlu'na gösterilecek tıklanabilir mockup'ı üretmek.
5. Hindistan pazarına yönelik derin araştırmayı yürütmek.
6. Araştırma bulgularıyla strateji ve ürün belgelerini güncellemek.
7. Cursor'a onaylanmış belgelerden teknik iskelet kurdurmak.
8. Daha sonra uygulama koduna geçmek.

### Sınır

Bu aşamadaki çıktı “çalışan MVP” olarak sunulmayacaktır. Doğru tanım: **MVP-ready ürün spesifikasyonu ve etkileşimli prototip**.

---

## DEC-2026-007 — Docs-first yaşayan repository

```yaml
id: DEC-2026-007
date: 2026-07-13
status: approved
decision_type: documentation_architecture
owner: Nurullah Okuşluk
confidence: high
evidence_level: founder_explicit
supersedes:
  - "Her agent'ın PROJECT_STATE.md dosyasını append-only güncellemesi"
affected_docs:
  - STANDARD.md
  - AGENTS.md
  - DYNAMIC_WORKFLOW.md
  - CURSOR_HANDOFF.md
```

### Karar

- Kanonik gerçekler alanlarına göre ayrı kaynak dosyalarda yaşayacaktır.
- `DECISIONS.md`, `CHANGELOG.md` ve `RESEARCH_REGISTER.md` append-only olacaktır.
- `INDEX.md`, `PROJECT_STATE.md`, `TRACEABILITY.md`, `OPEN_LOOPS.md` ve `CONTEXT_PACK.md` türetilmiş olacaktır.
- Türetilmiş dosyalar elle değiştirilmeyecektir.
- Agent'lar tüm repository yerine görevle ilgili context pack kullanacaktır.
- Gerçek agent servisleri ve deployment altyapısı ürün geliştirme aşamasına kadar kurulmayacaktır.

---

## DEC-2026-008 — Ücretsiz audit ve veri minimizasyonu

```yaml
id: DEC-2026-008
date: 2026-07-13
status: approved_direction
decision_type: data_and_free_tier
owner: Nurullah Okuşluk
confidence: medium
evidence_level: founder_explicit_and_project_document
supersedes: null
affected_docs:
  - FREE_TIER.md
  - DATA_MODEL.md
  - DATA_GOVERNANCE.md
  - PRIVACY.md
  - INTEGRATIONS.md
```

### Karar yönü

İlk ücretsiz audit düşük sürtünmeli olacaktır. Temel veri adayları:

- Store URL veya yayımlanmış ürün bağlantısı
- Hedef kullanıcı
- Temel problem/değer önerisi
- Kullanılan AI builder
- Hedef ülke ve dil
- Herkese açık listing, screenshot ve yorum verileri
- Audit içindeki öneri görüntüleme/kabul/ret davranışları
- Zaman içindeki listing snapshot'ları

### Builder sohbet verisi

- Geçmiş sohbet verisi zorunlu ilk giriş olmayacaktır.
- Sağlayıcı erişimi desteklerse seçilmiş proje için isteğe bağlı “derin audit” girdisi olabilir.
- Ham API anahtarından önce read-only OAuth veya kullanıcı kontrollü export tercih edilir.
- Tüm hesap geçmişi varsayılan olarak alınamaz.
- Ham sohbet, açık saklama ve silme politikası olmadan kalıcılaştırılamaz.
- Ham prompt, PII, secret ve bireysel trajectory partnerlerle paylaşılmaz.

### Açık konular

- İlk audit'in tamamen kayıtsız olup olmayacağı
- İlk platformun yalnız Google Play mi, yoksa Google Play odaklı çift-platform mimarisi mi olacağı
- Sohbet export formatları
- Ham verinin saklama süresi
- Store console bağlantısının hangi ücret katmanında açılacağı

---

## DEC-2026-009 — Ürün farklılaşması ve moat yönü

```yaml
id: DEC-2026-009
date: 2026-07-13
status: approved_direction
decision_type: moat
owner: Nurullah Okuşluk
confidence: medium_high
evidence_level: project_document_and_founder_explicit
supersedes:
  - "Tek başına semantic score veya keyword rewrite'ın moat olduğu varsayımı"
affected_docs:
  - MOAT.md
  - DATA_MODEL.md
  - SCORING_SYSTEM.md
```

### Karar yönü

Tek audit skoru, keyword rewrite, clarity analysis veya genel LLM önerisi gerçek moat değildir. Uzun vadeli savunulabilirlik şu zincirden doğacaktır:

> Uygulamanın önceki durumu → Surfacely bulgusu → verilen öneri → kullanıcının kararı → yapılan değişiklik → ölçülen sonuç

### Veri katmanları

- Amaçlanan ürün kimliği: kullanıcı beyanı ve isteğe bağlı builder konuşmaları.
- Gerçek ürün durumu: repo/build ve özellik yapısı.
- Kamusal kimlik: store listing, kategori ve screenshot'lar.
- Outcome: gösterim, sayfa görüntüleme, indirme, dönüşüm ve yorumlar.

### Sınır

Herkese açık metadata'nın tekrar tekrar toplanması tek başına kopyalanamaz varlık sayılmaz.

---

## DEC-2026-010 — Bu aşamada kapsam dışı teknik altyapı

```yaml
id: DEC-2026-010
date: 2026-07-13
status: approved
decision_type: scope
owner: Nurullah Okuşluk
confidence: high
evidence_level: founder_explicit
supersedes: null
affected_docs:
  - MVP_SCOPE.md
  - AGENTS.md
  - SYSTEM_ARCHITECTURE.md
```

### Karar

Şu aşamada kurulmayacaklar:

- Python tabanlı orchestrator/planner/executor/verifier/deployer servisleri
- Kubernetes ve Terraform
- Canary deployment ve rollback sistemi
- Üretim CI/CD altyapısı
- Çoklu platform uygulama paketleri
- Gerçek API entegrasyonları
- Gerçek kullanıcı verisi toplama sistemi

Bu bileşenler yalnızca ürün ve veri kapsamı onaylandıktan sonra teknik roadmap'e alınabilir.

---

## 2. Açık karar listesi

| Kimlik | Konu | Gerekli çıktı |
|---|---|---|
| OPEN-001 | İlk ürün yalnız yayımlanmış mobil uygulamalar mı? | `MVP_SCOPE.md` |
| OPEN-002 | İlk platform Google Play mi, çift platform mu? | `INDIA_STRATEGY.md`, `PRODUCT.md` |
| OPEN-003 | İlk ücretsiz audit kayıtsız mı? | `FREE_TIER.md` |
| OPEN-004 | Aykut sunumundaki birincil talep nedir? | `AYKUT_PRESENTATION.md` |
| OPEN-005 | “Apple standartları” kapsamı nedir? | `APP_STORE.md` |
| OPEN-006 | Surfacely adının resmi gerekçesi nedir? | `PROJECT_HISTORY.md` |
| OPEN-007 | Ham sohbet verisinin saklama ve silme süresi nedir? | `DATA_GOVERNANCE.md` |
| OPEN-008 | Hindistan-first stratejisinin ölçülebilir başarı/iptal kriterleri nedir? | `INDIA_STRATEGY.md` |

## 3. Kaynak doğrulama özeti

| Kaynak | Kullanım | Güven notu |
|---|---|---|
| `driftguard_full_memory.md` | İlk tez ve moat ayrımı | Tarihsel; güncel karar kaynağı değil |
| `driftguard_v2.md` | Ürün katmanları ve ücretsiz audit | Hindistan roadmap/rakamları güncel sayılmaz |
| `driftguard_system_map.md` | İlk sistem haritası | Tarihsel taslak |
| `driftguard_research_01_demand.md` | Demand, segment ve karşıt coğrafi bulgu | Trend faydalı; spesifik sayılar yumuşak |
| `driftguard_v3.md` | Tez, Hindistan, ICP ve MobileAction kanal rolü | Güncel kurucu kararlarıyla birlikte kullanıldı |
| Kullanıcının 2026-07-13 talimatları | Surfacely adı, Hindistan-first, docs-first süreç | En yüksek öncelikli güncel kaynak |

`research_02` ve `research_03` kaynak dosyaları mevcut olmadığı için bu dosyalara atfedilen sayılar doğrulanmış kabul edilmemiştir.

## 4. 2026-07-13 mockup kurucu kararları

Kullanıcı, `DECISION_RESPONSE_TEMPLATE.md` içindeki varsayılan öneri setini “Varsayılanları onaylıyorum” ifadesiyle topluca onayladı.

### DEC-2026-011 — İki audit modu

Yayımlanmış ve pre-launch proje modları gösterilecek; ana demo yolu yayımlanmış uygulama olacaktır. Pre-launch sonuçları daha sınırlı kanıt ve açık güven dili kullanacaktır.

### DEC-2026-012 — Kayıtsız ilk değer

Temel audit değeri hesap veya e-posta zorunluluğundan önce gösterilecektir. Kaydetme ve takip ayrı seçim olabilir.

### DEC-2026-013 — Dengeli audit çıktısı

Mockup ana audit'i üç sentetik öncelikli bulgu gösterecektir. Bu sayı yalnız mockup içerik kararıdır; üretim algoritması değildir.

### DEC-2026-014 — Skorsuz ana deneyim ve varyant

Ana deneyim kanıt kartları, öncelik ve güven kullanacaktır. Ayrı varyantta temsili alt boyutlar gösterilebilir; doğrulanmamış tek toplam skor kullanılmayacaktır.

### DEC-2026-015 — Export-first derin audit

Derin audit mockup'ının ana veri yöntemi kullanıcı kontrollü proje export'u olacaktır. OAuth gelecek yönü olabilir; API key ilk sürüm yönü değildir.

### DEC-2026-016 — SpeakSprint sentetik demo projesi

Mockup'ın kurgusal örnek projesi SpeakSprint olacaktır. Gerçek şirket, kişi veya performans verisi değildir.

### DEC-2026-017 — Aykut görüşme hedefi

Birincil hedef ürün/audit geri bildirimi; ikincil hedef en güvenilir veri kaynağına ilişkin tek somut sorudur. API erişimi veya partnerlik ilk talep değildir.

### DEC-2026-018 — Ham sohbet için silme yönü

Mockup, ham proje sohbet export'unu işlem sonrası silme yönünü gösterecektir. Bu üretim saklama süresi veya hukuki uygunluk onayı değildir.
