import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config(
  // The small plugins' main.js are hand-written and loaded as-is; node --check covers them.
  { ignores: ["plugins/*/main.js", "plugins/*/cli.cjs", "node_modules/**"] },
  {
    files: ["**/*.mjs"],
    ...js.configs.recommended,
    languageOptions: { globals: { process: "readonly" } },
  },
  ...tseslint.configs.recommended,
  {
    files: ["**/*.ts"],
    rules: {
      "@typescript-eslint/consistent-type-imports": "error",
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/no-explicit-any": "off",
    },
  },
);
