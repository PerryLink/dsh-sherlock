<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-hero-en-dark.webp">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-hero-en-light.webp" width="100%" alt="dsh-sherlock: एक ही घटना के लिए दो अलग तारीखों का दावा — E event 2024-03-15 (a.example) और 2024-03-20 (b.example) — hard_time blocking विरोध बनता है, जिसकी एविडेंस band low और स्थिति contested है; दाईं ओर विरोध की id, पाँच रिपोर्ट फ़ाइलें और समाधान के विकल्प हैं">
</picture>

# dsh-sherlock

वर्तमान संस्करण `0.5.14`।

**समय-आधारित एविडेंस वर्कबेंच: एक तारीख़ कभी एक ही तथ्य नहीं होती।**

*URLs → फ़्रीज़ किए गए स्नैपशॉट + SHA-256 → पाँच घड़ियों और T-S-C-E वेक्टर वाले मूल तारीख़ दावे → नियतात्मक विरोध, अंतराल और कवरेज → एक स्थानीय रिपोर्ट। यह बताता है कि एविडेंस किस बात का समर्थन करता है और कहाँ विरोध है; यह कभी सही/ग़लत का निर्णय नहीं देता। यह कोई वेबसाइट नहीं बनाता या होस्ट नहीं करता और लोगों को नहीं खोजता।*

अंतिम सत्यापन: DeepSeek Harness `dsh-v0.4.0-alpha.1` (2026-12-24).

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![CI](https://github.com/PerryLink/dsh-sherlock/actions/workflows/ci.yml/badge.svg)](https://github.com/PerryLink/dsh-sherlock/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-Apache%202.0%20AND%20MIT-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D24.9%20%3C25-brightgreen.svg)]()

</div>

> नाम निरंतरता के लिए रखा गया है। उत्पाद की दिशा समय-आधारित एविडेंस है, यूज़रनेम की गणना नहीं।

---

<!-- automd:npm-downloads -->
> npm कुल डाउनलोड: **5,166** (2026-11-08 से 2026-12-21, [आधिकारिक API](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-sherlock); npm आधिकारिक गणना, CI/मिरर/बॉट सहित)
<!-- /automd:npm-downloads -->

## यह क्या करता है

`chrono_case` → `chrono_ingest` / `chrono_feed` / `chrono_gdelt` / `chrono_archive` → `chrono_assert` → `chrono_analyze` → `chrono_report`

- **chrono_case** स्थानीय कেস बनाता/खोलता है।
- **chrono_ingest** 1–10 सार्वजनिक URL लाता है, टेक्स्ट स्नैपशॉट और SHA-256 सहेजता है, और घोषित तारीख़ें निकालता है।
- **chrono_assert** घटना और उसके मूल तारीख़ दावों को भूमिका के साथ दर्ज करता है (`event`, `announcement`, `effective`, `publication`, `update`, `correction`, `retraction`, `access`, `deadline`, `period`)।
- **chrono_analyze** नियतात्मक विरोध/एविडेंस/टाइमलाइन/अंतराल/कवरेज विश्लेषण चलाता है।
- हर स्रोत/क्वेरी `queries.jsonl` में दर्ज होती है; रिपोर्ट में क्वेरी लॉग और हर समय मान के लिए TEG होता है। URL इनजेशन पर robots गेट और प्रति-होस्ट देरी लागू होती है।
- **chrono_report** एक स्वयंपूर्ण `report.html`, `report.md`, `timeline.csv`, `sources.csv` और `report.manifest.json` लिखता है; `presentFiles` चार की सिफ़ारिश करता है।
- `chrono-investigation` स्किल पूरी विधि रखती है: पाँच घड़ियाँ, T-S-C-E, विरोध-प्रबंधन, अनिश्चितता की भाषा।

### पाँच घड़ियाँ (कभी एक "तारीख़" में नहीं मिलाई जातीं)

| अक्ष | अर्थ |
|---|---|
| **E** Event | दावा किया गया घटना कब हुई या लागू हुई |
| **P** Publication | यह दावा पहली बार कब सार्वजनिक हुआ |
| **F** First seen | सबसे पहला प्रमाण कि कोई इसे देख सकता था (आर्काइव) |
| **O** Observed | यह वर्कबेंच इसे कब लाया |
| **M** Modified | स्रोत के अनुसार इसे कब संपादित/वापस लिया गया |

`E ≤ P ≤ F ≤ O`, `P ≤ M`, `E ≤ M` की पूर्वता-अभिगृहीत जाँची जाती हैं; उल्लंघन एक `temporal_anomaly` है, कोई निष्कर्ष नहीं।

### T-S-C-E एविडेंस वेक्टर

हर घटना/दावा रखता है:

- **T** समय सटीकता/टाइमज़ोन/भूमिका,
- **S** स्रोत की ट्रेसबिलिटी,
- **C** स्वतंत्र पुष्टि,
- **E** स्नैपशॉट/span/हैश की पुनरुत्पादकता।

रिपोर्ट वेक्टर और एक band (`low`/`medium`/`high`) दिखाती है, कोई एकल "विश्वसनीयता प्रतिशत" नहीं। एक अकेला स्रोत या सिंडिकेटेड कॉपी कभी `high` नहीं हो सकती।

### तारीख़ विरोध की श्रेणियाँ

`hard_time` (एक ही भूमिका, तुलनीय सटीकता, अलग-अलग अंतराल), `role_mismatch`, `precision_mismatch`, `timezone_ambiguity`, `sequence`, `version`, `dependence`। रिपोर्ट बताती है कि विरोध क्या हल करेगा; वह कोई "सही" तारीख़ नहीं चुनती।

### कवरेज वक्तव्य

नकारात्मक निष्कर्ष के लिए कवरेज वक्तव्य आवश्यक है: क्या खोजा गया, कहाँ, किस समय-खिड़की/भाषा/डोमेन दायरे में, कब, कितने परिणाम, और क्या पहुँच से बाहर था। `not checked`, `checked and not found`, `unreachable` और `insufficient evidence` अलग-अलग हैं।

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-flow-v5-light.svg" width="100%" alt="dsh-sherlock संरचना: एक सार्वजनिक URL को SHA-256 के साथ स्नैपशॉट में फ़्रीज़ किया जाता है, उसकी घोषित तारीख़ें पाँच घड़ियों और T-S-C-E वेक्टर वाले मूल दावे बनती हैं, और नियतात्मक विश्लेषण स्थानीय रिपोर्ट लिखने से पहले विरोध, अंतराल और कवरेज निकालता है; टूल कभी तारीख़ नहीं चुनता">
</picture>

*संरचना: इनजेस्ट → दावा → विश्लेषण; `conflicts[]`, `gaps[]` और `coverage` नियतात्मक रूप से गणना किए जाते हैं, और पाँच घड़ियाँ कभी एक “तारीख़” में नहीं मिलाई जातीं। आरेख में केवल असली टूल और फ़ील्ड नाम हैं, इसलिए एक ही चित्र पाँचों भाषाओं के लिए काम करता है।*

## त्वरित शुरुआत

```bash
dsh plugin --profile web add dsh-sherlock
```

DSH से कहें:

```text
Create a temporal case for this question: "When did Acme announce the factory closure, and why do the two sources disagree?"
I have these URLs: ...
Use chrono_case, chrono_ingest, chrono_assert, chrono_analyze, and chrono_report.
Do not decide which source is true; show the date roles, conflicts, gaps, and what would resolve them.
```

या PTC में टूल सीधे कॉल करें:

```js
const c = await tools.chrono_case({
  action: 'create',
  title: 'Acme closure timeline',
  question: 'When did Acme announce the closure?',
  purpose: 'internal',
  subject_type: 'organization',
  subject_name: 'Acme'
})
await tools.chrono_ingest({ case_id: c.caseId, urls: ['https://example.com/notice'] })
// Read the returned source id, then record the raw date text. Do not calculate the date.
await tools.chrono_assert({
  case_id: c.caseId,
  source_id: '<source-id>',
  event_label: 'Acme announced the closure',
  event_category: 'corporate',
  dates: [{ raw_text: '2024年3月15日', role: 'announcement' }]
})
await tools.chrono_analyze({ case_id: c.caseId, action: 'check' })
await tools.chrono_report({ case_id: c.caseId, audience: 'internal' })
```

स्थानीय टेम्पोरल बेंचमार्क (बिना नेटवर्क) के लिए `npm run benchmark:temporal` चलाएँ।

रिपोर्ट `redaction: internal | client | public | legal` समर्थित करती हैं; लेबल, claims, शीर्षक और क्वेरी लॉग में PII छिपाया जाता है, और `public` केवल high/medium-band पंक्तियाँ दिखाता है। `chrono_index` बिना किसी होस्टेड डेटाबेस के स्थानीय केस सूचीबद्ध/फ़िल्टर करता है।

रिपोर्ट टूल स्थानीय फ़ाइलें लिखता है, जिनमें एक स्वयंपूर्ण `report.html` टाइमलाइन/विरोध बोर्ड शामिल है। मॉडल को DSH `present` को चार `presentFiles` (`report.html`, `report.md`, `timeline.csv`, `report.manifest.json`) के साथ कॉल करना चाहिए; `sources.csv` केस में ही रहता है। प्लगइन उन्हें अपलोड नहीं करता। कोई व्यक्ति `/chrono list`, `/chrono status <caseId>` या `/chrono report <caseId>` इस्तेमाल कर सकता है।

## टूल

| टूल | उद्देश्य |
|---|---|
| `chrono_case` | स्थानीय केस बनाएँ/खोलें/सूचीबद्ध करें |
| `chrono_search` | DSH search के ज़रिए वैकल्पिक खोज; URLs लौटाता है, एविडेंस नहीं |
| `chrono_plan` | नियतात्मक क्वेरी योजना (विषय/उपनाम/घटना/समय-खिड़कियाँ) |
| `chrono_ingest` | सार्वजनिक URL स्नैपशॉट + मेटाडेटा फ़्रीज़ करें |
| `chrono_index` | स्थानीय केस सूचीबद्ध/खोजें |
| `chrono_feed` | RSS/Atom प्रविष्टियाँ + वैकल्पिक इनजेशन |
| `chrono_gdelt` | GDELT DOC 2.0 समाचार खोज + वैकल्पिक इनजेशन |
| `chrono_archive` | Wayback CDX कैप्चर; वैकल्पिक और fallback-aware |
| `chrono_collect` | 50 URL तक; DSH job या foreground fallback |
| `chrono_watch` | DSH schedule के ज़रिए टिकाऊ स्थानीय निगरानी |
| `chrono_diff` | पिछली रिपोर्ट के मुक़ाबले नियतात्मक diff |
| `chrono_verify` | किसी स्रोत को दोबारा लाकर hash/status drift दर्ज करें |
| `chrono_claim` | केस में claim/कथन दर्ज करें |
| `chrono_review` | विरोध की मानवीय समीक्षा/समाधान |
| `chrono_assert` | घटनाएँ और मूल तारीख़ दावे दर्ज करें |
| `chrono_analyze` | विरोध, एविडेंस वेक्टर, टाइमलाइन, अंतराल, कवरेज |
| `chrono_report` | दृश्य `report.html` + Markdown/CSV + manifest हैश |
| `sherlock_check` | **legacy**: यूज़रनेम जाँच; मौजूदा उपयोगकर्ताओं के लिए रखा गया |
| `sherlock_sites` | **legacy**: साइट सूची |

`sherlock-osint` स्किल इस बात के लिए रखी गई है कि यह अब legacy क्यों है। मुख्य वर्कफ़्लो `chrono-investigation` है।

## स्थानीय केस स्टोर

डिफ़ॉल्ट रूट: होस्ट वर्किंग डायरेक्टरी के अंतर्गत `.dsh-sherlock/chrono`।

```text
cases/<caseId>/
  case.json
  sources.jsonl
  watch.json
  events.jsonl
  dates.jsonl
  snapshots/<snapshotId>.txt
  conflicts.json
  gaps.json
  coverage.json
  reports/<reportId>/
    report.md
    timeline.csv
    sources.csv
    report.manifest.json
```

कोई वेबसाइट, सर्वर, खाता या बाहरी डेटाबेस नहीं बनाया जाता। केस ID प्लगइन बनाता है; मॉडल फ़ाइलसिस्टम पथ नहीं दे सकता।

## कॉन्फ़िगरेशन

पूर्ण 18-कुंजी कॉन्फ़िगरेशन संदर्भ और डिफ़ॉल्ट [docs/configuration.md](docs/configuration.md) में दस्तावेज़ित हैं।

| कुंजी | डिफ़ॉल्ट | विवरण |
| :--- | :--- | :--- |
| `chronoRoot` | `.dsh-sherlock/chrono` | स्थानीय केस स्नैपशॉट और रिपोर्ट की रूट डायरेक्टरी |
| `chronoMaxSources` | `100` | प्रति केस अधिकतम जमे हुए स्रोत |
| `chronoMaxBytes` | `2097152` | प्रति-स्रोत डाउनलोड बाइट सीमा |
| `chronoTimeoutMs` | `15000` | नेटवर्क फ़ेच का टाइमआउट (मिलीसेकंड) |
| `chronoPerHostDelayMs` | `500` | लगातार फ़ेच के बीच प्रति-होस्ट शालीन विलंब |
| `chronoHonorRobots` | `true` | इनजेशन के दौरान लक्ष्य के `robots.txt` निर्देशों का पालन करें |

## सुरक्षा और सीमाएँ

- केवल सार्वजनिक स्रोत; कोई लॉगिन, पेवॉल, CAPTCHA, WAF बायपास या क्रेडेंशियल उपयोग नहीं।
- कोई स्व-होस्टेड साइट, SaaS, क्रॉलर नेटवर्क या थोक संग्रह नहीं।
- कोई पहचान/श्रेय निष्कर्ष नहीं; कोई लोगों की खोज, doxxing या उच्च-प्रभाव निर्णय नहीं।
- रिपोर्ट में कोई कच्चा HTML/पूरा लेख टेक्स्ट नहीं; केवल छोटे उद्धरण + लिंक + हैश।
- हैश एक अखंडता जाँच है, कोई विश्वसनीय टाइमस्टैम्प या कानूनी राय नहीं।
- वर्कबेंच यह तय नहीं करता कि कोई दावा सच है; यह बताता है कि एकत्रित एविडेंस किस बात का समर्थन करता है, कहाँ विरोध है और क्या अज्ञात रहता है।

## लेगेसी यूज़रनेम टूल

`sherlock_check` और `sherlock_sites` अब भी `data/sites.json` में पिन किए गए Sherlock-फ़ॉर्मेट manifest पर काम करते हैं, जिसमें मूल छह अवस्थाएँ (`claimed`, `available`, `unknown`, `blocked`, `illegal`, `unreliable`), यादृच्छिक नकारात्मक नियंत्रण और 120-साइट सीमा है। उत्पाद-दिशा के रूप में इन्हें अप्रचलित माना गया है; पुराने व्यवहार और डेटा सूचना के लिए [docs/LEGACY-USERNAME.md](docs/LEGACY-USERNAME.md) देखें।

अपस्ट्रीम डेटा MIT-लाइसेंस्ड है; देखें `data/SHERLOCK-LICENSE` और `NOTICE`। प्लगइन कोड Apache-2.0 है।

## विकास

![dsh-sherlock टेम्पोरल बेंचमार्क: 100 सिंथेटिक घटनाओं पर एक असली स्थानीय, बिना-नेटवर्क रन — 10 000 तारीख़ पार्स, 100 घटनाएँ जोड़ी और विश्लेषित, 100-प्रविष्टि टाइमलाइन, 200 अंतराल और 5 रिपोर्ट फ़ाइलें](https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-demo.gif)

*इलस्ट्रेटिव मॉकअप — वास्तविक कमांड आउटपुट से रेंडर किए गए फ़्रेम; यह स्क्रीनशॉट नहीं है।*

*एनिमेटेड: `npm run benchmark:temporal` का असली stdout, Node 24.22.1 पर बिना नेटवर्क (2026-11-21 को दोबारा चलाया गया)। समय मशीन के अनुसार बदलता है; गणनाएँ `CHRONO_BENCH_COUNT=100` से तय हैं।*

**DSH वेब UI का वास्तविक स्क्रीनशॉट** (2026-12-13, DSH 0.3.0-rc.1): इस पैकेज को अलग `DSH_HOME` में `dsh plugin --profile web add` से इंस्टॉल करके `dsh web` से चलाने के बाद का Plugins → Installed प्लगइन विवरण पृष्ठ — नाम Temporal evidence workbench, संस्करण बैज v0.5.8, पैकेज id dsh-sherlock, विवरण, सक्रिय करने का टॉगल और कंपोनेंट स्थिति `1 total · 1 running`।

![dsh-sherlock का वास्तविक DSH वेब UI स्क्रीनशॉट: Plugins → Installed प्लगइन विवरण पृष्ठ, जिसमें नाम Temporal evidence workbench, संस्करण बैज v0.5.8 और कंपोनेंट स्थिति 1 total · 1 running दिखती है](https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-plugins-card-2026-12-13.png)

*यह चित्र DSH वेब UI का वास्तविक स्क्रीनशॉट है, रेंडर नहीं; ऊपर के पुराने चित्र अभी भी इलस्ट्रेटिव मॉकअप हैं।*

Node 24.9+ आवश्यक है।

```bash
npm ci
npm run typecheck
npm run lint
npm test
npm run check
npm run gate
```

`npm run gate` डेटा वैलिडेशन, TypeScript `checkJs`, oxlint, Node टेस्ट सूट और `npm pack --dry-run` चलाता है। असली DSH स्कीमा वैलिडेटर इस तरह इस्तेमाल किया जा सकता है:

```bash
DSH_TOOLS_PATH=/path/to/dsh-tools/lib/index.js npm test
```

## दस्तावेज़ीकरण

- [समय-एविडेंस मॉडल](docs/TIME-EVIDENCE-MODEL.md)
- [लेगेसी यूज़रनेम व्यवहार](docs/LEGACY-USERNAME.md)
- [डेटा पैक और सिंक](docs/DATA.md)
- [रिलीज़िंग](docs/RELEASING.md)
- [बेंचमार्क नोट्स](docs/BENCHMARK.md)
- [प्लगइन विवरण पृष्ठ](docs/DETAIL.md)
- [सुरक्षा नीति](SECURITY.md)
- [योगदान](CONTRIBUTING.md)

## लाइसेंस

प्लगइन कोड Apache-2.0; लेगेसी Sherlock-व्युत्पन्न डेटा MIT। देखें `LICENSE`, `NOTICE`, `data/SHERLOCK-LICENSE`।

## संगतता

- DeepSeek Harness: `dsh-v0.4.0-alpha.1` (2026-12-18 को सत्यापित)
- Node और रनटाइम आवश्यकताएँ: `package.json#engines` देखें; होस्ट अनुबंध `docs/compatibility.md` में


## परिवार और आभार

<details>
<summary>सभी प्लगइन खोलें</summary>

| प्लगइन | स्थिति |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
