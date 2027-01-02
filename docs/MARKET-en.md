# Temporal Evidence Workbench (dsh-sherlock)

A temporal evidence workbench: one date is never one fact.

## Why Install

- **Five-clock temporal model**: Separates `E` (Event), `P` (Publication), `F` (First seen), `O` (Observed), and `M` (Modified) timestamps so publication dates are never conflated with event dates.
- **Deterministic conflict engine**: Classifies seven conflict types (`hard_time`, `role_mismatch`, `precision_mismatch`, `timezone_ambiguity`, `sequence`, `version`, `dependence`) with `T-S-C-E` evidence bands and explicit coverage statements.
- **Frozen provenance & redacted reports**: Freezes public URLs as local SHA-256 text snapshots and exports `report.html`, `report.md`, `timeline.csv`, `sources.csv`, and `report.manifest.json` with `internal | client | public | legal` redaction levels.
- **Evidence-only discipline**: Reports what frozen snapshots support and where they conflict without issuing binary true/false verdicts; respects `robots.txt` by default and never performs people-search profiling.

## Try Immediately

```text
/chrono new-case --title "Product launch timeline"
```

Then run `chrono_ingest`, `chrono_assert`, `chrono_analyze`, and `chrono_report` to build an auditable local report bundle.

See `README-en.md` and `docs/configuration.md` for full documentation and configuration keys.
