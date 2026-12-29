// The map tab and the live examples in the two guides.
import { expect, test } from "@playwright/test";

import { at, noSidewaysScroll, open, serve, tap } from "./demo.ts";

const region = (code: string) => `${at("map-view")} g.cz-region[data-code="${code}"]`;

test("colours the world by continent with the number of flags, and the chips narrow the colour to one", async ({ page }, testInfo) => {
  const errors = await open(page, "?lang=en&tab=map");
  await expect(page.locator(at("map-panel"))).toBeVisible();
  await expect(page.locator(region("JP"))).toBeVisible();
  const chips = await page.locator(`${at("map-chips")} button`).allTextContents();
  expect(chips[0]).toBe("All (247)");
  expect(chips.slice(1).map((text) => /\((\d+)\)$/.exec(text)![1]).reduce((sum, n) => sum + Number(n), 0)).toBe(247);
  const colourOf = (code: string) => page.locator(region(code)).getAttribute("data-color");
  const japan = await colourOf("JP");
  const france = await colourOf("FR");
  expect(japan).not.toBe(france);
  await testInfo.attach("world", { body: await page.locator(at("map-panel")).screenshot(), contentType: "image/png" });
  if (!testInfo.project.use.hasTouch) {
    await page.locator(region("IN")).hover();
    await expect(page.locator(at("map-name"))).toHaveText("India");
    await expect(page.locator(at("map-flag"))).toHaveAttribute("src", "dist/svg/in.svg");
  }
  await tap(page, `${at("map-chips")} button[data-value="EU"]`, testInfo);
  await expect(page).toHaveURL(/continent=EU/);
  expect(await colourOf("FR")).toBe(france);
  expect(await colourOf("JP")).not.toBe(japan);
  await noSidewaysScroll(page);
  expect(errors).toEqual([]);
});

test("names the flag of the place the keyboard has reached, and opens the flag's panel when it is chosen", async ({ page }) => {
  await open(page, "?lang=en&tab=map");
  await page.locator(region("JP")).focus();
  await expect(page.locator(at("map-name"))).toHaveText("Japan");
  await expect(page.locator(at("map-flag"))).toHaveAttribute("src", "dist/svg/jp.svg");
  await page.keyboard.press("Enter");
  await expect(page.locator(at("detail"))).toBeVisible();
  await expect(page.locator(at("detail-title"))).toHaveText("Japan");
  await page.keyboard.press("Escape");
  await expect(page.locator(".czm-stage")).toHaveAttribute("data-zoom", "8");
  await expect(page.locator(`${region("JP")} .map-marker`)).toHaveAttribute("href", "dist/svg/jp.svg");
  await page.locator(region("JP")).focus();
  await page.keyboard.press("Enter");
  await page.locator(at("detail-regions")).click();
  await expect(page.locator(at("detail"))).toBeHidden();
  await expect(page).toHaveURL(/map=jp/);
  await expect(page.locator(region("13"))).toBeVisible();
});

test("counts flags by UN subregion and keeps only the active filter in the link", async ({ page }, testInfo) => {
  await open(page, "?lang=en&tab=map&continent=EU");
  const select = page.locator(at("map-subregion"));
  await expect(page.locator(region("JP"))).toHaveAttribute("data-color", "#d8d3c4");
  await select.selectOption("030");
  await expect(select.locator("option:checked")).toHaveText("Eastern Asia (8)");
  await expect(page).toHaveURL(/subregion=030/);
  await expect(page).not.toHaveURL(/continent=/);
  await expect(page.locator(region("JP"))).toHaveAttribute("data-color", "#b5483d");
  await expect(page.locator(region("IN"))).toHaveAttribute("data-color", "#d8d3c4");
  await page.reload();
  await expect(select).toHaveValue("030");
  await expect(page.locator(region("IN"))).toHaveAttribute("data-color", "#d8d3c4");
  await noSidewaysScroll(page);
  await testInfo.attach("eastern-asia", { body: await page.locator(at("map-panel")).screenshot(), contentType: "image/png" });
  await tap(page, `${at("map-chips")} button[data-value="AS"]`, testInfo);
  await expect(select).toHaveValue("all");
  await expect(page).not.toHaveURL(/subregion=/);
  await expect(page.locator(region("IN"))).toHaveAttribute("data-color", "#b5483d");
});

test("uses the country of each UK council and the region of each French department", async ({ page }) => {
  await open(page, "?lang=en&tab=map&map=gb");
  await page.locator(region("ABD")).focus();
  await expect(page.locator(at("map-flag"))).toHaveAttribute("src", "dist/svg/gb-sct.svg");
  await page.locator(region("BAS")).focus();
  await expect(page.locator(at("map-name"))).toHaveText("England");
  await page.locator(`${at("map-regions")} button[data-value="fr"]`).click();
  for (const code of ["22", "29"]) {
    await page.locator(region(code)).focus();
    await expect(page.locator(at("map-flag"))).toHaveAttribute("src", "dist/svg/fr-bre.svg");
  }
  await page.locator(region("75")).focus();
  await expect(page.locator(at("map-flag"))).toBeHidden();
  await page.locator(region("29")).focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(at("detail-title"))).toHaveText("Brittany");
  await expect(page.locator(at("detail-regions"))).toBeHidden();
});

test("keeps the country's flag on the zoomed world after closing its details", async ({ page }) => {
  await open(page, "?lang=en&tab=map");
  await page.locator(region("IN")).focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(at("detail-title"))).toHaveText("India");
  await page.keyboard.press("Escape");
  await expect(page.locator(`${region("IN")} .map-marker`)).toHaveAttribute("href", "dist/svg/in.svg");
});

test("puts Hawaii's flag on land inside the inset", async ({ page }, testInfo) => {
  await open(page, "?lang=en&tab=map&map=us");
  const island = page.locator(region("HI"));
  await island.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(at("detail-title"))).toHaveText("Hawaii");
  await page.keyboard.press("Escape");
  await tap(page, page.locator(`${at("map-view")} [data-action="zoom-in"]`), testInfo);
  const marker = island.locator(".map-marker");
  await expect(marker).toHaveAttribute("href", "dist/svg/us-hi.svg");
  expect(await marker.evaluate((image) => {
    const path = image.parentElement!.querySelector("path")!;
    const box = image.getBoundingClientRect();
    const centre = new DOMPoint(box.x + box.width / 2, box.y + box.height / 2);
    return path.isPointInFill(centre.matrixTransform(path.getScreenCTM()!.inverse()));
  })).toBe(true);
});

test("shows a readable flag at high zoom and lets a press reach the state underneath", async ({ page }, testInfo) => {
  await open(page, "?lang=en&tab=map&map=us");
  const view = page.locator(at("map-view"));
  const marker = page.locator(`${region("KS")} .map-marker`);
  await expect(page.locator(region("KS"))).toBeVisible();
  await expect(marker).toHaveCount(0);
  const zoomIn = view.locator('[data-action="zoom-in"]');
  await tap(page, zoomIn, testInfo);
  await tap(page, zoomIn, testInfo);
  const loaded = page.waitForResponse((response) => response.url().endsWith("/dist/svg/us-ks.svg"));
  await tap(page, zoomIn, testInfo);
  const response = await loaded;
  expect(response.ok()).toBe(true);
  expect(await response.finished()).toBeNull();
  await expect(marker).toHaveAttribute("href", "dist/svg/us-ks.svg");
  const bounds = await marker.boundingBox();
  expect(bounds?.width).toBeGreaterThanOrEqual(40);
  expect(bounds?.height).toBeGreaterThanOrEqual(26);
  await expect(marker).toHaveCSS("pointer-events", "none");
  const crop = await marker.screenshot({ scale: "css" });
  const difference = await page.evaluate(async (png) => {
    const pixels = async (src: string) => {
      const image = new Image();
      image.src = src;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = 42;
      canvas.height = 28;
      const context = canvas.getContext("2d")!;
      context.drawImage(image, 0, 0, 42, 28);
      // The 5:3 flag leaves a narrow margin above and below the drawing.
      return context.getImageData(2, 3, 38, 22).data;
    };
    const actual = await pixels(`data:image/png;base64,${png}`);
    const reference = await pixels("/dist/svg/us-ks.svg");
    return actual.reduce((sum, value, index) => sum + Math.abs(value - reference[index]), 0) / actual.length;
  }, crop.toString("base64"));
  expect(difference).toBeLessThan(20);
  await testInfo.attach("kansas", { body: await view.screenshot(), contentType: "image/png" });
  await view.evaluate((element) => { element.style.width = "240px"; });
  await expect.poll(async () => (await marker.boundingBox())?.width).toBeGreaterThanOrEqual(40);
  await expect.poll(async () => (await marker.boundingBox())?.height).toBeGreaterThanOrEqual(26);
  await expect(view.locator(".czm-stage")).toHaveAttribute("data-zoom", "4");
  await tap(page, region("KS"), testInfo);
  await expect(page.locator(at("detail-title"))).toHaveText("Kansas");
  await page.keyboard.press("Escape");
  await tap(page, view.locator('[data-action="zoom-whole"]'), testInfo);
  await expect(view.locator(".map-marker")).toHaveCount(0);
});

test("shows a country's first level where chizu draws the same one, with a flag for each place that has one", async ({ page }) => {
  await open(page, "?lang=en&tab=map&map=jp");
  await expect(page).toHaveURL(/map=jp/);
  await expect(page.locator(region("13"))).toBeVisible();
  await page.locator(region("13")).focus();
  await expect(page.locator(at("map-name"))).toHaveText("Tokyo");
  await expect(page.locator(at("map-flag"))).toHaveAttribute("src", "dist/svg/jp-13.svg");
  await page.locator(region("34")).focus();
  await expect(page.locator(at("map-name"))).toHaveText("Hiroshima");
  await expect(page.locator(at("map-flag"))).toHaveAttribute("src", "dist/svg/jp-34.svg");
  await page.locator(region("13")).focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(at("detail-title"))).toHaveText("Tokyo");
  await page.keyboard.press("Escape");
  await page.locator(`${at("map-regions")} button[data-value="world"]`).click();
  await expect(page).not.toHaveURL(/map=/);
  await expect(page.locator(region("JP"))).toBeVisible();
  await page.locator(region("EH")).focus();
  await expect(page.locator(at("map-name"))).toHaveText("No flag here for this place.");
  await expect(page.locator(at("map-flag"))).toBeHidden();
});

test("keeps the choices in the link, and names the controls in Japanese", async ({ page }) => {
  await open(page, "?lang=ja&tab=map&map=us&continent=NA");
  await expect(page.locator(region("TX"))).toBeVisible();
  await expect(page.locator(`${at("map-regions")} button[data-value="world"]`)).toHaveText("世界");
  await expect(page.locator(`${at("map-regions")} button[data-value="jp"]`)).toHaveText("日本の地域");
  await page.locator(region("TX")).focus();
  await expect(page.locator(at("map-name"))).toHaveText("テキサス州");
  await expect(page.locator(`${at("map-subregion")} option[value="030"]`)).toHaveText("東アジア（8）");
});

for (const [folder, name] of [["", "Japan"], ["ja/", "日本"]]) {
  test(`shows the flag and name in the ${name} guide`, async ({ page }) => {
    await serve(page);
    await page.goto(`/docs/${folder}guides/flag-map-with-chizu.html`);
    const map = page.locator("#guide-map");
    const caption = page.locator("#guide-map + p");
    await map.locator('.cz-region[data-code="JP"]').focus();
    await expect(caption).toHaveText(name);
    await expect(caption.locator("img")).toHaveAttribute("src", /\/dist\/svg\/jp\.svg$/);
    await page.keyboard.press("Enter");
    await expect(map.locator(".czm-stage")).toHaveAttribute("data-zoom", "8");
    await expect(caption).toHaveText(name);
    await noSidewaysScroll(page);
  });
}
