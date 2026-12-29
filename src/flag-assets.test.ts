import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import process from "node:process";

import { describe, expect, it } from "vitest";

import { selectFlags, stylesheet } from "../scripts/flag-assets";
import { places } from "../scripts/places";
import { RECORDS } from "./data/manifest.data";

const classes = (css: string) => Array.from(css.matchAll(/^\.hata-([\w-]+) \{$/gm), (match) => match[1]);
const symbols = (svg: string) => Array.from(svg.matchAll(/<symbol id="hata-([^"]+)"/g), (match) => match[1]);

function checkImages(file: string, codes: string[]) {
  const css = readFileSync(file, "utf8");
  expect(classes(css)).toEqual(codes);
  const urls = Array.from(css.matchAll(/url\("([^"]+)"\)/g), (match) => match[1]);
  expect(urls).toHaveLength(4 * codes.length);
  for (const url of new Set(urls)) {
    expect(existsSync(resolve(dirname(file), url)), `${file} points to ${url}`).toBe(true);
  }
}

function checkSymbols(svg: string, codes: string[]) {
  expect(symbols(svg)).toEqual(codes);
  expect(svg.match(/<\/symbol>/g)).toHaveLength(codes.length);
  const ids = Array.from(svg.matchAll(/\bid="([^"]+)"/g), (match) => match[1]);
  expect(new Set(ids).size).toBe(ids.length);
  for (const [, code, root, body] of svg.matchAll(/<symbol id="hata-([^"]+)"([^>]*)>([\s\S]*?)<\/symbol>/g)) {
    const image = readFileSync(`dist/svg/${code}.svg`, "utf8");
    const viewBox = /^<svg\b[^>]*\s(viewBox="[^"]+")/.exec(image)![1];
    expect(root, code).toContain(viewBox);
    const local = new Set(Array.from(body.matchAll(/\bid="([^"]+)"/g), (match) => match[1]));
    for (const [, id] of body.matchAll(/(?:href="#|url\(#)([^")]+)/g)) {
      expect(local.has(id), `${code} refers to #${id}`).toBe(true);
    }
  }
}

describe("flag styles and sprites", () => {
  it("chooses default flags once each in manifest order and rejects missing or unknown codes", () => {
    const flags = selectFlags(RECORDS, ["--only", " jp,CA,us,JP "]);
    expect(flags.map((flag) => flag.code)).toEqual(["CA", "JP", "US"]);
    for (const args of [["--only"], ["--only", "jp,"], ["--only", "jp,gb-nir"], ["--only", "../jp"], ["--only", "de--swastika-1935"]]) {
      expect(() => selectFlags(RECORDS, args)).toThrow();
    }
  });

  it("uses the original ratio, the owner's adapted drawings and the recorded crops", () => {
    const css = stylesheet(selectFlags(RECORDS, ["--only", "jp,hm,us-tx,gb,bi"]));
    expect(css).toContain("aspect-ratio: 900 / 600;");
    expect(css).toContain('background: url("./svg/jp.svg") no-repeat center / contain;');
    expect(css).toContain('background: url("./svg/hm.svg") no-repeat center / contain;');
    expect(css).toContain('--hata-4x3: url("./svg/au.4x3.svg")');
    expect(css).toContain('--hata-1x1: url("./svg/au.1x1.svg")');
    expect(css).toContain('--hata-round: url("./svg/us-tx.svg") no-repeat left / cover;');
    expect(css).toContain('--hata-round: url("./svg/gb.svg") no-repeat center / cover;');
    expect(css).toContain('--hata-1x1: url("./svg/bi.svg") no-repeat center / contain;');
    expect(css).toContain('--hata-round: url("./svg/bi.svg") no-repeat center / 85.7493% auto #e6e6e6;');
    expect(css).toContain('--hata-round: url("./svg/au.1x1.svg") no-repeat center / contain;');
    expect(css).not.toContain(".fi");
  });

  it("writes just the selected classes, images and symbols from a clean directory", () => {
    const cwd = mkdtempSync(join(tmpdir(), "hata-subset-"));
    const script = resolve("scripts/flag-subset.ts");
    try {
      for (const format of ["css", "sprite"]) {
        execFileSync(process.execPath, [script, format, "--only", "jp,hm"], { cwd });
      }
      const read = (file: string) => readFileSync(join(cwd, "dist", file), "utf8");
      expect(classes(read("hata-subset.css"))).toEqual(["hm", "jp"]);
      expect(readdirSync(join(cwd, "dist", "svg")).sort()).toEqual(["au.1x1.svg", "au.4x3.svg", "hm.svg", "jp.1x1.svg", "jp.4x3.svg", "jp.svg"]);
      expect(symbols(read("sprite-subset.svg"))).toEqual(["hm", "jp"]);
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  });

  it("ships one class and one symbol per code, with distinct IDs even for copies of the same drawing", () => {
    const svg = readFileSync("dist/sprite.svg", "utf8");
    const codes = RECORDS.map((flag) => flag.code.toLowerCase());
    checkImages("dist/hata.css", codes);
    checkSymbols(svg, codes);
    for (const code of ["au", "hm"]) {
      expect(svg).toContain('id="hata-' + code + '" data-hata="au"');
      expect(svg).toContain('url(#hata-art-' + code + '-a)');
      expect(svg).toContain('href="#hata-art-' + code + '-c"');
    }
  });

  it("splits both files by group and keeps US states out of the country files", () => {
    const groups = new Map(places().map((place) => [place.code, place.group]));
    for (const name of new Set(RECORDS.map((flag) => groups.get(flag.code)))) {
      const codes = RECORDS.filter((flag) => groups.get(flag.code) === name).map((flag) => flag.code.toLowerCase());
      checkImages(`dist/css/${name}.css`, codes);
      checkSymbols(readFileSync(`dist/sprite/${name}.svg`, "utf8"), codes);
    }
    expect(classes(readFileSync("dist/css/country.css", "utf8"))).toContain("us");
    expect(classes(readFileSync("dist/css/country.css", "utf8"))).not.toContain("us-tx");
    expect(symbols(readFileSync("dist/sprite/us.svg", "utf8"))).toContain("us-tx");
  });
});
