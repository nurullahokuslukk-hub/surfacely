---
id: OPS-VER-001
title: "Surfacely Doğrulama Protokolü"
project: "Surfacely"
document_type: "verification_protocol"
version: "1.0.0"
status: "active"
language: "tr"
owner: "Verifier"
created_at: "2026-07-13"
updated_at: "2026-07-13"
depends_on: ["GOV-STD-001", "GOV-RULE-001", "OPS-WF-001"]
---

# Surfacely Doğrulama Protokolü

## Seviye V1 — Biçim

- UTF-8 ve bozuk karakter yok.
- Frontmatter ayrıştırılabilir.
- Zorunlu alanlar var.
- ID benzersiz.
- Dosya adı ve konumu doğru.

## Seviye V2 — Bağlantı

- `depends_on` ID'leri mevcut.
- İç dosya referansları mevcut.
- Index ve location map uyumlu.
- Döngüsel source-of-truth bağımlılığı yok.

## Seviye V3 — Anlam

- Güncel kararlarla çelişki yok.
- Gerçek/karar/hipotez ayrımı var.
- Kaynaksız sayı yok.
- Simülasyon gerçek özellik gibi yazılmıyor.
- Açık soru gizlice kapatılmıyor.

## Seviye V4 — Güvenlik ve gizlilik

- Secret/özel veri yok.
- Veri amacı ve kapsamı açık.
- Ham sohbet zorunlu değil.
- Silme/izin kararları uydurulmuyor.

## Seviye V5 — Teslim

- ZIP bütünlük testi.
- Dosya listesi.
- SHA-256.
- Doğrulama raporu.
- `PROJECT_STATE.md` güncellik kontrolü.

## Sonuç formatı

```yaml
verification_id: VER-YYYYMMDD-XXX
scope: []
checks_passed: []
checks_failed: []
warnings: []
verdict: pass|fail|pass_with_warnings
```

`fail` sonucu görev tamamlanmasını engeller. Verifier kendi bulduğu stratejik sorunu tek başına düzeltemez; change request açar.

