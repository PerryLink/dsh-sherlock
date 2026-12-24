<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-hero-en-dark.webp">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-hero-en-light.webp" width="100%" alt="dsh-sherlock: um evento afirmado duas vezes em datas diferentes — E event 2024-03-15 de a.example e 2024-03-20 de b.example — vira um conflito hard_time blocking com banda de evidência low e status contested; à direita estão o id do conflito, os cinco arquivos do relatório e as opções de resolução">
</picture>

# dsh-sherlock

Versão atual `0.5.14`.

**Uma bancada de evidência temporal: uma data nunca é um único fato.**

*URLs → snapshots congelados + SHA-256 → afirmações de data em bruto com cinco relógios e um vetor T-S-C-E → conflitos, lacunas e cobertura determinísticos → um relatório local. Ele informa o que a evidência sustenta e o que entra em conflito; nunca emite um veredicto de verdadeiro/falso. Não constrói nem hospeda nenhum site e não procura pessoas.*

Última verificação: DeepSeek Harness `dsh-v0.4.0-alpha.1` (2026-12-24).

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![CI](https://github.com/PerryLink/dsh-sherlock/actions/workflows/ci.yml/badge.svg)](https://github.com/PerryLink/dsh-sherlock/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-Apache%202.0%20AND%20MIT-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D24.9%20%3C25-brightgreen.svg)]()

</div>

> O nome é mantido por continuidade. A direção do produto é evidência temporal, não enumeração de nomes de usuário.

---

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **5,166** (2026-11-08 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-sherlock); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

## O que faz

`chrono_case` → `chrono_ingest` / `chrono_feed` / `chrono_gdelt` / `chrono_archive` → `chrono_assert` → `chrono_analyze` → `chrono_report`

- **chrono_case** cria/abre um caso local.
- **chrono_ingest** busca de 1 a 10 URLs públicas, guarda snapshots de texto e SHA-256, e extrai as datas declaradas.
- **chrono_assert** registra um evento e suas afirmações de data em bruto com um papel (`event`, `announcement`, `effective`, `publication`, `update`, `correction`, `retraction`, `access`, `deadline`, `period`).
- **chrono_analyze** executa uma análise determinística de conflitos/evidência/linha do tempo/lacunas/cobertura.
- Cada fonte/consulta é registrada em `queries.jsonl`; o relatório tem um log de consultas e TEG por valor de tempo. O gate de robots e o atraso por host se aplicam à ingestão de URLs.
- **chrono_report** grava um `report.html` autocontido, `report.md`, `timeline.csv`, `sources.csv` e `report.manifest.json`; `presentFiles` recomenda quatro.
- A skill `chrono-investigation` carrega o método: cinco relógios, T-S-C-E, tratamento de conflitos, linguagem de incerteza.

### Cinco relógios (nunca colapsados em uma única "data")

| Eixo | Significado |
|---|---|
| **E** Event | quando o evento afirmado aconteceu ou entrou em vigor |
| **P** Publication | quando a afirmação foi tornada pública pela primeira vez |
| **F** First seen | a prova mais antiga de que alguém poderia tê-la visto (arquivo) |
| **O** Observed | quando esta bancada a buscou |
| **M** Modified | quando a fonte diz que foi editada/retratada |

Os axiomas de precedência `E ≤ P ≤ F ≤ O`, `P ≤ M`, `E ≤ M` são verificados; uma violação é um `temporal_anomaly`, não uma conclusão.

### Vetor de evidência T-S-C-E

Cada evento/afirmação carrega:

- **T** precisão temporal/fuso horário/papel,
- **S** rastreabilidade da fonte,
- **C** corroboração independente,
- **E** reprodutibilidade de snapshot/span/hash.

O relatório mostra o vetor e uma banda (`low`/`medium`/`high`), não uma única "porcentagem de credibilidade". Uma única fonte ou uma cópia sindicada nunca pode ser `high`.

### Classes de conflito de datas

`hard_time` (mesmo papel, precisão comparável, intervalos disjuntos), `role_mismatch`, `precision_mismatch`, `timezone_ambiguity`, `sequence`, `version`, `dependence`. O relatório diz o que resolveria um conflito; ele não escolhe uma data "verdadeira".

### Declaração de cobertura

Uma conclusão negativa exige uma declaração de cobertura: o que foi consultado, onde, em que janela/idioma/escopo de domínio, quando, quantos resultados e o que estava inacessível. `not checked`, `checked and not found`, `unreachable` e `insufficient evidence` são distintos.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-flow-v5-light.svg" width="100%" alt="dsh-sherlock estrutura: uma URL pública é congelada em um snapshot com SHA-256, suas datas declaradas viram afirmações em bruto que carregam cinco relógios e um vetor T-S-C-E, e a análise determinística deriva conflitos, lacunas e cobertura antes de gravar um relatório local; a ferramenta nunca escolhe uma data">
</picture>

*Estrutura: ingestão → afirmação → análise; `conflicts[]`, `gaps[]` e `coverage` são calculados de forma determinística, e os cinco relógios nunca são colapsados em uma única “data”. Os rótulos do diagrama são os nomes reais das ferramentas e dos campos, então a mesma imagem serve aos cinco idiomas.*

## Início rápido

```bash
dsh plugin --profile web add dsh-sherlock
```

Peça ao DSH:

```text
Create a temporal case for this question: "When did Acme announce the factory closure, and why do the two sources disagree?"
I have these URLs: ...
Use chrono_case, chrono_ingest, chrono_assert, chrono_analyze, and chrono_report.
Do not decide which source is true; show the date roles, conflicts, gaps, and what would resolve them.
```

Ou chame as ferramentas diretamente no PTC:

```js
const c = await tools.chrono_case({
  action: 'create',
  title: 'Acme closure timeline',
  question: 'When did Acme announce the closure?',
  purpose: 'internal',
  subject_type: 'organization',
  subject_name: 'Acme'
})
await tools.chrono_ingest({ case_id: c.caseId, urls: ['https://example.com/notice'] })
// Read the returned source id, then record the raw date text. Do not calculate the date.
await tools.chrono_assert({
  case_id: c.caseId,
  source_id: '<source-id>',
  event_label: 'Acme announced the closure',
  event_category: 'corporate',
  dates: [{ raw_text: '2024年3月15日', role: 'announcement' }]
})
await tools.chrono_analyze({ case_id: c.caseId, action: 'check' })
await tools.chrono_report({ case_id: c.caseId, audience: 'internal' })
```

Execute `npm run benchmark:temporal` para o benchmark temporal local (sem rede).

Os relatórios aceitam `redaction: internal | client | public | legal`; PII em rótulos, claims, títulos e logs de consulta é redigida, e `public` só renderiza linhas de banda high/medium. `chrono_index` lista/filtra casos locais sem um banco de dados hospedado.

A ferramenta de relatório grava arquivos locais, incluindo um `report.html` autocontido com o painel de linha do tempo/conflitos. O modelo deve chamar `present` do DSH com os quatro `presentFiles` (`report.html`, `report.md`, `timeline.csv`, `report.manifest.json`); `sources.csv` permanece no caso. O plugin não os envia. Uma pessoa pode usar `/chrono list`, `/chrono status <caseId>` ou `/chrono report <caseId>`.

## Ferramentas

| Ferramenta | Propósito |
|---|---|
| `chrono_case` | criar/abrir/listar um caso local |
| `chrono_search` | descoberta opcional via busca do DSH; retorna URLs, não evidência |
| `chrono_plan` | plano de consultas determinístico (sujeito/alias/evento/janelas) |
| `chrono_ingest` | congelar snapshots de URLs públicas + metadados |
| `chrono_index` | listar/pesquisar casos locais |
| `chrono_feed` | entradas RSS/Atom + ingestão opcional |
| `chrono_gdelt` | descoberta de notícias GDELT DOC 2.0 + ingestão opcional |
| `chrono_archive` | capturas do Wayback CDX; opcional e com degradação |
| `chrono_collect` | até 50 URLs; job do DSH ou execução em primeiro plano |
| `chrono_watch` | vigilância local durável via DSH schedule |
| `chrono_diff` | diff determinístico contra um relatório anterior |
| `chrono_verify` | rebuscar uma fonte e registrar deriva de hash/status |
| `chrono_claim` | registrar uma claim/declaração no caso |
| `chrono_review` | revisão/resolução humana de um conflito |
| `chrono_assert` | registrar eventos e afirmações de data em bruto |
| `chrono_analyze` | conflitos, vetores de evidência, linha do tempo, lacunas, cobertura |
| `chrono_report` | `report.html` visual + Markdown/CSV + hashes do manifesto |
| `sherlock_check` | **legacy**: verificação de nome de usuário; mantida para usuários existentes |
| `sherlock_sites` | **legacy**: lista de sites |

A skill `sherlock-osint` é mantida para explicar por que agora é legacy. O fluxo principal é `chrono-investigation`.

## Armazenamento local de casos

Raiz padrão: `.dsh-sherlock/chrono` sob o diretório de trabalho do host.

```text
cases/<caseId>/
  case.json
  sources.jsonl
  watch.json
  events.jsonl
  dates.jsonl
  snapshots/<snapshotId>.txt
  conflicts.json
  gaps.json
  coverage.json
  reports/<reportId>/
    report.md
    timeline.csv
    sources.csv
    report.manifest.json
```

Nenhum site, servidor, conta ou banco de dados externo é criado. Os IDs de caso são gerados pelo plugin; o modelo não pode passar um caminho do sistema de arquivos.

## Configuração

A referência completa das 18 chaves de configuração e seus padrões está documentada em [docs/configuration.md](docs/configuration.md).

| Chave | Valor padrão | Descrição |
| :--- | :--- | :--- |
| `chronoRoot` | `.dsh-sherlock/chrono` | Diretório raiz para instantâneos de casos e relatórios locais |
| `chronoMaxSources` | `100` | Número máximo de fontes congeladas por caso |
| `chronoMaxBytes` | `2097152` | Limite de bytes baixados por fonte |
| `chronoTimeoutMs` | `15000` | Tempo limite da busca de rede em milissegundos |
| `chronoPerHostDelayMs` | `500` | Atraso cortês por host entre buscas consecutivas |
| `chronoHonorRobots` | `true` | Respeita as diretivas `robots.txt` do alvo durante a ingestão |

## Segurança e limites

- Apenas fontes públicas; sem login, paywall, CAPTCHA, contorno de WAF ou uso de credenciais.
- Sem site próprio, SaaS, rede de rastreadores ou coleta em massa.
- Sem conclusão de identidade/atribuição; sem busca de pessoas, doxxing ou decisões de alto impacto.
- Sem HTML bruto/texto completo de artigos no relatório; apenas citações curtas + links + hashes.
- Um hash é uma verificação de integridade, não um carimbo de tempo confiável nem uma opinião legal.
- A bancada não decide se uma afirmação é verdadeira; informa o que a evidência coletada sustenta, o que entra em conflito e o que permanece desconhecido.

## Ferramentas legacy de nomes de usuário

`sherlock_check` e `sherlock_sites` ainda operam sobre o manifesto em formato Sherlock fixado em `data/sites.json`, com os seis estados originais (`claimed`, `available`, `unknown`, `blocked`, `illegal`, `unreliable`), controles negativos aleatórios e limite de 120 sites. Estão obsoletas como direção de produto; veja [docs/LEGACY-USERNAME.md](docs/LEGACY-USERNAME.md) para o comportamento antigo e o aviso de dados.

Os dados upstream são licenciados sob MIT; veja `data/SHERLOCK-LICENSE` e `NOTICE`. O código do plugin é Apache-2.0.

## Desenvolvimento

![dsh-sherlock benchmark temporal: uma execução local real sem rede sobre 100 eventos sintéticos — 10 000 análises de datas, 100 eventos adicionados e analisados, uma linha do tempo de 100 entradas, 200 lacunas e 5 arquivos de relatório](https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-demo.gif)

*Mockup ilustrativo: quadros renderizados a partir da saída real do comando; não é uma captura de tela.*

*Animado: a saída real por stdout de `npm run benchmark:temporal` no Node 24.22.1 sem rede (reexecutado em 2026-11-21). Os tempos variam conforme a máquina; as contagens são fixadas por `CHRONO_BENCH_COUNT=100`.*

**Captura real da interface web do DSH** (2026-12-13, DSH 0.3.0-rc.1): a página de detalhes do plugin em Plugins → Installed após instalar este pacote num `DSH_HOME` isolado com `dsh plugin --profile web add` e servi-lo com `dsh web` — o nome Temporal evidence workbench, o selo v0.5.8, o id de pacote dsh-sherlock, a descrição, o interruptor de ativação e o estado dos componentes `1 total · 1 running`.

![dsh-sherlock captura real da interface web do DSH: a página de detalhes do plugin em Plugins → Installed com o nome Temporal evidence workbench, o selo v0.5.8 e o estado dos componentes 1 total · 1 running](https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-plugins-card-2026-12-13.png)

*Esta imagem é uma captura real da interface web do DSH, não um render; as imagens anteriores continuam mockups ilustrativos.*

Requer Node 24.9+.

```bash
npm ci
npm run typecheck
npm run lint
npm test
npm run check
npm run gate
```

`npm run gate` executa a validação de dados, o `checkJs` do TypeScript, oxlint, a suíte de testes do Node e `npm pack --dry-run`. O validador de esquema real do DSH pode ser usado com:

```bash
DSH_TOOLS_PATH=/path/to/dsh-tools/lib/index.js npm test
```

## Documentação

- [Modelo de evidência temporal](docs/TIME-EVIDENCE-MODEL.md)
- [Comportamento legacy de nomes de usuário](docs/LEGACY-USERNAME.md)
- [Pacote de dados e sincronização](docs/DATA.md)
- [Publicação](docs/RELEASING.md)
- [Notas do benchmark](docs/BENCHMARK.md)
- [Páginas de detalhe do plugin](docs/DETAIL.md)
- [Política de segurança](SECURITY.md)
- [Contribuição](CONTRIBUTING.md)

## Licença

Apache-2.0 para o código do plugin; MIT para os dados derivados do Sherlock legacy. Veja `LICENSE`, `NOTICE`, `data/SHERLOCK-LICENSE`.

## Compatibilidade

- DeepSeek Harness: `dsh-v0.4.0-alpha.1` (verificado em 2026-12-18)
- Requisitos de Node e runtime: ver `package.json#engines`; contrato do host em `docs/compatibility.md`


## Família e agradecimentos

<details>
<summary>Expandir todos os plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver o README do repositório |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver o README do repo |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
