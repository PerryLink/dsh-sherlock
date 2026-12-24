<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-hero-en-dark.webp">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-hero-en-light.webp" width="100%" alt="dsh-sherlock: un evento afirmado dos veces con fechas distintas — E event 2024-03-15 de a.example y 2024-03-20 de b.example — se convierte en un conflicto hard_time blocking con banda de evidencia low y estado contested; a la derecha están el id del conflicto, los cinco archivos del informe y las opciones de resolución">
</picture>

# dsh-sherlock

Versión actual `0.5.14`.

**Un banco de trabajo de evidencia temporal: una fecha nunca es un solo hecho.**

*URLs → instantáneas congeladas + SHA-256 → afirmaciones de fecha en bruto con cinco relojes y un vector T-S-C-E → conflictos, vacíos y cobertura deterministas → un informe local. Informa de lo que la evidencia respalda y de lo que entra en conflicto; nunca emite un veredicto de verdadero/falso. No construye ni aloja ningún sitio web y no busca personas.*

Última verificación: DeepSeek Harness `dsh-v0.4.0-alpha.1` (2026-12-24).

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![CI](https://github.com/PerryLink/dsh-sherlock/actions/workflows/ci.yml/badge.svg)](https://github.com/PerryLink/dsh-sherlock/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-Apache%202.0%20AND%20MIT-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D24.9%20%3C25-brightgreen.svg)]()

</div>

> El nombre se conserva por continuidad. La dirección del producto es la evidencia temporal, no la enumeración de nombres de usuario.

---

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **5,166** (2026-11-08 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-sherlock); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

## Qué hace

`chrono_case` → `chrono_ingest` / `chrono_feed` / `chrono_gdelt` / `chrono_archive` → `chrono_assert` → `chrono_analyze` → `chrono_report`

- **chrono_case** crea/abre un caso local.
- **chrono_ingest** obtiene de 1 a 10 URLs públicas, guarda instantáneas de texto y SHA-256, y extrae las fechas declaradas.
- **chrono_assert** registra un evento y sus afirmaciones de fecha en bruto con un rol (`event`, `announcement`, `effective`, `publication`, `update`, `correction`, `retraction`, `access`, `deadline`, `period`).
- **chrono_analyze** ejecuta un análisis determinista de conflictos/evidencia/línea de tiempo/vacíos/cobertura.
- Cada fuente/consulta se registra en `queries.jsonl`; el informe incluye un registro de consultas y el TEG por cada valor temporal. La puerta de robots y el retardo por host se aplican a la ingesta de URLs.
- **chrono_report** escribe un `report.html` autocontenido, `report.md`, `timeline.csv`, `sources.csv` y `report.manifest.json`; `presentFiles` recomienda cuatro.
- La skill `chrono-investigation` contiene el método: cinco relojes, T-S-C-E, tratamiento de conflictos, lenguaje de incertidumbre.

### Cinco relojes (nunca colapsados en una única "fecha")

| Eje | Significado |
|---|---|
| **E** Event | cuándo ocurrió o entró en vigor el evento afirmado |
| **P** Publication | cuándo se hizo pública por primera vez la afirmación |
| **F** First seen | la prueba más temprana de que alguien pudo haberlo visto (archivo) |
| **O** Observed | cuándo lo obtuvo este banco de trabajo |
| **M** Modified | cuándo la fuente dice que fue editado/retractado |

Se comprueban los axiomas de precedencia `E ≤ P ≤ F ≤ O`, `P ≤ M`, `E ≤ M`; una violación es un `temporal_anomaly`, no una conclusión.

### Vector de evidencia T-S-C-E

Cada evento/afirmación lleva:

- **T** precisión temporal/zona horaria/rol,
- **S** trazabilidad de la fuente,
- **C** corroboración independiente,
- **E** reproducibilidad de instantánea/span/hash.

El informe muestra el vector y una banda (`low`/`medium`/`high`), no un único "porcentaje de credibilidad". Una sola fuente o una copia sindicada nunca pueden ser `high`.

### Clases de conflicto de fechas

`hard_time` (mismo rol, precisión comparable, intervalos disjuntos), `role_mismatch`, `precision_mismatch`, `timezone_ambiguity`, `sequence`, `version`, `dependence`. El informe dice qué resolvería un conflicto; no elige una fecha "verdadera".

### Declaración de cobertura

Una conclusión negativa requiere una declaración de cobertura: qué se consultó, dónde, en qué ventana/idioma/ámbito de dominio, cuándo, cuántos resultados y qué fue inaccesible. `not checked`, `checked and not found`, `unreachable` e `insufficient evidence` son distintos.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-flow-v5-light.svg" width="100%" alt="dsh-sherlock estructura: una URL pública se congela en una instantánea con SHA-256, sus fechas declaradas se convierten en afirmaciones en bruto que llevan cinco relojes y un vector T-S-C-E, y el análisis determinista deriva conflictos, vacíos y cobertura antes de escribir un informe local; la herramienta nunca elige una fecha">
</picture>

*Estructura: ingesta → afirmación → análisis; `conflicts[]`, `gaps[]` y `coverage` se calculan de forma determinista, y los cinco relojes nunca se colapsan en una sola “fecha”. Las etiquetas del diagrama son los nombres reales de las herramientas y de los campos, así que la misma imagen sirve para los cinco idiomas.*

## Inicio rápido

```bash
dsh plugin --profile web add dsh-sherlock
```

Pídele a DSH:

```text
Create a temporal case for this question: "When did Acme announce the factory closure, and why do the two sources disagree?"
I have these URLs: ...
Use chrono_case, chrono_ingest, chrono_assert, chrono_analyze, and chrono_report.
Do not decide which source is true; show the date roles, conflicts, gaps, and what would resolve them.
```

O llama a las herramientas directamente en PTC:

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

Ejecuta `npm run benchmark:temporal` para el benchmark temporal local (sin red).

Los informes admiten `redaction: internal | client | public | legal`; la PII en etiquetas, claims, títulos y registros de consultas se redacta, y `public` solo renderiza filas de banda high/medium. `chrono_index` lista/filtra casos locales sin una base de datos alojada.

La herramienta de informe escribe archivos locales, incluido un `report.html` autocontenido con el tablero de línea de tiempo/conflictos. El modelo debe llamar a `present` de DSH con los cuatro `presentFiles` (`report.html`, `report.md`, `timeline.csv`, `report.manifest.json`); `sources.csv` permanece en el caso. El plugin no los sube. Una persona puede usar `/chrono list`, `/chrono status <caseId>` o `/chrono report <caseId>`.

## Herramientas

| Herramienta | Propósito |
|---|---|
| `chrono_case` | crear/abrir/listar un caso local |
| `chrono_search` | descubrimiento opcional vía la búsqueda de DSH; devuelve URLs, no evidencia |
| `chrono_plan` | plan de consultas determinista (sujeto/alias/evento/ventanas) |
| `chrono_ingest` | congelar instantáneas de URLs públicas + metadatos |
| `chrono_index` | listar/buscar casos locales |
| `chrono_feed` | entradas RSS/Atom + ingesta opcional |
| `chrono_gdelt` | descubrimiento de noticias GDELT DOC 2.0 + ingesta opcional |
| `chrono_archive` | capturas de Wayback CDX; opcional y con degradación |
| `chrono_collect` | hasta 50 URLs; job de DSH o ejecución en primer plano |
| `chrono_watch` | vigilancia local duradera vía DSH schedule |
| `chrono_diff` | diff determinista contra un informe anterior |
| `chrono_verify` | volver a obtener una fuente y registrar la deriva de hash/estado |
| `chrono_claim` | registrar una claim/declaración en el caso |
| `chrono_review` | revisión/resolución humana de un conflicto |
| `chrono_assert` | registrar eventos y afirmaciones de fecha en bruto |
| `chrono_analyze` | conflictos, vectores de evidencia, línea de tiempo, vacíos, cobertura |
| `chrono_report` | `report.html` visual + Markdown/CSV + hashes del manifiesto |
| `sherlock_check` | **legacy**: comprobación de nombre de usuario; se mantiene para usuarios existentes |
| `sherlock_sites` | **legacy**: lista de sitios |

La skill `sherlock-osint` se conserva para explicar por qué ahora es legacy. El flujo principal es `chrono-investigation`.

## Almacén local de casos

Raíz por defecto: `.dsh-sherlock/chrono` bajo el directorio de trabajo del host.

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

No se crea ningún sitio web, servidor, cuenta ni base de datos externa. Los ID de caso los genera el plugin; el modelo no puede pasar una ruta del sistema de archivos.

## Configuración

La referencia completa de las 18 claves de configuración y sus valores predeterminados se documenta en [docs/configuration.md](docs/configuration.md).

| Clave | Valor por defecto | Descripción |
| :--- | :--- | :--- |
| `chronoRoot` | `.dsh-sherlock/chrono` | Directorio raíz para instantáneas de casos e informes locales |
| `chronoMaxSources` | `100` | Número máximo de fuentes congeladas por caso |
| `chronoMaxBytes` | `2097152` | Límite de bytes descargados por fuente |
| `chronoTimeoutMs` | `15000` | Tiempo de espera de la descarga de red en milisegundos |
| `chronoPerHostDelayMs` | `500` | Retardo cortés por host entre descargas consecutivas |
| `chronoHonorRobots` | `true` | Respeta las directivas `robots.txt` del objetivo durante la ingesta |

## Seguridad y límites

- Solo fuentes públicas; sin inicio de sesión, muro de pago, CAPTCHA, evasión de WAF ni uso de credenciales.
- Sin sitio propio, SaaS, red de rastreadores ni recolección masiva.
- Sin conclusión de identidad/atribución; sin búsqueda de personas, doxxing ni decisiones de alto impacto.
- Sin HTML en bruto ni texto completo de artículos en el informe; solo citas breves + enlaces + hashes.
- Un hash es una comprobación de integridad, no una marca de tiempo de confianza ni una opinión legal.
- El banco de trabajo no decide si una afirmación es verdadera; informa de lo que respalda la evidencia recopilada, lo que entra en conflicto y lo que sigue siendo desconocido.

## Herramientas legacy de nombres de usuario

`sherlock_check` y `sherlock_sites` siguen operando sobre el manifiesto en formato Sherlock fijado en `data/sites.json`, con los seis estados originales (`claimed`, `available`, `unknown`, `blocked`, `illegal`, `unreliable`), controles negativos aleatorios y un límite de 120 sitios. Están obsoletas como dirección de producto; consulta [docs/LEGACY-USERNAME.md](docs/LEGACY-USERNAME.md) para el comportamiento antiguo y el aviso de datos.

Los datos upstream tienen licencia MIT; consulta `data/SHERLOCK-LICENSE` y `NOTICE`. El código del plugin es Apache-2.0.

## Desarrollo

![dsh-sherlock benchmark temporal: una ejecución local real sin red sobre 100 eventos sintéticos — 10 000 análisis de fechas, 100 eventos añadidos y analizados, una línea de tiempo de 100 entradas, 200 vacíos y 5 archivos de informe](https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-demo.gif)

*Mockup ilustrativo: fotogramas renderizados a partir de la salida real del comando; no es una captura de pantalla.*

*Animado: la salida real por stdout de `npm run benchmark:temporal` en Node 24.22.1 sin red (reejecutado el 2026-11-21). Los tiempos varían según la máquina; los recuentos están fijados por `CHRONO_BENCH_COUNT=100`.*

**Captura real de la interfaz web de DSH** (2026-12-13, DSH 0.3.0-rc.1): la página de detalle del plugin en Plugins → Installed tras instalar este paquete en un `DSH_HOME` aislado con `dsh plugin --profile web add` y servirlo con `dsh web` — el nombre Temporal evidence workbench, la insignia v0.5.8, el id de paquete dsh-sherlock, la descripción, el interruptor de activación y el estado de los componentes `1 total · 1 running`.

![dsh-sherlock captura real de la interfaz web de DSH: la página de detalle del plugin en Plugins → Installed con el nombre Temporal evidence workbench, la insignia v0.5.8 y el estado de los componentes 1 total · 1 running](https://raw.githubusercontent.com/PerryLink/dsh-sherlock/main/docs/assets/dsh-sherlock-plugins-card-2026-12-13.png)

*Esta imagen es una captura real de la interfaz web de DSH, no un render; las imágenes anteriores siguen siendo mockups ilustrativos.*

Requiere Node 24.9+.

```bash
npm ci
npm run typecheck
npm run lint
npm test
npm run check
npm run gate
```

`npm run gate` ejecuta la validación de datos, el `checkJs` de TypeScript, oxlint, la suite de tests de Node y `npm pack --dry-run`. El validador de esquema real de DSH puede usarse con:

```bash
DSH_TOOLS_PATH=/path/to/dsh-tools/lib/index.js npm test
```

## Documentación

- [Modelo de evidencia temporal](docs/TIME-EVIDENCE-MODEL.md)
- [Comportamiento legacy de nombres de usuario](docs/LEGACY-USERNAME.md)
- [Paquete de datos y sincronización](docs/DATA.md)
- [Publicación](docs/RELEASING.md)
- [Notas del benchmark](docs/BENCHMARK.md)
- [Páginas de detalle del plugin](docs/DETAIL.md)
- [Política de seguridad](SECURITY.md)
- [Contribuir](CONTRIBUTING.md)

## Licencia

Apache-2.0 para el código del plugin; MIT para los datos derivados del Sherlock legacy. Véase `LICENSE`, `NOTICE`, `data/SHERLOCK-LICENSE`.

## Compatibilidad

- DeepSeek Harness: `dsh-v0.4.0-alpha.1` (verificado el 2026-12-18)
- Requisitos de Node y runtime: ver `package.json#engines`; contrato del host en `docs/compatibility.md`


## Familia y agradecimientos

<details>
<summary>Desplegar todos los plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver el README del repositorio |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver el README del repo |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
