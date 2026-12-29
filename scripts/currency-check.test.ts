import { describe, expect, it } from "vitest";

import { compareFiles, currentOf, inceptionOf, savedInception } from "./currency-check";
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
    expect(compareFiles([saved], [{ normalized, pages: [{ title: "File:Old name.svg", missing: true }] }])[0]).toMatchObject({ missing: true, needsLatest: false });
    expect(() => compareFiles([saved], [{ pages: [] }])).toThrow(/omitted/);
  });

  it("follows a chain to its last title and stops on a cycle", () => {
    const first = { from: "File:Old_name.svg", to: "File:Middle.svg" };
    const last = { from: first.to, to: "File:New.svg" };
    const pages = [{ title: last.to, imageinfo: [original] }];
    expect(compareFiles([saved], [{ redirects: [first, last], pages }])[0]).toMatchObject({ renamed: "New.svg", missing: false });
    const back = { from: first.to, to: first.from };
    expect(() => compareFiles([saved], [{ redirects: [first, back], pages: [] }])).toThrow(/cycle/);
  });

  it("checks the surviving upload when the saved revision was deleted", () => {
    const title = "File:Old_name.svg";
    const history = [{ pages: [{ title, imageinfo: [] }] }];
    expect(compareFiles([saved], history)[0]?.needsLatest).toBe(true);
    const older = { sha1: "older", timestamp: "2024-02-01T10:00:00Z" };
    const latest = { pages: [{ title, imageinfo: [older] }] };
    expect(compareFiles([saved], [...history, latest])[0]).toMatchObject({ missing: false, needsLatest: false, newest: older.timestamp });
  });

  it("finds a replacement even when a later upload restored the old bytes", () => {
    const restored = { sha1: saved.sha1, timestamp: "2024-03-01T12:00:00Z" };
    const changed = { sha1: "new", timestamp: "2024-03-01T11:00:00Z" };
    const page = (imageinfo: typeof original[]) => ({ pages: [{ title: "File:Old_name.svg", imageinfo }] });
    expect(compareFiles([saved], [page([restored]), page([changed, original])])[0]).toMatchObject({ newest: restored.timestamp, uploads: [restored, changed] });
    expect(compareFiles([saved], [page([{ ...original, sha1: "new" }])])[0]?.newest).toBe(original.timestamp);
  });
});

describe("the Wikidata check", () => {
  it("uses a single flag's designer and keeps inception separate from adoption", () => {
    const item = { flag: "Q1", depicts: [], inception: ["2020-04"], designers: ["A"] };
    const facts = factsOf("XX", saved.page, undefined, [], [], [item]);
    expect(facts).toMatchObject({
      adopted: null, designer: "A",
      sources: { adopted: null, designer: "https://www.wikidata.org/wiki/Q1#P287" },
    });
    expect(factsOf("XX", saved.page, undefined, [], [], [item, { ...item, flag: "Q2" }])).toMatchObject({ adopted: null, designer: null });
    expect(factsOf("XX", saved.page, undefined, [], [], [{ ...item, inception: ["2020-04-01"] }]).adopted).toBeNull();
  });

  it("distinguishes a queried place with no flag item from an unqueried place", () => {
    const flags = { Q16: [{ flag: "Q1", depicts: [], inception: ["1965"] }] };
    const snapshot = { places: ["Q16", "Q17"], flags };
    expect(savedInception(snapshot, "Q16")).toEqual(["Q1 1965"]);
    expect(savedInception(snapshot, "Q17")).toEqual([]);
    expect(savedInception(snapshot, "Q51")).toBeNull();
    expect(savedInception({ flags }, "Q17")).toBeNull();
    expect(savedInception({ flags: { Q16: [{ flag: "Q1", depicts: [] }] } }, "Q16")).toBeNull();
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
