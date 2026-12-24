# Cartões de pedidos

[English](../README.md) | [한국어](README.ko.md) | [日本語](README.ja.md) | [简体中文](README.zh-Hans.md) | [繁體中文](README.zh-Hant.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Français](README.fr.md) | [Italiano](README.it.md) | Português (Brasil) | [Русский](README.ru.md)

Veja o que você pediu ao Claude Code ou ao Codex, o que ele respondeu e em que ponto está, sem voltar pela conversa. Aperte uma tecla e os cartões abrem sobre o seu trabalho. Aperte `q` e eles somem.

![Um cartão por pedido; o que está em andamento aparece em amarelo com uma barra de progresso](../images/cards.png)

## Três visualizações

Aperte `v` para trocar. A sua escolha fica salva.

**Lista e resposta.** Escolha um pedido à esquerda e leia a resposta completa à direita, com as tabelas.

![A lista de pedidos à esquerda e a resposta completa à direita](../images/split.png)

**Estreita.** Um painel fino que fica ao lado do Claude enquanto você trabalha.

<img src="../images/narrow.png" alt="Uma linha do tempo estreita com os pedidos" width="300">

## Formas de usar

| | A sua situação | O que usar |
|---|---|---|
| 1 | Você só usa o Claude Code | `/request-cards` dentro do Claude Code |
| 2 | Você usa o Codex, sozinho ou com o Claude Code, em um terminal comum como o Terminal, o iTerm ou o do VS Code | O comando `request-cards` em outra janela ou na tela dividida |
| 3 | Você trabalha no tmux | Um popup com uma tecla |
| 4 | Você usa o Herdr | O plugin: popup ou painel lateral |
| 5 | Você usa o aplicativo de desktop do Herdr | Um painel que abre com uma tecla |
| 6 | Você quer reler uma conversa anterior | `request-cards` nessa pasta e depois `n` |

### 1. Só o Claude Code

Se você só usa o Claude Code, não precisa de mais nada, nem do Node.js. Digite isto no Claude Code:

```
/plugin install request-cards --marketplace meccatol/request-cards
```

Depois digite `/request-cards`. Os cartões desta conversa abrem em um painel, o mais recente primeiro. Clique em um para ler a resposta inteira. As três visualizações e as teclas abaixo são da versão de terminal.

### 2. Codex ou Claude Code em um terminal comum

Você precisa do [Node.js](https://nodejs.org) 20 ou mais recente. Foi testado no macOS, ainda não no Linux.

```sh
npm install -g github:meccatol/request-cards
request-cards
```

Rode na pasta em que você trabalha, em outra janela ou painel. Ele abre a última conversa dessa pasta com o Claude Code ou o Codex, e `n` vai para a próxima.

### 3. tmux

Instale o comando como no item 2.

No tmux, esta linha em `~/.tmux.conf` abre tudo como popup com `prefix+a`:

```sh
bind a display-popup -E -w 86% -h 90% -d "#{pane_current_path}" request-cards
```

### 4. Herdr

Você precisa do macOS, do [Herdr](https://herdr.dev) 0.9 ou mais recente e do [Node.js](https://nodejs.org) 20 ou mais recente.

```sh
herdr plugin install meccatol/request-cards
```

Adicione as teclas a `~/.config/herdr/config.toml` e execute `herdr server reload-config`:

```toml
[[keys.command]]
key = "prefix+m"
type = "plugin_action"
command = "meccatol.request-cards.popup"
description = "Cartões de pedidos"

[[keys.command]]
key = "prefix+shift+m"
type = "plugin_action"
command = "meccatol.request-cards.side"
description = "Cartões de pedidos ao lado do Claude"
```

### 5. Aplicativo de desktop do Herdr

Instale o comando como no item 2 e adicione esta tecla à seção `global` de `~/.config/herdr-app/keys.json`. Os cartões abrem ao lado do Claude Code ou do Codex na mesma aba.

```json
"cmd-shift-m": {"command": "pane.split", "args": {"direction": "right", "argv": ["zsh", "-lic", "request-cards --same-tab"]}}
```

### 6. Reler uma conversa anterior

Instale o comando como no item 2.

Também funciona depois que a conversa terminou. Rode `request-cards` na pasta em que ela aconteceu e aperte `n` até ela aparecer. `/` busca texto e `y` copia a resposta.

## Atualizar

As versões novas não chegam sozinhas. Rode o comando que corresponde à sua instalação. Os [commits](https://github.com/meccatol/request-cards/commits/main) mostram o que mudou.

| Instalado como | Atualize com |
|---|---|
| Mod do Claude Code | `claude plugin update request-cards@request-cards` |
| Comando `request-cards` | `npm install -g github:meccatol/request-cards` |
| Plugin do Herdr | `herdr plugin update meccatol.request-cards` |

Reinicie o Claude Code depois de atualizar o mod.

## Teclas

| Tecla | O que faz |
|---|---|
| `↑` `↓` ou `j` `k` | Escolher um pedido |
| `Enter` ou clique | Abrir a resposta completa |
| `/` | Buscar nos pedidos e nas respostas |
| `y` | Copiar a resposta |
| `v` | Mudar a visualização |
| `n` | Próxima conversa desta pasta (quando iniciado sem o Herdr) |
| `d` `u` ou a roda do mouse | Rolar |
| `g` `G` | Primeiro pedido e o mais recente |
| `q` | Fechar |

## Idioma

Inglês, coreano, japonês, chinês simplificado e tradicional, alemão, espanhol, francês, italiano, português (Brasil) e russo. Segue o primeiro idioma dos ajustes do macOS.

Para escolher você mesmo, escreva o código (`en`, `ko`, `ja`, `zh-Hans`, `zh-Hant`, `de`, `es`, `fr`, `it`, `pt-BR` ou `ru`) em um arquivo:

```sh
mkdir -p ~/.config/request-cards
echo pt-BR > ~/.config/request-cards/language
```

## Barra de progresso para tarefas longas (opcional)

O Claude Code não registra em que ponto está uma tarefa longa, então a barra precisa de um pequeno arquivo. Faça o Claude, ou o seu script, mantê-lo atualizado:

- **Arquivo:** `~/.claude/progress/<folder>.txt`, em que `<folder>` é o caminho da pasta onde o Claude trabalha, com cada `/` trocada por `-`. Para `/Users/you/shop`, é `-Users-you-shop.txt`.
- **Primeira linha:** uma contagem como `23/40` e, se você souber, o tempo restante como `left ~3 min`.
- **Segunda linha:** o que está acontecendo agora.

A barra some quando o arquivo está vazio ou não muda há 10 minutos.

## Bom saber

- **Só lê.** Ele lê os arquivos de conversa que o Claude Code ou o Codex guarda no seu Mac. Não envia nada a lugar nenhum e não gasta tokens. A única coisa que salva é a visualização escolhida.
- **Funciona com várias contas.** Ele procura em `~/.claude` e em qualquer pasta `~/.claude-*` que você use como `CLAUDE_CONFIG_DIR`. As conversas do Codex são procuradas em `~/.codex*` e `CODEX_HOME`.
- **Uma atualização do Claude Code ou do Codex pode quebrá-lo.** O formato desses arquivos não é documentado. Se faltarem pedidos depois de uma atualização, abra uma issue.
- **Terminais escuros e claros.** As cores seguem o fundo. Se errar, defina `REQUEST_CARDS_THEME` como `light` ou `dark`.

## Desenvolvimento

```sh
herdr plugin link .
npm test
```

## Agradecimentos

A ideia de um cartão por pedido veio do [herdr-rounds](https://github.com/nakamotosai/herdr-rounds), um painel para o aplicativo de desktop do Herdr. Nenhum código foi aproveitado.

## Licença

[MIT](../LICENSE)
