# dsh-sherlock

**Bancada de evidência temporal: uma data nunca equivale a um único fato.**

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

![Cartão real do plugin dsh-sherlock na DeepSeek Harness Web UI](docs/assets/dsh-sherlock-plugins-card-2026-12-13.png)

*Captura real (2026-12-13): cartão do plugin `dsh-sherlock` na DeepSeek Harness Web UI. O nome do pacote é mantido por continuidade; o produto é uma bancada de evidência temporal.*

## Visão geral

`dsh-sherlock` congela URLs públicas em snapshots locais com hash SHA-256 sob `.dsh-sherlock/chrono/cases/<caseId>/`, extrai asserções de data em cinco relógios (`E` Evento, `P` Publicação, `F` Primeira aparição, `O` Observado, `M` Modificado) com vetor `T-S-C-E` (`low` / `medium` / `high`), detecta sete classes determinísticas de conflito e exporta um pacote local auditável. Relata apenas o que as evidências sustentam e onde divergem, sem emitir veredictos de verdadeiro ou falso.

## Início rápido

1. Instale `dsh-sherlock` no seu perfil do DeepSeek Harness:

```sh
dsh plugin --profile web add dsh-sherlock
```

2. Crie ou abra um caso com `/chrono` ou `chrono_case` e congele URLs públicas com `chrono_ingest`:

```text
/chrono new-case --title "Product launch timeline"
```

3. Execute `chrono_assert`, `chrono_analyze` e `chrono_report` para gerar localmente `report.html`, `report.md`, `timeline.csv`, `sources.csv` e `report.manifest.json`.

## Recursos principais

- **Modelo temporal de cinco relógios**: separa `E` (Evento), `P` (Publicação), `F` (Primeira aparição), `O` (Observado) e `M` (Modificado), evitando confundir data de publicação com data do evento.
- **Motor determinístico de conflitos**: classifica sete tipos (`hard_time`, `role_mismatch`, `precision_mismatch`, `timezone_ambiguity`, `sequence`, `version`, `dependence`) com declarações explícitas de cobertura e faixas `T-S-C-E`.
- **Proveniência congelada e exportação com redação**: salva snapshots SHA-256 por fonte e exporta o pacote completo com `redaction: internal | client | public | legal`.
- **Benchmark offline**: inclui `npm run benchmark:temporal` (100 eventos sintéticos / 10.000 análises de datas) para validação determinística.

## Como funciona

![Diagrama do pipeline de evidência temporal dsh-sherlock](docs/assets/dsh-sherlock-flow-v5-light.svg)

`chrono_case` inicializa o diretório local do caso; `chrono_ingest`, `chrono_feed`, `chrono_gdelt` e `chrono_archive` coletam fontes públicas e congelam snapshots SHA-256; `chrono_assert` registra asserções de cinco relógios; `chrono_analyze` avalia conflitos, lacunas e cobertura; e `chrono_report` grava o relatório local.

## Comandos, ferramentas e interface

| Entrada | Tipo | Descrição |
| :--- | :--- | :--- |
| `/chrono` | Comando slash | Gerencia casos de evidência temporal e dispara relatórios |
| `chrono-investigation` | Skill | Metodologia guiada em etapas para investigação temporal |
| `chrono_*` (17 ferramentas) | Ferramentas do modelo | Gestão de casos, ingestão de URL/Feed/GDELT/arquivo, asserções de cinco relógios, análise de conflitos e exportação |
| `sherlock_check`, `sherlock_sites` | Ferramentas legadas | Ferramentas legadas mantidas (limite de 120 sites) |

## Configuração

Referência completa das 18 chaves em [docs/configuration.md](docs/configuration.md).

| Chave | Padrão | Descrição |
| :--- | :--- | :--- |
| `chronoRoot` | `.dsh-sherlock/chrono` | Diretório raiz local para snapshots e relatórios |
| `chronoMaxSources` | `100` | Número máximo de fontes congeladas por caso |
| `chronoMaxBytes` | `2097152` | Limite de bytes por fonte coletada |
| `chronoTimeoutMs` | `15000` | Tempo limite de coleta em rede (ms) |
| `chronoPerHostDelayMs` | `500` | Atraso cortês entre requisições consecutivas ao mesmo host (ms) |
| `chronoHonorRobots` | `true` | Respeita `robots.txt` do destino por padrão |

## Limites de segurança, permissões e limitações conhecidas

- **Somente apresentação de evidências**: resume o que os snapshots congelados afirmam e onde conflitam; nunca emite veredictos verdadeiro/falso, não hospeda sites nem pesquisa pessoas.
- **URLs públicas e coleta cortês**: respeita `robots.txt` por padrão (`chronoHonorRobots: true`), limites de tamanho e intervalos por host.
- **Níveis de redação**: selecione o nível `redaction` adequado (`internal`, `client`, `public`, `legal`) antes de compartilhar relatórios externamente.

## Compatibilidade

- DeepSeek Harness: `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` (alinhado ao modo PTC de `0.4.1-alpha.1`)
- Node.js: `^24.22.3 || >=26.13.1`

## Extensões e uso avançado

- Combine `chrono_archive`, `chrono_gdelt` e `chrono_ingest` para cruzar a primeira aparição arquivada (`F`) com as datas declaradas de evento (`E`) e publicação (`P`).
- Execute `npm run benchmark:temporal` localmente após personalizar analisadores de data ou heurísticas de conflito.

## FAQ

- **Por que o pacote ainda se chama `dsh-sherlock`?** O nome é mantido por continuidade no npm e perfis existentes; o produto ativo é a bancada temporal `chrono_*`.
- **Onde os snapshots congelados são armazenados?** Em `.dsh-sherlock/chrono/cases/<caseId>/` (ou no caminho personalizado `chronoRoot`).
- **Suporta páginas com login ou paywall?** Não; coleta apenas URLs públicas e respeita `robots.txt` por padrão.

## Ecossistema e interoperabilidade

`dsh-sherlock` faz parte da família de plugins PerryLink DSH e se combina com plugins de verificação de citações e relatórios de pesquisa. Catálogo completo em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```sh
pnpm install
pnpm run check
npm run benchmark:temporal
```

Licença: [Apache-2.0](LICENSE); dados legados derivados do Sherlock permanecem sob MIT (veja NOTICE).
