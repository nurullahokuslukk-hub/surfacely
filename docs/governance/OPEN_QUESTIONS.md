---
id: GOV-OPEN-001
title: "Surfacely Açık Sorular ve Varsayımlar Defteri"
project: "Surfacely"
document_type: "open_questions"
version: "1.1.0"
status: "active"
language: "tr"
owner: "Founder"
created_at: "2026-07-13"
updated_at: "2026-07-13"
review_cycle: "weekly_or_on_decision"
source_of_truth_for:
  - "Açık sorular"
  - "Doğrulanmamış varsayımlar"
  - "Karar bekleyen konular"
depends_on:
  - "GOV-DEC-001"
  - "PROD-THS-001"
  - "PROD-DEF-001"
  - "PROD-MVP-001"
  - "UX-JRN-001"
supersedes: []
---

# Surfacely Açık Sorular ve Varsayımlar Defteri

## 1. Kullanım kuralı

- Cevabı bilinmeyen konu burada açık tutulur; başka belgede gerçekmiş gibi yazılmaz.
- Bir soru cevaplandığında ilgili `DECISIONS.md` kaydı oluşturulur veya güncellenir.
- Araştırma bulgusu ile kurucu kararı birbirine karıştırılmaz.
- Her soru sahibi, doğrulama yöntemi ve hedef belgeyle eşleştirilir.
- Tarih verilmemiş işler için teslim tarihi uydurulmaz.

## 2. Durum değerleri

| Durum | Anlamı |
|---|---|
| Open | Henüz cevaplanmadı |
| Researching | Kanıt toplanıyor |
| Decision needed | Kurucu seçimi gerekiyor |
| Blocked | Dış bilgi veya erişim gerekiyor |
| Resolved | Karar defterine geçirildi |

## 3. Kritik açık sorular

| ID | Soru | Durum | Sahip | Doğrulama yöntemi | Hedef belge |
|---|---|---|---|---|---|
| OQ-001 | İlk audit yalnız yayımlanmış mobil uygulamalar için mi olacak? | Resolved | Founder | İki mod; yayımlanmış ana yol | `DECISIONS.md` |
| OQ-002 | Yayımlanmamış projeler için hangi minimum girdi yeterli? | Open | Product | Mockup testi ve kullanıcı görüşmesi | `FREE_AUDIT.md` |
| OQ-003 | İlk ücretsiz audit kayıtsız mı olacak? | Resolved | Founder | Kayıtsız ilk değer | `DECISIONS.md` |
| OQ-004 | Ücretsiz audit'in kesin çıktıları ve öneri sayısı nedir? | Resolved for mockup | Founder/Product | Üç dengeli sentetik bulgu | `DECISIONS.md` |
| OQ-005 | İlk audit için zorunlu veri alanları hangileridir? | Open | Data/Product | Veri minimizasyonu çalışması | `DATA_SOURCES.md` |
| OQ-006 | Skor kullanılacak mı; kullanılacaksa formülü ve güven kalibrasyonu nedir? | Resolved for mockup | Founder/Product | Skorsuz ana deneyim ve temsili varyant | `DECISIONS.md` |
| OQ-007 | Geçmiş sohbetler hangi sağlayıcılardan, hangi yasal/teknik yöntemle alınabilir? | Blocked | Research/Data | Güncel resmi sağlayıcı belgeleri | `DATA_SOURCES.md` |
| OQ-008 | Tüm sohbet yerine seçilmiş projeyi güvenilir biçimde ayırmak mümkün mü? | Open | Data | Export/API şema incelemesi | `DATA_SOURCES.md` |
| OQ-009 | Ham sohbet verisi saklanacak mı? | Resolved for mockup | Founder/Data | İşlem sonrası silme yönü; prod politikası açık | `DECISIONS.md` |
| OQ-010 | Ham ve türetilmiş verilerin saklama/silme süreleri nedir? | Open | Data | Gizlilik tasarımı | `CONSENT_AND_PRIVACY.md` |
| OQ-011 | Kullanıcı bağlantıyı kestiğinde türetilmiş bulgulara ne olur? | Decision needed | Founder/Data | Silme modeli kararı | `CONSENT_AND_PRIVACY.md` |
| OQ-012 | Sonuç ölçümü için hangi metrikler erişilebilir ve anlamlıdır? | Open | Product/Research | Platform erişimi ve kullanıcı görüşmesi | `DATA_DICTIONARY.md` |
| OQ-013 | Öneri ile sonuç arasında nedensellik iddiası nasıl sınırlandırılacak? | Open | Product/Data | Ölçüm metodolojisi | `INSIGHT_ENGINE.md` |
| OQ-014 | Hindistan'daki Serious Indie segmentinin ilk üç problemi nedir? | Researching | Research | Derin pazar araştırması ve görüşmeler | `INDIA_RESEARCH_PLAN.md` |
| OQ-015 | Discoverability Hindistan'da ne zaman ve kim için öncelikli problem oluyor? | Researching | Research | Segment bazlı görüşme ve örnek analizi | `INDIA_RESEARCH_PLAN.md` |
| OQ-016 | Hindistan kararının devam/iptal ölçütleri nedir? | Decision needed | Founder | Araştırma öncesi eşik tanımı | `INDIA_STRATEGY.md` |
| OQ-017 | İlk kullanıcı kanalı hangi topluluk veya builder ekosistemi olacak? | Open | Strategy | Kanal araştırması | `INDIA_STRATEGY.md` |
| OQ-018 | Hangi fiyat aralıkları ve paketler test edilecek? | Open | Strategy | Ödeme isteği görüşmeleri | Gelecek `PRICING.md` |
| OQ-019 | Aykut Karaalioğlu sunumundaki birincil talep nedir? | Resolved | Founder | Ürün geri bildirimi ve veri kaynağı sorusu | `DECISIONS.md` |
| OQ-020 | Mockup'ta hangi sentetik proje örneği kullanılacak? | Resolved | Founder/Product | SpeakSprint | `DECISIONS.md` |
| OQ-021 | Surfacely adının resmi anlamı ve seçilme gerekçesi nedir? | Decision needed | Founder | Kurucu açıklaması | Gelecek `PROJECT_HISTORY.md` |
| OQ-022 | MobileAction'a hangi stratejik değer iddiası kanıtla gösterilebilir? | Open | Strategy/Research | Güncel şirket ve ürün araştırması | `DEMO_SCRIPT_AYKUT.md` |

## 4. Doğrulanmamış varsayımlar

| ID | Varsayım | Risk | Nasıl test edilir? |
|---|---|---|---|
| AS-001 | Hindistan'daki Serious Indie kullanıcıları discoverability audit'ine ihtiyaç duyuyor | Yanlış ICP veya yanlış zamanlama | Görüşmeler ve gerçek proje audit'leri |
| AS-002 | Kullanıcı minimum veriyle anlamlı ilk değer görebilir | Audit yüzeysel kalabilir | Farklı veri seviyeleriyle örnek vaka testi |
| AS-003 | Kullanıcı açıklanabilir öneriyi genel LLM tavsiyesine tercih eder | Farklılaşma zayıf kalabilir | Karşılaştırmalı kullanıcı testi |
| AS-004 | İsteğe bağlı sohbet bağlamı audit kalitesini artırır | Hassas veri maliyeti faydayı aşabilir | Kontrollü, izinli örneklerle kalite değerlendirmesi |
| AS-005 | Kullanıcı öneri kararlarını ve sonuçlarını izlemek ister | Uzun vadeli moat döngüsü oluşmayabilir | Prototip testi ve takip görüşmeleri |
| AS-006 | Sağlayıcılar seçilmiş projeye read-only erişim sunabilir | Entegrasyon mümkün olmayabilir | Resmî API/export belgeleri incelemesi |
| AS-007 | MobileAction/Aykut ürün hakkında anlamlı geri bildirim veya kanal içgörüsü sağlayabilir | Sunum hedefi yanlış kurulabilir | Net amaçlı görüşme |
| AS-008 | Mockup ürün mantığını koddan önce yeterince doğrulayabilir | Teknik riskler geç fark edilebilir | Mockup sonrası ayrı teknik fizibilite incelemesi |

## 5. Bilinçli olarak kullanılmayacak iddialar

Aşağıdaki iddialar yeni kanıt olmadan ürün veya sunum belgelerine kesin bilgi olarak eklenmez:

- Hindistan AI builder pazarının kesin büyüklüğü.
- Belirli bir kullanıcı veya gelir hedefinin ulaşılabilir olduğu.
- Belirli dönüşüm oranları.
- MobileAction'ın Surfacely ile partnerlik veya satın alma isteyeceği.
- MobileAction API erişiminin sağlanacağı.
- Herhangi bir builder sağlayıcısından tüm geçmiş sohbetlerin API ile alınabildiği.
- Geçmiş sohbetlerin kullanıcının bütün problemlerini ortaya çıkaracağı.
- Bir audit önerisinin görünürlük veya geliri kesin artıracağı.

## 6. Bilinen çelişkiler

### CON-001 — Pazar kararı ve demand araştırması

- Güncel karar: Birincil pazar Hindistan.
- Karşıt bulgu: Mevcut demand araştırması problemin Global English pazarlarda daha görünür olabileceğini söylüyor.
- Yönetim: Karar korunur, bulgu Hindistan araştırmasında test edilir.

### CON-002 — Eski acquisition odaklı anlatım

- Tarihsel belgeler MobileAction'ı acquisition hedefi olarak konumlandırır.
- Güncel karar MobileAction/Aykut'u stratejik kanal ve geri bildirim kaynağı olarak konumlandırır.
- Yönetim: Yeni belgelerde güncel karar kullanılır; tarihçe silinmez.

### CON-003 — Tarihsel sayısal iddialar

- `driftguard_v3.md`, mevcut olmayan `research_02` ve `research_03` belgelerine dayandırılan sayılar içerir.
- Yönetim: Kaynaklar bulunana veya araştırma yeniden yapılana kadar bu sayılar doğrulanmış kabul edilmez.

## 7. Karar kapıları

| Kapı | Önce cevaplanması gerekenler | Sonraki çalışma |
|---|---|---|
| G1 — Mockup'a başlama | OQ-001, OQ-004, OQ-020 | `MOCKUP_SPEC.md` |
| G2 — Hindistan araştırmasına başlama | OQ-014, OQ-015, OQ-016 için araştırma tasarımı | `INDIA_RESEARCH_PLAN.md` |
| G3 — Veri entegrasyonu tasarlama | OQ-005, OQ-007–OQ-011 | `DATA_SOURCES.md`, `CONSENT_AND_PRIVACY.md` |
| G4 — Kod kapsamı belirleme | Mockup geri bildirimi ve teknik fizibilite | `CURSOR_BUILD_PLAN.md` |
| G5 — Aykut sunumu | OQ-019, OQ-020, OQ-022 | `DEMO_SCRIPT_AYKUT.md` |

## 8. Güncelleme şablonu

```yaml
id: OQ-XXX
question: "Karar verilecek soru"
status: Open
owner: "Rol veya kişi"
evidence: []
decision_required: true
target_document: "DOSYA.md"
last_updated: "YYYY-MM-DD"
```
