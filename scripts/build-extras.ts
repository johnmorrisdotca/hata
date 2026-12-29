// The parts of dist/ that tsup does not write, after it has run (`pnpm build` runs both):
//
//   - dist/flags/<code>.d.ts: each flag's types, with its doc comment carried over from src/flags/<code>.ts, so an
//     editor shows which flag it is, its size and its source;
//   - dist/svg/<code>.svg: each flag (but not one the law restricts) as a file, the same SVG as the module's string, for an <img src>, a CSS url()
//     or a CDN address (flagUrl);
//   - dist/manifest.json: /manifest's records and the codes left out, as JSON, for a tool that does not run JavaScript.

import { copyFileSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

import { flagFiles } from "./flag-assets.ts";
import { ROOT } from "./sources.ts";

const SRC = join(ROOT, "src", "flags");
const DIST = join(ROOT, "dist");
mkdirSync(join(DIST, "svg"), { recursive: true });

// The flags the law restricts (RESTRICTED in /manifest): their modules are built, for the call that asks for one by name, but no file of theirs is in
// dist/svg (the listing a CDN shows, and what `flagUrl` points into) and no record of them is in manifest.json's list of flags.
const manifest = (await import(pathToFileURL(join(DIST, "manifest.js")).href)) as typeof import("../src/manifest.ts");
const restrictedModules = new Set(manifest.RESTRICTED.map((one) => one.variant.module));

let count = 0;
const pictures = new Map<string, string>();
for (const file of readdirSync(SRC).filter((name) => name.endsWith(".ts")).sort()) {
  const code = file.slice(0, -3);
  const source = readFileSync(join(SRC, file), "utf8");
  const doc = /\/\*\*[\s\S]*?\*\//.exec(source)?.[0];
  if (doc === undefined) throw new Error(`src/flags/${file} has no doc comment`);
  writeFileSync(join(DIST, "flags", `${code}.d.ts`), `${doc}\ndeclare const svg: string;\n\nexport { svg };\nexport default svg;\n`);
  const built = (await import(pathToFileURL(join(DIST, "flags", `${code}.js`)).href)) as { svg: string; default: string };
  if (built.default !== built.svg || !built.svg.startsWith("<svg")) throw new Error(`dist/flags/${code}.js does not export its SVG`);
  if (!restrictedModules.has(code)) {
    writeFileSync(join(DIST, "svg", `${code}.svg`), `${built.svg}\n`);
    pictures.set(code, built.svg);
  }
  count += 1;
}

mkdirSync(join(DIST, "css"), { recursive: true });
mkdirSync(join(DIST, "sprite"), { recursive: true });
for (const { name, css, sprite } of flagFiles(manifest.MANIFEST, (code) => pictures.get(code)!)) {
  writeFileSync(join(DIST, name === "all" ? "hata.css" : `css/${name}.css`), css);
  writeFileSync(join(DIST, name === "all" ? "sprite.svg" : `sprite/${name}.svg`), sprite);
}

// The sets drawn for this package: each drawing's types (dist/<set>/<slug>.d.ts), with the doc comment carried over from src/sets/<set>/<slug>.ts.
for (const set of ["signals", "samurai", "military", "medieval", "organisations"]) {
  const dir = join(ROOT, "src", "sets", set);
  mkdirSync(join(DIST, set), { recursive: true });
  for (const file of readdirSync(dir).filter((name) => name.endsWith(".ts")).sort()) {
    const slug = file.slice(0, -3);
    const doc = /\/\*\*[\s\S]*?\*\//.exec(readFileSync(join(dir, file), "utf8"))?.[0];
    if (doc === undefined) throw new Error(`src/sets/${set}/${file} has no doc comment`);
    writeFileSync(join(DIST, set, `${slug}.d.ts`), `${doc}\ndeclare const svg: string;\n\nexport { svg };\nexport default svg;\n`);
    const built = (await import(pathToFileURL(join(DIST, set, `${slug}.js`)).href)) as { svg: string; default: string };
    if (built.default !== built.svg || !built.svg.startsWith("<svg")) throw new Error(`dist/${set}/${slug}.js does not export its SVG`);
    count += 1;
  }
}

// The Svelte binding is a .svelte file, compiled by the consumer's Svelte plugin (the "svelte" export condition), so it is copied as it is; it imports ../bind.js.
mkdirSync(join(DIST, "svelte"), { recursive: true });
copyFileSync(join(ROOT, "src", "svelte", "Flag.svelte"), join(DIST, "svelte", "Flag.svelte"));
writeFileSync(
  join(DIST, "svelte.d.ts"),
  `import type { Component } from "svelte";
import type { FlagProps } from "./bind.js";

/**
 * A flag as a Svelte 5 component that draws the flag's SVG inline: the props of <hata-flag>, typed (see FlagProps in @johnmorrisdotca/hata/bind).
 * On a server, await preloadFlags([...]) from "@johnmorrisdotca/hata/bind" before the render.
 */
declare const Flag: Component<FlagProps>;

export default Flag;
export type { FlagProps };
`,
);

const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")) as { name: string; version: string };
writeFileSync(join(DIST, "manifest.json"), `${JSON.stringify({ package: pkg.name, version: pkg.version, tags: manifest.TAGS, flags: manifest.MANIFEST, leftOut: manifest.LEFT_OUT, restricted: manifest.RESTRICTED }, null, 1)}\n`);
console.log(`build-extras: ${count} flags' types and SVG files, and manifest.json`);
