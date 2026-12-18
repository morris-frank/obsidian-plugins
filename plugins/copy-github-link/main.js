const { Plugin, Notice } = require("obsidian");

// Vault top-level folder → GitHub repo root (branch main).
const REPOS = {
  team: "https://github.com/Soilytix/vault/blob/main/",
  private: "https://github.com/morris-frank/vault/blob/main/",
};

function githubUrl(file) {
  const [top, ...rest] = file.path.split("/");
  const base = REPOS[top];
  return base && rest.length ? base + rest.map(encodeURIComponent).join("/") : null;
}

module.exports = class CopyGithubLink extends Plugin {
  onload() {
    const copy = (file) => {
      const url = githubUrl(file);
      if (!url) return new Notice("No GitHub repo for this folder");
      navigator.clipboard.writeText(url);
      new Notice("Copied GitHub link");
    };
    this.addCommand({
      id: "copy",
      name: "Copy GitHub link to current file",
      checkCallback: (checking) => {
        const file = this.app.workspace.getActiveFile();
        if (!file || !githubUrl(file)) return false;
        if (!checking) copy(file);
        return true;
      },
    });
    this.registerEvent(this.app.workspace.on("file-menu", (menu, file) => {
      if (githubUrl(file)) menu.addItem((i) => i.setTitle("Copy GitHub link").setIcon("github").onClick(() => copy(file)));
    }));
  }
};
