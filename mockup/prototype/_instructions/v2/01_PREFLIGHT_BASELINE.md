# Aşama 01 — V1 baseline ve yönetişim preflight

## Amaç

Hiçbir ürün kodunu veya canonical belgeyi değiştirmeden çalışılan reponun doğrulanmış R2 baseline'dan geldiğini, yönetişim kapılarının açıkça anlaşılmış olduğunu ve V2 planlamasına güvenle başlanabileceğini kanıtla.

## Giriş koşulu

- V2 `99_STATE.md` içinde `phase_01: pending` olmalı.
- Bu talimat paketi doğru iki klasöre yerleştirilmiş olmalı.
- Repo root'unda yalnız dört zorunlu dosya bulunmalı.

Koşul karşılanmıyorsa `phase_01: failed` yap, blocker yaz ve dur.

## İzin verilen değişiklik

Yalnız `mockup/prototype/_instructions/v2/99_STATE.md` içindeki Aşama 01 alanları. Başka dosyaya yazma; geçici build kopyasını repo dışında `mktemp` altında oluştur.

## Önce oku

`00_START_HERE.md`, `90_SOURCE_MAP.md`, `91_FOUNDER_DECISIONS.md`, `92_ROUTE_AND_STATE_CONTRACT.md`, `98_ACCEPTANCE_MATRIX.md` ve `workflows/change_requests/V2_EXPERIENCE_CURSOR.md` ile kaynak haritasındaki yönetişim dosyalarını oku.

## Kontroller

1. `PROJECT_STATE.md`: V1 functional baseline, V2 kodunun başlamadığı, gerçek entegrasyonların bulunmadığı ve TASK-010'un blocked kaldığı doğru mu?
2. `TASK_QUEUE.md`: gerçek en yüksek task ID, TASK-006 durumu ve izin verilen durum akışı nedir? Yalnız raporla; değiştirme.
3. Root dosya kümesi tam olarak dört dosya mı? Kök package.json, lockfile veya `.gitignore` var mı?
4. Paketleme kirliliği: `.DS_Store`, `__MACOSX`, `._*`, `.git`, `node_modules`, `dist` repo teslim ağacında var mı? `.git` çalışan repo metadatasıysa ZIP'e girmemesi gerektiğini not et; silme.
5. Korunan hashler:
   - `mockup/prototype/package-lock.json`: `5d2884be54a269cb28807be081e73b714ed741f677c9f69cc3af03cdbf6f9a4a`
   - `mockup/prototype/package.json`: `dd2c149c3d35b685739bd7e9084c227efe03f50853bd4db333a66a51304e12ad`
   - logo source: `8564fdb72039aa47e1fb52507a6920755ebced9687ed2d9c639063f54763e414`
   - logo final: `087cf8b34aed97d10aed99d586d570ba5effdc8a6a6c7b7cb7c3de6e9565c326`
   - favicon: `619aced4684d09be26dccbf274ce8c60f8fba66c7e36d44ea8ee868f8165f93a`
6. V1 `src/` altında 31 gerçek dosya bulunuyor mu? V2 talimat dosyaları bu sayıya dâhil değildir.
7. V1 build ve TR/HI parity temiz geçici kopyada geçiyor mu?
8. Kaynak taramasında gerçek entegrasyon kodu var mı? Açıklama metinlerinde geçen kelimeleri gerçek çağrıdan ayır.
9. V1 uyarıları ve documentation delta gerçek dosyalarda hâlâ doğru çerçevelenmiş mi?
10. `docs/workflows/CURSOR_BUILD_PLAN.md` ve `CURSOR_MASTER_PROMPT.md` gibi tarihsel/operasyonel belgelerde stale TASK-006=`ready` ifadeleri varsa bunları V2 source-of-truth yapma ve bu aşamada düzeltme; yalnız `documentation_delta` olarak kaydet.

## Önerilen doğrulama komutları

macOS/Linux uyumlu SHA komutu seç:

```bash
sha_file() {
  if command -v shasum >/dev/null 2>&1; then shasum -a 256 "$1"; else sha256sum "$1"; fi
}
```

```bash
find . -maxdepth 1 -type f -exec basename {} \; | LC_ALL=C sort
find mockup/prototype/src -type f | wc -l
sha_file mockup/prototype/package.json
sha_file mockup/prototype/package-lock.json
sha_file mockup/prototype/public/brand/surfacely-mark-source.png
sha_file mockup/prototype/public/brand/surfacely-mark.png
sha_file mockup/prototype/public/brand/favicon.png
```

Temiz kopya build'i:

```bash
tmp_root="$(mktemp -d)"
rsync -a \
  --exclude='.git/' --exclude='.DS_Store' --exclude='__MACOSX/' \
  --exclude='node_modules/' --exclude='dist/' \
  ./ "$tmp_root/surfacely/"
cd "$tmp_root/surfacely/mockup/prototype"
npm ci
npm run build
node tools/check_locale_parity.mjs
```

Kaynak sınırı taraması için en az `rg` ile `fetch\(|XMLHttpRequest|WebSocket|OAuth|apiKey|Authorization|stripe|supabase|firebase` ara; eşleşmeleri elle sınıflandır.

## Çıkış

`99_STATE.md` içinde:

- `phase_01`, `current_phase`, `blocked`, `blocker` alanlarını güncelle.
- Korunan V1 öğelerini yalnız doğrulanmışsa `passed` yap.
- Build/parity sonucunu ve gerçek task queue bulgusunu kısa kanıt olarak ekle.
- Stale tarihsel belge referanslarını warning/documentation_delta olarak yaz; canonical dosyaları değiştirme.

Build/parity, root veya korunan hashlerden biri geçmezse `failed`; düzeltme yapmadan dur. Hepsi geçerse `passed` ya da yalnız tarihsel açık uyarılar varsa `passed_with_warnings` yap ve dur.

