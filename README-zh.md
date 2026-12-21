<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-hero-zh-dark.webp">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-hero-zh-light.webp" width="100%" alt="dsh-sherlock 配图：同一事件被两条断言写成不同日期——E event 2024-03-15（a.example）与 2024-03-20（b.example）——构成 hard_time blocking 冲突，证据 band low、状态 contested；右侧是冲突编号、五个报告文件与可选的解决路径">
</picture>

# dsh-sherlock

当前版本 `0.5.12`。

**时序证据工作台：一个日期从来不是一个事实。**

*公开 URL → 冻结快照 + SHA-256 → 带五条时钟与 T-S-C-E 向量的原始日期断言 → 确定性的冲突、缺口与覆盖范围 → 本地报告。它报告证据支持什么、哪里冲突，从不给出真/假裁决。它不建站、不托管服务、不查人。*

最近一次核验：DeepSeek Harness `dsh-v0.3.0-rc.4`（2026-12-18）。

[English](README.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![CI](https://github.com/PerryLink/dsh-sherlock/actions/workflows/ci.yml/badge.svg)](https://github.com/PerryLink/dsh-sherlock/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-Apache%202.0%20AND%20MIT-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D24.9%20%3C25-brightgreen.svg)]()

</div>

> 名称保留用于连续性；产品方向是时序证据，而不是用户名枚举。

---

## 工作流

`chrono_case` → `chrono_ingest` / `chrono_feed` / `chrono_gdelt` / `chrono_archive` → `chrono_assert` → `chrono_analyze` → `chrono_report`

- **chrono_case**：建立/打开本地案卷。
- **chrono_ingest**：抓取 1–10 个公开 URL，保存文本快照和 SHA-256，抽取发布者声明的日期。
- **chrono_feed**：RSS/Atom；**chrono_gdelt**：GDELT 新闻窗口；**chrono_archive**：Wayback CDX（可达时）。这些是发现源，本身不是证据。
- **chrono_collect**：最多 50 URL，优先 DSH job，失败回退前台；**chrono_watch**：通过 DSH schedule 建立持久观察。
- **chrono_assert**：记录事件和原始日期断言，必须选角色（`event`/`announcement`/`effective`/`publication`/`update`/`correction`/`retraction`/`access`/`deadline`/`period`）。
- **chrono_analyze**：确定性的冲突/证据/时间线/缺口/覆盖分析。
- **chrono_report**：生成 `report.md`、`timeline.csv`、`sources.csv`、`report.manifest.json`。
- **chrono-investigation** skill：五轴时间、T-S-C-E、冲突处理、不确定性语言。

### 五轴时间（绝不压成一个日期）

| 轴 | 含义 |
|---|---|
| **E** Event | 事件发生/生效时间 |
| **P** Publication | 该说法首次公开发布时间 |
| **F** First seen | 最早可证明有人看见过它（存档） |
| **O** Observed | 本次抓取时间 |
| **M** Modified | 来源声称的编辑/撤回时间 |

检查 `E ≤ P ≤ F ≤ O`、`P ≤ M`、`E ≤ M`；违反是 `temporal_anomaly`，不是结论。

### T-S-C-E 证据向量

每个事件带 **T**（时间精度/时区/角色）、**S**（来源可追溯性）、**C**（独立佐证）、**E**（快照/span/哈希可复现）。报告显示向量和 band（low/medium/high），不显示单一“可信度百分比”。单一来源或转载不能 high。

### 日期冲突分类

`hard_time`（同角色、精度可比、区间不相交）、`role_mismatch`、`precision_mismatch`、`timezone_ambiguity`、`sequence`、`version`、`dependence`。报告说明“需要什么才能解决”，不替用户选“正确日期”。

### 覆盖声明

负向结论必须带覆盖声明：查了什么、在哪、时间窗/语言/域名范围、什么时候查、命中多少、哪些不可达。`未检查`、`已检查未发现`、`无法访问`、`证据不足`是四种不同状态。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-flow-v5-light.svg" width="100%" alt="dsh-sherlock 结构图：公开 URL 冻结为带 SHA-256 的快照，其声明的日期成为携带五条时钟与 T-S-C-E 向量的原始断言，再由确定性分析推导冲突、缺口与覆盖范围，最后写出本地报告；工具从不替用户选定日期">
</picture>

*结构：抓取 → 断言 → 分析；`conflicts[]`、`gaps[]` 与 `coverage` 全部由确定性计算得出，五条时钟绝不压成一个“日期”。图内只有工具名与字段名，五语共用同一张结构图。*

## 快速开始

```bash
dsh plugin --profile <profile> add dsh-sherlock
```

对 DSH 说：

```text
为这个问题建立时序案卷：“Acme 何时宣布关厂？两个来源为什么对不上？”
我手上有这些 URL：...
请用 chrono_case、chrono_ingest、chrono_assert、chrono_analyze、chrono_report。
不要判断哪个来源是真的；展示日期角色、冲突、缺口，以及什么能解决它们。
```

也可以直接 PTC 调用：

```js
const c = await tools.chrono_case({
  action: 'create',
  title: 'Acme 关厂时间线',
  question: 'Acme 何时宣布关厂？',
  purpose: 'internal',
  subject_type: 'organization',
  subject_name: 'Acme'
})
await tools.chrono_ingest({ case_id: c.caseId, urls: ['https://example.com/notice'] })
// 读取返回的 source id，然后照抄原始日期文本；不要自己算日期。
await tools.chrono_assert({
  case_id: c.caseId,
  source_id: '<source-id>',
  event_label: 'Acme 宣布关厂',
  event_category: 'corporate',
  dates: [{ raw_text: '2024年3月15日', role: 'announcement' }]
})
await tools.chrono_analyze({ case_id: c.caseId, action: 'check' })
await tools.chrono_report({ case_id: c.caseId, audience: 'internal' })
```

运行 `npm run benchmark:temporal` 可做本地时序基准（无网络）。

报告支持 `redaction: internal | client | public | legal`；label、claim、标题和查询日志中的 PII 会脱敏，`public` 只渲染 high/medium band 行。`chrono_index` 不依赖托管数据库即可列出/筛选本地案卷。

报告工具只写本地文件，包含自包含的 `report.html` 时间线/冲突板。模型应调用 DSH `present` 展示 `presentFiles` 四个文件；`sources.csv` 留在案卷。插件不上传。人类可用 `/chrono list`、`/chrono status <caseId>`、`/chrono report <caseId>`。

## 工具

| 工具 | 用途 |
|---|---|
| `chrono_case` | 建立/打开/列出本地案卷 |
| `chrono_search` | 可选：通过 DSH 搜索发现 URL；结果不是证据 |
| `chrono_plan` | 确定性 query plan（主体/别名/事件/时间窗） |
| `chrono_ingest` | 冻结公开 URL 快照与元数据 |
| `chrono_index` | 本地案卷列表/筛选 |
| `chrono_feed` | RSS/Atom 条目 + 可选入库 |
| `chrono_gdelt` | GDELT DOC 2.0 新闻发现 + 可选入库 |
| `chrono_archive` | Wayback CDX 捕获；可选/可降级 |
| `chrono_collect` | 最多 50 URL；DSH job 或前台回退 |
| `chrono_watch` | 通过 DSH schedule 的持久观察 |
| `chrono_diff` | 与上一份报告的确定性 diff |
| `chrono_verify` | 重抓来源并记录哈希/状态漂移 |
| `chrono_claim` | 在案卷中记录 claim/陈述 |
| `chrono_review` | 人工复核/解释冲突 |
| `chrono_assert` | 记录事件和原始日期断言 |
| `chrono_analyze` | 冲突、证据向量、时间线、缺口、覆盖 |
| `chrono_report` | 可视化 `report.html` + Markdown/CSV + manifest 哈希 |
| `sherlock_check` | **legacy** 用户名检查，保留兼容 |
| `sherlock_sites` | **legacy** 站点列表 |

`sherlock-osint` skill 保留用于说明 legacy；主工作流是 `chrono-investigation`。

## 本地案卷

默认根目录：宿主工作目录下的 `.dsh-sherlock/chrono`。结构见英文 README。没有网站、服务器、账号或外部数据库；case ID 由插件生成，模型不能传文件路径。

## 配置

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
        # legacy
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

时序工具拒绝私有/回环地址；`allowPrivateHosts` 只属于 legacy 测试路径，不要在 profile 里开启。

## 安全边界

- 只读公开来源；不登录、不绕过付费墙/验证码/WAF、不使用凭据。
- 不建站、不做 SaaS、不做爬虫网络、不做批量收集。
- 不做身份/归属结论；不做人肉、骚扰或高风险决策。
- 报告不返回原始 HTML/完整正文；只放短引文、链接和哈希。
- 哈希是完整性校验，不是可信时间戳或法律意见。
- 不裁决真假；只报告已收集证据支持什么、冲突什么、未知什么。

## Legacy 用户名工具

`sherlock_check`/`sherlock_sites` 仍对 `data/sites.json` 的 Sherlock 格式快照工作，保留六态、随机负控制和 120 站上限；作为产品方向已弃用。旧行为和数据声明见 [docs/LEGACY-USERNAME.md](docs/LEGACY-USERNAME.md)。

上游数据 MIT；插件代码 Apache-2.0。见 `LICENSE`、`NOTICE`、`data/SHERLOCK-LICENSE`。

## 开发

![dsh-sherlock 时序基准：100 条合成事件的真实本地运行（不联网）——1 万次日期解析、100 个事件写入并分析、100 条时间线、200 个缺口与 5 个报告文件](https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-demo.gif)

*示意渲染（Illustrative mockup）：由真实命令输出渲染的示意帧，不是真实截图。*

*动图是 `npm run benchmark:temporal` 的真实 stdout（Node 24.22.1，不联网；2026-11-21 复跑）。耗时随机器不同；计数由 `CHRONO_BENCH_COUNT=100` 固定。*

**真实 DSH Web UI 截图**（2026-12-13，DSH 0.3.0-rc.1）：在隔离的 `DSH_HOME` 中用 `dsh plugin --profile web add` 安装本包、再以 `dsh web` 启动后拍下的 Plugins → Installed 插件详情页 —— 名称 Temporal evidence workbench、版本徽章 v0.5.8、包 id dsh-sherlock、描述、启用开关，以及真实的组件状态 `1 total · 1 running`。

![dsh-sherlock 的真实 DSH Web UI 截图：Plugins → Installed 插件详情页，显示名称 Temporal evidence workbench、版本徽章 v0.5.8 与组件状态 1 total · 1 running](https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-plugins-card-2026-12-13.png)

*本图是真实 DSH Web UI 截图，不是渲染图；上方旧图仍标注为 Illustrative mockup 示意渲染。*

需要 Node 24.9+。

```bash
npm ci
npm run typecheck
npm run lint
npm test
npm run check
npm run gate
```

真实 DSH schema 校验：

```bash
DSH_TOOLS_PATH=/path/to/dsh-tools/lib/index.js npm test
```

## 文档

- [时间证据模型](docs/TIME-EVIDENCE-MODEL.md)
- [Legacy 用户名行为](docs/LEGACY-USERNAME.md)
- [数据同步](docs/DATA.md)
- [发布](docs/RELEASING.md)
- [Benchmark](docs/BENCHMARK.md)
- [插件详情](docs/DETAIL.md)
- [安全策略](SECURITY.md)
- [贡献](CONTRIBUTING.md)

## 许可证

插件代码 Apache-2.0；legacy Sherlock 派生数据 MIT。见 `LICENSE`、`NOTICE`、`data/SHERLOCK-LICENSE`。

## 兼容性

- DeepSeek Harness：`dsh-v0.3.0-rc.4`（2026-12-18 验证）
- Node 与运行时要求：见 `package.json#engines`；宿主契约见 `docs/compatibility.md`


## 家族与致谢

<details>
<summary>展开全部插件</summary>

| 插件 | 状态 |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 已退役 — 见仓库 README |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 已冻结 — 见仓库 README |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 已冻结 — 见仓库 README |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 已退役 — 见仓库 README |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 已退役 — 见仓库 README |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
