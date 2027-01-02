# dsh-sherlock Screenshot Storyboard

用于指导市场卡片与多语种 README 真实截图复拍，保留既有 `docs/assets/dsh-sherlock-plugins-card-2026-12-13.png` 与 `docs/assets/dsh-sherlock-flow-v5-light.svg`。

## 画面 1：插件卡片与案件初始化（主图）
- **画幅**：1440×900，DSH Web UI 浅色主题。
- **触发动作**：执行 `/chrono new-case --title "产品发布时间线核验"`。
- **关键元素**：案件 ID、本地快照根目录 `.dsh-sherlock/chrono/cases/<caseId>/` 与五时钟模型提示。
- **脱敏检查**：屏蔽真实用户名、内网域名与个人 token。

## 画面 2：五时钟断言与冲突检测
- **画幅**：1440×900。
- **触发动作**：使用 `chrono_ingest` 冻结两条公开公告后调用 `chrono_assert` 与 `chrono_analyze`。
- **关键元素**：`E`/`P`/`F`/`O`/`M` 五时钟列、`hard_time` 或 `role_mismatch` 冲突卡片、`T-S-C-E` 证据等级与覆盖率声明。

## 画面 3：本地四件套报告导出
- **画幅**：1440×900。
- **触发动作**：调用 `chrono_report`（`redaction: "public"`）。
- **关键元素**：`report.html`、`report.md`、`timeline.csv`、`sources.csv` 与 `report.manifest.json` 导出清单及脱敏级别标记。
