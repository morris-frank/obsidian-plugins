const { Plugin, Notice, TFile } = require("obsidian");

module.exports = class CopyMarkdown extends Plugin {
  onload() {
    const copy = async (file) => {
      await navigator.clipboard.writeText(await this.app.vault.read(file));
      new Notice(`Copied ${file.basename} as Markdown`);
    };
    const isNote = (file) => file instanceof TFile && file.extension === "md";
    this.addCommand({
      id: "copy",
      name: "Copy current note as Markdown",
      checkCallback: (checking) => {
        const file = this.app.workspace.getActiveFile();
        if (!isNote(file)) return false;
        if (!checking) copy(file);
        return true;
      },
    });
    this.registerEvent(this.app.workspace.on("file-menu", (menu, file) => {
      if (isNote(file)) menu.addItem((i) => i.setTitle("Copy as Markdown").setIcon("clipboard-copy").onClick(() => copy(file)));
    }));
  }
};
