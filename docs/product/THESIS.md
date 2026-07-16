---
id: PROD-THS-001
title: "Surfacely Ürün Tezi"
project: "Surfacely"
document_type: "product_thesis"
version: "1.0.0"
status: "approved_initial"
language: "tr"
owner: "Founder"
created_at: "2026-07-13"
updated_at: "2026-07-13"
review_cycle: "on_decision_change"
source_of_truth_for:
  - "Kalıcı problem tezi"
  - "Ürünün çözüm sınırı"
  - "Tez doğrulama ilkeleri"
depends_on:
  - "GOV-STD-001"
  - "GOV-DEC-001"
supersedes: []
---

# Surfacely Ürün Tezi

## 1. Belgenin amacı

Bu belge Surfacely'nin hangi kalıcı problemi çözmek üzere kurulduğunu, hangi varsayımların henüz doğrulanmadığını ve ürünün hangi koşullarda yön değiştirebileceğini tanımlar. Özellik listesi veya teknik mimari değildir.

## 2. Tek cümlelik tez

AI destekli araçlarla uygulama üretmek kolaylaştıkça, bu uygulamaların ne olduğunun doğru anlatılması, doğru yüzeylerde bulunması ve doğru kullanıcıya ulaşması ayrı ve büyüyen bir problem hâline gelir; Surfacely bu problem hakkında kanıta dayalı teşhis ve uygulanabilir iyileştirme yönlendirmesi üretmeyi hedefler.

## 3. Problem zinciri

1. AI builder kullanıcısı kısa sürede bir ürün çıkarabilir.
2. Ürün ile mağaza/listing anlatımı arasında anlam kaybı oluşabilir.
3. Ürünün gerçek değeri yanlış veya eksik ifade edilebilir.
4. Potansiyel kullanıcı ürünü bulamayabilir ya da ürünü yanlış anlayabilir.
5. Builder hangi değişikliğin görünürlük veya dönüşüm sonucunu etkilediğini bilemeyebilir.
6. Tek seferlik genel tavsiye, değişikliğin sonucunu izlemediği için öğrenme döngüsünü kapatmaz.

Bu zincirin her halkası araştırmayla ayrı ayrı test edilmelidir. Bir halkanın doğru olması diğerlerinin otomatik olarak doğru olduğu anlamına gelmez.

## 4. Kalıcı olan ve değişebilen

### 4.1 Kalıcı problem

- Uygulamanın gerçek kimliği ile dışarıya anlatılan kimliği arasındaki uyumsuzluk.
- Doğru kullanıcının doğru uygulamayı keşfetmesindeki güçlük.
- Builder'ın hangi değişikliğin hangi sonucu doğurduğunu öğrenememesi.

### 4.2 Değişebilen çözüm

- İlk audit'in girdileri.
- Skorların isimleri ve hesaplama yöntemi.
- Önerilerin sunum biçimi.
- Entegrasyonlar.
- Ücretli katmanlar.
- İlk dağıtım kanalı.

Bir rakip aynı ekranı veya skoru ürettiğinde kalıcı problem terk edilmez; çözüm biçimi yeniden değerlendirilir.

## 5. Güncel pazar kararı ve kanıt durumu

Birincil pazar kararı Hindistan'dır. Bu, kurucunun güncel stratejik kararıdır; pazar-problem uyumunun araştırmayla kesin biçimde kanıtlandığı iddiası değildir.

Mevcut `driftguard_research_01_demand.md` belgesi, discoverability acısının Global English pazarlarda daha görünür olabileceğini ve Hindistan'da ödeme, deployment veya vendor lock-in sorunlarının daha erken gelebileceğini bildirir. Bu karşıt bulgu:

- Silinmeyecek,
- Hindistan kararını kendiliğinden iptal etmeyecek,
- Hindistan araştırmasının temel testlerinden biri olacak,
- Ürünü otomatik olarak çok amaçlı altyapı ürününe dönüştürmeyecek.

## 6. Hedef kullanıcı hipotezi

Güncel birincil hedef, Hindistan'daki Serious Indie AI builder kullanıcılarıdır. Studio segmenti ikinci gelir adayıdır. Hobbyist kullanıcılar öncelikli ödeme müşterisi olarak kabul edilmez.

Bu segmentlerin büyüklüğü, ödeme isteği, kullandığı builder dağılımı ve en önemli problemi henüz doğrulanmış değildir.

## 7. Değer hipotezi

Surfacely'nin değer üretmesi için aşağıdaki zincirin çalışması gerekir:

> Kullanıcının kontrollü olarak verdiği veri → açıklanabilir bulgu → önceliklendirilmiş öneri → kullanıcının kararı → uygulanan değişiklik → ölçülebilen sonuç

Yalnızca genel LLM tavsiyesi üretmek yeterli değildir. Ürün, mümkün olduğunda önerinin hangi kanıta dayandığını ve ne kadar güvenilir olduğunu göstermelidir.

## 8. Ürün ilkeleri

1. **Önce kanıt:** Her bulgu veri kaynağına bağlanır.
2. **Belirsizliği göster:** Eksik veri kesin sonuç gibi sunulmaz.
3. **Az veriyle başla:** İlk audit için gerekli olmayan veri istenmez.
4. **Kullanıcı kontrolü:** Bağlantı, kapsam, saklama ve silme görünür olur.
5. **Eyleme dönüştür:** Bulgular öncelik ve gerekçeyle öneriye çevrilir.
6. **Sonucu izle:** Uzun vadeli değer, öneri-sonuç döngüsünden doğar.
7. **Kapsamı koru:** Hindistan'daki her builder problemi Surfacely'nin problemi değildir.

## 9. Surfacely ne değildir?

- Genel amaçlı AI builder değildir.
- Kod üreten bir IDE değildir.
- Ödeme altyapısı veya deployment platformu değildir.
- Bütün ASO işlevlerini ilk günden sunan tam kapsamlı platform değildir.
- Tek bir skor veya keyword rewrite aracından ibaret değildir.
- MobileAction'a satılmak için var olan bir proje değildir.
- Geçmiş sohbetlerin tamamını zorunlu olarak toplayan bir gözetim ürünü değildir.

## 10. Tezi doğrulayacak kanıtlar

### 10.1 Problem kanıtı

- Hedef kullanıcı görüşmeleri.
- Gerçek proje/listing örneklerindeki anlatım uyumsuzlukları.
- Kullanıcıların hangi noktada zorlandığını gösteren izinli girdiler.

### 10.2 Davranış kanıtı

- Audit'i tamamlayan kullanıcı oranı.
- Öneriyi anlamlı bulan ve uygulamayı seçen kullanıcı oranı.
- Tekrar gelen kullanıcı veya proje oranı.

### 10.3 Sonuç kanıtı

- Öneri öncesi ve sonrası karşılaştırılabilen metrikler.
- Kullanıcının öneriyi kabul, düzenleme veya reddetme nedeni.
- Hangi bağlamda hangi önerinin işe yaradığına ilişkin birikimli kayıt.

Bu metriklerin hedef değerleri henüz belirlenmemiştir.

## 11. Tezi zayıflatacak kanıtlar

- Hedef kullanıcıların discoverability sorununu öncelikli görmemesi.
- Kullanıcıların audit için gerekli asgari veriyi vermek istememesi.
- Önerilerin mevcut ücretsiz araçlardan anlamlı şekilde ayrışmaması.
- Kullanıcıların bulguları uygulamaması veya sonuçları izlemeye ihtiyaç duymaması.
- Hindistan'da seçilen segmentin ödeme, deployment veya dağıtım problemlerini sürekli olarak daha öncelikli görmesi.

Bu bulgular ürün çözümünü, segmenti veya zamanlamayı değiştirebilir. Kalıcı problem tezinin değişmesi ayrı bir kurucu kararı gerektirir.

## 12. Kaynak ve doğrulama notu

Bu belge `DECISIONS.md`, `driftguard_full_memory.md`, `driftguard_v3.md`, `driftguard_research_01_demand.md` ve kullanıcının 2026-07-13 tarihli güncel talimatları karşılaştırılarak hazırlanmıştır. Mevcut olmayan `research_02` ve `research_03` belgelerine dayalı sayılar kullanılmamıştır.

