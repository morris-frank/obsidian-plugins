<img src="icons/icon.png" align="left" width="128" hspace="16" alt="obsidian-plugins icon">

<h3>obsidian-plugins</h3>

<p>
  <sub>SMALL PLUGINS FOR ONE VAULT</sub>
  <br>
  <strong>Maurice's own single-file Obsidian plugins, symlinked live into the vault.</strong>
  <br>
  <br>
  <a href="https://github.com/morris-frank/obsidian-plugins/actions/workflows/ci.yml">
    <img src="https://img.shields.io/github/actions/workflow/status/morris-frank/obsidian-plugins/ci.yml?style=flat-square&amp;label=CI&amp;labelColor=16211B&amp;color=1AB172" alt="CI">
  </a>
  <img src="https://img.shields.io/badge/build-none%20%C2%B7%20plain%20JS-8EDE3D?style=flat-square&amp;labelColor=16211B" alt="No build step, plain JavaScript">
  <img src="https://img.shields.io/badge/plugins-6-1AB172?style=flat-square&amp;labelColor=16211B" alt="Six plugins">
</p>

<br clear="left">

- [What it does](#what-it-does)
- [Install](#install)
- [Plugins](#plugins)
- [Configuration](#configuration)
- [Development](#development)

## What it does

Each folder under `plugins/` is one Obsidian plugin. The small ones are a `manifest.json` and a
hand-written CommonJS `main.js`, loaded as-is. `typst-studio` and `notion-sync` are TypeScript
bundled by esbuild from the root's shared tooling; they were separate repos and kept their
history here. Each plugin's `README.md` says how to use it.

- **Live from the repo.** `mise run link` makes `<vault>/.obsidian/plugins/<id>` a symlink to
  `plugins/<id>`, so an edit here is live after Obsidian reloads the plugin.
- **Team copies kept in step.** Plugins the team vault ships to everyone (`team/_root`) are
  refreshed from here by the same task; cappy then distributes them.
- It never enables a plugin: that stays a click in Settings → Community plugins.

## Install

Needs mise. Everything else comes from `mise.toml`.

```sh
git clone git@github.com:morris-frank/obsidian-plugins.git
cd obsidian-plugins
mise install
mise run install
mise run link
```

## Plugins

| Id | Does | Shared with team |
|---|---|---|
| `copy-github-link` | Copies the GitHub URL of the current note in `team/` or `private/` | yes |
| `copy-markdown` | Copies the current note's raw Markdown, frontmatter included | yes |
| `cover-path` | Writes each note's folder path onto its inline title and hides folders in link pills, for the cover snippet | no |
| `html-view` | Opens `.html` files in a sandboxed iframe; `.txt` in the editor | yes |
| `typst-studio` | Edits and previews Typst files; exports Markdown notes to PDF through Typst | yes |
| `notion-sync` | Two-way sync of opted-in notes with one Notion data source (disabled) | no |

## Configuration

| Variable | Default | Consumed by |
|---|---|---|
| `SOILYTIX_VAULT` | `~/vault` | `mise run link`: the vault root whose `.obsidian/plugins` it links into |

## Development

`mise run check` is the definition of done: the prek hooks (JSON and YAML validity, `node
--check` on every `main.js`, manifest id equals folder name, prettier, eslint and tsc on the
TypeScript plugins, shellcheck and shfmt on `scripts/`) over all files, then the tests, the
production builds, an osv-scanner audit of `pnpm-lock.yaml` and a gitleaks scan. CI runs the same task. `AGENTS.md` is the working
agreement.
