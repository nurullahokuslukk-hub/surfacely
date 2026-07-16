# Aşama 15 / V2.1 — ürün sadakati, scroll fix, sentetik API yüzeyi

## Amaç

TASK-012 kapsamında: SITE_HOME scroll/kayma düzeltmesi; tanıtımın workspace’i yansıtması; WS_DATA içinde sentetik Developer/API paneli. 17 route değişmez. Gerçek ağ yok; API anahtarı yok.

## Giriş

- TASK-011 / phase_14 tarihsel `completed`
- Founder plan onayı + `OPS-CHG-20260715-003`
- Desktop amendment aktif

## Zorunlu çıktılar

1. Sticky/overflow/anchor scroll fix (SITE_HOME)
2. `site-api` bölümü + nav
3. Hero preview sadakati (rail/list/board/inspector/AI)
4. `WS_DATA` Developer/API paneli (endpoint örnekleri, mock try, sentetik etiket)
5. TR/HI yeni key’ler + parity
6. TD-V2-SCROLL-01 / FIDELITY-01 / API-MOCK-01 → resolved

## Doğrulama

build, V1 218, V2 güncel parity, network 0, overflow 0, gate ≥1024 kuralı.

Sonucu `99_STATE.md` V2.1 bölümüne yaz.
