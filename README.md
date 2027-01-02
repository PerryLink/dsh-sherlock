# dsh-sherlock

**时间线证据工作台：一个日期从来不等于一个事实。**

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![CI](https://github.com/PerryLink/dsh-sherlock/actions/workflows/ci.yml/badge.svg)](https://github.com/PerryLink/dsh-sherlock/actions/workflows/ci.yml) [![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E24.22.3%20%7C%7C%20%3E%3D26.13.1-339933?style=flat-square&labelColor=2B3245)](#兼容性)

![dsh-sherlock 在 DeepSeek Harness 插件列表中的真实卡片截图](docs/assets/dsh-sherlock-plugins-card-2026-12-13.png)

*真实截图（2026-12-13）：DeepSeek Harness Web UI 中的 `dsh-sherlock` 插件卡片。包名为保持兼容性沿用原名，产品定位为时间线证据工作台。*


### 装完后第一句试试

> 使用 `/chrono new-case --title "产品发布时间线核验"` 创建一个本地时间线案件，并把这两条公开公告 URL 冻结为 SHA-256 快照后分析发布时间与事件时间是否存在冲突。

## 简介

`dsh-sherlock` 将公开网页 URL 冻结为带 SHA-256 哈希的本地快照（存于 `.dsh-sherlock/chrono/cases/<caseId>/`），按五类时钟（`E` 事件、`P` 发布、`F` 首次出现、`O` 观测、`M` 修改）与 `T-S-C-E` 证据向量（`low` / `medium` / `high`）抽取时间断言，确定性识别七类时间冲突并导出可审计的本地报告包。插件只呈现证据支持与冲突，不做真假裁决。

## 快速上手

1. 在 DeepSeek Harness 中安装 `dsh-sherlock`：

```sh
dsh plugin --profile web add dsh-sherlock
```

2. 使用 `/chrono` 或 `chrono_case` 创建本地案件，并用 `chrono_ingest` 冻结公开 URL：

```text
/chrono new-case --title "产品发布时间线核验"
```

3. 依次执行 `chrono_assert`、`chrono_analyze` 与 `chrono_report`，在本地生成 `report.html`、`report.md`、`timeline.csv`、`sources.csv` 与 `report.manifest.json`。


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **五时钟时间模型**：严格区分 `E`（事件发生）、`P`（发布时间）、`F`（首次见档）、`O`（观测时间）与 `M`（修改时间），避免把发布日期混同为事件日期。
- **确定性冲突引擎**：识别七类冲突（`hard_time`、`role_mismatch`、`precision_mismatch`、`timezone_ambiguity`、`sequence`、`version`、`dependence`），并输出显式覆盖率声明与 `T-S-C-E` 证据等级。
- **冻结溯源与分级脱敏导出**：为每份来源保存 SHA-256 文本快照，导出完整报告包（`report.html`、`report.md`、`timeline.csv`、`report.manifest.json` 及 `sources.csv`），支持 `redaction: internal | client | public | legal`。
- **离线基准测试**：内置 `npm run benchmark:temporal`（离线运行 100 条合成事件 / 10,000 次日期解析）以确定性验证解析与冲突判定。

## 工作原理

![dsh-sherlock 时间线证据流水线图](docs/assets/dsh-sherlock-flow-v5-light.svg)

`chrono_case` 初始化本地案件目录；`chrono_ingest` / `chrono_feed` / `chrono_gdelt` / `chrono_archive` 抓取公开来源并冻结 SHA-256 快照；`chrono_assert` 记录五时钟断言；`chrono_analyze` 计算冲突、缺口与覆盖范围；`chrono_report` 按指定脱敏级别落盘报告文件。

## 命令、工具与界面

| 入口 | 类型 | 说明 |
| :--- | :--- | :--- |
| `/chrono` | 斜杠命令 | 管理时间线证据案件并驱动报告流程 |
| `chrono-investigation` | Skill | 多步骤时间线取证与核验工作流技能 |
| `chrono_*`（17 个工具） | 模型工具 | 案件管理、URL/Feed/GDELT/归档采集、五时钟断言、冲突分析与报告导出 |
| `sherlock_check`、`sherlock_sites` | 历史兼容工具 | 保留的旧版工具（站点上限 120） |

## 配置

完整 18 项配置键及默认值见 [docs/configuration.md](docs/configuration.md)。

| 配置键 | 默认值 | 说明 |
| :--- | :--- | :--- |
| `chronoRoot` | `.dsh-sherlock/chrono` | 本地案件快照与报告根目录 |
| `chronoMaxSources` | `100` | 单案件允许冻结的最大来源数量 |
| `chronoMaxBytes` | `2097152` | 单来源抓取字节上限 |
| `chronoTimeoutMs` | `15000` | 网络抓取超时（毫秒） |
| `chronoPerHostDelayMs` | `500` | 同主机连续请求礼貌间隔（毫秒） |
| `chronoHonorRobots` | `true` | 抓取时默认遵守目标站点 `robots.txt` |

## 安全边界、权限与已知限制

- **仅做证据呈现**：只报告冻结快照所支持的断言与冲突，不给出真/假最终裁决，不托管对外网站，也不提供自然人搜索。
- **公开来源与礼貌抓取**：默认遵守 `robots.txt`（`chronoHonorRobots: true`），受单来源字节上限与主机间隔约束。
- **对外分发前分级脱敏**：向外部共享报告前，请显式选择 `redaction` 级别（`internal` / `client` / `public` / `legal`）。

## 兼容性

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0`（已对齐 `0.4.1-alpha.1` PTC 默认模式：17 个 `chrono_*` 工具支持结构化 `output.schema`，只读采集/分析工具标注 `isConcurrencySafe`）· Node `^24.22.3 || >=26.13.1` · Apache-2.0 · 最近核验 `dsh-v0.4.1-alpha.1`（2026-12-29）
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**5,166**（2026-11-08 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-sherlock)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

## 扩展与进阶

- 联合使用 `chrono_archive`、`chrono_gdelt` 与 `chrono_ingest`，将归档首次见档时间（`F`）与正文声称的事件时间（`E`）、发布时间（`P`）交叉比对。
- 调整日期解析或冲突规则后，在本地执行 `npm run benchmark:temporal` 做离线回归验证。

## FAQ

- **为什么包名仍叫 `dsh-sherlock`？** 为保持 npm 与现有 profile 连续性沿用旧包名，当前核心产品是 `chrono_*` 时间线证据工作台。
- **冻结快照保存在哪里？** 保存在本地 `.dsh-sherlock/chrono/cases/<caseId>/`（或自定义的 `chronoRoot`）目录下。
- **支持抓取登录态或付费墙网页吗？** 不支持，仅抓取公开可访问 URL 并默认遵守 `robots.txt`。

## 生态与互操作

`dsh-sherlock` 属于 PerryLink DSH 插件家族，可与文献核验、研究报告类插件协同构建可审计时间线；全家族 99 款插件目录见 [docs/family.md](docs/family.md)。

## 开发与许可证

```sh
pnpm install
pnpm run check
npm run benchmark:temporal
```

许可证：[Apache-2.0](LICENSE)；旧版 Sherlock 派生数据仍为 MIT（见 NOTICE）。

<!-- automd:footer -->
© PerryLink · [GitHub](https://github.com/PerryLink/dsh-sherlock)
<!-- /automd:footer -->
