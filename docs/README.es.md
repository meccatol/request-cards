# Tarjetas de peticiones para Herdr

[English](../README.md) | [한국어](README.ko.md) | [日本語](README.ja.md) | [简体中文](README.zh-Hans.md) | [繁體中文](README.zh-Hant.md) | [Deutsch](README.de.md) | Español | [Français](README.fr.md) | [Italiano](README.it.md) | [Português (Brasil)](README.pt-BR.md) | [Русский](README.ru.md)

Mira qué le pediste a Claude Code, qué respondió y por dónde va, sin tener que retroceder en la conversación. Pulsa una tecla y se abre sobre tu trabajo. Pulsa `q` y desaparece.

![Una tarjeta por petición; la que está en curso aparece en amarillo con una barra de progreso](../images/cards.png)

## Tres vistas

Pulsa `v` para cambiar. La ventana emergente recuerda tu elección.

**Lista y respuesta.** Elige una petición a la izquierda y lee la respuesta completa a la derecha, con sus tablas.

![La lista de peticiones a la izquierda y la respuesta completa a la derecha](../images/split.png)

**Estrecha.** Un panel fino que se queda junto a Claude mientras trabajas.

<img src="../images/narrow.png" alt="Una línea de tiempo estrecha con las peticiones" width="300">

## Instalación

Necesitas macOS, [Herdr](https://herdr.dev) 0.9 o posterior y [Node.js](https://nodejs.org) 20 o posterior.

```sh
herdr plugin install meccatol/herdr-request-cards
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

## Teclas

| Tecla | Qué hace |
|---|---|
| `↑` `↓` o `j` `k` | Elegir una petición |
| `Enter` o clic | Abrir la respuesta completa |
| `/` | Buscar en las peticiones y las respuestas |
| `y` | Copiar la respuesta |
| `v` | Cambiar de vista |
| `d` `u` o la rueda | Desplazarse |
| `g` `G` | Primera petición y la más reciente |
| `q` | Cerrar |

## Idioma

Inglés, coreano, japonés, chino simplificado y tradicional, alemán, español, francés, italiano, portugués (Brasil) y ruso. Usa el primer idioma de los ajustes de macOS.

Para elegirlo tú, escribe su código (`en`, `ko`, `ja`, `zh-Hans`, `zh-Hant`, `de`, `es`, `fr`, `it`, `pt-BR` o `ru`) en un archivo:

```sh
mkdir -p ~/.config/herdr/plugins/config/meccatol.request-cards
echo es > ~/.config/herdr/plugins/config/meccatol.request-cards/language
```

## En la aplicación de escritorio de Herdr

Clona este repositorio y añade esta tecla a la sección `global` de `~/.config/herdr-app/keys.json`, con tu propia ruta. Se abre junto al Claude de la misma pestaña.

```json
"cmd-shift-m": {"command": "pane.split", "args": {"direction": "right", "argv": ["sh", "/path/to/herdr-request-cards/run.sh", "screen.mjs", "--same-tab"]}}
```

## Barra de progreso para trabajos largos (opcional)

Claude Code no registra por dónde va un trabajo largo, así que la barra necesita un pequeño archivo. Haz que Claude, o tu script, lo mantenga al día:

- **Archivo:** `~/.claude/progress/<folder>.txt`, donde `<folder>` es la ruta de la carpeta en la que trabaja Claude con cada `/` cambiada por `-`. Para `/Users/you/shop` es `-Users-you-shop.txt`.
- **Primera línea:** una cuenta como `23/40` y, si lo sabes, el tiempo restante como `left ~3 min`.
- **Segunda línea:** lo que está pasando ahora.

La barra desaparece cuando el archivo está vacío o lleva 10 minutos sin cambiar.

## Conviene saber

- **Solo lee.** Lee los archivos de conversación que Claude Code guarda en tu Mac. No envía nada a ninguna parte ni gasta tokens. Lo único que guarda es la vista que elegiste.
- **Funciona con varias cuentas.** Busca en `~/.claude` y en cualquier carpeta `~/.claude-*` que uses como `CLAUDE_CONFIG_DIR`.
- **Una actualización de Claude Code puede romperlo.** El formato de esos archivos no está documentado. Si faltan peticiones después de actualizar, abre un issue.
- **Por ahora, solo para terminales oscuras.** Los colores se leen mal sobre fondo claro.

## Desarrollo

```sh
herdr plugin link .
npm test
```

## Agradecimientos

La idea de una tarjeta por petición viene de [herdr-rounds](https://github.com/nakamotosai/herdr-rounds), un panel para la aplicación de escritorio de Herdr. No se ha usado su código.

## Licencia

[MIT](../LICENSE)
