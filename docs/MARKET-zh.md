# 时序证据工作台（dsh-sherlock）

时间线证据工作台：一个日期从来不等于一个事实。

## 为什么值得装

- **五时钟时间模型**：严格区分 `E`（事件发生）、`P`（发布时间）、`F`（首次见档）、`O`（观测时间）与 `M`（修改时间），避免把发布日期混同为事件日期。
- **确定性冲突引擎**：自动识别 `hard_time`、`role_mismatch`、`precision_mismatch`、`timezone_ambiguity`、`sequence`、`version`、`dependence` 七类时间冲突，并输出 `T-S-C-E` 证据向量与显式覆盖率声明。
- **冻结快照与分级脱敏报告**：将公开网页 URL 冻结为带 SHA-256 哈希的本地快照，导出 `report.html`、`report.md`、`timeline.csv`、`sources.csv` 与 `report.manifest.json`，支持 `internal` / `client` / `public` / `legal` 四级脱敏。
- **克制边界**：只呈现证据支持与冲突，不做真假裁决，默认遵守 `robots.txt`，不提供自然人搜索。

## 装完立刻试

```text
/chrono new-case --title "产品发布时间线核验"
```

随后依次调用 `chrono_ingest`、`chrono_assert`、`chrono_analyze` 与 `chrono_report` 生成本地可审计时间线报告包。

完整文档与配置见 `README.md` 与 `docs/configuration.md`。
