# Request Cards for Herdr

English | [한국어](docs/README.ko.md) | [日本語](docs/README.ja.md) | [简体中文](docs/README.zh-Hans.md) | [繁體中文](docs/README.zh-Hant.md) | [Deutsch](docs/README.de.md) | [Español](docs/README.es.md) | [Français](docs/README.fr.md) | [Italiano](docs/README.it.md) | [Português (Brasil)](docs/README.pt-BR.md) | [Русский](docs/README.ru.md)

See what you asked Claude Code, what it answered, and how far it has got, without scrolling back through the conversation. Press a key and it opens over your work. Press `q` and it is gone.

![Cards: one card per request, with the running one in yellow and a progress bar](images/cards.png)

## Three views

Press `v` to switch. The popup remembers your choice.

**List and answer.** Pick a request on the left and read the whole answer on the right, tables included.

![A list of requests on the left and the full answer on the right](images/split.png)

**Narrow.** A thin pane that stays beside Claude while you work.

<img src="images/narrow.png" alt="A narrow timeline of requests" width="300">

## Install

You need macOS, [Herdr](https://herdr.dev) 0.9 or later and [Node.js](https://nodejs.org) 20 or later.

```sh
herdr plugin install meccatol/herdr-request-cards
```

Add keys to `~/.config/herdr/config.toml`, then run `herdr server reload-config`:

```toml
[[keys.command]]
key = "prefix+m"
type = "plugin_action"
command = "meccatol.request-cards.popup"
description = "Request cards"

[[keys.command]]
key = "prefix+shift+m"
type = "plugin_action"
command = "meccatol.request-cards.side"
description = "Request cards beside Claude"
```

## Keys

| Key | What it does |
|---|---|
| `↑` `↓` or `j` `k` | Choose a request |
| `Enter` or click | Open the full answer |
| `/` | Find text in your requests and the answers |
| `y` | Copy the answer |
| `v` | Change the view |
| `d` `u` or the wheel | Scroll |
| `g` `G` | First and newest request |
| `q` | Close |

## Language

English, 한국어, 日本語, 简体中文, 繁體中文, Deutsch, Español, Français, Italiano, Português (Brasil) and Русский. It follows the first language in your macOS settings.

To choose one yourself, put its code (`en`, `ko`, `ja`, `zh-Hans`, `zh-Hant`, `de`, `es`, `fr`, `it`, `pt-BR` or `ru`) in a file:

```sh
mkdir -p ~/.config/herdr/plugins/config/meccatol.request-cards
echo ko > ~/.config/herdr/plugins/config/meccatol.request-cards/language
```

## In the Herdr desktop app

Clone this repository, then add a key to the `global` section of `~/.config/herdr-app/keys.json`, with your own path. It opens beside the Claude in the same tab.

```json
"cmd-shift-m": {"command": "pane.split", "args": {"direction": "right", "argv": ["sh", "/path/to/herdr-request-cards/run.sh", "screen.mjs", "--same-tab"]}}
```

## Progress bar for long jobs (optional)

Claude Code does not record how far a long job has got, so the bar needs a small file. Have Claude, or your script, keep it up to date:

- **File:** `~/.claude/progress/<folder>.txt`, where `<folder>` is the folder Claude works in with every `/` turned into `-`. For `/Users/you/shop` that is `-Users-you-shop.txt`.
- **First line:** a count such as `23/40`, and `left ~3 min` if you know it.
- **Second line:** what is happening now.

The bar disappears when the file is empty or has not changed for 10 minutes.

## Good to know

- **It only reads.** It reads the conversation files Claude Code keeps on your Mac. It sends nothing anywhere and uses no tokens. The only thing it saves is the view you picked.
- **More than one account works.** It looks in `~/.claude` and in any `~/.claude-*` folder you use as `CLAUDE_CONFIG_DIR`.
- **A Claude Code update can break it.** Those files have no documented format. If requests go missing after an update, please open an issue.
- **Dark terminals only, for now.** The colours are hard to read on a light background.

## Develop

```sh
herdr plugin link .
npm test
```

## Thanks

One card per request is an idea from [herdr-rounds](https://github.com/nakamotosai/herdr-rounds), a panel for the Herdr desktop app. No code is shared.

## License

[MIT](LICENSE)
