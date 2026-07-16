---
id: GOV-RULE-001
title: "Surfacely Repository Kuralları"
project: "Surfacely"
document_type: "repository_rules"
version: "1.0.0"
status: "active"
language: "tr"
owner: "Founder"
created_at: "2026-07-13"
updated_at: "2026-07-13"
depends_on: ["GOV-STD-001", "GOV-DEC-001", "GOV-AGT-001"]
---

# Surfacely Repository Kuralları

## Yapılacaklar

1. Görevden önce state, kararlar, açık sorular ve alan belgesini oku.
2. Gerçek, karar, hipotez ve öneriyi etiketle.
3. Sayısal iddiaya kaynak ve tarih ekle.
4. Değişikliği küçük ve geri alınabilir tut.
5. Her görev sonunda doğrulama çalıştır.
6. Yeni belgenin indeks ve konum haritası etkisini kontrol et.
7. Başarısız kontrolü açıkça kaydet.

## Yasaklar

- Korunan kararı insan onayı olmadan değiştirmek.
- Hindistan kararını “pazar uyumu kanıtlandı” diye yazmak.
- DriftGuard tarihsel rakamlarını doğrulanmış kullanmak.
- Mevcut olmayan `research_02`/`research_03` belgelerini kaynak göstermek.
- Gerçek API, OAuth, model veya backend varmış gibi yazmak.
- Mockup'a gerçek kişi/özel veri koymak.
- Secret, parola veya API anahtarı commit etmek.
- Agent'ın kendi değişikliğini tek başına stratejik olarak onaylaması.
- Başarısız işi tamamlandı işaretlemek.

## Korunan alanlar

`DECISIONS.md`, `THESIS.md` kalıcı tez bölümü, pazar kararı, ICP, veri/gizlilik ilkeleri ve kod kapısı insan onayı gerektirir.

## Çelişki kuralı

Çelişki bulunduğunda tercih uydurulmaz. `CHANGE_REQUESTS.md` formatında kayıt açılır; gerekirse `OPEN_QUESTIONS.md` güncellenir.

