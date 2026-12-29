// /names looks a flag up by more than its alpha-2, and gives the flag emoji back.
import { countries } from "@johnmorrisdotca/kuni";
import { describe, expect, it } from "vitest";

import { FLAG_ALIASES as formerAliases, FLAG_CODES, flagCode as coreFlagCode } from "./index";
import { FLAG_ALIASES, flagCode, flagEmoji } from "./names";

const tag = (region: string): string => `\u{1F3F4}${[...region].map((letter) => String.fromCodePoint(0xe0000 + letter.charCodeAt(0))).join("")}\u{E007F}`;

describe("flagCode in /names", () => {
  it("reads an alpha-3, a numeric code and an IOC code", () => {
    expect(flagCode("JPN")).toBe("JP");
    expect(flagCode("jpn")).toBe("JP");
    expect(flagCode("392")).toBe("JP");
    expect(flagCode("GER")).toBe("DE");
    expect(flagCode("SUI")).toBe("CH");
  });

  it("reads FIFA codes, including the three UK nations with primary flags", () => {
    expect(flagCode("CTA")).toBe("CF");
    expect(flagCode(" eqg ")).toBe("GQ");
    expect(flagCode("TRI")).toBe("TT");
    expect(flagCode("TAH")).toBe("PF");
    expect(flagCode("ENG")).toBe("GB-ENG");
    expect(flagCode("SCO")).toBe("GB-SCT");
    expect(flagCode("WAL")).toBe("GB-WLS");
    expect(flagCode("NIR")).toBeNull();
    expect(flagCode("BES")).toBe("BQ");
    expect(flagCode("535")).toBe("BQ");
  });

  it("reads a name in English or Japanese, with Kuni's folding", () => {
    expect(flagCode("Holland")).toBe("NL");
    expect(flagCode("UK")).toBe("GB");
    expect(flagCode("日本")).toBe("JP");
    expect(flagCode("にほん")).toBe("JP");
    expect(flagCode("ドイツ")).toBe("DE");
    expect(flagCode("どいつ")).toBe("DE");
    expect(flagCode("すうえーでん")).toBe("SE");
    expect(flagCode("ｽｳｪｰﾃﾞﾝ")).toBe("SE");
    expect(flagCode("すうえーてん")).toBeNull();
    expect(flagCode("Cote d'Ivoire")).toBe("CI");
    expect(flagCode("Clipperton Island")).toBe("FR-CP");
    expect(flagCode("French Polynesia")).toBe("PF");
  });

  it("reads a flag emoji, and still reads a subdivision and a former country", () => {
    expect(flagCode("🇯🇵")).toBe("JP");
    expect(flagCode(tag("gbeng"))).toBe("GB-ENG");
    expect(flagCode("jp-13")).toBe("JP-13");
    expect(flagCode("urs")).toBe("SUHH");
  });

  it("is null for a near miss, and the main entry still leaves alpha-3 to /names", () => {
    expect(flagCode("CS")).toBeNull();
    expect(flagCode("ANT")).toBeNull();
    expect(flagCode("BRN")).toBeNull();
    expect(flagCode("BUR")).toBeNull();
    expect(flagCode("constructor")).toBeNull();
    expect(flagCode("England")).toBeNull();
    expect(flagCode("Georgia")).toBeNull();
    expect(flagCode("")).toBeNull();
    expect(flagCode("XX")).toBeNull();
    expect(coreFlagCode("JPN")).toBeNull();
    expect(coreFlagCode("ENG")).toBeNull();
    expect(coreFlagCode("ANT")).toBe("ANHH");
  });

  it("throws only for an argument that is not a string", () => {
    expect(() => flagCode(undefined as unknown as string)).toThrow(TypeError);
  });
});

describe("FLAG_ALIASES in /names", () => {
  it("has only unambiguous codes for current countries with a flag", () => {
    expect(FLAG_ALIASES).toMatchObject({ JPN: "JP", "392": "JP", GER: "DE", SUI: "CH", EQG: "GQ", BES: "BQ" });
    for (const code of ["CS", "ANT", "BRN", "BUR", "URS", "ENG", "NIR", "JP"]) expect(FLAG_ALIASES).not.toHaveProperty(code);
    expect(Object.isFrozen(FLAG_ALIASES)).toBe(true);
    expect(formerAliases.URS).toBe("SUHH");
    expect(formerAliases.JPN).toBeUndefined();
  });

  it("round trips the countries with a flag through their aliases and emoji", () => {
    const flags = new Set<string>(FLAG_CODES);
    const current = new Set<string>(countries().map((country) => country.alpha2));
    for (const [code, target] of Object.entries(FLAG_ALIASES)) {
      expect(current.has(target!), code).toBe(true);
      expect(flagCode(code), code).toBe(target);
    }
    for (const country of countries()) {
      if (!flags.has(country.alpha2)) continue;
      expect(flagEmoji(country.alpha2)).toBe(country.flag);
      expect(flagCode(country.flag)).toBe(country.alpha2);
      expect(FLAG_ALIASES[country.numeric]).toBe(country.alpha2);
    }
  });
});

describe("flagEmoji", () => {
  it("is the regional pair for a country and the tag sequence for England, Scotland and Wales", () => {
    expect(flagEmoji("JP")).toBe("\u{1F1EF}\u{1F1F5}");
    expect(flagEmoji("jpn")).toBe("\u{1F1EF}\u{1F1F5}");
    expect(flagEmoji("GB-ENG")).toBe(tag("gbeng"));
    expect(flagEmoji("GB-SCT")).toBe(tag("gbsct"));
    expect(flagEmoji("GB-WLS")).toBe(tag("gbwls"));
    expect(flagEmoji("SCO")).toBe(tag("gbsct"));
    expect(flagCode(flagEmoji("CH")!)).toBe("CH");
  });

  it("is null for a subdivision, a former country, and Northern Ireland", () => {
    expect(flagEmoji("JP-13")).toBeNull();
    expect(flagEmoji("SUHH")).toBeNull();
    expect(flagEmoji("GB-NIR")).toBeNull();
    expect(flagEmoji("NIR")).toBeNull();
    expect(flagEmoji("England")).toBeNull();
  });
});
