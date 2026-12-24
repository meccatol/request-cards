# Request Cards

English | [한국어](docs/README.ko.md) | [日本語](docs/README.ja.md) | [简体中文](docs/README.zh-Hans.md) | [繁體中文](docs/README.zh-Hant.md) | [Deutsch](docs/README.de.md) | [Español](docs/README.es.md) | [Français](docs/README.fr.md) | [Italiano](docs/README.it.md) | [Português (Brasil)](docs/README.pt-BR.md) | [Русский](docs/README.ru.md)

See what you asked Claude Code or Codex, what it answered, and how far it has got, without scrolling back through the conversation. Press a key and it opens over your work. Press `q` and it is gone.

![Cards: one card per request, with the running one in yellow and a progress bar](images/cards.png)

## Three views

Press `v` to switch. Your choice is remembered.

**List and answer.** Pick a request on the left and read the whole answer on the right, tables included.

![A list of requests on the left and the full answer on the right](images/split.png)

**Narrow.** A thin pane that stays beside Claude while you work.

<img src="images/narrow.png" alt="A narrow timeline of requests" width="300">

## Ways to use it

| | Your situation | What to use |
|---|---|---|
| 1 | You use only Claude Code | `/request-cards` inside Claude Code |
| 2 | You use Codex, or Codex and Claude Code, in an ordinary terminal such as Terminal, iTerm or the one in VS Code | The `request-cards` command in a second window or split |
| 3 | You work in tmux | A popup on a key |
| 4 | You use Herdr | The plugin: a popup or a side pane |
| 5 | You use the Herdr desktop app | A pane opened with a key |
| 6 | You want to reread an earlier conversation | `request-cards` in that folder, then `n` |

### 1. Only Claude Code

If you only use Claude Code, you need nothing else, not even Node.js. Type this at its prompt:

```
/plugin install request-cards --marketplace meccatol/request-cards
```

Then type `/request-cards`. The cards of this conversation open in a pane, newest first. Click one to read the full answer. The three views and the keys below belong to the terminal version.

### 2. Codex or Claude Code in an ordinary terminal

You need [Node.js](https://nodejs.org) 20 or later. It is tested on macOS, not yet on Linux.

```sh
npm install -g github:meccatol/request-cards
request-cards
```

Run it in the folder you work in, in a second window or pane. It opens the latest Claude Code or Codex conversation of that folder, and `n` goes to the next one.

### 3. tmux

Install the command as in 2.

In tmux, this line in `~/.tmux.conf` opens it as a popup with `prefix+a`:

```sh
bind a display-popup -E -w 86% -h 90% -d "#{pane_current_path}" request-cards
```

### 4. Herdr

You need macOS, [Herdr](https://herdr.dev) 0.9 or later and [Node.js](https://nodejs.org) 20 or later.

```sh
herdr plugin install meccatol/request-cards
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

### 5. Herdr desktop app

Install the command as in 2, then add a key to the `global` section of `~/.config/herdr-app/keys.json`. It opens beside the agent in the same tab.

```json
"cmd-shift-m": {"command": "pane.split", "args": {"direction": "right", "argv": ["zsh", "-lic", "request-cards --same-tab"]}}
```

### 6. Rereading an earlier conversation

Install the command as in 2.

It also works after the conversation has ended. Run `request-cards` in the folder where you had it and press `n` until it appears. `/` finds text and `y` copies the answer.

## Updating

New versions do not arrive by themselves. Run the line for the way you installed it. The [commits](https://github.com/meccatol/request-cards/commits/main) show what changed.

| Installed as | Update with |
|---|---|
| Claude Code mod | `claude plugin update request-cards@request-cards` |
| `request-cards` command | `npm install -g github:meccatol/request-cards` |
| Herdr plugin | `herdr plugin update meccatol.request-cards` |

Restart Claude Code after updating the mod.

## Keys

| Key | What it does |
|---|---|
| `↑` `↓` or `j` `k` | Choose a request |
| `Enter` or click | Open the full answer |
| `/` | Find text in your requests and the answers |
| `y` | Copy the answer |
| `v` | Change the view |
| `n` | Next conversation of this folder (when started without Herdr) |
| `d` `u` or the wheel | Scroll |
| `g` `G` | First and newest request |
| `q` | Close |

## Language

English, 한국어, 日本語, 简体中文, 繁體中文, Deutsch, Español, Français, Italiano, Português (Brasil) and Русский. It follows the first language in your macOS settings.

To choose one yourself, put its code (`en`, `ko`, `ja`, `zh-Hans`, `zh-Hant`, `de`, `es`, `fr`, `it`, `pt-BR` or `ru`) in a file:

```sh
mkdir -p ~/.config/request-cards
echo ko > ~/.config/request-cards/language
```

## Progress bar for long jobs (optional)

Claude Code does not record how far a long job has got, so the bar needs a small file. Have Claude, or your script, keep it up to date:

- **File:** `~/.claude/progress/<folder>.txt`, where `<folder>` is the folder Claude works in with every `/` turned into `-`. For `/Users/you/shop` that is `-Users-you-shop.txt`.
- **First line:** a count such as `23/40`, and `left ~3 min` if you know it.
- **Second line:** what is happening now.

The bar disappears when the file is empty or has not changed for 10 minutes.

## Good to know

- **It only reads.** It reads the conversation files Claude Code or Codex keeps on your Mac. It sends nothing anywhere and uses no tokens. The only thing it saves is the view you picked.
- **More than one account works.** It looks in `~/.claude` and in any `~/.claude-*` folder you use as `CLAUDE_CONFIG_DIR`. Codex conversations are found in `~/.codex*` and `CODEX_HOME`.
- **A Claude Code or Codex update can break it.** Those files have no documented format. If requests go missing after an update, please open an issue.
- **Dark and light terminals.** The colours follow your background. If the guess is wrong, set `REQUEST_CARDS_THEME` to `light` or `dark`.

## Develop

```sh
herdr plugin link .
npm test
```

## Thanks

One card per request is an idea from [herdr-rounds](https://github.com/nakamotosai/herdr-rounds), a panel for the Herdr desktop app. No code is shared.

## License

[MIT](LICENSE)
