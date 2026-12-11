import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { serve } from "./demo.ts";

const pages = [
  ["gallery", "/?lang=en&set=ca", 'main[data-ready="true"]'],
  ["quiz", "/?lang=ja&tab=quiz&mode=jp&seed=abc123", '#quiz-panel:not([hidden])'],
  ["builder", "/builder.html?lang=en#make=flag&code=JP", "#bld-stage hata-flag img"],
  ["codes", "/codes.html?lang=en&q=JP-13", 'main[data-ready="true"]'],
  ["historic flags", "/historic.html?lang=en&q=Canada", 'main[data-ready="true"]'],
  ["signal flags", "/signals.html?lang=en", 'main[data-ready="true"]'],
  ["documentation", "/docs/index.html", "main h1"],
  ["embed", "/embed/?code=BL&variant=local&lang=ja", "#credits a"],
  ["legacy embed", "/embed.html?code=BL&variant=local&lang=en", "#credits a"],
] as const;

for (const [name, path, ready] of pages) {
  test(`${name} passes the axe accessibility scan`, async ({ page, browserName }, testInfo) => {
    test.skip(browserName !== "chromium", "axe runs in the Chromium desktop and phone projects");
    if (name === "documentation") test.setTimeout(60_000);
    await page.emulateMedia({ colorScheme: testInfo.project.name === "chromium-phone" ? "dark" : "light" });
    await serve(page);
    await page.goto(path);
    await expect(page.locator(ready).first()).toBeVisible();
    const { violations } = await new AxeBuilder({ page }).analyze();
    if (violations.length > 0) await testInfo.attach("axe-violations", { body: JSON.stringify(violations, null, 2), contentType: "application/json" });
    const unexpected = violations.flatMap(({ id, nodes }) => nodes.flatMap((node) => {
      // KAZOKU-UI-180 tracks this exact colour pair in the shared light palette.
      const sharedContrast = id === "color-contrast" && node.any.some(({ id, data }) =>
        id === "color-contrast" && data?.fgColor === "#6b6f68" && data?.bgColor === "#f4efe4");
      return sharedContrast ? [] : [{ id, target: node.target, detail: node.failureSummary }];
    }));
    expect(unexpected).toEqual([]);
  });
}
