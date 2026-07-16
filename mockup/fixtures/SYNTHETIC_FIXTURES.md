---
id: UX-FIX-001
title: "SpeakSprint Sentetik Fixture Sözleşmesi"
project: "Surfacely"
document_type: "synthetic_fixtures"
version: "1.0.1"
status: "approved_for_prototype"
language: "tr"
owner: "Product Design"
created_at: "2026-07-13"
updated_at: "2026-07-13"
depends_on: ["UX-DEMO-002", "DATA-DICT-001"]
---

# SpeakSprint Sentetik Fixture Sözleşmesi

## Fixture etiketi

Her nesne `synthetic: true`, `source_type: synthetic` ve `not_real_user_data: true` taşır.

## Listing fixture

```yaml
project_id: demo_speaksprint
name: "SpeakSprint: Learn English AI"
subtitle: "Smart lessons for everyone"
target_audience_claimed: "young professionals in India"
source_type: synthetic
synthetic: true
not_real_user_data: true
```

## Seçilmiş proje export sinyalleri

```yaml
- evidence_id: EV-DEMO-01
  theme: "job interview speaking practice"
  frequency_label: repeated_in_demo_export
  source_type: synthetic
  synthetic: true
  not_real_user_data: true
- evidence_id: EV-DEMO-02
  theme: "five-minute voice scenarios"
  frequency_label: repeated_in_demo_export
  source_type: synthetic
  synthetic: true
  not_real_user_data: true
- evidence_id: EV-DEMO-03
  theme: "workplace confidence"
  frequency_label: present_in_demo_export
  source_type: synthetic
  synthetic: true
  not_real_user_data: true
```

“Frequency” gerçek istatistik değildir; yalnız sentetik senaryodaki tekrar etiketidir.

## Kullanıcı kararları

```yaml
- fixture_id: F-001
  decision: accepted
  source_type: synthetic
  synthetic: true
  not_real_user_data: true
- fixture_id: F-002
  decision: edited
  source_type: synthetic
  synthetic: true
  not_real_user_data: true
- fixture_id: F-003
  decision: rejected
  source_type: synthetic
  synthetic: true
  not_real_user_data: true
```

## Temsili sonuç durumu

```yaml
outcome_status: not_measured
source_type: synthetic
synthetic: true
not_real_user_data: true
```

Mockup varyantında bir test sonucu gösterilirse açıkça “illustrative scenario” etiketi taşımalıdır.

## Yasak fixture içeriği

Gerçek e-posta, telefon, kişi adı, şirket sırrı, API anahtarı, gerçek mağaza metriği veya gerçek özel sohbet.

