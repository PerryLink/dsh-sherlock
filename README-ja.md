# dsh-sherlock

**時系列エビデンス・ワークベンチ：ひとつの日付がそのままひとつの事実になることはありません。**

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

![DeepSeek Harness Web UI の dsh-sherlock プラグインカード実画面](docs/assets/dsh-sherlock-plugins-card-2026-12-13.png)

*実画面（2026-12-13）：DeepSeek Harness Web UI 上の `dsh-sherlock` プラグインカード。パッケージ名は継続性のため維持され、製品本体は時系列エビデンス・ワークベンチです。*

## 概要

`dsh-sherlock` は公開 URL を SHA-256 ハッシュ付きのローカルスナップショット（`.dsh-sherlock/chrono/cases/<caseId>/`）として凍結し、5 つの時計（`E` 出来事・`P` 公開・`F` 初出・`O` 観測・`M` 更新）と `T-S-C-E` 根拠ベクトル（`low` / `medium` / `high`）で日付主張を抽出します。7 種類の時間矛盾を決定論的に検出し、監査可能なローカルレポート一式を出力します。真偽判定は行わず、根拠の支持と矛盾のみを提示します。

## クイックスタート

1. DeepSeek Harness に `dsh-sherlock` をインストールします：

```sh
dsh plugin --profile web add dsh-sherlock
```

2. `/chrono` または `chrono_case` でローカル案件を作成し、`chrono_ingest` で公開 URL を凍結します：

```text
/chrono new-case --title "Product launch timeline"
```

3. `chrono_assert`、`chrono_analyze`、`chrono_report` を順に実行し、`report.html`、`report.md`、`timeline.csv`、`sources.csv`、`report.manifest.json` をローカル生成します。

## 主な機能

- **5 クロック時間モデル**：`E`（発生）・`P`（公開）・`F`（初出）・`O`（観測）・`M`（改訂）を厳密に分離し、公開日と出来事日を混同しません。
- **決定論的矛盾エンジン**：7 種の矛盾（`hard_time`、`role_mismatch`、`precision_mismatch`、`timezone_ambiguity`、`sequence`、`version`、`dependence`）を分類し、カバレッジ宣言と `T-S-C-E` 根拠帯を出力します。
- **凍結来歴と段階的マスキング出力**：出典ごとの SHA-256 テキストスナップショットを保存し、`redaction: internal | client | public | legal` 指定でレポート一式を書き出します。
- **オフラインベンチマーク**：`npm run benchmark:temporal`（合成 100 イベント / 10,000 回日付解析）により抽出と矛盾検出を決定論的に検証できます。

## 仕組み

![dsh-sherlock 時系列エビデンス・パイプライン図](docs/assets/dsh-sherlock-flow-v5-light.svg)

`chrono_case` で案件ディレクトリを初期化し、`chrono_ingest` / `chrono_feed` / `chrono_gdelt` / `chrono_archive` で公開ソースを取得・SHA-256 凍結、`chrono_assert` で 5 クロック主張を記録、`chrono_analyze` で矛盾・空白・網羅範囲を算出し、`chrono_report` でローカルレポートを出力します。

## コマンド・ツール・UI

| エントリ | 種別 | 説明 |
| :--- | :--- | :--- |
| `/chrono` | スラッシュコマンド | 時系列エビデンス案件の管理とレポート出力の起動 |
| `chrono-investigation` | Skill | 多段階の時系列検証ワークフロー手順 |
| `chrono_*`（17 ツール） | モデルツール | 案件管理、URL/Feed/GDELT/アーカイブ取得、5 クロック主張、矛盾分析、レポート出力 |
| `sherlock_check`・`sherlock_sites` | 互換ツール | 維持されている旧版ハンドル確認ツール（最大 120 サイト） |

## 設定

全 18 項目の設定キーと既定値は [docs/configuration.md](docs/configuration.md) を参照してください。

| キー | 既定値 | 説明 |
| :--- | :--- | :--- |
| `chronoRoot` | `.dsh-sherlock/chrono` | ローカル案件スナップショットとレポートのルートディレクトリ |
| `chronoMaxSources` | `100` | 1 案件あたり凍結できる最大ソース数 |
| `chronoMaxBytes` | `2097152` | 1 ソースあたりの取得バイト上限 |
| `chronoTimeoutMs` | `15000` | ネットワーク取得タイムアウト（ミリ秒） |
| `chronoPerHostDelayMs` | `500` | 同一ホスト連続アクセス間の礼儀間隔（ミリ秒） |
| `chronoHonorRobots` | `true` | 取得時に対象サイトの `robots.txt` を既定で遵守 |

## セキュリティ境界・権限・既知の制限

- **根拠提示に徹する設計**：凍結スナップショットが支持する主張と矛盾のみを報告し、真偽の断定・外部サイトホスティング・個人検索は行いません。
- **公開ソースと礼儀ある取得**：既定で `robots.txt`（`chronoHonorRobots: true`）を遵守し、サイズ上限とホスト間隔を強制します。
- **外部共有前のマスキング**：外部へ共有する前に適切な `redaction` レベル（`internal` / `client` / `public` / `legal`）を指定してください。

## 互換性

- DeepSeek Harness：`>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`（`0.4.1-alpha.1` PTC 既定モード対応）
- Node.js：`^24.22.3 || >=26.13.1`

## 拡張と応用

- `chrono_archive`・`chrono_gdelt` と `chrono_ingest` を併用し、アーカイブ初出日（`F`）と本文主張の発生日（`E`）・公開日（`P`）を突き合わせられます。
- 日付パーサや矛盾ルールを変更した後は `npm run benchmark:temporal` でオフライン回帰検証を実行してください。

## FAQ

- **なぜパッケージ名が `dsh-sherlock` のままなのですか？** npm と既存プロファイルの継続性を保つためであり、現在の主力機能は `chrono_*` 時系列エビデンス・ワークベンチです。
- **凍結スナップショットはどこに保存されますか？** ローカルの `.dsh-sherlock/chrono/cases/<caseId>/`（または `chronoRoot` 指定先）に保存されます。
- **ログイン必須ページや有料記事は取得できますか？** いいえ。公開アクセス可能な URL のみを対象とし、既定で `robots.txt` を遵守します。

## エコシステムと相互運用

`dsh-sherlock` は PerryLink DSH プラグインファミリーの一員で、出典検証やリサーチレポート系プラグインと連携できます。一覧は [docs/family.md](docs/family.md) を参照してください。

## 開発とライセンス

```sh
pnpm install
pnpm run check
npm run benchmark:temporal
```

ライセンス：[Apache-2.0](LICENSE)（旧版 Sherlock 由来データは MIT、NOTICE 参照）。
