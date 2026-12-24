# 請求卡片

[English](../README.md) | [한국어](README.ko.md) | [日本語](README.ja.md) | [简体中文](README.zh-Hans.md) | 繁體中文 | [Deutsch](README.de.md) | [Español](README.es.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Português (Brasil)](README.pt-BR.md) | [Русский](README.ru.md)

不用往回捲動對話，就能看到你請 Claude Code 或 Codex 做了什麼、它怎麼回答、現在進行到哪一步。按一個鍵，它就顯示在工作畫面上方；按 `q` 就消失。

![每個請求一張卡片，正在進行的顯示為黃色並附有進度列](../images/cards.png)

## 三種檢視

按 `v` 切換。它會記住你選擇的檢視。

**列表和回答。** 在左邊選擇請求，右邊顯示完整回答，表格也能正常顯示。

![左邊是請求列表，右邊是完整回答](../images/split.png)

**窄檢視。** 工作時可以一直放在 Claude 旁邊的窄窗格。

<img src="../images/narrow.png" alt="依時間排列請求的窄檢視" width="300">

## 依使用情境選擇

| | 你的情況 | 使用方式 |
|---|---|---|
| 1 | 只用 Claude Code | 在 Claude Code 中輸入 `/request-cards` |
| 2 | 在 Terminal、iTerm 或 VS Code 終端機等一般終端機中使用 Codex，或同時使用 Claude Code | 在另一個視窗或分割畫面中執行 `request-cards` 指令 |
| 3 | 在 tmux 中工作 | 用快速鍵開啟彈出視窗 |
| 4 | 使用 Herdr | 外掛：彈出視窗或側邊窗格 |
| 5 | 使用 Herdr 桌面應用程式 | 用快速鍵開啟窗格 |
| 6 | 想重讀以前的對話 | 在那個資料夾中執行 `request-cards`，再按 `n` |

### 1. 只用 Claude Code

如果你只用 Claude Code，就不需要其他任何東西，連 Node.js 也不需要。在 Claude Code 的輸入框中輸入：

```
/plugin install request-cards --marketplace meccatol/request-cards
```

然後輸入 `/request-cards`。目前對話的卡片會在窗格中開啟，最新的在最前面，點擊即可閱讀完整回答。三種檢視和下面的按鍵只適用於終端機版本。

### 2. 在一般終端機中使用 Codex 或 Claude Code

需要 [Node.js](https://nodejs.org) 20 以上版本。已在 macOS 上測試，尚未在 Linux 上測試。

```sh
npm install -g github:meccatol/request-cards
request-cards
```

在你工作的資料夾裡，用另一個視窗或窗格執行。它會開啟該資料夾最近的 Claude Code 或 Codex 對話，按 `n` 切換到下一個。

### 3. 使用 tmux

先依第 2 項安裝指令。

在 tmux 中，把這一行加入 `~/.tmux.conf`，就能用 `prefix+a` 以彈出視窗開啟：

```sh
bind a display-popup -E -w 86% -h 90% -d "#{pane_current_path}" request-cards
```

### 4. 使用 Herdr

需要 macOS、[Herdr](https://herdr.dev) 0.9 以上版本，以及 [Node.js](https://nodejs.org) 20 以上版本。

```sh
herdr plugin install meccatol/request-cards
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

### 5. 使用 Herdr 桌面應用程式

先依第 2 項安裝指令，然後在 `~/.config/herdr-app/keys.json` 的 `global` 區段加入下面這一行。它會在同一個分頁的 Claude Code 或 Codex 旁邊開啟。

```json
"cmd-shift-m": {"command": "pane.split", "args": {"direction": "right", "argv": ["zsh", "-lic", "request-cards --same-tab"]}}
```

### 6. 重讀以前的對話

先依第 2 項安裝指令。

已經結束的對話也能看。在當時對話的資料夾中執行 `request-cards`，按 `n` 直到出現要找的對話。用 `/` 尋找文字，用 `y` 複製回答。

## 更新

新版本不會自動安裝。請依你的安裝方式執行對應的指令。變更內容可在[提交紀錄](https://github.com/meccatol/request-cards/commits/main)中查看。

| 安裝方式 | 更新指令 |
|---|---|
| Claude Code mod | `claude plugin update request-cards@request-cards` |
| `request-cards` 指令 | `npm install -g github:meccatol/request-cards` |
| Herdr 外掛 | `herdr plugin update meccatol.request-cards` |

更新 mod 後請重新啟動 Claude Code。

## 按鍵

| 按鍵 | 作用 |
|---|---|
| `↑` `↓` 或 `j` `k` | 選擇請求 |
| `Enter` 或 點一下 | 展開完整回答 |
| `/` | 在請求和回答中尋找 |
| `y` | 複製回答 |
| `v` | 切換檢視 |
| `n` | 此資料夾的下一個對話（不透過 Herdr 啟動時） |
| `d` `u` 或 滾輪 | 捲動 |
| `g` `G` | 第一個請求，最新的請求 |
| `q` | 關閉 |

## 語言

支援英文、韓文、日文、簡體中文、繁體中文、德文、西班牙文、法文、義大利文、葡萄牙文（巴西）和俄文。預設使用 macOS 設定中的第一個語言。

如果想自行指定，請把語言代碼（`en`、`ko`、`ja`、`zh-Hans`、`zh-Hant`、`de`、`es`、`fr`、`it`、`pt-BR` 或 `ru`）寫入檔案：

```sh
mkdir -p ~/.config/request-cards
echo zh-Hant > ~/.config/request-cards/language
```

## 長時間工作的進度列（選用）

Claude Code 不會記錄長時間工作進行到哪裡。要顯示進度列，需要讓 Claude 或你的指令稿持續更新一個小檔案：

- **檔案：** `~/.claude/progress/<folder>.txt`。`<folder>` 是 Claude 工作的資料夾路徑，其中每個 `/` 都換成 `-`。例如 `/Users/you/shop` 對應 `-Users-you-shop.txt`。
- **第一行：** 類似 `23/40` 的數量。如果知道剩餘時間，再加上 `left ~3 min`。
- **第二行：** 現在正在做什麼。

檔案為空，或 10 分鐘沒有變化時，進度列會消失。

## 使用須知

- **只讀取。** 它讀取 Claude Code 或 Codex 儲存在你 Mac 上的對話檔案，不會向任何地方傳送內容，也不消耗 token。它只儲存你選擇的檢視。
- **支援多個帳號。** 它會尋找 `~/.claude`，以及你用作 `CLAUDE_CONFIG_DIR` 的 `~/.claude-*` 資料夾。Codex 對話從 `~/.codex*` 和 `CODEX_HOME` 中尋找。
- **Claude Code 或 Codex 更新後可能失效。** 對話檔案的格式沒有公開文件。如果更新後有請求不見了，請提交 issue。
- **深色和淺色背景都支援。** 顏色會跟隨終端機背景。如果判斷有誤，請把 `REQUEST_CARDS_THEME` 設為 `light` 或 `dark`。

## 開發

```sh
herdr plugin link .
npm test
```

## 致謝

「每個請求一張卡片」的想法來自 Herdr 桌面應用程式的面板 [herdr-rounds](https://github.com/nakamotosai/herdr-rounds)。沒有使用它的程式碼。

## 授權條款

[MIT](../LICENSE)
