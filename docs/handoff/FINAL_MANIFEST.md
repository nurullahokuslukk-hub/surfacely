---
id: GOV-MAN-001
title: "Surfacely Final Inbox Manifesti"
project: "Surfacely"
document_type: "package_manifest"
version: "1.0.0"
status: "archived"
language: "tr"
owner: "Documentation"
created_at: "2026-07-13"
updated_at: "2026-07-13"
depends_on: ["GOV-FINAL-001", "ENG-PROMPT-001"]
---

# Surfacely Final Inbox Manifesti

Oluşturulma tarihi: 2026-07-13

## Kullanım

Bu paket bilinçli olarak düz klasördür. Cursor önce `CURSOR_MASTER_PROMPT.md` dosyasını uygulayacak, sonra dosyaları kendi mimari konumlarına yerleştirecektir.

## İçerik grupları

- Güncel Surfacely source-of-truth ve çalışma belgeleri.
- Paket doğrulama raporları.
- Legacy DriftGuard Markdown kaynakları.
- İlk araştırma ve handoff kaynakları.
- Kaynak PDF ve DOCX belgeleri.
- Cursor tekrar çözüm ve başlangıç talimatları.

## İlk okunacak dosya

`CURSOR_MASTER_PROMPT.md`

Ardından: `README.md`, `PROJECT_STATE.md`, `DECISIONS.md`, `INDEX.md`, `AGENTS.md`, `RULES.md`.

## Canonical kontrolü

Güncel `DECISIONS.md` sürümü `1.1.0` ve DEC-2026-011–018 kayıtlarını içerir. Güncel `PROJECT_STATE.md` sürümü `1.2.0` olmalıdır. Bu göstergeleri taşımayan aynı adlı dosyalar eski kopya adayıdır.

## Kaynak dosya ilkesi

`SOURCE_` ile başlayan dosyalar tarihsel/araştırma materyalidir. Cursor bunları ürün kararı olarak kullanmaz ve `archive/source_materials/` altında korur.

## Veri güvenliği

Paket sentetik mockup verisi dışında gerçek kullanıcı verisi, secret veya API anahtarı içermez.

