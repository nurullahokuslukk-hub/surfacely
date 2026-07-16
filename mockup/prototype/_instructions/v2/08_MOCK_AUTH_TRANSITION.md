# Aşama 08 — mock giriş/kayıt ve state aktarımı

## Amaç

İlk değerden sonra görünen, dürüstçe simüle edilmiş bir create/login deneyimi kur ve try state'ini kayıpsız biçimde workspace'e taşı. Gerçek hesap oluşturma veya auth altyapısı yapma.

## Giriş koşulu

- `phase_07` geçti.
- Try sonuçları auth öncesi tıklanabilir.
- `Kaydet ve devam et` state'i `AUTH_CREATE` route'una taşıyor.

## Ekranlar

### AUTH_CREATE

- Görünen ad, örnek e-posta ve parola alanları.
- Her alan için label, help/error ve submit durumu.
- Login'e geçiş.
- Açık banner: “Etkileşimli mockup — gerçek hesap oluşturulmaz, veri gönderilmez.”

### AUTH_LOGIN

- Örnek e-posta ve parola.
- Create'e geçiş.
- Marketing header `Giriş` bağlantısı buraya gelebilir; seed workspace verisi yine sentetik etiketlidir.

### AUTH_SUCCESS

- Mock profil/initials oluşturulduğunu göster.
- Try üzerinden gelindiyse audit/finding/decision state'inin workspace'e taşındığını doğrula.
- Kısa local transition sonrası veya butonla `WS_OVERVIEW`'a git.

## Güvenlik ve dürüstlük sınırı

- Submit `preventDefault` + yerel validation'dır; fetch/XHR/OAuth SDK yok.
- Parolayı localStorage/sessionStorage/log/URL'ye yazma. Controlled input olabilir; submit/route değişiminde temizle.
- E-posta veya profil yalnız memory state'te tutulabilir; reset/refresh sonrası kalıcılık vaat etme.
- “Hesap oluşturuldu” yerine “Mock profil hazır” gibi doğru copy kullan.
- Gerçek provider butonu, password reset e-postası, verification mail veya magic link simüle etme.
- Eğer küçük bir loading gecikmesi kullanılırsa local timer ve “simüle” etiketi zorunlu.

## State aktarım testi

Try'da şu state'i hazırla: prelaunch modu, F-001 accepted, F-002 edited, F-003 rejected, seçili F-002, bir optional export seçimi ve aktif `hi` locale. Create akışını tamamla. Workspace placeholder'ında bütün değerlerin aynı kaldığını kanıtla.

Header login yolunda try audit'i yoksa workspace sentetik seed snapshot ile açılabilir; bu durum “mevcut mock profil” olarak değil, “örnek workspace” olarak etiketlenir.

## Erişilebilirlik

- Native form semantics, autocomplete değerleri, submit/error focus yönetimi.
- Hata özeti `aria-live`; alan hataları ilgili input'a bağlanır.
- Tab sırası doğal; password show/hide varsa erişilebilir isim ve pressed state.
- TR/HI copy ve Devanagari clipping kontrolü.

## Doğrulama

- Boş, hatalı ve geçerli form durumları.
- Create↔login geçişinde istenmeyen parola korunmuyor.
- Back try finding'e dönüyor ve audit state kaybolmuyor.
- Submit sırasında performance resource entries içinde fetch/XHR 0.
- Build, parity; ≥1024 overflow; 390/768’de Auth route’larında desktop-required gate (`93_DESKTOP_SCOPE_AMENDMENT`). Keyboard/focus/reduced-motion.
- V1 `?experience=v1` smoke.

Sonucu `99_STATE.md` içine yaz, raporla ve dur.

