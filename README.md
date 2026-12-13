<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-hero-en-dark.webp">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-hero-en-light.webp" width="100%" alt="dsh-sherlock: one event asserted twice on different dates — E event 2024-03-15 from a.example and 2024-03-20 from b.example — becomes a hard_time blocking conflict with evidence band low and status contested; the conflict id, the five report files and the resolution options are on the right">
</picture>

# dsh-sherlock

**A temporal evidence workbench: one date is never one fact.**

*URLs → frozen snapshots + SHA-256 → raw date assertions carrying five clocks and a T-S-C-E vector → deterministic conflicts, gaps and coverage → a local report. It reports what the evidence supports and what conflicts; it never issues a true/false verdict. It builds and hosts no website and searches for no people.*

Last verified on DeepSeek Harness `dsh-v0.3.0-rc.1` (2026-12-12).

[简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![CI](https://github.com/PerryLink/dsh-sherlock/actions/workflows/ci.yml/badge.svg)](https://github.com/PerryLink/dsh-sherlock/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-Apache%202.0%20AND%20MIT-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D24.9-brightgreen.svg)]()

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
