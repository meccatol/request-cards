# 请求卡片

[English](../README.md) | [한국어](README.ko.md) | [日本語](README.ja.md) | 简体中文 | [繁體中文](README.zh-Hant.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Português (Brasil)](README.pt-BR.md) | [Русский](README.ru.md)

不用往回翻对话，就能看到你让 Claude Code 或 Codex 做了什么、它怎么回答、现在进行到哪一步。按一个键，它就显示在工作界面上方；按 `q` 就消失。

![每个请求一张卡片，正在进行的显示为黄色并带有进度条](../images/cards.png)

## 三种视图

按 `v` 切换。它会记住你选择的视图。

**列表和回答。** 在左边选择请求，右边显示完整回答，表格也能正常显示。

![左边是请求列表，右边是完整回答](../images/split.png)

**窄视图。** 工作时可以一直放在 Claude 旁边的窄窗格。

<img src="../images/narrow.png" alt="按时间排列请求的窄视图" width="300">

## 按使用场景选择

| | 你的情况 | 使用方式 |
|---|---|---|
| 1 | 只用 Claude Code | 在 Claude Code 中输入 `/request-cards` |
| 2 | 在 Terminal、iTerm 或 VS Code 终端等普通终端中使用 Codex，或同时使用 Claude Code | 在另一个窗口或分屏中运行 `request-cards` 命令 |
| 3 | 在 tmux 中工作 | 用快捷键打开弹窗 |
| 4 | 使用 Herdr | 插件：弹窗或侧边窗格 |
| 5 | 使用 Herdr 桌面应用 | 用快捷键打开窗格 |
| 6 | 想重读以前的对话 | 在那个文件夹中运行 `request-cards`，再按 `n` |

### 1. 只用 Claude Code

如果你只用 Claude Code，就不需要其他任何东西，连 Node.js 也不需要。在 Claude Code 的输入框中输入：

```
/plugin install request-cards --marketplace meccatol/request-cards
```

然后输入 `/request-cards`。当前对话的卡片会在窗格中打开，最新的在最前面，点击即可阅读完整回答。三种视图和下面的按键只适用于终端版本。

### 2. 在普通终端中使用 Codex 或 Claude Code

需要 [Node.js](https://nodejs.org) 20 或更高版本。已在 macOS 上测试，尚未在 Linux 上测试。

```sh
npm install -g github:meccatol/request-cards
request-cards
```

在你工作的文件夹里，用另一个窗口或窗格运行。它会打开该文件夹最近的 Claude Code 或 Codex 对话，按 `n` 切换到下一个。

### 3. 使用 tmux

先按第 2 项安装命令。

在 tmux 中，把这一行加入 `~/.tmux.conf`，就能用 `prefix+a` 以弹窗打开：

```sh
bind a display-popup -E -w 86% -h 90% -d "#{pane_current_path}" request-cards
```

### 4. 使用 Herdr

需要 macOS、[Herdr](https://herdr.dev) 0.9 或更高版本，以及 [Node.js](https://nodejs.org) 20 或更高版本。

```sh
herdr plugin install meccatol/request-cards
```

在 `~/.config/herdr/config.toml` 中添加快捷键，然后运行 `herdr server reload-config`：

```toml
[[keys.command]]
key = "prefix+m"
type = "plugin_action"
command = "meccatol.request-cards.popup"
description = "请求卡片"

[[keys.command]]
key = "prefix+shift+m"
type = "plugin_action"
command = "meccatol.request-cards.side"
description = "在 Claude 旁边显示请求卡片"
```

### 5. 使用 Herdr 桌面应用

先按第 2 项安装命令，然后在 `~/.config/herdr-app/keys.json` 的 `global` 部分添加下面这一行。它会在同一标签页的 Claude Code 或 Codex 旁边打开。

```json
"cmd-shift-m": {"command": "pane.split", "args": {"direction": "right", "argv": ["zsh", "-lic", "request-cards --same-tab"]}}
```

### 6. 重读以前的对话

先按第 2 项安装命令。

已经结束的对话也能看。在当时对话的文件夹中运行 `request-cards`，按 `n` 直到出现要找的对话。用 `/` 查找文字，用 `y` 复制回答。

## 更新

新版本不会自动安装。请按你的安装方式运行对应的命令。改动内容可在[提交记录](https://github.com/meccatol/request-cards/commits/main)中查看。

| 安装方式 | 更新命令 |
|---|---|
| Claude Code mod | `claude plugin update request-cards@request-cards` |
| `request-cards` 命令 | `npm install -g github:meccatol/request-cards` |
| Herdr 插件 | `herdr plugin update meccatol.request-cards` |

更新 mod 后请重新启动 Claude Code。

## 按键

| 按键 | 作用 |
|---|---|
| `↑` `↓` 或 `j` `k` | 选择请求 |
| `Enter` 或 单击 | 展开完整回答 |
| `/` | 在请求和回答中查找 |
| `y` | 复制回答 |
| `v` | 切换视图 |
| `n` | 此文件夹的下一个对话（不通过 Herdr 启动时） |
| `d` `u` 或 滚轮 | 滚动 |
| `g` `G` | 第一个请求，最新的请求 |
| `q` | 关闭 |

## 语言

支持英语、韩语、日语、简体中文、繁体中文、德语、西班牙语、法语、意大利语、葡萄牙语（巴西）和俄语。默认使用 macOS 设置中的第一种语言。

如果想自己指定，请把语言代码（`en`、`ko`、`ja`、`zh-Hans`、`zh-Hant`、`de`、`es`、`fr`、`it`、`pt-BR` 或 `ru`）写入文件：

```sh
mkdir -p ~/.config/request-cards
echo zh-Hans > ~/.config/request-cards/language
```

## 长时间任务的进度条（可选）

Claude Code 不会记录长时间任务进行到哪里。要显示进度条，需要让 Claude 或你的脚本持续更新一个小文件：

- **文件：** `~/.claude/progress/<folder>.txt`。`<folder>` 是 Claude 工作的文件夹路径，其中每个 `/` 都换成 `-`。例如 `/Users/you/shop` 对应 `-Users-you-shop.txt`。
- **第一行：** 类似 `23/40` 的数量。如果知道剩余时间，再加上 `left ~3 min`。
- **第二行：** 现在正在做什么。

文件为空，或 10 分钟没有变化时，进度条会消失。

## 使用须知

- **只读取。** 它读取 Claude Code 或 Codex 保存在你 Mac 上的对话文件，不会向任何地方发送内容，也不消耗 token。它只保存你选择的视图。
- **支持多个账号。** 它会查找 `~/.claude`，以及你用作 `CLAUDE_CONFIG_DIR` 的 `~/.claude-*` 文件夹。Codex 对话从 `~/.codex*` 和 `CODEX_HOME` 中查找。
- **Claude Code 或 Codex 更新后可能失效。** 对话文件的格式没有公开文档。如果更新后有请求不见了，请提交 issue。
- **深色和浅色背景都支持。** 颜色会跟随终端背景。如果判断有误，请把 `REQUEST_CARDS_THEME` 设为 `light` 或 `dark`。

## 开发

```sh
herdr plugin link .
npm test
```

## 致谢

“每个请求一张卡片”的想法来自 Herdr 桌面应用的面板 [herdr-rounds](https://github.com/nakamotosai/herdr-rounds)。没有使用它的代码。

## 许可证

[MIT](../LICENSE)
