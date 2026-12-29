// The documents and the demo, held to the source. `pnpm docs:make` (scripts/docs.ts) runs this file with leave to write docs/strings-ja.md.
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import process from "node:process";

import { describe, expect, it } from "vitest";

import { WORDS } from "../demo/words.js";
import { RESERVED, REVIEWED, SAME_PLACE } from "../scripts/data-config.ts";
import { stringsJa } from "../scripts/strings-ja.ts";
import * as main from "./index.ts";
import * as element from "./element.ts";
import * as load from "./load.ts";
import * as facts from "./facts.ts";
import * as manifest from "./manifest.ts";
import * as names from "./names.ts";
import * as organisations from "./organisations.ts";
import * as signals from "./signals.ts";
import * as samurai from "./samurai.ts";
import * as military from "./military.ts";
import * as medieval from "./medieval.ts";
import * as search from "./search.ts";
import * as custom from "./custom.ts";

const pkg = JSON.parse(readFileSync("package.json", "utf8"));
const readme = readFileSync("README.md", "utf8");
const entryGuide = readFileSync("docs/guides/entry-points.md", "utf8");
const documented = readme + entryGuide + readFileSync("docs/guides/flag-resources.md", "utf8");

describe("the README", () => {
  it("names every entry package.json exports", () => {
    const exported = Object.keys(pkg.exports).filter((key) => key !== "." && key !== "./package.json").map((key) => {
      const placeholder = key === "./css/*" || key === "./sprite/*" ? "<group>" : "<code>";
      return `${pkg.name}/${key.slice(2).replace("*", placeholder)}`.replace("/svg/<code>", "/svg/<code>.svg");
    });
    for (const entry of exported) expect(documented, entry).toContain(`\`${entry}\``);
  });

  it("names in the entry guide's export table every runtime export of every entry", () => {
    const table = entryGuide.slice(entryGuide.indexOf("\n## Exports of each entry"));
    const rowOf = (entry: string) => table.split("\n").find((line) => line.startsWith(`| \`${entry}\``)) ?? "";
    for (const [entry, module] of [[pkg.name, main], [`${pkg.name}/load`, load], [`${pkg.name}/manifest`, manifest], [`${pkg.name}/facts`, facts], [`${pkg.name}/names`, names], [`${pkg.name}/organisations`, organisations], [`${pkg.name}/signals`, signals], [`${pkg.name}/samurai`, samurai], [`${pkg.name}/military`, military], [`${pkg.name}/medieval`, medieval], [`${pkg.name}/search`, search], [`${pkg.name}/custom`, custom], [`${pkg.name}/element`, element]]) {
      const row = rowOf(entry);
      for (const name of Object.keys(module)) expect(row, `${name} is not in the API table's row for ${entry}`).toContain(`\`${name}\``);
    }
  });

  it("names in its Architecture tree every hand-written source file, and nothing that is not one", () => {
    const files = readdirSync("src").filter((file) => file.endsWith(".ts") && !file.endsWith(".test.ts")).sort();
    for (const guide of ["architecture.md", "ja/architecture.md"]) {
      const tree = readFileSync(`docs/guides/${guide}`, "utf8");
      const named = [...tree.matchAll(/[├└]── ([\w.-]+\.ts)\b/g)].map((match) => match[1]).sort();
      expect(named, guide).toEqual(files);
    }
  });

  it("gives the counts the data gives", () => {
    const count = (prefix: string) => main.FLAG_CODES.filter((code) => (prefix === "" ? code.length === 2 && RESERVED[code] === undefined : code.startsWith(prefix))).length;
    expect(readme).toContain(`${main.FLAG_CODES.length} flags`);
    expect(readme).toContain(`${count("")} of the 250 countries`);
    expect(readme).toContain(`${count("JP-")} of Japan's 47 prefectures`);
    expect(readme).toContain(`${count("CA-")} of Canada's 13 provinces and territories`);
    expect(readme).toContain(`${count("US-")} of the United States' 57`);
    for (const [prefix, words] of [["AU-", "of Australia's 8"], ["GB-", "of the United Kingdom's 4"], ["DE-", "of Germany's 16"], ["FR-", "of France's 26"], ["CH-", "of Switzerland's 26"], ["AT-", "of Austria's 9"], ["BR-", "of Brazil's 27"], ["ES-", "of Spain's 19"], ["IT-", "of Italy's 20"], ["NL-", "of the Netherlands' 18"], ["PT-", "of Portugal's 20"], ["PK-", "of Pakistan's 7"], ["ET-", "of Ethiopia's 13"]]) expect(readme).toContain(`${count(prefix)} ${words}`);
    expect(readme).toContain(`${manifest.LEFT_OUT.length} codes`);
  });

  it("lists the flag changes since 2020 that the data holds, with their dates", () => {
    const [changes, snapshot] = readFileSync("docs/changes.md", "utf8").split("\n## Dates in the snapshots and variants\n");
    const en = readFileSync("docs/guides/recent-flag-changes.md", "utf8");
    const ja = readFileSync("docs/guides/ja/recent-flag-changes.md", "utf8");
    const keys = [
      "NR 2026-08", "KG 2026-03", "HN 2026-01-25", "MF 2026", "SY 2024-12-08", "US-UT 2024-03-09",
      "KG 2023-12-26", "MQ 2023-02-02", "HN 2022-01-27", "MF 2022", "MQ 2021-11", "AF 2021-08-15",
      "US-MS 2021-01-11", "FR 2020-07-13",
    ];
    for (const key of keys) {
      const [code, date] = key.split(" ");
      expect(manifest.manifest(code)?.facts.changes.map((event) => event.date), code).toContain(date);
    }
    for (const record of manifest.MANIFEST) {
      for (const event of record.facts.changes) {
        const prefix = `| ${event.date} | \`${SAME_PLACE[record.code] ?? record.code}\` |`;
        for (const [page, description] of [[changes, event.description.en], [en, event.description.en], [ja, event.description.ja]]) {
          const row = page.split("\n").find((line) => line.startsWith(prefix));
          expect(row, prefix).toContain(description);
          expect(row, prefix).toContain(event.source);
        }
      }
    }
    for (const [date, code] of [["2024-12-08", "SY"], ["2023-12-26", "KG"], ["2021-08-15", "AF"], ["2023-02-02", "MQ"]]) expect(snapshot).toContain(`| ${date} | \`${code}\` |`);
  });

  it("pins a CDN address to this package's major version", () => {
    const major = pkg.version.split(".")[0];
    for (const pin of readme.split(`${pkg.name}@`).slice(1).map((rest) => /^\d+/.exec(rest)?.[0]).filter(Boolean)) expect(pin).toBe(major);
  });

  it("says the Japanese has not been reviewed by a native reader, and links the way to correct it", () => {
    expect(readme).toContain("not yet reviewed by a native reader");
    expect(readme).toContain("issues/new?template=fix-a-translation.md");
  });

  it("gives every picture alt text and a dark twin that exists", () => {
    const pictures = [...readme.matchAll(/<img src="https:\/\/raw\.githubusercontent\.com\/johnmorrisdotca\/hata\/main\/(docs\/images\/[\w-]+\.webp)" alt="([^"]*)"/g)];
    expect(pictures.length).toBeGreaterThan(0);
    for (const [, file, alt] of pictures) {
      expect(alt.length, file).toBeGreaterThan(40);
      expect(existsSync(file), file).toBe(true);
      expect(existsSync(file.replace("-light.", "-dark.")), file).toBe(true);
    }
  });
});

describe("the other documents", () => {
  it("say the version package.json says, and keep Unreleased in the changelog above a dated version", () => {
    expect(main.VERSION).toBe(pkg.version);
    const log = readFileSync("CHANGELOG.md", "utf8");
    expect(log).toContain("\n## [Unreleased]\n");
    expect(log).toMatch(new RegExp(`\\n## \\[${pkg.version.replace(/\./g, "\\.")}\\] - \\d{4}-\\d{2}-\\d{2}\\n`));
  });

  it("keep SECURITY.md and CODE_OF_CONDUCT.md equal to the family's master text, and CONTRIBUTING.md starting with it", () => {
    for (const file of ["SECURITY.md", "CODE_OF_CONDUCT.md"]) expect(readFileSync(file, "utf8"), file).toBe(readFileSync(`scripts/community/${file}`, "utf8"));
    const master = readFileSync("scripts/community/CONTRIBUTING.md", "utf8");
    expect(readFileSync("CONTRIBUTING.md", "utf8").startsWith(`${master}\n## Particular to Hata\n`)).toBe(true);
  });

  it("have the files a visitor looks for", () => {
    for (const file of [".github/ISSUE_TEMPLATE/report-a-bug.md", ".github/ISSUE_TEMPLATE/suggest-a-feature.md", ".github/ISSUE_TEMPLATE/fix-a-translation.md", ".github/ISSUE_TEMPLATE/add-my-project.md", ".github/pull_request_template.md", "SECURITY.md", "CONTRIBUTING.md", "CODE_OF_CONDUCT.md", "LICENSE", "NOTICE.md", "docs/decisions.md", "docs/provenance.md", "docs/left-out.md", "docs/sizes.md", "docs/framing.md", "docs/variants.md", "docs/compared.md", "data-sources/README.md"]) {
      expect(existsSync(file), file).toBe(true);
    }
  });

  it("carry in NOTICE.md the insignia note and the sets' licences, and ship it", () => {
    const notice = readFileSync("NOTICE.md", "utf8");
    expect(notice).toContain("Insignia");
    expect(notice).toContain("CC0");
    expect(notice).toContain("The MIT License");
    expect(pkg.files).toContain("NOTICE.md");
  });

  it("leave no place in docs/compared.md that nobody has looked at", () => {
    const listed = [...readFileSync("docs/compared.md", "utf8").matchAll(/^\| `([A-Z-]+)` /gm)].map((match) => match[1]);
    expect(listed.length).toBeGreaterThan(0);
    for (const code of listed) expect(REVIEWED[code], `${code} is in docs/compared.md with no line in REVIEWED`).toBeDefined();
  });
});

describe("the demo's words", () => {
  it("are in both languages, the same keys in each, with the same placeholders", () => {
    expect(Object.keys(WORDS.ja).sort()).toEqual(Object.keys(WORDS.en).sort());
    for (const key of Object.keys(WORDS.ja) as (keyof typeof WORDS.ja)[]) {
      expect(WORDS.ja[key], key).not.toBe("");
      const holes = (text: string) => [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort();
      expect(holes(WORDS.ja[key]), key).toEqual(holes(WORDS.en[key]));
    }
  });

  it("keep docs/strings-ja.md as the demo's words, English beside Japanese (pnpm docs:make rewrites it)", () => {
    const made = stringsJa();
    if (process.env.UPDATE_DOCS === "1") writeFileSync("docs/strings-ja.md", made);
    expect(readFileSync("docs/strings-ja.md", "utf8")).toBe(made);
  });
});
