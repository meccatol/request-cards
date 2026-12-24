# Tarjetas de peticiones

[English](../README.md) | [한국어](README.ko.md) | [日本語](README.ja.md) | [简体中文](README.zh-Hans.md) | [繁體中文](README.zh-Hant.md) | [Deutsch](README.de.md) | Español | [Français](README.fr.md) | [Italiano](README.it.md) | [Português (Brasil)](README.pt-BR.md) | [Русский](README.ru.md)

Mira qué le pediste a Claude Code o Codex, qué respondió y por dónde va, sin tener que retroceder en la conversación. Pulsa una tecla y se abre sobre tu trabajo. Pulsa `q` y desaparece.

![Una tarjeta por petición; la que está en curso aparece en amarillo con una barra de progreso](../images/cards.png)

## Tres vistas

Pulsa `v` para cambiar. Tu elección se recuerda.

**Lista y respuesta.** Elige una petición a la izquierda y lee la respuesta completa a la derecha, con sus tablas.

![La lista de peticiones a la izquierda y la respuesta completa a la derecha](../images/split.png)

**Estrecha.** Un panel fino que se queda junto a Claude mientras trabajas.

<img src="../images/narrow.png" alt="Una línea de tiempo estrecha con las peticiones" width="300">

## Formas de usarlo

| | Tu situación | Qué usar |
|---|---|---|
| 1 | Solo usas Claude Code | `/request-cards` dentro de Claude Code |
| 2 | Usas Codex, solo o junto con Claude Code, en una terminal normal como Terminal, iTerm o la de VS Code | El comando `request-cards` en otra ventana o en la pantalla dividida |
| 3 | Trabajas en tmux | Una ventana emergente con una tecla |
| 4 | Usas Herdr | El plugin: ventana emergente o panel lateral |
| 5 | Usas la aplicación de escritorio de Herdr | Un panel que se abre con una tecla |
| 6 | Quieres releer una conversación anterior | `request-cards` en esa carpeta y luego `n` |

### 1. Solo Claude Code

Si solo usas Claude Code, no necesitas nada más, ni siquiera Node.js. Escribe esto en Claude Code:

```
/plugin install request-cards --marketplace meccatol/request-cards
```

Después escribe `/request-cards`. Las tarjetas de esta conversación se abren en un panel, la más reciente primero. Haz clic en una para leer la respuesta completa. Las tres vistas y las teclas de abajo son de la versión de terminal.

### 2. Codex o Claude Code en una terminal normal

Necesitas [Node.js](https://nodejs.org) 20 o posterior. Está probado en macOS, todavía no en Linux.

```sh
npm install -g github:meccatol/request-cards
request-cards
```

Ejecútalo en la carpeta en la que trabajas, en otra ventana o panel. Abre la última conversación de esa carpeta con Claude Code o Codex, y `n` pasa a la siguiente.

### 3. tmux

Instala el comando como en el punto 2.

En tmux, esta línea en `~/.tmux.conf` lo abre como ventana emergente con `prefix+a`:

```sh
bind a display-popup -E -w 86% -h 90% -d "#{pane_current_path}" request-cards
```

### 4. Herdr

Necesitas macOS, [Herdr](https://herdr.dev) 0.9 o posterior y [Node.js](https://nodejs.org) 20 o posterior.

```sh
herdr plugin install meccatol/request-cards
```

Añade las teclas a `~/.config/herdr/config.toml` y ejecuta `herdr server reload-config`:

```toml
[[keys.command]]
key = "prefix+m"
type = "plugin_action"
command = "meccatol.request-cards.popup"
description = "Tarjetas de peticiones"

[[keys.command]]
key = "prefix+shift+m"
type = "plugin_action"
command = "meccatol.request-cards.side"
description = "Tarjetas de peticiones junto a Claude"
```

### 5. Aplicación de escritorio de Herdr

Instala el comando como en el punto 2 y añade esta tecla a la sección `global` de `~/.config/herdr-app/keys.json`. Se abre junto a Claude Code o Codex en la misma pestaña.

```json
"cmd-shift-m": {"command": "pane.split", "args": {"direction": "right", "argv": ["zsh", "-lic", "request-cards --same-tab"]}}
```

### 6. Releer una conversación anterior

Instala el comando como en el punto 2.

También sirve cuando la conversación ya ha terminado. Ejecuta `request-cards` en la carpeta donde la tuviste y pulsa `n` hasta que aparezca. `/` busca texto e `y` copia la respuesta.

## Actualizar

Las versiones nuevas no llegan solas. Ejecuta el comando que corresponda a tu instalación. Los [commits](https://github.com/meccatol/request-cards/commits/main) muestran los cambios.

| Instalado como | Actualizar con |
|---|---|
| Mod de Claude Code | `claude plugin update request-cards@request-cards` |
| Comando `request-cards` | `npm install -g github:meccatol/request-cards` |
| Plugin de Herdr | `herdr plugin update meccatol.request-cards` |

Reinicia Claude Code después de actualizar el mod.

## Teclas

| Tecla | Qué hace |
|---|---|
| `↑` `↓` o `j` `k` | Elegir una petición |
| `Enter` o clic | Abrir la respuesta completa |
| `/` | Buscar en las peticiones y las respuestas |
| `y` | Copiar la respuesta |
| `v` | Cambiar de vista |
| `n` | Siguiente conversación de esta carpeta (si se inicia sin Herdr) |
| `d` `u` o la rueda | Desplazarse |
| `g` `G` | Primera petición y la más reciente |
| `q` | Cerrar |

## Idioma

Inglés, coreano, japonés, chino simplificado y tradicional, alemán, español, francés, italiano, portugués (Brasil) y ruso. Usa el primer idioma de los ajustes de macOS.

Para elegirlo tú, escribe su código (`en`, `ko`, `ja`, `zh-Hans`, `zh-Hant`, `de`, `es`, `fr`, `it`, `pt-BR` o `ru`) en un archivo:

```sh
mkdir -p ~/.config/request-cards
echo es > ~/.config/request-cards/language
```

## Barra de progreso para trabajos largos (opcional)

Claude Code no registra por dónde va un trabajo largo, así que la barra necesita un pequeño archivo. Haz que Claude, o tu script, lo mantenga al día:

- **Archivo:** `~/.claude/progress/<folder>.txt`, donde `<folder>` es la ruta de la carpeta en la que trabaja Claude con cada `/` cambiada por `-`. Para `/Users/you/shop` es `-Users-you-shop.txt`.
- **Primera línea:** una cuenta como `23/40` y, si lo sabes, el tiempo restante como `left ~3 min`.
- **Segunda línea:** lo que está pasando ahora.

La barra desaparece cuando el archivo está vacío o lleva 10 minutos sin cambiar.

## Conviene saber

- **Solo lee.** Lee los archivos de conversación que Claude Code o Codex guarda en tu Mac. No envía nada a ninguna parte ni gasta tokens. Lo único que guarda es la vista que elegiste.
- **Funciona con varias cuentas.** Busca en `~/.claude` y en cualquier carpeta `~/.claude-*` que uses como `CLAUDE_CONFIG_DIR`. Las conversaciones de Codex se buscan en `~/.codex*` y `CODEX_HOME`.
- **Una actualización de Claude Code o Codex puede romperlo.** El formato de esos archivos no está documentado. Si faltan peticiones después de actualizar, abre un issue.
- **Terminales oscuras y claras.** Los colores siguen el fondo. Si no acierta, pon `REQUEST_CARDS_THEME` en `light` o `dark`.

## Desarrollo

```sh
herdr plugin link .
npm test
```

## Agradecimientos

La idea de una tarjeta por petición viene de [herdr-rounds](https://github.com/nakamotosai/herdr-rounds), un panel para la aplicación de escritorio de Herdr. No se ha usado su código.

## Licencia

[MIT](../LICENSE)
