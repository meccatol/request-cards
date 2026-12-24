# Карточки запросов для Herdr

[English](../README.md) | [한국어](README.ko.md) | [日本語](README.ja.md) | [简体中文](README.zh-Hans.md) | [繁體中文](README.zh-Hant.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Português (Brasil)](README.pt-BR.md) | Русский

Смотрите, о чём вы просили Claude Code или Codex, что он ответил и на каком он этапе, не прокручивая разговор назад. Нажмите клавишу, и карточки откроются поверх работы. Нажмите `q`, и они исчезнут.

![По карточке на запрос, текущий выделен жёлтым и показан с полосой выполнения](../images/cards.png)

## Три вида

Переключайте клавишей `v`. Всплывающее окно запоминает ваш выбор.

**Список и ответ.** Выберите запрос слева и читайте полный ответ справа, вместе с таблицами.

![Слева список запросов, справа полный ответ](../images/split.png)

**Узкий.** Тонкая панель, которая остаётся рядом с Claude, пока вы работаете.

<img src="../images/narrow.png" alt="Узкая лента запросов по времени" width="300">

## Установка

### С Herdr

Нужны macOS, [Herdr](https://herdr.dev) 0.9 или новее и [Node.js](https://nodejs.org) 20 или новее.

```sh
herdr plugin install meccatol/herdr-request-cards
```

Добавьте клавиши в `~/.config/herdr/config.toml` и выполните `herdr server reload-config`:

```toml
[[keys.command]]
key = "prefix+m"
type = "plugin_action"
command = "meccatol.request-cards.popup"
description = "Карточки запросов"

[[keys.command]]
key = "prefix+shift+m"
type = "plugin_action"
command = "meccatol.request-cards.side"
description = "Карточки запросов рядом с Claude"
```

### В любом терминале, без Herdr

Нужен [Node.js](https://nodejs.org) 20 или новее. Проверено на macOS, на Linux пока нет.

```sh
npm install -g github:meccatol/herdr-request-cards
request-cards
```

Запустите в папке, где вы работаете, в другом окне или панели. Откроется последний разговор этой папки с Claude Code или Codex, а `n` переключает на следующий.

В tmux эта строка в `~/.tmux.conf` открывает карточки во всплывающем окне по `prefix+a`:

```sh
bind a display-popup -E -w 86% -h 90% -d "#{pane_current_path}" request-cards
```

### Внутри Claude Code, как мод

Если вы пользуетесь только Claude Code, больше ничего не нужно, даже Node.js. Введите в Claude Code:

```
/plugin install request-cards --marketplace meccatol/herdr-request-cards
```

Затем введите `/request-cards`. Карточки этого разговора откроются в панели, самые новые сверху. Нажмите на карточку, чтобы прочитать весь ответ. Три вида и клавиши ниже относятся к версии для терминала.

## Клавиши

| Клавиша | Что делает |
|---|---|
| `↑` `↓` или `j` `k` | Выбрать запрос |
| `Enter` или щелчок | Открыть полный ответ |
| `/` | Искать в запросах и ответах |
| `y` | Скопировать ответ |
| `v` | Сменить вид |
| `n` | Следующий разговор этой папки (при запуске без Herdr) |
| `d` `u` или колесо мыши | Прокрутить |
| `g` `G` | Первый и последний запрос |
| `q` | Закрыть |

## Язык

Английский, корейский, японский, упрощённый и традиционный китайский, немецкий, испанский, французский, итальянский, португальский (Бразилия) и русский. Используется первый язык из настроек macOS.

Чтобы выбрать язык самостоятельно, запишите его код (`en`, `ko`, `ja`, `zh-Hans`, `zh-Hant`, `de`, `es`, `fr`, `it`, `pt-BR` или `ru`) в файл:

```sh
mkdir -p ~/.config/herdr/plugins/config/meccatol.request-cards
echo ru > ~/.config/herdr/plugins/config/meccatol.request-cards/language
```

## В настольном приложении Herdr

Клонируйте этот репозиторий и добавьте клавишу в раздел `global` файла `~/.config/herdr-app/keys.json`, указав свой путь. Карточки откроются рядом с Claude в той же вкладке.

```json
"cmd-shift-m": {"command": "pane.split", "args": {"direction": "right", "argv": ["sh", "/path/to/herdr-request-cards/run.sh", "screen.mjs", "--same-tab"]}}
```

## Полоса выполнения для долгих задач (необязательно)

Claude Code не записывает, на каком этапе долгая задача, поэтому полосе нужен небольшой файл. Пусть Claude или ваш скрипт обновляет его:

- **Файл:** `~/.claude/progress/<folder>.txt`, где `<folder>` это путь к папке, в которой работает Claude, с заменой каждого `/` на `-`. Для `/Users/you/shop` это `-Users-you-shop.txt`.
- **Первая строка:** счётчик вида `23/40` и, если известно, оставшееся время в виде `left ~3 min`.
- **Вторая строка:** что происходит сейчас.

Полоса исчезает, если файл пуст или не менялся 10 минут.

## Полезно знать

- **Только чтение.** Плагин читает файлы разговоров, которые Claude Code или Codex хранят на вашем Mac. Он ничего никуда не отправляет и не тратит токены. Сохраняется только выбранный вид.
- **Работает с несколькими аккаунтами.** Поиск идёт в `~/.claude` и во всех папках `~/.claude-*`, которые вы используете как `CLAUDE_CONFIG_DIR`. Разговоры Codex ищутся в `~/.codex*` и `CODEX_HOME`.
- **Обновление Claude Code или Codex может всё сломать.** Формат этих файлов не описан. Если после обновления запросы пропали, создайте issue.
- **Тёмные и светлые терминалы.** Цвета подстраиваются под фон. Если выбор неверный, задайте `REQUEST_CARDS_THEME` как `light` или `dark`.

## Разработка

```sh
herdr plugin link .
npm test
```

## Благодарности

Идея делать по карточке на запрос взята из [herdr-rounds](https://github.com/nakamotosai/herdr-rounds), панели для настольного приложения Herdr. Код не заимствован.

## Лицензия

[MIT](../LICENSE)
