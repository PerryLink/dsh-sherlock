# dsh-sherlock

**時間線證據工作台：一個日期從來不等於一個事實。**

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

![dsh-sherlock 在 DeepSeek Harness 插件列表中的真實卡片截圖](docs/assets/dsh-sherlock-plugins-card-2026-12-13.png)

*真實截圖（2026-12-13）：DeepSeek Harness Web UI 中的 `dsh-sherlock` 插件卡片。套件名稱為保持相容性沿用原名，產品定位為時間線證據工作台。*

## 簡介

`dsh-sherlock` 將公開網頁 URL 凍結為帶 SHA-256 雜湊的本地快照（存於 `.dsh-sherlock/chrono/cases/<caseId>/`），按五類時鐘（`E` 事件、`P` 發佈、`F` 首次見檔、`O` 觀測、`M` 修改）與 `T-S-C-E` 證據向量（`low` / `medium` / `high`）抽取時間斷言，確定性識別七類時間衝突並匯出可稽核的本地報告包。插件僅呈現證據支持與衝突，不做真假裁決。

## 快速上手

1. 在 DeepSeek Harness 中安裝 `dsh-sherlock`：

```sh
dsh plugin --profile web add dsh-sherlock
```

2. 使用 `/chrono` 或 `chrono_case` 建立本地案件，並用 `chrono_ingest` 凍結公開 URL：

```text
/chrono new-case --title "產品發佈時間線核驗"
```

3. 依序執行 `chrono_assert`、`chrono_analyze` 與 `chrono_report`，在本地產生 `report.html`、`report.md`、`timeline.csv`、`sources.csv` 與 `report.manifest.json`。

## 核心能力

- **五時鐘時間模型**：嚴格區分 `E`（事件發生）、`P`（發佈時間）、`F`（首次見檔）、`O`（觀測時間）與 `M`（修改時間），避免把發佈日期混同為事件日期。
- **確定性衝突引擎**：識別七類衝突（`hard_time`、`role_mismatch`、`precision_mismatch`、`timezone_ambiguity`、`sequence`、`version`、`dependence`），並輸出顯式覆蓋率聲明與 `T-S-C-E` 證據等級。
- **凍結溯源與分級脫敏匯出**：為每份來源保存 SHA-256 文字快照，匯出完整報告包（`report.html`、`report.md`、`timeline.csv`、`report.manifest.json` 與 `sources.csv`），支援 `redaction: internal | client | public | legal`。
- **離線基準測試**：內建 `npm run benchmark:temporal`（離線執行 100 條合成事件 / 10,000 次日期解析）以確定性驗證解析與衝突判定。

## 工作原理

![dsh-sherlock 時間線證據流水線圖](docs/assets/dsh-sherlock-flow-v5-light.svg)

`chrono_case` 初始化本地案件目錄；`chrono_ingest` / `chrono_feed` / `chrono_gdelt` / `chrono_archive` 抓取公開來源並凍結 SHA-256 快照；`chrono_assert` 記錄五時鐘斷言；`chrono_analyze` 計算衝突、缺口與覆蓋範圍；`chrono_report` 按指定脫敏級別落盤報告檔案。

## 命令、工具與介面

| 入口 | 類型 | 說明 |
| :--- | :--- | :--- |
| `/chrono` | 斜線命令 | 管理時間線證據案件並驅動報告流程 |
| `chrono-investigation` | Skill | 多步驟時間線取證與核驗工作流技能 |
| `chrono_*`（17 個工具） | 模型工具 | 案件管理、URL/Feed/GDELT/歸檔採集、五時鐘斷言、衝突分析與報告匯出 |
| `sherlock_check`、`sherlock_sites` | 歷史相容工具 | 保留的舊版工具（站點上限 120） |

## 配置

完整 18 項配置鍵與預設值見 [docs/configuration.md](docs/configuration.md)。

| 配置鍵 | 預設值 | 說明 |
| :--- | :--- | :--- |
| `chronoRoot` | `.dsh-sherlock/chrono` | 本地案件快照與報告根目錄 |
| `chronoMaxSources` | `100` | 單案件允許凍結的最大來源數量 |
| `chronoMaxBytes` | `2097152` | 單來源抓取位元組上限 |
| `chronoTimeoutMs` | `15000` | 網路抓取逾時（毫秒） |
| `chronoPerHostDelayMs` | `500` | 同主機連續請求禮貌間隔（毫秒） |
| `chronoHonorRobots` | `true` | 抓取時預設遵守目標站點 `robots.txt` |

## 安全邊界、權限與已知限制

- **僅做證據呈現**：只報告凍結快照所支持的斷言與衝突，不給出真/假最終裁決，不託管對外網站，也不提供自然人搜尋。
- **公開來源與禮貌抓取**：預設遵守 `robots.txt`（`chronoHonorRobots: true`），受單來源位元組上限與主機間隔約束。
- **對外分發前分級脫敏**：向外部共享報告前，請顯式選擇 `redaction` 級別（`internal` / `client` / `public` / `legal`）。

## 相容性

- DeepSeek Harness：`>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`（已對齊 `0.4.1-alpha.1` PTC 預設模式）
- Node.js：`^24.22.3 || >=26.13.1`

## 擴展與進階

- 聯合使用 `chrono_archive`、`chrono_gdelt` 與 `chrono_ingest`，將歸檔首次見檔時間（`F`）與正文聲稱的事件時間（`E`）、發佈時間（`P`）交叉比對。
- 調整日期解析或衝突規則後，在本地執行 `npm run benchmark:temporal` 做離線回歸驗證。

## FAQ

- **為什麼套件名仍叫 `dsh-sherlock`？** 為保持 npm 與現有 profile 連續性沿用舊名，目前核心產品是 `chrono_*` 時間線證據工作台。
- **凍結快照儲存在哪裡？** 儲存在本地 `.dsh-sherlock/chrono/cases/<caseId>/`（或自訂的 `chronoRoot`）目錄下。
- **支援抓取登入態或付費牆網頁嗎？** 不支援，僅抓取公開可存取 URL 並預設遵守 `robots.txt`。

## 生態與互操作

`dsh-sherlock` 屬於 PerryLink DSH 插件家族，可與文獻核驗、研究報告類插件協同構建可稽核時間線；全家族插件目錄見 [docs/family.md](docs/family.md)。

## 開發與授權條款

```sh
pnpm install
pnpm run check
npm run benchmark:temporal
```

授權條款：[Apache-2.0](LICENSE)；舊版 Sherlock 派生資料仍為 MIT（見 NOTICE）。
