# リクエストカード

[English](../README.md) | [한국어](README.ko.md) | 日本語 | [简体中文](README.zh-Hans.md) | [繁體中文](README.zh-Hant.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Português (Brasil)](README.pt-BR.md) | [Русский](README.ru.md)

Claude Code や Codex に何を頼み、どう答え、いまどこまで進んだかを、会話をさかのぼらずに確認できます。キーを押すと作業画面の上に開き、`q` を押すと消えます。

![依頼ごとに 1 枚のカード。実行中の依頼は黄色で、進み具合のバーが付く](../images/cards.png)

## 3 つの表示

`v` で切り替えます。選んだ表示は次回も使われます。

**一覧と回答。** 左で依頼を選ぶと、右に回答の全文が表示されます。表もそのまま読めます。

![左に依頼の一覧、右に回答の全文](../images/split.png)

**細い表示。** 作業中、Claude の横に置いておける細いペインです。

<img src="../images/narrow.png" alt="依頼を時間順に並べた細い表示" width="300">

## 状況別の使い方

| | こんなとき | 使うもの |
|---|---|---|
| 1 | Claude Code だけを使っている | Claude Code の中で `/request-cards` |
| 2 | Terminal、iTerm、VS Code のターミナルなど普通のターミナルで、Codex を使う、または Claude Code と併用している | 別のウィンドウや分割した画面で `request-cards` コマンド |
| 3 | tmux の中で作業している | キーで開くポップアップ |
| 4 | Herdr を使っている | プラグイン（ポップアップまたは横のペイン） |
| 5 | Herdr デスクトップアプリを使っている | キーで開くペイン |
| 6 | 以前の会話を読み返したい | そのフォルダで `request-cards`、続けて `n` |

### 1. Claude Code だけを使う

Claude Code だけを使っているなら、ほかに必要なものはありません。Node.js も不要です。Claude Code の入力欄にこう入力します。

```
/plugin install request-cards --marketplace meccatol/request-cards
```

続けて `/request-cards` と入力します。今の会話のカードが新しい順にペインに開き、クリックすると回答全体を読めます。3 つの表示と下のキーは、ターミナルで実行したときだけ使えます。

### 2. 普通のターミナルで Codex や Claude Code を使う

[Node.js](https://nodejs.org) 20 以降が必要です。macOS でテスト済みです。Linux ではまだテストしていません。

```sh
npm install -g github:meccatol/request-cards
request-cards
```

作業中のフォルダで、別のウィンドウかペインから実行します。そのフォルダの最新の Claude Code または Codex の会話が開き、`n` で次の会話に移ります。

### 3. tmux を使う

コマンドは 2 と同じ手順でインストールします。

tmux では、`~/.tmux.conf` に次の行を書くと `prefix+a` でポップアップとして開きます。

```sh
bind a display-popup -E -w 86% -h 90% -d "#{pane_current_path}" request-cards
```

### 4. Herdr を使う

macOS、[Herdr](https://herdr.dev) 0.9 以降、[Node.js](https://nodejs.org) 20 以降が必要です。

```sh
herdr plugin install meccatol/request-cards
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

### 5. Herdr デスクトップアプリを使う

コマンドを 2 と同じ手順でインストールし、`~/.config/herdr-app/keys.json` の `global` に次の行を追加します。同じタブの Claude Code または Codex の横に開きます。

```json
"cmd-shift-m": {"command": "pane.split", "args": {"direction": "right", "argv": ["zsh", "-lic", "request-cards --same-tab"]}}
```

### 6. 以前の会話を読み返す

コマンドは 2 と同じ手順でインストールします。

終わった会話も読めます。その会話をしたフォルダで `request-cards` を実行し、目的の会話が出るまで `n` を押します。`/` で検索し、`y` で回答をコピーします。

## アップデート

新しいバージョンは自動ではインストールされません。インストール方法に合ったコマンドを実行してください。変更点は[コミット一覧](https://github.com/meccatol/request-cards/commits/main)で確認できます。

| インストールしたもの | アップデートのコマンド |
|---|---|
| Claude Code の mod | `claude plugin update request-cards@request-cards` |
| `request-cards` コマンド | `npm install -g github:meccatol/request-cards` |
| Herdr プラグイン | `herdr plugin update meccatol.request-cards` |

mod をアップデートしたら Claude Code を再起動してください。

## キー

| キー | 動作 |
|---|---|
| `↑` `↓` または `j` `k` | 依頼を選ぶ |
| `Enter` または クリック | 回答の全文を開く |
| `/` | 依頼と回答から検索する |
| `y` | 回答をコピーする |
| `v` | 表示を切り替える |
| `n` | このフォルダの次の会話（Herdr なしで起動したとき） |
| `d` `u` または ホイール | スクロールする |
| `g` `G` | 最初の依頼、最新の依頼 |
| `q` | 閉じる |

## 言語

英語、韓国語、日本語、中国語（簡体字と繁体字）、ドイツ語、スペイン語、フランス語、イタリア語、ポルトガル語（ブラジル）、ロシア語に対応しています。macOS の設定で先頭にある言語に従います。

自分で選ぶ場合は、言語コード（`en`、`ko`、`ja`、`zh-Hans`、`zh-Hant`、`de`、`es`、`fr`、`it`、`pt-BR`、`ru`）をファイルに書きます。

```sh
mkdir -p ~/.config/request-cards
echo ja > ~/.config/request-cards/language
```

## 長い作業の進み具合バー（任意）

Claude Code は長い作業の進み具合を記録しません。バーを出すには、Claude やスクリプトに小さなファイルを更新させる必要があります。

- **ファイル：** `~/.claude/progress/<folder>.txt`。`<folder>` は Claude が作業しているフォルダのパスで、`/` をすべて `-` に置き換えたものです。`/Users/you/shop` なら `-Users-you-shop.txt` です。
- **1 行目：** `23/40` のような件数。残り時間が分かれば `left ~3 min` も書きます。
- **2 行目：** いましていること。

ファイルが空のとき、または 10 分間更新がないとき、バーは消えます。

## 知っておいてほしいこと

- **読むだけです。** Claude Code や Codex が Mac に保存している会話ファイルを読みます。どこにも送信せず、トークンも使いません。保存するのは選んだ表示だけです。
- **複数のアカウントで使えます。** `~/.claude` と、`CLAUDE_CONFIG_DIR` として使っている `~/.claude-*` フォルダを探します。Codex の会話は `~/.codex*` と `CODEX_HOME` から探します。
- **Claude Code や Codex の更新で動かなくなることがあります。** 会話ファイルの形式は公開されていません。更新後に依頼が表示されなくなったら、Issue で知らせてください。
- **暗い背景でも明るい背景でも使えます。** ターミナルの背景に合わせて色を選びます。合わないときは `REQUEST_CARDS_THEME` を `light` か `dark` にしてください。

## 開発

```sh
herdr plugin link .
npm test
```

## 謝辞

依頼ごとに 1 枚のカードという発想は、Herdr デスクトップアプリ用パネル [herdr-rounds](https://github.com/nakamotosai/herdr-rounds) から得ました。コードは使っていません。

## ライセンス

[MIT](../LICENSE)
