const { Plugin, FileView } = require("obsidian");

const VIEW_TYPE = "html-view";

class HtmlView extends FileView {
  getViewType() { return VIEW_TYPE; }
  getDisplayText() { return this.file ? this.file.basename : "HTML"; }
  getIcon() { return "file-code"; }
  canAcceptExtension(ext) { return ext === "html"; }
  async onLoadFile(file) {
    this.contentEl.empty();
    this.contentEl.style.padding = "0";
    const frame = this.contentEl.createEl("iframe", {
      attr: { sandbox: "allow-scripts allow-popups allow-forms allow-downloads" },
    });
    // Inline the file via srcdoc; loading it by app:// URL left these pages blank.
    frame.srcdoc = await this.app.vault.read(file);
    frame.style.cssText = "width:100%;height:100%;border:0;background:#fff";
  }
  async onUnloadFile() { this.contentEl.empty(); }
}

module.exports = class extends Plugin {
  onload() {
    this.registerView(VIEW_TYPE, (leaf) => new HtmlView(leaf));
    this.registerExtensions(["html"], VIEW_TYPE);
    // Plain text opens in Obsidian's own editor (editable, searchable).
    this.registerExtensions(["txt"], "markdown");
  }
};
