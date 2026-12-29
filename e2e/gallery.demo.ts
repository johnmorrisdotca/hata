// The gallery: every flag, found by name in either language or by code, narrowed by set and continent, framed
// four ways, and the list and the manifest saved as files. The address keeps the choices.
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

import { expect, test, type Page } from "@playwright/test";

import type { FlagRecord, LeftOutRecord } from "../src/manifest.types.ts";
import { at, open, tap, type } from "./demo.ts";

const { FLAG_CODES } = await import(new URL("../dist/index.js", import.meta.url).href) as typeof import("../src/index.ts");
const { LEFT_OUT, manifest: recordOf } = await import(new URL("../dist/manifest.js", import.meta.url).href) as typeof import("../src/manifest.ts");
const { COLOUR_NAMES, FLAG_TAGS, flagsWith, TAGS } = await import(new URL("../dist/search.js", import.meta.url).href) as typeof import("../src/search.ts");

const shown = (page: Page) => page.locator(`${at("grid")} li:not([hidden])`);

// On a phone the extra filters wait behind one button.
const openFilters = async (page: Page) => {
  const more = page.locator(at("more-filters"));
  if (await more.isVisible()) await more.click();
};

test("shows every flag, each with its name and code, and says how many", async ({ page }) => {
  const errors = await open(page, "?lang=en");
  await expect(shown(page)).toHaveCount(FLAG_CODES.length);
  await expect(page.locator(at("count"))).toHaveText(`${FLAG_CODES.length} of ${FLAG_CODES.length} flags`);
  await expect(page.locator(at("tile-JP"))).toContainText("Japan");
  await expect(page.locator(at("tile-JP"))).toContainText("JP");
  await expect(page.locator(`${at("tile-JP")} img`)).toHaveAttribute("src", "dist/svg/jp.svg");
  expect(errors).toEqual([]);
});

test("filters the gallery by kind and opens the displayed flag in both languages", async ({ page }) => {
  const errors = await open(page, "?lang=en&flagKind=war-ensign");
  const kinds = page.locator(at("flag-kind"));
  await expect(kinds).toHaveValue("war-ensign");
  await expect(page.locator(at("tile-JP"))).toBeVisible();
  await expect(page.locator(at("tile-PE"))).toBeHidden();
  await expect(page.locator(`${at("tile-JP")} img`)).toHaveAttribute("src", "dist/svg/jp--jmsdf-ensign.svg");
  await page.locator(at("tile-JP")).click();
  await expect(page.locator(at("variant-jmsdf-ensign"))).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(at("variant-why"))).toContainText("Warships");
  await page.goto("/?lang=ja&flagKind=civil");
  await expect(page.locator(at("flag-kind"))).toHaveValue("civil");
  await expect(page.locator(at("tile-ES"))).toContainText("紋章のない赤と黄の民間旗");
  await expect(page.locator(`${at("tile-ES")} img`)).toHaveAttribute("src", "dist/svg/es--civil.svg");
  await page.locator(at("flag-kind")).selectOption("all");
  await expect(page.locator(`${at("tile-ES")} img`)).toHaveAttribute("src", "dist/svg/es.svg");
  await expect(page).not.toHaveURL(/flagKind=/);
  expect(errors).toEqual([]);
});

test("National shows country defaults even when they also have a civil use", async ({ page }) => {
  await open(page, "?lang=en&set=jp&flagKind=national");
  await expect(shown(page)).toHaveCount(0);
  await page.locator(at("flag-kind")).selectOption("regional");
  await expect(shown(page)).toHaveCount(47);
  await page.locator(at("set")).selectOption("country");
  await page.locator(at("flag-kind")).selectOption("national");
  await type(page, "search", "Poland");
  await expect(page.locator(at("tile-PL"))).toBeVisible();
});

test("searches all ensign names before choosing a flag for the place", async ({ page }) => {
  await open(page, "?lang=en&flagKind=war-ensign&q=Imperial%20Japanese%20Navy");
  await expect(page.locator(at("tile-JP"))).toBeVisible();
  await expect(page.locator(`${at("tile-JP")} img`)).toHaveAttribute("src", "dist/svg/jp--ijn-ensign.svg");
});

test("finds a flag by its English name, its Japanese name in kanji or kana, or its code", async ({ page }) => {
  await open(page, "?lang=en");
  for (const [text, code] of [["Tokyo", "JP-13"], ["東京", "JP-13"], ["おんたりお", "CA-ON"], ["texas", "US-TX"], ["us-tx", "US-TX"], ["ドイツ", "DE"]]) {
    await type(page, "search", text);
    await expect(page.locator(at(`tile-${code}`)), text).toBeVisible();
    expect(await shown(page).count(), text).toBeLessThan(10);
  }
  await type(page, "search", "Atlantis");
  await expect(shown(page)).toHaveCount(0);
  await expect(page.locator(at("empty"))).toBeVisible();
  await expect(page).toHaveURL(/q=Atlantis/);
});

test("finds designs by their multilingual motif tags", async ({ page }) => {
  await open(page, "?lang=en");
  for (const [text, code] of [["北欧十字", "DK"], ["diagonal stripes", "TZ"]]) {
    await type(page, "search", text);
    await expect(page.locator(at(`tile-${code}`))).toBeVisible();
    await expect(page.locator(at("tile-JP"))).toBeHidden();
  }
});

test("each chip shows the number of flags it would find and selects those flags", async ({ page }, testInfo) => {
  const errors = await open(page, "?lang=en&set=jp");
  await openFilters(page);
  for (const name of [...FLAG_TAGS, ...COLOUR_NAMES]) {
    const feature = FLAG_TAGS.find((tag) => tag === name);
    const colour = COLOUR_NAMES.find((one) => one === name);
    const codes = flagsWith({ within: "JP", features: feature ? [feature] : [], colours: colour ? [colour] : [] });
    const chip = page.locator(at(`${feature ? "features" : "colours"}-${name}`));
    await expect(chip).toContainText(`(${codes.length})`);
    await tap(page, chip, testInfo);
    await expect(chip).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(at("count"))).toHaveText(`${codes.length} of ${FLAG_CODES.length} flags`);
    await expect(shown(page)).toHaveCount(codes.length);
    const visible = await shown(page).locator("button").evaluateAll((buttons) => buttons.map((button) => button.getAttribute("data-code")));
    expect(visible, name).toEqual(codes);
    await tap(page, chip, testInfo);
    await expect(shown(page)).toHaveCount(47);
  }
  expect(errors).toEqual([]);
});

test("combines stars and horizontal stripes and keeps both in the address", async ({ page }, testInfo) => {
  await open(page, "?lang=en&set=country");
  await openFilters(page);
  await tap(page, at("features-stars"), testInfo);
  const stripes = page.locator(at("features-stripes-horizontal"));
  const expected = flagsWith({ within: "countries", features: ["stars", "stripes-horizontal"] });
  await expect(stripes).toHaveText(`Horizontal stripes (${expected.length})`);
  await tap(page, stripes, testInfo);
  await expect(shown(page)).toHaveCount(expected.length);
  await expect(page.locator(at("tile-US"))).toBeVisible();
  await expect(page.locator(at("tile-DE"))).toBeHidden();
  await expect(page.locator(at("tile-BR"))).toBeHidden();
  expect(new URL(page.url()).searchParams.get("features")).toBe("stars,stripes-horizontal");
  await page.reload();
  await page.waitForSelector('main[data-ready="true"]');
  await expect(stripes).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(at("features-stars"))).toHaveAttribute("aria-pressed", "true");
  await expect(shown(page)).toHaveCount(expected.length);
});

test("only red and white keeps Japan and Poland and leaves out the United States", async ({ page }, testInfo) => {
  await open(page, "?lang=en&set=country");
  await openFilters(page);
  await tap(page, at("colours-red"), testInfo);
  await tap(page, at("colours-white"), testInfo);
  await expect(page.locator(at("tile-US"))).toBeVisible();
  await tap(page, at("only"), testInfo);
  await expect(page.locator(at("tile-US"))).toBeHidden();
  for (const code of ["JP", "PL", "CA", "CH"]) await expect(page.locator(at(`tile-${code}`))).toBeVisible();
  const expected = flagsWith({ within: "countries", colours: ["red", "white"], only: true });
  await expect(shown(page)).toHaveCount(expected.length);
  const params = new URL(page.url()).searchParams;
  expect(params.get("colours")).toBe("red,white");
  expect(params.get("only")).toBe("1");
  await page.reload();
  await page.waitForSelector('main[data-ready="true"]');
  await expect(shown(page)).toHaveCount(expected.length);
  await type(page, "search", "Japan");
  await expect(shown(page)).toHaveCount(1);
  await expect(page.locator(at("colours-white"))).toHaveText("White (1)");
});

test("text finds Brazil and Saudi Arabia, and the continent narrows the count", async ({ page }, testInfo) => {
  await open(page, "?lang=ja&set=country");
  for (const tag of TAGS.filter((one) => FLAG_TAGS.some((name) => name === one.id))) {
    await expect(page.locator(at(`features-${tag.id}`))).toContainText(tag.ja);
  }
  await expect(page.locator(at("colours-light-blue"))).toContainText("水色");
  await openFilters(page);
  await tap(page, at("features-text"), testInfo);
  await expect(page.locator(at("tile-BR"))).toBeVisible();
  await expect(page.locator(at("tile-SA"))).toBeVisible();
  await page.locator(at("region")).selectOption("SA");
  await expect(page.locator(at("tile-SA"))).toBeHidden();
  await expect(page.locator(at("tile-BR"))).toBeVisible();
  await expect(page.locator(at("features-text"))).toHaveText(`文字 (${await shown(page).count()})`);
});

test("narrows to a country's regions, or the countries of one continent", async ({ page }) => {
  await open(page, "?lang=en");
  const total = FLAG_CODES.length;
  await page.locator(at("set")).selectOption("jp");
  await expect(shown(page)).toHaveCount(47);
  await expect(page.locator(at("count"))).toHaveText(`47 of ${total} flags`);
  await expect(page.locator(at("region"))).toBeHidden();
  for (const [set, count, one] of [["ca", 13, "CA-ON"], ["us", 57, "US-TX"], ["au", 8, "AU-NSW"], ["gb", 3, "GB-SCT"], ["de", 16, "DE-BY"], ["fr", 17, "FR-20R"], ["ch", 26, "CH-ZH"], ["at", 9, "AT-9"], ["br", 27, "BR-SP"], ["es", 12, "ES-CT"], ["it", 15, "IT-21"], ["nl", 16, "NL-FR"], ["pt", 1, "PT-20"], ["pk", 3, "PK-SD"], ["et", 11, "ET-OR"], ["historical", 52, "SUHH"]] as const) {
    await page.locator(at("set")).selectOption(set);
    await expect(shown(page), set).toHaveCount(count);
    await expect(page.locator(at(`tile-${one}`))).toBeVisible();
    await expect(page).toHaveURL(new RegExp(`set=${set}`));
  }
  await page.locator(at("set")).selectOption("country");
  await expect(shown(page)).toHaveCount(247);
  await page.locator(at("region")).selectOption("EU");
  await expect(page.locator(at("tile-FR"))).toBeVisible();
  await expect(page.locator(at("tile-JP"))).toBeHidden();
  await expect(page).toHaveURL(/set=country/);
  await expect(page).toHaveURL(/region=EU/);
  // The address brings the same view back.
  await page.reload();
  await page.waitForSelector('main[data-ready="true"]');
  await expect(page.locator(at("tile-JP"))).toBeHidden();
  await expect(page.locator(at("tile-FR"))).toBeVisible();
});

test("frames every flag at 4:3, square or round without stretching it, as the package measured, and back", async ({ page }, testInfo) => {
  await open(page, "?lang=en&set=ca");
  const image = page.locator(`${at("tile-CA-ON")} img`);
  for (const [shape, ratio] of [["4:3", 4 / 3], ["1:1", 1], ["round", 1]] as const) {
    await tap(page, `${at("shape")} [data-value="${shape}"]`, testInfo);
    await expect(page.locator(at("grid"))).toHaveAttribute("data-shape", shape);
    const box = await image.boundingBox();
    expect(box!.width / box!.height, shape).toBeCloseTo(ratio, 1);
    const framing = recordOf("CA-ON")!.framings[shape];
    expect(await image.evaluate((node) => getComputedStyle(node).objectFit), shape).toBe(framing.fit === "contain" && framing.method !== "adapted" ? "contain" : "cover");
  }
  expect(await image.evaluate((node) => getComputedStyle(node).borderRadius)).toBe("50%");
  await tap(page, `${at("shape")} [data-value="flag"]`, testInfo);
  const own = await image.boundingBox();
  expect(own!.width / own!.height).toBeCloseTo(2, 1);
  // Canada's square is flag-icons' drawing made for it, never a crop that drops its red bars.
  await page.locator(at("set")).selectOption("country");
  await tap(page, `${at("shape")} [data-value="1:1"]`, testInfo);
  await expect(page.locator(`${at("tile-CA")} img`)).toHaveAttribute("src", "dist/svg/ca.1x1.svg");
});

test("offers the whole flag and a crop of it for every frame, with the crop kept where it was chosen, and back to the best", async ({ page }, testInfo) => {
  await open(page, "?lang=en&set=us");
  await expect(page.locator(at("fit"))).toBeHidden();
  await tap(page, `${at("shape")} [data-value="1:1"]`, testInfo);
  await expect(page.locator(at("fit"))).toBeVisible();
  const texas = page.locator(`${at("tile-US-TX")} img`);
  const style = (name: "objectFit" | "objectPosition") => texas.evaluate((node, property) => getComputedStyle(node)[property], name);
  // Best: Texas's crop, kept at the hoist so that the star and the blue bar show.
  await expect(texas).toHaveAttribute("data-fit", "crop");
  await expect(texas).toHaveAttribute("data-at", "left");
  expect(await style("objectFit")).toBe("cover");
  expect(await style("objectPosition")).toBe("0% 50%");
  // Whole: all of the flag, never cropped.
  await tap(page, `${at("fit")} [data-value="whole"]`, testInfo);
  await expect(texas).toHaveAttribute("data-fit", "contain");
  expect(await style("objectFit")).toBe("contain");
  await expect(page).toHaveURL(/fit=whole/);
  // Cropped: a flag with no crop that keeps it true (Alaska, shown whole by default) is cropped from the centre when asked.
  const alaska = page.locator(`${at("tile-US-AK")} img`);
  await expect(alaska).toHaveAttribute("data-fit", "contain");
  await tap(page, `${at("fit")} [data-value="crop"]`, testInfo);
  await expect(alaska).toHaveAttribute("data-fit", "crop");
  await expect(alaska).toHaveAttribute("data-at", "centre");
  await expect(texas).toHaveAttribute("data-at", "left");
  // And back to the best for each flag.
  await tap(page, `${at("fit")} [data-value="auto"]`, testInfo);
  await expect(alaska).toHaveAttribute("data-fit", "contain");
  await expect(texas).toHaveAttribute("data-fit", "crop");
  await expect(page).not.toHaveURL(/fit=/);
});

test("saves the selected variant's code and names, keeping the place code for its default", async ({ page }, testInfo) => {
  await open(page, "?lang=en&flagKind=civil&q=Spain");
  const [civil] = await Promise.all([page.waitForEvent("download"), tap(page, at("download-list"), testInfo)]);
  expect(readFileSync(await civil.path(), "utf8")).toContain("ES--civil\tPlain red and yellow civil flag\t紋章のない赤と黄の民間旗\tcommons\tPublic domain\tFlag of Spain.svg");
  await page.locator(at("flag-kind")).selectOption("state");
  const [state] = await Promise.all([page.waitForEvent("download"), tap(page, at("download-list"), testInfo)]);
  expect(readFileSync(await state.path(), "utf8")).toContain("ES\tSpain\tスペイン\t");
});

test("saves the list of the flags shown, and the whole manifest", async ({ page }, testInfo) => {
  await open(page, "?lang=en&set=jp");
  const [list] = await Promise.all([page.waitForEvent("download"), tap(page, at("download-list"), testInfo)]);
  expect(list.suggestedFilename()).toBe("hata-flags.txt");
  const lines = readFileSync(await list.path(), "utf8").trim().split("\n");
  expect(lines).toHaveLength(1 + 47);
  expect(lines.find((line) => line.startsWith("JP-13\t"))).toContain("Tokyo\t東京都\tcommons\tPublic domain");
  const [json] = await Promise.all([page.waitForEvent("download"), tap(page, at("download-manifest"), testInfo)]);
  const manifest = JSON.parse(readFileSync(await json.path(), "utf8")) as { flags: FlagRecord[]; leftOut: LeftOutRecord[] };
  expect(manifest.flags).toHaveLength(FLAG_CODES.length);
  expect(manifest.leftOut.map((one) => one.code)).toContain("EH");
});

test("saves the list of the flags shown as a Markdown table and as SQL that loads into a database", async ({ page }, testInfo) => {
  await open(page, "?lang=en&set=jp");
  const [md] = await Promise.all([page.waitForEvent("download"), tap(page, at("download-list-md"), testInfo)]);
  expect(md.suggestedFilename()).toBe("hata-flags.md");
  const table = readFileSync(await md.path(), "utf8").trim().split("\n");
  expect(table).toHaveLength(2 + 47);
  expect(table[0]).toBe("| code | english | japanese | source | licence | file |");
  expect(table.find((line) => line.startsWith("| JP-13 |"))).toContain("| Tokyo | 東京都 | commons | Public domain |");
  const [sql] = await Promise.all([page.waitForEvent("download"), tap(page, at("download-list-sql"), testInfo)]);
  expect(sql.suggestedFilename()).toBe("hata-flags.sql");
  const database = new DatabaseSync(":memory:");
  database.exec(readFileSync(await sql.path(), "utf8"));
  expect(database.prepare('SELECT COUNT(*) AS n FROM "flags"').get()!.n).toBe(47);
  expect(database.prepare('SELECT "japanese" AS name FROM "flags" WHERE "code" = ?').get("JP-13")!.name).toBe("東京都");
  database.close();
});

test("lists the places with no flag, each with its reason", async ({ page }, testInfo) => {
  await open(page, "?lang=en");
  await tap(page, `${at("left-out")} summary`, testInfo);
  await expect(page.locator(`${at("left-out")} li`)).toHaveCount(LEFT_OUT.length);
  await expect(page.locator(at("left-out"))).toContainText("GB-NIR Northern Ireland");
  await expect(page.locator(at("left-out"))).toContainText("EH Western Sahara");
});

test("draws every flag in the gallery at its own proportions, the widest and the tallest too", async ({ page }) => {
  await open(page, "?lang=en");
  const drawn = await page.evaluate(async () => {
    const out = [];
    for (const image of document.querySelectorAll<HTMLImageElement>('[data-testid="grid"] img')) {
      const box = image.getBoundingClientRect();
      if (box.height === 0) continue;
      const own = await fetch(image.src).then((answer) => answer.text()).then((svg) => /viewBox="[-\d.]+ [-\d.]+ ([\d.]+) ([\d.]+)"/.exec(svg)).then((match) => Number(match![1]) / Number(match![2]));
      out.push({ code: image.closest("button")!.dataset.code, drawn: box!.width / box!.height, own });
    }
    return out;
  });
  expect(drawn.length).toBeGreaterThan(0);
  for (const one of drawn) expect(Math.abs(one.drawn - one.own) / one.own, one.code).toBeLessThan(0.04);
});
