---
id: PROD-FREE-001
title: "Surfacely Ücretsiz Audit Sözleşmesi"
project: "Surfacely"
document_type: "free_audit"
version: "1.1.0"
status: "approved_for_prototype"
language: "tr"
owner: "Product"
created_at: "2026-07-13"
updated_at: "2026-07-13"
depends_on: ["PROD-DEF-001", "PROD-MVP-001", "DATA-SRC-001"]
---

# Surfacely Ücretsiz Audit Sözleşmesi

## 1. Amaç

Ücretsiz audit, kullanıcıya kayıt veya hassas veri zorunluluğu olmadan Surfacely'nin temel değerini göstermelidir.

Mockup düzeyinde iki karar alınmıştır: temel audit değeri hesap/e-posta zorunluluğundan önce gösterilir (DEC-2026-012) ve mockup ana audit'i üç dengeli sentetik bulgu sunar (DEC-2026-013). Prod düzeyinde kesin çıktı sayısı ve kayıt/saklama modeli hâlâ açıktır; mockup kararları prod algoritmasını bağlamaz.

## 2. Önerilen minimum giriş

| Girdi | Zorunluluk | Neden |
|---|---|---|
| Proje/listing URL'si veya kısa açıklama | Zorunlu aday | İncelenecek nesneyi belirlemek |
| Hedef kullanıcı | İsteğe bağlı | Kimlik uyumunu değerlendirmek |
| Ana değer önerisi | İsteğe bağlı | Kullanıcı niyetiyle dış anlatımı karşılaştırmak |
| E-posta | Zorunlu değil | İlk değer öncesi sürtünmeyi azaltmak |
| Sohbet geçmişi | Zorunlu değil | Yalnız derin audit bağlamı |
| API anahtarı | Yasak/ilk sürüm | Gereksiz güvenlik riski |

## 3. Önerilen çıktı

- Audit kapsam özeti.
- En önemli bulguların kısa listesi.
- Her bulgu için kanıt ve kaynak.
- Güven seviyesi ve eksik veri.
- Somut öneri.
- Önerinin garanti olmadığına dair açık dil.
- Derin audit'e geçiş seçeneği.

Mockup ana audit'i üç sentetik bulgu gösterir (DEC-2026-013). Bu yalnız mockup içerik kararıdır; prod audit algoritmasında kalıcı “tam üç bulgu” kuralı değildir. Prod'da öneri/bulgu sayısı saha testiyle kararlaştırılır ve sabit sayı gerçek kabul edilmez.

## 4. Audit durumları

| Durum | Davranış |
|---|---|
| Yeterli veri | Açıklanabilir bulgular göster |
| Kısmi veri | Düşük/orta güven ve eksik alan göster |
| Yetersiz veri | Sonuç uydurma; ek bağlam iste |
| Desteklenmeyen URL | Manuel açıklama yolu sun |
| Yayımlanmamış proje | Ayrı analiz modu gerektiğini belirt |

## 5. Ücretsizden derin audit'e geçiş

Geçiş, sonuçları gizleyerek zorlanmamalıdır. Kullanıcı önce temel değeri görür; sonra ek verinin hangi yeni soruyu cevaplayacağı açıklanır. Sohbet/export bağlantısı, audit'i “açmak” için zorunlu kapı değildir.

## 6. Veri kullanımı

- Girilen veri yalnız açıklanan audit amacıyla kullanılmalıdır.
- Model geliştirme veya toplu öğrenme ayrı açık tercih gerektirir.
- Kayıtsız kullanımda saklama davranışı ayrıca kararlaştırılmalıdır.
- Mockup hiçbir gerçek veriyi işlemez; sentetik örnek kullanır.

## 7. Başarı adayları

- Audit tamamlama.
- Kullanıcının bulguyu anlaması.
- Kanıtı inceleme.
- Öneriye karar verme.
- Derin audit'i bilinçli seçme.

Hedef oranlar saha doğrulaması olmadan yazılmaz.

## 8. Karar durumu

### 8.1 Mockup için çözülen kararlar

- Published ve pre-launch proje ayrımı; published ana yol (DEC-2026-011).
- İlk değerin hesap/e-posta öncesi gösterimi (DEC-2026-012).
- Mockup ana audit'inde üç dengeli sentetik bulgu (DEC-2026-013).
- Skorsuz ana deneyim; temsili varyant (DEC-2026-014).
- Export-first derin audit yönü (DEC-2026-015).

### 8.2 Prod düzeyinde hâlâ açık kararlar

- Kayıtsız/ham verinin saklama modeli ve süresi.
- Ücretsiz kullanım limiti.
- Dil desteği kapsamı.
- Prod'daki kesin girdi ve çıktı seti.

Mockup kararları bu prod kararlarını otomatik kapatmaz; yalnız etkileşimli prototip içeriğini bağlar.

