// Bundle every TypeScript plugin (a plugins/<id>/src/main.ts) into its gitignored main.js, and a
// src/cli.ts beside it into a node cli.cjs. `--watch` rebuilds on change with inline sourcemaps.
import esbuild from "esbuild";
import builtins from "builtin-modules";
import { existsSync, readdirSync } from "node:fs";

const watch = process.argv.includes("--watch");
const banner = "/* Bundled by esbuild from src/; edit there. */";
const shared = {
  bundle: true,
  format: "cjs",
  target: "es2022",
  logLevel: "info",
  loader: { ".typ": "text" }, // typst-studio inlines its default template
};
// Obsidian ships these at runtime; never bundle them.
const external = [
  "obsidian",
  "electron",
  "@codemirror/*",
  "@lezer/*",
  ...builtins,
  ...builtins.map((m) => `node:${m}`),
];

const contexts = [];
for (const id of readdirSync("plugins")) {
  const dir = `plugins/${id}`;
  if (!existsSync(`${dir}/src/main.ts`)) continue;
  contexts.push(
    await esbuild.context({
      ...shared,
      banner: { js: banner },
      entryPoints: [`${dir}/src/main.ts`],
      external,
      sourcemap: watch ? "inline" : false,
      minify: !watch,
      outfile: `${dir}/main.js`,
    }),
  );
  if (existsSync(`${dir}/src/cli.ts`))
    contexts.push(
      await esbuild.context({
        ...shared,
        banner: { js: `#!/usr/bin/env node\n${banner}` },
        entryPoints: [`${dir}/src/cli.ts`],
        platform: "node",
        outfile: `${dir}/cli.cjs`,
      }),
    );
}

if (watch) await Promise.all(contexts.map((c) => c.watch()));
else {
  await Promise.all(contexts.map((c) => c.rebuild()));
  await Promise.all(contexts.map((c) => c.dispose()));
}
