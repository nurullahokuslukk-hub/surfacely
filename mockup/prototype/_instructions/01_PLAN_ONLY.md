# Aşama 1 — Yalnız plan

## Mod

Cursor Plan Mode. Bu aşamada hiçbir dosya oluşturma veya değiştirme; yalnız belirtilen plan ve durum dosyaları istisnadır.

## Oku

1. `AGENTS.md`
2. `PROJECT_STATE.md`
3. `docs/governance/DECISIONS.md` içindeki `DEC-2026-011`–`018`
4. `workflows/TASK_QUEUE.md` içindeki `TASK-006`
5. Bu klasördeki `90_SOURCE_MAP.md`
6. `docs/experience/MOCKUP_SPEC.md`
7. `docs/experience/PROTOTYPE_ACCEPTANCE_TESTS.md`
8. `99_STATE.md`

Archive kaynaklarını okuma. Çelişki görürsen plan üretmeden kesin dosya ve başlığı raporla.

## Üret

`mockup/prototype/BUILD_PLAN.md` oluştur. En fazla 160 satır olsun ve şunları içersin:

- Yalnız `mockup/prototype/` altında kurulacak dosya ağacı
- React + TypeScript + Vite seçimi
- Aşama 2–6 ile birebir eşleşen yapılacaklar
- Her aşamanın girişleri, çıktıları ve doğrulama kapısı
- Logo ve Türkçe/Hindi yerelleştirme kararı
- Kapsam dışı maddeler
- Bilinen riskler

Plan kod veya uzun UI metni içermesin.

## Kapı

- Plan, production özelliği içermiyor.
- Canonical belgeler değiştirilmiyor.
- Published ana yol ve SpeakSprint korunuyor.
- Ana deneyimde toplam skor yok.
- Export-first derin denetim korunuyor.

Son olarak yalnız `99_STATE.md` içindeki `phase_01` alanını güncelle ve dur. Sonraki dosya: `02_SCAFFOLD.md`.

