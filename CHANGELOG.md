# Changelog

## [Unreleased]

## [0.5.16] - 2027-01-02

- Docs: standardize the 11-language READMEs, market docs, and documentation gate.
- Release: patch version bump.

## [0.5.15] - 2026-12-27

- Compatibility: support DeepSeek Harness `0.4.0-rc.1` and Node `>=24.9.0 <25 || >=26.13.1`.

## [0.5.14] - 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.

## [0.5.13] - 2026-12-23

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.5.12] - 2026-12-21

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.5.11] - 2026-12-20

- Add v2 modules, tests and main-entry wiring.

## [0.5.10] - 2026-12-18

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.4 and refresh the README verification stamps; devDependencies/toolchain pins are aligned to 0.3.0-rc.4 (engines.dsh/peers only append >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.5.9] - 2026-12-15

### Fixed

- Security, correctness, documentation, and DSH 0.3.x compatibility fixes from the 2026-12-14 audit; peer dependencies aligned to the 0.3 line.

### Fixed

- Docs: all five READMEs now carry the "current version" line under the title (`0.5.8`, matching `package.json`). No code/API change.

## [0.5.8] - 2026-12-13

### Changed

- Images: add a **real DSH Web UI screenshot** of the installed plugin — the Plugins → Installed detail page captured from an isolated `DSH_HOME` (`dsh plugin --profile web add`, then `dsh web`), showing the name Temporal evidence workbench, the v0.5.8 badge and the `1 total · 1 running` component status. All five READMEs link `docs/assets/dsh-sherlock-plugins-card-2026-12-13.png`; the existing temporal-benchmark image keeps its illustrative-mockup label. `capture.json` and `screenshots.json` record the real capture (command, selectors, assertions, SHA-256). No code/API change.

## [0.5.7] - 2026-12-13

### Changed

- Docs structure: added the canonical PerryLink family table where missing, made relative image URLs absolute (raw.githubusercontent.com), and added a compatibility section where absent. No code/API change.

## [0.5.6] - 2026-12-13

### Changed

- Image assets are now labelled as **Illustrative mockup** (frames rendered from real command output, not screenshots): README captions/alt text were corrected, and `capture.json`/`screenshots.json` record the illustrative flag. No code/API change.

## [0.5.5] - 2026-12-13

### Changed

- README language filenames switched from `README.<lang>.md` to `README-<lang>.md` so the npm package page selects `README.md` (npm takes the alphabetically last `README*` file). Five-language switch links, `package.json#files`, and packaging checks were updated accordingly. No code/API change.

## [0.5.4] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-rc.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.5.3] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-alpha.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-alpha.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.5.2] - 2026-12-05

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.4 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## [0.5.1] - 2026-11-22

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.1 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## 0.5.0 — 2026-11-09

- `chrono_plan`: deterministic subject/alias/event facets, language and yearly windows; `chrono_search` can execute a plan.
- `chrono_index`: local cross-case index and filter; no hosted database.
- Redaction profiles: `internal` / `client` / `public` / `legal`; PII is redacted in labels, claims, titles and query log.
- Fixture tests for RSS/Atom, GDELT JSON, Wayback CDX, and a mock DSH job path.
- `npm run benchmark:temporal` with a local 100-event benchmark.
- 53 tests (with the real DSH schema validator).


## 0.4.0 — 2026-11-09

- Query/coverage ledger: `queries.jsonl`, channel/result/error records, report query section.
- TEG (T1–T4) now travels from source candidates into date assertions and the report.
- Per-host delay, robots.txt gate, and one retry for 429/5xx on URL ingestion.
- `chrono_diff` compares the current case to a prior report manifest.
- `chrono_verify` re-fetches a source and records hash/status drift.
- `chrono_review` records human conflict resolutions; `chrono_claim` records claims.
- Report language lint rejects verdict/identity language in user-authored labels; PII labels are flagged.
- Archive captures are stored in the case ledger.
- 48 tests (with the real DSH schema validator).


## 0.3.0 — 2026-11-09

- Added source adapters: `chrono_feed` (RSS/Atom), `chrono_gdelt` (GDELT DOC 2.0), and
  `chrono_archive` (Wayback CDX, optional/fallback-aware).
- Added `chrono_collect` for up to 50 URLs, using DSH jobs when available and a foreground fallback.
- Added `chrono_watch` for durable local watches through DSH schedule.
- Added the human `/chrono` command and a self-contained `report.html` timeline/conflict board.
- The report now has `report.html`, `report.md`, `timeline.csv`, `sources.csv`, and
  `report.manifest.json`; `presentFiles` recommends four.


## 0.2.0 — 2026-11-09

- Added the temporal evidence workbench: `chrono_case`, `chrono_ingest`, `chrono_assert`,
  `chrono_analyze`, and `chrono_report`; local case files, five clocks, T-S-C-E, conflict/gap/
  coverage analysis, and a four-file report.
- Added the `chrono-investigation` skill. The legacy `sherlock_check`/`sherlock_sites` tools remain
  for compatibility and are now documented as legacy.
- No website, server, crawler network, or identity lookup was added.


## 0.1.5 — 2026-11-09 (deprecated, not the release line)

- Workaround release published while the 0.1.4 tarball was still propagating; the
  registry later served 0.1.4 normally, so 0.1.5 is deprecated on npm.
- Use 0.1.4. No runtime behavior change.

## 0.1.4 — 2026-11-09

- Re-release from the 0.1.3 tree to attach SLSA provenance via npm trusted publishing.
  No runtime behavior change.

## 0.1.3 — 2026-11-09

- Rebuilt the npm tarball from the current `main` so the packaged docs, locale detail metadata, and
  data normalization match the repository. 0.1.2 was published from the earlier staged tarball.
- No runtime behavior change.

## 0.1.2 — 2026-11-08

- Added TypeScript/checkJs and oxlint gates.
- Hardened the runtime header filter and added security/edge tests.
- Made data validation sync-safe and added a data-sync fixture test and monthly workflow.
- Added benchmark tooling, governance docs, release/data runbooks, and Gitee release.

## 0.1.1 — 2026-11-08

- Initial public release (npm staged-publish path).
- `sherlock_check` and `sherlock_sites` tools over a pinned Sherlock manifest.
- Six result states with confidence and evidence.
- Random negative-control verification for claimed results.
- Per-host rate limiting, bounded response bodies, cancellation, and an in-memory cache.
- Optional `sherlock-osint` skill.
- 481-site data snapshot, 45 curated core names (41 effective), 47 exclusions.

## 0.1.0 — 2026-11-08

- Internal packaging iteration; not published to npm.
