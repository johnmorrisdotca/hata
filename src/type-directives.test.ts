import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";

it("keeps the TypeScript checker enabled and documents expected errors", () => {
  const problems: string[] = [];
  for (const directory of ["src", "scripts", "demo", "e2e", "examples"]) {
    for (const entry of readdirSync(directory, { recursive: true, withFileTypes: true })) {
      if (!entry.isFile() || !/\.(?:[cm]?[jt]sx?|svelte|vue)$/.test(entry.name)) continue;
      const file = join(entry.parentPath, entry.name);
      if (/^src[/\\](?:data|flags|sets)[/\\]/.test(file) || file.endsWith(".data.ts")) continue;
      const source = readFileSync(file, "utf8");
      const directives = source.matchAll(/^[\t ]*(?:\/\/|\/\*|\*)[\t ]*@ts-(nocheck|ignore|expect-error)\b([^\r\n]*)/gm);
      for (const directive of directives) {
        const explanation = directive[2].replace(/\*\/\s*$/, "").trim();
        if (directive[1] !== "expect-error" || explanation.length < 3) {
          problems.push(`${file}:${source.slice(0, directive.index).split("\n").length} @ts-${directive[1]}`);
        }
      }
    }
  }
  expect(problems).toEqual([]);
});
