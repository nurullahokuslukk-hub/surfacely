# Surfacely Experience V2 — modüler Cursor başlangıcı

Bu paket, kabul edilmiş V1 functional baseline'ı tek seferde yeniden yazmadan Surfacely Experience V2 full mockup'ına aşamalı geçiş içindir. **Bir büyük prompt çalıştırma. Her aşamayı yeni bir Cursor Agent Mode sohbetinde uygula ve o aşamanın durma koşulunda dur.**

## 1. Paketi yerleştirme

ZIP'i Surfacely repo root'unda aç. Paket yalnız şu iki mevcut klasöre dosya ekler:

- `mockup/prototype/_instructions/v2/`
- `workflows/change_requests/V2_EXPERIENCE_CURSOR.md`

Repo root'unda yeni dosya oluşturma. Root dosya kümesi aynen şudur:

- `AGENTS.md`
- `INDEX.md`
- `PROJECT_STATE.md`
- `README.md`

## 2. Değişmez ürün yönü

- Teslimat **full, tıklanabilir, tamamen sentetik bir mockup** olacaktır; production ürün değildir.
- Akış: **tanıtım sitesi → hesapsız deneme → ilk değer → workspace**.
- Görsel yön: MobileAction benzeri enerjik, renkli, veri açısından zengin etki; fakat Surfacely'ye özgü kompozisyon, kopya ve bileşenler. Piksel kopyası yapılmaz.
- Findings görünümü varsayılan olarak liste; kullanıcı board görünümüne geçebilir.
- Sol navigasyon sade; auditler tek açılır grup altında görünür.
- Türkçe varsayılan dil; Türkçe ve Hindi bütün görünür metinlerde tam eşitlik taşır.
- Bağlamsal AI yardımcı mockup'ı vardır; gerçek AI/API yoktur ve kullanıcı adına karar vermez.

Kesin kararların tamamı için `91_FOUNDER_DECISIONS.md`, akış ve state için `92_ROUTE_AND_STATE_CONTRACT.md` okunur. Masaüstü ürün kapsamı (1024+; SITE_HOME dışı küçük ekranda desktop-required gate) için `93_DESKTOP_SCOPE_AMENDMENT.md` zorunlu ve önceki mobil ürün hükümlerinden üstündür.

## 3. Asla yapılmayacaklar

- Gerçek auth, backend, API, OAuth, database, payment, analytics veya deployment.
- `fetch`, XHR, WebSocket, provider SDK'sı, token, secret veya gerçek kullanıcı verisi.
- Vite 8 major yükseltmesi veya doğrulanmamış font/dependency eklenmesi.
- Sahte fiyat, sahte müşteri logosu, sahte testimonial, sahte kullanım sayısı veya doğrulanmamış başarı yüzdesi.
- Terminal, sahte dosya ağacı veya chat-first bir “kod IDE” görünümü.
- Tek toplam skor, garanti, nedensellik iddiası veya sentetik veriyi gerçekmiş gibi sunma.
- V1 tarihsel hashlerini, V1 `BUILD_PLAN.md`, `PROTOTYPE_BUILD_REPORT.md` veya V1 `_instructions/99_STATE.md` kaydını yeniden yazma.
- `archive/`, `mockup/fixtures/`, kilitli canonical karar belgeleri veya root dosyalarını sessizce değiştirme.

## 4. Çalışma modeli

1. Önce yalnız `01_PREFLIGHT_BASELINE.md` çalıştırılır.
2. Preflight geçerse `02_PLAN_AND_CONTRACTS.md` çalıştırılır; bu aşama V2 plan belgelerini üretir, ürün koduna dokunmaz.
3. Founder, Aşama 02 çıktısını ayrıca kabul etmeden `03_FOUNDER_GATE.md` çalıştırılmaz.
4. Aşama 03 gerçek `TASK_QUEUE.md` dosyasını uzlaştırır ve V2 görevini `ready` olarak kaydeder; ürün koduna dokunmaz. Bu ayrı yönetişim kapısı tamamlanmadan Aşama 04+ çalıştırılmaz.
5. Sonraki her aşamada yalnız o dosyanın izin verdiği kapsam uygulanır.
6. Her aşamanın başında V2 `99_STATE.md` okunur; giriş koşulu sağlanmıyorsa durulur.
7. Her aşamanın sonunda build, locale parity ve ilgili kabul kontrolleri çalıştırılır; sonuç V2 `99_STATE.md` içine kısa ve kanıtlı yazılır.
8. Aşama sonucu `passed` veya gerekçeli `passed_with_warnings` değilse bir sonraki aşamaya geçilmez.

İzinli V2 aşama durumları yalnız şunlardır:

`pending`, `in_progress`, `passed`, `passed_with_warnings`, `failed`

Bu aşama durumları workflow task durumları değildir. `TASK_QUEUE.md` için durum uydurulmaz; mevcut task yaşam döngüsü `proposed → ready → in_progress → review → blocked|completed → archived` olarak korunur.

## 5. Aşama sırası

| Aşama | Dosya | Çıktı | Kod? |
|---|---|---|---|
| 01 | `01_PREFLIGHT_BASELINE.md` | Bağımsız baseline ve yönetişim kontrolü | Hayır |
| 02 | `02_PLAN_AND_CONTRACTS.md` | V2 build planı, ekran ve TR/HI copy sözleşmesi | Hayır |
| 03 | `03_FOUNDER_GATE.md` | Onaylı V2 görev kaydı ve gerçek workflow kapısı | Hayır |
| 04 | `04_APP_FOUNDATION.md` | V2 route/state iskeleti; V1 geri dönüşü korunur | Evet, sınırlı |
| 05 | `05_VISUAL_SYSTEM.md` | Özgün renkli tasarım sistemi ve temel bileşenler | Evet |
| 06 | `06_MARKETING_SITE.md` | Tanıtım sitesi ve gerçek ürün önizlemeleri | Evet |
| — | `93_DESKTOP_SCOPE_AMENDMENT.md` | Founder masaüstü kapsam amendment (Aşama 06 kapanış + 07–14 viewport) | Hayır (yönetişim) |
| 07 | `07_NO_ACCOUNT_TRY.md` | Hesapsız deneme ve ilk değer | Evet |
| 08 | `08_AUTH_TRANSITION` (archived — TASK-021) | ~~Aşama 08~~ superseded | Hayır |
| 09 | `09_WORKSPACE_SHELL.md` | IDE benzeri workbench kabuğu | Evet |
| 10 | `10_FINDINGS_AND_AI.md` | Liste/board, kanıt, karar ve AI yardımcı | Evet |
| 11 | `11_DEEP_HISTORY_AND_STATES.md` | Deep audit, history, data controls, edge states | Evet |
| 12 | `12_RESPONSIVE_A11Y_PARITY.md` | Responsive, erişilebilirlik, TR/HI tam eşitlik | Hedefli düzeltme |
| 13 | `13_VERIFY_AND_FIX.md` | Bağımsız kabul doğrulaması | Yalnız kanıtlı hata |
| 14 | `14_FINAL_REPORT_AND_PACKAGE.md` | V2 raporu, hash ve temiz ZIP | Raporlama |

## 6. Cursor'a verilecek prompt biçimi

Her aşama için **yeni sohbet** aç ve yalnız aşağıdakini kullan:

```text
Surfacely reposunda Agent Mode kullan. Önce AGENTS.md, PROJECT_STATE.md, workflows/TASK_QUEUE.md, workflows/change_requests/V2_EXPERIENCE_CURSOR.md ve mockup/prototype/_instructions/v2/99_STATE.md dosyalarını oku. Ardından yalnız mockup/prototype/_instructions/v2/XX_DOSYA_ADI.md aşamasını eksiksiz uygula. Önceki/sonraki aşamaya geçme, kapsam genişletme. Doğrulamaları çalıştır, 99_STATE.md içindeki yalnız bu aşamayı kanıtla güncelle, raporla ve dur.
```

`XX_DOSYA_ADI.md` yerine o turdaki gerçek aşama dosyasını yaz.

## 7. İlk yapılacak işlem

Paket yerleştirildikten sonra yalnız Aşama 01'i çalıştır. Aşama 01 ve 02 sonuçları görülmeden ve Aşama 03 yönetişim kapısı açıkça onaylanmadan V2 ürün kodunu başlatma.
