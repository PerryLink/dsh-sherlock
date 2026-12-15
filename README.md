<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-hero-en-dark.webp">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-hero-en-light.webp" width="100%" alt="dsh-sherlock: one event asserted twice on different dates — E event 2024-03-15 from a.example and 2024-03-20 from b.example — becomes a hard_time blocking conflict with evidence band low and status contested; the conflict id, the five report files and the resolution options are on the right">
</picture>

# dsh-sherlock

Current version `0.5.9`.

**A temporal evidence workbench: one date is never one fact.**

*URLs → frozen snapshots + SHA-256 → raw date assertions carrying five clocks and a T-S-C-E vector → deterministic conflicts, gaps and coverage → a local report. It reports what the evidence supports and what conflicts; it never issues a true/false verdict. It builds and hosts no website and searches for no people.*

Last verified on DeepSeek Harness `dsh-v0.3.0-rc.1` (2026-12-12).

[简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![CI](https://github.com/PerryLink/dsh-sherlock/actions/workflows/ci.yml/badge.svg)](https://github.com/PerryLink/dsh-sherlock/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-Apache%202.0%20AND%20MIT-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D24.9%20%3C25-brightgreen.svg)]()

</div>

> The name is retained for continuity. The product direction is temporal evidence, not username enumeration.

---

## What it does

`chrono_case` → `chrono_ingest` / `chrono_feed` / `chrono_gdelt` / `chrono_archive` → `chrono_assert` → `chrono_analyze` → `chrono_report`

- **chrono_case** creates/opens a local case.
- **chrono_ingest** fetches 1–10 public URLs, stores text snapshots and SHA-256, and extracts declared dates.
- **chrono_assert** records an event and its raw date assertions with a role (`event`, `announcement`, `effective`, `publication`, `update`, `correction`, `retraction`, `access`, `deadline`, `period`).
- **chrono_analyze** runs deterministic conflict/evidence/timeline/gap/coverage analysis.
- Every source/query is recorded in `queries.jsonl`; the report has a query log and TEG per time value. The robots gate and per-host delay apply to URL ingestion.
- **chrono_report** writes a self-contained `report.html`, `report.md`, `timeline.csv`, `sources.csv`, and `report.manifest.json`; `presentFiles` recommends four.
- The `chrono-investigation` skill carries the method: five clocks, T-S-C-E, conflict handling, uncertainty language.

### Five clocks (never collapsed into one "date")

| Axis | Meaning |
|---|---|
| **E** Event | when the asserted event happened or took effect |
| **P** Publication | when the assertion was first made public |
| **F** First seen | earliest proof that anyone could have seen it (archive) |
| **O** Observed | when this workbench fetched it |
| **M** Modified | when the source says it was edited/retracted |

The precedence axioms `E ≤ P ≤ F ≤ O`, `P ≤ M`, `E ≤ M` are checked; a violation is a `temporal_anomaly`, not a conclusion.

### T-S-C-E evidence vector

Every event/claim carries:

- **T** time precision/timezone/role,
- **S** source traceability,
- **C** independent corroboration,
- **E** snapshot/span/hash reproducibility.

The report shows the vector and a band (`low`/`medium`/`high`), not a single "credibility percentage". A single source or a syndicated copy can never be `high`.

### Date conflict classes

`hard_time` (same role, comparable precision, disjoint intervals), `role_mismatch`, `precision_mismatch`, `timezone_ambiguity`, `sequence`, `version`, `dependence`. The report says what would resolve a conflict; it does not pick a "true" date.

### Coverage statement

A negative conclusion requires a coverage statement: what was queried, where, in which window/language/domain scope, when, how many results, and what was unreachable. `not checked`, `checked and not found`, `unreachable`, and `insufficient evidence` are distinct.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-flow-v5-light.svg" width="100%" alt="dsh-sherlock structure: a public URL is frozen into a snapshot with a SHA-256, its declared dates become raw assertions carrying five clocks and a T-S-C-E vector, and deterministic analysis derives conflicts, gaps and coverage before a local report is written; the tool never picks a date">
</picture>

*Structure: ingest → assert → analyze; `conflicts[]`, `gaps[]` and `coverage` are computed deterministically, and the five clocks are never collapsed into one “date”. The token labels inside the diagram are the real tool and field names, so the same picture serves all five languages.*

## Quick start

```bash
dsh plugin --profile <profile> add dsh-sherlock
```

Ask DSH:

```text
Create a temporal case for this question: "When did Acme announce the factory closure, and why do the two sources disagree?"
I have these URLs: ...
Use chrono_case, chrono_ingest, chrono_assert, chrono_analyze, and chrono_report.
Do not decide which source is true; show the date roles, conflicts, gaps, and what would resolve them.
```

Or call the tools directly in PTC:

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

Run `npm run benchmark:temporal` for the local temporal benchmark (no network).

Reports support `redaction: internal | client | public | legal`; PII in labels, claims, titles and query logs is redacted, and `public` only renders high/medium-band rows. `chrono_index` lists/filters local cases without a hosted database.

The report tool writes local files, including a self-contained `report.html` timeline/conflict board. The model should call DSH `present` with the four `presentFiles` (`report.html`, `report.md`, `timeline.csv`, `report.manifest.json`); `sources.csv` remains in the case. The plugin does not upload them. A human can use `/chrono list`, `/chrono status <caseId>`, or `/chrono report <caseId>`.

## Tools

| Tool | Purpose |
|---|---|
| `chrono_case` | create/open/list a local case |
| `chrono_search` | optional discovery via DSH search; returns URLs, not evidence |
| `chrono_plan` | deterministic query plan (subject/alias/event/windows) |
| `chrono_ingest` | freeze public URL snapshots + metadata |
| `chrono_index` | list/search local cases |
| `chrono_feed` | RSS/Atom entries + optional ingest |
| `chrono_gdelt` | GDELT DOC 2.0 news discovery + optional ingest |
| `chrono_archive` | Wayback CDX captures; optional/fallback-aware |
| `chrono_collect` | up to 50 URLs; DSH job or foreground fallback |
| `chrono_watch` | durable local watch via DSH schedule |
| `chrono_diff` | deterministic diff against a prior report |
| `chrono_verify` | re-fetch a source and record hash/status drift |
| `chrono_claim` | record a claim/statement in the case |
| `chrono_review` | human review/resolution of a conflict |
| `chrono_assert` | record events and raw date assertions |
| `chrono_analyze` | conflicts, evidence vectors, timeline, gaps, coverage |
| `chrono_report` | visual `report.html` + Markdown/CSV + manifest hashes |
| `sherlock_check` | **legacy** username check; kept for existing users |
| `sherlock_sites` | **legacy** site list |

The `sherlock-osint` skill is retained for why it is now legacy. The primary workflow is `chrono-investigation`.

## Local case store

Default root: `.dsh-sherlock/chrono` under the host working directory.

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

No website, server, account, or external database is created. Case IDs are generated by the plugin; the model cannot pass a filesystem path.

## Configuration

```yaml
- insert:
    - id: dsh-sherlock
      name: dsh-sherlock
      config:
        chronoRoot: .dsh-sherlock/chrono
        chronoMaxSources: 50
        chronoMaxBytes: 2097152
        chronoTimeoutMs: 15000
        chronoPerHostDelayMs: 250
        chronoHonorRobots: true
        # legacy username tools
        defaultScope: core
        maxSites: 120
        concurrency: 10
        perHostDelayMs: 350
        timeoutMs: 10000
        toolTimeoutMs: 180000
        maxResponseBytes: 524288
        maxVerify: 30
        cacheTtlMs: 600000
        includeNsfw: false
        honorExclusions: true
        allowPrivateHosts: false
```

The temporal tools reject private/loopback hosts. `allowPrivateHosts` belongs to the legacy test-only path; do not enable it in a profile.

## Safety and boundaries

- Public sources only; no login, paywall, CAPTCHA, WAF bypass, or credential use.
- No self-hosted site, SaaS, crawler network, or bulk collection.
- No identity/attribution conclusion; no people search, doxxing, or high-impact decisions.
- No raw HTML/full article text in the report; short quotes + links + hashes only.
- A hash is an integrity check, not a trusted timestamp or legal opinion.
- The workbench does not decide whether a claim is true; it reports what the collected evidence supports, what conflicts, and what remains unknown.

## Legacy username tools

`sherlock_check` and `sherlock_sites` still operate on the pinned Sherlock-format manifest in `data/sites.json`, with the original six states (`claimed`, `available`, `unknown`, `blocked`, `illegal`, `unreliable`), random negative controls, and a 120-site cap. They are deprecated as a product direction; see [docs/LEGACY-USERNAME.md](docs/LEGACY-USERNAME.md) for the old behavior and data notice.

The upstream data is MIT-licensed; see `data/SHERLOCK-LICENSE` and `NOTICE`. The plugin code is Apache-2.0.

## Development

![dsh-sherlock temporal benchmark: a real local no-network run over 100 synthetic events — 10 000 date parses, 100 events added and analyzed, a 100-entry timeline, 200 gaps and 5 report files](https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-demo.gif)

*Illustrative mockup — frames rendered from the real command output; not a screenshot.*

*Animated: the real stdout of `npm run benchmark:temporal` on Node 24.22.1 with no network (re-run 2026-11-21). Timings vary per machine; the counts are fixed by `CHRONO_BENCH_COUNT=100`.*

**Real DSH Web UI screenshot** (2026-12-13, DSH 0.3.0-rc.1): the Plugins → Installed detail page after installing this package into an isolated `DSH_HOME` with `dsh plugin --profile web add` and serving it with `dsh web` — the name Temporal evidence workbench, the v0.5.8 badge, the package id dsh-sherlock, the description, the enable toggle and the Components status `1 total · 1 running`.

![dsh-sherlock real DSH Web UI screenshot: the Plugins → Installed plugin detail page showing the name Temporal evidence workbench, the v0.5.8 badge and the component status 1 total · 1 running](https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-plugins-card-2026-12-13.png)

*This image is a real DSH Web UI screenshot, not a render; the older images above remain illustrative mockups.*

Requires Node 24.9+.

```bash
npm ci
npm run typecheck
npm run lint
npm test
npm run check
npm run gate
```

`npm run gate` runs data validation, TypeScript `checkJs`, oxlint, the Node test suite, and `npm pack --dry-run`. The real DSH schema validator can be used with:

```bash
DSH_TOOLS_PATH=/path/to/dsh-tools/lib/index.js npm test
```

## Documentation

- [Time evidence model](docs/TIME-EVIDENCE-MODEL.md)
- [Legacy username behavior](docs/LEGACY-USERNAME.md)
- [Data pack and sync](docs/DATA.md)
- [Releasing](docs/RELEASING.md)
- [Benchmark notes](docs/BENCHMARK.md)
- [Plugin detail pages](docs/DETAIL.md)
- [Security policy](SECURITY.md)
- [Contributing](CONTRIBUTING.md)

## License

Apache-2.0 for the plugin code; MIT for the legacy Sherlock-derived data. See `LICENSE`, `NOTICE`, `data/SHERLOCK-LICENSE`.

## Compatibility

- DeepSeek Harness: `dsh-v0.3.0-rc.1` (verified 2026-12-13)
- Node and runtime requirements: see `package.json#engines`; host contract in `docs/compatibility.md`


## Family & thanks

<details>
<summary>Expand all plugins</summary>

| Plugin | Status |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 FROZEN — see the repo README |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRED — see the repo README |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 FROZEN — see the repo README |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 FROZEN — see the repo README |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 FROZEN — see the repo README |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 FROZEN — see the repo README |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 FROZEN — see the repo README |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 FROZEN — see the repo README |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 FROZEN — see the repo README |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 FROZEN — see the repo README |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 FROZEN — see the repo README |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 FROZEN — see the repo README |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRED — see the repo README |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRED — see the repo README |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
