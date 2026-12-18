# Notion Sync

Two-way sync between opted-in Obsidian notes and one Notion data source. Obsidian always creates
the link, and anything the mapping cannot represent stops the sync instead of losing content.

## Setup

Create a Notion integration with read, insert and update content capabilities and share the
database with it. In settings, enter the token and the data source ID (not the database ID). The
token sits in the plugin's `data.json`: never commit or sync it.

## Use

- Set `notion_sync: true` in a note's frontmatter, then save or run **Sync current note**. The
  plugin creates the page and writes `notion_page_id` and other `notion_*` fields back.
- `notion_page_id` is the identity: removing it creates a new page on the next sync.
  `notion_sync: false` pauses both directions; **Remove Notion sync from current note** unlinks.
- Changed on one side: that side wins. Changed on both: the newest edit time wins (file mtime vs
  Notion `last_edited_time`). No three-way merge, no deletion propagation.
- Only allowlisted frontmatter keys sync, renamed by the JSON property map. The filename is the
  Notion title, minus an ISO date prefix.

## Limits

Supported blocks: headings 1–3, paragraphs, bulleted, numbered and to-do lists, quotes, code,
dividers, callouts, pipe tables and inline formatting. Embeds, images, files, equations, toggles,
columns, child pages and other blocks stop the sync for that note. Nested Notion content may
flatten on the next push.
