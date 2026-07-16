---
id: UX-JRN-001
title: "Surfacely Kullanıcı Yolculukları"
project: "Surfacely"
document_type: "user_journeys"
version: "1.0.0"
status: "draft_for_mockup"
language: "tr"
owner: "Product"
created_at: "2026-07-13"
updated_at: "2026-07-13"
review_cycle: "on_flow_change"
source_of_truth_for:
  - "Mockup kullanıcı akışları"
  - "Ekran durumları"
  - "Veri izin anları"
depends_on:
  - "PROD-THS-001"
  - "PROD-DEF-001"
  - "PROD-MVP-001"
supersedes: []
---

# Surfacely Kullanıcı Yolculukları

## 1. Kapsam

Bu belge kodlanacak akışı değil, etkileşimli mockup'ta anlatılacak ürün deneyimini tanımlar. Mockup'taki analiz ve entegrasyonlar örnek veriyle simüle edilecektir.

## 2. Ortak tasarım kuralları

- Kullanıcı hangi verinin neden istendiğini bağlantıdan önce görür.
- Zorunlu ve isteğe bağlı girdiler ayrılır.
- Bağlantı kurulmadan da temel demo/audit akışı görülebilir.
- Her bulgu kanıt, kaynak ve güven seviyesi içerir.
- Eksik veri hata gibi saklanmaz; açıkça gösterilir.
- Kullanıcı öneriyi kabul etmek zorunda değildir.
- Mockup hiçbir yerde gerçek API bağlantısı kurulmuş izlenimi vermez.

## 3. Yolculuk A — Hızlı ücretsiz audit

### Amaç

Kullanıcının düşük sürtünmeyle Surfacely'nin temel değerini anlaması.

### Ön koşul

Kullanıcıda incelenecek bir proje, uygulama fikri veya yayımlanmış listing bulunur. İlk sürümün yalnız yayımlanmış mobil uygulamalarla sınırlı olup olmayacağı açık karardır.

### Akış

| Adım | Kullanıcı eylemi | Sistem davranışı | Gösterilecek güvence |
|---|---|---|---|
| A1 | “Audit başlat” seçer | Audit türlerini açıklar | Demo olduğu belirtilir |
| A2 | Proje/listing URL'si veya kısa açıklama girer | Girilen veriyi özetler | Verinin kullanım amacı |
| A3 | Analiz kapsamını onaylar | Örnek analiz süreci gösterir | Hangi kaynakların kullanıldığı |
| A4 | Sonuç özetini açar | Öncelikli bulguları gösterir | Güven seviyesi ve eksik veri |
| A5 | Bir bulguyu inceler | Kanıt, etki ve öneriyi açar | Gözlem/çıkarım ayrımı |
| A6 | Öneri hakkında karar verir | Kabul, düzenle, reddet veya sonra seçeneklerini gösterir | Kullanıcı kontrolü |
| A7 | Sonraki adımı seçer | Yeni veri ekleme veya sonuçları kaydetme seçeneklerini sunar | Kayıt koşulları henüz açık karar |

### Başarı sinyali

Kullanıcı en az bir bulguyu anlayabilir ve önerinin neden verildiğini açıklayabilir. Ölçülecek eşik henüz belirlenmemiştir.

### Hata/boş durumlar

- URL tanınmıyor.
- Metadata eksik.
- Proje henüz yayımlanmamış.
- Analiz için yeterli bağlam yok.
- Bulgular düşük güvenli.

Bu durumlarda sistem uydurma sonuç üretmek yerine eksik girdiyi belirtir.

## 4. Yolculuk B — İsteğe bağlı derin audit

### Amaç

Kullanıcının seçilmiş proje bağlamını kontrollü biçimde ekleyerek daha ayrıntılı analiz görmesi.

### Akış

| Adım | Kullanıcı eylemi | Sistem davranışı | Gizlilik gereği |
|---|---|---|---|
| B1 | “Daha derin analiz” seçer | Ek veri seçeneklerini listeler | Hiçbiri temel audit için zorunlu gösterilmez |
| B2 | Export yükleme veya gelecekteki read-only bağlantı seçer | Erişim kapsamını önizler | Tüm hesap yerine seçilmiş proje ilkesi |
| B3 | Veri türlerini seçer | Dahil/haricî kapsamı gösterir | Hassas içerik uyarısı ve minimizasyon |
| B4 | Açık onay verir | Mockup'ta örnek içe aktarma gösterir | Saklama ve silme seçeneği görünür olmalı |
| B5 | Derin sonuçları inceler | Temel audit ile yeni bulguları ayırır | Yeni bulgunun hangi ek veriden geldiği |
| B6 | Bağlantıyı veya veriyi yönetir | Kaldırma/silme akışını gösterir | Geri alınabilirlik |

### Geçmiş sohbetler için sınır

- Geçmiş sohbetler otomatik veya gizli biçimde alınmaz.
- Sağlayıcının gerçekten hangi erişimi sunduğu araştırılmadan “API ile tüm sohbetleri alırız” denmez.
- Kullanıcı seçilmiş proje kapsamını görmeli ve onaylamalıdır.
- Ham sohbetlerin saklanması varsayılan kabul edilmez.
- Mockup'ta örnek sohbet sinyalleri sentetik veri olmalıdır.

## 5. Yolculuk C — Bulgu inceleme ve karar

### Amaç

Kullanıcının bir öneriyi körü körüne uygulamak yerine kanıtı değerlendirerek karar vermesi.

### Akış

1. Kullanıcı bulguyu açar.
2. Sistem doğrudan gözlemi gösterir.
3. Sistem olası çıkarımı ayrı alanda gösterir.
4. Sistem öneriyi ve beklenen etki hipotezini gösterir.
5. Kullanıcı kabul, düzenle, reddet veya ertele seçer.
6. Reddederse isteğe bağlı neden seçebilir.
7. Sistem kararı kaydetmenin ne işe yarayacağını açıklar.

### Örnek durum modeli

| Durum | Anlamı |
|---|---|
| New | Henüz incelenmedi |
| Accepted | Kullanıcı uygulamayı planlıyor |
| Edited | Kullanıcı öneriyi değiştirdi |
| Rejected | Kullanıcı uygun bulmadı |
| Deferred | Daha sonra değerlendirilecek |
| Applied | Değişiklik yapıldığı kullanıcı tarafından belirtildi |
| Measuring | Sonuç verisi bekleniyor |
| Measured | Önce/sonra sonucu mevcut |

Mockup'ta bu durumların tümünü göstermek zorunlu değildir; çekirdek demo için gerekli olanlar `MVP_SCOPE.md` tarafından belirlenir.

## 6. Yolculuk D — Zaman içinde değişiklik ve sonuç takibi

### Amaç

Uzun vadeli savunulabilirlik yönünü göstermek: öneri ile sonuç arasındaki ilişkiyi kaybetmemek.

### Akış

1. Kullanıcı kabul ettiği öneriyi işaretler.
2. Uyguladığı değişikliği kaydeder veya gelecekte entegrasyonla doğrular.
3. Sistem başlangıç durumunu korur.
4. Sonuç metriği mevcutsa önce/sonra karşılaştırması gösterilir.
5. Sistem korelasyonu kesin nedensellik gibi sunmaz.
6. Kullanıcı sonucu yararlı, nötr, olumsuz veya belirsiz olarak işaretleyebilir.

Bu akış ilk mockup'ta “gelecek yönü” olarak gösterilebilir. Gerçek metrik toplama ve nedensellik analizi MVP kapsamında değildir.

## 7. Yolculuk E — Veri ve izin yönetimi

### Amaç

Kullanıcının hangi verinin sistemde olduğunu ve bunu nasıl kaldıracağını anlayabilmesi.

### Mockup ekranları

- Bağlı kaynaklar.
- Her kaynağın erişim kapsamı.
- Son senkronizasyon bilgisi — yalnızca görsel örnek.
- Bağlantıyı kesme.
- İçe aktarılan ham veriyi silme.
- Türetilmiş bulguların silinme etkisini açıklama.

Saklama süreleri ve silmenin türetilmiş verilere etkisi `OPEN_QUESTIONS.md` içinde açık tutulur.

## 8. Yolculuk F — Aykut Karaalioğlu demo akışı

### Amaç

Ürünün nasıl çalışacağını, hangi veriyi neden aldığını ve kopyalanması zor yönün nerede oluşacağını kısa bir hikâyeyle göstermek.

### Önerilen sıra

1. Hedef kullanıcı ve problem.
2. Minimum veriyle ücretsiz audit.
3. Kanıtlı bulgu ve açıklanabilir öneri.
4. İsteğe bağlı derin bağlam.
5. Kullanıcının öneri kararı.
6. Gelecekte değişiklik-sonuç döngüsü.
7. Kopyalanabilir ekran ile birikimli öğrenme katmanı arasındaki fark.
8. Açıkça belirtilen doğrulama soruları.

Sunumdaki birincil talep henüz kararlaştırılmadığı için bu belgede geri bildirim, API erişimi veya partnerlik talebi seçilmemiştir.

## 9. Ölçüm adayları

- Audit başlatma ve tamamlama.
- Bulguyu açma.
- Kanıt bölümünü inceleme.
- Öneri kararı verme.
- Ek veri bağlama isteği.
- Kullanıcının bulguyu yararlı bulma değerlendirmesi.

Kesin olay adları ve hedef oranlar sonraki veri dokümanlarında tanımlanacaktır.

