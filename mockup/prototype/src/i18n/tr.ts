// Turkish (default) UI dictionary. This object defines the canonical key shape;
// `hi.ts` is type-checked against it so the two locales stay in parity.
// `Surfacely`, `SpeakSprint`, F/EV identifiers and fixture values are never translated.
export const tr = {
  meta: {
    langTag: "tr",
    // Native language names, shown identically in every locale.
    nameTr: "Türkçe",
    nameHi: "हिन्दी",
  },
  header: {
    brand: "Surfacely",
    tagline: "SpeakSprint denetim prototipi",
    openSettings: "Ayarlar",
    logoAlt: "Surfacely logosu",
  },
  status: {
    persistent: "MOCKUP • Sentetik prototip • Demo verisi • Canlı ürün / API yok",
  },
  common: {
    syntheticTag: "Sentetik",
    sourceLabel: "Kaynak",
    notRealUserData: "Gerçek kullanıcı verisi değildir",
  },
  nav: {
    back: "Geri",
    stepWord: "Adım",
    deepTrack: "Derin analiz",
    historyTrack: "İsteğe bağlı geçmiş",
    altTrack: "Alternatif durumlar",
  },
  settings: {
    title: "Ayarlar",
    close: "Kapat",
    languageLabel: "Dil",
    reduceMotion: "Hareketi azalt",
    reduceMotionHint: "Animasyonları ve geçişleri en aza indirir.",
    resetDemo: "Demoyu sıfırla",
    resetDemoHint: "Örnek akışı baştan başlatır; dil ve hareket tercihi korunur.",
    about: "Bu prototip hakkında",
    dialogLabel: "Ayarlar paneli",
  },
  about: {
    title: "Bu prototip hakkında",
    body: [
      "Surfacely SpeakSprint etkileşimli bir sentetik prototiptir.",
      "Tüm proje, sohbet ve performans verisi yalnızca demo amaçlıdır ve gerçek kullanıcı verisi değildir.",
      "Prototip canlı bir platforma, hesaba veya API'ye bağlanmaz ve çalışırken ağ isteği yapmaz.",
    ],
    close: "Kapat",
    dialogLabel: "Prototip hakkında",
  },
  m01: {
    syntheticNote: "Sentetik demo — gerçek kullanıcı verisi değildir.",
    headline: "Uygulamanız kendini ne kadar net anlatıyor, görün.",
    body: "Surfacely, seçtiğiniz kanıtları inceler, kimlik boşluklarını ortaya çıkarır ve bunları test edilebilir önerilere dönüştürür.",
    primaryCta: "Yayında bir uygulamayı denetle",
    secondaryCta: "Yayın öncesi projeyi incele",
    trustLine: "İlk denetim için hesap gerekmez. Proje export'ları isteğe bağlıdır.",
  },
  m02: {
    title: "Neyi inceleyelim?",
    publishedTab: "Yayında",
    prelaunchTab: "Yayın öncesi",
    publishedLabel: "App Store veya Google Play bağlantısı ekleyin.",
    prelaunchLabel: "Ne geliştirdiğinizi, kimin için olduğunu ve ana vaadini yazın.",
    urlFieldLabel: "Liste bağlantısı",
    demoValue: "SpeakSprint — sentetik demo uygulama",
    demoUrlNote: "Sentetik demo bağlantısı — gerçek bir mağaza listesi değildir.",
    prelaunchFieldLabel: "Proje açıklaması",
    prelaunchDemoText:
      "SpeakSprint, Hindistan'daki genç profesyoneller için kısa, senaryo temelli İngilizce konuşma pratiği sunar; iş görüşmesi ve iş iletişimi bağlamlarına odaklanır.",
    cta: "Devam et",
  },
  m03: {
    title: "Denetim başlamadan kanıtı inceleyin",
    requiredLabel: "Gerekli",
    requiredItem: "Genel liste anlık görüntüsü",
    optionalLabel: "İsteğe bağlı",
    optionalItem: "Hedef kitle ve ürün vaadi",
    notRequestedLabel: "İstenmeyen",
    notRequestedItem: "Parola, API anahtarı veya tüm hesap geçmişi",
    listingSourceLabel: "Kaynak kanıt — orijinal İngilizce liste",
    cta: "Demo denetimini çalıştır",
  },
  m04: {
    title: "Kanıt haritası oluşturuluyor",
    steps: [
      "Liste okunuyor",
      "Hedef kitle ve vaat karşılaştırılıyor",
      "Bulgular hazırlanıyor",
    ],
    label: "Prototip gösterimi için simüle edilmiş analiz — ağ isteği yok.",
  },
  m05: {
    title: "Üç bulgu dikkatinizi gerektiriyor",
    subtitle:
      "Bu bulgular canlı platform verisine değil, sentetik demo kanıtına dayanır.",
    noScoreNote: "Ana denetimde toplam sayısal skor gösterilmez.",
    viewDetail: "Ayrıntıyı gör",
    deepCta: "Daha derin analiz",
    deepHint:
      "İsteğe bağlı: seçilmiş proje export'uyla derin analiz. Hesap gerekmez.",
    altCta: "Alternatif durumları gör",
  },
  m06: {
    sectionObservation: "Gözlem",
    sectionEvidence: "Kanıt",
    sectionInterpretation: "Yorum",
    sectionConfidence: "Güven nedeni",
    sectionRecommendation: "Öneri",
    sectionMissing: "Eksik kanıt",
    confidenceMedium: "Orta güven",
    confidenceHigh: "Yüksek güven",
    decideCta: "Karara geç",
  },
  m07: {
    prompt: "Bu öneriyle ne yapmak istiyorsunuz?",
    accept: "Kabul et",
    edit: "Düzenle",
    reject: "Reddet",
    defer: "Sonra karar ver",
    recommendationLabel: "Öneri",
    editLabel: "Öneriyi düzenle",
    saveEdit: "Düzenlemeyi kaydet",
    cancelEdit: "Vazgeç",
  },
  decision: {
    none: "Karar bekliyor",
    accept: "Kabul edildi",
    edit: "Düzenlendi",
    reject: "Reddedildi",
    defer: "Sonraya bırakıldı",
  },
  findings: {
    "F-001": {
      title: "Ana kullanım durumunuz görünmüyor",
      observation:
        "Liste, genel AI derslerini ve vocabulary araçlarını öne çıkarıyor.",
      evidence: "Sentetik liste anlık görüntüsü.",
      interpretation: "Kısa konuşma pratiği dışarıdan ayırt edilemiyor.",
      confidenceReason: "Yalnız liste ve kurucu beyanı mevcut.",
      recommendation:
        "Subtitle ve ilk açıklama bölümünde kısa, senaryo temelli konuşma pratiğini test et.",
      missing:
        "Gerçek kullanım verisi veya proje export'u yok; bulgu yalnız sentetik liste ve kurucu beyanına dayanıyor.",
    },
    "F-002": {
      title: "Hedef kitleniz net değil",
      observation:
        "Liste altındaki \"for everyone\" ifadesi, beyan edilen genç profesyonel odağıyla uyuşmuyor.",
      evidence: "Subtitle ve sentetik hedef kitle beyanı.",
      interpretation: "Kullanıcı, uygulamanın kendisi için olduğunu hızlı anlamayabilir.",
      confidenceReason: "Yalnız subtitle ve sentetik hedef kitle beyanına dayanıyor.",
      recommendation:
        "İş görüşmesi ve iş iletişimi (workplace speaking) bağlamını görünür hâle getir.",
      missing:
        "Gerçek kullanıcı davranışı veya proje export'u ile doğrulama yok.",
    },
    "F-003": {
      title: "En güçlü kanıtınız kopuk",
      observation:
        "Sentetik export'ta beş dakikalık voice scenario teması tekrar ediyor; liste bunu belirtmiyor.",
      evidence: "EV-DEMO-02 sentetik export sinyali.",
      interpretation: "En somut ürün mekanizması, değer önerisinden kopuk.",
      confidenceReason:
        "Sentetik demo içindeki iki kaynak uyumlu; ancak bu gerçek dünya kanıtı değildir.",
      recommendation:
        "İlk görsel veya açıklamada \"5-minute speaking scenarios\" mesajını test et.",
      missing: "Sinyal sentetik demo export'una dayanıyor; gerçek dünya doğrulaması yok.",
    },
  },
  m08: {
    title: "Derin analiz için seçilmiş proje export'u",
    lede: "Derin analiz isteğe bağlıdır. Aşağıdaki seçim yereldir ve sentetiktir; gerçek dosya okunmaz, ağ isteği yapılmaz ve hesap gerekmez.",
    fileLabel: "Seçilmiş export dosyası",
    fileNote: "Yerel sentetik seçim — gerçek dosya okunmaz, ağ isteği yapılmaz.",
    includedLabel: "Bu denetime dahil",
    excludedLabel: "Kapsam dışı",
    mandatoryItem: "Seçilmiş proje export sinyalleri",
    mandatoryHint: "Export'un temel içeriği; bu derin denetim için kullanılır.",
    optionalLabel: "İsteğe bağlı ek bağlam",
    dataTypes: {
      builder_chat_summary: {
        label: "Seçilmiş proje builder sohbet özeti",
        hint: "Yalnız seçilmiş proje kapsamı; tüm hesap geçmişi değil.",
      },
      store_outcome_notes: {
        label: "Mağaza sonuç notları (seçilmiş)",
        hint: "İsteğe bağlı; sentetik örnek sonuç notları.",
      },
    },
    excludedAccount: "Tüm hesap geçmişi",
    excludedOtherProjects: "Diğer projeler",
    excludedRawChats: "Ham özel sohbetler",
    excludedSecrets: "Parola, API anahtarı veya token",
    minimizationNote: "Yalnız seçilmiş proje kapsamı işlenir; veri en aza indirilir.",
    connectionLabel: "Read-only platform bağlantısı",
    connectionFuture: "Gelecekte; şu an kapalı. API anahtarı istenmez.",
    scenarioLabel: "Önizleme senaryosu",
    scenarioNormal: "Sentetik export (normal)",
    scenarioReadError: "Simüle okuma hatası",
    importCta: "Sentetik export'u içe aktar",
    rejectCta: "Export olmadan özete dön",
    readErrorTitle: "Export okunamadı (simülasyon)",
    readErrorBody:
      "Bu simüle edilmiş bir okuma hatasıdır; sonuç uydurulmaz. Temel denetim listing kanıtıyla geçerli kalır.",
    retryCta: "Tekrar dene",
  },
  m09: {
    title: "Önce/sonra: ek bağlam neyi değiştirdi",
    lede: "Temel denetim yalnız listing'e dayanır. Seçilmiş sentetik export bağlamı eklenince kanıt derinleşir; bulgular hâlâ sentetiktir.",
    beforeLabel: "Önce — yalnız listing",
    afterLabel: "Sonra — seçilmiş export ile",
    signalsLabel: "Sentetik export sinyalleri",
    freqRepeated: "demo export'ta tekrar ediyor",
    freqPresent: "demo export'ta mevcut",
    f003Title: "F-003 güveni neden değişti",
    f003Before: "Yalnız listing ile: dolaylı, düşük–orta güvenli bir hipotez.",
    f003After:
      "Seçilmiş export ile: EV-DEMO-02 aynı temayı tekrarladığı için güven yüksek.",
    f003Delta: "Düşük–orta → Yüksek",
    notRealWorld:
      "Bu, sentetik demo içindeki tutarlılıktır; gerçek dünya doğrulaması değildir.",
    continueCta: "Sonuç döngüsüne geç",
  },
  m10: {
    title: "Öneri → değişiklik → sonuç döngüsü",
    lede: "Bir kararın zamanla sonuca nasıl bağlandığını gösterir. Varsayılan durum ölçülmedi; sayısal metrik veya yüzde yoktur.",
    colBaseline: "Başlangıç",
    colRecommendation: "Öneri",
    colDecision: "Karar",
    colApplied: "Uygulanan değişiklik",
    colOutcome: "Sonuç",
    baselineText: "Mevcut sentetik listing durumu",
    appliedToggleLabel: "Değişikliği uyguladım (demo)",
    appliedYes: "Uygulandı (demo)",
    appliedNo: "Henüz uygulanmadı",
    appliedNa: "Uygulanmadı — öneri reddedildi",
    outcomeLabel: "Sonuç durumu",
    outcomeNotMeasured: "Ölçülmedi",
    outcomeUseful: "Yararlı",
    outcomeNeutral: "Nötr",
    outcomeNegative: "Olumsuz",
    outcomeAmbiguous: "Belirsiz",
    causationWarning:
      "Korelasyon nedensellik değildir; sonuç işareti kanıt değil, yalnız temsili bir gözlemdir.",
    illustrativeNote:
      "Sonuç etiketleri temsilîdir; sayısal metrik veya yüzde gösterilmez.",
    continueCta: "Veri kontrollerine geç",
  },
  m11: {
    title: "Veri ve bağlantı kontrolü",
    lede: "Bu oturumda hangi sentetik verinin bulunduğunu ve nasıl kaldırılacağını gösterir. İşlemler yalnız yerel demo durumunu değiştirir.",
    connectedLabel: "Bağlı sentetik kaynak",
    exportScopeLabel: "Export kapsamı",
    lastSyncLabel: "Son senkronizasyon",
    lastSyncValue: "Yalnızca görsel örnek",
    removeExport: "Export'u kaldır",
    removeExportDone: "Export kaldırıldı (yerel demo durumu)",
    deleteRequest: "İçe aktarılan veriyi sil",
    deleteRequestDone: "Silme talebi kaydedildi (yerel demo durumu)",
    deleteNote:
      "Bu yalnız yerel demo durumunu değiştirir. Gerçek saklama ve silme süresi bir prod kararıdır ve burada bir taahhüt değildir.",
    derivedNote:
      "Türetilmiş derin bulgular da kaldırılır; temel listing denetimi kalır.",
    futureConnectionLabel: "Read-only platform bağlantısı",
    futureConnectionNote:
      "Gelecekte; şu an kapalı. API anahtarı veya hesap zorunluluğu yok.",
    confirmRemoveTitle: "Export'u kaldır?",
    confirmRemoveBody:
      "Seçilmiş sentetik export bu oturumdan kaldırılacak. Temel denetim kalır.",
    confirmDeleteTitle: "İçe aktarılan veriyi sil?",
    confirmDeleteBody:
      "Bu oturumdaki sentetik içe aktarılmış veri ve türetilmiş derin bulgular kaldırılacak.",
    confirm: "Onayla",
    cancel: "Vazgeç",
    historyCta: "İsteğe bağlı geçmişi gör",
  },
  m12: {
    title: "İsteğe bağlı geçmiş",
    lede: "İlk değeri gördükten sonra kararların anlık görüntüsü. Bu ekran isteğe bağlıdır.",
    noAccountNote: "Bu ekran için hesap gerekmez; tüm veriler sentetiktir.",
    colRun: "Anlık görüntü",
    colDecisions: "Kararlar",
    thisSession: "Bu oturum",
    priorSnapshot: "Örnek önceki anlık görüntü",
    decisionsNone: "Henüz karar verilmedi",
    illustrativeNote: "Zaman ve senkronizasyon bilgisi yalnızca görsel örnektir.",
  },
  alt: {
    title: "Alternatif durumlar",
    lede: "Surfacely'nin belirsizliği ve kenar durumlarını nasıl dürüstçe ele aldığına dair sentetik önizlemeler. Her durum iki dilde erişilebilir.",
    previewTag: "Sentetik önizleme",
    states: {
      unsupported_url: {
        label: "Desteklenmeyen bağlantı",
        body: "Bağlantı, desteklenen bir mağaza listesi olarak tanınmadı. Sonuç uydurulmaz; bunun yerine manuel açıklama yolu sunulur.",
      },
      insufficient_evidence: {
        label: "Yetersiz kanıt",
        body: "Açıklanabilir bulgu üretecek kadar bağlam yok. Sistem sonuç uydurmaz; ek bağlam ister.",
      },
      low_confidence: {
        label: "Düşük güven",
        body: "Bulgu düşük güvenle gösterilir ve öneri, test edilecek bir hipotez olarak çerçevelenir; kesin iddia yapılmaz.",
      },
      export_rejected: {
        label: "Export reddedildi",
        body: "Kullanıcı export eklemeyi reddetti. Temel denetim geçerli kalır; derin sinyaller eklenmez.",
      },
      read_error: {
        label: "Simüle okuma hatası",
        body: "Sentetik export okunamadı (simülasyon). Derin bulgu üretilmez; kullanıcı tekrar deneyebilir veya yalnız listing ile devam eder.",
      },
      recommendation_rejected: {
        label: "Öneri reddedildi",
        body: "Kullanıcı öneriyi reddetti (örn. F-003). İsteğe bağlı neden alınır; uygulanan değişiklik yok ve sonuç ölçülmez.",
      },
      ambiguous_outcome: {
        label: "Belirsiz sonuç",
        body: "Sonuç belirsiz olarak işaretlendi. Korelasyon nedensellik değildir; sayısal metrik gösterilmez.",
      },
    },
  },
};
