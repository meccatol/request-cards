# Herdr 请求卡片

[English](../README.md) | [한국어](README.ko.md) | [日本語](README.ja.md) | 简体中文 | [繁體中文](README.zh-Hant.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Português (Brasil)](README.pt-BR.md) | [Русский](README.ru.md)

不用往回翻对话，就能看到你让 Claude Code 做了什么、它怎么回答、现在进行到哪一步。按一个键，它就显示在工作界面上方；按 `q` 就消失。

![每个请求一张卡片，正在进行的显示为黄色并带有进度条](../images/cards.png)

## 三种视图

按 `v` 切换。弹出窗口会记住你的选择。

**列表和回答。** 在左边选择请求，右边显示完整回答，表格也能正常显示。

![左边是请求列表，右边是完整回答](../images/split.png)

**窄视图。** 工作时可以一直放在 Claude 旁边的窄窗格。

<img src="../images/narrow.png" alt="按时间排列请求的窄视图" width="300">

## 安装

需要 macOS、[Herdr](https://herdr.dev) 0.9 或更高版本，以及 [Node.js](https://nodejs.org) 20 或更高版本。

```sh
herdr plugin install meccatol/herdr-request-cards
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

## 按键

| 按键 | 作用 |
|---|---|
| `↑` `↓` 或 `j` `k` | 选择请求 |
| `Enter` 或 单击 | 展开完整回答 |
| `/` | 在请求和回答中查找 |
| `y` | 复制回答 |
| `v` | 切换视图 |
| `d` `u` 或 滚轮 | 滚动 |
| `g` `G` | 第一个请求，最新的请求 |
| `q` | 关闭 |

## 语言

支持英语、韩语、日语、简体中文、繁体中文、德语、西班牙语、法语、意大利语、葡萄牙语（巴西）和俄语。默认使用 macOS 设置中的第一种语言。

如果想自己指定，请把语言代码（`en`、`ko`、`ja`、`zh-Hans`、`zh-Hant`、`de`、`es`、`fr`、`it`、`pt-BR` 或 `ru`）写入文件：

```sh
mkdir -p ~/.config/herdr/plugins/config/meccatol.request-cards
echo zh-Hans > ~/.config/herdr/plugins/config/meccatol.request-cards/language
```

## 在 Herdr 桌面应用中使用

克隆本仓库，然后在 `~/.config/herdr-app/keys.json` 的 `global` 部分添加下面这一行，并换成你自己的路径。它会在同一标签页的 Claude 旁边打开。

```json
"cmd-shift-m": {"command": "pane.split", "args": {"direction": "right", "argv": ["sh", "/path/to/herdr-request-cards/run.sh", "screen.mjs", "--same-tab"]}}
```

## 长时间任务的进度条（可选）

Claude Code 不会记录长时间任务进行到哪里。要显示进度条，需要让 Claude 或你的脚本持续更新一个小文件：

- **文件：** `~/.claude/progress/<folder>.txt`。`<folder>` 是 Claude 工作的文件夹路径，其中每个 `/` 都换成 `-`。例如 `/Users/you/shop` 对应 `-Users-you-shop.txt`。
- **第一行：** 类似 `23/40` 的数量。如果知道剩余时间，再加上 `left ~3 min`。
- **第二行：** 现在正在做什么。

文件为空，或 10 分钟没有变化时，进度条会消失。

## 使用须知

- **只读取。** 它读取 Claude Code 保存在你 Mac 上的对话文件，不会向任何地方发送内容，也不消耗 token。它只保存你选择的视图。
- **支持多个账号。** 它会查找 `~/.claude`，以及你用作 `CLAUDE_CONFIG_DIR` 的 `~/.claude-*` 文件夹。
- **Claude Code 更新后可能失效。** 对话文件的格式没有公开文档。如果更新后有请求不见了，请提交 issue。
- **目前只适合深色背景。** 在浅色背景上文字不容易看清。

## 开发

```sh
herdr plugin link .
npm test
```

## 致谢

“每个请求一张卡片”的想法来自 Herdr 桌面应用的面板 [herdr-rounds](https://github.com/nakamotosai/herdr-rounds)。没有使用它的代码。

## 许可证

[MIT](../LICENSE)
