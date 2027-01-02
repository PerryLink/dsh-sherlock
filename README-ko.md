# dsh-sherlock

**시계열 증거 워크벤치: 하나의 날짜가 곧 하나의 사실은 아닙니다.**

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

![DeepSeek Harness Web UI의 dsh-sherlock 플러그인 카드 실제 화면](docs/assets/dsh-sherlock-plugins-card-2026-12-13.png)

*실제 캡처(2026-12-13): DeepSeek Harness Web UI의 `dsh-sherlock` 플러그인 카드. 패키지 이름은 호환성을 위해 유지되며 제품 본질은 시계열 증거 워크벤치입니다.*

## 개요

`dsh-sherlock`은 공개 URL을 SHA-256 해시가 포함된 로컬 스냅샷(`.dsh-sherlock/chrono/cases/<caseId>/`)으로 동결하고, 5개 시계(`E` 사건, `P` 게시, `F` 최초 관측, `O` 수집 관측, `M` 수정)와 `T-S-C-E` 증거 벡터(`low` / `medium` / `high`)로 날짜 주장을 추출합니다. 7가지 시간 충돌을 결정론적으로 탐지해 감사 가능한 로컬 보고서 묶음을 내보내며, 참/거짓 판정 대신 증거 지지와 충돌만 보고합니다.

## 빠른 시작

1. DeepSeek Harness 프로필에 `dsh-sherlock`을 설치합니다:

```sh
dsh plugin --profile web add dsh-sherlock
```

2. `/chrono` 또는 `chrono_case`로 로컬 사건을 만들고 `chrono_ingest`로 공개 URL을 동결합니다:

```text
/chrono new-case --title "Product launch timeline"
```

3. `chrono_assert`, `chrono_analyze`, `chrono_report`를 순서대로 실행해 로컬에 `report.html`, `report.md`, `timeline.csv`, `sources.csv`, `report.manifest.json`을 생성합니다.

## 핵심 기능

- **5-시계 시간 모델**: `E`(사건 발생), `P`(게시), `F`(최초 아카이브), `O`(관측), `M`(수정)을 엄격히 분리해 게시일과 사건일을 혼동하지 않습니다.
- **결정론적 충돌 엔진**: 7가지 충돌 유형(`hard_time`, `role_mismatch`, `precision_mismatch`, `timezone_ambiguity`, `sequence`, `version`, `dependence`)과 명시적 커버리지 선언 및 `T-S-C-E` 증거 등급을 출력합니다.
- **동결 출처 및 단계별 마스킹 내보내기**: 출처별 SHA-256 텍스트 스냅샷을 저장하고 `redaction: internal | client | public | legal` 등급으로 보고서 묶음을 생성합니다.
- **오프라인 벤치마크**: `npm run benchmark:temporal`(합성 100개 이벤트 / 10,000회 날짜 파싱)로 파싱과 충돌 판정을 결정론적으로 검증합니다.

## 작동 방식

![dsh-sherlock 시계열 증거 파이프라인 다이어그램](docs/assets/dsh-sherlock-flow-v5-light.svg)

`chrono_case`가 로컬 사건 디렉터리를 초기화하고, `chrono_ingest` / `chrono_feed` / `chrono_gdelt` / `chrono_archive`가 공개 출처를 수집·SHA-256 동결하며, `chrono_assert`가 5-시계 주장을 기록하고, `chrono_analyze`가 충돌·공백·커버리지를 계산한 뒤 `chrono_report`가 로컬 보고서를 저장합니다.

## 명령, 도구 및 UI

| 진입점 | 유형 | 설명 |
| :--- | :--- | :--- |
| `/chrono` | 슬래시 명령 | 시계열 증거 사건 관리 및 보고서 워크플로 실행 |
| `chrono-investigation` | Skill | 다단계 시계열 검증 방법론 스킬 |
| `chrono_*`(17개 도구) | 모델 도구 | 사건 관리, URL/Feed/GDELT/아카이브 수집, 5-시계 주장, 충돌 분석, 보고서 내보내기 |
| `sherlock_check`, `sherlock_sites` | 호환 도구 | 유지되는 구버전 핸들 확인 도구(최대 120개 사이트) |

## 설정

전체 18개 설정 키와 기본값은 [docs/configuration.md](docs/configuration.md)를 참고하세요.

| 키 | 기본값 | 설명 |
| :--- | :--- | :--- |
| `chronoRoot` | `.dsh-sherlock/chrono` | 로컬 사건 스냅샷 및 보고서 루트 디렉터리 |
| `chronoMaxSources` | `100` | 사건당 동결 가능한 최대 출처 수 |
| `chronoMaxBytes` | `2097152` | 단일 출처 수집 바이트 상한 |
| `chronoTimeoutMs` | `15000` | 네트워크 수집 제한 시간(ms) |
| `chronoPerHostDelayMs` | `500` | 동일 호스트 연속 요청 간 예의 지연(ms) |
| `chronoHonorRobots` | `true` | 수집 시 대상 사이트 `robots.txt` 기본 준수 |

## 보안 경계, 권한 및 알려진 제한 사항

- **증거 제시 전용**: 동결 스냅샷이 지지하는 주장과 충돌만 보고하며 참/거짓 최종 판정, 외부 웹 호스팅, 인물 검색을 수행하지 않습니다.
- **공개 출처 및 예의 수집**: 기본으로 `robots.txt`(`chronoHonorRobots: true`)를 준수하고 바이트 상한과 호스트 간격을 적용합니다.
- **외부 공유 전 마스킹**: 보고서를 외부로 공유하기 전에 적절한 `redaction` 등급(`internal` / `client` / `public` / `legal`)을 선택하세요.

## 호환성

- DeepSeek Harness: `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`(`0.4.1-alpha.1` PTC 기본 모드 정렬)
- Node.js: `^24.22.3 || >=26.13.1`

## 확장 및 고급 활용

- `chrono_archive`, `chrono_gdelt`, `chrono_ingest`를 함께 사용해 아카이브 최초 관측일(`F`)과 본문 사건일(`E`)·게시일(`P`)을 교차 검증할 수 있습니다.
- 날짜 파서나 충돌 규칙을 수정한 뒤 `npm run benchmark:temporal`로 오프라인 회귀 검증을 실행하세요.

## FAQ

- **패키지 이름이 여전히 `dsh-sherlock`인 이유는 무엇인가요?** npm과 기존 프로필 연속성을 유지하기 위해서이며, 현재 핵심 제품은 `chrono_*` 시계열 증거 워크벤치입니다.
- **동결 스냅샷은 어디에 저장되나요?** 로컬 `.dsh-sherlock/chrono/cases/<caseId>/`(또는 지정한 `chronoRoot`) 경로에 저장됩니다.
- **로그인이나 유료 장벽 페이지를 수집할 수 있나요?** 아니요. 공개 접근 가능한 URL만 수집하며 기본으로 `robots.txt`를 준수합니다.

## 생태계 및 상호운용성

`dsh-sherlock`은 PerryLink DSH 플러그인 패밀리의 일부로 출처 검증 및 리서치 보고서 플러그인과 자연스럽게 협업합니다. 전체 목록은 [docs/family.md](docs/family.md)를 확인하세요.

## 개발 및 라이선스

```sh
pnpm install
pnpm run check
npm run benchmark:temporal
```

라이선스: [Apache-2.0](LICENSE)(구버전 Sherlock 파생 데이터는 MIT, NOTICE 참고).
