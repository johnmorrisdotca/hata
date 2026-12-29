// /manifest, and the flags themselves: every code Kuni knows has a flag or a reason, every flag's source and licence
// is one this package may ship, and every picture is safe to put in a page as it is.
import { readdirSync, readFileSync } from "node:fs";

import { COUNTRY_CODES } from "@johnmorrisdotca/kuni";
import { subdivisions } from "@johnmorrisdotca/kuni/subdivisions";
import { describe, expect, it } from "vitest";

import { HISTORICAL, RESERVED, SUBDIVISION_COUNTRIES, VARIANT_ALIASES } from "../scripts/data-config";
import type { WikidataSnapshot } from "../scripts/select";
import { readManifest, readSource } from "../scripts/sources";
import { FLAG_CODES } from "./index";
import { flag } from "./load";
import { LEFT_OUT, leftOut, manifest, MANIFEST, RESTRICTED, variantsOf } from "./manifest";
import { flagAspect, flagName } from "./names";

// Every code the package answers for: each country, and the first level of each country whose subdivisions it has.
const kuniCodes = [...COUNTRY_CODES, ...SUBDIVISION_COUNTRIES.flatMap((country) => (subdivisions(country) ?? []).filter((one) => one.level === 1).map((one) => one.code))];
// And the former countries and teams of sport (HISTORICAL) and the places with a reserved code (RESERVED) that Hata lists itself: Kuni knows the countries of today.
const historicalCodes = [...Object.keys(HISTORICAL), ...Object.keys(RESERVED)];
const subdivisionsOf = (country: string): string[] => kuniCodes.filter((code) => code.startsWith(`${country}-`));

describe("coverage against Kuni", () => {
  it("gives every country, and every first-level subdivision of each country it covers, a flag or a reason", () => {
    const flagged = new Set<string>(FLAG_CODES);
    const reasons = new Map(LEFT_OUT.map((one) => [one.code, one.reason]));
    for (const code of [...kuniCodes, ...historicalCodes]) {
      expect(flagged.has(code) !== reasons.has(code), `${code} has ${flagged.has(code) ? "a flag and a reason" : "neither a flag nor a reason"}`).toBe(true);
      if (reasons.has(code)) expect(reasons.get(code)!.length, code).toBeGreaterThan(20);
    }
    expect(FLAG_CODES.length + LEFT_OUT.length).toBe(kuniCodes.length + historicalCodes.length);
  });

  it("has every country's whole first level accounted for, and names no code Kuni does not know", () => {
    const expected = { JP: 47, CA: 13, US: 57, AU: 8, GB: 4, DE: 16, FR: 26, CH: 26, AT: 9, BR: 27, ES: 19, IT: 20, NL: 18, PT: 20, PK: 7, ET: 13, ID: 7, IN: 36, RU: 83 };
    expect(Object.keys(expected)).toEqual([...SUBDIVISION_COUNTRIES]);
    for (const [country, count] of Object.entries(expected)) expect(subdivisionsOf(country), country).toHaveLength(count);
    for (const code of [...FLAG_CODES, ...LEFT_OUT.map((one) => one.code)]) expect([...kuniCodes, ...historicalCodes], code).toContain(code);
  });

  it("accounts for Indonesia's island groups without using a province's flag for its group", async () => {
    expect(leftOut("id-jw")?.reason).toContain("island group");
    for (const code of ["ID-JB", "ID-JT"]) {
      expect(leftOut(code)).toBeNull();
      expect(await flag(code)).toBeNull();
    }
  });

  it("distinguishes a proposed flag, an unadopted flag and a former flag in India", async () => {
    expect(leftOut("IN-KA")?.reason).toContain("proposed");
    expect(leftOut("IN-DL")?.reason).toContain("not adopted");
    expect(leftOut("IN-JK")?.reason).toContain("2019");
    expect(variantsOf("IN-JK")).toEqual([]);
    for (const code of ["IN-JK", "IN-LA", "PK-GB"]) {
      expect(leftOut(code)).toMatchObject({ disputed: true, defaultVariant: null, variants: [] });
      expect(await flag(code)).toBeNull();
    }
    expect(manifest("PK-JK")).toMatchObject({ disputed: true, defaultVariant: "azad-kashmir" });
  });

  it("keeps the pending review reason for Russian regions outside the saved query", () => {
    const sources = readManifest();
    const entry = sources.files.find((file) => /^wikidata-\d{4}-\d{2}-\d{2}\.json$/.test(file.path))!;
    const snapshot = JSON.parse(readSource(sources, entry.path).text) as WikidataSnapshot;
    const query = snapshot.queries!.subdivisions;
    expect(query).not.toContain('"RU-BA"');
    for (const code of subdivisionsOf("RU")) {
      if (query.includes(`"${code}"`)) continue;
      expect(leftOut(code)?.reason, code).toContain("still need checking");
    }
  });

  it("keeps the Ukrainian codes for contested regions out of Russia's list", () => {
    expect(subdivisionsOf("RU")).toContain("RU-BA");
    for (const code of ["UA-43", "UA-40", "UA-14", "UA-09"]) {
      expect(manifest(code)).toBeNull();
      expect(leftOut(code)).toBeNull();
    }
  });

  it("ships all 47 Japanese prefecture flags", () => {
    expect(FLAG_CODES.filter((code) => code.startsWith("JP-"))).toEqual(subdivisionsOf("JP").sort());
  });
});

describe("the manifest", () => {
  it("has one record for each flag, in the same order", () => {
    expect(MANIFEST.map((one) => one.code)).toEqual([...FLAG_CODES]);
  });

  it("holds each drawing to the licence of its source", () => {
    for (const one of MANIFEST) {
      if (one.source === "commons") {
        expect(["public-domain", "cc0", "cc-by", "accepted"], one.code).toContain(one.licence.kind);
        // The licences accepted by a decision are Mississippi's and Oman's, one file each, and the decision is written in the name.
        if (one.licence.kind === "accepted") expect([one.code, one.licence.name]).toEqual([expect.stringMatching(/^(US-MS|OM)$/), expect.stringContaining("accepted:")]);
        expect(one.page, one.code).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
        expect(one.reference, one.code).toBeNull();
        expect(one.uploaded, one.code).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      } else if (one.source === "drawn") {
        expect(one.licence.kind, one.code).toBe("cc0");
        expect(one.author, one.code).toBe("John Morris");
        expect(one.reference, one.code).toBeNull();
      } else {
        expect(one.licence.kind, one.code).toBe("mit");
        expect(one.version, one.code).toMatch(/^\d+\.\d+\.\d+$/);
        expect(one.reference?.page, one.code).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
        expect(one.author, one.code).toMatch(/^Copyright/);
      }
      if (one.wikidata !== "") expect(one.wikidata, one.code).toMatch(/^Q\d+$/);
      else expect(one.historical !== undefined || RESERVED[one.code] !== undefined, one.code).toBe(true);
      expect(one.why.length, one.code).toBeGreaterThan(20);
      expect(one.fetched, one.code).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it.each([
    ["JP-34", "Hiroshima", "広島県", "No. 572 (1968-07-16)", "r2000023001.html"],
    ["JP-37", "Kagawa", "香川県", "No. 295 (1977-10-01)", "35290235029500000000_j.html"],
  ])("loads %s with its names, proportions and official source", async (code, en, ja, citation, page) => {
    const record = manifest(code);
    expect(record).toMatchObject({ source: "drawn", licence: { kind: "cc0" }, restrictions: ["insignia"], attributionRequired: false });
    expect(record?.file).toContain(citation);
    expect(record?.page.endsWith(page)).toBe(true);
    expect(flagAspect(code)).toBe(3 / 2);
    expect(flagName(code, "en")).toBe(en);
    expect(flagName(code, "ja")).toBe(ja);
    expect(await flag(code)).toContain(`data-hata="${code.toLowerCase()}"`);
    expect(leftOut(code)).toBeNull();
  });

  it("accepts a licence for two files only, Mississippi's and Oman's, each with its decision and reason in the licence's name", () => {
    const accepted = MANIFEST.filter((one) => one.licence.kind === "accepted");
    expect(accepted.map((one) => one.code)).toEqual(["OM", "US-MS"]);
    const oman = accepted.find((one) => one.code === "OM")!;
    expect(oman.licence.name).toContain("OGL-om 1.0");
    expect(oman.licence.name).toContain("Article 6");
    expect(oman.licence.name).toContain("2026-11-17");
    expect(oman.page).toBe("https://commons.wikimedia.org/wiki/File:Flag_of_Oman.svg");
    expect(LEFT_OUT.map((one) => one.code)).not.toContain("OM");
    expect(LEFT_OUT.filter((one) => one.kind === "licence").map((one) => one.code)).toEqual(["CC", "ES-AN", "ES-AR", "ES-AS", "ES-CB", "ES-CE", "ES-ML", "ES-PV", "IT-34", "IT-45", "IT-52", "IT-75", "IT-88", "NL-BQ2", "NL-BQ3", "PK-KP", "PK-PB", "PT-30"]);
  });
  it("credits in NOTICE.md every Commons drawing under CC BY, and every flag set a drawing came from, with its licence", () => {
    const notice = readFileSync("NOTICE.md", "utf8");
    for (const one of MANIFEST.filter((record) => record.licence.kind === "cc-by" && record.sameAs === null)) expect(notice, one.code).toContain(one.file);
    for (const one of MANIFEST.filter((record) => record.source === "drawn")) expect(notice, one.code).toContain(one.page);
    for (const source of new Set(MANIFEST.filter((record) => record.source === "flag-icons" || record.source === "country-flag-icons").map((record) => record.source))) {
      expect(notice).toContain(`### ${source}`);
      expect(notice).toContain("Permission is hereby granted, free of charge");
    }
  });

  it("points a shared picture at a flag that carries its own, drawn from the same file", () => {
    for (const one of MANIFEST.filter((record) => record.sameAs !== null)) {
      const owner = manifest(one.sameAs!);
      expect(owner?.sameAs, one.code).toBeNull();
      expect(owner?.file, one.code).toBe(one.file);
    }
  });

  it("looks a record up in any case, and answers null for a code with none", () => {
    expect(manifest("jp-13")?.code).toBe("JP-13");
    expect(manifest("XX")).toBeNull();
    expect(leftOut("eh")?.kind).toBe("no-flag");
    expect(leftOut("JP")).toBeNull();
    expect(() => manifest(1 as unknown as string)).toThrow(TypeError);
    expect(Object.isFrozen(MANIFEST[0]!.licence)).toBe(true);
  });
});

describe("every flag's picture", () => {
  it("is an SVG with a viewBox and the SVG namespace, no width, height or stretching, and the viewBox the record says", async () => {
    for (const one of MANIFEST) {
      const svg = (await flag(one.code))!;
      const root = /^<svg\b[^>]*>/.exec(svg)?.[0] ?? "";
      expect(root, one.code).toContain('xmlns="http://www.w3.org/2000/svg"');
      expect(root, one.code).toMatch(new RegExp(`viewBox="[-\\d.]+ [-\\d.]+ ${one.width} ${one.height}"`));
      expect(root, one.code).not.toMatch(/\s(width|height|preserveAspectRatio)=/);
      expect(Buffer.byteLength(svg), one.code).toBe(one.bytes);
    }
    // The first test to import every flag's module pays for transforming them all.
  }, 60_000);

  it("holds nothing that runs, loads or reaches outside the picture", async () => {
    for (const code of FLAG_CODES) {
      const svg = (await flag(code))!;
      expect(svg, code).not.toMatch(/<script\b|\son[a-z]+\s*=|<foreignObject\b|<(iframe|object|embed|audio|video|animate|set)\b|javascript:|<!ENTITY|<!DOCTYPE|@import/i);
      expect(svg, code).not.toMatch(/(href|src)\s*=\s*["'](?!#|data:image\/(png|jpeg|gif|webp);base64,)/i);
      expect(svg, code).not.toMatch(/url\(\s*["']?(?!#)/i);
    }
  }, 60_000);

  it("names every id and class with its own flag's prefix, so flags in one page cannot collide", async () => {
    for (const one of MANIFEST.filter((record) => record.sameAs === null)) {
      const svg = (await flag(one.code))!;
      const prefix = `hata-${one.code.toLowerCase()}-`;
      for (const [, id] of svg.matchAll(/\sid="([^"]+)"/g)) expect(id, one.code).toMatch(new RegExp(`^${prefix}`));
      for (const [, names] of svg.matchAll(/\sclass="([^"]+)"/g)) for (const name of names.split(/\s+/)) expect(name, one.code).toMatch(new RegExp(`^${prefix}`));
    }
  }, 60_000);

  it("is the generated module's own: one file in src/flags for each code and each drawing made for a frame, none other", () => {
    const files = readdirSync("src/flags").map((file) => file.replace(/\.ts$/, ""));
    // A variant's module is "<code>--<id>": one for each variant that is not the place's own flag.
    const variants = [...[...MANIFEST, ...LEFT_OUT].flatMap((one) => one.variants), ...RESTRICTED.map((one) => one.variant)].filter((variant) => !variant.default).map((variant) => variant.module);
    expect(files.filter((file) => !file.includes(".") && !file.includes("--")).map((file) => file.toUpperCase()).sort()).toEqual([...FLAG_CODES].sort());
    // And one for each deprecated alias of a renamed variant ("MQ local" is mq--local), kept until 2.0.
    const aliases = Object.keys(VARIANT_ALIASES).map((spec) => spec.toLowerCase().replace(" ", "--"));
    expect(files.filter((file) => file.includes("--")).sort()).toEqual([...new Set([...variants, ...aliases])].sort());
    const framed = MANIFEST.filter((one) => one.sameAs === null).flatMap((one) => (["4:3", "1:1"] as const).filter((shape) => one.framings[shape].method === "adapted").map((shape) => `${one.code.toLowerCase()}.${shape.replace(":", "x")}`));
    expect(files.filter((file) => file.includes(".")).sort()).toEqual(framed.sort());
  });
});
