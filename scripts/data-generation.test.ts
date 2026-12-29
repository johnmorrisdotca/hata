import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { setCandidates, setNamed } from "./candidates.ts";
import { documentExamples } from "./data-docs.ts";
import { classify, restrictionsOf } from "./licence.ts";
import { optimiseFlag } from "./optimise.ts";
import { select, selectPlace, type FlagStatement, type WikidataItem } from "./select.ts";
import { readManifest, readSource, recordFile } from "./sources.ts";
import { tagsOfPicture } from "./tag-data.ts";

const statement = (file: string, rank: FlagStatement["rank"] = "normal"): FlagStatement => ({ file, rank });
const item = (id: string, flags: FlagStatement[], ended = false): WikidataItem => ({ id, label: id, flags, ended });

describe("choosing a flag from the Wikidata snapshot", () => {
  it("drops ended items and statements and keeps lower-ranked files for review", () => {
    const items = [
      item("Q1", [statement("dissolved.svg")], true),
      item("Q2", [
        { ...statement("old.svg", "preferred"), end: "2000-01-01" },
        statement("service.svg"),
        statement("current.svg", "preferred"),
        statement("current.svg", "preferred"),
      ]),
    ];
    expect(select("ZZ", items)).toEqual({ code: "ZZ", file: "current.svg", item: "Q2", rule: "preferred", others: ["service.svg"] });
    expect(select("ZZ", [item("Q1", [{ ...statement("old.svg"), end: "2000-01-01" }])])).toMatchObject({ file: null, item: "Q1", reason: expect.stringContaining("no current flag image") });
    expect(select("ZZ", [items[0]])).toMatchObject({ file: null, item: null, reason: expect.stringContaining("no current item") });
  });

  it("refuses competing current items and drawings until a choice is recorded", () => {
    expect(() => select("ZZ", [item("Q1", []), item("Q2", [])])).toThrow(/name one in ITEM/);
    expect(() => select("AQ", [item("Q1", []), item("Q2", [])])).toThrow(/Q51.*not one of its current items/);
    expect(select("AQ", [item("Q1", []), item("Q51", [statement("preferred.svg")])])).toMatchObject({ item: "Q51", rule: "only", file: "preferred.svg" });
    expect(() => select("ZZ", [item("Q1", [statement("first.svg"), statement("second.svg")])])).toThrow(/name one in CHOSEN/);
    expect(() => select("GP", [item("Q1", [statement("changed.svg")])])).toThrow(/not one of its flag statements/);
  });

  it("distinguishes a region outside the saved query from a query that returned no item", () => {
    const snapshot = {
      countries: {},
      subdivisions: { "RU-TA": [item("Q1", [statement("flag.svg")])] },
      historical: {},
      queries: { subdivisions: 'VALUES ?code { "RU-TA" "RU-BA" }' },
    };
    expect(selectPlace("RU-CE", snapshot)).toMatchObject({ file: null, reason: expect.stringContaining("still need checking") });
    expect(selectPlace("RU-BA", snapshot)).toMatchObject({ file: null, reason: expect.stringContaining("no current item") });
    expect(selectPlace("RU-TA", snapshot)).toMatchObject({ file: "flag.svg", rule: "only" });
  });

  it("uses the country drawing for a subdivision alias, preserving the requested code", () => {
    const france = "Flag of France.svg";
    const local = "local.svg";
    const snapshot = {
      countries: { GP: [item("Q1", [statement(france, "preferred"), statement(local, "preferred")])] },
      subdivisions: { "FR-971": [item("Q2", [statement("ignored.svg")])] },
      historical: {},
    };
    expect(selectPlace("FR-971", snapshot)).toMatchObject({ code: "FR-971", rule: "chosen", file: france, item: "Q1", others: [local] });
    expect(selectPlace("FR-971", { ...snapshot, countries: {} })).toMatchObject({ code: "FR-971", file: null });
  });

  it("keeps a historical flag with an ended statement and detects a missing item or drawing", () => {
    const specFile = "Flag of the Soviet Union.svg";
    const snapshot = { countries: {}, subdivisions: {}, historical: { SUHH: [item("Q15180", [{ ...statement(specFile), end: "1991-12-26" }, statement("other.svg")], true)] } };
    expect(selectPlace("SUHH", snapshot)).toMatchObject({ code: "SUHH", rule: "named", file: specFile, others: ["other.svg"] });
    expect(() => selectPlace("SUHH", { ...snapshot, historical: {} })).toThrow(/has no item Q15180/);
    expect(() => selectPlace("SUHH", { ...snapshot, historical: { SUHH: [item("Q15180", [])] } })).toThrow(/not one of Q15180's flag images/);
  });
});

describe("licences and pinned inputs", () => {
  it.each([
    [{ License: " PD-author " }, "public-domain"],
    [{ LicenseShortName: "Public domain" }, "public-domain"],
    [{ LicenseShortName: "CC0 1.0" }, "cc0"],
    [{ License: "cc-by-4.0", LicenseUrl: "https://creativecommons.org/licenses/by/4.0/" }, "cc-by"],
  ])("accepts %j under the recorded licence", (metadata, kind) => {
    expect(classify(metadata as Record<string, string>, [])).toMatchObject({ shipped: true, kind, url: "LicenseUrl" in metadata ? metadata.LicenseUrl : null });
  });

  it("keeps a public-domain template for review when the lead licence requires share-alike", () => {
    expect(classify({ License: "cc-by-sa-4.0" }, ["Template:PD-Layout"])).toEqual({ shipped: false, kind: "cc-by-sa", name: "cc-by-sa-4.0", url: null, publicDomainTemplate: true });
    expect(classify({ License: "GFDL-1.2" }, [])).toMatchObject({ shipped: false, kind: "gfdl" });
    expect(classify({}, [])).toMatchObject({ shipped: false, kind: "other", name: "not stated" });
    expect(restrictionsOf({ Restrictions: " insignia |, trademark , " })).toEqual(["insignia", "trademark"]);
  });

  it("refuses an unrecorded input or a checksum mismatch and replaces a record by path", () => {
    const manifest = readManifest();
    const [entry] = manifest.files;
    expect(readSource(manifest, entry.path).entry).toBe(entry);
    const replaced = { ...entry, sha256: "0".repeat(64) };
    const changed = recordFile(manifest, replaced);
    expect(changed.files.filter(({ path }) => path === entry.path)).toEqual([replaced]);
    expect(manifest.files[0]).toBe(entry);
    expect(() => readSource(changed, entry.path)).toThrow(/has SHA-256.*sources.json records/);
    expect(() => readSource({ files: [] }, entry.path)).toThrow(/is not in data-sources\/sources.json/);
  });

  it("reads available drawings from the pinned flag sets with their real proportions", () => {
    const candidates = setCandidates("JP");
    expect(candidates.map(({ source, aspect, round }) => [source, aspect, round])).toEqual([
      ["flag-icons", 4 / 3, false], ["flag-icons", 1, false],
      ["country-flag-icons", 3 / 2, false], ["country-flag-icons", 1, false],
      ["circle-flags", 1, true],
    ]);
    for (const { source, text, file, page } of candidates) {
      expect(text).toContain("<svg");
      expect(page).toBe(`https://cdn.jsdelivr.net/npm/${source}@${setNamed(source).version}/${file}`);
    }
    expect(setCandidates("ZZ-ZZZ")).toEqual([]);
    expect(() => setNamed("unknown")).toThrow(/not one of the flag sets/);
  });
});

describe("generated drawings and tags", () => {
  it("builds a scalable viewBox from pixel dimensions and keeps text as text", () => {
    const input = '<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="12"><text x="1" y="9">A</text></svg>';
    const result = optimiseFlag(input, "ZZ", { precision: 4, keepPaths: true });
    expect(result).toMatchObject({ width: 24, height: 12, precision: 4, notes: [expect.stringContaining("text drawn with a font")] });
    expect(result.svg).toMatch(/^<svg[^>]*viewBox="0 0 24 12"[^>]*><text/);
    expect(result.svg).not.toMatch(/\bwidth=|\bheight=/);
    expect(() => optimiseFlag('<svg width="100%" height="12"/>', "ZZ")).toThrow(/no viewBox/);
  });

  it("keeps the declared ratio of a stretched drawing, including an offset viewBox", () => {
    const input = '<svg xmlns="http://www.w3.org/2000/svg" width="30" height="10" viewBox="2 3 10 10" preserveAspectRatio="none"><path fill="red" d="M2 3h10v10H2z"/></svg>';
    const stretched = optimiseFlag(input, "ZZ");
    expect(stretched).toMatchObject({ width: 30, height: 10 });
    expect(stretched.svg).toContain('d="M0 0h30v10H0z"');
    expect(stretched.svg).not.toContain("preserveAspectRatio");
    expect(optimiseFlag(input, "ZZ", { ratio: [2, 1] })).toMatchObject({ width: 20, height: 10 });
  });

  it("suggests horizontal stripes when strokes span the flag under a canton", () => {
    const svg = '<svg viewBox="0 0 100 60"><path stroke="white" d="M0 5h100m0 10H0m0 10h100"/></svg>';
    const about = { item: null, file: "", colours: 3, svg };
    expect(tagsOfPicture("US", about)).toContainEqual({ tag: "stripes-horizontal", source: "unreviewed", from: "repeated full-width strokes in the drawing" });
    expect(tagsOfPicture("US", { ...about, svg: svg.replace('stroke="white"', 'stroke="none"') })).toEqual([]);
    expect(tagsOfPicture("US", { ...about, svg: svg.replace("stroke=", "data-stroke=") })).toEqual([]);
    expect(tagsOfPicture("US", { ...about, svg: svg.replaceAll("h100", "h50") })).toEqual([]);
  });

  it("takes band direction from the committed measurements and leaves unmeasured drawings untagged", () => {
    const about = { item: null, file: "", colours: 3 };
    expect(tagsOfPicture("NL", about)).toEqual([
      { tag: "plain", source: "computed", from: "the whole flag is three bands across, with nothing on them" },
      { tag: "stripes-horizontal", source: "computed", from: "the whole flag is three bands across" },
    ]);
    expect(tagsOfPicture("FR", about)).toContainEqual({ tag: "stripes-vertical", source: "computed", from: "the whole flag is three bands down" });
    expect(tagsOfPicture("ZZ--unmeasured", about)).toBeUndefined();
  });
});

describe("generated usage examples", () => {
  it("logs a Node result and marks a browser example with a typed DOM setup", () => {
    const source = [
      "/**", " * @example", " * ```ts", ' * const code = "JP";', " * code.toLowerCase();", " * ```", " * @example",
      " * ```ts", ' * import japan from "@johnmorrisdotca/hata/flags/jp";', " * element.innerHTML = japan;", " * ```", " */",
    ].join("\n");
    const documented = documentExamples(source, "example.ts");
    expect(documented).toContain("console.log(code.toLowerCase());");
    expect(documented).toContain("```ts no-run");
    expect(documented).toContain('const host=document.createElement("div");');
    expect(documented).toContain("host.innerHTML = japan;");
    expect(documentExamples(documented, "example.ts")).toBe(documented);
  });

  it("preserves the drawing module's generated named-export example on another run", () => {
    const path = "src/flags/jp.ts";
    const documented = readFileSync(path, "utf8");
    expect(documented).toContain('import { svg } from "@johnmorrisdotca/hata/flags/jp";');
    expect(documentExamples(documented, path)).toBe(documented);
  });
});
