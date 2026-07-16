---
id: PROD-AOO-001
title: "Surfacely Audit Çıktı Seçenekleri"
project: "Surfacely"
document_type: "audit_output_options"
version: "1.0.0"
status: "decision_required"
language: "tr"
owner: "Product"
created_at: "2026-07-13"
updated_at: "2026-07-13"
depends_on: ["DATA-INS-001", "PROD-FREE-001", "GOV-FDM-001"]
---

# Surfacely Audit Çıktı Seçenekleri

## FD-003 — Çıktı yoğunluğu

### A — Minimal

- Bir ana problem.
- Bir kanıt.
- Bir öneri.
- Avantaj: Çok net.
- Risk: Ürün yüzeysel algılanabilir.

### B — Dengeli — önerilen

- Üç öncelikli bulgu; sayı yalnız demo tasarımıdır.
- Her bulguda gözlem, kanıt, güven, etki hipotezi ve öneri.
- Bir “eksik veri” bölümü.
- Kullanıcı kararı.
- Avantaj: Ürünün açıklanabilirlik farkını gösterir.
- Risk: Metin disiplini gerekir.

### C — Ayrıntılı

- Çok sayıda boyut, benchmark ve öneri.
- Avantaj: Uzman görünümü.
- Risk: Gerçek veri/model olmadan sahte kesinlik ve ekran karmaşası.

## Önerilen demo bulgu türleri

1. Ürün kimliği ile listing mesajı arasında uyumsuzluk.
2. Hedef kullanıcının değer önerisinde görünmemesi.
3. Projede vurgulanan özellik ile dış anlatımın farklılaşması.

Bunlar gerçek model kategorisi değildir; Paket 7'de sentetik proje seçimine göre yazılacak örneklerdir.

## Her bulgunun zorunlu alanları

- `observation`
- `evidence_source`
- `confidence` ve gerekçesi
- `inference`
- `impact_hypothesis`
- `recommendation`
- `user_decision`
- `measurement_status`

## Dil standardı

“Kesin artırır” yerine “test edilmesi önerilen hipotez”; “sistem biliyor” yerine “mevcut veriye göre çıkarım”; ölçülmemiş sonuç için “not measured” kullanılır.

