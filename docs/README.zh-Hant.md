# Herdr 請求卡片

[English](../README.md) | [한국어](README.ko.md) | [日本語](README.ja.md) | [简体中文](README.zh-Hans.md) | 繁體中文 | [Deutsch](README.de.md) | [Español](README.es.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Português (Brasil)](README.pt-BR.md) | [Русский](README.ru.md)

不用往回捲動對話，就能看到你請 Claude Code 做了什麼、它怎麼回答、現在進行到哪一步。按一個鍵，它就顯示在工作畫面上方；按 `q` 就消失。

![每個請求一張卡片，正在進行的顯示為黃色並附有進度列](../images/cards.png)

## 三種檢視

按 `v` 切換。彈出視窗會記住你的選擇。

**列表和回答。** 在左邊選擇請求，右邊顯示完整回答，表格也能正常顯示。

![左邊是請求列表，右邊是完整回答](../images/split.png)

**窄檢視。** 工作時可以一直放在 Claude 旁邊的窄窗格。

<img src="../images/narrow.png" alt="依時間排列請求的窄檢視" width="300">

## 安裝

需要 macOS、[Herdr](https://herdr.dev) 0.9 以上版本，以及 [Node.js](https://nodejs.org) 20 以上版本。

```sh
herdr plugin install meccatol/herdr-request-cards
```

在 `~/.config/herdr/config.toml` 中加入快速鍵，然後執行 `herdr server reload-config`：

```toml
[[keys.command]]
key = "prefix+m"
type = "plugin_action"
command = "meccatol.request-cards.popup"
description = "請求卡片"

[[keys.command]]
key = "prefix+shift+m"
type = "plugin_action"
command = "meccatol.request-cards.side"
description = "在 Claude 旁邊顯示請求卡片"
```

## 按鍵

| 按鍵 | 作用 |
|---|---|
| `↑` `↓` 或 `j` `k` | 選擇請求 |
| `Enter` 或 點一下 | 展開完整回答 |
| `/` | 在請求和回答中尋找 |
| `y` | 複製回答 |
| `v` | 切換檢視 |
| `d` `u` 或 滾輪 | 捲動 |
| `g` `G` | 第一個請求，最新的請求 |
| `q` | 關閉 |

## 語言

支援英文、韓文、日文、簡體中文、繁體中文、德文、西班牙文、法文、義大利文、葡萄牙文（巴西）和俄文。預設使用 macOS 設定中的第一個語言。

如果想自行指定，請把語言代碼（`en`、`ko`、`ja`、`zh-Hans`、`zh-Hant`、`de`、`es`、`fr`、`it`、`pt-BR` 或 `ru`）寫入檔案：

```sh
mkdir -p ~/.config/herdr/plugins/config/meccatol.request-cards
echo zh-Hant > ~/.config/herdr/plugins/config/meccatol.request-cards/language
```

## 在 Herdr 桌面應用程式中使用

複製這個儲存庫，然後在 `~/.config/herdr-app/keys.json` 的 `global` 區段加入下面這一行，並換成你自己的路徑。它會在同一個分頁的 Claude 旁邊開啟。

```json
"cmd-shift-m": {"command": "pane.split", "args": {"direction": "right", "argv": ["sh", "/path/to/herdr-request-cards/run.sh", "screen.mjs", "--same-tab"]}}
```

## 長時間工作的進度列（選用）

Claude Code 不會記錄長時間工作進行到哪裡。要顯示進度列，需要讓 Claude 或你的指令稿持續更新一個小檔案：

- **檔案：** `~/.claude/progress/<folder>.txt`。`<folder>` 是 Claude 工作的資料夾路徑，其中每個 `/` 都換成 `-`。例如 `/Users/you/shop` 對應 `-Users-you-shop.txt`。
- **第一行：** 類似 `23/40` 的數量。如果知道剩餘時間，再加上 `left ~3 min`。
- **第二行：** 現在正在做什麼。

檔案為空，或 10 分鐘沒有變化時，進度列會消失。

## 使用須知

- **只讀取。** 它讀取 Claude Code 儲存在你 Mac 上的對話檔案，不會向任何地方傳送內容，也不消耗 token。它只儲存你選擇的檢視。
- **支援多個帳號。** 它會尋找 `~/.claude`，以及你用作 `CLAUDE_CONFIG_DIR` 的 `~/.claude-*` 資料夾。
- **Claude Code 更新後可能失效。** 對話檔案的格式沒有公開文件。如果更新後有請求不見了，請提交 issue。
- **目前只適合深色背景。** 在淺色背景上文字不容易看清楚。

## 開發

```sh
herdr plugin link .
npm test
```

## 致謝

「每個請求一張卡片」的想法來自 Herdr 桌面應用程式的面板 [herdr-rounds](https://github.com/nakamotosai/herdr-rounds)。沒有使用它的程式碼。

## 授權條款

[MIT](../LICENSE)
