---
id: ENG-CUR-001
title: "Surfacely Cursor Kurulum ve Çalışma Planı"
project: "Surfacely"
document_type: "cursor_build_plan"
version: "1.2.1"
status: "active"
language: "tr"
owner: "Engineering"
created_at: "2026-07-13"
updated_at: "2026-07-15"
depends_on: ["GOV-STD-001", "GOV-AGT-001", "ARCH-SYS-001", "UX-MOCK-001"]
---

# Surfacely Cursor Kurulum ve Çalışma Planı

## 1. Yetki sınırı

Cursor ilk aşamada yalnız dokümantasyon deposu ve mockup iskeleti kurar. Backend, gerçek API, OAuth, veritabanı, ödeme, agent servisi veya prod deploy kurmaz.

Sentetik V2 mockup kodu (TASK-011) production sistemini başlatmaz. Production teknik fizibilite ve kod kapsamı kapısı **TASK-010**’da kalır ve `blocked` durumundadır.

## 2. Gerçek repo yapısı

```text
surfacely/
├── README.md
├── AGENTS.md
├── PROJECT_STATE.md
├── INDEX.md
├── docs/
│   ├── governance/
│   ├── product/
│   ├── experience/
│   ├── data/
│   ├── architecture/
│   ├── strategy/
│   ├── research/
│   ├── presentation/
│   ├── workflows/
│   └── handoff/
├── mockup/
│   └── fixtures/
├── workflows/
│   ├── TASK_QUEUE.md
│   ├── change_requests/
│   └── verification/        # MIGRATION_REPORT.md, DUPLICATE_REPORT.md, VERIFICATION_LOG.md
└── archive/
    ├── source_materials/    # SOURCE_ önekli tarihsel/legacy kaynaklar
    ├── decision_packets/
    ├── package_validations/
    └── superseded_candidates/
```

Bu yapı mevcut repoyu yansıtır. Teknoloji ve mockup aracı dosyaları, mockup aracı seçildikten sonra eklenir.

## 3. Güncel görev durumu (TASK_QUEUE gerçeği)

Kaynak: `workflows/TASK_QUEUE.md` (OPS-TASK-001).

| ID | Durum | Anlam |
|---|---|---|
| TASK-006 | `completed` | V1 etkileşimli sentetik prototip tamamlandı (2026-07-15) |
| TASK-010 | `blocked` | Production teknik fizibilite ve kod kapsamı; V2 mockup bunu açmaz |
| TASK-011 | `in_progress` | Surfacely Experience V2 full sentetik mockup’ını aşamalı üret (Aşama 04–05 tamamlandı; sıradaki aday Aşama 06) |

## 4. V2 kapı sırası

1. **Aşama 01–02** — V2 plan paketı (talimat + `V2_*` belgeler).
2. **Aşama 03** — Founder onayı + TASK_QUEUE’da gerçek V2 görevi (`TASK-011` `ready`).
3. **Aşama 02.5** — TD-V2-005 / TD-V2-006 belge remediation (bu belgenin güncel hâli).
4. **Aşama 04–14** — V2 ürün/mockup kodu aşamaları.

**Aşama 04 giriş koşulu (tarihsel giriş kapısı — geçildi):**

- `phase_03` = `passed`
- `TASK-011` = `ready` (gerçek TASK_QUEUE satırı; giriş anında)
- `phase_02_5` = `passed` (TD-V2-005 ve TD-V2-006 `resolved`)
- Ayrı Founder onayı ile Aşama 04’e geçiş mesajı

Yaşayan TASK_QUEUE gerçeği: TASK-011 = `in_progress`; Aşama 04–05 tamamlandı.

Aşama 04, yalnız bu kapılar geçildiğinde başlayabilirdi. TASK-011 sentetik mockup üretimidir; TASK-010 production kapısını açmaz.

## 5. Cursor görev sırası (yaşayan)

Dokümantasyon yerleşimi tamamlanmıştır (INDEX.md kökte, legacy kaynaklar `archive/source_materials/` altında, doğrulama raporları `workflows/verification/` altında).

1. Frontmatter ve link doğrulama kontrollerini her görevde çalıştır.
2. `PROJECT_STATE.md` güncel durumunu koru (türetilmiş; Aşama 02.5’te elle değiştirilmez).
3. Mockup klasörünü yalnız onaylı ekran listesiyle genişlet.
4. Sentetik fixture şemasını (`mockup/fixtures/`) kullan.
5. Sıradaki uygulama adayı **Aşama 06 — marketing site** (`mockup/prototype/_instructions/v2/06_MARKETING_SITE.md`); TASK-011 `in_progress` altında devam eder.
6. İnsan onayı olmadan production koduna veya TASK-010 kapsamına geçme.

## 6. Yaşayan dosyalar

| Dosya | Güncelleme tetikleyicisi | Yazma yetkisi |
|---|---|---|
| `PROJECT_STATE.md` | Her onaylı iş sonunda | Orchestrator önerir, verifier kontrol eder |
| `DECISIONS.md` | Kurucu kararı | Yalnız insan onaylı değişiklik |
| `OPEN_QUESTIONS.md` | Yeni belirsizlik/karar | Agent önerebilir |
| `workflows/TASK_QUEUE.md` | Görev durumu | Orchestrator |
| `workflows/verification/VERIFICATION_LOG.md` | Kontrol sonucu | Verifier |
| `INDEX.md` (kök) | Dosya ekleme/taşıma | Docs görevi + verifier |

## 7. Otomatik güncelleme protokolü

Agent doğrudan serbest metin değiştirmek yerine change request üretir:

```yaml
change_id: CHG-YYYYMMDD-XXX
target_file: PROJECT_STATE.md
reason: "Değişiklik nedeni"
evidence: []
proposed_patch: "Özet"
risk: low
requires_human_approval: false
```

Korunan karar veya kapsam değişikliklerinde `requires_human_approval: true` zorunludur.

## 8. Her görev için workflow

Plan → kaynak oku → değişiklik öner → patch uygula → biçim doğrula → çapraz link kontrol et → kapsam testi → verifier raporu → state güncelle.

Başarısız kontrol state'i “tamamlandı” yapamaz.

## 9. Kontrol listesi

- UTF-8.
- Geçerli frontmatter.
- Benzersiz ID.
- Kırık iç bağlantı yok.
- Kaynaksız sayı yok.
- Eski isim yeni karar gibi kullanılmıyor.
- Hindistan karar/kanıt ayrımı korunuyor.
- Sentetik demo etiketi korunuyor.
- Secret ve gerçek özel veri repoya girmiyor.

## 10. Dynamic workflow sınırı

Aylar süren işler append-only olay kaydı, idempotent adım, run ID, retry sınırı ve insan durdurma noktası taşımalıdır. İlk aşamada bunlar Markdown sözleşmesidir; çalışan agent orkestrasyonu değildir.

## 11. Kod kapısı

**Production kod** ancak mockup geri bildirimi, Hindistan araştırması, ilk veri kaynağı, gizlilik/saklama kararları ve teknik fizibilite (TASK-010) onaylandıktan sonra ayrı kararla başlar.

**Sentetik V2 mockup kodu** (TASK-011 / Aşama 04+) bu production kapısından ayrıdır; gerçek auth/backend/API/OAuth/database/payment/deployment içermez.
