import type { Framing } from "../src/manifest-framing.types.ts";
import type { FlagRecord } from "../src/manifest.types.ts";
import { HISTORICAL, RESERVED } from "./data-config.ts";

type Shape = "4:3" | "1:1" | "round";
type Flag = Pick<FlagRecord, "code" | "sameAs" | "width" | "height"> & {
  framings: Record<Shape, Pick<Framing, "method"> & { crop: Pick<Framing["crop"], "at"> }>;
};

function selectFlags(flags: readonly Flag[], args: string[]) {
  if (args.length === 0) return flags;
  if (args.length !== 2 || args[0] !== "--only") {
    throw new Error("Use --only jp,ca,us / --only jp,ca,us のように指定してください");
  }
  const wanted = new Set(args[1]!.split(",").map((code) => code.trim().toUpperCase()));
  if (wanted.has("")) throw new Error("Empty code / コードが空です");
  const selected = flags.filter((flag) => wanted.has(flag.code));
  for (const flag of selected) wanted.delete(flag.code);
  if (wanted.size) throw new Error(`No default flag / 既定の旗がありません (${[...wanted].join(", ")})`);
  return selected;
}

function groupOf(code: string) {
  if (Object.hasOwn(HISTORICAL, code)) return "historical";
  if (Object.hasOwn(RESERVED, code)) return "reserved";
  return code.includes("-") ? code.split("-")[0]!.toLowerCase() : "country";
}

function imageOf(flag: Flag, shape?: Shape) {
  const code = flag.code.toLowerCase();
  if (!shape || flag.framings[shape].method !== "adapted") return code;
  const frame = shape === "4:3" ? "4x3" : "1x1";
  return `${(flag.sameAs ?? flag.code).toLowerCase()}.${frame}`;
}

function stylesheet(flags: readonly Flag[], base = "./svg") {
  const rules = flags.map((flag) => {
    const background = (shape: Shape) => {
      const { method, crop } = flag.framings[shape];
      const image = `url("${base}/${imageOf(flag, shape)}.svg")`;
      if (shape === "round" && method === "contain") {
        const width = (100 * flag.width / Math.hypot(flag.width, flag.height)).toFixed(4);
        return `${image} no-repeat center / ${width}% auto #e6e6e6`;
      }
      const position = method === "crop" ? crop.at.replace("centre", "center") : "center";
      const size = method === "crop" || method === "cover" ? "cover" : "contain";
      return `${image} no-repeat ${position} / ${size}`;
    };
    const code = imageOf(flag);
    return `.hata-${code} {
  display: inline-block;
  height: 1em;
  aspect-ratio: ${flag.width} / ${flag.height};
  background: url("${base}/${code}.svg") no-repeat center / contain;
  --hata-4x3: ${background("4:3")};
  --hata-1x1: ${background("1:1")};
  --hata-round: ${background("round")};
}`;
  });
  return `${rules.join("\n")}
.hata-4x3 { aspect-ratio: 4 / 3; background: var(--hata-4x3); }
.hata-1x1 { aspect-ratio: 1; background: var(--hata-1x1); }
.hata-round { aspect-ratio: 1; background: var(--hata-round); border-radius: 50%; }
`;
}

function sprite(flags: readonly Flag[], svgOf: (code: string) => string) {
  const symbols = flags.map((flag) => {
    const code = imageOf(flag);
    const owner = (flag.sameAs ?? flag.code).toLowerCase();
    // Shared drawings carry their owner's IDs and references. Each copy needs its own names in a single document.
    return svgOf(code)
      .replaceAll(`hata-${owner}-`, `hata-art-${code}-`)
      .replace(/^<svg\b/, `<symbol id="hata-${code}"`)
      .replace(/<\/svg>$/, "</symbol>");
  });
  return `<svg xmlns="http://www.w3.org/2000/svg">
${symbols.join("\n")}
</svg>
`;
}

function* flagFiles(flags: readonly Flag[], svgOf: (code: string) => string) {
  const groups = new Map<string, Flag[]>();
  for (const flag of flags) {
    const group = groupOf(flag.code);
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group)!.push(flag);
  }
  yield { name: "all", count: flags.length, css: stylesheet(flags), sprite: sprite(flags, svgOf) };
  for (const [name, members] of groups) {
    yield { name, count: members.length, css: stylesheet(members, "../svg"), sprite: sprite(members, svgOf) };
  }
}

export { flagFiles, groupOf, imageOf, selectFlags, sprite, stylesheet };
