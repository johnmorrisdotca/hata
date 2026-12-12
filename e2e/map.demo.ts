// The map tab: the world from chizu coloured by continent with the number of flags on each, a name and a flag when a place is pointed at or reached by the
// keyboard, the flag's panel when it is pressed, and the first level of a country with flags where chizu draws the same one.
import { expect, test } from "@playwright/test";

import { at, noSidewaysScroll, open, tap } from "./demo.ts";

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
});
