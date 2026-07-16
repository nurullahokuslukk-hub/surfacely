# Aşama 5 — Derin akış M08–M12 ve alternatif durumlar

## Ön koşul

`phase_01`–`phase_04` passed olmalı.

## Oku

- `99_STATE.md`
- `90_SOURCE_MAP.md` içindeki Aşama 5 bölümü
- `docs/experience/USER_JOURNEYS.md` içindeki derin audit/veri kontrolü bölümleri
- `docs/product/FREE_AUDIT.md`
- `mockup/fixtures/SYNTHETIC_FIXTURES.md`
- `mockup/fixtures/AUDIT_EXAMPLE.md`
- `docs/presentation/AYKUT_DEMO_FINAL.md`
- Bu dosya

## Uygula

Ana yolun devamı:

`M08 → M09 → M10 → M11`, ardından isteğe bağlı `M12`.

M08:

- Gerçek dosya okuma yok; yalnız yerel sentetik seçim.
- Dosya adı: `speaksprint-demo-project-export.zip`
- Seçilmiş proje kapsamı, dahil/hariç alanlar görünür.
- OAuth yalnız gelecekte/kapalı; API key seçeneği yok.
- Kullanıcı export'u reddedip güvenle özete dönebilir.

M09:

- Before/after kanıt karşılaştırması.
- EV-DEMO-01/02/03 görünür ve sentetik etiketli.
- F-003 güveninin ek bağlamla neden değiştiği açıklanır; gerçek dünya doğrulaması denmez.

M10:

- Baseline → öneri → karar → uygulanan değişiklik → sonuç.
- Varsayılan `Not measured`; sahte yüzde/metrik yok.
- Korelasyon nedensellik değildir uyarısı.

M11:

- Kapsamı gör, export'u kaldır, silme talebi ve kapalı gelecekteki bağlantı.
- İşlemler yalnız yerel UI state değiştirir.
- Silme süresi hukuki/production taahhüdü olarak yazılmaz.

M12:

- İlk değer sonrasında isteğe bağlı geçmiş ekranı.
- Hesap zorunluluğu yok.

Alternatif durumlar iki dilde erişilebilir olsun: desteklenmeyen URL, yetersiz kanıt, düşük güven, export reddi, simüle okuma hatası, öneri reddi, belirsiz sonuç. Yetersiz kanıtta sonuç uydurma.

## Doğrula

- M01–M11 kesintisiz ana yol.
- F-001 accepted, F-002 edited, F-003 rejected durumları üretilebilir.
- Dil M08'de değişince export seçimi korunur.
- Ayarlar ve confirmation dialog'ları klavyeyle çalışır.
- `npm run build` geçer.

`99_STATE.md` içinde `phase_05` ve kanıtları güncelle; dur. Sonraki dosya: `06_VERIFY_AND_FIX.md`.

