import { describe, expect, it } from "vitest";

import { flagFacts } from "./facts";
import { MANIFEST, manifest } from "./manifest";
import { flagName } from "./names";

describe("flagFacts", () => {
  it("finds the same facts as the manifest for every default flag", () => {
    for (const record of MANIFEST) {
      const facts = flagFacts(record.code);
      expect(facts, record.code).toEqual(record.facts);
      expect(facts?.colours.map((one) => one.name)).toEqual([...new Set(record.colours.map((one) => one.name))]);
      if (facts?.adopted) expect(facts.sources.adopted).toMatch(/^https:\/\//);
      if (facts?.designer) expect(facts.sources.designer).toMatch(/^https:\/\//);
      if (facts?.design) {
        expect(facts.design.en).toMatch(/\.$/);
        expect(facts.design.ja).toMatch(/。$/);
        expect(facts.sources.design).toBe(record.page);
      }
      if (facts?.colours.some((one) => one.meaning !== null) || facts?.symbols.length) expect(facts.sources.meanings).toMatch(/^https:\/\//);
    }
  });

  it("accepts the usual aliases and keeps the manifest frozen", () => {
    expect(flagFacts(" ca_on ")).toEqual(manifest("CA-ON")?.facts);
    expect(flagFacts("urs")).toEqual(flagFacts("SUHH"));
    expect(flagFacts("AQ")).toBeNull();
    expect(flagFacts("XX")).toBeNull();
    expect(() => flagFacts(null as unknown as string)).toThrow(TypeError);
    const facts = flagFacts("ca")!;
    expect(facts).toMatchObject({ adopted: "1965-02-15", designer: "George F. G. Stanley", usage: { status: "national" } });
    expect(facts.usage?.whoMayFly?.ja).toContain("誰でも");
    expect(facts.sources.designer).toBe(manifest("CA")?.page);
    expect(facts.design?.en).toContain("maple leaf");
    expect(facts.design?.ja).toContain("カエデ");
    expect(Object.isFrozen(manifest("CA")?.facts.design)).toBe(true);
    expect(facts.design).not.toBe(manifest("CA")?.facts.design);
  });

  it("uses the law for adoption and leaves unsupported meanings empty", () => {
    const japan = flagFacts("JP")!;
    expect(japan.adopted).toBe("1999-08-13");
    expect(japan.sources.adopted).toContain("laws.e-gov.go.jp");
    expect(japan.colours.every((one) => one.meaning === null)).toBe(true);
    expect(japan.symbols).toEqual([]);
    expect(japan.sources.meanings).toBeNull();
    expect(flagFacts("IN")?.colours.find((one) => one.name === "white")?.meaning?.ja).toContain("平和");
    expect(flagFacts("IN")?.sources.meanings).toContain("india.gov.in");
    expect(flagFacts("US")?.symbols[0]?.meaning.en).toContain("state");
  });

  it.each([["KG", "2023-12-26"], ["US-MS", "2021-01-11"]])("uses the adoption of the current drawing for %s", (code, date) => {
    const facts = flagFacts(code)!;
    const event = facts.changes.find((one) => one.status === "adopted");
    expect(facts.adopted).toBe(date);
    expect(facts.sources.adopted).toBe(event?.source);
  });

  it("limits US state flags to the 50 states", () => {
    const states = MANIFEST.filter((one) => one.code.startsWith("US-") && one.facts.usage?.status === "state");
    expect(states).toHaveLength(50);
    for (const code of ["US-AS", "US-DC", "US-GU", "US-MP", "US-PR", "US-UM", "US-VI", "PR", "MQ", "FR-972"]) {
      expect(flagFacts(code)?.usage, code).toBeNull();
    }
  });

  it("describes the order of plain bands and distinguishes civil, state and unofficial flags", () => {
    expect(flagFacts("DE")?.design?.en).toContain("black, red, yellow");
    expect(flagFacts("FR")?.design?.ja).toContain("左から青、白、赤");
    expect(flagFacts("DE-BY")?.usage?.status).toBe("civil");
    expect(flagFacts("US-MS")?.usage?.status).toBe("state");
    expect(flagFacts("FR-BRE")?.usage?.status).toBe("unofficial");
  });

  it("keeps name changes and proposals apart from adopted flags", () => {
    expect(flagName("NR")).toBe("Nauru");
    expect(flagFacts("NR")?.changes).toMatchObject([{ date: "2026-08", status: "name-only" }]);
    expect(flagFacts("MF")?.changes.map((one) => one.status)).toEqual(["proposed", "unofficial"]);
    expect(flagFacts("MQ")?.changes.map((one) => one.status)).toEqual(["adopted", "rejected"]);
    expect(flagFacts("FR-972")).toEqual(flagFacts("MQ"));
    expect(flagFacts("FR-MF")?.changes).toEqual(flagFacts("MF")?.changes);
    expect(flagFacts("AF")?.changes[0]?.status).toBe("de-facto");
  });
});
