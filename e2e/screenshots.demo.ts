import process from "node:process";
import { expect, test } from "@playwright/test";
import { serve } from "./demo.ts";

const views = [
  ["gallery", "/?lang=en&set=ca", 'main[data-ready="true"]', "chromium-desk", "light"],
  ["quiz", "/?lang=ja&tab=quiz&mode=jp&seed=abc123", '#quiz-panel:not([hidden])', "chromium-phone", "dark"],
  ["builder", "/builder.html?lang=en#make=flag&code=JP&width=160&shape=round", "#bld-stage hata-flag img", "chromium-desk", "light"],
  ["historic-flags", "/historic.html?lang=en&q=Canada", 'main[data-ready="true"]', "chromium-desk", "light"],
] as const;

for (const [name, path, ready, project, colorScheme] of views) {
  test(`${name} matches its screenshot`, async ({ page }, testInfo) => {
    test.skip(process.platform !== "linux" || process.arch !== "x64", "baselines use the Linux x64 Playwright CI image and its fonts");
    test.skip(testInfo.project.name !== project, `the baseline uses the ${project} viewport`);
    await page.emulateMedia({ colorScheme });
    await serve(page);
    await page.goto(path);
    const view = page.locator(ready);
    await expect(view).toBeVisible();
    if (name === "quiz") await view.evaluate((panel) => panel.scrollIntoView({ block: "start", behavior: "instant" }));
    await page.evaluate(async () => {
      await document.fonts.ready;
      const visible = Array.from(document.images).filter((image) => {
        const box = image.getBoundingClientRect();
        return box.width > 0 && box.height > 0 && box.top < window.innerHeight && box.bottom > 0;
      });
      await Promise.all(visible.map((image) => image.decode()));
    });
    await expect(page).toHaveScreenshot(`${name}.png`);
  });
}
