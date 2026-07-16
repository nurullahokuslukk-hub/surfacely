---
id: PROD-DEF-001
title: "Surfacely Ürün Tanımı"
project: "Surfacely"
document_type: "product_definition"
version: "1.0.0"
status: "approved_initial"
language: "tr"
owner: "Founder"
created_at: "2026-07-13"
updated_at: "2026-07-13"
review_cycle: "on_scope_change"
source_of_truth_for:
  - "Ürün tanımı"
  - "Hedef kullanıcı"
  - "Ürün yetenek sınırları"
depends_on:
  - "GOV-STD-001"
  - "GOV-DEC-001"
  - "PROD-THS-001"
supersedes: []
---

# Surfacely Ürün Tanımı

## 1. Kısa tanım

Surfacely, AI builder kullanıcılarının uygulamalarının ne sunduğunu daha doğru ifade etmesine, keşfedilebilirlik problemlerini teşhis etmesine ve hangi iyileştirmeyi neden yapacağını anlamasına yardımcı olmayı hedefleyen bir ürün konseptidir.

Bu aşamada Surfacely çalışan bir yazılım değildir. Güncel teslimat, şirket/uzman görüşmesine uygun **MVP-ready ürün spesifikasyonu ve etkileşimli prototip** olacaktır.

## 2. Kullanıcı ve müşteri ayrımı

| Rol | Güncel tanım | Doğrulama durumu |
|---|---|---|
| Birincil kullanıcı | Hindistan'daki Serious Indie AI builder kullanıcısı | Stratejik karar; saha doğrulaması bekliyor |
| İkincil kullanıcı/müşteri | Küçük veya orta ölçekli studio segmenti | Hipotez |
| Ücretsiz kullanıcı | Hobbyist veya ilk kez audit yapan builder | Hipotez |
| Stratejik paydaş | MobileAction, Aykut Karaalioğlu ve benzeri ekosistem oyuncuları | Kanal/geri bildirim rolü; müşteri varsayılmaz |

## 3. Kullanıcının yapmaya çalıştığı işler

- Uygulamasının dışarıdan nasıl anlaşıldığını görmek.
- Listing veya ürün anlatımındaki anlam boşluklarını bulmak.
- En önemli sorunları öncelik sırasıyla görmek.
- Uygulanabilir öneri almak.
- Önerinin dayandığı veriyi ve güven seviyesini anlamak.
- İleride, yaptığı değişikliğin sonuç üretip üretmediğini izlemek.

## 4. Ürün vaadi

### 4.1 İlk deneyim vaadi

Kullanıcı minimum veriyle bir proje seçer veya tanımlar; sistem açıklanabilir bir audit çıktısı gösterir. Audit, kesin başarı garantisi vermez ve erişemediği veriler hakkında tahmin yürütmez.

### 4.2 Uzun vadeli vaat

Kullanıcının izin verdiği ölçüde proje, öneri, karar, değişiklik ve sonuç ilişkisini izleyerek daha bağlama duyarlı öneriler üretmek.

## 5. Ürün yetenekleri

### 5.1 Ücretsiz audit çekirdeği

- Proje veya yayımlanmış uygulama bağlamını alma.
- Kullanıcının verdiği açıklama ve erişilebilir metadata'yı inceleme.
- Kimlik/anlatım uyumu hakkında bulgu üretme.
- En fazla birkaç öncelikli öneriyi gerekçesiyle gösterme.
- Veri eksikse güven seviyesini düşürme veya ek veri isteme.

Audit'in kesin skor modeli, girdi seti ve öneri sayısı açık karardır.

### 5.2 İsteğe bağlı derin audit

Sağlayıcı ve kullanıcı izin verirse seçilmiş projeye ait ek bağlam kullanılabilir. Geçmiş builder sohbetleri bu bağlamın yalnızca olası bir parçasıdır; zorunlu değildir ve bütün hesap geçmişinin alınması anlamına gelmez.

### 5.3 Gelecekteki izleme katmanı

- Audit sürümleri.
- Kullanıcının kabul ettiği veya reddettiği öneriler.
- Yapılan değişiklikler.
- Erişilebilen sonuç metrikleri.
- Zaman içindeki anlam veya performans değişimi.

Bu katman mockup'ta gösterilebilir fakat mevcut aşamada gerçek entegrasyonla çalışmaz.

## 6. Audit çıktı modeli

Her bulgu en az şu alanları içermelidir:

| Alan | Açıklama |
|---|---|
| Bulgu | Tespit edilen problem veya fırsat |
| Kanıt | Bulguyu destekleyen veri parçası |
| Kaynak | Verinin nereden geldiği |
| Güven | Yüksek, orta veya düşük; gerekçesiyle |
| Etki | Kullanıcı açısından muhtemel önem |
| Öneri | Atılabilecek somut adım |
| Kullanıcı kararı | Kabul, düzenle, reddet veya sonra değerlendir |
| Sonuç durumu | Ölçülmedi, bekleniyor veya ölçüldü |

Skor varsa skor tek başına sunulmaz; açıklama ve kanıtla birlikte gösterilir.

## 7. Veri giriş seviyeleri

| Seviye | Olası girdiler | Kullanım amacı | Durum |
|---|---|---|---|
| L0 | Kullanıcının yazdığı kısa proje açıklaması | İlk bağlam | Mockup için uygun |
| L1 | Kamuya açık mağaza/listing URL'si ve metadata | Anlatım/keşfedilebilirlik incelemesi | Erişim yöntemi doğrulanacak |
| L2 | Kullanıcının seçerek yüklediği dosya veya export | Daha derin bağlam | İsteğe bağlı tasarım |
| L3 | Read-only sağlayıcı bağlantısı | Seçilmiş proje verisini senkronize etme | Gelecek; sağlayıcı desteği belirsiz |
| L4 | Sonuç metrikleri | Öneri-sonuç öğrenmesi | Gelecek; entegrasyon gerekir |

API anahtarlarının kullanıcıdan istenmesi varsayılan yöntem değildir. Mümkünse read-only OAuth veya kullanıcı kontrollü export tercih edilir.

**Mockup notu (V2.1):** Etkileşimli prototipte sentetik bir Developer/API yüzeyi gösterilebilir (örnek endpoint’ler, export/webhook mock). Bu yüzey gerçek ağ çağrısı veya anahtar toplama anlamına gelmez; “sentetik / canlı bağlantı yok” etiketi zorunludur.

**Mockup notu (V2.4):** Workspace’te çoklu sentetik proje listesi (“Projelerim”) ve sürekli izleme şeridi gösterilebilir. Bu, MobileAction benzeri bir *ürün tutumu* (uygulamayı bırakmama / sürekli takip hissi) içindir; MobileAction verisi, canlı mağaza tarama veya gerçek monitoring API’si değildir.

## 8. Geçmiş sohbet verisinin doğru rolü

Geçmiş sohbet verisi şu konularda sinyal sağlayabilir:

- Kullanıcının amaçladığı özellikler.
- Tekrarlanan sorunlar ve kararsızlıklar.
- Ürünün zaman içinde nasıl değiştiği.
- Kullanıcının ifade ettiği hedef kitle ve değer önerisi.

Ancak tek başına şunları kanıtlamaz:

- Uygulamanın gerçekten nasıl çalıştığını.
- Mağaza metadata'sının güncel hâlini.
- Kullanıcıların ürünü nasıl algıladığını.
- Görünürlük veya dönüşüm sonucunu.
- Kullanıcının söylemediği bütün problemleri.

Bu nedenle sohbet geçmişi “tüm sorunları çözen veri” değil, izinli olduğunda diğer kanıtlarla birleştirilecek bağlamsal bir kaynaktır.

## 9. Açıklanabilirlik ve güven dili

Ürün aşağıdaki ayrımı görünür kılmalıdır:

- **Gözlem:** Veride doğrudan görülen şey.
- **Çıkarım:** Gözlemden türetilen olası anlam.
- **Öneri:** Kullanıcının değerlendirebileceği eylem.
- **Sonuç:** Eylem sonrasında ölçülen değişim.

Ölçülmemiş sonuç “iyileşme” olarak yazılamaz. Öneri “garanti” olarak sunulamaz.

## 10. İlk aşamada kapsam dışı

- Gerçek zamanlı çoklu ajan orkestrasyonu.
- Üretim veritabanı ve authentication.
- Gerçek üçüncü taraf API bağlantıları.
- Ödeme sistemi.
- Otomatik uygulama/listing değişikliği.
- Prod deployment, Kubernetes veya Terraform.
- MobileAction entegrasyonu.
- Tam kapsamlı ASO anahtar kelime platformu.
- Payment gateway veya deployment sorunlarını çözme.

## 11. Başarı tanımı

Bu dokümantasyon aşamasının başarısı:

1. Ürün vaadinin tek biçimde anlatılabilmesi.
2. Mockup'taki her ekranın bir kullanıcı işine bağlanması.
3. Her bulgunun veri kaynağı ve güven seviyesiyle gösterilmesi.
4. Simüle edilen işlevlerin gerçekmiş gibi sunulmaması.
5. Aykut Karaalioğlu'nun ürün akışını, alınacak veriyi ve farklılaşma yönünü anlayabilmesi.

Pazar, gelir veya kullanıcı sayısı hedefleri bu belgede doğrulanmış başarı ölçütü olarak kullanılmaz.

## 12. Kaynak notu

Bu tanım `THESIS.md`, `DECISIONS.md`, tarihsel DriftGuard belgeleri ve güncel kullanıcı talimatlarından sentezlenmiştir. Tarihsel fiyat, büyüme ve pazar büyüklüğü tahminleri doğrulanmış ürün kararı sayılmamıştır.

