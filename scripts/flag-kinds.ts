import { MILITARY } from "../src/sets/military.data.ts";
import type { VariantSet, VariantSpec } from "./data-config.ts";
import { HISTORIC } from "./historic-flags.ts";

const descriptions: Record<string, { en: string; ja: string }> = {
  "gb-white-ensign": {
    en: "The Royal Navy's White Ensign has a red cross on white and the Union Flag in the canton.",
    ja: "イギリス海軍の軍艦旗です。白地に赤い十字があり、旗竿側の上隅にユニオン・フラッグがあります。",
  },
  "jp-ijn-ensign": {
    en: "The Imperial Japanese Navy flew this sixteen-ray ensign until 1945.",
    ja: "旧日本海軍が1945年まで掲げた十六条旭日旗です。",
  },
};

// The military set already records the source, dates and any reconstruction. Keep its ids
// separate from the place's ids and use the same drawings for both.
const military = (slug: string): VariantSpec => {
  const record = MILITARY.find((one) => one.id === `mil:${slug}`);
  if (record === undefined || (record.group !== "ensign" && record.group !== "war") || record.restricted !== undefined) {
    throw new Error(`No public ensign or war flag for ${slug}`);
  }
  const ensign = record.group === "ensign";
  // The sources describe these flags. Claims about legal restrictions need a law or a government source.
  const about = descriptions[slug] ?? record.about;
  return {
    id: slug.slice(3),
    name: record.name.en,
    nameJa: record.name.ja,
    status: "documented",
    kind: ensign ? "war-ensign" : "war-flag",
    usage: ensign ? "warships" : "armed-forces",
    from: record.dates?.from ?? null,
    until: record.dates?.until ?? null,
    why: `${about.en} ${record.note.en}`,
    whyJa: `${about.ja}${record.note.ja}`,
    source: record.source.url,
    sourceKind: record.source.kind,
    file: record.source.file ?? null,
    military: slug,
  };
};

const withEnsigns = (code: string, ...slugs: string[]): VariantSet => {
  const set = HISTORIC[code]!;
  return { ...set, variants: [...set.variants, ...slugs.map(military)] };
};

const withNational = (country: string, en: string, ja: string, flag: VariantSpec): VariantSet => ({
  disputed: false,
  default: "national",
  variants: [
    {
      id: "national",
      name: "National flag",
      nameJa: "国旗",
      status: "documented",
      from: null,
      until: null,
      why: en,
      whyJa: ja,
      source: `https://commons.wikimedia.org/wiki/File:Flag_of_${country}.svg`,
      sourceKind: "reference",
      file: null,
    },
    flag,
  ],
});

const spanishCivil: VariantSpec = {
  id: "civil",
  name: "Plain red and yellow civil flag",
  nameJa: "紋章のない赤と黄の民間旗",
  status: "documented",
  kind: "civil",
  usage: "public",
  from: null,
  until: null,
  why: "The civil flag may be plain. This version keeps the red and yellow bands of the national flag without the arms.",
  whyJa: "民間では紋章のない旗も使えます。国旗の赤と黄の帯をそのまま使い、紋章を省いたものです。",
  source: "https://www.boe.es/eli/es/rd/1981/12/18/2964",
  sourceKind: "official",
  file: "Flag of Spain.svg",
};

const KIND_VARIANTS: Readonly<Record<string, VariantSet>> = {
  AU: withEnsigns("AU", "au-naval-ensign"),
  BE: withNational("Belgium", "The national flag has three vertical bands of black, yellow and red.", "国旗は黒、黄、赤の縦三色旗です。", military("be-naval-ensign")),
  DE: withEnsigns("DE", "de-naval-ensign"),
  DK: withNational("Denmark", "The national flag has a white cross on a rectangular red field.", "長方形の赤い地に白い十字がある国旗です。", military("dk-naval-ensign")),
  ES: { ...HISTORIC.ES!, variants: [...HISTORIC.ES!.variants, spanishCivil] },
  FI: withNational("Finland", "The national flag has a blue cross on white, with the crossing toward the hoist.", "白地に青い十字がある国旗です。十字の交点は旗竿側に寄っています。", military("fi-naval-ensign")),
  GB: withEnsigns("GB", "gb-white-ensign"),
  GR: withEnsigns("GR", "gr-naval-ensign"),
  IN: withEnsigns("IN", "in-naval-ensign"),
  JP: withEnsigns("JP", "jp-jmsdf-ensign", "jp-ijn-ensign"),
  NZ: withEnsigns("NZ", "nz-naval-ensign"),
  PE: withNational("Peru", "The national flag has three vertical bands of red, white and red.", "国旗は赤、白、赤の縦三色旗です。", military("pe-war-flag")),
  PL: withEnsigns("PL", "pl-naval-ensign", "pl-naval-ensign-1919"),
};

export { KIND_VARIANTS };
