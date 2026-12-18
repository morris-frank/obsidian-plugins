# Typst Studio

Edits and previews `.typ` files in Obsidian, and exports Markdown notes to PDF through a Typst
template. Desktop only: it shells out to `typst`, `pandoc` (Markdown) and optionally `mmdc`
(` ```mermaid ` fences; without it they stay code blocks), each on `PATH` or set in settings.

- A `.typ` file opens split: source left, PDF right, recompiled on _Compile_ or `Cmd/Ctrl+S`.
- **Export current file to PDF** (command palette, ribbon, file menu). A `.md` note goes
  `strip frontmatter → pandoc --to typst → template → typst compile`; wiki links, callouts,
  task lists and mermaid diagrams carry across. A diagram that fails stays a code block.
- Frontmatter `title`, `subtitle`, `eyebrow`/`category`, `author`, `date` and `version` become
  template arguments; the **Template arguments** setting is appended and wins.
- The same compiler runs in a terminal as `typst-studio <file>` (`cli.cjs`, linked into `~/bin`).

## Templates

Without one of your own, the bundled [`src/template.typ`](src/template.typ) is used. A template
must define the show-rule function (named in settings; takes `title`, `subtitle`, `eyebrow`,
`meta`, body), `admonition(kind, title: none, body)`, `task-list(body)` and
`styled-enum-numbering(pattern)`.
