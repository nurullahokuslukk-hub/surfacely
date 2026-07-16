---
id: OPS-DUPREP-001
title: "Surfacely Tekrar Eden Dosya Çözüm Raporu"
project: "Surfacely"
document_type: "duplicate_report"
version: "1.0.1"
status: "active"
language: "tr"
owner: "Documentation"
created_at: "2026-07-13"
updated_at: "2026-07-13"
depends_on: ["GOV-DUP-001", "ENG-PROMPT-001"]
---

# Surfacely Tekrar Eden Dosya Çözüm Raporu

Bu rapor `DUPLICATE_RESOLUTION_RULES.md` (GOV-DUP-001) uyarınca çakışma/tekrar analizini belgeler.

## 1. Sonuç

**Tekrar eden dosya, çakışan güncel belge veya listede olmayan (sınıflandırılamayan) dosya bulunmadı.** `archive/superseded_candidates/` ve `archive/superseded_candidates/unclassified/` klasörleri kuruldu ancak boş kaldı.

## 2. Kontrol yöntemi

Çözüm kuralına göre dosya adına değil frontmatter `id` alanına bakıldı.

- 48 kanonik belgenin tümünde `id` benzersizdir; aynı ID'ye sahip iki güncel belge yoktur.
- Aynı dosya adına sahip birden fazla kopya yoktur.
- Legacy `SOURCE_` dosyaları (eski DriftGuard belgeleri dâhil) kural gereği tekrar değil tarihsel kaynak sayıldı ve `archive/source_materials/` altında korundu.

## 3. Canonical gösterge doğrulaması

| Gösterge | Beklenen | Bulunan | Sonuç |
|---|---|---|---|
| `DECISIONS.md` sürümü | ≥ 1.1.0 | 1.1.0 | Geçti |
| DEC-2026-011–018 | Mevcut | Sekizi de mevcut | Geçti |
| `PROJECT_STATE.md` sürümü | ≥ 1.2.0 | 1.2.0 | Geçti |
| `TASK_QUEUE.md` TASK-006 | `ready` | `ready` | Geçti |
| `SYNTHETIC_DEMO_PROJECT.md` | SpeakSprint tanımı | Mevcut | Geçti |

## 4. Çakışma kayıt tablosu

| canonical | archived | reason | version | hash | manual_review |
|---|---|---|---|---|---|
| — | — | Çakışma bulunmadı | — | — | Gerekmedi |

## 5. Legacy ayrımı

- `SOURCE_04`–`SOURCE_08` dosyaları legacy DriftGuard frontmatter'ı taşır (`project: "DriftGuard"`) ve `id` alanı yoktur.
- `SOURCE_10` `project: "Surfacely"` taşır (ve `former_name: "DriftGuard"`); ancak `id`'siz tarihsel bir context handoff'tur. Güncel Hindistan kararıyla çelişen eski Global English yönünü (`market_current: "Global İngilizce ... kilitli"`) içerdiği için yalnız arşiv kaynağıdır.

Kural gereği bu dosyaların hiçbiri tekrar değil tarihsel kaynaktır; hiçbiri güncel karar kaynağı değildir ve frontmatter'ları arşivleme sırasında yeniden yazılmadı.
