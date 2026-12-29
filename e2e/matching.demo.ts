import { expect, test, type Page } from "@playwright/test";
import { at, open } from "./demo.ts";

const cards = (page: Page) => page.locator("#match-grid button");
const card = (page: Page, index: number) => cards(page).nth(index);
const face = (page: Page, index: number) => card(page, index).locator("img").getAttribute("src");
const start = async (page: Page, players: string) => {
  await page.clock.install({ time: new Date("2026-12-12T09:00:00Z") });
  await page.clock.pauseAt(new Date("2026-12-12T09:00:00.100Z"));
  await open(page, `?lang=en&tab=quiz&kind=match&seed=pairs&match-players=${players}&match-speed=fast`);
  await expect(cards(page)).toHaveCount(8);
};

test("keeps a daily board in a shared link, including its cards, set, pair type and difficulty", async ({ page }) => {
  await open(page, "?lang=ja&tab=quiz&kind=match&seed=board");
  await page.locator("#match-options").click();
  await page.locator("#match-pair").selectOption("name");
  await page.locator("#match-board").selectOption("EU");
  await page.locator("#match-level").selectOption("hard");
  await page.locator("#match-cards").selectOption("12");
  await page.locator("#match-theme").selectOption("blue");
  await page.locator("#match-clock").uncheck();
  await page.locator("#match-play").click();
  await expect(page.locator("#match-clock-value")).toBeHidden();
  await expect(page.locator("#match-sound")).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator("#match-table")).toHaveAttribute("data-theme", "blue");
  await page.locator(at("daily")).click();
  await expect(page.locator(at("seed"))).toHaveText(/^\d{4}-\d{2}-\d{2}$/);
  await expect(cards(page)).toHaveCount(12);
  await card(page, 0).press("Enter");
  await card(page, 0).press("ArrowRight");
  await expect(card(page, 1)).toBeFocused();
  const first = await card(page, 0).innerHTML();
  await page.locator(at("share")).click();
  await expect(page.locator(at("shared"))).toContainText("match-pair=name");
  const link = (await page.locator(at("shared")).textContent())!.match(/http\S+/)![0];
  const friend = await page.context().newPage();
  await open(friend, link.slice(link.indexOf("?")));
  await expect(cards(friend)).toHaveCount(12);
  await expect(friend.locator("#match-level")).toHaveValue("hard");
  await expect(friend.locator("#match-board")).toHaveValue("EU");
  await card(friend, 0).click();
  expect(await card(friend, 0).innerHTML()).toBe(first);
  await friend.close();
});

test("counts a missed pair once, locks the cards and passes the turn", async ({ page }) => {
  await start(page, "two");
  await card(page, 0).click();
  await card(page, 0).press("Enter");
  await expect(page.locator("#match-moves-value")).toHaveText("0");
  await card(page, 1).click();
  expect(await face(page, 1)).not.toBe(await face(page, 0));
  await expect(page.locator("#match-mistakes-value")).toHaveText("1");
  await expect(page.locator('#match-grid [data-state="open"]')).toHaveCount(2);
  await page.locator('#match-grid [data-state="closed"]').first().press("Enter");
  await expect(page.locator('#match-grid [data-state="open"]')).toHaveCount(2);
  await page.clock.fastForward(500);
  await expect(page.locator("#match-status")).toContainText("Player 2’s turn");
  await expect(page.locator('#match-grid [data-state="open"]')).toHaveCount(0);
});

test("resets a pending computer move when a new game starts", async ({ page }) => {
  await start(page, "computer");
  await card(page, 0).click();
  await card(page, 1).click();
  await page.clock.fastForward(500);
  await expect(page.locator("#match-status")).toContainText("Computer’s turn");
  await page.clock.fastForward(500);
  await expect(page.locator('#match-grid [data-state="open"]')).toHaveCount(1);
  await page.locator(at("new-game")).click();
  await page.clock.fastForward(5000);
  await expect(page.locator('#match-grid [data-state="closed"]')).toHaveCount(8);
  await expect(page.locator("#match-moves-value")).toHaveText("0");
});

test("stops the clock after the last match and keeps the best time on the device", async ({ page }) => {
  await start(page, "timed");
  const seen = new Map<string, number[]>();
  for (let i = 0; i < 8; i += 1) {
    await card(page, i).click();
    const src = (await face(page, i))!;
    seen.set(src, [...(seen.get(src) ?? []), i]);
    if (i % 2) await page.clock.fastForward(500);
  }
  expect(seen.size).toBe(4);
  for (const [first, second] of seen.values()) {
    if (await card(page, first).getAttribute("data-state") === "found") continue;
    await card(page, first).click();
    await card(page, second).click();
  }
  await expect(page.locator("#match-status")).toHaveText("All 4 pairs found!");
  const result = await page.locator("#match-clock-value").textContent();
  await page.clock.fastForward(5000);
  await expect(page.locator("#match-clock-value")).toHaveText(result!);
  await page.reload();
  await expect(page.locator("#match-record-value")).toHaveText(result!);
});

test("offers both colour sets, motifs and all four ways to pair a flag with something else", async ({ page }) => {
  await open(page, "?lang=en&tab=quiz&kind=match&seed=sets");
  const options = page.locator("#match-options");
  await options.click();
  for (const set of ["blue-white-red", "red-yellow-green", "stars", "cross", "animal"]) {
    await page.locator("#match-board").selectOption(set);
    await expect(cards(page)).toHaveCount(8);
  }
  await page.locator("#match-board").selectOption("all");
  for (const pair of ["name", "capital", "outline", "older"]) {
    await page.locator("#match-pair").selectOption(pair);
    await page.locator("#match-play").click();
    await expect(cards(page)).toHaveCount(8);
    await card(page, 0).click();
    await card(page, 1).click();
    await expect(page.locator("#match-moves-value")).toHaveText("1");
    await expect(page.locator('#match-grid [data-state="closed"]')).toHaveCount(6);
    await options.click();
  }
});
