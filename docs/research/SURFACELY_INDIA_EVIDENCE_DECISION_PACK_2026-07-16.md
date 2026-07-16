---
id: RSH-INDIA-20260716-001
title: Surfacely India Evidence and Decision Pack
document_type: research_decision_pack
status: decision_proposal
market: India
as_of: 2026-07-16
owner: Founder
research_actor: OpenAI independent desk research
production_gate: closed
---

# Surfacely — India Evidence and Decision Pack

## 1. Outcome

**India research gate: OPEN. India product validation: NOT YET PASSED. Production gate: CLOSED.**

The evidence supports moving from desk research to structured field validation in India. It does **not** yet validate the ICP, problem frequency, willingness to pay, product language, or recurring business model.

The strongest provisional direction is:

> **Surfacely is an evidence-backed launch-story audit for serious indie AI builders. It finds where the product promise, target user, first screen, landing page, and store listing stop telling the same story.**

This is intentionally narrower than a full ASO suite and more structured than a generic chatbot.

## 2. TASK-022 independent status

| Area | Independent result |
|---|---|
| ZIP SHA-256 and portable sidecar | PASS |
| Archive integrity and path/pollution checks | PASS |
| Clean `npm ci` | PASS |
| Build | PASS |
| Unit and repository checkers | PASS on the living repository |
| E2E | 38/38 PASS |
| A11y | 15/15 PASS |
| `npm audit --audit-level=moderate` | 0 vulnerabilities |
| Living flow and governance documents | Aligned with no-account try flow |
| Overall | **PASS WITH P2 WARNING** |

Residual P2 warning: `check_v2_current_flow_auth_debt.mjs` still has broad line-level historical exemptions. In a disposable test copy, an active sentence containing both `TASK-022` and `mock auth` produced a false PASS. The uploaded package itself was not changed and its active documents are clean. This warning does not block research, but it keeps the production gate closed until the checker uses explicit historical scopes instead of broad substring exemptions.

## 3. What the evidence says

### 3.1 Developer and startup supply is real

GitHub reports that India had **21.9 million developers on GitHub in 2025**, added more than **5.2 million** during the year, and was the largest source of new GitHub developers. The same report says public repositories using an LLM SDK exceeded 1.1 million globally and describes rapid prototyping and “vibe coding” as a material trend. This is strong evidence of a large and growing builder base, but it does not measure Surfacely’s specific ICP or demand. [GitHub Octoverse 2025](https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/)

NASSCOM reports **890+ Indian GenAI startups by H1 2025**, a 3.7× increase in cumulative startups, with GenAI application startups growing 4×. This supports an expanding AI-product ecosystem; it still does not isolate indie builders or their launch/discoverability pain. [NASSCOM India Generative AI Startup Landscape 2025](https://nasscom.in/knowledge-center/publications/india-generative-ai-startup-landscape-2025-mapping-momentum)

The Government of India reported more than **223,000 DPIIT-recognised startups** by 31 March 2026 and more than 55,200 recognitions during FY2025–26. This is ecosystem context, not Surfacely’s serviceable market. [Press Information Bureau, 17 April 2026](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2253019&lang=2&reg=3)

### 3.2 India is mobile-first, and Android is the obvious measurement wedge

TRAI reported **1,092.79 million internet subscriptions** at the end of March 2026; **94.18%** used mobile devices for access. Subscription counts are not unique people, but they establish mobile as the dominant access path. [TRAI January–March 2026 report](https://trai.gov.in/sites/default/files/2026-06/QPIR_22062026.pdf)

StatCounter measured Android at **93.05% of mobile OS usage in India in June 2026** and iOS at 6.86%. This is traffic-derived usage data, not an official installed-base census, so it should guide prioritisation rather than be treated as a population share. [StatCounter India mobile OS share](https://gs.statcounter.com/os-market-share/mobile/india)

Sensor Tower reported **6.2 billion app downloads** in India in Q1 2026 and more than $300 million in in-app-purchase revenue, with non-game apps driving growth. That confirms enormous app distribution and improving monetisation, but neither download volume nor consumer IAP revenue proves B2B SaaS willingness to pay. [Sensor Tower India Q1 2026](https://sensortower.com/blog/india-mobile-market-q1-2026)

**Implication:** Android/Google Play should be the first measurable published-app wedge, while the product must still accept web and prelaunch surfaces because many AI-built products launch as web apps.

### 3.3 Language needs localisation, not a Hindi-only product

IAMAI/Kantar measured 886 million active internet users in 2024. It reported that 870 million had accessed the internet in Indic languages and that 57% of urban users preferred Indic-language internet content; Hindi was the largest single Indic share in its chart. These are general-internet behaviours dominated by content use, not developer-workflow preferences. [IAMAI/Kantar Internet in India 2024](https://www.iamai.in/sites/default/files/research/Kantar_%20IAMAI%20report_2024_.pdf)

**Implication:** The current Hindi support is useful, but the provisional product strategy should be:

- English (`en-IN`) as the default builder/workspace language.
- Hindi as a complete optional locale.
- Hinglish tested in acquisition, onboarding help, community posts, and interviews—not forced into technical UI.
- Native review of Hindi; the current translation is complete technically but often formal and literal in tone.
- Never infer developer UI preference from general Indic-content consumption.

### 3.4 Payments must feel local

NPCI recorded **22,716.07 million UPI transactions** in June 2026 across 731 live banks. [NPCI UPI statistics](https://www.npci.org.in/product/upi/product-statistics)

Razorpay and Cashfree both support UPI AutoPay for recurring payments; Stripe’s India site supports INR and its March 2026 changelog added UPI support, while new India accounts still show an invite-oriented onboarding posture. Provider selection therefore depends on the founder’s legal entity, country, tax setup, settlement needs, and onboarding eligibility—not only API quality. [Razorpay UPI AutoPay](https://razorpay.com/upi-autopay/), [Cashfree UPI AutoPay](https://www.cashfree.com/upi-autopay/), [Stripe India](https://stripe.com/in), [Stripe UPI update](https://docs.stripe.com/changelog/dahlia/2026-03-25/adds-support-for-the-upi-payment-method)

**Implication:** Show INR. Test UPI for one-time audits and UPI AutoPay plus cards for recurring plans. Do not add a payment gate before the first useful finding.

### 3.5 Reachable communities exist

| Community | Public scale/signal | Best use | Risk |
|---|---:|---|---|
| Devfolio | 950,000+ builders | Recruit AI builders; teardown workshops; hackathon pilots | Heavy student/hobbyist mix can create false validation |
| SaaSBoomi | 4,000+ startups; 6,000+ founders | Serious founder/studio interviews and partnerships | Relationship-led; not a mass paid-acquisition channel |
| The Product Folks | 200,000+/250,000+ builder/product community claims | Product teardown, content, PM/founder recruitment | Broad audience, not automatically indie developers |
| Headstart | Long-running early-stage startup network | Regional founder recruitment and events | Broad startup audience |

Sources: [Devfolio](https://devfolio.co/), [SaaSBoomi](https://saasboomi.org/), [The Product Folks](https://www.theproductfolks.com/the-product-folks-community), [Headstart](https://www.headstart.in/).

## 4. What the evidence does not prove

The following must remain hypotheses until fieldwork:

1. Serious indie AI builders experience “semantic drift” often enough to pay for it.
2. India is a better first market than a global English launch with India-led distribution.
3. Published Android builders are a better wedge than prelaunch web-app builders.
4. Builders trust an evidence graph more than a well-prompted general LLM.
5. Users will provide more than public URLs, draft copy, and screenshots.
6. The problem recurs often enough to justify a subscription rather than one-time audits.
7. Hindi or Hinglish improves activation for the serious-builder segment.
8. Decision history is valuable before the user has multiple launches or iterations.

## 5. Counter-evidence and failure modes

- Google Play Console already provides free acquisition reporting, custom store listings, localisation, and store-listing A/B experiments. [Google Play store listing experiments](https://play.google.com/console/about/store-listing-experiments/), [Google Play custom store listings](https://support.google.com/googleplay/android-developer/answer/9867158?hl=en)
- ASO competitors already cover keywords, ranks, reviews, competitor intelligence, and optimisation. Examples include MobileAction, AppTweak, Appfigures, AppFollow, and free ASOMobile tools. [MobileAction ASO](https://www.mobileaction.co/aso-tools/), [AppTweak pricing](https://www.apptweak.com/en/pricing), [Appfigures pricing](https://appfigures.com/platform/pricing), [AppFollow](https://appfollow.io/), [ASOMobile free tools](https://asomobile.net/en/free-tools/)
- Generic LLMs can produce plausible copy and recommendations at near-zero incremental cost. Surfacely loses if it becomes “another prompt wrapper.”
- Many India-based founders build for global English-speaking buyers. The better strategy may be a global English product with an India-first community motion, not an India-only interface.
- A large developer population contains students, employees, hobbyists, and non-buyers. Top-of-funnel scale is not serviceable market size.
- App-download growth does not establish B2B subscription demand.
- The strongest pain may be distribution execution, analytics, security, deployment, or payments—not narrative clarity.

## 6. Provisional ICP

### Primary: Serious Indie AI Builder

Include only participants who meet all of these:

- Founder/owner or direct product decision-maker.
- Built or materially iterated a product using an AI coding/app-building workflow in the last six months.
- Has a live beta, published product, or a launch planned within 60 days.
- Has attempted to define target user, positioning, landing copy, onboarding, or store listing.
- Wants external users, not only a classroom or portfolio outcome.

### Secondary: Small studio or product team

- Two to fifteen people.
- Ships multiple products or client products.
- Has repeated review/launch workflows and a need for team decisions/history.

### Control: Hobbyist/student builder

Useful for usability and free-tier design, but must not be counted as paid-market validation unless they independently meet the primary criteria.

## 7. Recommended category and positioning

### Category

**Evidence-backed launch-story audit for AI-built products**

Not:

- full ASO suite;
- keyword/rank intelligence platform;
- IDE or deployment tool;
- autonomous publisher;
- generic chatbot;
- guaranteed growth or download score.

### Core job

> When I have built an MVP quickly with AI and need real users to understand it, help me find where my promise, target user, use case, first screen, landing page, and store listing disagree—so I know what to fix before I spend more on launch or acquisition.

### Candidate English copy and Turkish meanings

| Use | English | Turkish meaning |
|---|---|---|
| Primary headline | **Build fast. Launch clear.** | **Hızlı yap. Net çık.** |
| Explanatory headline | **Turn an AI-built MVP into a clear, launch-ready product story.** | **AI ile yapılmış MVP’yi net, lansmana hazır bir ürün anlatısına dönüştür.** |
| Android/published variant | **Before you chase rankings, fix the story.** | **Sıralama kovalamadan önce anlatıyı düzelt.** |
| Evidence promise | **Every finding, tied to evidence.** | **Her bulgu kanıta bağlı.** |
| CTA | **Audit my launch story** | **Lansman anlatımı denetle** |
| Trust line | **No account for the first finding. No passwords. No auto-publishing.** | **İlk bulgu için hesap yok. Parola yok. Otomatik yayın yok.** |

Recommended above-the-fold combination:

> **Build fast. Launch clear.**  
> Find where your product promise, target user, first screen, landing page, and Play listing stop telling the same story.  
> **Audit my launch story**

## 8. Product adaptation proposal

### 8.1 Preserve

- Marketing → no-account try → first value → workspace.
- Evidence → observation → inference → finding → recommendation → decision chain.
- User-controlled accept/reject/later decisions.
- No password, API key, or mandatory live store connection.
- Export-first deeper audit.
- Mobile marketing support and desktop workspace depth.
- Clear synthetic/demo labelling.

### 8.2 Change in the India validation prototype

1. Add `en-IN` and make it the default only under an isolated India market flag.
2. Keep complete Hindi parity; rewrite marketing and onboarding Hindi with a native reviewer.
3. Replace “ASO console” as the primary category with “launch-story audit.” Keep ASO as one downstream use case.
4. Add an explicit stage selector: `Prelaunch`, `Beta`, `Published`.
5. Add a platform selector: `Android / Google Play`, `Web / PWA`, `iOS`, `Other`.
6. Let users select up to three launch surfaces:
   - landing/product URL;
   - Google Play URL or draft listing;
   - first-screen/onboarding screenshot;
   - README or short product description.
7. Make the first result one real, evidence-linked finding in production. The mockup may retain labelled synthetic findings.
8. Show the exact source line/screenshot region that produced each observation.
9. Add India-ready price presentation in INR, but keep payment as a test surface until legal/entity readiness.
10. Add WhatsApp-style share/export only as a non-integrated copy/share prototype until users request it; do not assume chat sharing is core.
11. Remove any appearance of fabricated customer logos. Fictional demo names must be labelled as examples, not social proof.
12. Keep the deep workspace desktop-first, but make the entire free-audit path and readable result usable on mobile.

### 8.3 Do not build yet

- Live Google Play/App Store integrations.
- Automatic listing changes or publishing.
- Keyword/rank database.
- Analytics SDK.
- Full payment integration.
- WhatsApp/Telegram bot.
- Multi-language expansion beyond `en-IN` and existing Hindi before language tests.
- India-only hard fork of the codebase.

## 9. Device and performance requirements

- Mobile acquisition and free-result flow: test at 320, 360, 390, 412, and 430 CSS pixels.
- Desktop workspace: preserve the existing ≥1024px requirement until field tests show a mobile editing need.
- Validate mid-tier Android Chrome, slow 4G, text zoom, and Devanagari rendering.
- No external font dependency; retain bundled fonts.
- Avoid autoplay video and heavy marketing imagery in the first viewport.
- Proposed performance gate: mobile LCP ≤2.5s and no horizontal overflow under a throttled production build. This is a test target, not a current measurement.

## 10. Pricing hypotheses

Current builder-tool anchors show that serious builders already encounter roughly $15–$30 monthly self-serve price points: MobileAction has promoted an ASO Lite plan at $15/month; Cursor lists an individual plan at $16/month; Replit Core is $20/month billed annually; Bolt Pro is $25/month; v0 Plus is $30/user/month. These are global price anchors, not India willingness-to-pay evidence. [MobileAction ASO Lite](https://www.mobileaction.co/blog/introducing-aso-lite-pack/), [Cursor pricing](https://cursor.com/pricing), [Replit pricing](https://replit.com/pricing), [Bolt pricing](https://bolt.new/pricing), [v0 pricing](https://v0.app/pricing)

Use monadic tests: each qualified participant sees only one cell.

| Cell | One-time launch audit | Builder monthly | Studio monthly |
|---|---:|---:|---:|
| A | ₹499 | ₹999 | ₹4,999 |
| B | ₹999 | ₹1,499 | ₹7,999 |
| C | ₹1,499 | ₹2,499 | ₹11,999 |

Rules:

- Do not call a price validated from stated preference alone.
- Prefer a paid pilot, refundable deposit, or signed pilot at a stated price after merchant/legal readiness.
- If continuous monitoring is not demanded, lead with one-time audits and avoid forcing a subscription.
- Keep the first useful finding free and ungated.
- Measure conversion, completion, refund/cancellation, and repeat-audit demand—not only clicks.

## 11. Million-dollar arithmetic, not forecast

At an indicative USD/INR level around 96.3 on 16 July 2026, US$1 million is approximately ₹9.63 crore; exchange rates are volatile. [Reuters, 16 July 2026](https://www.reuters.com/world/india/rupee-set-extend-losses-oil-headwinds-negative-bias-pile-pressure-2026-07-16/)

One purely arithmetic path to approximately ₹9.65 crore annual recurring revenue is:

- 4,800 Builder customers × ₹1,499/month × 12 = ₹8.634 crore;
- 170 Studio customers × ₹4,999/month × 12 = ₹1.020 crore;
- total = approximately ₹9.654 crore ARR.

This is not a market forecast. Field evidence must first establish acquisition cost, retention, gross margin, conversion, and whether recurring value exists.

## 12. Go-to-market experiments

| Priority | Experiment | Audience | Success signal |
|---|---|---|---|
| 1 | “5-minute launch story audit” with one evidence-linked finding | Qualified Devfolio builders and direct founder outreach | Qualified audit completion and pilot request |
| 2 | Live teardown clinic with redacted real products | SaaSBoomi/AIBoomi, The Product Folks, Headstart | Qualified founders volunteer a real product |
| 3 | Public before/after launch-story case study | GitHub, LinkedIn, X, Reddit | Qualified inbound with relevant product stage |
| 4 | Hackathon post-build clinic | Devfolio organisers | Participants return after launch, not only during hackathon |
| 5 | Studio pilot | Small agencies/product studios | Repeated use across ≥2 projects |

Do not mass-DM or scrape private contact data. Use opt-in community partnerships, public calls, and clearly identified research outreach.

## 13. Field validation design

Minimum unique participants:

- 12 Serious Indie AI Builders;
- 6 small studios/product teams;
- 6 hobbyist/student control participants;
- 4 ecosystem experts, analysed separately.

Within the 12 serious builders:

- 4 published Android/Google Play products;
- 4 published web/PWA/SaaS products;
- 4 prelaunch/beta products across platforms.

Additional balance:

- at least 40% outside Bengaluru;
- include Delhi-NCR, Mumbai/Pune, Hyderabad/Chennai, and at least one Tier-2 cluster;
- allow English, Hindi, or Hinglish interviews;
- record product-UI language preference separately from interview-language preference.

Methods:

- 24 problem interviews;
- 8 real-project artifact walkthroughs from the same pool;
- 12 moderated prototype tests from the qualified pool;
- one price cell per qualified buyer;
- 4 expert interviews for context, never counted as user validation.

## 14. Founder-approved decision thresholds

These are proposed gates. They become binding only after the founder records approval.

| Question | Green | Yellow | Red / stop |
|---|---:|---:|---:|
| Recent specific narrative/discoverability failure among 12 serious builders | ≥8 | 5–7 | ≤4 |
| Repeated manual workaround | ≥6 | 3–5 | ≤2 |
| Will share public URL/draft/screenshot inputs | ≥9 | 6–8 | ≤5 |
| Correctly explains evidence → finding → recommendation after test | ≥9 | 6–8 | ≤5 |
| Reaches first useful finding unassisted | ≥8 | 5–7 | ≤4 |
| Identifies a real change they would make | ≥6 | 3–5 | ≤2 |
| Serious builders accepting a stated-price pilot/follow-up | ≥5, with ≥3 strong paid commitments | 3–4 | ≤2 |
| Studio teams requesting a second-project pilot | ≥3/6 | 2/6 | ≤1/6 |

Recurring-plan gate:

- Offer recurring pricing only if at least 4/12 serious builders describe the problem as recurring per release/month and prefer monitoring/history over a one-time audit.

Reconsider India-specific product localisation if:

- the majority prefer global English and India changes do not improve comprehension or activation;
- generic LLM workflows are “good enough” for at least 7/12 serious builders;
- the dominant pain consistently lies outside Surfacely’s scope;
- only hobbyists show enthusiasm;
- users will not provide the minimum evidence required for trustworthy findings.

## 15. Regulation and privacy readiness

India’s Digital Personal Data Protection Rules, 2025 use staged commencement: Rules 1, 2, and 17–21 began on publication; Rule 4 begins one year after publication; Rules 3, 5–16, 22, and 23 begin eighteen months after publication. This report is not legal advice. [Official DPDP Rules 2025 Gazette](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf)

Design now for:

- clear purpose-specific notice;
- explicit selection of each input source;
- no passwords, tokens, private repository access, or full chat history by default;
- data minimisation and redaction before upload;
- deletion controls and published retention periods;
- deidentified research notes;
- a visible contact/grievance path when production starts;
- vendor and cross-border data-flow review before live processing;
- separate consent for recordings during research.

Obtain India-qualified legal/tax review before production, payments, or processing real personal data.

## 16. 90-day sequence

### Days 1–7: Governance and recruitment

- Founder approves or edits the thresholds.
- Close the P2 auth-checker false-pass surface.
- Create the isolated India validation mode; do not replace the current V2.
- Recruit the first 12 qualified participants.

### Days 8–30: Problem and artifact research

- Run 24 interviews and 8 artifact walkthroughs.
- Tag source facts, participant statements, inference, counter-evidence, and open questions separately.
- Publish weekly evidence snapshots without “validated” language.

### Days 31–45: Prototype and price tests

- Run 12 moderated tests.
- Compare English, Hindi, and selected Hinglish acquisition copy.
- Run monadic price cells.
- Decide Android-first, web-first, or combined wedge.

### Days 46–60: Founder gate

- Continue, narrow, time-box, or reconsider.
- If green, approve a versioned India product contract and production acceptance matrix.
- If yellow, run a second focused sample rather than averaging ambiguity away.

### Days 61–90: Conditional pilot

- Build only the approved production slice.
- Run 10–20 real-project pilots.
- Measure useful finding rate, time to first value, input completion, pilot conversion, repeat use, and trust-related abandonment.
- Keep production closed until security, privacy, payment, and independent verification gates pass.

## 17. Immediate founder decisions requested

1. Approve the provisional category: **evidence-backed launch-story audit for serious indie AI builders**.
2. Approve `en-IN` as the default language of the India validation prototype, with Hindi optional and Hinglish tested only in acquisition/help.
3. Approve the 24+4 participant research design.
4. Approve or edit the green/yellow/red thresholds.
5. Approve the monadic price cells as research-only.
6. Approve an isolated India validation flag rather than overwriting the current V2.
7. Keep production closed until field and technical gates pass.

## 18. Source register

Primary/official sources are preferred; commercial datasets and communities are labelled as such.

- [GitHub Octoverse 2025](https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/) — developer ecosystem, updated 28 February 2026.
- [TRAI January–March 2026 performance indicators](https://trai.gov.in/sites/default/files/2026-06/QPIR_22062026.pdf) — telecom/internet subscriptions, released 22 June 2026.
- [NPCI UPI product statistics](https://www.npci.org.in/product/upi/product-statistics) — payment volumes through June 2026.
- [PIB Startup India update](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2253019&lang=2&reg=3) — recognised startups, 17 April 2026.
- [MeitY DPDP Rules 2025](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf) — official Gazette.
- [Google Play store listing experiments](https://play.google.com/console/about/store-listing-experiments/) and [custom listings](https://support.google.com/googleplay/android-developer/answer/9867158?hl=en) — native substitute/capabilities.
- [IAMAI/Kantar Internet in India 2024](https://www.iamai.in/sites/default/files/research/Kantar_%20IAMAI%20report_2024_.pdf) — survey-based internet/language context.
- [NASSCOM India Generative AI Startup Landscape 2025](https://nasscom.in/knowledge-center/publications/india-generative-ai-startup-landscape-2025-mapping-momentum) — industry ecosystem.
- [Sensor Tower India Q1 2026](https://sensortower.com/blog/india-mobile-market-q1-2026) — commercial mobile-market estimates.
- [StatCounter India mobile OS share](https://gs.statcounter.com/os-market-share/mobile/india) — traffic-derived OS usage.
- [Devfolio](https://devfolio.co/), [SaaSBoomi](https://saasboomi.org/), [The Product Folks](https://www.theproductfolks.com/the-product-folks-community), [Headstart](https://www.headstart.in/) — self-reported community reach.

## 19. Final research verdict

**Proceed to India field validation. Do not yet declare product-market fit, India localisation validated, or recurring willingness to pay.**

The opportunity is credible because the builder base, AI-product activity, mobile/Android distribution, payments infrastructure, and communities are all substantial. The core uncertainty is not market size; it is whether serious indie builders experience this exact problem, trust Surfacely’s evidence model, and pay for it more readily than they use Play Console, an ASO tool, or a generic LLM.
