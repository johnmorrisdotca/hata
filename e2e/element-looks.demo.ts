// The element's optional looks: `rounded`, `gloss` and `wave`, all off until an attribute asks. The wave must cost nothing out of sight, stop for a reader who asks for reduced motion,
// and never crop or recolour the flag.
import { expect, test, type Page } from "@playwright/test";

import type { HataFlagElement } from "../src/element.ts";

import { serve } from "./demo.ts";

// The suite runs with reduced motion on; these tests turn it off where the wave is to be seen, and on where it is to be still.
test.use({ reducedMotion: "no-preference" });

// The embed page loads the built element; flags are added to its body.
async function open(page: Page, html: string) {
  const said: string[] = [];
  page.on("pageerror", (error) => said.push(`error: ${error}`));
  await serve(page);
  await page.goto("/embed.html?code=JP&size=24");
  await page.evaluate((markup) => document.body.insertAdjacentHTML("beforeend", markup), html);
  return said;
}
const imageOf = (page: Page, id: string) => page.locator(`#${id} > img`);
const animation = (page: Page, id: string) => imageOf(page, id).evaluate((node) => ({ name: getComputedStyle(node).animationName, state: getComputedStyle(node).animationPlayState }));

test("nothing is added unless an attribute asks: no animation, no gloss, no rounding", async ({ page }) => {
  const said = await open(page, '<hata-flag id="plain" code="JP" size="48"></hata-flag>');
  await expect(imageOf(page, "plain")).toHaveAttribute("src", /^data:image\/svg\+xml,/);
  expect((await animation(page, "plain")).name).toBe("none");
  const look = await page.locator("#plain").evaluate((node) => ({ gloss: getComputedStyle(node, "::before").content, radius: getComputedStyle(node).borderRadius, overflow: getComputedStyle(node).overflow, offscreen: node.hasAttribute("data-hata-offscreen") }));
  expect(look).toEqual({ gloss: "none", radius: "0px", overflow: "visible", offscreen: false });
  expect(said).toEqual([]);
});

test("wave: the picture sways while the flag is on the screen, and stays inside its box, whole", async ({ page }) => {
  await open(page, '<hata-flag id="wave" code="CA" size="96" wave title="Maple Leaf" label="Canada"></hata-flag>');
  await expect(imageOf(page, "wave")).toHaveAttribute("src", /^data:image\/svg\+xml,/);
  await expect(page.locator("#wave")).toHaveAttribute("title", "Maple Leaf");
  await expect(page.locator("#wave")).toHaveAccessibleName("Canada");
  await expect.poll(() => animation(page, "wave")).toMatchObject({ state: "running" });
  expect((await animation(page, "wave")).name).toMatch(/-wave$/);
  // the picture is never larger than its box and never crops: at several moments of the sway its box is inside the flag's
  const insides = [];
  for (let i = 0; i < 6; i += 1) {
    insides.push(await page.evaluate(() => {
      const flag = document.querySelector("#wave")!.getBoundingClientRect();
      const picture = document.querySelector("#wave > img")!.getBoundingClientRect();
      return picture.left >= flag.left - 0.5 && picture.right <= flag.right + 0.5 && picture.top >= flag.top - 0.5 && picture.bottom <= flag.bottom + 0.5;
    }));
    await page.waitForTimeout(280);
  }
  expect(insides).toEqual([true, true, true, true, true, true]);
  // the SVG is the same as without the look: nothing is recoloured
  await page.evaluate(() => document.body.insertAdjacentHTML("beforeend", '<hata-flag id="same" code="CA" size="96"></hata-flag>'));
  await expect(imageOf(page, "same")).toHaveAttribute("src", /^data:image\/svg\+xml,/);
  const sources = await page.evaluate(() => [document.querySelector<HTMLImageElement>("#wave > img")!.src, document.querySelector<HTMLImageElement>("#same > img")!.src]);
  expect(sources[0]).toBe(sources[1]);
});

test("wave: paused while the flag is out of sight, and again when it leaves", async ({ page }) => {
  await open(page, '<div style="height:4000px"></div><hata-flag id="far" code="DE" size="48" wave loading="eager"></hata-flag><div style="height:4000px"></div>');
  await expect(imageOf(page, "far")).toHaveAttribute("src", /^data:image\/svg\+xml,/);
  await expect(page.locator("#far")).toHaveAttribute("data-hata-offscreen", "");
  expect((await animation(page, "far")).state).toBe("paused");
  await page.locator("#far").scrollIntoViewIfNeeded();
  await expect(page.locator("#far")).not.toHaveAttribute("data-hata-offscreen", "");
  expect((await animation(page, "far")).state).toBe("running");
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(page.locator("#far")).toHaveAttribute("data-hata-offscreen", "");
  expect((await animation(page, "far")).state).toBe("paused");
});

test("wave: the last sighting wins and a disconnected observer cannot restart the wave", async ({ page }) => {
  await open(page, '<hata-flag id="flag-test" code="CA" size="48" loading="eager"></hata-flag>');
  await expect(imageOf(page, "flag-test")).toHaveAttribute("src", /^data:image\/svg\+xml,/);
  const states = await page.locator("#flag-test").evaluate((node) => {
    const flag = node as HataFlagElement;
    const updates: ((...visible: boolean[]) => void)[] = [];
    window.IntersectionObserver = class extends IntersectionObserver {
      constructor(callback: IntersectionObserverCallback) {
        super(callback);
        updates.push((...visible) => callback(visible.map((isIntersecting) => ({ isIntersecting }) as IntersectionObserverEntry), this));
      }
    };
    const image = flag.querySelector("img")!;
    flag.wave = true;
    updates[0](true, false);
    const batched = getComputedStyle(image).animationPlayState;
    flag.remove();
    document.body.append(flag);
    updates[0](true);
    const stale = getComputedStyle(image).animationPlayState;
    updates[1](true);
    return { batched, stale, current: getComputedStyle(image).animationPlayState };
  });
  expect(states).toEqual({ batched: "paused", stale: "paused", current: "running" });
});

test("wave: switched off by taking the attribute away, and still for a reader who asks for reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, '<hata-flag id="calm" code="CA" size="48" wave></hata-flag>');
  await expect(imageOf(page, "calm")).toHaveAttribute("src", /^data:image\/svg\+xml,/);
  expect((await animation(page, "calm")).name).toBe("none");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect.poll(async () => (await animation(page, "calm")).name).toMatch(/-wave$/);
  await page.locator("#calm").evaluate((node) => node.removeAttribute("wave"));
  await expect.poll(async () => (await animation(page, "calm")).name).toBe("none");
  await expect(page.locator("#calm")).not.toHaveAttribute("data-hata-offscreen", "");
});

test("rounded and gloss dress the frame outside the whole flag; a round frame stays round", async ({ page }) => {
  await open(page, '<hata-flag id="tile" code="CA" size="96" rounded gloss shadow></hata-flag><hata-flag id="disc" code="CA" size="96" shape="round" rounded></hata-flag>');
  await expect(imageOf(page, "tile")).toHaveAttribute("src", /^data:image\/svg\+xml,/);
  const tile = await page.locator("#tile").evaluate((node) => {
    const box = node.getBoundingClientRect();
    const picture = node.querySelector("img")!.getBoundingClientRect();
    const frame = getComputedStyle(node);
    const light = getComputedStyle(node, "::before");
    return {
      radius: frame.borderRadius,
      overflow: frame.overflow,
      shadow: frame.boxShadow,
      inset: picture.left > box.left && picture.right < box.right && picture.top > box.top && picture.bottom < box.bottom,
      events: light.pointerEvents,
      image: light.backgroundImage.startsWith("linear-gradient"),
    };
  });
  expect(tile.radius).not.toBe("0px");
  expect(tile.shadow).toContain("3px");
  expect(tile).toMatchObject({ overflow: "visible", inset: true, events: "none", image: true });
  const source = await imageOf(page, "tile").getAttribute("src");
  await page.locator("#tile").evaluate((node) => {
    const flag = node as HataFlagElement;
    flag.gloss = false;
    flag.rounded = false;
    flag.shadow = false;
    return flag.ready;
  });
  expect(await imageOf(page, "tile").getAttribute("src")).toBe(source);
  expect(await imageOf(page, "tile").evaluate((node) => node.getBoundingClientRect().height)).toBe(96);
  expect(await page.locator("#disc").evaluate((node) => getComputedStyle(node).borderRadius)).toBe("50%");
  // the property and the attribute are one thing, for a framework that sets properties
  await page.locator("#disc").evaluate((node) => { (node as HataFlagElement).wave = true; (node as HataFlagElement).gloss = true; });
  await expect(page.locator("#disc")).toHaveAttribute("wave", "");
  await expect(page.locator("#disc")).toHaveAttribute("gloss", "");
  const disc = await page.locator("#disc").evaluate((node) => {
    const light = getComputedStyle(node, "::before");
    return { width: light.width, height: light.height, radius: light.borderRadius, size: light.backgroundSize, repeat: light.backgroundRepeat };
  });
  expect(disc).toEqual({ width: "96px", height: "96px", radius: "50%", size: "100% 8%", repeat: "no-repeat" });
});

test("gloss stays behind the corner at the start of the sway", async ({ page }) => {
  await open(page, '<hata-flag id="sway" code="CA" size="200" gloss wave></hata-flag>');
  await expect(imageOf(page, "sway")).toHaveAttribute("src", /^data:image\/svg\+xml,/);
  await expect.poll(() => animation(page, "sway")).toMatchObject({ state: "running" });
  const corner = await page.locator("#sway").evaluate(async (node) => {
    const image = node.querySelector("img")!;
    const wave = image.getAnimations()[0];
    wave.pause();
    await wave.ready;
    wave.currentTime = 0;
    const box = node.getBoundingClientRect();
    const light = getComputedStyle(node, "::before");
    return {
      overlap: image.getBoundingClientRect().top < box.top + box.height * 0.08,
      behind: light.zIndex === "auto" && getComputedStyle(image).position === "absolute",
      above: getComputedStyle(node, "::after").content,
    };
  });
  expect(corner).toEqual({ overlap: true, behind: true, above: "none" });
});

test("a 10px flag has one outer edge even with all three frame options", async ({ page }) => {
  await open(page, '<hata-flag id="tiny" code="CA" size="10" rounded></hata-flag>');
  await expect(imageOf(page, "tiny")).toHaveAttribute("src", /^data:image\/svg\+xml,/);
  const edges = await page.locator("#tiny").evaluate((node) => {
    const flag = node as HataFlagElement;
    const rounded = getComputedStyle(flag).boxShadow;
    flag.gloss = true;
    flag.border = true;
    return { rounded, combined: getComputedStyle(flag).boxShadow };
  });
  expect(edges.rounded).toContain("1px");
  expect(edges.rounded).not.toContain("inset");
  expect(edges.combined).toBe(edges.rounded);
});

test("false values leave the flag plain, even when the attributes are present", async ({ page }) => {
  await open(page, '<hata-flag id="plain" code="JP" size="48" rounded="off" gloss="no" wave="false" shadow="0"></hata-flag>');
  await expect(imageOf(page, "plain")).toHaveAttribute("src", /^data:image\/svg\+xml,/);
  expect((await animation(page, "plain")).name).toBe("none");
  const look = await page.locator("#plain").evaluate((node) => ({
    gloss: getComputedStyle(node, "::before").content,
    radius: getComputedStyle(node).borderRadius,
    shadow: getComputedStyle(node).boxShadow,
  }));
  expect(look).toEqual({ gloss: "none", radius: "0px", shadow: "none" });
});
