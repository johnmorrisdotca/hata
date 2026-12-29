import { svelte } from "@sveltejs/vite-plugin-svelte";
import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    coverage: {
      provider: "v8",
      reporter: ["text-summary", "html", "json-summary"],
      // Library, shared demo helpers and the data transforms they can exercise without a browser or network.
      include: [
        "src/**/*.{ts,js,svelte}",
        "demo/{downloads,embed-builder}.js",
        "scripts/{candidates,colour-data,colour-measure,data-docs,draw-*,flag-assets,licence,optimise,places,select,sources,tag-data}.ts",
      ],
      exclude: ["**/*.test.*", "**/*.data.ts", "**/*.d.ts", "src/{data,flags,sets}/**"],
      thresholds: { lines: 76, branches: 71, functions: 78, statements: 75 },
    },
    projects: [
      {
        // The Svelte binding is a .svelte file, compiled for the server here.
        plugins: [svelte({ compilerOptions: { runes: true } })],
        test: {
          name: "native",
          include: configDefaults.include.map((pattern) => `{src,scripts}/${pattern}`),
          exclude: [...configDefaults.exclude, "src/docs-site.test.js"],
        },
      },
      // The shared size check bundles all 910 public entries, including 904 separate flag drawing resources.
      // Keep the native tests' deadlines unchanged while allowing this larger documentation inventory to finish.
      { test: { name: "documentation", include: ["src/docs-site.test.js"], testTimeout: process.argv.includes("--coverage") ? 60_000 : 15_000 } },
    ],
  },
});
