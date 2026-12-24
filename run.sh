#!/bin/sh
# Herdr starts plugins with a short PATH, so look for Node in the usual places too.
PATH="$PATH:/opt/homebrew/bin:/usr/local/bin:$HOME/.volta/bin:$HOME/.local/share/mise/shims:$HOME/.asdf/shims:$HOME/.local/bin"
for dir in "$HOME"/.nvm/versions/node/*/bin "$HOME"/.local/share/fnm/node-versions/*/installation/bin; do [ -d "$dir" ] && PATH="$PATH:$dir"; done
export PATH
command -v node >/dev/null || { echo "herdr-request-cards needs Node.js 20 or later: https://nodejs.org" >&2; exit 1; }
script="$1"; shift
exec node "$(dirname "$0")/$script" "$@"
