# Anfragekarten

[English](../README.md) | [한국어](README.ko.md) | [日本語](README.ja.md) | [简体中文](README.zh-Hans.md) | [繁體中文](README.zh-Hant.md) | Deutsch | [Español](README.es.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Português (Brasil)](README.pt-BR.md) | [Русский](README.ru.md)

Sieh, worum du Claude Code oder Codex gebeten hast, was es geantwortet hat und wie weit es gerade ist, ohne in der Unterhaltung zurückzublättern. Ein Tastendruck öffnet die Karten über deiner Arbeit, `q` schließt sie wieder.

![Eine Karte pro Anfrage, die laufende in Gelb mit Fortschrittsbalken](../images/cards.png)

## Drei Ansichten

Mit `v` wechselst du die Ansicht. Deine Wahl bleibt gespeichert.

**Liste und Antwort.** Wähle links eine Anfrage und lies rechts die ganze Antwort, Tabellen eingeschlossen.

![Links die Liste der Anfragen, rechts die vollständige Antwort](../images/split.png)

**Schmal.** Ein schmaler Bereich, der beim Arbeiten neben Claude stehen bleibt.

<img src="../images/narrow.png" alt="Schmale Zeitleiste der Anfragen" width="300">

## So kannst du es benutzen

| | Deine Situation | Was du benutzt |
|---|---|---|
| 1 | Du benutzt nur Claude Code | `/request-cards` in Claude Code |
| 2 | Du benutzt Codex, auch zusammen mit Claude Code, in einem normalen Terminal wie Terminal, iTerm oder dem in VS Code | Den Befehl `request-cards` in einem zweiten Fenster oder geteilten Bereich |
| 3 | Du arbeitest in tmux | Ein Popup per Taste |
| 4 | Du benutzt Herdr | Das Plugin: Popup oder Bereich an der Seite |
| 5 | Du benutzt die Herdr-Desktop-App | Ein Bereich, der sich per Taste öffnet |
| 6 | Du willst eine frühere Unterhaltung nachlesen | `request-cards` in diesem Ordner, dann `n` |

### 1. Nur Claude Code

Wenn du nur Claude Code benutzt, brauchst du sonst nichts, auch kein Node.js. Gib das in Claude Code ein:

```
/plugin install request-cards --marketplace meccatol/request-cards
```

Gib danach `/request-cards` ein. Die Karten dieser Unterhaltung öffnen sich in einem Bereich, die neueste zuerst. Ein Klick zeigt die ganze Antwort. Die drei Ansichten und die Tasten unten gehören zur Terminal-Version.

### 2. Codex oder Claude Code in einem normalen Terminal

Du brauchst [Node.js](https://nodejs.org) ab 20. Getestet ist es unter macOS, unter Linux noch nicht.

```sh
npm install -g github:meccatol/request-cards
request-cards
```

Starte es in dem Ordner, in dem du arbeitest, in einem zweiten Fenster oder Bereich. Es öffnet die neueste Unterhaltung dieses Ordners mit Claude Code oder Codex, `n` springt zur nächsten.

### 3. tmux

Installiere den Befehl wie unter 2.

In tmux öffnet diese Zeile in `~/.tmux.conf` die Karten mit `prefix+a` als Popup:

```sh
bind a display-popup -E -w 86% -h 90% -d "#{pane_current_path}" request-cards
```

### 4. Herdr

Du brauchst macOS, [Herdr](https://herdr.dev) ab 0.9 und [Node.js](https://nodejs.org) ab 20.

```sh
herdr plugin install meccatol/request-cards
```

Trage Tasten in `~/.config/herdr/config.toml` ein und führe dann `herdr server reload-config` aus:

```toml
[[keys.command]]
key = "prefix+m"
type = "plugin_action"
command = "meccatol.request-cards.popup"
description = "Anfragekarten"

[[keys.command]]
key = "prefix+shift+m"
type = "plugin_action"
command = "meccatol.request-cards.side"
description = "Anfragekarten neben Claude"
```

### 5. Herdr-Desktop-App

Installiere den Befehl wie unter 2 und füge im Abschnitt `global` von `~/.config/herdr-app/keys.json` diese Taste hinzu. Die Karten öffnen sich neben Claude Code oder Codex im selben Tab.

```json
"cmd-shift-m": {"command": "pane.split", "args": {"direction": "right", "argv": ["zsh", "-lic", "request-cards --same-tab"]}}
```

### 6. Eine frühere Unterhaltung nachlesen

Installiere den Befehl wie unter 2.

Das geht auch, wenn die Unterhaltung schon beendet ist. Starte `request-cards` in dem Ordner, in dem du sie geführt hast, und drücke `n`, bis sie erscheint. `/` sucht Text, `y` kopiert die Antwort.

## Aktualisieren

Neue Versionen kommen nicht von selbst. Führe den Befehl aus, der zu deiner Installation passt. Was sich geändert hat, zeigen die [Commits](https://github.com/meccatol/request-cards/commits/main).

| Installiert als | Aktualisieren mit |
|---|---|
| Claude-Code-Mod | `claude plugin update request-cards@request-cards` |
| Befehl `request-cards` | `npm install -g github:meccatol/request-cards` |
| Herdr-Plugin | `herdr plugin update meccatol.request-cards` |

Starte Claude Code nach dem Aktualisieren des Mods neu.

## Tasten

| Taste | Wirkung |
|---|---|
| `↑` `↓` oder `j` `k` | Anfrage auswählen |
| `Enter` oder Klick | Vollständige Antwort öffnen |
| `/` | In Anfragen und Antworten suchen |
| `y` | Antwort kopieren |
| `v` | Ansicht wechseln |
| `n` | Nächste Unterhaltung dieses Ordners (beim Start ohne Herdr) |
| `d` `u` oder Mausrad | Blättern |
| `g` `G` | Erste und neueste Anfrage |
| `q` | Schließen |

## Sprache

Englisch, Koreanisch, Japanisch, vereinfachtes und traditionelles Chinesisch, Deutsch, Spanisch, Französisch, Italienisch, Portugiesisch (Brasilien) und Russisch. Verwendet wird die erste Sprache in deinen macOS-Einstellungen.

Wenn du selbst wählen möchtest, schreibe den Sprachcode (`en`, `ko`, `ja`, `zh-Hans`, `zh-Hant`, `de`, `es`, `fr`, `it`, `pt-BR` oder `ru`) in eine Datei:

```sh
mkdir -p ~/.config/request-cards
echo de > ~/.config/request-cards/language
```

## Fortschrittsbalken für lange Aufgaben (optional)

Claude Code hält nicht fest, wie weit eine lange Aufgabe ist. Für den Balken muss Claude oder dein Skript eine kleine Datei aktuell halten:

- **Datei:** `~/.claude/progress/<folder>.txt`. `<folder>` ist der Pfad des Ordners, in dem Claude arbeitet, wobei jedes `/` durch `-` ersetzt wird. Für `/Users/you/shop` ist das `-Users-you-shop.txt`.
- **Erste Zeile:** eine Zahl wie `23/40` und, falls bekannt, die Restzeit als `left ~3 min`.
- **Zweite Zeile:** was gerade passiert.

Der Balken verschwindet, wenn die Datei leer ist oder sich 10 Minuten lang nicht geändert hat.

## Gut zu wissen

- **Es wird nur gelesen.** Gelesen werden die Unterhaltungsdateien, die Claude Code oder Codex auf deinem Mac ablegt. Nichts wird verschickt, und es werden keine Tokens verbraucht. Gespeichert wird nur die gewählte Ansicht.
- **Mehrere Konten funktionieren.** Gesucht wird in `~/.claude` und in allen Ordnern `~/.claude-*`, die du als `CLAUDE_CONFIG_DIR` verwendest. Unterhaltungen mit Codex werden in `~/.codex*` und `CODEX_HOME` gesucht.
- **Ein Update von Claude Code oder Codex kann etwas kaputt machen.** Das Format der Dateien ist nicht dokumentiert. Wenn nach einem Update Anfragen fehlen, eröffne bitte ein Issue.
- **Dunkle und helle Terminals.** Die Farben richten sich nach dem Hintergrund. Falls das nicht stimmt, setze `REQUEST_CARDS_THEME` auf `light` oder `dark`.

## Entwicklung

```sh
herdr plugin link .
npm test
```

## Danke

Die Idee, jeder Anfrage eine Karte zu geben, stammt von [herdr-rounds](https://github.com/nakamotosai/herdr-rounds), einem Panel für die Herdr-Desktop-App. Code wurde nicht übernommen.

## Lizenz

[MIT](../LICENSE)
