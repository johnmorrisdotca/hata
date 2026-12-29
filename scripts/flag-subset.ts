import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import process from "node:process";
import { pathToFileURL } from "node:url";

import { RECORDS } from "../src/data/manifest.data.ts";
import { imageOf, selectFlags, sprite, stylesheet } from "./flag-assets.ts";
import { ROOT } from "./sources.ts";

const [format, ...args] = process.argv.slice(2);
const flags = selectFlags(RECORDS, args);
const dist = join(process.cwd(), "dist");
const suffix = args.length ? "-subset" : "";
const pictures = new Map<string, string>();
for (const flag of flags) {
  const owner = (flag.sameAs ?? flag.code).toLowerCase();
  const code = imageOf(flag);
  const modules = new Set([code]);
  if (format === "css") {
    for (const shape of ["4:3", "1:1", "round"] as const) modules.add(imageOf(flag, shape));
  }
  for (const name of modules) {
    if (pictures.has(name)) continue;
    const source = name === code ? owner : name;
    const file = pathToFileURL(join(ROOT, "src", "flags", `${source}.ts`));
    const { svg } = (await import(file.href)) as { svg: string };
    pictures.set(name, svg);
  }
}

mkdirSync(dist, { recursive: true });
if (format === "css") {
  mkdirSync(join(dist, "svg"), { recursive: true });
  for (const [name, svg] of pictures) writeFileSync(join(dist, "svg", `${name}.svg`), `${svg}\n`);
  writeFileSync(join(dist, `hata${suffix}.css`), stylesheet(flags));
} else {
  writeFileSync(join(dist, `sprite${suffix}.svg`), sprite(flags, (code) => pictures.get(code)!));
}
