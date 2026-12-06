const { Plugin, MarkdownView } = require("obsidian");

// Snippets cannot read a note's path, so this writes it where CSS can: the
// inline title's data-path, shown by soilytix-cover.css as an eyebrow.
module.exports = class CoverPath extends Plugin {
  onload() {
    const tag = () => this.app.workspace.getLeavesOfType("markdown").forEach((leaf) => {
      const view = leaf.view;
      if (!(view instanceof MarkdownView) || !view.file) return;
      const path = view.file.parent?.path ?? "";
      view.containerEl.querySelectorAll(".inline-title").forEach((el) => {
        if (path && path !== "/") el.dataset.path = path.split("/").join(" / ");
        else delete el.dataset.path;
      });
    });
    this.app.workspace.onLayoutReady(tag);
    this.registerEvent(this.app.workspace.on("layout-change", tag));
    this.registerEvent(this.app.workspace.on("file-open", tag));
    this.registerEvent(this.app.vault.on("rename", tag));

    // Link pills in properties show "folder/Note"; wrap the folder in
    // span.cover-link-dir so the cover can hide it. Obsidian re-renders
    // pills freely, so watch for them.
    const wrap = (root) => root.querySelectorAll(".multi-select-pill-content").forEach((pill) => {
      if (pill.querySelector(".cover-link-dir")) return;
      const walker = document.createTreeWalker(pill, NodeFilter.SHOW_TEXT);
      for (let node; (node = walker.nextNode());) {
        const cut = node.data.lastIndexOf("/");
        if (cut < 0) continue;
        const dir = document.createElement("span");
        dir.className = "cover-link-dir";
        dir.textContent = node.data.slice(0, cut + 1);
        node.data = node.data.slice(cut + 1);
        node.before(dir);
        return;
      }
    });
    // Only properties boxes that changed, so typing in the note costs nothing.
    const observer = new MutationObserver((records) => {
      const boxes = new Set(records.map((r) => (r.target.closest ? r.target : r.target.parentElement)?.closest(".metadata-container")).filter(Boolean));
      records.forEach((r) => r.addedNodes.forEach((n) => n.querySelectorAll?.(".metadata-container").forEach((b) => boxes.add(b))));
      boxes.forEach(wrap);
    });
    this.app.workspace.onLayoutReady(() => {
      document.querySelectorAll(".metadata-container").forEach(wrap);
      observer.observe(this.app.workspace.containerEl, { childList: true, subtree: true });
    });
    this.register(() => observer.disconnect());
  }
  onunload() {
    document.querySelectorAll(".inline-title[data-path]").forEach((el) => delete el.dataset.path);
    document.querySelectorAll(".cover-link-dir").forEach((el) => el.replaceWith(el.textContent));
  }
};
