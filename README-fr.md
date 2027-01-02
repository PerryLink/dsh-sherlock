# dsh-sherlock

**Atelier de preuves temporelles : une date n'est jamais un fait à elle seule.**

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

![Carte réelle du plugin dsh-sherlock dans DeepSeek Harness Web UI](docs/assets/dsh-sherlock-plugins-card-2026-12-13.png)

*Capture réelle (2026-12-13) : carte du plugin `dsh-sherlock` dans DeepSeek Harness Web UI. Le nom du paquet est conservé par continuité ; le produit est un atelier de preuves temporelles.*

## Présentation

`dsh-sherlock` fige des URL publiques en instantanés locaux avec empreinte SHA-256 sous `.dsh-sherlock/chrono/cases/<caseId>/`, extrait les assertions de date selon cinq horloges (`E` Événement, `P` Publication, `F` Première apparition, `O` Observé, `M` Modifié) et un vecteur de preuve `T-S-C-E` (`low` / `medium` / `high`), détecte sept classes déterministes de conflits et exporte un dossier de rapport local auditable. Il expose ce que les preuves étayent et où elles divergent, sans rendre de verdict vrai/faux.

## Démarrage rapide

1. Installez `dsh-sherlock` dans votre profil DeepSeek Harness :

```sh
dsh plugin --profile web add dsh-sherlock
```

2. Créez ou ouvrez un dossier via `/chrono` ou `chrono_case`, puis figez des URL publiques avec `chrono_ingest` :

```text
/chrono new-case --title "Product launch timeline"
```

3. Exécutez `chrono_assert`, `chrono_analyze` et `chrono_report` pour produire localement `report.html`, `report.md`, `timeline.csv`, `sources.csv` et `report.manifest.json`.

## Capacités clés

- **Modèle temporel à cinq horloges** : distingue strictement `E` (Événement), `P` (Publication), `F` (Première apparition), `O` (Observé) et `M` (Modifié) afin de ne pas confondre date de publication et date d'événement.
- **Moteur déterministe de conflits** : classe sept types (`hard_time`, `role_mismatch`, `precision_mismatch`, `timezone_ambiguity`, `sequence`, `version`, `dependence`) avec déclaration explicite de couverture et niveaux `T-S-C-E`.
- **Provenance figée et caviardage par niveaux** : conserve un instantané texte SHA-256 par source et exporte le rapport avec `redaction: internal | client | public | legal`.
- **Benchmark hors ligne** : inclut `npm run benchmark:temporal` (100 événements synthétiques / 10 000 analyses de dates) pour valider de façon déterministe l'extraction et la détection de conflits.

## Fonctionnement

![Schéma du pipeline de preuves temporelles dsh-sherlock](docs/assets/dsh-sherlock-flow-v5-light.svg)

`chrono_case` initialise le dossier local ; `chrono_ingest`, `chrono_feed`, `chrono_gdelt` et `chrono_archive` récupèrent les sources publiques et figent les instantanés SHA-256 ; `chrono_assert` enregistre les assertions ; `chrono_analyze` calcule conflits, lacunes et couverture ; et `chrono_report` génère le dossier de rapport local.

## Commandes, outils et interface

| Entrée | Type | Description |
| :--- | :--- | :--- |
| `/chrono` | Commande slash | Gère les dossiers de preuves temporelles et les rapports |
| `chrono-investigation` | Skill | Méthodologie guidée d'enquête temporelle en plusieurs étapes |
| `chrono_*` (17 outils) | Outils modèle | Gestion de dossier, collecte URL/Feed/GDELT/archive, assertions cinq horloges, analyse de conflits et export |
| `sherlock_check`, `sherlock_sites` | Outils hérités | Outils hérités conservés (limite de 120 sites) |

## Configuration

La référence complète des 18 clés est dans [docs/configuration.md](docs/configuration.md).

| Clé | Valeur par défaut | Description |
| :--- | :--- | :--- |
| `chronoRoot` | `.dsh-sherlock/chrono` | Répertoire racine local des instantanés et rapports |
| `chronoMaxSources` | `100` | Nombre maximal de sources figées par dossier |
| `chronoMaxBytes` | `2097152` | Plafond d'octets téléchargés par source |
| `chronoTimeoutMs` | `15000` | Délai d'expiration réseau (ms) |
| `chronoPerHostDelayMs` | `500` | Délai courtois entre requêtes vers le même hôte (ms) |
| `chronoHonorRobots` | `true` | Respecte `robots.txt` par défaut lors de la collecte |

## Limites de sécurité, permissions et restrictions connues

- **Présentation de preuves uniquement** : résume ce que soutiennent les instantanés figés et leurs divergences ; ne tranche jamais vrai/faux, n'héberge aucun site et n'effectue aucune recherche de personnes.
- **URL publiques et collecte courtoise** : respecte `robots.txt` par défaut (`chronoHonorRobots: true`), les plafonds de taille et le rythme par hôte.
- **Niveaux de caviardage** : choisissez toujours le niveau `redaction` approprié (`internal`, `client`, `public`, `legal`) avant tout partage externe.

## Compatibilité

- DeepSeek Harness : `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` (aligné sur le mode PTC `0.4.1-alpha.1`)
- Node.js : `^24.22.3 || >=26.13.1`

## Extensions et usage avancé

- Combinez `chrono_archive`, `chrono_gdelt` et `chrono_ingest` pour croiser la première apparition archivée (`F`) avec les dates déclarées d'événement (`E`) et de publication (`P`).
- Exécutez `npm run benchmark:temporal` localement après toute modification des analyseurs de dates ou règles de conflit.

## FAQ

- **Pourquoi le paquet s'appelle-t-il encore `dsh-sherlock` ?** Par continuité npm et profils existants ; le produit actif est l'atelier temporel `chrono_*`.
- **Où sont stockés les instantanés figés ?** Sous `.dsh-sherlock/chrono/cases/<caseId>/` (ou le chemin personnalisé `chronoRoot`).
- **Peut-il collecter des pages payantes ou authentifiées ?** Non ; uniquement des URL publiques en respectant `robots.txt` par défaut.

## Écosystème et interopérabilité

`dsh-sherlock` appartient à la famille de plugins PerryLink DSH et s'associe aux plugins de vérification de citations et de rapports de recherche. Catalogue complet dans [docs/family.md](docs/family.md).

## Développement et licence

```sh
pnpm install
pnpm run check
npm run benchmark:temporal
```

Licence : [Apache-2.0](LICENSE) ; les données dérivées de l'ancien Sherlock restent sous MIT (voir NOTICE).
