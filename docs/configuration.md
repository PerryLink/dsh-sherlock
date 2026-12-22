# dsh-sherlock 完整配置参考

所有可调项均可在 profile patch 中配置。时序工具（`chrono_*`）始终拒绝内网与回环地址；`allowPrivateHosts` 仅适用于历史遗留测试路径，请勿在生产 profile 中开启。

## 时序证据工作台（Chrono）

| 配置键 | 默认值 | 说明 |
|---|---|---|
| `chronoRoot` | `'.dsh-sherlock/chrono'` | 本地案件与报告存储根目录（位于宿主工作目录下） |
| `chronoMaxSources` | `50` | 单案件批量采集允许的最大来源数 |
| `chronoMaxBytes` | `2097152` | 单个公开 URL 快照允许抓取的最大字节数（2 MiB） |
| `chronoTimeoutMs` | `15000` | 单次公开来源抓取超时时间（毫秒） |
| `chronoPerHostDelayMs` | `250` | 同主机抓取请求之间的最小节流间隔（毫秒） |
| `chronoHonorRobots` | `true` | 抓取公开 URL 前是否遵守站点 `robots.txt` 门禁 |

## 历史用户名核查工具（Legacy）

| 配置键 | 默认值 | 说明 |
|---|---|---|
| `defaultScope` | `'core'` | 默认检查站点分组范围 |
| `maxSites` | `120` | 单次检查最多覆盖的站点数量上限 |
| `concurrency` | `10` | 并发请求上限 |
| `perHostDelayMs` | `350` | 同主机请求节流间隔（毫秒） |
| `timeoutMs` | `10000` | 单站点 HTTP 超时时间（毫秒） |
| `toolTimeoutMs` | `180000` | 整次工具调用的总超时时间（毫秒） |
| `maxResponseBytes` | `524288` | 单次响应体读取上限（512 KiB） |
| `maxVerify` | `30` | 单次最多执行的随机阴性对照验证次数 |
| `cacheTtlMs` | `600000` | 检查结果内存缓存有效期（毫秒） |
| `includeNsfw` | `false` | 是否包含标记为 NSFW 的站点 |
| `honorExclusions` | `true` | 是否遵守站点排除名单 |
| `allowPrivateHosts` | `false` | 仅限本地遗留测试使用，生产环境请保持 `false` |
