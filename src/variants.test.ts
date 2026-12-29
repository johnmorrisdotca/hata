// A place's other flags in real use: Afghanistan's two, Bavaria's two, Northern Ireland's two and no default, the French
// territories' local flags. Each has a status, dates and a reason, and its own module and drawing.
import { describe, expect, it } from "vitest";

import { VARIANT_ALIASES, VARIANTS } from "../scripts/data-config";
import afghanistanTaliban from "./flags/af--de-facto";
import afghanistan from "./flags/af";
import britain from "./flags/gb";
import { aspectOf } from "./index";
import { flag } from "./load";
import { leftOut, manifest, MANIFEST, LEFT_OUT, variantOn, variantsOf } from "./manifest";
import { coloursOf, tagsOf } from "./search";

describe("variantsOf", () => {
  it.each([
    ["HN", "2026-01-24", "2026-01-25", "dark-blue"],
    ["KG", "2023-12-25", "2023-12-26", "straight-rays"],
    ["US-MS", "2021-01-10", "2021-01-11", "magnolia"],
    ["US-UT", "2024-03-08", "2024-03-09", "beehive"],
  ])("uses the new drawing for %s from the first day it applied", async (code, before, from, id) => {
    expect(variantOn(code, before)).toBeNull();
    expect(variantOn(code, from)?.id).toBe(id);
    expect(await flag(code, { date: before })).toBeNull();
    expect(await flag(code, { date: from })).toBe(await flag(code));
    expect(manifest(code)?.facts.changes.some((event) => event.date === from)).toBe(true);
  });

  it("keeps the two dark blue periods of Honduras apart", async () => {
    expect(variantsOf("HN").map((one) => one.id)).toEqual(["dark-blue-1949", "dark-blue"]);
    expect(variantOn("HN", "2022-01-26")?.id).toBe("dark-blue-1949");
    expect(await flag("HN", { date: "2022-01-26" })).toBe(await flag("HN"));
    expect(await flag("HN", { date: "2022-01-27" })).toBeNull();
    expect(await flag("HN", { date: "2023-01-01" })).toBeNull();
  });

  it("lists Afghanistan's two flags, the Republic's tricolour the default and the Taliban's the de-facto one", () => {
    const list = variantsOf("AF");
    expect(list.map((one) => [one.id, one.status, one.default])).toEqual([["republic", "official", true], ["de-facto", "de-facto", false]]);
    expect(list[1]).toMatchObject({ from: "2021-08-15", until: null, module: "af--de-facto", name: "The Taliban's flag" });
    expect(manifest("AF")).toMatchObject({ disputed: true, defaultVariant: "republic" });
    expect(list[1]!.nameJa).not.toBe("");
    expect(list[1]!.why.length).toBeGreaterThan(40);
    expect(list[1]!.source).toMatch(/^https:\/\//);
  });

  it("shares variants across codes and lists a single flag when it has a dated entry", () => {
    expect(variantsOf("KG").map((one) => one.id)).toEqual(["straight-rays"]);
    expect(variantsOf("fr-971")).toEqual(variantsOf("GP"));
    expect(variantsOf("GP").map((one) => one.id)).toEqual(["france", "local"]);
    expect(variantsOf("AO")).toEqual([]);
    expect(variantsOf("XX")).toEqual([]);
    expect(manifest("AO")).toMatchObject({ disputed: false, defaultVariant: null, variants: [] });
    expect(() => variantsOf(1 as unknown as string)).toThrow(TypeError);
  });

  it("gives Martinique its own flag, official since 2023-02-02, by either code, and France's as the other", async () => {
    const list = variantsOf("MQ");
    expect(list.map((one) => [one.id, one.status, one.default])).toEqual([["martinique", "official", true], ["france", "official", false]]);
    expect(list[0]).toMatchObject({ from: "2023-02-02", until: null, module: "mq" });
    expect(list[0]!.drawing.file).toBe("Flag-of-Martinique.svg");
    expect(list[1]).toMatchObject({ from: null, until: null, module: "mq--france" });
    expect(variantsOf("FR-972")).toEqual(list);
    expect(manifest("MQ")).toMatchObject({ file: "Flag-of-Martinique.svg", defaultVariant: "martinique", sameAs: null });
    expect(manifest("FR-972")).toMatchObject({ file: "Flag-of-Martinique.svg", sameAs: "MQ" });
    expect(await flag("MQ")).not.toBe(await flag("FR"));
    expect(await flag("FR-972")).toBe(await flag("MQ"));
    expect(await flag("MQ", { variant: "france" })).toBe(await flag("FR"));
    expect(variantOn("MQ", "2023-02-02")?.id).toBe("martinique");
    expect(variantOn("MQ", "2023-02-01")).toBeNull();
  });

  it("still takes Martinique's old `local` variant and /flags/mq--local, deprecated aliases of its own flag until 2.0, and lists neither", async () => {
    const own = await flag("MQ");
    expect(await flag("MQ", { variant: "local" })).toBe(own);
    expect(await flag("FR-972", { variant: "local" })).toBe(own);
    expect(await flag("MQ", { variant: "local", shape: "1:1" })).toBe(await flag("MQ", { variant: "martinique", shape: "1:1" }));
    const old = await import("./flags/mq--local");
    const current = await import("./flags/mq");
    expect(old.default).toBe(current.default);
    expect(old.svg).toBe(current.svg);
    expect(coloursOf("MQ", { variant: "local" })).toEqual(coloursOf("MQ"));
    expect(tagsOf("MQ", { variant: "local" })).toEqual(tagsOf("MQ"));
    expect(variantsOf("MQ").map((one) => one.id)).not.toContain("local");
    expect(VARIANT_ALIASES["MQ local"]).toMatchObject({ to: "martinique", since: "1.12.0" });
  });

  it("gives Northern Ireland no default flag and two to ask for, the Ulster Banner as history", () => {
    const list = variantsOf("GB-NIR");
    expect(list.map((one) => [one.id, one.status, one.default])).toEqual([["union-flag", "official", false], ["ulster-banner", "historical", false]]);
    expect(list[1]).toMatchObject({ from: "1953", until: "1972" });
    expect(leftOut("GB-NIR")).toMatchObject({ disputed: true, defaultVariant: null });
  });

  it("gives Western Sahara and Antarctica no default and a flag to ask for, each claimant's and each proposal, none chosen for the place", async () => {
    expect(variantsOf("EH").map((one) => [one.id, one.status, one.default])).toEqual([["sadr", "de-facto", false], ["morocco", "de-facto", false]]);
    expect(leftOut("EH")).toMatchObject({ disputed: true, defaultVariant: null });
    expect(await flag("EH")).toBeNull();
    expect(await flag("EH", { variant: "sadr" })).toContain("<svg");
    expect(await flag("EH", { variant: "morocco" })).toBe(await flag("MA"));
    expect(variantsOf("AQ").map((one) => [one.id, one.status, one.default])).toEqual([["bartram", "proposed", false], ["true-south", "proposed", false]]);
    expect(leftOut("AQ")).toMatchObject({ disputed: false, defaultVariant: null });
    expect(await flag("AQ")).toBeNull();
    for (const id of ["bartram", "true-south"]) expect(await flag("AQ", { variant: id }), id).toContain("<svg");
  });

  it("draws the Netherlands' flag for the Caribbean Netherlands, and Bonaire's own as a variant", async () => {
    expect(variantsOf("BQ").map((one) => [one.id, one.status, one.default])).toEqual([["netherlands", "official", true], ["bonaire", "local", false]]);
    expect(await flag("BQ")).toBe(await flag("NL"));
    expect(await flag("BQ", { variant: "bonaire" })).not.toBe(await flag("NL"));
    expect(await flag("BQ", { variant: "saba" })).toBeNull();
    expect(leftOut("BQ")).toBeNull();
  });

  it("offers Bavaria's two flags of equal standing and Syria's before and after 2024-12-08", () => {
    expect(variantsOf("DE-BY").map((one) => [one.id, one.status])).toEqual([["lozenges", "official"], ["stripes", "official"]]);
    expect(variantsOf("DE-BY").map((one) => one.kind)).toEqual(["regional", "regional"]);
    expect(variantsOf("SY").map((one) => [one.id, one.status, one.until])).toEqual([["2025", "official", null], ["assad-era", "historical", "2024-12-08"]]);
  });

  it("follows the data: every variant has a status, a reason, a source, a Japanese name and a shipped drawing, and at most one is the default", () => {
    for (const [code, set] of Object.entries(VARIANTS)) {
      const list = variantsOf(code, { allowRestricted: true });
      expect(list.map((one) => one.id), code).toEqual(set.variants.filter((one) => list.some((shown) => shown.id === one.id)).map((one) => one.id));
      expect(list.length, code).toBe(set.variants.length);
      expect(list.filter((one) => one.default).length, code).toBe(set.default === null ? 0 : 1);
      for (const one of list) {
        expect(["official", "de-facto", "historical", "local", "proposed", "documented"], `${code} ${one.id}`).toContain(one.status);
        expect(one.why.length, `${code} ${one.id}`).toBeGreaterThan(40);
        expect(one.source, `${code} ${one.id}`).toMatch(/^https:\/\//);
        expect(["official", "reference", "encyclopedia"], `${code} ${one.id}`).toContain(one.sourceKind);
        expect(one.nameJa, `${code} ${one.id}`).not.toBe("");
        expect(one.whyJa, `${code} ${one.id}`).toMatch(/[぀-ヿ一-鿿]/);
        expect(one.roleNoteJa === null, `${code} ${one.id}`).toBe(one.roleNote === null);
        if (one.roleNoteJa !== null) expect(one.roleNoteJa, `${code} ${one.id}`).toMatch(/[぀-ヿ一-鿿]/);
        expect(one.drawing.licence.kind, `${code} ${one.id}`).toMatch(/^(public-domain|cc0|cc-by|accepted|mit)$/);
        expect(one.drawing.page, `${code} ${one.id}`).toMatch(/^https:\/\//);
      }
    }
    for (const record of [...MANIFEST, ...LEFT_OUT]) expect(record.defaultVariant === null ? record.variants.every((one) => !one.default) : record.variants.find((one) => one.default)?.id).toBe(record.defaultVariant ?? true);
  });
});

describe("flag kinds", () => {
  it("lists the naval ensigns with their sources and keeps them out of the national timeline", async () => {
    for (const code of ["AU", "BE", "DE", "DK", "FI", "GB", "GR", "IN", "JP", "NZ", "PL"]) {
      const ensigns = variantsOf(code).filter((one) => one.kind === "war-ensign");
      expect(ensigns.length, code).toBeGreaterThan(0);
      for (const one of ensigns) {
        expect(one).toMatchObject({ default: false, usage: "warships", roles: [], status: "documented" });
        expect(one.drawing.author, one.id).toBeTruthy();
        expect(await flag(code, { variant: one.id })).toContain(`data-hata="${one.module}"`);
      }
    }
  });

  it("keeps the flags of a navy alongside the national flag with their own dates and sources", async () => {
    const ensigns = variantsOf("JP").filter((one) => one.kind === "war-ensign");
    expect(ensigns).toMatchObject([
      { id: "jmsdf-ensign", from: "1954-06-30", until: null, usage: "warships", roles: [], sourceKind: "encyclopedia" },
      { id: "ijn-ensign", from: "1889-10-07", until: "1945", usage: "warships", roles: [], sourceKind: "encyclopedia" },
    ]);
    expect(ensigns[1]!.why).toContain("geometry");
    expect(variantOn("JP", "1960")).toMatchObject({ id: "hinomaru-1870", kind: "merchant", usage: "merchant-ships" });
    expect(variantOn("JP", "2026")?.id).toBe("hinomaru");
    expect(await flag("JP", { variant: "jmsdf-ensign" })).toContain('data-hata="jp--jmsdf-ensign"');
    expect(await flag("JP")).toBe(await flag("JP", { variant: "hinomaru" }));
    expect(await flag("GB", { variant: "white-ensign" })).toContain('data-hata="gb--white-ensign"');
    expect(await flag("GB")).toBe(britain);
  });

  it("keeps the Spanish civil bands and the state flag's arms in separate drawings", async () => {
    const [civil] = variantsOf("ES").filter((one) => one.kind === "civil");
    expect(civil).toMatchObject({ id: "civil", usage: "public", sourceKind: "official", roles: [], drawing: { file: "Flag of Spain.svg", licence: { kind: "public-domain" } } });
    const plain = (await flag("ES", { variant: "civil" }))!;
    expect(plain).toContain('data-hata="es--civil"');
    expect(aspectOf(plain)).toBeCloseTo(1.5);
    expect(plain).toContain('viewBox="0 0 750 500"');
    expect(plain).toContain('<path fill="#ad1519" d="M0 0h750v500H0z"/>');
    expect(plain).toContain('<path fill="#fabd00" d="M0 125h750v250H0z"/>');
    expect(plain.length).toBeLessThan(500);
    expect(variantOn("ES", "2026")).toMatchObject({ id: "current", kind: "state" });
    const state = await flag("ES");
    expect(state).toContain('fill="#b50027" d="M249.8 223');
    expect(state).toBe(await flag("ES", { variant: "current" }));
  });

  it("keeps a war flag distinct from a naval ensign and leaves unknown national dates open", async () => {
    expect(variantsOf("PE")).toMatchObject([{ default: true, kind: "national" }, { kind: "war-flag", usage: "armed-forces" }]);
    expect(variantsOf("FI")[1]).toMatchObject({ kind: "war-ensign", usage: "warships", drawing: { source: "commons", file: "Naval Ensign of Finland.svg" } });
    expect(variantOn("FI", "2026")).toBeNull();
    expect(await flag("FI", { variant: "naval-ensign" })).toContain('data-hata="fi--naval-ensign"');
    expect(variantsOf("XAH")[0]?.kind).toBe("merchant");
  });
});

describe("flag(code, { variant })", () => {
  it("gives the default when no variant is asked for, or the default's own id, and the other variant's drawing when it is", async () => {
    expect(await flag("AF")).toBe(afghanistan);
    expect(await flag("AF", { variant: "republic" })).toBe(afghanistan);
    expect(await flag("AF", { variant: "de-facto" })).toBe(afghanistanTaliban);
    expect(afghanistanTaliban).not.toBe(afghanistan);
    expect(afghanistanTaliban).toContain('data-hata="af--de-facto"');
  });

  it("gives null for a variant the place does not have, and for a place with no default flag until one is asked for", async () => {
    expect(await flag("AF", { variant: "nothing" })).toBeNull();
    expect(await flag("JP", { variant: "de-facto" })).toBeNull();
    expect(await flag("GB-NIR")).toBeNull();
    expect(await flag("GB-NIR", { variant: "union-flag" })).toBe(britain);
    expect(await flag("GB-NIR", { variant: "ulster-banner" })).toContain("<svg");
    expect(() => flag("AF", { variant: 1 as unknown as string })).toThrow(TypeError);
  });

  it("frames a variant like any flag, at its own proportions and never as another flag's", async () => {
    const square = (await flag("AF", { variant: "de-facto", shape: "1:1" }))!;
    expect(aspectOf(square)).toBe(1);
    expect(square).toContain("<svg");
    expect(aspectOf((await flag("AF", { variant: "de-facto" }))!)).toBeCloseTo(2);
    // Guadeloupe's French tricolour is France's picture, whatever its code.
    expect(await flag("GP", { variant: "france" })).toBe(await flag("FR"));
    expect(await flag("fr-971", { variant: "local" })).toBe(await flag("GP", { variant: "local" }));
    expect(await flag("GP")).toBe(await flag("FR"));
  });
});
