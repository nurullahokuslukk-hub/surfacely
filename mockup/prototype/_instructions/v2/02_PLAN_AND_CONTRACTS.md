# Aşama 02 — V2 planı, ekran haritası ve TR/HI copy sözleşmesi

## Amaç

V2 ürün koduna dokunmadan uygulanabilir üç plan belgesi oluştur. Bu aşamanın çıktısı Founder'ın kod öncesi son inceleme paketidir.

## Giriş koşulu

- `phase_01` yalnız `passed` veya açıklanmış `passed_with_warnings` olmalı.
- `phase_02: pending` olmalı.
- Preflight blocker olmamalı.

## İzin verilen değişiklikler

- Oluştur: `mockup/prototype/V2_BUILD_PLAN.md`
- Oluştur: `mockup/prototype/V2_SCREEN_MAP.md`
- Oluştur: `mockup/prototype/V2_COPY_CONTRACT.md`
- Güncelle: yalnız V2 `99_STATE.md`

`src/`, V1 belgeleri, canonical docs, task queue ve change request değiştirilmez.

## V2_BUILD_PLAN.md zorunlu içeriği

1. Baseline kimliği ve korunan hashler.
2. Founder seçimleri ve kapsam dışı maddeler.
3. Aşama 04–14 sırası, her aşamanın yazabileceği dosya alanı ve rollback noktası.
4. Additive migration: V1 varsayılanı korunurken `?experience=v2` preview; Aşama 06 sonrası V2 varsayılan, `?experience=v1` geri dönüşü Aşama 13'e kadar korunur.
5. Önerilen `src/v2/` modül ağacı: app/state/routes, components, screens/site, screens/try, screens/auth, screens/workspace, data ve styles.
6. Mevcut V1 finding/fixture/i18n modelinden yeniden kullanılacaklar; kopya veri modeli üretmeme kuralı.
7. Dependency planı: varsayılan `0` yeni dependency; React/CSS/native SVG.
8. Test/verification kapıları ve Aşama 13 bağımsız doğrulaması.
9. Risk tablosu: state kaybı, locale drift, responsive üç panel, V1 regresyonu, sentetik/gerçek karışması, sahte auth/AI algısı.
10. Documentation delta: English-only V1 referans ile yeni TR/HI canonical V2 copy contract ayrımı.

## V2_SCREEN_MAP.md zorunlu içeriği

Her route için tablo halinde:

- Kimlik ve aile.
- Kullanıcı amacı.
- Giriş state'i ve çıkış state'i.
- Birincil/ikincil CTA.
- Geri hedefi.
- Desktop/tablet/mobile düzeni.
- Empty/loading/error/simulated durumları.
- Sentetik veri etiketi.
- Sağ inspector davranışı.
- İlgili kabul kriterleri.

`92_ROUTE_AND_STATE_CONTRACT.md` içindeki bütün görünüm kimlikleri kapsanmalı. Marketing → try → results → auth → workspace ana yolu ayrıca tek bir state transition tablosuyla gösterilmeli.

## V2_COPY_CONTRACT.md zorunlu içeriği

- Türkçe canonical key isimleri ve aynı satırda Hindi karşılığı.
- Site, try, auth, workspace, findings, evidence, AI helper, data controls, edge states, ayarlar ve global durum etiketlerinin tamamı.
- Form label, yardım, validasyon, success ve error metinleri.
- `mock`, `sentetik`, `ağ isteği yok`, `bu oturum`, `ölçülmedi` gibi güven sınırı metinleri.
- İngilizce yalnız kanıt/fixture içindeki kaynak metinse korunur ve `lang="en"` ile işaretlenir.
- Hindi makine transliterasyonu veya Türkçe fallback içeremez; doğal Devanagari metin gerekir.
- Aşama başına copy key bütçesi ve parity kontrolü.

Bu dosya English-only `MOCKUP_COPY.md` gövdesini değiştirmez; V2 görünür UI için yeni canonical TR/HI sözleşmesidir.

## Plan kalite kapısı

- Bütün Founder seçimleri en az bir ekran, state alanı ve kabul kriterine izlenebilir mi?
- İlk değer auth öncesi mi?
- Liste/board aynı finding nesnesini mi kullanıyor?
- Audit disclosure erişilebilir mi?
- AI yardımcı yalnız bağlamsal ve sentetik mi?
- Mobil düzen üç paneli sıkıştırmak yerine review/decision moduna dönüşüyor mu?
- V1 geri dönüş yolu açık mı?
- Yeni dependency veya gerçek entegrasyon yok mu?

## Doğrulama

Üç belgede beklenen başlıkları ve route kimliklerini `rg` ile kontrol et. Ardından kaynak değişmemiş olmasına rağmen korunma kanıtı için build ve locale parity'yi yeniden çalıştır. Üç plan dosyasının birbirine ve paket dosyalarına göreli yol referanslarını doğrula.

## Çıkış ve zorunlu durma

`99_STATE.md` içinde `phase_02`, `current_phase`, oluşturulan dosyalar ve plan warnings alanını güncelle. `phase_02_founder_approval: pending` kalır.

Plan başarılı olsa bile **Aşama 03'e geçme**. Founder'a şu özeti ver ve dur:

- Ekran sayısı ve aileleri.
- Önerilen dosya/modül ağacı.
- State aktarım sözleşmesi.
- TR/HI key kapsamı.
- Açık riskler ve değişiklik yapılacak V1 giriş noktaları.
- Aşama 03 için kullanılması gereken açık onay cümlesi.

