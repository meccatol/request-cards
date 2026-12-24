# Cartes de demandes

[English](../README.md) | [한국어](README.ko.md) | [日本語](README.ja.md) | [简体中文](README.zh-Hans.md) | [繁體中文](README.zh-Hant.md) | [Deutsch](README.de.md) | [Español](README.es.md) | Français | [Italiano](README.it.md) | [Português (Brasil)](README.pt-BR.md) | [Русский](README.ru.md)

Voyez ce que vous avez demandé à Claude Code ou Codex, ce qu’il a répondu et où il en est, sans remonter dans la conversation. Une touche les ouvre par-dessus votre travail, `q` les fait disparaître.

![Une carte par demande ; celle en cours est en jaune avec une barre de progression](../images/cards.png)

## Trois vues

Appuyez sur `v` pour changer. Votre choix est conservé.

**Liste et réponse.** Choisissez une demande à gauche et lisez la réponse complète à droite, tableaux compris.

![La liste des demandes à gauche et la réponse complète à droite](../images/split.png)

**Étroite.** Un panneau mince qui reste à côté de Claude pendant que vous travaillez.

<img src="../images/narrow.png" alt="Une frise étroite des demandes" width="300">

## Selon votre usage

| | Votre situation | Ce qu’il vous faut |
|---|---|---|
| 1 | Vous n’utilisez que Claude Code | `/request-cards` dans Claude Code |
| 2 | Vous utilisez Codex, seul ou avec Claude Code, dans un terminal ordinaire comme Terminal, iTerm ou celui de VS Code | La commande `request-cards` dans une autre fenêtre ou un écran partagé |
| 3 | Vous travaillez dans tmux | Une fenêtre surgissante avec une touche |
| 4 | Vous utilisez Herdr | Le plugin : fenêtre surgissante ou panneau latéral |
| 5 | Vous utilisez l’application de bureau Herdr | Un panneau ouvert avec une touche |
| 6 | Vous voulez relire une ancienne conversation | `request-cards` dans ce dossier, puis `n` |

### 1. Claude Code uniquement

Si vous n’utilisez que Claude Code, il ne faut rien d’autre, pas même Node.js. Saisissez ceci dans Claude Code :

```
/plugin install request-cards --marketplace meccatol/request-cards
```

Saisissez ensuite `/request-cards`. Les cartes de cette conversation s’ouvrent dans un panneau, la plus récente en premier. Cliquez sur une carte pour lire toute la réponse. Les trois vues et les touches ci-dessous concernent la version terminal.

### 2. Codex ou Claude Code dans un terminal ordinaire

Il vous faut [Node.js](https://nodejs.org) 20 ou plus récent. Testé sous macOS, pas encore sous Linux.

```sh
npm install -g github:meccatol/request-cards
request-cards
```

Lancez-le dans le dossier où vous travaillez, dans une autre fenêtre ou un autre panneau. Il ouvre la dernière conversation de ce dossier avec Claude Code ou Codex, et `n` passe à la suivante.

### 3. tmux

Installez la commande comme au point 2.

Dans tmux, cette ligne dans `~/.tmux.conf` l’ouvre en fenêtre surgissante avec `prefix+a` :

```sh
bind a display-popup -E -w 86% -h 90% -d "#{pane_current_path}" request-cards
```

### 4. Herdr

Il vous faut macOS, [Herdr](https://herdr.dev) 0.9 ou plus récent et [Node.js](https://nodejs.org) 20 ou plus récent.

```sh
herdr plugin install meccatol/request-cards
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

### 5. Application de bureau Herdr

Installez la commande comme au point 2, puis ajoutez cette touche à la section `global` de `~/.config/herdr-app/keys.json`. Les cartes s’ouvrent à côté de Claude Code ou de Codex dans le même onglet.

```json
"cmd-shift-m": {"command": "pane.split", "args": {"direction": "right", "argv": ["zsh", "-lic", "request-cards --same-tab"]}}
```

### 6. Relire une ancienne conversation

Installez la commande comme au point 2.

Cela marche aussi quand la conversation est terminée. Lancez `request-cards` dans le dossier où elle a eu lieu et appuyez sur `n` jusqu’à ce qu’elle apparaisse. `/` cherche du texte et `y` copie la réponse.

## Mettre à jour

Les nouvelles versions ne s’installent pas toutes seules. Lancez la commande qui correspond à votre installation. Les [commits](https://github.com/meccatol/request-cards/commits/main) montrent ce qui a changé.

| Installé comme | Mettre à jour avec |
|---|---|
| Mod Claude Code | `claude plugin update request-cards@request-cards` |
| Commande `request-cards` | `npm install -g github:meccatol/request-cards` |
| Plugin Herdr | `herdr plugin update meccatol.request-cards` |

Redémarrez Claude Code après la mise à jour du mod.

## Touches

| Touche | Action |
|---|---|
| `↑` `↓` ou `j` `k` | Choisir une demande |
| `Enter` ou clic | Ouvrir la réponse complète |
| `/` | Chercher dans les demandes et les réponses |
| `y` | Copier la réponse |
| `v` | Changer de vue |
| `n` | Conversation suivante de ce dossier (lancé sans Herdr) |
| `d` `u` ou la molette | Faire défiler |
| `g` `G` | Première demande et la plus récente |
| `q` | Fermer |

## Langue

Anglais, coréen, japonais, chinois simplifié et traditionnel, allemand, espagnol, français, italien, portugais (Brésil) et russe. La première langue de vos réglages macOS est utilisée.

Pour choisir vous-même, écrivez son code (`en`, `ko`, `ja`, `zh-Hans`, `zh-Hant`, `de`, `es`, `fr`, `it`, `pt-BR` ou `ru`) dans un fichier :

```sh
mkdir -p ~/.config/request-cards
echo fr > ~/.config/request-cards/language
```

## Barre de progression pour les longues tâches (facultatif)

Claude Code n’enregistre pas l’avancement d’une longue tâche. La barre a donc besoin d’un petit fichier que Claude, ou votre script, tient à jour :

- **Fichier :** `~/.claude/progress/<folder>.txt`, où `<folder>` est le chemin du dossier où travaille Claude, chaque `/` étant remplacé par `-`. Pour `/Users/you/shop`, c’est `-Users-you-shop.txt`.
- **Première ligne :** un décompte comme `23/40` et, si vous le connaissez, le temps restant sous la forme `left ~3 min`.
- **Deuxième ligne :** ce qui se passe en ce moment.

La barre disparaît quand le fichier est vide ou n’a pas changé depuis 10 minutes.

## Bon à savoir

- **Lecture seule.** L’outil lit les fichiers de conversation que Claude Code ou Codex garde sur votre Mac. Il n’envoie rien et ne consomme aucun token. Il n’enregistre que la vue choisie.
- **Plusieurs comptes sont possibles.** Il cherche dans `~/.claude` et dans tout dossier `~/.claude-*` que vous utilisez comme `CLAUDE_CONFIG_DIR`. Les conversations Codex sont cherchées dans `~/.codex*` et `CODEX_HOME`.
- **Une mise à jour de Claude Code ou Codex peut le casser.** Le format de ces fichiers n’est pas documenté. Si des demandes manquent après une mise à jour, ouvrez une issue.
- **Terminaux sombres et clairs.** Les couleurs suivent le fond. En cas d’erreur, donnez à `REQUEST_CARDS_THEME` la valeur `light` ou `dark`.

## Développement

```sh
herdr plugin link .
npm test
```

## Remerciements

L’idée d’une carte par demande vient de [herdr-rounds](https://github.com/nakamotosai/herdr-rounds), un panneau pour l’application de bureau Herdr. Aucun code n’a été repris.

## Licence

[MIT](../LICENSE)
