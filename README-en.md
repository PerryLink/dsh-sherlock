# dsh-sherlock

**A temporal evidence workbench: one date is never one fact.**

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![CI](https://github.com/PerryLink/dsh-sherlock/actions/workflows/ci.yml/badge.svg)](https://github.com/PerryLink/dsh-sherlock/actions/workflows/ci.yml) [![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%3E%3D24.9%20%3C25-brightgreen.svg)](#compatibility)

![dsh-sherlock plugin card in DeepSeek Harness Web UI](docs/assets/dsh-sherlock-plugins-card-2026-12-13.png)

*Real capture (2026-12-13): `dsh-sherlock` plugin card in DeepSeek Harness Web UI. The package name is retained for continuity; the product is a temporal evidence workbench.*

## Overview

`dsh-sherlock` turns public URLs into frozen local snapshots with SHA-256 hashes under `.dsh-sherlock/chrono/cases/<caseId>/`, extracts date assertions across five distinct clocks (`E` Event, `P` Publication, `F` First seen, `O` Observed, `M` Modified) scored with a `T-S-C-E` evidence vector (`low` / `medium` / `high` bands), detects seven deterministic conflict classes, and emits an auditable local report bundle. It reports what the evidence supports and where sources conflict without issuing true/false verdicts.

## Quick Start

1. Install `dsh-sherlock` into your DeepSeek Harness profile:

```sh
dsh plugin --profile web add dsh-sherlock
```

2. Open or create a case using `/chrono` or `chrono_case`, then ingest public URLs with `chrono_ingest`:

```text
/chrono new-case --title "Product launch timeline"
```

3. Run `chrono_assert`, `chrono_analyze`, and `chrono_report` to generate `report.html`, `report.md`, `timeline.csv`, `sources.csv`, and `report.manifest.json` locally.

## Core Capabilities

- **Five-clock temporal model**: Strictly separates `E` (Event), `P` (Publication), `F` (First seen), `O` (Observed), and `M` (Modified) timestamps so publication dates are never conflated with event dates.
- **Deterministic conflict engine**: Classifies seven conflict types (`hard_time`, `role_mismatch`, `precision_mismatch`, `timezone_ambiguity`, `sequence`, `version`, `dependence`) alongside explicit coverage statements and `T-S-C-E` evidence bands.
- **Frozen provenance & auditable reports**: Stores SHA-256 text snapshots per case and exports a four-file report bundle (`report.html`, `report.md`, `timeline.csv`, `report.manifest.json`, plus `sources.csv`) supporting `redaction: internal | client | public | legal`.
- **Offline benchmark**: Includes `npm run benchmark:temporal` (100 synthetic events / 10,000 date parses offline) to validate extraction and conflict detection deterministically.

## How It Works

![dsh-sherlock temporal evidence pipeline diagram](docs/assets/dsh-sherlock-flow-v5-light.svg)

`chrono_case` initializes a local case directory. `chrono_ingest`, `chrono_feed`, `chrono_gdelt`, and `chrono_archive` fetch public sources and freeze SHA-256 snapshots. `chrono_assert` records typed five-clock assertions, `chrono_analyze` evaluates conflicts, gaps, and coverage, and `chrono_report` writes the redacted local report bundle.

## Commands, Tools & UI

| Entry | Kind | Description |
| :--- | :--- | :--- |
| `/chrono` | Slash command | Manage temporal evidence cases and trigger report workflows |
| `chrono-investigation` | Skill | Guided multi-step temporal investigation methodology |
| `chrono_*` (17 tools) | Model tools | Case creation, URL/feed/GDELT/archive ingestion, five-clock assertions, conflict analysis, and report export |
| `sherlock_check`, `sherlock_sites` | Legacy tools | Retained legacy handle tools capped at 120 sites |

## Configuration

Full 18-key configuration reference and defaults are documented in [docs/configuration.md](docs/configuration.md).

| Key | Default | Description |
| :--- | :--- | :--- |
| `chronoRoot` | `.dsh-sherlock/chrono` | Root directory for local case snapshots and reports |
| `chronoMaxSources` | `100` | Maximum frozen sources allowed per case |
| `chronoMaxBytes` | `2097152` | Per-source download byte cap |
| `chronoTimeoutMs` | `15000` | Network fetch timeout in milliseconds |
| `chronoPerHostDelayMs` | `500` | Polite per-host delay between consecutive fetches |
| `chronoHonorRobots` | `true` | Respect target `robots.txt` directives during ingestion |

## Security Boundaries, Permissions & Known Limitations

- **Evidence reporting only**: Summarizes what frozen sources assert and where they conflict; never issues binary true/false verdicts, hosts a web service, or performs people-search profiling.
- **Public URLs & polite crawling**: Respects `robots.txt` by default (`chronoHonorRobots: true`), enforces per-host pacing (`chronoPerHostDelayMs`), and caps payload sizes (`chronoMaxBytes`).
- **Redaction tiers**: Always select the appropriate `redaction` level (`internal`, `client`, `public`, `legal`) before sharing exported reports outside your workspace.

## Compatibility

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Apache-2.0 · Last verified on `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**5,166**（2026-11-08 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-sherlock)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

## Extensions & Advanced Usage

- Combine `chrono_archive` and `chrono_gdelt` with `chrono_ingest` to cross-check first-seen archive dates (`F`) against stated event (`E`) and publication (`P`) dates.
- Run `npm run benchmark:temporal` locally after customizing date parsers or conflict heuristics.

## FAQ

- **Why is the package still named `dsh-sherlock`?** The package name is retained for npm and profile continuity; the active product is the `chrono_*` temporal evidence workbench.
- **Where are case snapshots stored?** Under `.dsh-sherlock/chrono/cases/<caseId>/` (or the custom `chronoRoot` path) on your local disk.
- **Can it verify paywalled or logged-in pages?** No; `chrono_ingest` fetches public URLs only and honors `robots.txt` by default.

## Ecosystem & Interoperability

`dsh-sherlock` is part of the PerryLink DSH plugin family and pairs naturally with citation-verification and research-report plugins. See [docs/family.md](docs/family.md) for the full 99-plugin catalog.

## Development & License

```sh
pnpm install
pnpm run check
npm run benchmark:temporal
```

License: [Apache-2.0](LICENSE); legacy Sherlock-derived data remains MIT (see NOTICE).

<!-- automd:footer -->
© PerryLink · [GitHub](https://github.com/PerryLink/dsh-sherlock)
<!-- /automd:footer -->
