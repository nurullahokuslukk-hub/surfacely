# Aşama 2 — İzole prototype scaffold

## Ön koşul

`99_STATE.md` içinde `phase_01: passed` olmalı. Değilse dur.

## Oku

- `AGENTS.md`
- `mockup/prototype/BUILD_PLAN.md`
- `99_STATE.md`
- Bu dosya

Başka ürün belgesini bu aşamada yükleme.

## Yap

Yalnız `mockup/prototype/` altında Vite + React + TypeScript projesi kur.

Asgari yapı:

```text
mockup/prototype/
├── public/brand/
├── src/
│   ├── app/
│   ├── components/
│   ├── data/
│   ├── i18n/
│   ├── screens/
│   ├── styles/
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── README.md
```

Kurallar:

- Dependency'leri minimum tut.
- Runtime network isteği ekleme.
- Backend, API istemcisi, auth, database ve analytics paketi ekleme.
- Root'a package/build dosyası koyma.
- Şimdilik yalnız derlenen boş AppShell ve M01 placeholder oluştur; ürün akışını yazma.
- `_instructions/` ve onaylı logo kaynak dosyasını koru.

## Doğrula

```bash
cd mockup/prototype
npm install
npm run build
```

Build başarısızsa düzelt; gizleme. `99_STATE.md` içindeki `phase_02`, `commands` ve `warnings` alanlarını güncelle ve dur. Sonraki dosya: `03_BRAND_AND_I18N.md`.

