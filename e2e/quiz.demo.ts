// The quiz: ten flags from a seed, the same in every browser; scores and streaks; a link that gives the same game.
import { country } from "@johnmorrisdotca/kuni";
import { expect, test, type Page } from "@playwright/test";

import { flagName } from "../src/names.ts";
import { at, open, tap } from "./demo.ts";

const { manifest, variantOn } = await import(new URL("../dist/manifest.js", import.meta.url).href) as typeof import("../src/manifest.ts");

const questionCode = (page: Page) => page.locator(at("question")).getAttribute("data-code");
const rightChoice = async (page: Page) => {
  const code = await questionCode(page);
  return page.locator(`${at("choices")} button[data-code="${code}"]`);
};
const wrongChoice = async (page: Page) => {
  const code = await questionCode(page);
  return page.locator(`${at("choices")} button:not([data-code="${code}"])`).first();
};

test("asks the same ten flags, in the same order with the same names, for the same seed and mode", async ({ page }) => {
  const errors = await open(page, "?lang=en&tab=quiz&mode=jp&seed=abc123");
  await expect(page.locator(at("quiz-panel"))).toBeVisible();
  await expect(page.locator(at("seed"))).toHaveText("abc123");
  const first = await questionCode(page);
  const names = await page.locator(`${at("choices")} button`).allTextContents();
  expect(first).toMatch(/^JP-\d\d$/);
  expect(names).toHaveLength(4);
  await page.reload();
  await page.waitForSelector('main[data-ready="true"]');
  expect(await questionCode(page)).toBe(first);
  expect(await page.locator(`${at("choices")} button`).allTextContents()).toEqual(names);
  expect(errors).toEqual([]);
});

test("asks each mode about its own places, four names each, one of them right", async ({ page }) => {
  await open(page, "?lang=en&tab=quiz&seed=modes");
  const modes = [["country", /^[A-Z]{2}$/], ["jp", /^JP-/], ["ca", /^CA-/], ["us", /^US-/], ["au", /^AU-/], ["br", /^BR-/], ["es", /^ES-/], ["it", /^IT-/], ["nl", /^NL-/], ["et", /^ET-/], ["de", /^DE-/], ["ch", /^CH-/], ["europe", /^(GB|DE|FR|CH|AT|ES|IT|NL|PT)-/], ["historical", /^[A-Z]{3,4}$/]] as const;
  expect(await page.locator(`${at("mode")} option`).evaluateAll((options) => options.map((option) => (option as HTMLOptionElement).value))).toEqual(modes.map(([mode]) => mode));
  for (const [mode, pattern] of modes) {
    await page.locator(at("mode")).selectOption(mode);
    const code = await questionCode(page);
    expect(code, mode).toMatch(pattern);
    const options = await page.locator(`${at("choices")} button`).evaluateAll((buttons) => buttons.map((button) => button.dataset.code));
    expect(new Set(options).size, mode).toBe(4);
    expect(options, mode).toContain(code);
    for (const option of options) expect(option, mode).toMatch(pattern);
    await expect(page).toHaveURL(new RegExp(`mode=${mode}`));
  }
});

test("counts right answers and the run of them, keeps the best run, and ends after ten", async ({ page }, testInfo) => {
  await open(page, "?lang=en&tab=quiz&mode=ca&seed=streaks");
  await tap(page, await rightChoice(page), testInfo);
  await expect(page.locator(at("verdict"))).toContainText("Right:");
  await expect(page.locator(at("score"))).toHaveText("1");
  await expect(page.locator(at("streak"))).toHaveText("1");
  await tap(page, at("next"), testInfo);
  await tap(page, await rightChoice(page), testInfo);
  await expect(page.locator(at("streak"))).toHaveText("2");
  await expect(page.locator(at("best"))).toHaveText("2");
  await tap(page, at("next"), testInfo);
  await tap(page, await wrongChoice(page), testInfo);
  await expect(page.locator(at("verdict"))).toContainText("Not quite:");
  await expect(page.locator(`${at("choices")} [data-state="right"]`)).toHaveCount(1);
  await expect(page.locator(`${at("choices")} [data-state="wrong"]`)).toHaveCount(1);
  await expect(page.locator(at("streak"))).toHaveText("0");
  await expect(page.locator(at("best"))).toHaveText("2");
  for (let question = 4; question <= 10; question += 1) {
    await tap(page, at("next"), testInfo);
    await expect(page.locator(at("progress"))).toHaveText(`Flag ${question} of 10`);
    await tap(page, await rightChoice(page), testInfo);
  }
  await expect(page.locator(at("score"))).toHaveText("9");
  await expect(page.locator(at("best"))).toHaveText("7");
  await expect(page.locator(at("verdict"))).toContainText("You named 9 of 10");
  await expect(page.locator(at("next"))).toHaveText("Play again");
  // The best run is kept on this device.
  await page.reload();
  await page.waitForSelector('main[data-ready="true"]');
  await expect(page.locator(at("best"))).toHaveText("7");
});

test("shares a link to the same game, and a new game or today's changes the seed", async ({ page, browserName }, testInfo) => {
  if (browserName === "chromium") await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await open(page, "?lang=en&tab=quiz&mode=us&seed=share1");
  const first = await questionCode(page);
  await tap(page, at("share"), testInfo);
  await expect(page.locator(at("shared"))).toContainText("tab=quiz&mode=us&seed=share1");
  const link = (/(http\S+)/.exec((await page.locator(at("shared")).textContent())!) ?? [])[1];
  const friend = await page.context().newPage();
  await open(friend, link.slice(link.indexOf("?")));
  expect(await questionCode(friend)).toBe(first);
  await tap(page, at("new-game"), testInfo);
  await expect(page.locator(at("seed"))).not.toHaveText("share1");
  await tap(page, at("daily"), testInfo);
  await expect(page.locator(at("seed"))).toHaveText(/^\d{4}-\d{2}-\d{2}$/);
  await expect(page).toHaveURL(/seed=\d{4}-\d{2}-\d{2}/);
});

test("names the choices in Japanese, and the progress too", async ({ page }) => {
  await open(page, "?lang=ja&tab=quiz&mode=jp&seed=nihongo");
  await expect(page.locator(at("progress"))).toHaveText("10 問中 1 問目");
  for (const name of await page.locator(`${at("choices")} button`).allTextContents()) expect(name).toMatch(/[都道府県]$/);
});

test("asks the name and offers four flags, the same ten places as the flag-to-name game, and shares the kind in its link", async ({ page }, testInfo) => {
  await open(page, "?lang=en&tab=quiz&mode=jp&seed=abc123");
  const first = await questionCode(page);
  await page.locator(at("kind")).selectOption("name");
  await expect(page).toHaveURL(/kind=name/);
  await expect(page.locator(at("prompt"))).toBeVisible();
  await expect(page.locator(at("prompt"))).toHaveAttribute("data-code", first!);
  await expect(page.locator(at("prompt"))).toContainText(flagName(first!, "en")!);
  await expect(page.locator(at("question"))).toBeHidden();
  const options = await page.locator(`${at("choices")} button`).evaluateAll((buttons) => buttons.map((button) => button.dataset.code));
  expect(new Set(options).size).toBe(4);
  expect(options).toContain(first);
  await expect(page.locator(`${at("choices")} button img`)).toHaveCount(4);
  await tap(page, `${at("choices")} button[data-code="${first}"]`, testInfo);
  await expect(page.locator(at("verdict"))).toContainText("Right:");
  await expect(page.locator(at("score"))).toHaveText("1");
  await expect(page.locator(`${at("choices")} [data-state="right"]`)).toHaveCount(1);
  await tap(page, at("next"), testInfo);
  await tap(page, `${at("choices")} button:not([data-code="${await page.locator(at("prompt")).getAttribute("data-code")}"])`, testInfo);
  await expect(page.locator(at("verdict"))).toContainText("Not quite:");
  await expect(page.locator(at("streak"))).toHaveText("0");
});

test("takes a typed name in English or Japanese, any spelling the names table knows, and never a code", async ({ page }) => {
  await open(page, "?lang=en&tab=quiz&mode=country&kind=typed&seed=typing");
  await expect(page.locator(at("typed"))).toBeVisible();
  await expect(page.locator(at("choices"))).toBeHidden();
  const first = (await questionCode(page))!;
  await page.locator(at("typed-input")).fill(first);
  await page.locator(at("typed-input")).press("Enter");
  await expect(page.locator(at("verdict"))).toContainText("Not quite:");
  await expect(page.locator(at("score"))).toHaveText("0");
  await page.locator(at("next")).click();
  const second = (await questionCode(page))!;
  await page.locator(at("typed-input")).fill(`  ${flagName(second, "en")!.toUpperCase()} `);
  await page.locator(at("typed-check")).click();
  await expect(page.locator(at("verdict"))).toContainText("Right:");
  await expect(page.locator(at("score"))).toHaveText("1");
  await expect(page.locator(at("typed-input"))).toBeDisabled();
  await page.locator(at("next")).click();
  const third = (await questionCode(page))!;
  await page.locator(at("typed-input")).fill(flagName(third, "ja")!);
  await page.locator(at("typed-input")).press("Enter");
  await expect(page.locator(at("verdict"))).toContainText("Right:");
  await expect(page.locator(at("score"))).toHaveText("2");
});

test("runs a sixty-second round that goes on at once after each answer and stops when the time is up", async ({ page }) => {
  await page.clock.install({ time: new Date("2026-12-12T09:00:00Z") });
  await page.clock.pauseAt(new Date("2026-12-12T09:00:00.100Z"));
  await open(page, "?lang=en&tab=quiz&mode=country&kind=timed&seed=minute");
  await expect(page.locator(at("progress"))).toHaveText("60 s left");
  await expect(page.locator(at("next"))).toBeHidden();
  const first = await questionCode(page);
  await page.locator(`${at("choices")} button[data-code="${first}"]`).click();
  await expect(page.locator(at("score"))).toHaveText("1");
  await expect(page.locator(at("verdict"))).toContainText("Right:");
  expect(await questionCode(page)).not.toBe(first);
  await page.clock.fastForward(20_000);
  await expect(page.locator(at("progress"))).toHaveText("40 s left");
  await page.clock.fastForward(45_000);
  await expect(page.locator(at("verdict"))).toContainText("Time is up: 1 right out of 1.");
  await expect(page.locator(at("choices"))).toBeHidden();
  await expect(page.locator(at("best"))).toHaveText("1");
  await expect(page.locator(at("next"))).toHaveText("Play again");
  await page.locator(at("next")).click();
  await expect(page.locator(at("progress"))).toHaveText("60 s left");
  await expect(page.locator(at("score"))).toHaveText("0");
});

test("plays with the number keys, and names the kinds in Japanese", async ({ page }) => {
  await open(page, "?lang=ja&tab=quiz&mode=jp&seed=nihongo");
  const code = await questionCode(page);
  const index = (await page.locator(`${at("choices")} button`).evaluateAll((buttons, wanted) => buttons.findIndex((button) => button.dataset.code === wanted), code));
  await page.keyboard.press(String(index + 1));
  await expect(page.locator(at("verdict"))).toContainText("正解");
  await expect(page.locator(`${at("kind")} option`)).toHaveText([
    "旗から名前", "名前から旗", "名前を入力", "60秒", "似た旗", "旗の色", "旗の一部",
    "仲間はずれ", "全部の名前を当てよう", "旗から首都", "旗から大陸", "日付で選ぶ旗", "ペア探し",
  ]);
});

test("accepts names in any order once, folds kana and keeps skipped places in play", async ({ page }) => {
  await open(page, "?lang=ja&tab=quiz&kind=all&mode=jp&seed=all");
  const input = page.locator(at("typed-input"));
  const first = await questionCode(page);
  await page.locator(at("next")).click();
  expect(await questionCode(page)).not.toBe(first);
  for (const [name, verdict] of [
    ["ﾄｳｷｮｳﾄ", "東京都"],
    ["とうきょうと", "その場所はもう答えました。"],
    ["JP-13", "別の名前を試してみてください。"],
  ]) {
    await input.fill(name);
    await input.press("Enter");
    await expect(page.locator(at("verdict"))).toContainText(verdict);
    await expect(page.locator(at("score"))).toHaveText("1");
  }
  await expect(page.locator(at("progress"))).toContainText("47");
  await page.locator(at("mode")).selectOption("country");
  await expect(page.locator(at("progress"))).toContainText("247");
  await input.fill("Ivory Coast");
  await input.press("Enter");
  await expect(page.locator(at("score"))).toHaveText("1");
  await expect(page.locator(at("verdict"))).toContainText("コートジボワール");
  await input.fill("Norway");
  await input.press("Enter");
  await input.fill("Bouvet Island");
  await input.press("Enter");
  await expect(page.locator(at("score"))).toHaveText("3");
  await expect(page.locator("#map-quiz")).toHaveAttribute("href", /chizu\/\?map=world&mode=quiz&lang=ja/);
});

test("accepts Britain and Great Britain but keeps the four constituent names separate", async ({ page }) => {
  await open(page, "?lang=en&tab=quiz&kind=all&seed=britain");
  const input = page.locator(at("typed-input"));
  for (const name of ["England", "Scotland", "Wales", "Northern Ireland"]) {
    await input.fill(name);
    await input.press("Enter");
    await expect(page.locator(at("verdict"))).toHaveText("Try another name.");
  }
  await input.fill("Britain");
  await input.press("Enter");
  await expect(page.locator(at("verdict"))).toContainText("United Kingdom");
  await input.fill("Great Britain");
  await input.press("Enter");
  await expect(page.locator(at("verdict"))).toHaveText("You already named that place.");
  await expect(page.locator(at("score"))).toHaveText("1");
});

test("finishes only after every place has been named and replays the same set", async ({ page }) => {
  await open(page, "?lang=en&tab=quiz&kind=all&mode=jp&seed=every");
  const first = await questionCode(page);
  const input = page.locator(at("typed-input"));
  for (let i = 1; i <= 47; i += 1) {
    const code = `JP-${String(i).padStart(2, "0")}`;
    await input.fill(flagName(code, "ja")!);
    await input.press("Enter");
  }
  await expect(page.locator(at("score"))).toHaveText("47");
  await expect(page.locator(at("best"))).toHaveText("47");
  await expect(input).toBeHidden();
  await expect(page.locator(at("next"))).toHaveText("Play again");
  await page.locator(at("next")).click();
  expect(await questionCode(page)).toBe(first);
  await expect(page.locator(at("score"))).toHaveText("0");
});

test("keeps the same questions across languages and shows the whole fragment after a guess", async ({ page }) => {
  await open(page, "?lang=en&tab=quiz&kind=fragment&seed=pieces");
  const image = page.locator(at("question"));
  const choices = page.locator("#choices button");
  const first = await questionCode(page);
  const order = await choices.evaluateAll((buttons) => buttons.map((one) => one.dataset.code));
  await expect(image).toHaveCSS("clip-path", /inset/);
  await page.keyboard.press("1");
  await expect(image).toHaveCSS("clip-path", "none");
  await expect(page.locator('#choices [data-state="right"]')).toHaveAttribute("data-code", first!);
  await page.goto("/?lang=ja&tab=quiz&kind=fragment&seed=pieces");
  await page.waitForSelector('main[data-ready="true"]');
  expect(await questionCode(page)).toBe(first);
  expect(await choices.evaluateAll((buttons) => buttons.map((one) => one.dataset.code))).toEqual(order);
});

test("uses the measured colours, the continent and the capital for one right answer", async ({ page }) => {
  await open(page, "?lang=en&tab=quiz&seed=places");
  const options = page.locator("#choices button");
  for (const kind of ["colours", "odd", "continent", "capital"]) {
    await page.locator(at("kind")).selectOption(kind);
    await expect(options).toHaveCount(4);
    const codes = await options.evaluateAll((buttons) => buttons.map((one) => one.dataset.code!));
    const answer = (await page.locator("#prompt").getAttribute("data-code"))!;
    expect(new Set(codes).size).toBe(4);
    expect(codes).toContain(answer);
    if (kind === "colours") {
      const shown = await page.locator("#swatches span").evaluateAll((spans) => spans.map((one) => one.dataset.colour));
      const palettes = codes.map((code) => {
        const shares = new Map<string, number>();
        for (const { name, share } of manifest(code)!.colours) shares.set(name, (shares.get(name) ?? 0) + share);
        return [...shares].filter(([, share]) => share >= 0.01).map(([name]) => name).sort();
      });
      expect(shown).toEqual(palettes[codes.indexOf(answer)]);
      expect(palettes.filter((one) => one.join() === shown.join())).toHaveLength(1);
    } else if (kind === "odd") {
      const others = codes.filter((code) => code !== answer).map((code) => country(code)!.continent);
      expect(new Set(others).size).toBe(1);
      expect(others).not.toContain(country(answer)!.continent);
    } else {
      const place = country((await questionCode(page))!)!;
      expect(answer).toBe(kind === "capital" ? place.alpha2 : place.continent);
      expect(new Set(await options.allTextContents()).size).toBe(4);
      if (kind === "capital") await expect(options.nth(codes.indexOf(answer))).toHaveText(place.capital!.en);
    }
    await options.nth(codes.indexOf(answer)).click();
    await expect(page.locator(at("score"))).toHaveText("1");
  }
});

test("lists why the look-alike flags were picked, including the three groups of tricolours", async ({ page }) => {
  await open(page, "?lang=en&tab=quiz&kind=similar&seed=twins");
  const reasons = await page.locator("#choices [data-reason]").evaluateAll((buttons) => buttons.map((one) => JSON.parse(one.dataset.reason!)));
  expect(reasons).toHaveLength(3);
  for (const reason of reasons) expect(reason.colours.length + reason.tags.length).toBeGreaterThan(0);
  const codes = ["RO", "TD", "AD", "ID", "MC", "PL", "IE", "CI", "IT"];
  const groups = await page.evaluate(async (codes) => {
    const path = "/quiz.js";
    const { lookAlikes } = await import(path);
    const source = "/dist/manifest.js";
    const { MANIFEST } = await import(source);
    const records = new Map(MANIFEST.map((one: { code: string }) => [one.code, one]));
    const picks = lookAlikes(codes, records);
    return codes.map((code) => picks.get(code).filter((one: { inFamily: boolean }) => one.inFamily).map((one: { code: string }) => one.code));
  }, codes);
  for (const [index, group] of groups.entries()) {
    const start = index - index % 3;
    const expected = codes.slice(start, start + 3).filter((code) => code !== codes[index]);
    expect(group.sort()).toEqual(expected.sort());
  }
});

test("asks for the flag in use on a recorded date and omits restricted flags", async ({ page }) => {
  await open(page, "?lang=en&tab=quiz&kind=date&seed=history");
  const prompt = page.locator(at("prompt"));
  for (let q = 0; q < 10; q += 1) {
    const place = (await prompt.getAttribute("data-place"))!;
    const date = (await prompt.getAttribute("data-date"))!;
    const right = variantOn(place, date, { role: "in-use" })!;
    expect(right.withheld).toBe(false);
    await expect(prompt).toContainText(date);
    const codes = await page.locator("#choices button").evaluateAll((buttons) => buttons.map((one) => one.dataset.code!));
    expect(codes).toContain(right.module);
    expect(codes).not.toContain("de--swastika-1935");
    expect(new Set(codes).size).toBe(codes.length);
    const files = codes.map((code) => manifest(place)!.variants.find((one) => one.module === code)!.drawing.file);
    expect(new Set(files).size).toBe(files.length);
    expect(files.length).toBeGreaterThanOrEqual(2);
    await page.locator(`#choices button[data-code="${right.module}"]`).click();
    await expect(page.locator(at("score"))).toHaveText(String(q + 1));
    await page.locator(at("next")).click();
  }
});

test("keeps the dated answer when two periods use the same drawing", async ({ page }) => {
  await open(page, "?lang=en&tab=quiz&kind=date&seed=history");
  const questions: { code: string; date: string; answer: string; options: string[] }[] = await page.evaluate(async () => {
    const path = "/quiz.js";
    const { questionsOf } = await import(path);
    const source = "/dist/manifest.js";
    const { manifest } = await import(source);
    const codes = ["DE", "RU", "LY"];
    const records = new Map(codes.map((code) => [code, manifest(code)]));
    return questionsOf("date", codes, records, () => 0, (list: unknown[]) => list);
  });
  expect(questions.map((one) => one.code)).toEqual(["DE", "RU"]);
  expect(questions[0].date).toBe("1871-04-16");
  expect(questions[0].answer).toBe("de--imperial-bwr");
  expect(questions[0].options).toEqual(["de--imperial-bwr", "de--weimar-bkrg", "de"]);
  expect(questions[1].answer).toBe("ru--tricolour-empire");
  expect(questions[1].options).toHaveLength(4);
});
