# Aşama 03 — Founder onayı ve gerçek workflow kapısı

## Amaç

V2 kodundan önce Aşama 02 planının açıkça kabul edildiğini kaydet ve mevcut gerçek `TASK_QUEUE.md` içinde V2 mockup uygulaması için izinli `ready` görevini oluştur. Bu aşamada ürün koduna dokunma.

## Zorunlu kullanıcı onayı

Cursor'ın **mevcut sohbetindeki** kullanıcı mesajı şu anlamı açıkça taşımalıdır:

> Aşama 02 V2 planını onaylıyorum ve V2 full mockup görevinin TASK_QUEUE içinde ready olarak eklenmesine izin veriyorum. Yalnız Aşama 03 yönetişim kapısını uygula; ürün koduna geçme.

Eski sohbet özeti, talimat dosyasının varlığı veya varsayım onay sayılmaz. Açık onay yoksa hiçbir dosyayı değiştirme; dur.

## Giriş koşulu

- `phase_02` `passed` veya açıklanmış `passed_with_warnings`.
- Üç `V2_*` plan belgesi mevcut ve doğrulanmış.
- `phase_02_founder_approval: pending`.
- `TASK_QUEUE.md` gerçek dosyası okunmuş ve V2 için çakışan görev bulunmamış.

## Gerçek task ID ve status kuralı

1. `TASK_QUEUE.md` içindeki bütün gerçek `TASK-XXX` kimliklerini oku.
2. Aynı anlamda bir V2 görev zaten varsa yeni ID üretme; mevcut satırın durumunu ve onayını raporla, çelişki varsa dur.
3. Yoksa en yüksek gerçek sayısal ID'nin bir sonrasını kullan. Paket hazırlanırken beklenen değer `TASK-011`'dir; dosya değiştiyse tahmin kullanma.
4. Founder açıkça onay verdiği için yeni görev `ready` olabilir. İzinli task yaşam döngüsü dışında status kullanma.
5. TASK-010 `blocked` kalır; V2 sentetik mockup görevi production teknik fizibilite kapısını açmaz.

## İzin verilen değişiklikler

- `workflows/TASK_QUEUE.md`: tek yeni V2 görev satırı, patch sürüm ve `updated_at`.
- V2 `99_STATE.md`: gerçek task ID/status, onay ve Aşama 03 sonucu.

Başka dosya değiştirme. `PROJECT_STATE.md` türetilmiş dosyasını bu aşamada elle düzenleme. `DECISIONS.md` içine kendiliğinden karar ekleme.

## Görev satırı sözleşmesi

Anlam şu olmalı:

- Görev: Surfacely Experience V2 full sentetik mockup'ını aşamalı üret.
- Durum: `ready`.
- Sahip: `Mockup Designer`.
- Bağımlılık: `TASK-006` ve onaylanmış Aşama 02 planı; hücre biçimini mevcut tabloya uyarla.
- Onay: Founder ve onay tarihi.

## Doğrulama

- Dosyada aynı task ID yalnız bir kez mi?
- Yeni satırın status'u izinli mi?
- TASK-006 `completed`, TASK-010 `blocked` kaldı mı?
- Eski task satırları değişmedi mi?
- Root ve ürün kodu değişmedi mi?
- V2 `99_STATE.md` içindeki `v2_task_id` ve `v2_task_status` gerçek satırla birebir mi?

## Çıkış

Başarılıysa:

- `task_queue_mutation_authorized: true`
- `phase_02_founder_approval: passed`
- `v2_task_id: <gerçek ID>`
- `v2_task_status: ready`
- `phase_03: passed`
- `current_phase: "03"`

olarak kaydet. Yalnız yönetişim kapısının sonucunu raporla ve dur. Aşama 04'e geçme.

