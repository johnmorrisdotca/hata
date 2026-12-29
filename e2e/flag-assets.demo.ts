import { readFileSync } from "node:fs";

import { expect, test } from "@playwright/test";

test("a page can mix flag classes and use an external symbol", async ({ page }) => {
  const images: string[] = [];
  await page.route("/flags.html", (route) => route.fulfill({
    contentType: "text/html",
    body: `<!doctype html>
      <link rel="stylesheet" href="/hata.css">
      <body style="font-size: 32px">
        <span class="fi fi-jp"></span>
        <span class="hata-jp"></span>
        <span class="hata-ca hata-4x3"></span>
        <span class="hata-us hata-1x1"></span>
        <span class="hata-us-tx hata-round"></span>
        <svg width="48" height="32"><use href="/sprite.svg#hata-jp"/></svg>
      </body>`,
  }));
  await page.route("/hata.css", (route) => route.fulfill({ contentType: "text/css", body: readFileSync("dist/hata.css") }));
  await page.route("/sprite.svg", (route) => route.fulfill({ contentType: "image/svg+xml", body: readFileSync("dist/sprite.svg") }));
  await page.route("/svg/*.svg", (route) => {
    const { pathname } = new URL(route.request().url());
    images.push(pathname);
    return route.fulfill({ contentType: "image/svg+xml", body: readFileSync("dist" + pathname) });
  });

  await page.goto("/flags.html");
  await expect(page.locator(".fi")).toHaveCSS("background-image", "none");
  await expect(page.locator(".hata-jp")).toHaveCSS("width", "48px");
  await expect(page.locator(".hata-ca")).toHaveCSS("aspect-ratio", "4 / 3");
  await expect(page.locator(".hata-us")).toHaveCSS("width", "32px");
  await expect(page.locator(".hata-us-tx")).toHaveCSS("border-radius", "50%");
  await expect.poll(() => images.slice().sort()).toEqual(["/svg/ca.4x3.svg", "/svg/jp.svg", "/svg/us-tx.svg", "/svg/us.1x1.svg"]);
  await expect.poll(() => page.locator("use").evaluate((use) => (use as SVGUseElement).getBBox().width)).toBeGreaterThan(0);
});
