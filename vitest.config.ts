import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

export default defineConfig({
  test: { include: ["plugins/*/tests/**/*.test.ts"] },
  // Tests run outside Obsidian; its API comes from a stub.
  resolve: {
    alias: {
      obsidian: fileURLToPath(
        new URL(
          "./plugins/notion-sync/tests/obsidian-stub.ts",
          import.meta.url,
        ),
      ),
    },
  },
});
