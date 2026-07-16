---
id: PROD-MVP-001
title: "Surfacely Mockup MVP Kapsamı"
project: "Surfacely"
document_type: "mvp_scope"
version: "1.0.0"
status: "approved_initial"
language: "tr"
owner: "Founder"
created_at: "2026-07-13"
updated_at: "2026-07-13"
review_cycle: "on_scope_change"
source_of_truth_for:
  - "Mockup MVP kapsamı"
  - "Simülasyon sınırları"
  - "Kapsam dışı teknik işler"
depends_on:
  - "GOV-DEC-001"
  - "PROD-THS-001"
  - "PROD-DEF-001"
supersedes: []
---

# Surfacely Mockup MVP Kapsamı

## 1. MVP'nin doğru tanımı

Bu aşamadaki MVP, üretimde çalışan bir yazılım değildir. Doğru tanım:

> Aykut Karaalioğlu ve benzeri uzmanlara ürünün kullanıcı akışını, veri mantığını, değerini ve sınırlarını gösterecek MVP-ready spesifikasyon ve etkileşimli mockup.

“API bağlı”, “analiz çalışıyor” veya “veri toplanıyor” gibi ifadeler yalnızca gerçek olduğunda kullanılabilir.

## 2. MVP'nin amacı

- Ürün fikrinin anlaşılabilirliğini test etmek.
- Ücretsiz audit akışını görünür hâle getirmek.
- Hangi verinin neden istendiğini göstermek.
- Açıklanabilir bulgu ve öneri modelini test etmek.
- Geçmiş sohbet verisinin isteğe bağlı rolünü doğru anlatmak.
- Uzun vadeli öneri-sonuç döngüsünü göstermek.
- Hindistan araştırmasından önce ürün sorularını daraltmak.

## 3. MVP kullanıcı hikâyesi

Bir Serious Indie AI builder kullanıcısı, projesini Surfacely'ye tanıtır. Temel audit sonucunda birkaç öncelikli bulgu görür. Her bulgunun kanıtını, güven seviyesini ve önerisini inceler. İsterse seçilmiş proje bağlamını ekleyerek daha derin bir audit görür. Bir öneriyi kabul veya reddeder. Sistem gelecekte bu kararın ve uygulanan değişikliğin sonuçla nasıl ilişkilendirileceğini gösterir.

Bu hikâyedeki analiz ve bağlantılar sentetik örnek verilerle simüle edilir.

## 4. Mockup'ta bulunması gereken ekranlar

| Kod | Ekran | Amaç | Öncelik |
|---|---|---|---|
| M01 | Giriş/değer önerisi | Problemi ve ücretsiz audit'i anlatmak | Zorunlu |
| M02 | Proje girişi | URL veya kısa açıklama almak | Zorunlu |
| M03 | Veri kapsamı/onay | Kullanılan veriyi ve amacı açıklamak | Zorunlu |
| M04 | Audit ilerleme durumu | Simüle analizi dürüstçe göstermek | Zorunlu |
| M05 | Audit özeti | Öncelikli bulguları göstermek | Zorunlu |
| M06 | Bulgu ayrıntısı | Kanıt, güven, etki ve öneriyi göstermek | Zorunlu |
| M07 | Öneri kararı | Kabul, düzenle, reddet veya ertele | Zorunlu |
| M08 | Derin audit veri seçimi | İsteğe bağlı ek bağlamı açıklamak | Zorunlu |
| M09 | Derin audit farkı | Ek verinin hangi bulguyu değiştirdiğini göstermek | Zorunlu |
| M10 | Gelecek sonuç takibi | Öneri-değişiklik-sonuç döngüsünü göstermek | Zorunlu demo ekranı |
| M11 | Veri/izin yönetimi | Kaynak ve silme kontrolünü göstermek | Zorunlu |
| M12 | Proje geçmişi | Audit sürümlerini göstermek | İsteğe bağlı |

## 5. Mockup durum matrisi

| Durum | Gösterilmeli mi? | Not |
|---|---|---|
| Yeterli veri | Evet | Ana demo yolu |
| Eksik veri | Evet | Sistem kesin sonuç üretmemeli |
| Düşük güven | Evet | Güven gerekçesi gösterilmeli |
| URL hatası | Evet | Düzeltebilme yolu bulunmalı |
| Kullanıcı bağlantıyı reddediyor | Evet | Temel audit'e dönüş olmalı |
| Kullanıcı öneriyi reddediyor | Evet | Zorlama olmamalı |
| API bağlantısı başarısız | Hayır/opsiyonel | Gerçek entegrasyon olmadığı için ana kapsam değil |
| Ödeme hatası | Hayır | Ödeme sistemi kapsam dışı |

## 6. Örnek veri kuralları

- Gerçek kullanıcı verisi kullanılmaz.
- Gerçek kişi veya şirketin özel verisi kullanılmaz.
- Demo proje, listing, sohbet ve metrikleri sentetik olarak etiketlenir.
- Sayısal performans artışı garanti gibi gösterilmez.
- Örnek skorun formülü yoksa “temsili” etiketi bulunur.
- MobileAction verisine erişiliyormuş izlenimi verilmez.

## 7. Çalışan, simüle edilen ve kapsam dışı ayrımı

| Katman | Bu aşamadaki durum |
|---|---|
| Markdown ürün belgeleri | Gerçek ve doğrulanmış proje çıktısı |
| Tıklanabilir ekran geçişleri | Mockup içinde çalışır |
| Audit sonucu | Sentetik/önceden hazırlanmış örnek |
| LLM analizi | Çalışmaz; ürün davranışı simüle edilir |
| Sohbet/API bağlantısı | Çalışmaz; izin ve kapsam akışı simüle edilir |
| Metadata çekme | Çalışmaz veya manuel örnek veri kullanır |
| Authentication | Çalışmaz |
| Veri saklama/silme | Politika ve ekran olarak gösterilir; backend yoktur |
| Sonuç takibi | Gelecek ürün yönü olarak simüle edilir |
| Ödeme | Kapsam dışı |

## 8. Kabul kriterleri

Mockup hazır sayılmadan önce:

- Tüm zorunlu ekranlar birbirine bağlanmalıdır.
- Kullanıcı veri bağlantısı yapmadan ana değeri görebilmelidir.
- Her bulgu kanıt ve güven seviyesi içermelidir.
- Gözlem, çıkarım, öneri ve sonuç ayrılmalıdır.
- Sentetik veriler etiketlenmelidir.
- Derin audit'in isteğe bağlı olduğu açık olmalıdır.
- Silme veya bağlantıyı kesme kontrolü görünür olmalıdır.
- Çalışmayan teknik özellikler gerçekmiş gibi sunulmamalıdır.
- Hindistan hedef pazar olarak görünür olmalı; doğrulanmış pazar uyumu iddia edilmemelidir.
- Sunumun sonunda açık doğrulama soruları bulunmalıdır.

## 9. Kapsam dışı

- Üretim kodu.
- Gerçek kullanıcı hesabı.
- Gerçek OAuth/API entegrasyonu.
- API anahtarı toplama.
- Ham sohbet arşivi oluşturma.
- Gerçek analiz modeli veya skor algoritması.
- App Store/Google Play otomasyonu.
- MobileAction API entegrasyonu.
- Billing ve abonelik.
- Payment gateway entegrasyonu veya deployment problemlerini çözme.
- CI/CD, Kubernetes, Terraform ve prod monitoring.
- iOS, macOS veya visionOS uygulaması.
- Hindistan için tamamlanmış fiyatlandırma ve go-to-market planı.

## 10. MVP sonrası sıralama

1. Mockup uzman geri bildirimi.
2. Hindistan odaklı problem ve kullanıcı araştırması.
3. Ücretsiz audit girdi/çıktı sözleşmesinin daraltılması.
4. Veri ve gizlilik modelinin netleştirilmesi.
5. Teknik fizibilite ve sağlayıcı erişim araştırması.
6. Ancak bu doğrulamalardan sonra kod kapsamı kararı.

## 11. Değişiklik kontrolü

Yeni bir ekran veya özellik eklenmeden önce şu sorular cevaplanır:

1. Hangi kullanıcı işini destekliyor?
2. Hangi karara dayanıyor?
3. Hangi veri gerekiyor?
4. Mockup'ta gerçek mi, simülasyon mu?
5. Hangi açık soruyu test ediyor?

Bu cevaplar yoksa özellik MVP kapsamına alınmaz.
