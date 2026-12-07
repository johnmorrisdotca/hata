// The eight drawings reviewed against official illustrations (MODULES-1606).
import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { manifest } from "./manifest";

describe("the small emblem files", () => {
  const english = readFileSync("docs/audit-2026-10.md", "utf8");
  const japanese = readFileSync("docs/emblem-review.ja.md", "utf8");

  it.each([
    ["KE", "Kenya", "www.parliament.go.ke"],
    ["SK", "Slovakia", "static.slov-lex.sk"],
    ["AO", "Angola", "files.lex.ao"],
    ["ZW", "Zimbabwe", "www.parlzim.gov.zw"],
    ["MZ", "Mozambique", "minec.gov.mz"],
    ["MN", "Mongolia", "open-government.mn"],
    ["IR", "Iran", "persian-computing.org"],
    ["UZ", "Uzbekistan", "lex.uz"],
  ])("keeps the reviewed %s drawing and cites its official reference in both languages", (code, country, source) => {
    expect(manifest(code)).toMatchObject({ source: "commons", file: `Flag of ${country}.svg` });
    const row = `| \`${code}\` | [`;
    for (const audit of [english, japanese]) {
      expect(audit.split("\n").find((line) => line.startsWith(row))).toContain(`https://${source}/`);
    }
  });
});
