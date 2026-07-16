---
id: DATA-DICT-001
title: "Surfacely Veri Sözlüğü"
project: "Surfacely"
document_type: "data_dictionary"
version: "1.0.0"
status: "conceptual"
language: "tr"
owner: "Data"
created_at: "2026-07-13"
updated_at: "2026-07-13"
depends_on: ["DATA-SRC-001", "DATA-PRV-001", "DATA-INS-001"]
---

# Surfacely Veri Sözlüğü

## 1. Sınıflar

- **Public:** Kamuya açık içerik.
- **User-provided:** Kullanıcının doğrudan verdiği veri.
- **Confidential:** Proje dosyası, özel sohbet veya yetkili platform verisi.
- **Personal:** Bir kişiye bağlanabilen veri.
- **Derived:** Sistem tarafından üretilen bulgu/skor.

## 2. Çekirdek alanlar

| Alan | Tür | Kaynak | Sınıf | Amaç | Saklama |
|---|---|---|---|---|---|
| `project_id` | ID | Surfacely | Derived | Proje ayrımı | Açık karar |
| `project_title` | Text | Kullanıcı/listing | Public/User-provided | Tanımlama | Açık karar |
| `project_summary` | Text | Kullanıcı | User-provided | Niyet bağlamı | Açık karar |
| `target_audience` | Text | Kullanıcı | User-provided | Kimlik uyumu | Açık karar |
| `listing_url` | URL | Kullanıcı | Public | Metadata kaynağı | Açık karar |
| `listing_snapshot` | Object | Platform/public | Public | Audit anını koruma | Açık karar |
| `source_type` | Enum | Sistem | Derived | Kanıt kökeni | Audit ömrü |
| `source_scope` | Text | İzin sistemi | Confidential | Erişim kapsamı | Bağlantı ömrü |
| `raw_content` | Text/Object | Export/API | Confidential/Personal olabilir | Derin analiz | Varsayılan kısa/geçici; karar gerekli |
| `evidence_id` | ID | Sistem | Derived | İzlenebilirlik | Bulgu ömrü |
| `observation` | Text | Sistem | Derived | Doğrudan gözlem | Bulgu ömrü |
| `inference` | Text | Sistem | Derived | Olası anlam | Bulgu ömrü |
| `confidence` | Enum/Object | Sistem | Derived | Belirsizlik | Bulgu ömrü |
| `recommendation` | Text | Sistem | Derived | Eylem | Proje ömrü |
| `user_decision` | Enum | Kullanıcı | User-provided | Öğrenme | Açık karar |
| `change_record` | Object | Kullanıcı/platform | Confidential | Önce/sonra bağı | Açık karar |
| `outcome_metric` | Object | Platform | Confidential/Aggregate | Sonuç ölçümü | Açık karar |
| `consent_record` | Object | Sistem | Personal | İzin kanıtı | Hukuki inceleme gerekli |
| `deletion_status` | Enum | Sistem | Derived | Silme takibi | İşlem kaydı politikası gerekli |

## 3. Yasak alanlar

- Düz metin API anahtarı.
- Parola.
- Gereksiz ödeme bilgisi.
- Audit amacıyla gerekmeyen kimlik belgesi.
- Kullanıcının seçmediği tüm hesap sohbet arşivi.

## 4. Enum adayları

`confidence`: `low`, `medium`, `high`

`user_decision`: `accepted`, `edited`, `rejected`, `deferred`

`outcome_status`: `not_measured`, `waiting`, `measured`, `inconclusive`

`source_type`: `synthetic`, `user_input`, `public_listing`, `user_export`, `authorized_platform`, `outcome_report`

## 5. Veri kalitesi

Her kaynak kaydı `captured_at`, kaynak türü ve proje kapsamı taşımalıdır. Bilinmeyen değer boş/unknown olmalı; model tarafından doldurulmamalıdır.

Bu sözlük şema değildir. Kesin tip, zorunluluk ve saklama süreleri teknik ve hukuki doğrulamadan sonra sürümlenecektir.

