# Aşama 11 — deep audit, history, data controls ve edge states

## Amaç

V1'in derin audit ve veri kontrolü yeteneklerini V2 workspace bilgi mimarisine taşı; yeni production politika veya entegrasyon uydurmadan tam mockup kapsamını tamamla.

## Giriş koşulu

- `phase_10` geçti.
- Findings list/board, detail, evidence ve AI helper aynı merkezi state ile çalışıyor.
- V2 task `in_progress`.

## WS_AUDITS ve deep audit

- Sol rail `Auditler` disclosure'ında aktif listing audit'i ve en az bir açıkça sentetik geçmiş snapshot görünür.
- Aktif audit detail; kapsam, finding özeti, karar durumu ve `Derin analizi keşfet` CTA'sı taşır.
- Deep audit **export-first** kalır:
  - Mandatory project signals.
  - Optional builder chat summary ve store outcome notes.
  - Whole account, other projects, raw private chats, password, API key ve token hariç.
  - Read-only connection kapalı/gelecek mock yüzeyidir; gerçek bağlantı yok.
- Normal sentetik import ve simulated read error dalları tıklanabilir.
- Listing-only before ile selected-export after karşılaştırması ve EV-DEMO kanıtları gösterilir.

## Outcome ve history

- Baseline → recommendation → user decision → applied change → outcome zinciri finding bazında görünür.
- Varsayılan outcome `not measured`.
- Yalnız `useful`, `neutral`, `negative`, `ambiguous`, `not measured` niteliksel örnekleri; sayı/yüzde/garanti yok.
- Correlation ≠ causation ve illustrative data sınırı görünür.
- `WS_HISTORY`, bu oturumun kararları ile açıkça sentetik önceki snapshot'ı ayırır.
- Zaman/sync bilgisi gerçek backend geçmişi gibi sunulmaz.

## WS_DATA

- Scope'u gör.
- Selected export'u kaldır.
- Silme talebi mock confirmation.
- Read-only connection gelecekte/kapalı.
- Ham/türetilmiş veri ayrımı ve açık production retention sorusu.
- Bütün eylemler local state; keyboard-accessible dialog; gerçek silme/connection yok.

## ALT_STATES

V1'deki yedi state'i V2 shell içinde TR ve HI tıklanabilir katalog olarak koru:

- unsupported_url
- insufficient_evidence
- low_confidence
- export_rejected
- read_error
- recommendation_rejected
- ambiguous_outcome

`insufficient_evidence` sonuç uydurmaz. Her state'te geri dönüş/iyileşme CTA'sı ve sentetik durum etiketi vardır.

## State korunması

Export selection, scenario, selected audit/finding/evidence, list/board, decisions, outcome preview ve alt-state tabı route/dil değişiminde korunur. Demo reseti ephemeral state'i temizler; locale/motion korunur.

## Doğrulama

- TR ve HI'da workspace overview → audits → deep export → comparison → outcome → data controls → history yolu.
- Export reject ve read error dalları.
- Yedi ALT state her iki dilde.
- Confirmation dialog Escape/focus return.
- Gerçek network/API key/OAuth/account erişimi 0.
- Outcome/fake metric/guarantee taraması.
- Build, parity, 1024+ overflow; 768/390 SITE_HOME+gate; V1 geri dönüş smoke. (`93_DESKTOP_SCOPE_AMENDMENT`)

Sonucu `99_STATE.md` içine yaz, raporla ve dur.

