---
id: OPS-CHG-001
title: "Surfacely Değişiklik Talebi Standardı"
project: "Surfacely"
document_type: "change_request_standard"
version: "1.0.0"
status: "active"
language: "tr"
owner: "Orchestrator"
created_at: "2026-07-13"
updated_at: "2026-07-13"
depends_on: ["GOV-RULE-001", "OPS-WF-001"]
---

# Surfacely Değişiklik Talebi Standardı

## Şablon

```yaml
change_id: CHG-YYYYMMDD-XXX
title: "Kısa başlık"
status: proposed
requester: "agent_role veya Founder"
target_files: []
reason: "Neden gerekli?"
evidence: []
decision_ids: []
open_question_ids: []
risk: low|medium|high
reversible: true
requires_human_approval: false
validation_plan: []
rollback_plan: ""
```

## İnsan onayı zorunlu durumlar

- Tez, pazar, ICP veya kapsam değişikliği.
- Yeni veri kaynağı veya amaç.
- Saklama/silme politikasının değişmesi.
- Gerçek entegrasyon veya kod kapısının açılması.
- Dış kişiye sunulacak stratejik iddia.
- Dosya silme, legacy geçmişi değiştirme veya major sürüm.

## Değerlendirme

Verifier talebin kanıtını, kapsamını, bağımlılıklarını, kırık link etkisini ve geri alma planını kontrol eder. Onay, değişikliğin doğru olduğu değil uygulanmasına izin verildiği anlamına gelir; son doğrulama yine gereklidir.

## Kapatma

Talep yalnız patch, test sonucu, güncellenen dosya sürümleri ve gerekiyorsa karar kaydıyla `completed` olur. Reddedilen talepler gerekçesiyle korunur.

