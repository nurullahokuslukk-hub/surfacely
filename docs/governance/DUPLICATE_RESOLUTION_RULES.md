---
id: GOV-DUP-001
title: "Surfacely Tekrar Eden Dosya Çözüm Kuralları"
project: "Surfacely"
document_type: "duplicate_resolution_rules"
version: "1.0.0"
status: "active"
language: "tr"
owner: "Documentation"
created_at: "2026-07-13"
updated_at: "2026-07-13"
depends_on: ["GOV-STD-001", "GOV-FM-001"]
---

# Surfacely Tekrar Eden Dosya Çözüm Kuralları

## Güvenli sıra

1. Dosya adına değil frontmatter `id` alanına bak.
2. Aynı ID varsa `version` karşılaştır.
3. Büyük sürüm eşitse en yüksek semver'i seç.
4. Sürüm eşitse `updated_at`, karar kapsamı ve içerik hash'ini karşılaştır.
5. Yaşayan dosyalarda en yeni onaylı kararları içeren kopyayı canonical aday yap.
6. Kaybedilen bölüm var mı diff ile kontrol et.
7. Seçilmeyen kopyayı silme; `archive/superseded_candidates/` altında sakla.

## Bilinen yaşayan dosyalar

`DECISIONS.md`, `OPEN_QUESTIONS.md`, `TASK_QUEUE.md` ve `PROJECT_STATE.md` paketler boyunca güncellenmiştir. Canonical kopya DEC-2026-011–018 kayıtlarını ve Paket 7 durumunu içermelidir.

## Legacy ayrımı

DriftGuard adlı dosyalar tekrar değil, tarihsel kaynaktır. Surfacely source-of-truth belgelerinin yerine geçmez.

## Yasak davranış

- İşletim sistemi “replace?” sorusuna içeriği karşılaştırmadan toplu evet demek.
- Aynı isimli dosyaları sessizce birleştirmek.
- Eski dosyayı güncel karar sanmak.
- Validation raporunu ürün source-of-truth'u yapmak.

## Sonuç kaydı

Her çakışma için `canonical`, `archived`, `reason`, `version`, `hash` ve `manual_review` alanları raporlanır.

