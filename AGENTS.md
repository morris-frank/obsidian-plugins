# obsidian-plugins

Maurice's small single-file Obsidian plugins. One folder per plugin under `plugins/<id>/`.

## Golden rules

1. **The folder name is the plugin id.** Obsidian finds a plugin by folder; `manifest.json`'s
   `id` must match it (a hook checks). `author` is `Maurice Frank`.
2. **Small plugins have no build step.** Their `main.js` is hand-written CommonJS requiring only
   `obsidian`. `typst-studio` and `notion-sync` are the exception: TypeScript in `src/`, bundled
   by `scripts/build.mjs` into a gitignored `main.js` (never hand-edit it). They share every piece
   of tooling at the root (`package.json`, `pnpm-lock.yaml`, `tsconfig.json`, eslint, prettier,
   vitest, prek); the folder holds only the plugin. Its own `AGENTS.md` carries its domain rules.
3. **The vault runs this checkout.** `<vault>/.obsidian/plugins/<id>` is a symlink here, so
   whatever is on disk is what Obsidian loads. Keep `main` working.
4. **Team-shared plugins have a second copy.** `copy-github-link`, `copy-markdown`, `html-view`
   and `typst-studio` are also in
   the team vault at `team/_root/.obsidian/plugins/<id>/`, listed in `team/_root/MANIFEST`; cappy
   copies that over the vault root on every pull, writing through the symlink into this repo. Run
   `mise run link` after every change so the team copy matches, or cappy reverts your edit. The
   team vault auto-commits and pushes, so a change there reaches the whole team: no private paths.
5. **`data.json` is personal.** Obsidian writes settings into the plugin folder; it is gitignored.
   notion-sync's holds the Notion token: never commit it (gitleaks blocks it outside that path).
6. **Every plugin folder has the same form.** `manifest.json`, `main.js` (or `src/`, plus
   `tests/`), optional `styles.css`, and a short `README.md`: title, one-paragraph description,
   then only what a user needs (commands, setup, limits). No icons, badges or per-plugin tooling;
   an `AGENTS.md` only where the plugin has rules of its own.

## Patch a plugin and make it live

1. Edit `plugins/<id>/main.js`, or `src/` for a TypeScript plugin (bump `version` in
   `manifest.json` for anything user-visible).
2. `mise run link` (idempotent): builds the TypeScript plugins, symlinks every plugin into `${SOILYTIX_VAULT:-~/vault}` and
   refreshes team copies.
3. Reload in Obsidian: toggle the plugin off and on in Settings → Community plugins, or run
   "Reload app without saving" from the command palette.
4. A new plugin also needs enabling once there (adds its id to `.obsidian/community-plugins.json`).

## Commands

- `mise install` — toolchain and git hooks; `mise run install` — the TypeScript plugins' npm deps.
  Add a dependency with `pnpm add -D` at the root, never by editing `pnpm-lock.yaml`.
- `mise run dev` — watch-build the TypeScript plugins; `mise run test` — their tests.
- `mise run link` — make the repo live in the vault.
- `mise run check` — everything CI runs.

## Definition of done

`mise run check` is green, `mise run link` has run, and the change was seen working in Obsidian
after a reload.
