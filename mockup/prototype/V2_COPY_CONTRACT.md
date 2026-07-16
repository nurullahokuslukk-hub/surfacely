# Surfacely Experience V2 — Copy Contract (TR canonical + HI)

Bu dosya V2 görünür UI için **canonical Türkçe** ve **doğal Hindi (Devanagari)** sözleşmesidir. `docs/experience/MOCKUP_COPY.md` English referans gövdesini değiştirmez. İngilizce UI dili eklenmez. İngilizce yalnız kaynak kanıt/fixture temalarında `lang="en"` ile korunabilir.

**Parity kuralı:** Her `key` benzersizdir; TR ve HI dolu; boş/fallback yok. Uygulama: `src/v2/i18n/tr.ts` + `hi.ts`. V2 anahtarları `tools/check_locale_parity.mjs` ile V1 dictionary’ye karıştırılmaz.

**V1 baseline parity:** Mevcut `218/218` sonucu **V1 baseline parity** etiketidir. Bu sonuç `V2_COPY_CONTRACT` anahtarlarını doğrulamaz.

**Çevrilmez (özel ad / id):** `Surfacely`, `SpeakSprint`, `F-001`…`F-003`, `EV-DEMO-…`, örnek domain.

**Doğal Hindi:** Devanagari karakter varlığı tek başına doğrulama değildir; anlam Türkçe ile eşdeğer doğal cümle olmalıdır.

---

## Global / güven sınırı

| key | tr | hi |
|---|---|---|
| `status.persistent` | Sentetik prototip • Demo verisi • Canlı platform bağlantısı yok | सिंथेटिक प्रोटोटाइप • डेमो डेटा • कोई लाइव प्लेटफ़ॉर्म कनेक्शन नहीं |
| `common.synthetic` | Sentetik | सिंथेटिक |
| `common.demoData` | Demo verisi | डेमो डेटा |
| `common.notRealUserData` | Gerçek kullanıcı verisi değildir | यह वास्तविक उपयोगकर्ता डेटा नहीं है |
| `common.noNetwork` | Ağ isteği yok | कोई नेटवर्क अनुरोध नहीं |
| `common.mock` | Mock | मॉक |
| `common.thisSession` | Bu oturum | यह सत्र |
| `common.notMeasured` | Ölçülmedi | मापा नहीं गया |
| `common.simulated` | Simülasyon | सिमुलेशन |
| `common.exampleOnly` | Yalnızca örnek veri | केवल उदाहरण डेटा |

## Ayarlar / dil / a11y

| key | tr | hi |
|---|---|---|
| `settings.title` | Ayarlar | सेटिंग्स |
| `settings.close` | Kapat | बंद करें |
| `settings.language` | Dil | भाषा |
| `settings.reduceMotion` | Hareketi azalt | गति कम करें |
| `settings.reduceMotionHint` | Animasyonları ve geçişleri en aza indirir. | एनीमेशन और संक्रमण कम करता है। |
| `settings.resetDemo` | Demoyu sıfırla | डेमो रीसेट करें |
| `settings.resetDemoHint` | Örnek akışı baştan başlatır; dil ve hareket tercihi korunur. | उदाहरण प्रवाह फिर से शुरू होता है; भाषा और गति प्राथमिकता बनी रहती है। |
| `settings.dialogLabel` | Ayarlar paneli | सेटिंग्स पैनल |
| `meta.nameTr` | Türkçe | Türkçe |
| `meta.nameHi` | हिन्दी | हिन्दी |
| `aria.openSettings` | Ayarları aç | सेटिंग्स खोलें |
| `aria.closeDialog` | Diyaloğu kapat | डायलॉग बंद करें |
| `tooltip.synthetic` | Sentetik demo verisi | सिंथेटिक डेमो डेटा |
| `aria.skipToContent` | İçeriğe atla | सामग्री पर जाएँ |
| `aria.footerNav` | Site alt bilgi gezinme | साइट फ़ुटर नेविगेशन |
| `loading.generic` | Yükleniyor | लोड हो रहा है |
| `empty.generic` | Gösterilecek öğe yok | दिखाने के लिए कोई आइटम नहीं |
| `error.generic` | Bir şeyler ters gitti — bu yalnız yerel prototip | कुछ गलत हुआ — यह केवल स्थानीय प्रोटोटाइप है |
| `success.generic` | Tamam | हो गया |

## Site — header, hero, değerler, nasıl çalışır, çalışma alanları, ilk değer, güven, CTA

| key | tr | hi |
|---|---|---|
| `site.nav.product` | Ürün | उत्पाद |
| `site.nav.how` | Nasıl çalışır | कैसे काम करता है |
| `site.nav.limits` | Veri kontrolü | डेटा नियंत्रण |
| `site.nav.api` | Developer API | डेवलपर API |
| `site.nav.signals` | Sinyal haritası | सिग्नल मानचित्र |
| `site.ctaTry` | Şimdi dene | अभी आज़माएँ |
| `site.ctaLogin` | Giriş | लॉग इन |
| `site.noAccountNeeded` | İlk bulguyu görmek için hesap gerekmez. | पहला निष्कर्ष देखने के लिए खाता आवश्यक नहीं। |
| `site.hero.eyebrow` | AI ürünleri için netlik ve bulunabilirlik çalışma alanı | एआई उत्पादों के लिए स्पष्टता और खोज योग्यता का कार्यक्षेत्र |
| `site.hero.headline` | Ürününüzü daha net anlatın. Doğru kullanıcılar tarafından daha kolay keşfedilin. | अपने उत्पाद को अधिक स्पष्टता से समझाएँ। सही उपयोगकर्ताओं द्वारा अधिक आसानी से खोजे जाएँ। |
| `site.hero.body` | Surfacely; ürün sayfanızı, mağaza listenizi ve seçtiğiniz kanıtları inceler. Kimlik ve anlatım boşluklarını bulur, bunları öncelikli bulgulara ve test edilebilir iyileştirmelere dönüştürür. | Surfacely आपके उत्पाद पृष्ठ, स्टोर लिस्टिंग और चुने गए प्रमाणों की जाँच करता है। पहचान और संदेश संबंधी अंतर ढूँढता है, और उन्हें प्राथमिकता वाले निष्कर्षों तथा जाँच योग्य सुधारों में बदलता है। |
| `site.hero.previewBadge` | Örnek proje | उदाहरण परियोजना |
| `site.ribbon.kicker` | Kanıt → bulgu → karar → takip — tek ürün hikâyesi | प्रमाण → निष्कर्ष → निर्णय → ट्रैक — एक उत्पाद कहानी |
| `site.geo.aria` | Dekoratif geometrik atlas arka planı | सजावटी ज्यामितीय एटलस पृष्ठभूमि |
| `site.signals.title` | Sinyal atlası | सिग्नल एटलस |
| `site.signals.body` | Ürün anlatımı, bulunabilirlik ve kanıt zinciri aynı yüzeyde okunur; skor vaadi yoktur. | उत्पाद संदेश, खोज योग्यता और प्रमाण श्रृंखला एक ही सतह पर पढ़ी जाती है; स्कोर का वादा नहीं। |
| `site.signals.s1t` | Anlatım sinyali | संदेश सिग्नल |
| `site.signals.s1b` | Vaat, ilk ekran ve listing aynı hikâyeyi mi anlatıyor? | क्या वादा, पहला स्क्रीन और लिस्टिंग एक ही कहानी बताते हैं? |
| `site.signals.s2t` | Keşif sinyali | खोज सिग्नल |
| `site.signals.s2b` | Hedef kitle ve kullanım senaryosu mağaza sinyallerinde görünüyor mu? | क्या लक्षित दर्शक और उपयोग परिदृश्य स्टोर संकेतों में दिखते हैं? |
| `site.signals.s3t` | Karar sinyali | निर्णय सिग्नल |
| `site.signals.s3b` | Her öneri kabul / red / sonra ile oturumda izlenebilir. | हर सुझाव स्वीकार / अस्वीकार / बाद में के साथ सत्र में ट्रैक होता है। |
| `site.ideDeep.title` | Ürün IDE’si gibi çalışma alanı | उत्पाद IDE जैसा कार्यक्षेत्र |
| `site.ideDeep.body` | Rail, bulgu listesi, kanıt inspector ve sentetik API paneli — gerçek uygulamaya yakın bir masaüstü deneyimi. | रेल, निष्कर्ष सूची, प्रमाण इंस्पेक्टर और सिंथेटिक API पैनल — वास्तविक ऐप के करीब डेस्कटॉप अनुभव। |
| `site.ideDeep.f1` | Genişleyen audit grubu ve bağlamsal inspector | विस्तार योग्य ऑडिट समूह और प्रासंगिक इंस्पेक्टर |
| `site.ideDeep.f2` | Liste / board bulgu görünümleri | सूची / बोर्ड निष्कर्ष दृश्य |
| `site.ideDeep.f3` | Developer API paneli — yerel mock, anahtarsız | डेवलपर API पैनल — स्थानीय मॉक, बिना कुंजी |
| `site.values.title` | Üç temel değer | तीन मुख्य मूल्य |
| `site.values.clarity.title` | Doğru anlatım | सही संदेश |
| `site.values.clarity.body` | Ürün vaadinizle sayfadaki mesajların uyuşup uyuşmadığını görün. | देखें कि आपका उत्पाद वादा पृष्ठ के संदेशों से मेल खाता है या नहीं। |
| `site.values.findability.title` | Daha iyi bulunabilirlik | बेहतर खोज योग्यता |
| `site.values.findability.body` | Hedef kitle, kategori ve kullanım senaryosu sinyallerindeki boşlukları yakalayın. | लक्षित दर्शक, श्रेणी और उपयोग परिदृश्य संकेतों में अंतर पकड़ें। |
| `site.values.evidence.title` | Kanıta bağlı iyileştirme | प्रमाण-आधारित सुधार |
| `site.values.evidence.body` | Her bulguyu kaynağı, önerisi ve karar geçmişiyle birlikte yönetin. | हर निष्कर्ष को उसके स्रोत, सुझाव और निर्णय इतिहास के साथ प्रबंधित करें। |
| `site.how.title` | Nasıl çalışır | कैसे काम करता है |
| `site.how.step1.title` | Kanıtı seç | प्रमाण चुनें |
| `site.how.step1.body` | Ürün URL’si, listing veya kısa ürün bağlamı. | उत्पाद URL, लिस्टिंग या संक्षिप्त उत्पाद संदर्भ। |
| `site.how.step2.title` | Bulguları incele | निष्कर्ष देखें |
| `site.how.step2.body` | Netlik, kimlik ve bulunabilirlik boşluklarını kanıtlarıyla gör. | स्पष्टता, पहचान और खोज योग्यता के अंतर प्रमाणों के साथ देखें। |
| `site.how.step3.title` | Karar ver ve öğren | निर्णय लें और सीखें |
| `site.how.step3.body` | Önerileri kabul et, reddet veya sonraya bırak; sonuçları zaman içinde takip et. | सुझाव स्वीकार करें, अस्वीकार करें या बाद के लिए रखें; परिणाम समय के साथ ट्रैक करें। |
| `site.workspaces.title` | Ürünün temel çalışma alanları | उत्पाद के मुख्य कार्यक्षेत्र |
| `site.workspaces.body` | Bulgular, kanıtlar, kararlar ve geçmiş — aynı ürün hikâyesinin parçaları. | निष्कर्ष, प्रमाण, निर्णय और इतिहास — एक ही उत्पाद कहानी के भाग। |
| `site.workspaces.findings.title` | Bulgular | निष्कर्ष |
| `site.workspaces.findings.body` | Öncelikli netlik ve bulunabilirlik boşluklarını liste veya board görünümünde inceleyin. | प्राथमिकता वाले स्पष्टता और खोज अंतर सूची या बोर्ड दृश्य में देखें। |
| `site.workspaces.evidence.title` | Kanıt zinciri | प्रमाण श्रृंखला |
| `site.workspaces.evidence.body` | Her bulguyu seçtiğiniz girdilerdeki kaynak sinyallerine bağlayın. | हर निष्कर्ष को आपके चुने इनपुट के स्रोत संकेतों से जोड़ें। |
| `site.workspaces.decisions.title` | Kullanıcı kararları | उपयोगकर्ता निर्णय |
| `site.workspaces.decisions.body` | Öneriyi kabul edin, reddedin veya sonraya bırakın; karar sizde kalır. | सुझाव स्वीकार करें, अस्वीकार करें या बाद के लिए रखें; निर्णय आपके पास रहता है। |
| `site.workspaces.history.title` | Geçmiş ve sonuç takibi | इतिहास और परिणाम ट्रैकिंग |
| `site.workspaces.history.body` | Ne değiştiğini ve hangi sonucun ölçüldüğünü zaman içinde görün. | समय के साथ देखें कि क्या बदला और कौन सा परिणाम मापा गया। |
| `site.firstValue.title` | Hesapsız ilk değer | बिना खाते पहली वैल्यू |
| `site.firstValue.body` | Birkaç adımda ilk bulguyu görün; kaydetmek isterseniz mock hesap akışına geçersiniz. | कुछ चरणों में पहला निष्कर्ष देखें; सहेजना चाहें तो मॉक खाता प्रवाह पर जाएँ। |
| `site.firstValue.flow1` | Ürün URL’si veya kısa açıklama gir | उत्पाद URL या संक्षिप्त विवरण दर्ज करें |
| `site.firstValue.flow2` | Audit kapsamını seç | ऑडिट दायरा चुनें |
| `site.firstValue.flow3` | Örnek sonuçları gör | उदाहरण परिणाम देखें |
| `site.firstValue.flow4` | En az bir bulguyu aç | कम से कम एक निष्कर्ष खोलें |
| `site.firstValue.flow5` | Kaydetmek isterse mock hesap akışına geç | सहेजना हो तो मॉक खाता प्रवाह पर जाएँ |
| `site.trust.title` | Veri kontrolü sizde | डेटा नियंत्रण आपके पास |
| `site.trust.point1` | Yalnız seçtiğiniz girdiler kullanılır. | केवल आपके चुने गए इनपुट उपयोग होते हैं। |
| `site.trust.point2` | Parola veya API anahtarı istemez. | पासवर्ड या API कुंजी नहीं माँगता। |
| `site.trust.point3` | Kullanıcı kararı olmadan değişiklik yapmaz. | आपके निर्णय के बिना कोई बदलाव नहीं करता। |
| `site.trust.point4` | Bu tanıtım önizlemesi gerçek veri göndermez. | यह प्रचार पूर्वावलोकन वास्तविक डेटा नहीं भेजता। |
| `site.final.title` | Ürün netliğinizi bugün görün | आज ही अपनी उत्पाद स्पष्टता देखें |
| `site.final.body` | Hesap ekranına değil, doğrudan deneme girişine gidersiniz. | आप खाता स्क्रीन पर नहीं, सीधे ट्रायल इनपुट पर जाएँगे। |
| `site.final.cta` | Şimdi dene | अभी आज़माएँ |
| `site.footer.note` | Etkileşimli tanıtım önizlemesi — gerçek hesap veya canlı platform bağlantısı değildir. | इंटरैक्टिव प्रचार पूर्वावलोकन — वास्तविक खाता या लाइव प्लेटफ़ॉर्म कनेक्शन नहीं। |
| `site.preview.railAudit` | Audit | ऑडिट |
| `site.preview.railFindings` | Bulgular | निष्कर्ष |
| `site.preview.railEvidence` | Kanıtlar | प्रमाण |
| `site.preview.railHistory` | Kararlar / geçmiş | निर्णय / इतिहास |
| `site.preview.findingsHeading` | Bulgu listesi | निष्कर्ष सूची |
| `site.preview.finding1` | Ana vaat ilk ekranda net değil | मुख्य वादा पहले स्क्रीन पर स्पष्ट नहीं |
| `site.preview.finding2` | Hedef kullanıcı tanımı iki bölümde farklılaşıyor | लक्षित उपयोगकर्ता परिभाषा दो खंडों में अलग है |
| `site.preview.finding3` | Kullanım senaryosu mağaza açıklamasında görünmüyor | उपयोग परिदृश्य स्टोर विवरण में दिखाई नहीं देता |
| `site.preview.area1` | Anlatım | संदेश |
| `site.preview.area2` | Hedef kitle | लक्षित दर्शक |
| `site.preview.area3` | Listing | लिस्टिंग |
| `site.preview.priorityHigh` | Yüksek | उच्च |
| `site.preview.priorityMed` | Orta | मध्यम |
| `site.preview.statusWaiting` | Karar bekliyor | निर्णय लंबित |
| `site.preview.statusReview` | İncelemede | समीक्षा में |
| `site.preview.evidenceLabel` | Kanıt bulundu | प्रमाण मिला |
| `site.preview.recommendation` | İlk ekranda tek bir ana vaat cümlesi kullanın ve listing ile aynı ifadeyi koruyun. | पहले स्क्रीन पर एक मुख्य वादा वाक्य रखें और लिस्टिंग में वही भाषा बनाए रखें। |
| `site.preview.aiLabel` | Bağlamsal yardım | प्रासंगिक सहायता |
| `site.preview.aiHelp` | Bu öneri seçili kanıtlara dayanır; otonom değişiklik yapmaz. | यह सुझाव चुने प्रमाणों पर आधारित है; स्वायत्त बदलाव नहीं करता। |
| `site.preview.viewList` | Liste | सूची |
| `site.preview.viewBoard` | Board | बोर्ड |
| `site.preview.colFinding` | Bulgu | निष्कर्ष |
| `site.preview.colArea` | Alan | क्षेत्र |
| `site.preview.colPriority` | Öncelik | प्राथमिकता |
| `site.preview.colStatus` | Durum | स्थिति |
| `site.preview.metricFindings` | 3 öncelikli bulgu | 3 प्राथमिकता निष्कर्ष |
| `site.preview.metricEvidence` | 8 kanıt sinyali | 8 प्रमाण संकेत |
| `site.preview.metricPending` | 2 karar bekliyor | 2 निर्णय लंबित |
| `site.preview.inspectorTitle` | Seçili bulgu | चयनित निष्कर्ष |
| `site.preview.railOverview` | Genel bakış | अवलोकन |
| `site.preview.railData` | Veri / API | डेटा / API |

**Aşama 06 redesign r2 notu:** Önceki `site.dataRich.*`, `site.whoFor`, `site.aiNote`, `site.surfaces.*` (eski kart seti), `site.hero.previewLabel`, `site.footer.limit/synthetic` marketing anahtarları kaldırıldı veya yeniden yazıldı. `status.persistent` ve `common.synthetic` dictionary’de korunur; SITE_HOME’da kullanılmaz.

**V2.7 remediation (MA marketing polish):**

| key | tr | hi |
|---|---|---|
| `site.frame.live` | Canlı | लाइव |
| `aria.sideNav` | Workspace gezinme | वर्कस्पेस नेविगेशन |
| `aria.footerNav` | Site alt bilgi gezinme | साइट फ़ुटर नेविगेशन |
| `ai.resultSummarizeEvidence` | (sentetik EV-DEMO özeti — bkz. `tr.ts`) | (सिंथेटिक EV-DEMO सारांश — `hi.ts` देखें) |
| `ai.resultSimplifyFinding` | (sentetik bulgu sadeleştirme) | (सिंथेटिक निष्कर्ष सरलीकरण) |
| `ai.resultCompareEvidence` | (sentetik kanıt karşılaştırma) | (सिंथेटिक प्रमाण तुलना) |
| `ai.resultShowBasis` | (sentetik dayanak gösterimi) | (सिंथेटिक आधार प्रदर्शन) |
| `ai.resultNextCheck` | (sentetik sonraki adım) | (सिंथेटिक अगला चरण) |

## Site — Developer / API (sentetik; V2.1)

| key | tr | hi |
|---|---|---|
| `site.api.title` | Developer API — sentetik önizleme | डेवलपर API — सिंथेटिक पूर्वावलोकन |
| `site.api.body` | Audit ve export akışları için örnek API yüzeyi. Canlı çağrı yoktur; anahtar toplanmaz. | ऑडिट और एक्सपोर्ट प्रवाह के लिए उदाहरण API सतह। कोई लाइव कॉल नहीं; कोई कुंजी नहीं माँगी जाती। |
| `site.api.endpointGet` | GET /v1/audits — audit özeti (örnek) | GET /v1/audits — ऑडिट सारांश (उदाहरण) |
| `site.api.endpointPost` | POST /v1/exports — seçili export (örnek) | POST /v1/exports — चुना एक्सपोर्ट (उदाहरण) |
| `site.api.webhook` | Webhook mock — sonuç olayı (örnek) | वेबहुक मॉक — परिणाम इवेंट (उदाहरण) |
| `site.api.noLive` | Canlı platform bağlantısı yok | कोई लाइव प्लेटफ़ॉर्म कनेक्शन नहीं |
| `site.api.noKey` | API anahtarı istenmez | API कुंजी नहीं माँगी जाती |
| `site.api.exportFirst` | Derin audit export-first kalır | गहरा ऑडिट एक्सपोर्ट-पहले रहता है |
| `site.api.ctaWorkspace` | Workspace’te API panelini aç | वर्कस्पेस में API पैनल खोलें |
| `site.api.sampleLabel` | Örnek yanıt (sentetik JSON) | उदाहरण उत्तर (सिंथेटिक JSON) |

## Try — input / scope / analysis / results / finding / ilk-değer kapısı

| key | tr | hi |
|---|---|---|
| `try.input.title` | Neyi inceleyelim? | हम क्या जाँचें? |
| `try.input.published` | Yayında | प्रकाशित |
| `try.input.prelaunch` | Yayın öncesi | लॉन्च से पहले |
| `try.input.urlLabel` | Liste bağlantısı | लिस्टिंग लिंक |
| `try.input.urlHelp` | Örnek bir yayın bağlantısı girin; canlı mağaza çağrısı yapılmaz. | एक उदाहरण लिस्टिंग लिंक दर्ज करें; कोई लाइव स्टोर कॉल नहीं होती। |
| `try.input.descLabel` | Proje açıklaması | प्रोजेक्ट विवरण |
| `try.input.descHelp` | Prelaunch için kısa ürün bağlamı yeterlidir. | प्री-लॉन्च के लिए संक्षिप्त उत्पाद संदर्भ पर्याप्त है। |
| `try.input.demoValue` | SpeakSprint — sentetik demo uygulama | SpeakSprint — सिंथेटिक डेमो ऐप |
| `try.input.continue` | Devam et | जारी रखें |
| `try.input.errUrl` | Geçerli bir örnek bağlantı girin | एक मान्य उदाहरण लिंक दर्ज करें |
| `try.input.errShort` | Biraz daha açıklama yazın | थोड़ा और विवरण लिखें |
| `try.scope.title` | Denetimden önce kanıt kapsamını inceleyin | ऑडिट से पहले प्रमाण दायरा देखें |
| `try.scope.required` | Gerekli | आवश्यक |
| `try.scope.optional` | İsteğe bağlı | वैकल्पिक |
| `try.scope.notRequested` | İstenmiyor | अनुरोधित नहीं |
| `try.scope.requiredItem` | Genel liste anlık görüntüsü | सार्वजनिक लिस्टिंग स्नैपशॉट |
| `try.scope.optionalItem` | Hedef kitle ve ürün vaadi | लक्षित दर्शक और उत्पाद वादा |
| `try.scope.excluded` | Parola, API anahtarı veya tüm hesap geçmişi | पासवर्ड, API कुंजी या पूरा खाता इतिहास |
| `try.scope.run` | Simüle denetimi çalıştır | सिम्युलेटेड ऑडिट चलाएँ |
| `try.scope.errRequired` | Gerekli kanıt kapsamını açık bırakın | आवश्यक प्रमाण दायरा खुला रखें |
| `try.analysis.title` | Kanıt haritası oluşturuluyor | प्रमाण मानचित्र बन रहा है |
| `try.analysis.label` | Simüle analiz — ağ isteği yok | सिम्युलेटेड विश्लेषण — कोई नेटवर्क अनुरोध नहीं |
| `try.analysis.step1` | Liste okunuyor | लिस्टिंग पढ़ी जा रही है |
| `try.analysis.step2` | Kitle ve vaat karşılaştırılıyor | दर्शक और वादा मिलाए जा रहे हैं |
| `try.analysis.step3` | Bulgular hazırlanıyor | निष्कर्ष तैयार हो रहे हैं |
| `try.results.title` | Üç bulgu dikkatinizi bekliyor | तीन निष्कर्ष आपके ध्यान की प्रतीक्षा में हैं |
| `try.results.subtitle` | Sentetik demo kanıtına dayanır; canlı platform verisi değildir. | सिंथेटिक डेमो प्रमाण पर आधारित; लाइव प्लेटफ़ॉर्म डेटा नहीं। |
| `try.results.noScore` | Toplam sayısal skor yok | कोई कुल संख्यात्मक स्कोर नहीं |
| `try.results.saveContinue` | Kaydet ve devam et | सहेजें और जारी रखें |
| `try.results.saveContinueDisabledHint` | Devam etmeden önce en az bir bulguyu açın. | जारी रखने से पहले कम से कम एक निष्कर्ष खोलें। |
| `try.results.skipSave` | Şimdilik kaydetme | अभी सहेजना नहीं |
| `try.results.skipSaveHint` | Sonuçları bu oturumda incelemeye devam edin; mock kayıt zorunlu değildir. | इस सत्र में परिणाम देखना जारी रखें; मॉक सेव आवश्यक नहीं। |
| `try.results.saveWhy` | Kayıt yalnız mock workspace geçişidir; gerçek hesap oluşturulmaz. | सेव केवल मॉक वर्कस्पेस संक्रमण है; वास्तविक खाता नहीं बनता। |
| `try.results.openFinding` | Bulguyu aç | निष्कर्ष खोलें |
| `try.results.openAlt` | Alternatif durumlar | वैकल्पिक स्थितियाँ |
| `try.results.vs` | VS | बनाम |
| `try.finding.observation` | Gözlem | अवलोकन |
| `try.finding.evidence` | Kanıt | प्रमाण |
| `try.finding.interpretation` | Çıkarım | व्याख्या |
| `try.finding.confidence` | Güven nedeni | विश्वास का कारण |
| `try.finding.recommendation` | Öneri | सुझाव |
| `try.finding.missing` | Eksik kanıt | अनुपस्थित प्रमाण |
| `try.finding.decidePrompt` | Bu öneriyle ne yapmak istersiniz? | आप इस सुझाव के साथ क्या करना चाहेंगे? |
| `try.finding.accept` | Kabul et | स्वीकार करें |
| `try.finding.edit` | Düzenle | संपादित करें |
| `try.finding.reject` | Reddet | अस्वीकार करें |
| `try.finding.later` | Sonra karar ver | बाद में निर्णय लें |
| `try.finding.back` | Bulgulara dön | निष्कर्षों पर वापस |
| `try.finding.decisionSaved` | Karar bu oturumda kaydedildi | निर्णय इस सत्र में सहेजा गया |

## Workspace — topbar / rail / overview

| key | tr | hi |
|---|---|---|
| `ws.header.synthetic` | Sentetik oturum | सिंथेटिक सत्र |
| `ws.header.projectContext` | Aktif sentetik proje | सक्रिय सिंथेटिक प्रोजेक्ट |
| `ws.header.profileMenu` | Profil menüsü | प्रोफ़ाइल मेनू |
| `ws.header.returnToSite` | Siteye dön | साइट पर वापस जाएँ |
| `ws.rail.overview` | Genel bakış | अवलोकन |
| `ws.rail.audits` | Auditler | ऑडिट |
| `ws.rail.findings` | Bulgular | निष्कर्ष |
| `ws.rail.evidence` | Kanıtlar | प्रमाण |
| `ws.rail.history` | Geçmiş | इतिहास |
| `ws.rail.data` | Veri kontrolleri | डेटा नियंत्रण |
| `ws.rail.auditsExpand` | Audit grubunu aç | ऑडिट समूह खोलें |
| `ws.rail.auditsCollapse` | Audit grubunu kapat | ऑडिट समूह बंद करें |
| `aria.rail` | Workspace kenar çubuğu | वर्कस्पेस साइडबार |
| `aria.sideNav` | Workspace gezinme | वर्कस्पेस नेविगेशन |
| `aria.auditDisclosure` | Auditler grubu | ऑडिट समूह |
| `ws.overview.title` | Proje özeti | प्रोजेक्ट सारांश |
| `ws.overview.decisionMix` | Karar dağılımı | निर्णय वितरण |
| `ws.overview.recent` | Son değişiklikler | हाल के बदलाव |
| `ws.overview.outcome` | Niteliksel sonuç özeti | गुणात्मक परिणाम सारांश |
| `ws.overview.nextFindings` | Bulgulara git | निष्कर्षों पर जाएँ |
| `ws.overview.openAudits` | Auditlere git | ऑडिट पर जाएँ |
| `ws.overview.pipelineTitle` | Oturum boru hattı | सत्र पाइपलाइन |
| `ws.overview.pipelineStep1` | Kanıt seçildi | प्रमाण चुना गया |
| `ws.overview.pipelineStep2` | Bulgular hazır | निष्कर्ष तैयार |
| `ws.overview.pipelineStep3` | Karar bekleniyor | निर्णय की प्रतीक्षा |
| `ws.overview.signalMapTitle` | Sinyal haritası (sentetik) | सिग्नल मानचित्र (सिंथेटिक) |
| `ws.overview.atlasBadge` | Atlas görünümü | एटलस दृश्य |

## Workspace — audits / deep / export karşılaştırma

| key | tr | hi |
|---|---|---|
| `ws.audits.title` | Auditler | ऑडिट |
| `ws.audits.active` | Aktif audit | सक्रिय ऑडिट |
| `ws.audits.historyList` | Sentetik geçmiş auditler | सिंथेटिक पिछले ऑडिट |
| `ws.audits.empty` | Bu oturumda gönderilecek audit özeti yok | इस सत्र में दिखाने के लिए ऑडिट सारांश नहीं |
| `ws.audits.detailScope` | Kapsam özeti | दायरा सारांश |
| `ws.audits.detailFindings` | Bulgu özeti | निष्कर्ष सारांश |
| `ws.audits.detailDecisions` | Karar durumu | निर्णय स्थिति |
| `ws.audits.deepExplore` | Derin analizi keşfet | गहरा विश्लेषण देखें |
| `ws.audits.deepTitle` | Derin audit — export-first | गहरा ऑडिट — एक्सपोर्ट-पहले |
| `ws.audits.deepMandatory` | Zorunlu proje sinyalleri | अनिवार्य प्रोजेक्ट संकेत |
| `ws.audits.deepOptionalChat` | İsteğe bağlı builder sohbet özeti | वैकल्पिक बिल्डर चैट सारांश |
| `ws.audits.deepOptionalOutcome` | İsteğe bağlı mağaza sonuç notları | वैकल्पिक स्टोर परिणाम नोट्स |
| `ws.audits.deepExcluded` | Tüm hesap, diğer projeler, ham özel sohbet, parola, API anahtarı ve token hariç | पूरा खाता, अन्य प्रोजेक्ट, कच्ची निजी चैट, पासवर्ड, API कुंजी और टोकन शामिल नहीं |
| `ws.audits.compareBefore` | Yalnız liste — önce | केवल लिस्टिंग — पहले |
| `ws.audits.compareAfter` | Seçili export — sonra | चुना एक्सपोर्ट — बाद में |
| `ws.audits.compareNote` | Karşılaştırma sentetik EV-DEMO kanıtlarıyla yapılır. | तुलना सिंथेटिक EV-DEMO प्रमाणों से होती है। |
| `ws.audits.importNormal` | Normal sentetik içe aktarım | सामान्य सिंथेटिक आयात |
| `ws.audits.readError` | Simüle okuma hatası | सिम्युलेटेड पठन त्रुटि |
| `ws.audits.connectionFuture` | Read-only bağlantı — kapalı / gelecek | रीड-ओनली कनेक्शन — बंद / भविष्य |

## Workspace — findings / evidence / history / data

| key | tr | hi |
|---|---|---|
| `ws.findings.title` | Bulgular | निष्कर्ष |
| `ws.findings.list` | Liste | सूची |
| `ws.findings.board` | Board | बोर्ड |
| `ws.findings.viewLabel` | Görünüm | दृश्य |
| `ws.findings.emptyFilter` | Bu filtreye uyan bulgu yok | इस फ़िल्टर से कोई निष्कर्ष मेल नहीं खाता |
| `aria.segmentedView` | Bulgu görünümü | निष्कर्ष दृश्य |
| `findings.boardTodo` | İncelenecek | जाँचना है |
| `findings.boardDecided` | Karar verildi | निर्णय हो गया |
| `findings.boardFollow` | Takip | फ़ॉलो-अप |
| `findings.boardAccepted` | Kabul | स्वीकृत |
| `findings.boardEdited` | Düzenlendi | संपादित |
| `findings.boardRejected` | Reddedildi | अस्वीकृत |
| `ws.evidence.title` | Kanıtlar | प्रमाण |
| `ws.evidence.empty` | Bu oturumda kanıt satırı yok | इस सत्र में कोई प्रमाण पंक्ति नहीं |
| `ws.evidence.sourceType` | Kaynak türü | स्रोत प्रकार |
| `ws.evidence.relatedFinding` | Bağlı bulgu | जुड़ा निष्कर्ष |
| `ws.evidence.scope` | Kapsam | दायरा |
| `evidence.sourceTheme` | Kaynak tema | स्रोत थीम |
| `evidence.sourceThemeNote` | Kaynak metin İngilizce fixture olarak korunur. | स्रोत पाठ अंग्रेज़ी फ़िक्स्चर के रूप में सुरक्षित है। |
| `ws.history.title` | Audit geçmişi | ऑडिट इतिहास |
| `ws.history.sessionSection` | Bu oturumun kararları | इस सत्र के निर्णय |
| `ws.history.priorSection` | Sentetik önceki anlık görüntü | सिंथेटिक पिछला स्नैपशॉट |
| `ws.history.priorLabel` | Sentetik prior — gerçek senkron değil | सिंथेटिक प्रायर — वास्तविक सिंक नहीं |
| `ws.history.empty` | Bu oturumda henüz karar yok. Hesap zorunlu değildir. | इस सत्र में अभी कोई निर्णय नहीं। खाता आवश्यक नहीं। |
| `ws.history.correlationNote` | İlişki nedensellik kanıtı değildir. | संबंध कारणता का प्रमाण नहीं है। |
| `ws.data.title` | Proje kanıtınız | आपका प्रोजेक्ट प्रमाण |
| `ws.data.viewScope` | Kapsamı gör | दायरा देखें |
| `ws.data.removeExport` | Export’u kaldır | एक्सपोर्ट हटाएँ |
| `ws.data.requestDelete` | Silme talebi | हटाने का अनुरोध |
| `ws.data.connectionClosed` | Read-only bağlantı — kapalı / gelecek | रीड-ओनली कनेक्शन — बंद / भविष्य |
| `ws.data.exportEmpty` | Kaldırılacak seçili export yok | हटाने के लिए चुना एक्सपोर्ट नहीं |
| `ws.data.rawVsDerived` | Ham ve türetilmiş veri ayrımı bu mockup’ta etiketlenir; production saklama süresi sorusu açıktır. | कच्चे और व्युत्पन्न डेटा का अंतर इस मॉकअप में लेबल है; प्रोडक्शन रखरखाव अवधि खुला प्रश्न है। |
| `ws.data.confirm` | Onayla | पुष्टि करें |
| `ws.data.cancel` | Vazgeç | रद्द करें |
| `ws.data.deleteConfirmTitle` | Silme talebini onayla | हटाने का अनुरोध पुष्टि करें |
| `ws.data.deleteConfirmBody` | Bu yalnızca yerel state temizliğidir; gerçek silme yoktur. | यह केवल स्थानीय स्टेट साफ़ करता है; वास्तविक हटाना नहीं होता। |
| `ws.data.deleteSuccess` | Silme talebi bu oturumda işlendi (mock). | हटाने का अनुरोध इस सत्र में प्रोसेस हुआ (मॉक)। |
| `ws.data.exportRemoved` | Seçili export kaldırıldı (mock). | चुना एक्सपोर्ट हटाया गया (मॉक)। |
| `ws.data.tabControls` | Veri kontrolleri | डेटा नियंत्रण |
| `ws.data.tabApi` | Developer API | डेवलपर API |
| `aria.confirmDialog` | Onay diyaloğu | पुष्टि डायलॉग |
| `aria.appHeader` | Aktif uygulama özeti | सक्रिय ऐप सारांश |
| `aria.topbar` | Workspace üst çubuk | वर्कस्पेस शीर्ष पट्टी |

## Workspace — Developer API paneli (sentetik; V2.1)

| key | tr | hi |
|---|---|---|
| `ws.api.title` | Developer API | डेवलपर API |
| `ws.api.body` | Bu panel örnek endpoint’leri gösterir. Ağ isteği yapılmaz; parola veya API anahtarı saklanmaz. | यह पैनल उदाहरण एंडपॉइंट दिखाता है। कोई नेटवर्क अनुरोध नहीं; पासवर्ड या API कुंजी सहेजी नहीं जाती। |
| `ws.api.endpointsHeading` | Örnek endpoint’ler | उदाहरण एंडपॉइंट |
| `ws.api.getAudits` | GET /v1/audits | GET /v1/audits |
| `ws.api.postExports` | POST /v1/exports | POST /v1/exports |
| `ws.api.webhookNote` | Webhook mock — outcome.updated (örnek olay) | वेबहुक मॉक — outcome.updated (उदाहरण इवेंट) |
| `ws.api.sampleHeading` | Örnek gövde | उदाहरण बॉडी |
| `ws.api.sampleBody` | {"auditId":"AUD-DEMO","findings":3,"status":"synthetic"} | {"auditId":"AUD-DEMO","findings":3,"status":"synthetic"} |
| `ws.api.tryMock` | Mock çağrıyı simüle et | मॉक कॉल सिम्युलेट करें |
| `ws.api.tryResult` | Simülasyon tamam — yanıt yerel state’te; ağ yok. | सिमुलेशन पूर्ण — उत्तर स्थानीय स्टेट में; कोई नेटवर्क नहीं। |
| `ws.api.noNetwork` | Ağ isteği yok | कोई नेटवर्क अनुरोध नहीं |
| `ws.api.noKey` | Anahtar toplanmaz | कुंजी एकत्र नहीं होती |
| `ws.api.syntheticBadge` | Sentetik API mockup’ı | सिंथेटिक API मॉकअप |

## Findings detail / outcome / AI yardımcı

| key | tr | hi |
|---|---|---|
| `inspector.close` | Inspector’ı kapat | इंस्पेक्टर बंद करें |
| `inspector.title` | Bağlam paneli | संदर्भ पैनल |
| `outcome.default` | Ölçülmedi | मापा नहीं गया |
| `outcome.useful` | Yararlı (örnek etiket) | उपयोगी (उदाहरण लेबल) |
| `outcome.neutral` | Nötr (örnek etiket) | तटस्थ (उदाहरण लेबल) |
| `outcome.negative` | Olumsuz (örnek etiket) | नकारात्मक (उदाहरण लेबल) |
| `outcome.ambiguous` | Belirsiz (örnek etiket) | अस्पष्ट (उदाहरण लेबल) |
| `outcome.correlationNote` | İlişki nedensellik kanıtı değildir | संबंध कारणता का प्रमाण नहीं है |
| `ai.title` | Bağlamsal yardımcı (mock) | प्रासंगिक सहायक (मॉक) |
| `ai.badge` | Sentetik AI yardımcı mockup’ı — gerçek model yok | सिंथेटिक AI सहायक मॉकअप — कोई वास्तविक मॉडल नहीं |
| `ai.loading` | Sentetik yanıt hazırlanıyor… | सिंथेटिक उत्तर तैयार हो रहा है… |
| `ai.summarizeEvidence` | Kanıtı özetle | प्रमाण सारांशित करें |
| `ai.simplifyFinding` | Bulguyu daha basit açıkla | निष्कर्ष को सरल बनाएँ |
| `ai.compareEvidence` | Kanıtları karşılaştır | प्रमाणों की तुलना करें |
| `ai.showBasis` | Önerinin dayandığı kanıtı göster | सुझाव का आधार प्रमाण दिखाएँ |
| `ai.nextCheck` | Sonraki doğrulama adımını taslakla | अगला सत्यापन चरण ड्राफ़्ट करें |
| `ai.resultLabel` | Sentetik yardımcı sonucu | सिंथेटिक सहायक परिणाम |
| `ai.resultSummarizeEvidence` | EV-DEMO-01, EV-DEMO-02: listing vaadi ile export temaları arasında tekrar eden konuşma pratiği sinyali. | EV-DEMO-01, EV-DEMO-02: लिस्टिंग वादे और एक्सपोर्ट थीम के बीच दोहराया बातचीत अभ्यास सिग्नल। |
| `ai.resultSimplifyFinding` | İlk ekranda ana vaat net değil; kullanıcı ne yaptığınızı üç saniyede anlamayabilir. | पहले स्क्रीन पर मुख्य वादा स्पष्ट नहीं; उपयोगकर्ता तीन सेकंड में नहीं समझ सकता। |
| `ai.resultCompareEvidence` | Listing subtitle genel; export teması iş görüşmesi odaklı — mesaj kopukluğu sentetik olarak tutarlı. | लिस्टिंग उपशीर्षक सामान्य; एक्सपोर्ट थीम इंटरव्यू-केंद्रित — संदेश अंतर सिंथेटिक रूप से सुसंगत। |
| `ai.resultShowBasis` | Öneri EV-DEMO-02 ve sentetik liste snapshot'ına dayanır; canlı mağaza verisi değildir. | सुझाव EV-DEMO-02 और सिंथेटिक लिस्टिंग स्नैपशॉट पर आधारित; लाइव स्टोर डेटा नहीं। |
| `ai.resultNextCheck` | A/B: ilk ekranda tek cümle vaat + listing subtitle hizalamasını manuel kontrol listesiyle doğrula. | A/B: पहले स्क्रीन पर एक वाक्य वादा + लिस्टिंग उपशीर्षक संरेखण मैन्युअल चेकलिस्ट से सत्यापित करें। |
| `ai.tiedTo` | Bağlı kanıt kimlikleri | जुड़े प्रमाण पहचान |
| `ai.unknownEvidence` | Bilinmeyen veya eksik kanıt — uydurulmaz | अज्ञात या अनुपस्थित प्रमाण — गढ़ा नहीं जाता |
| `ai.userDecisionRequired` | Kullanıcı kararı gerekir | उपयोगकर्ता निर्णय आवश्यक है |
| `ai.cannotDecide` | Yardımcı sizin yerinize kabul/ret yapmaz | सहायक आपके बदले स्वीकार/अस्वीकार नहीं करता |
| `ai.noRealAction` | Uygulama, dağıtım veya canlı analiz yapılmadı. | ऐप परिवर्तन, डिप्लॉय या लाइव विश्लेषण नहीं हुआ। |

## ALT states — açıklama + recovery (7)

| key | tr | hi |
|---|---|---|
| `alt.catalogTitle` | Alternatif durumlar | वैकल्पिक स्थितियाँ |
| `alt.unsupported_url.title` | Desteklenmeyen bağlantı | असमर्थित लिंक |
| `alt.unsupported_url.body` | Bu örnek bağlantı deneme girdisi olarak kabul edilmedi. | यह उदाहरण लिंक ट्रायल इनपुट के रूप में स्वीकार नहीं हुआ। |
| `alt.unsupported_url.recovery` | Girdiye dön | इनपुट पर वापस जाएँ |
| `alt.unsupported_url.badge` | Sentetik edge durumu | सिंथेटिक एज स्थिति |
| `alt.insufficient_evidence.title` | Yetersiz kanıt | अपर्याप्त प्रमाण |
| `alt.insufficient_evidence.body` | Yeterli kanıt yok; sonuç uydurulmaz. | पर्याप्त प्रमाण नहीं; परिणाम गढ़ा नहीं जाता। |
| `alt.insufficient_evidence.recovery` | Kapsamı gözden geçir | दायरा फिर देखें |
| `alt.insufficient_evidence.badge` | Sentetik edge durumu | सिंथेटिक एज स्थिति |
| `alt.low_confidence.title` | Düşük güven | कम विश्वास |
| `alt.low_confidence.body` | Güven nedeni zayıf; eksik kanıtı inceleyin. | विश्वास का कारण कमज़ोर है; अनुपस्थित प्रमाण देखें। |
| `alt.low_confidence.recovery` | Bulguyu aç | निष्कर्ष खोलें |
| `alt.low_confidence.badge` | Sentetik edge durumu | सिंथेटिक एज स्थिति |
| `alt.export_rejected.title` | Export reddedildi | एक्सपोर्ट अस्वीकृत |
| `alt.export_rejected.body` | Seçili export bu mock akışta reddedildi. | चुना एक्सपोर्ट इस मॉक प्रवाह में अस्वीकृत हुआ। |
| `alt.export_rejected.recovery` | Veri kontrollerine dön | डेटा नियंत्रण पर जाएँ |
| `alt.export_rejected.badge` | Sentetik edge durumu | सिंथेटिक एज स्थिति |
| `alt.read_error.title` | Okuma hatası (simüle) | पठन त्रुटि (सिम्युलेटेड) |
| `alt.read_error.body` | Simüle okuma hatası; gerçek ağ hatası değildir. | सिम्युलेटेड पठन त्रुटि; वास्तविक नेटवर्क त्रुटि नहीं। |
| `alt.read_error.recovery` | Auditlerde normal içe aktarımı dene | ऑडिट में सामान्य आयात आज़माएँ |
| `alt.read_error.badge` | Sentetik edge durumu | सिंथेटिक एज स्थिति |
| `alt.recommendation_rejected.title` | Öneri reddedildi | सुझाव अस्वीकृत |
| `alt.recommendation_rejected.body` | Kullanıcı öneriyi reddetti; yardımcı otomatik karar vermez. | उपयोगकर्ता ने सुझाव अस्वीकार किया; सहायक स्वतः निर्णय नहीं करता। |
| `alt.recommendation_rejected.recovery` | Bulgulara dön | निष्कर्षों पर वापस |
| `alt.recommendation_rejected.badge` | Sentetik edge durumu | सिंथेटिक एज स्थिति |
| `alt.ambiguous_outcome.title` | Belirsiz sonuç | अस्पष्ट परिणाम |
| `alt.ambiguous_outcome.body` | Sonuç belirsiz örnek etikettedir; garanti yoktur. | परिणाम अस्पष्ट उदाहरण लेबल है; कोई गारंटी नहीं। |
| `alt.ambiguous_outcome.recovery` | Geçmişe bak | इतिहास देखें |
| `alt.ambiguous_outcome.badge` | Sentetik edge durumu | सिंथेटिक एज स्थिति |

## Desktop-required gate (V2-AMD-DESKTOP-001)

| key | tr | hi |
|---|---|---|
| `desktopGate.title` | Masaüstünde devam edin | डेस्कटॉप पर जारी रखें |
| `desktopGate.body` | Bu ürün deneyimi en az 1024 piksel genişliğinde bir bilgisayar ekranı gerektirir. Telefon veya dar pencerede tam çalışma alanı açılmaz; route ve oturum durumunuz korunur. | यह उत्पाद अनुभव कम से कम 1024 पिक्सेल चौड़ी कंप्यूटर स्क्रीन पर चलता है। फ़ोन या संकरी विंडो में पूरा कार्यक्षेत्र नहीं खुलता; आपका रूट और सत्र स्थिति सुरक्षित रहती है। |
| `desktopGate.backToSite` | Tanıtım sitesine dön | प्रचार साइट पर वापस जाएँ |

## Nav / brand

| key | tr | hi |
|---|---|---|
| `nav.back` | Geri | वापस |
| `nav.step` | Adım | चरण |
| `brand.logoAlt` | Surfacely logosu | Surfacely लोगो |

---

## Kesin copy key bütçesi

Her satır bir benzersiz `key`dir. Sayılar bu dosyadaki tablolardan sayılmıştır (duplicate=0, boş TR=0, boş HI=0).

| Blok | Key sayısı |
|---|---:|
| Global / güven | 10 |
| Ayarlar / dil / a11y / global durum | 18 |
| Site (header + hero + değerler + nasıl + workspace + ilk değer + güven + CTA + preview + api) | 92 |
| Try (kapı + skipSave dahil) | 48 |
| Auth (superseded — TASK-021) | 0 |
| Workspace topbar / rail / overview | 20 |
| Audits / deep / karşılaştırma | 19 |
| Findings / evidence / history / data (yüzey + tab) | 41 |
| Workspace Developer API (`ws.api.*`) | 13 |
| Inspector / outcome / AI | 22 |
| ALT (katalog + 7×4) | 29 |
| Desktop gate (`desktopGate.*`) | 3 |
| Nav / brand | 3 |
| **Toplam benzersiz key** | **598** |

Not: TASK-023 India validation: en-IN + India site keys → **598**. TASK-021: `auth.*` + password aria keys kaldırıldı; `ws.header.signOutMock` → `ws.header.returnToSite` (**545** historical). V2.5 (+45): try.analysis layered pipeline + results conflict/scopeMap + finding engine chain + ws.overview reAudit + ws.audits diff. Living gate: `tools/check_v2_locale_parity.mjs` → **598/598/598**.

### Aşama başına eklenecek key sayısı (kesin)

| Aşama | Eklenen key sayısı | Kümülatif |
|---|---:|---:|
| 05–14 (tarihsel V2) | 318 | 318 |
| V2.1 ürün sadakati / API mock | 28 | 346 |
| V2.2 görsel redesign / IDE | 22 | 368 |
| V2.3 full surface + ikna (değer rewrite) | 0 | 368 |
| V2.4 app-grade IDE (projects/monitor) | 29 | 397 |
| V2.5 analysis motion | 45 | 442 |
| V2.6–V2.7 MA polish + a11y remediation | 130 | **572** |
| TASK-021 mock auth removal | −30 | **545** (historical) |
| TASK-023 India validation (+ en-IN parity keys) | +53 | **598** (living) |

**Uygulama kapısı:** `node tools/check_v2_locale_parity.mjs` → `tr=598`, `hi=598`, `enIn=598`, `missing=0`, `extra=0`, `empty TR=0`, `empty HI=0`, `empty enIn=0`, `duplicate=0`.

**V1 baseline parity (ayırt etme):**

| Kanıt | Anlam |
|---|---|
| V1 `check_locale_parity.mjs` → 218/218 | **V1 baseline parity** — mevcut V1 dictionary. `V2_COPY_CONTRACT` anahtarlarını doğrulamaz. |
| `node tools/check_v2_locale_parity.mjs` → **598/598/598** | **V2 copy contract** — `tr.ts`/`hi.ts`/`enIn.ts` doğrulaması; V1 parity script bunu geçirmez. |

---

## Documentation delta

- V1 `MOCKUP_COPY.md` = English referans; retroaktif çevrilmez.
- Bu dosya = V2 canonical TR/HI/en-IN (**598** benzersiz key; `EXPECTED_KEY_COUNT` in `tools/check_v2_locale_parity.mjs`; tarihsel 270/315/318/442/545/572 kayıtları superseded bütçe olarak korunur).
- `auth.*` bölümü TASK-021 ile kaldırıldı (superseded).
- Hindi: doğal Devanagari; transliterasyon veya TR fallback yasak.
- Devanagari varlığı tek başına “doğal Hindi geçti” sayılmaz.
- `desktopGate.*` — `93_DESKTOP_SCOPE_AMENDMENT.md` (2026-07-15).
- V2.1 `site.api.*` / `ws.api.*` — sentetik Developer yüzeyi; gerçek ağ/anahtar yok (`15_V2_1_PRODUCT_FIDELITY.md`).
- India validation `market=in` + en-IN — research-only; desk COMPLETE; field BLOCKED/PENDING.