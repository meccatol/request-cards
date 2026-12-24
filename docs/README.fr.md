# Cartes de demandes pour Herdr

[English](../README.md) | [한국어](README.ko.md) | [日本語](README.ja.md) | [简体中文](README.zh-Hans.md) | [繁體中文](README.zh-Hant.md) | [Deutsch](README.de.md) | [Español](README.es.md) | Français | [Italiano](README.it.md) | [Português (Brasil)](README.pt-BR.md) | [Русский](README.ru.md)

Voyez ce que vous avez demandé à Claude Code, ce qu’il a répondu et où il en est, sans remonter dans la conversation. Une touche les ouvre par-dessus votre travail, `q` les fait disparaître.

![Une carte par demande ; celle en cours est en jaune avec une barre de progression](../images/cards.png)

## Trois vues

Appuyez sur `v` pour changer. La fenêtre retient votre choix.

**Liste et réponse.** Choisissez une demande à gauche et lisez la réponse complète à droite, tableaux compris.

![La liste des demandes à gauche et la réponse complète à droite](../images/split.png)

**Étroite.** Un panneau mince qui reste à côté de Claude pendant que vous travaillez.

<img src="../images/narrow.png" alt="Une frise étroite des demandes" width="300">

## Installation

Il vous faut macOS, [Herdr](https://herdr.dev) 0.9 ou plus récent et [Node.js](https://nodejs.org) 20 ou plus récent.

```sh
herdr plugin install meccatol/herdr-request-cards
```

Ajoutez les touches à `~/.config/herdr/config.toml`, puis lancez `herdr server reload-config` :

```toml
[[keys.command]]
key = "prefix+m"
type = "plugin_action"
command = "meccatol.request-cards.popup"
description = "Cartes de demandes"

[[keys.command]]
key = "prefix+shift+m"
type = "plugin_action"
command = "meccatol.request-cards.side"
description = "Cartes de demandes à côté de Claude"
```

## Touches

| Touche | Action |
|---|---|
| `↑` `↓` ou `j` `k` | Choisir une demande |
| `Enter` ou clic | Ouvrir la réponse complète |
| `/` | Chercher dans les demandes et les réponses |
| `y` | Copier la réponse |
| `v` | Changer de vue |
| `d` `u` ou la molette | Faire défiler |
| `g` `G` | Première demande et la plus récente |
| `q` | Fermer |

## Langue

Anglais, coréen, japonais, chinois simplifié et traditionnel, allemand, espagnol, français, italien, portugais (Brésil) et russe. La première langue de vos réglages macOS est utilisée.

Pour choisir vous-même, écrivez son code (`en`, `ko`, `ja`, `zh-Hans`, `zh-Hant`, `de`, `es`, `fr`, `it`, `pt-BR` ou `ru`) dans un fichier :

```sh
mkdir -p ~/.config/herdr/plugins/config/meccatol.request-cards
echo fr > ~/.config/herdr/plugins/config/meccatol.request-cards/language
```

## Dans l’application de bureau Herdr

Clonez ce dépôt, puis ajoutez cette touche à la section `global` de `~/.config/herdr-app/keys.json`, avec votre propre chemin. Les cartes s’ouvrent à côté du Claude du même onglet.

```json
"cmd-shift-m": {"command": "pane.split", "args": {"direction": "right", "argv": ["sh", "/path/to/herdr-request-cards/run.sh", "screen.mjs", "--same-tab"]}}
```

## Barre de progression pour les longues tâches (facultatif)

Claude Code n’enregistre pas l’avancement d’une longue tâche. La barre a donc besoin d’un petit fichier que Claude, ou votre script, tient à jour :

- **Fichier :** `~/.claude/progress/<folder>.txt`, où `<folder>` est le chemin du dossier où travaille Claude, chaque `/` étant remplacé par `-`. Pour `/Users/you/shop`, c’est `-Users-you-shop.txt`.
- **Première ligne :** un décompte comme `23/40` et, si vous le connaissez, le temps restant sous la forme `left ~3 min`.
- **Deuxième ligne :** ce qui se passe en ce moment.

La barre disparaît quand le fichier est vide ou n’a pas changé depuis 10 minutes.

## Bon à savoir

- **Lecture seule.** L’outil lit les fichiers de conversation que Claude Code garde sur votre Mac. Il n’envoie rien et ne consomme aucun token. Il n’enregistre que la vue choisie.
- **Plusieurs comptes sont possibles.** Il cherche dans `~/.claude` et dans tout dossier `~/.claude-*` que vous utilisez comme `CLAUDE_CONFIG_DIR`.
- **Une mise à jour de Claude Code peut le casser.** Le format de ces fichiers n’est pas documenté. Si des demandes manquent après une mise à jour, ouvrez une issue.
- **Terminaux sombres uniquement pour l’instant.** Les couleurs se lisent mal sur un fond clair.

## Développement

```sh
herdr plugin link .
npm test
```

## Remerciements

L’idée d’une carte par demande vient de [herdr-rounds](https://github.com/nakamotosai/herdr-rounds), un panneau pour l’application de bureau Herdr. Aucun code n’a été repris.

## Licence

[MIT](../LICENSE)
