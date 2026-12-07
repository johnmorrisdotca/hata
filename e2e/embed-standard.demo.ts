import { expect, test } from "@playwright/test";
import type { FlagElementEventDetail, HataFlagElement } from "../src/element.ts";
import { serve } from "./demo.ts";

type TestWindow = Window & { __copied?: string; messages?: { type: string; detail: FlagElementEventDetail }[] };

test("the standalone builder restores a flag, writes every host format and fits a phone", async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async (text: string) => void ((window as TestWindow).__copied = text) } }));
  await serve(page);
  await page.goto("https://hata.test/builder.html?lang=en#make=flag&code=CA&width=120&shape=round&border=1");
  await expect(page.locator("html")).toHaveAttribute("data-ready", "true");
  await expect(page.locator("#bld-stage hata-flag")).toHaveAttribute("code", "CA");
  await expect(page.locator("#bld-stage hata-flag")).toHaveAttribute("width", "120");
  await expect(page.locator("#bld-stage hata-flag img")).toBeVisible();
  await page.locator("#opt-code").selectOption("JP");
  await expect(page.locator('[data-testid="bld-embed"] [part="code"]')).toContainText('code="JP"');
  for (const format of ["html", "url", "react", "vue", "svelte", "angular", "img", "data", "module", "iframe"]) {
    await page.locator(`[data-testid="bld-embed"] button[data-kind="${format}"]`).click();
    await expect(page.locator('[data-testid="bld-embed"] [part="code"]')).not.toHaveText("");
    // The React, Vue and Svelte code is the typed component, which draws inline and so works in a server render.
    if (["react", "vue", "svelte"].includes(format)) await expect(page.locator('[data-testid="bld-embed"] [part="code"]')).toContainText(`@johnmorrisdotca/hata/${format}`);
  }
  await expect(page.locator('[data-testid="bld-embed"] [part="code"]')).toContainText("/hata/embed/?");
  await page.locator("#bld-link").click();
  expect(await page.evaluate(() => (window as TestWindow).__copied)).toContain("code=JP");
  await page.locator("kazoku-menu.fam-menu button.opener").click();
  await page.locator('kazoku-language-picker [data-v="ja"]').click();
  await expect(page.locator("#opt-code")).toContainText("日本");
  await expect(page.locator("#bld-maker-says")).toContainText("旗");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
});

test("canonical iframe parameters are validated, and labels remain text", async ({ page }) => {
  await serve(page);
  const label = '<img src=x onerror="bad">';
  await page.goto(`https://hata.test/embed/?code=JP&width=120&size=small&border=off&shadow=no&lang=ja&label=${encodeURIComponent(label)}`);
  const flag = page.locator("hata-flag");
  await expect(flag.locator("img")).toBeVisible();
  await expect(flag).toHaveAttribute("aria-label", label);
  await expect(flag).toHaveAttribute("width", "120");
  await expect(flag).not.toHaveAttribute("border");
  await expect(flag).not.toHaveAttribute("shadow");
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  expect(await page.locator("img").count()).toBe(1);
  expect(await page.evaluate(() => [document.documentElement.scrollWidth <= window.innerWidth, document.documentElement.scrollHeight <= window.innerHeight])).toEqual([true, true]);
  await page.goto("https://hata.test/embed/?code=not-a-code&width=Infinity&shape=wrong&lang=wrong");
  await expect(flag.locator("img")).toBeVisible();
  await expect(flag).toHaveAttribute("code", "JP");
  await expect(flag).not.toHaveAttribute("width");
});

test("element events cross shadow roots and agree with reflected false flags", async ({ page }) => {
  await serve(page);
  await page.goto("https://hata.test/embed/?code=JP");
  await expect(page.locator("hata-flag img")).toBeVisible();
  const result = await page.evaluate(async () => {
    const host = document.createElement("div");
    const shadow = host.attachShadow({ mode: "open" });
    const flag = document.createElement("hata-flag") as HataFlagElement;
    flag.setAttribute("code", "JP");
    flag.setAttribute("loading", "eager");
    flag.setAttribute("width", "120");
    flag.setAttribute("border", "OFF");
    flag.setAttribute("shadow", "no");
    let event;
    host.addEventListener("hata-load", (made) => { event = { composed: made.composed, detail: (made as CustomEvent<FlagElementEventDetail>).detail }; });
    shadow.append(flag);
    document.body.append(host);
    await flag.ready;
    return { event, width: flag.width, border: flag.border, shadow: flag.shadow, pixels: flag.getBoundingClientRect().width };
  });
  expect(result).toMatchObject({ event: { composed: true, detail: { code: "JP", shape: "own" } }, width: "120", border: false, shadow: false, pixels: 120 });
});

test("the iframe posts the native JSON-safe event payload", async ({ page }) => {
  await serve(page);
  await page.route("https://host.test/", (route) => route.fulfill({ contentType: "text/html", body: '<script>window.messages=[];addEventListener("message",event=>{if(event.origin==="https://hata.test")messages.push(event.data);});</script><iframe src="https://hata.test/embed/?code=JP&width=120"></iframe>' }));
  await page.goto("https://host.test/");
  await expect.poll(() => page.evaluate(() => (window as TestWindow).messages!.some((message) => message.type === "hata-load"))).toBe(true);
  const message = await page.evaluate(() => (window as TestWindow).messages!.find((made) => made.type === "hata-load"));
  expect(message).toEqual({ type: "hata-load", detail: { code: "JP", shape: "own" } });
  expect(JSON.parse(JSON.stringify(message))).toEqual(message);
});

test("released variants and crop choices work in the canonical frame and builder", async ({ page }) => {
  await serve(page);
  await page.goto("https://hata.test/embed/?code=AF&variant=republic&shape=1:1&fit=whole&width=120");
  await expect(page.locator("hata-flag")).toHaveAttribute("variant", "republic");
  await expect(page.locator("hata-flag")).toHaveAttribute("fit", "whole");
  await expect(page.locator("hata-flag img")).toBeVisible();
  await page.goto("https://hata.test/embed/?code=GB-NIR&variant=union-flag&width=120");
  await expect(page.locator("hata-flag")).toHaveAttribute("code", "GB-NIR");
  await expect(page.locator("hata-flag img")).toBeVisible();
  await page.goto("https://hata.test/embed/?code=FR-BRE&variant=bad&fit=crop&shape=1:1");
  await expect(page.locator("hata-flag img")).toBeVisible();
  await expect(page.locator("hata-flag")).not.toHaveAttribute("variant", /.*/);
  await expect(page.locator("hata-flag")).toHaveAttribute("fit", "crop");
  await page.goto("https://hata.test/builder.html?lang=en");
  await expect(page.locator("#bld-stage hata-flag img")).toBeVisible();
  await page.locator("#opt-code").selectOption("AF");
  await page.locator("#opt-variant").fill("republic");
  await page.locator('#opt-fit button[data-value="whole"]').click();
  await expect(page.locator("#bld-stage hata-flag")).toHaveAttribute("variant", "republic");
  await expect(page.locator('[data-testid="bld-embed"] [part="code"]')).toContainText('variant="republic"');
  await expect(page.locator("#bld-stage hata-flag img")).toBeVisible();
  await page.locator("#opt-variant").fill("not-a-variant");
  await expect(page.locator('[data-testid="bld-embed"] [part="code"]')).toHaveText("");
});
