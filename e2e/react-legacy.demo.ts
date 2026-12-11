import { fileURLToPath } from "node:url";
import { expect, test } from "@playwright/test";
import { build } from "esbuild";

test("the React effect fallback keeps other hooks in order when a flag loads", async ({ page, baseURL }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium-desk", "one browser exercises the React binding");
  const resolveDir = fileURLToPath(new URL("..", import.meta.url));
  const { outputFiles } = await build({
    bundle: true,
    write: false,
    format: "esm",
    stdin: {
      resolveDir,
      contents: `import { createElement, useState } from "react";
import { createRoot } from "react-dom/client";
import { useFlag } from "./dist/react.js";

function Example() {
  const [code, setCode] = useState("JP");
  const flag = useFlag({ code });
  const [count, setCount] = useState(0);
  return createElement("main", null,
    createElement("p", { role: "status" }, flag?.name ?? "Loading"),
    createElement("button", { onClick: () => setCode("CA") }, "Canada"),
    createElement("button", { onClick: () => setCount(count + 1) }, String(count)));
}

createRoot(document.getElementById("root")).render(createElement(Example));`,
    },
    plugins: [{
      name: "react-without-use",
      setup(context) {
        context.onResolve({ filter: /^react$/ }, ({ importer }) =>
          /[/\\]dist[/\\]react\.js$/.test(importer) ? { path: "react", namespace: "react-without-use" } : undefined);
        context.onLoad({ filter: /.*/, namespace: "react-without-use" }, () => ({
          // Keep React's real client renderer and hooks, with the API available before React 19.
          resolveDir,
          contents: 'export * from "react"; export const use = undefined;',
        }));
      },
    }],
  });
  await page.route(`${baseURL}/react-legacy.js`, (route) => route.fulfill({ contentType: "text/javascript", body: outputFiles[0].text }));
  await page.route(`${baseURL}/react-legacy.html`, (route) => route.fulfill({
    contentType: "text/html",
    body: '<!doctype html><html lang="en"><title>React flag</title><div id="root"></div><script type="module" src="/react-legacy.js"></script>',
  }));
  await page.goto("/react-legacy.html");
  await expect(page.getByRole("status")).toHaveText("Japan");
  await page.getByRole("button", { name: "0", exact: true }).click();
  await page.getByRole("button", { name: "Canada" }).click();
  await expect(page.getByRole("status")).toHaveText("Canada");
  await expect(page.getByRole("button", { name: "1", exact: true })).toBeVisible();
});
