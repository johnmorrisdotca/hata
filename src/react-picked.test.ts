// /react-picked (MODULES-2051): the React flag for the flags a page names, which a server build can carry without every flag in the package.
import { existsSync, readFileSync } from "node:fs";

import { createElement } from "react";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { flag } from "./load";
import type { BoundFlag, FlagProps } from "./bind";
import { pickFlags } from "./react-picked";

const table = {
  JP: () => import("./flags/jp"),
  CA: () => import("./flags/ca"),
  "CA 1:1": () => import("./flags/ca.1x1"),
  "AF--de-facto": () => import("./flags/af--de-facto"),
};

// The SVG a hook gives for props, read through a component's render.
const useFlagOf = (useFlag: (props: FlagProps) => BoundFlag | null, props: FlagProps): string | undefined => {
  let svg: string | undefined;
  // biome-ignore lint/correctness/noComponentHookFactories: The probe renders once and is thrown away.
  const Probe = () => {
    svg = useFlag(props)?.svg;

    return null;
  };
  renderToStaticMarkup(createElement(Probe));

  return svg;
};

describe("/react-picked", () => {
  it("draws a flag of the table in a server render, with the box and name of /react", async () => {
    const { Flag, preloadFlags } = pickFlags(table);
    await preloadFlags([{ code: "JP", label: "Japan", size: "medium" }]);
    const html = renderToString(createElement(Flag, { code: "JP", label: "Japan", size: "medium", className: "x" }));
    expect(html).toContain('aria-label="Japan"');
    expect(html).toContain('class="x"');
    expect(html).toContain("height:48px");
    expect(html).toContain(await flag("JP").then((svg) => svg!.slice(5, 60)));
  });

  it("draws nothing for a flag the table does not hold, and gives a variant and a frame's drawing as flag() does", async () => {
    const { Flag, preloadFlags, useFlag } = pickFlags(table);
    await preloadFlags([{ code: "FR" }, { code: "AF", variant: "de-facto", label: "Afghanistan" }, { code: "CA", shape: "1:1", label: "Canada" }, { code: "JP", shape: "round", label: "Japan" }]);
    expect(renderToStaticMarkup(createElement(Flag, { code: "FR" }))).toBe("");
    expect(useFlagOf(useFlag, { code: "AF", variant: "de-facto", label: "Afghanistan" })).toBe(await flag("AF", { variant: "de-facto" }));
    expect(useFlagOf(useFlag, { code: "CA", shape: "1:1", label: "Canada" })).toBe(await flag("CA", { shape: "1:1" }));
    expect(renderToStaticMarkup(createElement(Flag, { code: "JP", shape: "round", label: "Japan" }))).toContain("border-radius:50%");
  });

  it("names a flag by its code unless the page gives the names", async () => {
    const plain = pickFlags(table);
    await plain.preloadFlags([{ code: "JP" }]);
    expect(renderToStaticMarkup(createElement(plain.Flag, { code: "JP" }))).toContain('aria-label="JP"');
    const named = pickFlags(table, () => import("./names"));
    await named.preloadFlags([{ code: "JP" }, { code: "JP", lang: "ja" }]);
    expect(renderToStaticMarkup(createElement(named.Flag, { code: "JP" }))).toContain('aria-label="Japan"');
    expect(renderToStaticMarkup(createElement(named.Flag, { code: "JP", lang: "ja" }))).toContain('aria-label="日本"');
  });

  it("refuses a date without a variant, and a code that is not a string", async () => {
    const { preloadFlags } = pickFlags(table);
    await expect(preloadFlags([{ code: "CA", date: "1962" }])).rejects.toThrow(TypeError);
    expect(() => preloadFlags([{ code: 1 as unknown as string }])).toThrow(TypeError);
  });
});

describe("the built /react-picked", () => {
  it("imports no flag, no table of flags, no manifest and no other entry but its own", () => {
    if (!existsSync("dist/react-picked.js")) throw new Error("dist is not built: run pnpm build first (pnpm check does)");
    const built = readFileSync("dist/react-picked.js", "utf8");
    const imports = [...built.matchAll(/^import .* from "(.*)";|import\("(.*)"\)/gm)].map((match) => match[1] ?? match[2]);
    expect(imports).toEqual(["react"]);
    expect(built).not.toContain("<path");
    expect(built.length).toBeLessThan(16 * 1024);
  });
});
