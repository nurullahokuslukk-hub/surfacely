---
id: OPS-CHG-20260715-004
title: "Surfacely Experience V2.2 — Görsel yeniden tasarım + IDE/tanıtım zenginleştirme"
project: "Surfacely"
document_type: "change_request_instruction"
version: "1.0.0"
status: "completed"
language: "tr"
owner: "Founder"
created_at: "2026-07-15"
updated_at: "2026-07-15"
depends_on: ["OPS-CHG-20260715-003", "OPS-TASK-001"]
---

# V2.2 — görsel yeniden tasarım

## Amaç

Tanıtım ve workspace/IDE’yi baştan aşağı yeni görsel dil, geometrik şekiller ve ek ürün yüzeyleriyle zenginleştirmek. Gerçek ağ/auth yok. Desktop amendment korunur. Teknik borç TD’lerle açılıp kapanır.

## Founder yetkisi

Bu mesaj uygulama yetkisidir. TASK-013.

## Kapsam

- Token / tipografi / site+workspace CSS redesign (mor-beyaz küme terk)
- SITE_HOME: yeni şekiller, ribbon, sinyal haritası, IDE derin bölüm
- Workspace overview pipeline + atlas görselleri
- TR/HI copy genişlemesi; 17 route değişmez
- package.json/lock değişmez; yeni font dependency yok (sistem stack)

## Validation

build, V1/V2 parity, overflow 0, network 0, TD resolved
