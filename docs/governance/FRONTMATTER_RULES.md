---
id: GOV-FM-001
title: "Surfacely Frontmatter Kuralları"
project: "Surfacely"
document_type: "frontmatter_rules"
version: "1.1.0"
status: "active"
language: "tr"
owner: "Documentation"
created_at: "2026-07-13"
updated_at: "2026-07-13"
depends_on: ["GOV-STD-001"]
---

# Surfacely Frontmatter Kuralları

## Zorunlu kompakt çekirdek şema

Aşağıdaki kompakt çekirdek şema, bütün yaşayan Markdown belgeleri için tekil normatif standarttır. `STANDARD.md` (GOV-STD-001) bu şemayla aynı modeli kullanır.

```yaml
---
id: AREA-TYPE-001
title: "Belge başlığı"
project: "Surfacely"
document_type: "snake_case_type"
version: "1.0.0"
status: "draft"
language: "tr"
owner: "Rol"
created_at: "YYYY-MM-DD"
updated_at: "YYYY-MM-DD"
depends_on: []
---
```

## Genişletilmiş isteğe bağlı alanlar

Şu alanlar belge sınıfına göre isteğe bağlıdır; yalnız ilgili belge için anlamlıysa eklenir, uydurulmaz:

| Alan | Ne zaman |
|---|---|
| `last_reviewed_at`, `review_cycle_days` | Periyodik gözden geçirilen yönetişim belgeleri |
| `generated` | Türetilmiş görünüm dosyaları |
| `source_of_truth_for` | Bir gerçeğin kanonik sahibi belgeler |
| `decision_refs`, `research_refs` | Karar/araştırma kaydına bağlanan belgeler |
| `supersedes` | Önceki belgeyi değiştiren belgeler |
| `append_only` | Yalnız ekleme yapılan kayıt defterleri |

Zorunlu kompakt çekirdek dışındaki bir alanın yokluğu eksiklik sayılmaz.

## Legacy ve arşiv istisnası

Legacy/arşiv belgelerinin (ör. `archive/source_materials/` altındaki `SOURCE_` dosyaları) içerik ve eski frontmatter'ları arşivleme sırasında yeniden yazılmaz. Bu belgeler kompakt çekirdek zorunluluğunun dışındadır ve doğrulama uyarısı olarak raporlanır, hata sayılmaz.

## Kurallar

- `id` değişmez ve repo içinde benzersizdir.
- `project` yalnız `Surfacely` olur.
- `version` semver kullanır.
- Tarihler ISO `YYYY-MM-DD` biçimindedir.
- `depends_on` dosya adı değil belge ID'si içerir.
- Bilinmeyen alan uydurulmaz.
- `updated_at` yalnız içerik değiştiğinde güncellenir.
- Legacy belgenin frontmatter'ı arşiv sırasında yeniden yazılmaz.

## Durumlar

| Durum | Kullanım |
|---|---|
| `draft` | Karar/doğrulama bekliyor |
| `active` | Yaşayan operasyon belgesi |
| `approved_initial` | İlk insan onaylı yön |
| `conceptual` | Uygulanmış özellik değil |
| `blocked` | Dış karar/erişim bekliyor |
| `superseded` | Yeni belge/kararla değiştirildi |
| `archived` | Tarihsel kayıt |

Özel durum eki kullanılabilir; anlamı belgede açıklanmalıdır.

## Sürüm artışı

- Patch: Yazım/link düzeltmesi.
- Minor: Yeni bölüm veya geriye uyumlu açıklama.
- Major: Anlam, kapsam veya source-of-truth değişikliği; insan onayı gerekir.

