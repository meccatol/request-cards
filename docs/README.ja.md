# Herdr 用リクエストカード

[English](../README.md) | [한국어](README.ko.md) | 日本語 | [简体中文](README.zh-Hans.md) | [繁體中文](README.zh-Hant.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Português (Brasil)](README.pt-BR.md) | [Русский](README.ru.md)

Claude Code に何を頼み、どう答え、いまどこまで進んだかを、会話をさかのぼらずに確認できます。キーを押すと作業画面の上に開き、`q` を押すと消えます。

![依頼ごとに 1 枚のカード。実行中の依頼は黄色で、進み具合のバーが付く](../images/cards.png)

## 3 つの表示

`v` で切り替えます。ポップアップは選んだ表示を覚えています。

**一覧と回答。** 左で依頼を選ぶと、右に回答の全文が表示されます。表もそのまま読めます。

![左に依頼の一覧、右に回答の全文](../images/split.png)

**細い表示。** 作業中、Claude の横に置いておける細いペインです。

<img src="../images/narrow.png" alt="依頼を時間順に並べた細い表示" width="300">

## インストール

macOS、[Herdr](https://herdr.dev) 0.9 以降、[Node.js](https://nodejs.org) 20 以降が必要です。

```sh
herdr plugin install meccatol/herdr-request-cards
```

`~/.config/herdr/config.toml` にキーを追加し、`herdr server reload-config` を実行します。

```toml
[[keys.command]]
key = "prefix+m"
type = "plugin_action"
command = "meccatol.request-cards.popup"
description = "リクエストカード"

[[keys.command]]
key = "prefix+shift+m"
type = "plugin_action"
command = "meccatol.request-cards.side"
description = "リクエストカードを Claude の横に表示"
```

## キー

| キー | 動作 |
|---|---|
| `↑` `↓` または `j` `k` | 依頼を選ぶ |
| `Enter` または クリック | 回答の全文を開く |
| `/` | 依頼と回答から検索する |
| `y` | 回答をコピーする |
| `v` | 表示を切り替える |
| `d` `u` または ホイール | スクロールする |
| `g` `G` | 最初の依頼、最新の依頼 |
| `q` | 閉じる |

## 言語

英語、韓国語、日本語、中国語（簡体字と繁体字）、ドイツ語、スペイン語、フランス語、イタリア語、ポルトガル語（ブラジル）、ロシア語に対応しています。macOS の設定で先頭にある言語に従います。

自分で選ぶ場合は、言語コード（`en`、`ko`、`ja`、`zh-Hans`、`zh-Hant`、`de`、`es`、`fr`、`it`、`pt-BR`、`ru`）をファイルに書きます。

```sh
mkdir -p ~/.config/herdr/plugins/config/meccatol.request-cards
echo ja > ~/.config/herdr/plugins/config/meccatol.request-cards/language
```

## Herdr デスクトップアプリで使う

このリポジトリをクローンし、`~/.config/herdr-app/keys.json` の `global` に次の行を追加します。パスは自分の環境に合わせてください。同じタブの Claude の横に開きます。

```json
"cmd-shift-m": {"command": "pane.split", "args": {"direction": "right", "argv": ["sh", "/path/to/herdr-request-cards/run.sh", "screen.mjs", "--same-tab"]}}
```

## 長い作業の進み具合バー（任意）

Claude Code は長い作業の進み具合を記録しません。バーを出すには、Claude やスクリプトに小さなファイルを更新させる必要があります。

- **ファイル：** `~/.claude/progress/<folder>.txt`。`<folder>` は Claude が作業しているフォルダのパスで、`/` をすべて `-` に置き換えたものです。`/Users/you/shop` なら `-Users-you-shop.txt` です。
- **1 行目：** `23/40` のような件数。残り時間が分かれば `left ~3 min` も書きます。
- **2 行目：** いましていること。

ファイルが空のとき、または 10 分間更新がないとき、バーは消えます。

## 知っておいてほしいこと

- **読むだけです。** Claude Code が Mac に保存している会話ファイルを読みます。どこにも送信せず、トークンも使いません。保存するのは選んだ表示だけです。
- **複数のアカウントで使えます。** `~/.claude` と、`CLAUDE_CONFIG_DIR` として使っている `~/.claude-*` フォルダを探します。
- **Claude Code の更新で動かなくなることがあります。** 会話ファイルの形式は公開されていません。更新後に依頼が表示されなくなったら、Issue で知らせてください。
- **今のところ暗い背景向けです。** 明るい背景では文字が読みにくくなります。

## 開発

```sh
herdr plugin link .
npm test
```

## 謝辞

依頼ごとに 1 枚のカードという発想は、Herdr デスクトップアプリ用パネル [herdr-rounds](https://github.com/nakamotosai/herdr-rounds) から得ました。コードは使っていません。

## ライセンス

[MIT](../LICENSE)
