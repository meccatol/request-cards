# Schede delle richieste per Herdr

[English](../README.md) | [한국어](README.ko.md) | [日本語](README.ja.md) | [简体中文](README.zh-Hans.md) | [繁體中文](README.zh-Hant.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Français](README.fr.md) | Italiano | [Português (Brasil)](README.pt-BR.md) | [Русский](README.ru.md)

Guarda cosa hai chiesto a Claude Code, cosa ha risposto e a che punto è, senza scorrere indietro nella conversazione. Premi un tasto e si apre sopra il tuo lavoro. Premi `q` e sparisce.

![Una scheda per richiesta; quella in corso è in giallo con una barra di avanzamento](../images/cards.png)

## Tre viste

Premi `v` per cambiare. La finestra ricorda la tua scelta.

**Elenco e risposta.** Scegli una richiesta a sinistra e leggi la risposta completa a destra, tabelle comprese.

![L’elenco delle richieste a sinistra e la risposta completa a destra](../images/split.png)

**Stretta.** Un riquadro sottile che resta accanto a Claude mentre lavori.

<img src="../images/narrow.png" alt="Una linea del tempo stretta con le richieste" width="300">

## Installazione

Servono macOS, [Herdr](https://herdr.dev) 0.9 o successivo e [Node.js](https://nodejs.org) 20 o successivo.

```sh
herdr plugin install meccatol/herdr-request-cards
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

## Tasti

| Tasto | Cosa fa |
|---|---|
| `↑` `↓` o `j` `k` | Scegliere una richiesta |
| `Enter` o clic | Aprire la risposta completa |
| `/` | Cercare nelle richieste e nelle risposte |
| `y` | Copiare la risposta |
| `v` | Cambiare vista |
| `d` `u` o la rotellina | Scorrere |
| `g` `G` | Prima richiesta e la più recente |
| `q` | Chiudere |

## Lingua

Inglese, coreano, giapponese, cinese semplificato e tradizionale, tedesco, spagnolo, francese, italiano, portoghese (Brasile) e russo. Segue la prima lingua nelle impostazioni di macOS.

Per sceglierla tu, scrivi il codice (`en`, `ko`, `ja`, `zh-Hans`, `zh-Hant`, `de`, `es`, `fr`, `it`, `pt-BR` o `ru`) in un file:

```sh
mkdir -p ~/.config/herdr/plugins/config/meccatol.request-cards
echo it > ~/.config/herdr/plugins/config/meccatol.request-cards/language
```

## Nell’app desktop di Herdr

Clona questo repository, poi aggiungi questo tasto alla sezione `global` di `~/.config/herdr-app/keys.json`, con il tuo percorso. Si apre accanto al Claude della stessa scheda.

```json
"cmd-shift-m": {"command": "pane.split", "args": {"direction": "right", "argv": ["sh", "/path/to/herdr-request-cards/run.sh", "screen.mjs", "--same-tab"]}}
```

## Barra di avanzamento per i lavori lunghi (facoltativa)

Claude Code non registra a che punto è un lavoro lungo, quindi la barra ha bisogno di un piccolo file. Fai in modo che Claude, o un tuo script, lo tenga aggiornato:

- **File:** `~/.claude/progress/<folder>.txt`, dove `<folder>` è il percorso della cartella in cui lavora Claude con ogni `/` sostituita da `-`. Per `/Users/you/shop` è `-Users-you-shop.txt`.
- **Prima riga:** un conteggio come `23/40` e, se lo conosci, il tempo rimanente come `left ~3 min`.
- **Seconda riga:** cosa sta succedendo ora.

La barra scompare quando il file è vuoto o non cambia da 10 minuti.

## Buono a sapersi

- **Legge soltanto.** Legge i file di conversazione che Claude Code tiene sul tuo Mac. Non invia nulla e non consuma token. Salva solo la vista che hai scelto.
- **Funziona con più account.** Cerca in `~/.claude` e in ogni cartella `~/.claude-*` che usi come `CLAUDE_CONFIG_DIR`.
- **Un aggiornamento di Claude Code può romperlo.** Il formato di quei file non è documentato. Se dopo un aggiornamento mancano delle richieste, apri una issue.
- **Per ora solo terminali scuri.** I colori si leggono male su sfondo chiaro.

## Sviluppo

```sh
herdr plugin link .
npm test
```

## Ringraziamenti

L’idea di una scheda per richiesta viene da [herdr-rounds](https://github.com/nakamotosai/herdr-rounds), un pannello per l’app desktop di Herdr. Non è stato usato il suo codice.

## Licenza

[MIT](../LICENSE)
