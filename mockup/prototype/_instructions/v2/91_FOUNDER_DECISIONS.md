# Founder kararları — Surfacely Experience V2

Bu dosya V2 mockup uygulaması için kilitli seçimleri kaydeder. Cursor farklı bir seçenek seçemez.

## Sabit seçimler

| Alan | Seçim | Uygulama sonucu |
|---|---|---|
| Findings | Liste varsayılan + board geçişi | Aynı finding nesneleri iki görünümde gösterilir; filtre/selection korunur. Board ayrı bir veri modeli değildir. |
| Sol navigasyon | Sade menü + açılabilir audit grubu | Sürekli açık bir dosya ağacı yoktur. Auditler tek, erişilebilir disclosure grubu içinde bulunur. |
| Dil | Türkçe + Hindi tam eşitlik | Türkçe varsayılan; her görünür anahtar Hindi'de birebir vardır. İngilizce UI eklenmez. |
| AI | Bağlamsal AI yardımcı mockup'ı | Seçili finding/evidence bağlamında önerilen eylemler gösterilir; gerçek model çağrısı, genel chat veya otomatik karar yoktur. |

## Görsel yön

- Etkileyici, renkli, modern ve veri açısından zengin bir ürün anlatımı.
- MobileAction benzeri enerji ve ürün görünürlüğü bir referans hissidir; layout, metin, illüstrasyon, ikon veya bileşen kopyalanmaz.
- Surfacely markası, mevcut logo renkleri ve kanıt→öneri→karar→sonuç zinciri tasarımın özgün omurgasıdır.
- Pazarlama sayfasında dekoratif boş bloklar yerine gerçek mockup önizlemeleri, sentetik tablolar, bulgu kartları ve audit akışının anlaşılır görselleri kullanılır.
- Renk, bilgi hiyerarşisini destekler. Her alanı aynı anda parlatan, okunabilirliği düşüren bir “gökkuşağı dashboard” yapılmaz.

## Tam mockup akışı

1. Ziyaretçi Surfacely'nin ne yaptığını pazarlama sayfasında anlar.
2. `Şimdi dene` ile hesap ekranına gitmeden sentetik proje denemesine girer.
3. Kapsamı görür, simüle analizi çalıştırır ve üç bulgudan oluşan ilk değeri görür.
4. En az bir bulguyu açabilir, kanıtı inceleyebilir ve karar etkileşimi yapabilir.
5. `Kaydet ve devam et` ile deneme state'i ve kararlar korunarak doğrudan workspace'e geçer.
6. Workspace'te overview, audits, findings, evidence, history ve data controls alanlarını tıklayabilir.

## AI yardımcı sınırı

İzinli bağlamsal eylem örnekleri:

- Kanıtı özetle.
- Bulguyu daha basit açıkla.
- İki kanıtı karşılaştır.
- Önerinin hangi kanıta dayandığını göster.
- Bir sonraki doğrulama adımını taslakla.

Her çıktı sentetik/örnek olarak etiketlenir ve kaynak kanıt kimliklerine bağlanır. AI şunları yapamaz:

- Kullanıcı adına bulguyu kabul/reddetmek.
- Kanıt olmayan iddia veya metrik üretmek.
- Uygulamada değişiklik yaptığını söylemek.
- Arka planda çalışan gerçek analiz, model veya veri bağlantısı izlenimi vermek.

## Korunan kararlar

- V1 functional baseline tarihsel kayıttır, final görsel tasarım değildir.
- İlk değer öncesi hesap zorunlu değildir.
- Audit düşük sürtünmeli ve veri-minimum kalır.
- Deep audit export-first mockup olarak kalır; API key seçeneği yoktur.
- Tek toplam skor gösterilmez.
- Bütün demo verileri sentetiktir; SpeakSprint örneği korunabilir.
- Gerçek auth/backend/API/OAuth/database/payment/deployment/analytics yoktur.

## Masaüstü kapsam amendment (2026-07-15) — aktif

Kaynak: `93_DESKTOP_SCOPE_AMENDMENT.md` (V2-AMD-DESKTOP-001). Bu bölüm önceki mobil ürün layout beklentilerini **supersede** eder; tarihsel mobil maddeler silinmez.

| Alan | Seçim |
|---|---|
| SITE_HOME | 390 px dahil telefonda okunabilir/kullanılabilir |
| Try / Workspace / ALT | Yalnız ≥1024 px tam ürün |
| &lt;1024 px (SITE_HOME dışı) | Desktop-required gate; yeni route değil; state korunur |
| Mobil ürün UI | Bottom nav / mobil rail / mobil board / mobil IDE **yapılmaz** |
| Doğrulama | Tam ürün: 1024/1280/1440/1920; küçük ekran: SITE_HOME + gate |
| UA sniffing | Yasak; tek merkezi viewport guard |

## Historical / superseded — do not execute (mock auth)

Aşağıdaki adımlar TASK-021 öncesi mock auth akışına aittir; yaşayan ürün akışında **çalıştırılmaz**.

5. (eski) `Kaydet ve devam et` ile ancak ilk değerden sonra mock giriş/kayıt ekranına gelir.
6. (eski) Yerel form doğrulamasıyla mock hesap oluşturur veya mock giriş yapar.
7. (eski) Deneme bağlamı kaybolmadan workspace'e taşınır.

Eski masaüstü tablosu: Try / Auth / Workspace / ALT (AUTH_* route'ları kaldırıldı; yaşayan route sayısı 14).

