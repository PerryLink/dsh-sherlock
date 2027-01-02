# dsh-sherlock

**Banco de trabajo de evidencia temporal: una fecha nunca es un solo hecho.**

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

![Tarjeta real del plugin dsh-sherlock en DeepSeek Harness Web UI](docs/assets/dsh-sherlock-plugins-card-2026-12-13.png)

*Captura real (2026-12-13): tarjeta del plugin `dsh-sherlock` en DeepSeek Harness Web UI. El nombre del paquete se conserva por continuidad; el producto es un banco de trabajo de evidencia temporal.*

## Descripción general

`dsh-sherlock` congela URLs públicas como instantáneas locales con hash SHA-256 en `.dsh-sherlock/chrono/cases/<caseId>/`, extrae afirmaciones de fecha en cinco relojes (`E` Evento, `P` Publicación, `F` Primera aparición, `O` Observado, `M` Modificado) con vector de evidencia `T-S-C-E` (`low` / `medium` / `high`), detecta siete clases deterministas de conflicto y exporta un paquete de informe local auditable. Presenta qué respaldan las fuentes y dónde discrepan, sin emitir veredictos de verdadero o falso.

## Inicio rápido

1. Instala `dsh-sherlock` en tu perfil de DeepSeek Harness:

```sh
dsh plugin --profile web add dsh-sherlock
```

2. Crea o abre un caso con `/chrono` o `chrono_case`, y congela URLs públicas con `chrono_ingest`:

```text
/chrono new-case --title "Product launch timeline"
```

3. Ejecuta `chrono_assert`, `chrono_analyze` y `chrono_report` para generar localmente `report.html`, `report.md`, `timeline.csv`, `sources.csv` y `report.manifest.json`.

## Capacidades principales

- **Modelo temporal de cinco relojes**: separa estrictamente `E` (Evento), `P` (Publicación), `F` (Primera aparición), `O` (Observado) y `M` (Modificado) para no confundir la fecha de publicación con la del evento.
- **Motor determinista de conflictos**: clasifica siete tipos (`hard_time`, `role_mismatch`, `precision_mismatch`, `timezone_ambiguity`, `sequence`, `version`, `dependence`) junto con declaraciones explícitas de cobertura y bandas `T-S-C-E`.
- **Trazabilidad congelada y exportación censurada por niveles**: guarda instantáneas SHA-256 por fuente y exporta el paquete completo con `redaction: internal | client | public | legal`.
- **Benchmark sin conexión**: incluye `npm run benchmark:temporal` (100 eventos sintéticos / 10 000 análisis de fechas) para validar extracción y conflictos de forma determinista.

## Cómo funciona

![Diagrama de la canalización de evidencia temporal dsh-sherlock](docs/assets/dsh-sherlock-flow-v5-light.svg)

`chrono_case` inicializa el directorio local del caso; `chrono_ingest`, `chrono_feed`, `chrono_gdelt` y `chrono_archive` obtienen fuentes públicas y congelan instantáneas SHA-256; `chrono_assert` registra afirmaciones de cinco relojes; `chrono_analyze` calcula conflictos, vacíos y cobertura; y `chrono_report` escribe el paquete local de informe.

## Comandos, herramientas e interfaz

| Entrada | Tipo | Descripción |
| :--- | :--- | :--- |
| `/chrono` | Comando slash | Gestiona casos de evidencia temporal y flujos de informes |
| `chrono-investigation` | Skill | Metodología guiada de investigación temporal en varios pasos |
| `chrono_*` (17 herramientas) | Herramientas modelo | Gestión de casos, ingesta de URL/Feed/GDELT/archivo, afirmaciones de cinco relojes, análisis de conflictos y exportación |
| `sherlock_check`, `sherlock_sites` | Herramientas heredadas | Herramientas heredadas conservadas (límite de 120 sitios) |

## Configuración

La referencia completa de las 18 claves está en [docs/configuration.md](docs/configuration.md).

| Clave | Valor por defecto | Descripción |
| :--- | :--- | :--- |
| `chronoRoot` | `.dsh-sherlock/chrono` | Directorio raíz local para instantáneas e informes |
| `chronoMaxSources` | `100` | Número máximo de fuentes congeladas por caso |
| `chronoMaxBytes` | `2097152` | Límite de bytes descargados por fuente |
| `chronoTimeoutMs` | `15000` | Tiempo límite de descarga de red (ms) |
| `chronoPerHostDelayMs` | `500` | Pausa cortés entre solicitudes consecutivas al mismo host (ms) |
| `chronoHonorRobots` | `true` | Respeta `robots.txt` del sitio destino por defecto |

## Límites de seguridad, permisos y restricciones conocidas

- **Solo presentación de evidencia**: resume qué afirman las instantáneas congeladas y dónde chocan; no dicta veredictos verdadero/falso, no aloja sitios web ni busca personas.
- **URLs públicas y rastreo cortés**: respeta `robots.txt` por defecto (`chronoHonorRobots: true`), límites de tamaño y pausas por host.
- **Niveles de censura**: elige el nivel `redaction` adecuado (`internal`, `client`, `public`, `legal`) antes de compartir informes fuera de tu espacio de trabajo.

## Compatibilidad

- DeepSeek Harness: `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` (alineado con el modo PTC de `0.4.1-alpha.1`)
- Node.js: `^24.22.3 || >=26.13.1`

## Extensiones y uso avanzado

- Combina `chrono_archive`, `chrono_gdelt` y `chrono_ingest` para contrastar la primera aparición archivada (`F`) con las fechas declaradas de evento (`E`) y publicación (`P`).
- Ejecuta `npm run benchmark:temporal` localmente tras ajustar analizadores de fechas o reglas de conflicto.

## FAQ

- **¿Por qué el paquete sigue llamándose `dsh-sherlock`?** Se conserva por continuidad en npm y perfiles existentes; el producto activo es el banco de trabajo temporal `chrono_*`.
- **¿Dónde se guardan las instantáneas congeladas?** En `.dsh-sherlock/chrono/cases/<caseId>/` (o la ruta personalizada `chronoRoot`).
- **¿Admite páginas con inicio de sesión o muro de pago?** No; solo descarga URLs públicas y respeta `robots.txt` por defecto.

## Ecosistema e interoperabilidad

`dsh-sherlock` forma parte de la familia de plugins PerryLink DSH y se integra con plugins de verificación de citas e informes de investigación. Catálogo completo en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```sh
pnpm install
pnpm run check
npm run benchmark:temporal
```

Licencia: [Apache-2.0](LICENSE); los datos heredados derivados de Sherlock siguen bajo MIT (ver NOTICE).
