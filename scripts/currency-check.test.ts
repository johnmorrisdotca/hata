import { describe, expect, it } from "vitest";

import { compareFiles, currentOf, inceptionOf } from "./currency-check";
import { factsOf } from "./facts";
import { flagItems, flagQuery } from "./flag-claims";

const saved = { file: "Old_name.svg", page: "https://example.org/flag", uploaded: "2024-03-01T10:00:00Z", sha1: "saved" };
const original = { timestamp: saved.uploaded, sha1: saved.sha1 };

describe("the Commons history check", () => {
  it("distinguishes a normalized title, a move and a missing page", () => {
    const normalized = [{ from: "File:Old_name.svg", to: "File:Old name.svg" }];
    const pages = [{ title: "File:Old name.svg", imageinfo: [original] }];
    expect(compareFiles([saved], [{ normalized, pages }])[0]).toMatchObject({ renamed: null, missing: false, newest: null });
    const redirects = [{ from: "File:Old name.svg", to: "File:New.svg" }];
    const moved = [{ title: "File:New.svg", imageinfo: [original] }];
    expect(compareFiles([saved], [{ normalized, redirects, pages: moved }])[0]).toMatchObject({ renamed: "New.svg", missing: false, newest: null });
    expect(compareFiles([saved], [{ normalized, pages: [{ title: "File:Old name.svg", missing: true }] }])[0]?.missing).toBe(true);
    expect(() => compareFiles([saved], [{ pages: [] }])).toThrow(/omitted/);
  });

  it("finds a replacement even when a later upload restored the old bytes", () => {
    const restored = { sha1: saved.sha1, timestamp: "2024-03-01T12:00:00Z" };
    const changed = { sha1: "new", timestamp: "2024-03-01T11:00:00Z" };
    const page = (imageinfo: typeof original[]) => ({ pages: [{ title: "File:Old_name.svg", imageinfo }] });
    expect(compareFiles([saved], [page([restored]), page([changed, original])])[0]?.newest).toBe(restored.timestamp);
    expect(compareFiles([saved], [page([{ ...original, sha1: "new" }])])[0]?.newest).toBe(original.timestamp);
  });
});

describe("the Wikidata check", () => {
  it("uses the flag's own claims only when the flag and date are unambiguous", () => {
    const item = { flag: "Q1", depicts: [], inception: ["2020-04"], designers: ["A"] };
    const facts = factsOf("XX", saved.page, undefined, [], [], [item]);
    expect(facts).toMatchObject({
      adopted: "2020", designer: "A",
      sources: { adopted: "https://www.wikidata.org/wiki/Q1#P571", designer: "https://www.wikidata.org/wiki/Q1#P287" },
    });
    expect(factsOf("XX", saved.page, undefined, [], [], [item, { ...item, flag: "Q2" }])).toMatchObject({ adopted: null, designer: null });
    expect(factsOf("XX", saved.page, undefined, [], [], [{ ...item, inception: ["2020", "2021"] }]).adopted).toBeNull();
  });

  it("compares the preferred open image and its start date", () => {
    const preferred = { file: "Flag.svg", rank: "preferred" as const, start: "2024-03-01" };
    expect(currentOf([preferred, preferred, { file: "Other.svg", rank: "normal" }, { ...preferred, end: "2020" }])).toEqual(["Flag.svg (2024-03-01)"]);
    expect(currentOf([{ ...preferred, start: "2024-03-02" }])).not.toEqual(currentOf([preferred]));
    expect(currentOf([{ file: "New.svg", rank: "normal" }])).toEqual(["New.svg"]);
  });

  it("reads inception on the flag item and keeps its precision and distinct designers", () => {
    const query = flagQuery(["Q16"], true);
    expect(query).toContain("?place wdt:P163 ?flag");
    expect(query).toContain("?flag p:P571");
    expect(query).toContain("?flag wdt:P287");
    expect(flagQuery(["Q16"], false)).not.toContain("P287");
    const row = {
      place: { value: "wd/Q16" }, flag: { value: "wd/Q1" }, time: { value: "1965-02-15T00:00:00Z" },
      precision: { value: "11" }, designerLabel: { value: "A" },
    };
    const items = flagItems([row, row, { ...row, designerLabel: { value: "B" }, precision: { value: "9" } }]).Q16!;
    expect(items[0]?.designers).toEqual(["A", "B"]);
    expect(inceptionOf(items)).toEqual(["Q1 1965, 1965-02-15"]);
    expect(inceptionOf([{ flag: "Q1", depicts: [] }])).toBeNull();
    expect(inceptionOf([{ flag: "Q1", depicts: [], inception: [] }])).toEqual(["Q1 no date"]);
  });
});
