# 요청 카드

[English](../README.md) | 한국어 | [日本語](README.ja.md) | [简体中文](README.zh-Hans.md) | [繁體中文](README.zh-Hant.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Português (Brasil)](README.pt-BR.md) | [Русский](README.ru.md)

Claude Code 나 Codex 에 무엇을 시켰고, 뭐라고 답했고, 지금 어디까지 했는지 대화를 거슬러 올라가지 않고 봅니다. 단축키를 누르면 화면 위에 뜨고, `q` 를 누르면 사라집니다.

![요청마다 카드 한 장. 하는 중인 일은 노란색과 막대로 보인다](../images/cards.png)

## 세 가지 모양

`v` 를 누르면 바뀝니다. 고른 모양은 다음에도 그대로입니다.

**목록과 답변.** 왼쪽에서 요청을 고르면 오른쪽에 답변 전체가 나옵니다. 표도 모양대로 보입니다.

![왼쪽은 요청 목록, 오른쪽은 답변 전체](../images/split.png)

**좁은 옆 창.** 일하는 동안 Claude 옆에 붙여 둡니다.

<img src="../images/narrow.png" alt="요청을 시간 순서로 보여 주는 좁은 창" width="300">

## 상황별 사용 방법

| | 이럴 때 | 이렇게 씁니다 |
|---|---|---|
| 1 | Claude Code 만 쓴다 | Claude Code 안에서 `/request-cards` |
| 2 | Codex 를 쓰거나 Claude Code 와 함께 쓰고, 터미널은 macOS 터미널, iTerm, VS Code 터미널처럼 평범한 것이다 | 다른 창이나 나눈 화면에서 `request-cards` 명령 |
| 3 | tmux 안에서 일한다 | 단축키로 화면 위에 띄우기 |
| 4 | Herdr 를 쓴다 | 플러그인으로 화면 위에 띄우거나 옆에 붙이기 |
| 5 | Herdr 데스크톱 앱을 쓴다 | 단축키로 옆에 열기 |
| 6 | 지난 대화를 다시 읽고 싶다 | 그 폴더에서 `request-cards`, 그다음 `n` |

### 1. Claude Code 만 쓸 때

Claude Code 만 쓴다면 다른 것은 필요 없습니다. Node.js 도 필요 없습니다. Claude Code 입력 칸에 이렇게 칩니다.

```
/plugin install request-cards --marketplace meccatol/request-cards
```

그다음 `/request-cards` 를 칩니다. 지금 대화의 카드가 옆 창에 최근 것부터 열리고, 카드를 클릭하면 답변 전체가 나옵니다. 세 가지 모양과 아래의 키는 터미널에서 실행할 때만 쓸 수 있습니다.

### 2. 평범한 터미널에서 Codex 나 Claude Code 를 쓸 때

[Node.js](https://nodejs.org) 20 이상이 필요합니다. macOS 에서 테스트했고 Linux 에서는 아직 테스트하지 못했습니다.

```sh
npm install -g github:meccatol/request-cards
request-cards
```

일하는 폴더에서, 다른 창이나 나눈 화면에 실행합니다. 그 폴더의 가장 최근 Claude Code 또는 Codex 대화가 열리고, `n` 을 누르면 다음 대화로 넘어갑니다.

### 3. tmux 를 쓸 때

명령은 2번처럼 설치합니다.

tmux 를 쓴다면 `~/.tmux.conf` 에 이 줄을 넣으면 `prefix+a` 로 화면 위에 뜹니다.

```sh
bind a display-popup -E -w 86% -h 90% -d "#{pane_current_path}" request-cards
```

### 4. Herdr 를 쓸 때

macOS, [Herdr](https://herdr.dev) 0.9 이상, [Node.js](https://nodejs.org) 20 이상이 필요합니다.

```sh
herdr plugin install meccatol/request-cards
```

`~/.config/herdr/config.toml` 에 단축키를 넣고 `herdr server reload-config` 를 실행합니다.

```toml
[[keys.command]]
key = "prefix+m"
type = "plugin_action"
command = "meccatol.request-cards.popup"
description = "요청 카드 띄우기"

[[keys.command]]
key = "prefix+shift+m"
type = "plugin_action"
command = "meccatol.request-cards.side"
description = "요청 카드를 옆에 붙이기, 떼기"
```

### 5. Herdr 데스크톱 앱을 쓸 때

명령을 2번처럼 설치하고 `~/.config/herdr-app/keys.json` 의 `global` 에 아래 줄을 넣습니다. 같은 탭의 Claude Code 나 Codex 옆에 열립니다.

```json
"cmd-shift-m": {"command": "pane.split", "args": {"direction": "right", "argv": ["zsh", "-lic", "request-cards --same-tab"]}}
```

### 6. 지난 대화를 다시 읽을 때

명령은 2번처럼 설치합니다.

이미 끝난 대화도 볼 수 있습니다. 그 대화를 했던 폴더에서 `request-cards` 를 실행하고, 찾는 대화가 나올 때까지 `n` 을 누릅니다. `/` 로 글을 찾고 `y` 로 답변을 복사합니다.

## 업데이트하기

새 버전은 저절로 설치되지 않습니다. 설치한 방법에 맞는 명령을 실행합니다. 바뀐 내용은 [커밋 목록](https://github.com/meccatol/request-cards/commits/main)에서 볼 수 있습니다.

| 설치한 것 | 업데이트 명령 |
|---|---|
| Claude Code mod | `claude plugin update request-cards@request-cards` |
| `request-cards` 명령 | `npm install -g github:meccatol/request-cards` |
| Herdr 플러그인 | `herdr plugin update meccatol.request-cards` |

mod 를 업데이트한 뒤에는 Claude Code 를 다시 시작합니다.

## 키

| 키 | 하는 일 |
|---|---|
| `↑` `↓` 또는 `j` `k` | 요청 고르기 |
| `Enter` 또는 클릭 | 답변 전체 펼치기 |
| `/` | 요청과 답변에서 찾기 |
| `y` | 답변 복사 |
| `v` | 모양 바꾸기 |
| `n` | 이 폴더의 다음 대화 (Herdr 없이 실행했을 때) |
| `d` `u` 또는 휠 | 위아래로 넘기기 |
| `g` `G` | 맨 처음 요청, 가장 최근 요청 |
| `q` | 닫기 |

## 언어

한국어, 영어, 일본어, 중국어 간체와 번체, 독일어, 스페인어, 프랑스어, 이탈리아어, 포르투갈어(브라질), 러시아어를 지원합니다. macOS 설정의 첫 번째 언어를 따릅니다.

직접 정하려면 언어 코드(`en`, `ko`, `ja`, `zh-Hans`, `zh-Hant`, `de`, `es`, `fr`, `it`, `pt-BR`, `ru`)를 파일에 적습니다.

```sh
mkdir -p ~/.config/request-cards
echo ko > ~/.config/request-cards/language
```

## 긴 작업의 진행 막대 (원할 때만)

Claude Code 는 긴 작업이 어디까지 됐는지 기록하지 않습니다. 막대를 보려면 Claude 나 스크립트가 작은 파일을 계속 고쳐 쓰게 해야 합니다.

- **파일:** `~/.claude/progress/<폴더>.txt`. `<폴더>` 는 Claude 가 일하는 폴더 경로의 `/` 를 모두 `-` 로 바꾼 것입니다. `/Users/you/shop` 이면 `-Users-you-shop.txt` 입니다.
- **첫 줄:** `23/40` 이나 `전체 40 중 23` 같은 개수. 남은 시간을 알면 `남은 예상 약 3분` 도 적습니다.
- **둘째 줄:** 지금 하는 일.

파일이 비었거나 10분 동안 바뀌지 않으면 막대가 사라집니다.

## 알아 둘 것

- **읽기만 합니다.** Claude Code 나 Codex 가 맥에 저장해 둔 대화 파일을 읽습니다. 아무 데도 보내지 않고 토큰도 쓰지 않습니다. 저장하는 것은 고른 모양 하나뿐입니다.
- **계정이 여러 개여도 됩니다.** `~/.claude` 와, `CLAUDE_CONFIG_DIR` 로 쓰는 `~/.claude-*` 폴더를 모두 찾습니다. Codex 대화는 `~/.codex*` 와 `CODEX_HOME` 에서 찾습니다.
- **Claude Code 나 Codex 가 업데이트되면 안 될 수 있습니다.** 대화 파일의 형식은 공식 문서가 없습니다. 업데이트 뒤에 요청이 빠져 보이면 이슈로 알려 주세요.
- **어두운 배경과 밝은 배경 모두 됩니다.** 터미널 배경에 맞춰 색을 고릅니다. 잘못 고르면 `REQUEST_CARDS_THEME` 을 `light` 나 `dark` 로 정합니다.

## 고쳐 쓰기

```sh
herdr plugin link .
npm test
```

## 고마운 곳

요청마다 카드 한 장으로 보여 주는 생각은 Herdr 데스크톱 앱용 [herdr-rounds](https://github.com/nakamotosai/herdr-rounds) 에서 얻었습니다. 코드는 가져오지 않았습니다.

## 라이선스

[MIT](../LICENSE)
