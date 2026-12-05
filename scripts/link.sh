#!/usr/bin/env bash
# Make each plugins/<id> the live copy in the vault, idempotently:
#   - <vault>/.obsidian/plugins/<id> becomes a symlink to it (a real folder there is moved aside first);
#   - if the team vault ships the plugin (team/_root/.obsidian/plugins/<id>), its files are refreshed
#     from here, because cappy copies team/_root over the vault root on every pull and would
#     otherwise overwrite this repo's files through the symlink with the older team copy.
set -euo pipefail
vault=${SOILYTIX_VAULT:-$HOME/vault}
repo=$(cd "$(dirname "$0")/.." && pwd)
for src in "$repo"/plugins/*/; do
  src=${src%/}
  id=$(basename "$src")
  dst=$vault/.obsidian/plugins/$id
  if [[ -d $dst && ! -L $dst ]]; then
    aside=$(mktemp -d "${TMPDIR:-/tmp}/obsidian-plugin-$id.XXXX")
    mv "$dst" "$aside/"
    echo "moved existing $dst to $aside/"
  fi
  ln -sfn "$src" "$dst"
  echo "$dst -> $src"
  team=$vault/team/_root/.obsidian/plugins/$id
  if [[ -d $team ]]; then
    for f in "$team"/*; do cp "$src/$(basename "$f")" "$f"; done
    echo "refreshed team copy $team"
  fi
done
# The build rewrites typst-studio's CLI without its exec bit; restore it and the ~/bin command.
chmod +x "$repo/plugins/typst-studio/cli.cjs"
ln -sf "$repo/plugins/typst-studio/cli.cjs" "$HOME/bin/typst-studio"
