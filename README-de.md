# dsh-sherlock

**Werkbank für zeitliche Nachweise: Ein Datum allein ist noch keine Tatsache.**

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

![Echte dsh-sherlock-Plugin-Karte in der DeepSeek Harness Web UI](docs/assets/dsh-sherlock-plugins-card-2026-12-13.png)

*Echte Aufnahme (2026-12-13): `dsh-sherlock`-Plugin-Karte in der DeepSeek Harness Web UI. Der Paketname bleibt aus Kontinuitätsgründen erhalten; das Produkt ist eine Werkbank für zeitliche Nachweise.*

## Überblick

`dsh-sherlock` friert öffentliche URLs als lokale Text-Snapshots mit SHA-256-Hash unter `.dsh-sherlock/chrono/cases/<caseId>/` ein, extrahiert Datumsbehauptungen über fünf Uhren (`E` Ereignis, `P` Veröffentlichung, `F` Erstsichtung, `O` Beobachtung, `M` Änderung) samt `T-S-C-E`-Evidenzvektor (`low` / `medium` / `high`), erkennt sieben deterministische Konfliktklassen und exportiert ein prüfbares lokales Berichtspaket. Es stellt Nachweise und Widersprüche dar, ohne Wahr/Falsch-Urteile zu fällen.

## Schnellstart

1. Installieren Sie `dsh-sherlock` in Ihrem DeepSeek-Harness-Profil:

```sh
dsh plugin --profile web add dsh-sherlock
```

2. Legen Sie mit `/chrono` oder `chrono_case` einen lokalen Fall an und frieren Sie öffentliche URLs mit `chrono_ingest` ein:

```text
/chrono new-case --title "Product launch timeline"
```

3. Führen Sie `chrono_assert`, `chrono_analyze` und `chrono_report` aus, um lokal `report.html`, `report.md`, `timeline.csv`, `sources.csv` und `report.manifest.json` zu erzeugen.

## Kernfunktionen

- **Fünf-Uhren-Zeitmodell**: Trennt `E` (Ereignis), `P` (Veröffentlichung), `F` (Erstsichtung), `O` (Beobachtung) und `M` (Änderung), damit Veröffentlichungsdaten nie mit Ereignisdaten verwechselt werden.
- **Deterministische Konflikt-Engine**: Klassifiziert sieben Konfliktarten (`hard_time`, `role_mismatch`, `precision_mismatch`, `timezone_ambiguity`, `sequence`, `version`, `dependence`) mit expliziter Abdeckungsangabe und `T-S-C-E`-Evidenzstufen.
- **Eingefrorene Herkunft & abgestufte Schwärzung**: Speichert SHA-256-Snapshots je Quelle und exportiert das Berichtspaket mit `redaction: internal | client | public | legal`.
- **Offline-Benchmark**: Enthält `npm run benchmark:temporal` (100 synthetische Ereignisse / 10.000 Datumsanalysen) zur deterministischen Regression.

## Funktionsweise

![Diagramm der dsh-sherlock-Pipeline für zeitliche Nachweise](docs/assets/dsh-sherlock-flow-v5-light.svg)

`chrono_case` initialisiert das lokale Fallverzeichnis; `chrono_ingest`, `chrono_feed`, `chrono_gdelt` und `chrono_archive` laden öffentliche Quellen und frieren SHA-256-Snapshots ein; `chrono_assert` erfasst Fünf-Uhren-Behauptungen; `chrono_analyze` ermittelt Konflikte, Lücken und Abdeckung; `chrono_report` schreibt das lokale Berichtspaket.

## Befehle, Werkzeuge & Oberfläche

| Eintrag | Typ | Beschreibung |
| :--- | :--- | :--- |
| `/chrono` | Slash-Befehl | Verwaltet Zeitlinien-Fälle und startet Berichtsabläufe |
| `chrono-investigation` | Skill | Geführte mehrstufige Methodik für Zeitlinien-Prüfungen |
| `chrono_*` (17 Tools) | Modell-Tools | Fallverwaltung, URL/Feed/GDELT/Archiv-Erfassung, Fünf-Uhren-Behauptungen, Konfliktanalyse und Berichtsexport |
| `sherlock_check`, `sherlock_sites` | Legacy-Tools | Beibehaltene Alt-Tools (Limit 120 Seiten) |

## Konfiguration

Alle 18 Konfigurationsschlüssel sind in [docs/configuration.md](docs/configuration.md) dokumentiert.

| Schlüssel | Standard | Beschreibung |
| :--- | :--- | :--- |
| `chronoRoot` | `.dsh-sherlock/chrono` | Lokales Wurzelverzeichnis für Snapshots und Berichte |
| `chronoMaxSources` | `100` | Maximale Anzahl eingefrorener Quellen pro Fall |
| `chronoMaxBytes` | `2097152` | Byte-Obergrenze pro Quelle |
| `chronoTimeoutMs` | `15000` | Netzwerk-Timeout in Millisekunden |
| `chronoPerHostDelayMs` | `500` | Höflicher Abstand zwischen Anfragen an denselben Host (ms) |
| `chronoHonorRobots` | `true` | Beachtet standardmäßig `robots.txt` der Zielseite |

## Sicherheitsgrenzen, Berechtigungen & bekannte Einschränkungen

- **Reine Evidenzdarstellung**: Zeigt nur, was eingefrorene Snapshots belegen und wo Konflikte bestehen; fällt keine Wahr/Falsch-Urteile, hostet keine Website und führt keine Personensuche durch.
- **Öffentliche URLs & höfliches Abrufen**: Respektiert standardmäßig `robots.txt` (`chronoHonorRobots: true`), Größenlimits und Host-Abstände.
- **Schwärzungsstufen**: Wählen Sie vor externer Weitergabe die passende `redaction`-Stufe (`internal`, `client`, `public`, `legal`).

## Kompatibilität

- DeepSeek Harness: `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` (abgestimmt auf `0.4.1-alpha.1` PTC-Standardmodus)
- Node.js: `^24.22.3 || >=26.13.1`

## Erweiterungen & Fortgeschrittene Nutzung

- Kombinieren Sie `chrono_archive`, `chrono_gdelt` und `chrono_ingest`, um Archiv-Erstsichtungen (`F`) gegen angegebene Ereignis- (`E`) und Veröffentlichungsdaten (`P`) zu prüfen.
- Führen Sie nach Anpassungen an Datumsparsern oder Konfliktregeln lokal `npm run benchmark:temporal` aus.

## FAQ

- **Warum heißt das Paket weiterhin `dsh-sherlock`?** Zur Wahrung von npm- und Profil-Kontinuität; das aktive Produkt ist die `chrono_*`-Werkbank für zeitliche Nachweise.
- **Wo werden eingefrorene Snapshots gespeichert?** Unter `.dsh-sherlock/chrono/cases/<caseId>/` (oder im benutzerdefinierten `chronoRoot`).
- **Werden Login- oder Paywall-Seiten abgerufen?** Nein; es werden nur öffentlich zugängliche URLs unter Beachtung von `robots.txt` abgerufen.

## Ökosystem & Interoperabilität

`dsh-sherlock` gehört zur PerryLink-DSH-Plugin-Familie und ergänzt Plugins für Quellenprüfung und Forschungsberichte. Gesamtkatalog siehe [docs/family.md](docs/family.md).

## Entwicklung & Lizenz

```sh
pnpm install
pnpm run check
npm run benchmark:temporal
```

Lizenz: [Apache-2.0](LICENSE); abgeleitete Legacy-Sherlock-Daten bleiben unter MIT (siehe NOTICE).
