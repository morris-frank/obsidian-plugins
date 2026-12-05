# obsidian-plugins

Maurice's small single-file Obsidian plugins. One folder per plugin under `plugins/<id>/`.

## Golden rules

1. **The folder name is the plugin id.** Obsidian finds a plugin by folder; `manifest.json`'s
   `id` must match it (a hook checks). `author` is `Maurice Frank`.
2. **No build step.** `main.js` is hand-written CommonJS requiring only `obsidian`. A plugin that
   needs npm dependencies or TypeScript moves to its own repo (like `typst-studio`).
3. **The vault runs this checkout.** `<vault>/.obsidian/plugins/<id>` is a symlink here, so
   whatever is on disk is what Obsidian loads. Keep `main` working.
4. **Team-shared plugins have a second copy.** `copy-github-link` and `copy-markdown` are also in
   the team vault at `team/_root/.obsidian/plugins/<id>/`, listed in `team/_root/MANIFEST`; cappy
   copies that over the vault root on every pull, writing through the symlink into this repo. Run
   `mise run link` after every change so the team copy matches, or cappy reverts your edit. The
   team vault auto-commits and pushes, so a change there reaches the whole team: no private paths.
5. **`data.json` is personal.** Obsidian writes settings into the plugin folder; it is gitignored.

## Patch a plugin and make it live

1. Edit `plugins/<id>/main.js` (bump `version` in `manifest.json` for anything user-visible).
2. `mise run link` (idempotent): symlinks every plugin into `${SOILYTIX_VAULT:-~/vault}` and
   refreshes team copies.
3. Reload in Obsidian: toggle the plugin off and on in Settings → Community plugins, or run
   "Reload app without saving" from the command palette.
4. A new plugin also needs enabling once there (adds its id to `.obsidian/community-plugins.json`).

## Commands

- `mise install` — toolchain and git hooks.
- `mise run link` — make the repo live in the vault.
- `mise run check` — everything CI runs.

## Definition of done

`mise run check` is green, `mise run link` has run, and the change was seen working in Obsidian
after a reload.
