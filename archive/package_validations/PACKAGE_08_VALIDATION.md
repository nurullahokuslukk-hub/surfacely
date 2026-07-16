# Surfacely Paket 8 doğrulama raporu

Doğrulama tarihi: 2026-07-13

## Hedef

Tüm güncel belgeleri ve kaynak materyalleri, kullanıcının tercih ettiği tek Cursor inbox klasöründe teslim etmek.

## Kontroller

- Her güncel Surfacely belge adı inbox içinde tek kopyadır.
- Güncel yaşayan dosyalar DEC-2026-011–018 ve Paket 7 durumunu içerir.
- `CURSOR_MASTER_PROMPT.md` dosya yerleşimini ve ilk görev sınırını tanımlar.
- `DUPLICATE_RESOLUTION_RULES.md` dışarıdan eklenen eski paket kopyalarını güvenli çözmek için vardır.
- Kaynak materyaller `SOURCE_` önekiyle ürün belgelerinden ayrılır.
- Markdown frontmatter ID ve bağımlılıkları doğrulanır.
- UTF-8 ve ZIP bütünlüğü test edilir.
- İlk Cursor görevinde ürün kodu yazılması yasaktır.

## Sınır

Kullanıcı daha önceki ZIP'lerden aynı adlı eski dosyaları ayrıca inbox'a eklerse Cursor tekrar çözüm protokolünü uygulamalıdır. Paket 8'in kendi içinde aynı adlı güncel belge tekrarı yoktur.
