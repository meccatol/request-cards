# Schede delle richieste

[English](../README.md) | [한국어](README.ko.md) | [日本語](README.ja.md) | [简体中文](README.zh-Hans.md) | [繁體中文](README.zh-Hant.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Français](README.fr.md) | Italiano | [Português (Brasil)](README.pt-BR.md) | [Русский](README.ru.md)

Guarda cosa hai chiesto a Claude Code o Codex, cosa ha risposto e a che punto è, senza scorrere indietro nella conversazione. Premi un tasto e si apre sopra il tuo lavoro. Premi `q` e sparisce.

![Una scheda per richiesta; quella in corso è in giallo con una barra di avanzamento](../images/cards.png)

## Tre viste

Premi `v` per cambiare. La tua scelta viene ricordata.

**Elenco e risposta.** Scegli una richiesta a sinistra e leggi la risposta completa a destra, tabelle comprese.

![L’elenco delle richieste a sinistra e la risposta completa a destra](../images/split.png)

**Stretta.** Un riquadro sottile che resta accanto a Claude mentre lavori.

<img src="../images/narrow.png" alt="Una linea del tempo stretta con le richieste" width="300">

## Come usarlo

| | La tua situazione | Cosa usare |
|---|---|---|
| 1 | Usi solo Claude Code | `/request-cards` dentro Claude Code |
| 2 | Usi Codex, da solo o con Claude Code, in un terminale normale come Terminale, iTerm o quello di VS Code | Il comando `request-cards` in un’altra finestra o in uno schermo diviso |
| 3 | Lavori in tmux | Un popup con un tasto |
| 4 | Usi Herdr | Il plugin: popup o riquadro laterale |
| 5 | Usi l’app desktop di Herdr | Un riquadro che si apre con un tasto |
| 6 | Vuoi rileggere una conversazione precedente | `request-cards` in quella cartella, poi `n` |

### 1. Solo Claude Code

Se usi solo Claude Code non serve altro, nemmeno Node.js. Scrivi questo in Claude Code:

```
/plugin install request-cards --marketplace meccatol/request-cards
```

Poi scrivi `/request-cards`. Le schede di questa conversazione si aprono in un riquadro, la più recente per prima. Fai clic su una scheda per leggere tutta la risposta. Le tre viste e i tasti qui sotto valgono per la versione da terminale.

### 2. Codex o Claude Code in un terminale normale

Serve [Node.js](https://nodejs.org) 20 o successivo. È provato su macOS, non ancora su Linux.

```sh
npm install -g github:meccatol/request-cards
request-cards
```

Avvialo nella cartella in cui lavori, in un’altra finestra o riquadro. Apre l’ultima conversazione di quella cartella con Claude Code o Codex, e `n` passa alla successiva.

### 3. tmux

Installa il comando come al punto 2.

In tmux, questa riga in `~/.tmux.conf` lo apre come popup con `prefix+a`:

```sh
bind a display-popup -E -w 86% -h 90% -d "#{pane_current_path}" request-cards
```

### 4. Herdr

Servono macOS, [Herdr](https://herdr.dev) 0.9 o successivo e [Node.js](https://nodejs.org) 20 o successivo.

```sh
herdr plugin install meccatol/request-cards
```

Aggiungi i tasti a `~/.config/herdr/config.toml`, poi esegui `herdr server reload-config`:

```toml
[[keys.command]]
key = "prefix+m"
type = "plugin_action"
command = "meccatol.request-cards.popup"
description = "Schede delle richieste"

[[keys.command]]
key = "prefix+shift+m"
type = "plugin_action"
command = "meccatol.request-cards.side"
description = "Schede delle richieste accanto a Claude"
```

### 5. App desktop di Herdr

Installa il comando come al punto 2, poi aggiungi questo tasto alla sezione `global` di `~/.config/herdr-app/keys.json`. Si apre accanto a Claude Code o Codex nella stessa scheda.

```json
"cmd-shift-m": {"command": "pane.split", "args": {"direction": "right", "argv": ["zsh", "-lic", "request-cards --same-tab"]}}
```

### 6. Rileggere una conversazione precedente

Installa il comando come al punto 2.

Funziona anche quando la conversazione è finita. Avvia `request-cards` nella cartella in cui l’hai avuta e premi `n` finché non compare. `/` cerca nel testo e `y` copia la risposta.

## Aggiornare

Le nuove versioni non arrivano da sole. Esegui il comando adatto al modo in cui l’hai installato. I [commit](https://github.com/meccatol/request-cards/commits/main) mostrano cosa è cambiato.

| Installato come | Aggiorna con |
|---|---|
| Mod di Claude Code | `claude plugin update request-cards@request-cards` |
| Comando `request-cards` | `npm install -g github:meccatol/request-cards` |
| Plugin di Herdr | `herdr plugin update meccatol.request-cards` |

Riavvia Claude Code dopo aver aggiornato il mod.

## Tasti

| Tasto | Cosa fa |
|---|---|
| `↑` `↓` o `j` `k` | Scegliere una richiesta |
| `Enter` o clic | Aprire la risposta completa |
| `/` | Cercare nelle richieste e nelle risposte |
| `y` | Copiare la risposta |
| `v` | Cambiare vista |
| `n` | Conversazione successiva di questa cartella (se avviato senza Herdr) |
| `d` `u` o la rotellina | Scorrere |
| `g` `G` | Prima richiesta e la più recente |
| `q` | Chiudere |

## Lingua

Inglese, coreano, giapponese, cinese semplificato e tradizionale, tedesco, spagnolo, francese, italiano, portoghese (Brasile) e russo. Segue la prima lingua nelle impostazioni di macOS.

Per sceglierla tu, scrivi il codice (`en`, `ko`, `ja`, `zh-Hans`, `zh-Hant`, `de`, `es`, `fr`, `it`, `pt-BR` o `ru`) in un file:

```sh
mkdir -p ~/.config/request-cards
echo it > ~/.config/request-cards/language
```

## Barra di avanzamento per i lavori lunghi (facoltativa)

Claude Code non registra a che punto è un lavoro lungo, quindi la barra ha bisogno di un piccolo file. Fai in modo che Claude, o un tuo script, lo tenga aggiornato:

- **File:** `~/.claude/progress/<folder>.txt`, dove `<folder>` è il percorso della cartella in cui lavora Claude con ogni `/` sostituita da `-`. Per `/Users/you/shop` è `-Users-you-shop.txt`.
- **Prima riga:** un conteggio come `23/40` e, se lo conosci, il tempo rimanente come `left ~3 min`.
- **Seconda riga:** cosa sta succedendo ora.

La barra scompare quando il file è vuoto o non cambia da 10 minuti.

## Buono a sapersi

- **Legge soltanto.** Legge i file di conversazione che Claude Code o Codex tiene sul tuo Mac. Non invia nulla e non consuma token. Salva solo la vista che hai scelto.
- **Funziona con più account.** Cerca in `~/.claude` e in ogni cartella `~/.claude-*` che usi come `CLAUDE_CONFIG_DIR`. Le conversazioni di Codex si cercano in `~/.codex*` e `CODEX_HOME`.
- **Un aggiornamento di Claude Code o Codex può romperlo.** Il formato di quei file non è documentato. Se dopo un aggiornamento mancano delle richieste, apri una issue.
- **Terminali scuri e chiari.** I colori seguono lo sfondo. Se sbaglia, imposta `REQUEST_CARDS_THEME` su `light` o `dark`.

## Sviluppo

```sh
herdr plugin link .
npm test
```

## Ringraziamenti

L’idea di una scheda per richiesta viene da [herdr-rounds](https://github.com/nakamotosai/herdr-rounds), un pannello per l’app desktop di Herdr. Non è stato usato il suo codice.

## Licenza

[MIT](../LICENSE)
