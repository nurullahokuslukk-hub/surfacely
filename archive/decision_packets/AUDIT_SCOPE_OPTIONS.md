---
id: PROD-ASO-001
title: "Surfacely Audit Kapsam Seçenekleri"
project: "Surfacely"
document_type: "audit_scope_options"
version: "1.0.0"
status: "decision_required"
language: "tr"
owner: "Product"
created_at: "2026-07-13"
updated_at: "2026-07-13"
depends_on: ["PROD-FREE-001", "DATA-SRC-001", "GOV-FDM-001"]
---

# Surfacely Audit Kapsam Seçenekleri

## FD-001 — Audit nesnesi

### A — Yalnız yayımlanmış uygulama

- Girdi: Store URL ve isteğe bağlı hedef kullanıcı.
- Güçlü yanı: Dışarıdan görünen metadata somut.
- Riski: Henüz yayımlamamış AI builder'ları dışlar.

### B — Yalnız yayımlanmamış proje

- Girdi: Kısa açıklama, hedef kullanıcı ve ürün durumu.
- Güçlü yanı: Builder yolculuğuna erken girer.
- Riski: Sonuç ve gerçek listing kanıtı zayıf.

### C — İki mod; yayımlanmış ana demo yolu — önerilen

- Landing'de “Published app” ve “Pre-launch project” ayrılır.
- Mockup ana hikâyesi yayımlanmış uygulamayı kullanır.
- Pre-launch, daha az güvenli ve farklı çıktı olarak gösterilir.
- Riski: Ekran ve içerik kapsamı büyür; ikinci mod sade tutulmalıdır.

## FD-002 — Kimlik modeli

| Seçenek | Değer | Risk |
|---|---|---|
| Kayıtsız ilk değer — önerilen | En düşük sürtünme | Geçmiş/silme yönetimi sınırlı |
| E-posta ile sonuç | Takip imkânı | İlk değerden önce sürtünme |
| Hesap zorunlu | Proje geçmişi | Erken aşama için ağır |

Önerilen akış: Temel bulguyu kayıtsız göster; kaydetme/izleme için daha sonra hesap seçeneğini anlat. Bu henüz onaylanmış karar değildir.

## FD-005 — Derin audit bağlantısı

| Seçenek | Mockup yaklaşımı |
|---|---|
| Kullanıcı export'u — önerilen | Teknik sağlayıcı iddiası kurmadan kontrol sağlar |
| Read-only OAuth | Gelecek yönü olarak etiketlenir; sağlayıcı doğrulaması gerekir |
| API key | İlk sürümde önerilmez |

## FD-008 — Ham sohbet saklama

- Süresiz saklama: Önerilmez; yüksek risk.
- Kısa süreli işleme: Süre ve amaç için hukuk/teknik karar gerekir.
- İşlem sonrası silme yönü — önerilen: Gerekli türetilmiş bulgu kullanıcı kontrolüyle tutulabilir.

Mockup kesin hukuki süre göstermemeli; “processing complete → raw source scheduled for deletion” gibi temsili durum, politika onayı olmadan prod sözü sayılmamalıdır.

