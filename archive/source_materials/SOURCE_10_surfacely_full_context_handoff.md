---
title: "Surfacely — Tam Bağlam Aktarım Dokümanı"
project: "Surfacely"
former_name: "DriftGuard"
doc_type: "context handoff (Claude oturumundan ChatGPT oturumuna geçiş için)"
version: "1.0"
date: "2026-07-13"
founder: "Nurullah Okuşluk"
founder_age: 16
founder_location: "Türkiye"
status: "Pre-MVP — thinking-layer aşaması. Tez kilitli, ICP kilitli, pazar kilitli. Ürün henüz inşa edilmedi, kullanıcı yok, canlı doğrulama yok."
market_current: "Global İngilizce (ABD, İngiltere, Kanada, Avustralya) — kilitli"
market_retired: "Hindistan (v0.1–v3.0 arası birincil pazar varsayımıydı; talep verisi ve MobileAction'ın kendi yapısal önceliği netleştikten sonra terk edildi)"
icp_primary: "Serious Indie AI builder kullanıcıları"
icp_secondary: "Studio AI builder kullanıcıları"
icp_volume_only: "Hobbyist segment (gelir değil, hacim + dataset)"
strategic_channel: "MobileAction / Aykut Karaalioğlu — acquirer değil, network kanalı"
thesis_permanent: "AI builder araçları uygulama üretimini neredeyse ücretsiz hale getirdi → AI ile inşa edilen uygulamalar için yapısal bir keşfedilebilirlik (discoverability) krizi doğdu. Çözüm pivotlanabilir, problem kalıcıdır."
open_decisions:
  - "Door X (AI builder'a native entegrasyon) vs Door Y (bağımsız uygun fiyatlı tier) vs ikisi birden — giriş noktası sıralaması"
  - "Pazar değişkeninin (Global İngilizce) dokümantasyon iskeletine resmi olarak işlenmesi"
source_note: >
  Bu doküman iki kaynaktan sentezlendi: (1) Nurullah'ın projeye yüklediği 9 orijinal
  strateji dosyası (v0.1–v3.0 + research), (2) bu proje için tutulan güncel özet hafıza.
  İki kaynak zaman zaman çelişiyor — özellikle pazar kararında. Çelişki olduğunda bu
  doküman en güncel/nihai kararı esas alır ve çelişkiyi açıkça işaretler. Ayrıca üç
  kritik dış-dünya iddiası (MobileAction–InMobi satın alması, Apple'ın WWDC 25 semantic
  tag açıklaması, AppTweak/Sensor Tower rakip hareketleri) web'den doğrulandı — hepsi
  teyit edildi, kaynaklar Bölüm 6'da.
---

# Surfacely — Tam Bağlam Aktarım Dokümanı

**Bu doküman ne için var:** Bu proje Claude'dan ChatGPT'ye taşınıyor. Bu dosya şu ana kadar netleşen her şeyi — tez, kararlar, tam tarihçe, iskelet yapı, açık sorular — tek yerde topluyor ki yeni oturum sıfırdan başlamasın. Kaynaklar: (1) projeye yüklenmiş 9 orijinal strateji dosyası (v0.1'den v3.0'a + research), (2) bu proje için tutulan güncel hafıza. İkisi zaman zaman çelişiyor; çelişki olduğu her yerde bunu açıkça işaretledim ve nihai/güncel kararı esas aldım. Ayrıca üç önemli dış-dünya iddiasını (aşağıda) web'den doğruladım — hiçbiri hayal ürünü değil, hepsi gerçek ve doğru tarihli.

---

## 0. Hızlı Özet

Surfacely (eski adıyla **DriftGuard**), AI builder araçlarıyla (Lovable, Bolt, Replit, v0 vb.) uygulama yapan kişiler için bir **ASO / keşfedilebilirlik audit aracı**. Kalıcı tez: AI, uygulama üretimini neredeyse ücretsizleştirdi; bu da AI ile inşa edilmiş uygulamalar için yapısal bir keşfedilebilirlik krizi yarattı — çözüm değişebilir ama problem kalıcı.

Şu an ürün henüz inşa edilmedi; proje **"thinking-layer"** aşamasında — tez kilitli, ICP kilitli, pazar kilitli, rakip haritası çıkarılmış. Pazar kararı **Hindistan'dan Global İngilizce pazarlara (ABD, İngiltere, Kanada, Avustralya) döndü** — bu belgedeki en kritik "eski dosyalar vs. güncel karar" çelişkisi budur, Bölüm 4'te tam anlatılıyor. Hedef kitle Serious Indie + Studio (Hobbyist sadece hacim/dataset). MobileAction (Aykut Karaalioğlu üzerinden) acquirer değil, network kanalı. İki stratejik giriş kapısı var (Door X: AI builder'a native entegrasyon, Door Y: bağımsız uygun fiyatlı tier); hangisinin önce geleceği hâlâ açık. Paralel olarak, LLM-destekli geliştirme için sıkı bir markdown dokümantasyon sistemi tasarlanıyor, ama iskeletin dosyalara dökülmesi iki açık ürün sorusu çözülene kadar bilinçli olarak bekletiliyor.

---

## 1. Proje Kimliği

| | |
|---|---|
| **Güncel isim** | Surfacely |
| **Eski isim** | DriftGuard (yüklenen 9 dosyanın tamamında hâlâ bu isim geçiyor — hiçbir dosya yeni isme güncellenmedi) |
| **Kurucu** | Nurullah Okuşluk, 16 yaşında, Türkiye |
| **Kategori** | ASO (App Store Optimization) / AI Discoverability audit aracı |
| **Hedef kullanıcı** | AI builder araçlarıyla ("vibe coding" platformları — Lovable, Bolt, Replit, v0 vb.) uygulama yapan geliştiriciler |
| **Aşama** | Pre-MVP, thinking-layer. Ürün inşa edilmedi, kullanıcı yok, canlı doğrulama yok. Tez / ICP / pazar netleşmiş; rakip haritası çıkarılmış. |
| **Güncel dış mesaj** | "AI builder ile yaptığın app'in bulunmasını sağla." |

---

## 2. Kalıcı Tez ve Pivot Anayasası

### Kalıcı Tez (asla pivotlanmayan kısım)

AI builder araçları uygulama üretimini neredeyse ücretsiz hale getirdi. Build kolaylaştı, distribution çöktü. Pazar her gün binlerce yeni AI-built app yayınlıyor. Bu uygulamaların bulunması, kategorize edilmesi, doğru kullanıcıya gösterilmesi için altyapı yok. Bu problem her yıl büyüyor.

**Kritik ayrım:** Çözüm bir hipotez, problem bir gerçek. Pazar (Hindistan → Global İngilizce), ürün formu (Door X / Door Y), hatta MobileAction ilişkisinin şekli bile pivota tabi. Ama "AI ile inşa edilen uygulamalar için discoverability krizi var" cümlesi pivota tabi değil.

### Pivot Anayasası (4 ilke)

1. **Probleme aşık ol, çözüme değil.** Çözüm yanlış çıkabilir, problem yanlış çıkmaz.
2. **Çözümünü taklit eden çıkarsa pivot et.** (Bu tam olarak oldu — bkz. Bölüm 6.) Aynı çözümü daha iyi yapmaya çalışma; problemin başka bir köşesine geç.
3. **Pivot + öğrenme = sıfır risk.** Her pivot bir tecrübe bırakır, tecrübe geri alınmaz. Kayıp yok, sadece daha donanımlı sonraki tur.
4. **Kapılar kapanırsa daha büyük problemi al, tekrar başla.** Küçülerek değil büyüyerek pivot et. (3 pivot turu ≈ 10 yıl; 10 yıl sonunda 26 yaşında, milyar insanı ilgilendiren bir problemde olunmalı.)

**Davranışsal kural — yeni asistan için önemli:** Nurullah'ın kendi ayrımı şu: *tez-seviyesi kararlar* (kalıcı) ile *çözüm-seviyesi seçimler* (pivotlanabilir) farklı muameleyi hak eder. Yeni bir veri, kalıcı teze değil bir çözüm-seviyesi seçime (pazar, mimari, kanal gibi) meydan okuyorsa, bu normal ve beklenen bir pivot sinyalidir — dramatize edilmemeli. Ama biri "tez yanlış" derse, önce **"hangi sinyali görüyorsun?"** diye sorulmalı; tez o kadar kolay pivotlanmaz.

---

## 3. Şu Anki Kilitli Kararlar

| Değişken | Güncel Karar | Durum |
|---|---|---|
| İsim | Surfacely | Kilitli (dosyalarda hâlâ DriftGuard yazıyor) |
| Pazar | Global İngilizce: ABD, İngiltere, Kanada, Avustralya | Kilitli — Hindistan'dan pivot edildi |
| ICP (birincil) | Serious Indie AI builder kullanıcıları | Kilitli |
| ICP (ikincil) | Studio AI builder kullanıcıları | Kilitli |
| ICP (gelir değil, hacim) | Hobbyist segment | Kilitli — bilinçli olarak müşteri değil |
| MobileAction rolü | Acquirer değil — network kanalı + Aykut Karaalioğlu bağlantısı | Kilitli (v3.0'da düzeltildi) |
| Giriş kapısı (Door X vs Y) | Karar verilmedi | **Açık** |
| Dokümantasyon iskeleti | Tasarlandı, dosyalara dökülmedi | **Beklemede** |

---

## 4. Tam Karar Tarihçesi — Nasıl Buraya Gelindi

Bu bölüm önemli çünkü Nurullah'ın kendi çalışma prensibi "probleme aşık ol, çözüme değil" — yani her çözüm-seviyesi değişikliğin **neden** olduğunu bilmek, o değişikliği tekrar sorgulamamak için gerekli.

### v0.1 (Mayıs 2026 başı) — İlk Çerçeve

İlk tez: *"AI-generated apps semantic drift yaşıyor ve bu ASO'yu bozuyor."* Framing kendi içinde bir kez değişti: "Drift detection tool" → "Semantic infrastructure for AI-generated software." Dört katmanlı genel sistem (Identity Engine, Feature Drift Detection, ASO Optimization, API). Hedef: MobileAction acquisition. Pazar: Hindistan. ICP: vibe coder — segment ayrımı yok, herkes hedef.

Moat ayrımı bu aşamada zaten netti: semantic score / keyword rewrite / clarity analysis kolayca kopyalanabilir; gerçek moat davranışsal dataset + identity graph + AI builder telemetry.

### v1.0 — İlk Gerçeklik Kontrolü

İki kritik gerçek netleşti (ikisini de aşağıda doğruladım, bkz. Bölüm 6):

1. **MobileAction, 7 Mayıs 2026'da InMobi tarafından satın alındı** → acquirer mantığı değişti.
2. **Apple, WWDC 25'te (Haziran 2025) kendi "App Store Tags" sistemini açıkladı** — LLM'lerin app açıklaması/kategori/screenshot gibi metadata'dan otomatik ürettiği, insan onaylı semantic etiketler. Bu, orijinal Layer 1'in (Semantic Identity Engine) doğrudan rekabete girdiği anlamına geliyordu. **("Apple standartları" sorduğun kısım tam olarak bu — Apple'ın platform seviyesinde kendi semantic tagging standardını açıklaması.)**

Bu turda tez genişletildi: "Agent Discovery Optimization" kategorisi, app.json açık standart önerisi, AppTweak/Appfigures alternatif acquirer olarak gündeme geldi.

### v2.0 (2026-05-21) — Hindistan + MobileAction Kısıtı

İki kısıt bilinçli seçildi: Pazar yalnızca Hindistan, acquirer yalnızca MobileAction (InMobi içinde). Tez: MobileAction'ın InMobi sayesinde Hindistan'a açılma derdi var; Hindistan'da AI-generated app patlaması var; DriftGuard bu kesişimde duruyor.

Tam ürün spesifikasyonu bu turda yazıldı: 4 katman (Identity Capture / Drift Sentinel / ASO Engine / Distribution Layer), 3 aşamalı hedef (2026-27 Hindistan'da varsayılan araç → 2027-28 MobileAction partnerlik → 2028-30 acquihire/entegrasyon, $5M–$30M senaryo değerleme), 3 katmanlı hedef kitle, wedge (ücretsiz "AI Visibility Audit," 60 saniye, kayıt yok), conversion (%3-5 free→$19/ay monitoring, stüdyolar $99-199/ay Pro), Hindistan-sıralı roadmap.

Aykut Karaalioğlu'nun gençlere mentorluk verdiği bilgisi "erken ilişki + API erişimi" hipotezini güçlendirdi; 16 yaş dezavantaj değil avantaj olarak konumlandırıldı.

> **Not:** Bu turdaki roadmap ve $ hedefleri artık geçersiz (Hindistan pazarı terk edildiği için) — sadece tarihsel kayıt olarak tutuluyor, güncel plan olarak kullanılmamalı.

### Research 01 — Talep Doğrulama (Mayıs 2026) — Coğrafi Şok

**Soru:** AI app builder kullanıcıları gerçekten ASO/discoverability derdi yaşıyor mu, nerede, ne kadar şiddetli?

**Yöntem:** Deep research agent, 12 aylık pencere (Mayıs 2025–Mayıs 2026), Reddit + Indie Hackers + X/Twitter + Discord + Product Hunt + YouTube yorumları taraması.

**Ana bulgu — talep güçlü:** Topluluk konuşma payı 12 ayda **%15'ten %45'e** çıktı (prompt engineering/deployment/bug ağırlıklıdan → ASO/marketing/"zero users"/store rejection ağırlıklıya). Bu bir faz geçişi; bottleneck production'dan distribution'a kaydı.

**Segment tablosu:**

| Segment | Pain | Davranış |
|---|---|---|
| Hobbyist | Düşük-Orta | Telefonda görmek yeter, ödemez |
| Serious Indie | Saç yangını | Aktif çözüm arıyor, ödeyebilir |
| Studio / Pro | Yüksek | Otomasyon için ödüyor |

**Şok bulgu — coğrafya:** Pain global İngilizce pazarda (ABD, UK, Kanada, Avustralya) konsantre. Hindistan'da "zero user" derdi var ama sırası farklı: Hintli geliştirici önce infrastructure/payment gateway/vendor lock-in derdi yaşıyor, ASO ikinci sırada. **Bu doğrudan v2.0'ın "yalnızca Hindistan" kısıtının zıttına duran bir bulgu.**

**Üç yol açıldı:**
- **Yol A — Pazara uy:** Global İngilizce indie hacker hedefle. AppTweak/Sensor Tower/Appfigures otomatik acquirer havuzuna girer, MobileAction tek opsiyon olmaktan çıkar.
- **Yol B — Hindistan'a inat et:** Ürün ASO+payment+deployment helper'a genişler, karmaşıklaşır, MobileAction tezi korunur; risk: scope şişer, tek geliştirici için 36 aya çıkabilir.
- **Yol C — Hibrit:** Ürün global, distribution önce Hindistan.

Karar bu turda verilmedi — Prompt 2'nin (MobileAction'ın Hindistan'a gerçek önceliği) çıktısı bekleniyordu.

**Veri güveni notu (her zaman geçerli bir prensip):** Research agent'ların trend yönü güvenilir (%15→%45 gibi), ama spesifik rakamlar (thread sayısı, upvote sayısı) yumuşak — agent'lar rakam uydurabilir. Karar verirken trende güven, sayıya iki kez bak.

### v3.0 (2026-05-21) — Tez Konsolidasyonu ve MobileAction Düzeltmesi

Bu turu tetikleyen araştırma değil, **anlama düzeltmesiydi**: O zamanki AI ortak (Claude), "MobileAction acquire eder" tezini Nurullah'ın kendi tezi sanıp veriyi bu yanlış mercekten yorumlamıştı. Düzeltme: kalıcı tez "MobileAction" değil, **AI builder kullanıcılarının discoverability krizi**. MobileAction kanal, problem kalıcı.

Bu turda netleşenler:
- Pivot anayasası (Bölüm 2) operasyonel anayasa olarak yazıldı.
- ICP daraltıldı: Hobbyist değil, **Serious Indie + Studio** birincil hedef (Hobbyist sadece dataset/community kaynağı).
- Dış mesaj değişti: eski *"AI app drift'ini önle"* → yeni *"AI builder ile yaptığın app'in bulunmasını sağla."* Drift detection iç metrik olarak kaldı, dışa vurulmadı — çünkü AppTweak zaten "AI Visibility" ile aynı dili konuşuyordu (bkz. Bölüm 6) ve kullanıcı "drift" değil "bulunma" derdini biliyor.
- **Ama pazar hâlâ Hindistan'da kaldı** — bu sefer "aşamalı timing stratejisi" olarak yeniden çerçevelendi: Hintli geliştiricinin şu an ASO'dan önce infra/payment derdi yaşadığı kabul edildi, ama "2026'da girilirse 2027 ASO patlamasında yerleşik olunur" mantığıyla Hindistan'da ısrar edildi. Bu, Research 01'in **Yol B**'sine yakın bir karardı; market sizing verisiyle destekleniyordu (27 milyon Hintli geliştirici, 2027 sonu 77.400 kümülatif Hintli AI app, global pazarın %18'i — bu rakamlar da "yumuşak," trend yönü olarak okunmalı).

v3.0'ın kendi ifadesiyle: *"önceki versiyonların reddi değil, doğru ifadesi."*

### v3.0 Sonrası — Hindistan'ın Nihai Terk Edilişi

> Yüklenen 9 dosyanın **hiçbirinde bu adım yok** — bu bölüm tamamen güncel hafızaya dayanıyor; v3.0'dan sonraki bir oturumda gerçekleşmiş olmalı.

v3.0'ın Hindistan'da ısrar mantığı ("MobileAction InMobi sayesinde Hindistan'a açılıyor, biz bu dalgaya binelim") sonunda çöktü. İki kanıt:

1. **MobileAction'ın kendi satış öncelikleri:** Hindistan, MobileAction'ın top pazarları arasında değil. Yapısal içgörü: MobileAction iOS-centric, Hindistan ise Android-ağırlıklı; Hindistan MobileAction için bir satış pazarı değil, **Glance entegrasyonu üzerinden operasyonel/backend üssü**. Bu (muhtemelen v3.0'ın referans verdiği ama yüklenmemiş Prompt 2 — MobileAction posture araştırması — çıktısı), v2.0/v3.0'ın "MobileAction Hindistan'a açılmak istiyor, biz o dalgaya binelim" mantığını doğrudan çürüttü.
   - **Bağımsız doğrulama (bu belgeyi hazırlarken bulundu):** InMobi'nin MobileAction'ı satın aldığına dair resmi duyurularda, MobileAction ekibinin **"United States, Europe and Turkey"** üzerinden InMobi'ye katıldığı belirtiliyor — Hindistan açıkça anılmıyor. Ayrıca "Glance," InMobi'nin gerçekten sahip olduğu, Bangalore merkezli tüketici platformu. Bu iki detay, hafızadaki "MobileAction yapısal içgörüsü"nü bağımsız kaynaktan destekliyor.
2. **Community demand verisi:** Research 01'in %15→%45 konuşma payı kayması bulgusu, aynı araştırmanın coğrafi bulgusuyla (pain global İngilizce'de, Hindistan'da değil) birleşince, Hindistan'da ısrarın veri temelinin zayıf olduğu netleşti.

**Sonuç: Research 01'de tanımlanan Yol A seçildi.** Pazar Global İngilizce'ye (ABD, İngiltere, Kanada, Avustralya) kilitlendi. Bunun doğal sonucu olarak acquirer/rakip havuzu da genişledi — MobileAction tek opsiyon olmaktan çıktı, AppTweak ve Sensor Tower gündeme geldi (Bölüm 6).

Aykut Karaalioğlu ilişkisi bu pivotta **kaybolmadı**, sadece gerekçesi değişti: artık "Hindistan'a açılma ortak çıkarı" değil, saf **network / mentorluk / ekosistem zekası** değeri üzerinden konumlanıyor.

### İsim Değişikliği — DriftGuard → Surfacely

Yüklenen dosyaların hiçbirinde bu değişiklik yok; sadece güncel hafızada "Surfacely (formerly DriftGuard)" olarak geçiyor. Gerekçesi bu dokümanların kapsamında değil ve bende doğrulanmış bir kayıt yok.

*(Kişisel yorumum, doğrulanmış değil:* dış mesaj değişimiyle — "drift"i gizle, "bulunma"yı öne çıkar — aynı mantığın isim seviyesine taşınmış hali olabilir: "DriftGuard" ismi hâlâ "drift" kelimesini taşıyor, oysa dışa vurulan vaat artık keşfedilebilirlik. "Surfacely" (surface = yüzeye çıkarmak) bu yeni vaatle daha uyumlu. Bu sadece bir tahmin — gerekçe teyit edilmeli.)*

---

## 5. İki Stratejik Kapı (Door X / Door Y)

- **Door X — AI builder'a native entegrasyon:** Lovable/Bolt/Replit deployment akışına gömülü bir visibility check. Kimse bu pozisyonu tutmuyor şu an — daha defensible.
- **Door Y — Uygun fiyatlı AI visibility tier ($20-50/ay):** AppTweak'in enterprise fiyatlaması ile MobileAction'ın ASO Lite Pack'i arasındaki boşluğu dolduruyor. Gelire daha hızlı ulaşır.
- İkisi birlikte de yürütülebilir; **Door X daha güçlü moat.**
- **Açık soru:** Giriş noktası sıralaması netleşmedi — dokümantasyon iskeletinin dosyalara dökülmesini bekleten iki sorudan biri (Bölüm 10).

Eski mimariyle bağlantı: bu ayrım, v2.0/v3.0'daki "Distribution Layer"ın iki yüzü (AI builder entegrasyonu / API) fikrinin daha net, isimlendirilmiş hali olarak okunabilir — Door X ≈ eski "AI builder entegrasyonu," Door Y ürün stratejisinde ayrı, kendi başına bir tier olarak kristalleşmiş.

---

## 6. Rakip Manzarası (Apple Standartları Dahil)

Aşağıdaki üç iddiayı bu belgeyi hazırlarken web'den doğruladım — hepsi doğru ve doğru tarihli:

- **AppTweak:** "AI Visibility for Apps" (7 Nisan 2026 lansmanı — "AI search'te (ChatGPT vb.) app'lerin nasıl keşfedildiğini ölçüp optimize eden ilk platform" olarak duyuruldu) + **Atlas AI** (10+ yıllık App Store/Google Play verisiyle eğitilmiş kendi intelligence katmanları) + **4 AI agent** (ASO Agent, Ad Agent, Reviews Agent, Reporting Agent — Kasım 2025'ten Mart 2026'ya kadar peyderpey çıktı). Bu, Surfacely'nin çekirdek audit katmanlarını enterprise fiyatlamayla kapsıyor — pivot anayasasının 2. ilkesinin ("çözümünü taklit eden çıkarsa pivot et") canlı örneği. Ayrıca AppTweak kendi pazarlamasında açıkça MobileAction'ı hedef alıyor ("Mobile Action alternatifi" sayfası) ve kendini "sektör lideri" olarak konumlandırıyor — MobileAction'ın bu alandaki görece zayıflayan konumunun bağımsız bir göstergesi.
- **Sensor Tower:** AppMagic'i satın aldı (12 Mayıs 2026) — AppMagic'i kendi SMB/indie-developer tier'ı olarak konumlandırdı. Bu, Sensor Tower'ın 2021'den beri 5. satın alması (Pathmatics, data.ai, VG Insights, Playliner, AppMagic) — enterprise'dan SMB'ye kadar tüm segmentleri tek çatı altında topluyor. Not: AppMagic'in odağı ağırlıklı mobil oyun/SMB intelligence — Surfacely'nin tam nişiyle (AI-built app ASO) birebir çakışmıyor ama genel "acquirer havuzu konsolidasyonu" trendinin parçası.
- **MobileAction:** Indie segmente ~$15/ay ile girdi.
- **Apple (WWDC 25, Haziran 2025):** "App Store Tags" sistemini açıkladı — LLM'lerin app metadata/açıklama/screenshot'tan otomatik ürettiği, insan onaylı semantic etiketler; kullanıcılar bu etiketlerle arama yapabiliyor. Bu, orijinal v0.1/v1.0 mimarisindeki Layer 1 (Semantic Identity Engine) ile doğrudan çakışan platform-seviyesi bir standart — projeyi "identity/semantic" dış mesajından "bulunma/visibility" mesajına kaydıran nedenlerden biriydi.
  - **Yeni bulgu (dosyalarda/hafızada yok, bu doğrulama sırasında bulundu):** Apple, **WWDC 2026'da (Haziran 2026, geçen ay)** bunun üzerine bir adım daha attı — cihaz-üstü zekayla çalışan **"Personalized Collections"** ve **"App Notes"** özelliklerini duyurdu; App Store keşfini genel sıralamalardan kişiselleştirilmiş önerilere kaydırıyor. Bu, Apple'ın "app'i anla → doğru kullanıcıya göster" yönünde ilerlemeye devam ettiğinin tazesi kanıtı. Sana yeni olduğu için ayrıca işaretliyorum — mevcut rekabet haritana eklenmeli, muhtemelen 3A (Rekabet Boşluk Haritası) araştırmasının girdisi olabilir.
- **Sonuç:** Acquirer/rakip havuzu MobileAction'dan AppTweak, Sensor Tower ve potansiyel olarak AI builder platformlarının (Lovable/Bolt) kendisine kaydı.
- **Açık boşluk:** Vibe coding platformları MobileAction'ın iletişiminde hiç yer almıyor — bu boşluk hâlâ açık, Door X'in dayandığı temel varsayım bu.

---

## 7. Ürün Mimarisi (4 Katman — teknik omurga hâlâ geçerli)

- **Identity Capture:** App sinyallerini toplar (store listing, screenshot text, kategori, kullanıcı yorumları, AI builder prompt history).
- **Drift Sentinel:** Semantic kimlik değişimini zaman içinde izler. **İç metrik** — dış arayüzde "monitoring" olarak görünür, "drift" kelimesi dışa vurulmaz.
- **ASO Engine:** Hero katman — skor + somut öneri ("title'a şunu ekle, screenshot 2'yi değiştir, kategoriyi şu yap").
- **Distribution Layer:** İki yüzü var — AI builder entegrasyonu (≈ Door X) ve API (ileride MobileAction/diğer platformlar için, ≈ Door Y'nin altyapısal tarafı).

**Dış mesaj tarihçesi:** "AI app drift'ini önle" (v0.1-v2.0) → "AI builder ile yaptığın app'in bulunmasını sağla" (v3.0, hâlâ geçerli).

---

## 8. Moat / Savunulabilirlik Tezi

**Kopyalanabilirlik tezi (çekirdek moat):** Skor, keyword rewrite, clarity analysis gibi araçlar kopyalanabilir. Yıllara yayılmış time-series drift verisi geriye dönük satın alınamaz. Longitudinal dataset savunulabilir varlık — birikime şimdi başlanmalı.

**Moat inşa sıralaması (güncel plan):**
1. **Şimdi:** community presence + longitudinal data birikimi (time-series audit dataset)
2. **Tekrar eden kullanıcı oluşunca:** closed-loop outcome tracking eklenir
3. **Daha sonra:** kazanılmış kredibilite ve veriyle builder entegrasyon partnerlikleri açılır

---

## 9. Partnerlik için Veri Sınıflandırması

| Katman | Tanım |
|---|---|
| **Sacred data** | Asla dışarı çıkmaz — ham prompt'lar, bireysel trajectory'ler, PII |
| **Product-surface data** | Proprietary intelligence inşa etmek için kullanılır |
| **Publishable aggregates** | Partnerlerle paylaşılması güvenli |

**Kritik uyarı:** MobileAction'a ham veri paylaşmak Surfacely'yi savunulabilir bir acquisition target'tan commodity data vendor'a çevirir.

---

## 10. Dokümantasyon İşletim Sistemi (İskelet Yapısı)

Bu bölüm sadece güncel hafızaya dayanıyor — yüklenen 9 dosyada bu sistemin tasarımına dair içerik yok.

### İlkeler

1. **Source-of-truth discipline:** Bir gerçek, bir yer. *(Bölüm 4'teki "Hindistan vs Global İngilizce" çelişkisi, tam olarak bu ilkenin ihlal edildiğinde ortaya çıkan sorunun canlı bir örneği — v3.0 dosyası hâlâ Hindistan diyor, hafıza Global İngilizce diyor, ve bu iki kaynak hiçbir yerde birbirine referans vermiyor.)*
2. **Derived vs. authored files:** INDEX.md ve STATE.md **asla elle düzenlenmez** — script tarafından üretilir.
3. **Append-only decision ledger:** Kararlar geçmişe dönük silinmez/değiştirilmez, sadece eklenir.
4. **Rule first, file second:** Şema ve standartlar dosyalar yazılmadan önce belirlenir, sonradan retrofit edilmez.

### Dosya Mimarisi

| Dosya | Muhtemel amaç *(isimden ve bağlamdan çıkarım — henüz resmi tanımlanmadı)* |
|---|---|
| `THESIS.md` | Kalıcı problem tezi (Bölüm 2) — asla pivotlanmayan kısmın kayıtlı hali |
| `STANDARD.md` | Paylaşılan şema/standart tanımları — frontmatter alanları, isimlendirme kuralları |
| `GLOSSARY.md` | Terim sözlüğü (Bölüm 15'e benzer, ama resmi kaynak) |
| `STRATEGY.md` | Pazar, ICP, kanal, giriş sırası gibi çözüm-seviyesi stratejik kararlar |
| `PRODUCT.md` | Ürün spesifikasyonu — katmanlar, özellik seti |
| `ARCHITECTURE.md` | Teknik sistem mimarisi |
| `DECISIONS.md` | Append-only karar defteri |
| `INDEX.md` | **Türetilmiş** — tüm dosyaların otomatik üretilen kataloğu |
| `STATE.md` | **Türetilmiş** — projenin güncel durumunun otomatik üretilen özeti |
| `FOCUS.md` | Şu an üzerinde çalışılan tek şey |
| `specs/` | Alt klasör — spesifik özellik/bileşen spesifikasyonları |

> Bu tablo isimlerden ve genel bağlamdan makul çıkarımlarla dolduruldu. Her dosyanın tam kapsamı ve frontmatter şeması henüz resmi olarak yazılmadı — bu tam olarak "scaffold generation beklemede" durumunun sebebi (aşağıda).

### Frontmatter Yaklaşımı

Eski dosyalarda (v0.1–v3.0) fiilen kullanılan alanlara örnek (v3.0'dan): `title`, `project`, `version`, `date`, `status`, `market_primary`, `market_logic`, `icp_primary`, `icp_secondary`, `strategic_channel`, `thesis_permanent`, `thesis_logic`, `pivot_principles` (liste), `research_state` (nested obje), `next_step`.

Yeni sistemde frontmatter'ın rolü daha kesin: her alan **tam olarak bir dosyada** tanımlı olmalı (örn. `market_primary` yalnızca `STRATEGY.md`'de yaşar), diğer dosyalar ona referans verir ama tekrar etmez. `generate_index.py` bunu **doğrular** — aynı alanın iki dosyada çelişen değerlerle tanımlanması, script tarafından yakalanması gereken bir hata sınıfı olur.

### Dinamik Workflow (`generate_index.py` + pre-commit hook)

1. Kaynak dosyalardan biri (örn. `STRATEGY.md`) düzenlenir, frontmatter güncellenir.
2. Commit atılırken git pre-commit hook tetiklenir.
3. `generate_index.py` çalışır: tüm dosyaların frontmatter'ını şema karşısında doğrular (zorunlu alanlar var mı, referanslar geçerli mi, aynı gerçek iki yerde çelişkili tanımlanmış mı).
4. Doğrulama geçerse: `INDEX.md` ve `STATE.md` frontmatter verisinden **yeniden üretilir** — elle dokunulmaz.
5. Doğrulama geçmezse: commit engellenir/uyarılır, kaynak çelişkisi çözülmeden ilerlenemez.

Bu, "makine 100 frontmatter dosyası okur, insan bir türetilmiş özet sayfası okur" ilkesinin işleyiş biçimi.

### Durum: Neden Beklemede

İskelet (dosya + script + hook) henüz gerçek dosyalara dökülmedi. Bilinçli karar: "ürün düşüncesi yeterince olgunlaşmadan iskeleti inşa etmek prematüre." İki açık soru çözülmeden scaffold generation başlamıyor:

1. Door X vs Door Y vs ikisi birden — giriş noktası sıralaması (Bölüm 5)
2. Pazar değişkeninin (Global İngilizce) iskelete kanonik olarak işlenmesi — yani Bölüm 4'teki pivotun resmi dokümana geçirilmesi henüz yapılmadı; şu an bu bilgi sadece hafızada ve bu handoff belgesinde var, proje dosya sisteminde değil.

---

## 11. Kilit İlişkiler

- **Aykut Karaalioğlu:** MobileAction'ın kurucusu ve CEO'su (şu an InMobi bünyesinde — bu belgeyi hazırlarken doğrulandı). Network entry point, potansiyel mentor, ekosistem kanalı — acquirer hedefi değil. İletişim Erdem Çulcu'nun network'ü üzerinden yönetiliyor.
- **Erdem Çulcu:** Aykut'a giden network bağlantısı.
- **Planlanan sunumlar:** Erdem Çulcu ve Aykut Karaalioğlu'na **Temmuz-Ağustos 2026** hedefleniyor. Bugün 13 Temmuz 2026 — **bu pencere şu an aktif/yakın.**
- **Outreach mesajı:** Veri temelli, dialog niyetli (satış değil) olması planlanıyor — henüz taslak hazır değil.

---

## 12. Nurullah ile Çalışma Tarzı — Yeni Asistan için Notlar

- **Plan-then-approve:** Oturumları açıkça scope eder ("bu oturum sadece planlama"), yönü onaylamadan execution'a geçmeyi istemez. MVP framing'e erken atlamak istenmez.
- **Pushback tarzı:** Yumuşatılmış cevap değil, kendi mantığına dayalı direkt pushback tercih eder. Eleştiri onun kendi belirttiği ilkelere dayandırılmalı.
- **Araştırma metodolojisi:** Sıralı deep research prompt'ları (dış AI agent'lara), katmanlı tasarım (talep → rekabet → pazar büyüklüğü/feasibility).
- **Sistem düşüncesi:** Soyut ilkeleri kendi projesindeki somut problemlere bağlayan açıklamalara iyi yanıt verir.
- **Önemli davranış kuralı:** Bir kararın (özellikle tez-seviyesi) yeni veriyle çeliştiği sonucuna varmadan önce **"hangi sinyali görüyorsun?"** diye sor — tez-seviyesi kalıcı taahhütlerle çözüm-seviyesi pivotlanabilir seçimleri ayırt eder.
- **Dil:** Türkçe birincil, İngilizce teknik terimler doğal karışır. Mobil-uyumlu formatlama tercih edilir.

---

## 13. Araçlar ve Kaynaklar

- **Geliştirme ortamı:** Cursor (AI coding agent)
- **Dokümantasyon tooling:** `generate_index.py` (frontmatter doğrulama/üretim scripti), git pre-commit hook
- **Araştırma altyapısı:** Dış deep research AI agent'ları, çok-prompt'lu sıralı metodoloji
- **Rekabet istihbaratı kaynakları:** AppTweak, Sensor Tower, MobileAction, AppMagic
- **Hedef platformlar/dağıtım kanalları:** Lovable, Bolt, Replit, v0; Apple App Store, Google Play

---

## 14. Açık Sorular / Sıradaki Somut Adımlar

- **[Yüksek öncelik, zaman-hassas]** Aykut Karaalioğlu / Erdem Çulcu sunumları — Temmuz-Ağustos 2026 hedefi, şu an aktif pencere.
- Outreach mesajının taslağı — veri temelli, satış değil dialog niyetli.
- Door X vs Door Y sıralaması — henüz karar verilmedi.
- Pazar değişkeninin (Global İngilizce) dokümantasyon iskeletine kanonik olarak işlenmesi.
- Araştırma gündemi: eski "Prompt 3" (market sizing) tamamlandı; yeni bir araştırma turu — **3A (Rekabet Boşluk Haritası)** ve **3B (AI Builder Partnership Feasibility)** olarak iki parçaya bölündü, **henüz çalıştırılmadı**. *(Not: v3.0'daki orijinal Prompt 3'ten farklı bir tur — isim tekrar kullanılmış, karıştırmamak gerek.)* 3B, doğrudan Door X kararını besleyecek; 3A Bölüm 6'daki WWDC 2026 bulgusuyla güncellenmeli.

---

## 15. Hızlı Sözlük

- **ASO:** App Store Optimization
- **ICP:** Ideal Customer Profile
- **Serious Indie:** Aylarca emek vermiş, gerçek ürün çıkarmış, sıfır organik install'dan rahatsız, $5-20/ay ödeyebilir AI builder kullanıcısı
- **Studio:** Profesyonel ekip, birden fazla app yönetir, $50-200/ay ödeyebilir
- **Hobbyist:** Ödemeyen ama hacim/dataset/community sağlayan segment
- **Wedge:** Ücretsiz "AI Visibility Audit" — URL gir, 60 saniyede skor + öneri, kayıt yok
- **Drift / Identity Drift:** AI'ın eklediği feature'ların app'in semantic kimliğini bozması — iç metrik, dışa vurulmaz
- **Door X:** AI builder'a native entegrasyon girişi
- **Door Y:** Bağımsız uygun fiyatlı visibility tier girişi
- **Sacred / Product-surface / Publishable aggregate data:** Partnerlik veri paylaşımı için üç güven katmanı

---

## 16. Kaynak Dosya Envanteri

9 dosyadan **4'ü, diğer 4'ünün birebir kopyası** ("kopyası" = copy) — yani fiilen 5 benzersiz içerik var. Bu, projenin kendi "bir gerçek, bir yer" ilkesinin dosya sisteminde henüz uygulanmadığının küçük ama somut bir kanıtı; Bölüm 10'daki planlanan dokümantasyon sistemi tam olarak bunu çözmeyi hedefliyor. `research_02` (MobileAction posture) ve `research_03` (market sizing) dosyaları v3.0 içinde referans veriliyor ama yüklenen dosyalar arasında yok — bu ikisine dair bilgim yalnızca v3.0'ın onlardan aktardığı özet kadar.

| Dosya | Sürüm | İçerik |
|---|---|---|
| `driftguard_full_memory.md` (+ kopyası) | v0.2 | İlk derin tez — semantic drift framing, Hindistan, MobileAction=acquirer |
| `driftguard_v2.md` (+ kopyası) | v0.2 | İlk tam ürün spesifikasyonu — 4 katman, roadmap, hedef kitle, Hindistan |
| `driftguard_system_map.md` (+ kopyası) | v0.1 | Sistem haritası (İngilizce) — 4 katman, iş modeli, exit yolları |
| `driftguard_v3.md` (+ kopyası) | v0.5 | Tez konsolidasyonu — MobileAction=kanal düzeltmesi, pivot anayasası, hâlâ Hindistan |
| `driftguard_research_01_demand kopyası.md` | v0.3 | Talep doğrulama araştırması — coğrafi şok bulgusu (Hindistan değil global İngilizce) |

---

## Kapanış Notu

Bu belge, Claude (Anthropic) ile yürütülen çalışmanın bugüne kadarki tam durumunu yansıtıyor. ChatGPT'ye aktarılırken önerilen kullanım:

1. **Bölüm 3**'teki kilitli kararları sabit kabul et, tekrar tartışmaya açma.
2. **Bölüm 14**'teki açık soruları — özellikle Door X/Y sıralaması ve Aykut/Erdem sunumları — önceliklendir.
3. **Bölüm 4**'teki tarihçeyi "neden" sorularına cevap için referans olarak kullan, ama roadmap/rakam detaylarını (Hindistan-sıralı olanlar) güncel plan olarak kullanma — onlar geçersiz.
4. **Bölüm 12**'deki çalışma tarzını dikkate al.
5. Uzun vadede: bu belgenin içeriği, Bölüm 10'daki iskelet inşa edilince `THESIS.md` / `STRATEGY.md` / `DECISIONS.md` dosyalarına bölünüp kaynak-doğru haline getirilmeli — bu belge o ana kadarki köprü.
