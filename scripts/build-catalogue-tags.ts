// Builds browsing tags from the published records and their evidence tables. This step reads metadata only.
import { writeFileSync } from "node:fs";
import { LEFT_OUT, RECORDS, RESTRICTED_ROWS } from "../src/data/manifest.data.ts";
import { TAG_NAMES, TAGS as MOTIFS } from "../src/data/tags.data.ts";
import { ORGANISATIONS } from "../src/organisations.data.ts";
import { MEDIEVAL } from "../src/sets/medieval.data.ts";
import { MILITARY } from "../src/sets/military.data.ts";
import { SAMURAI } from "../src/sets/samurai.data.ts";
import { SIGNALS } from "../src/sets/signals.data.ts";
import type { Variant } from "../src/manifest.types.ts";
import { TAG_LANGUAGES, TAGS } from "./catalogue-tags.ts";
import type { FlagTagId } from "./catalogue-tags.ts";

const byId = new Map<string, (typeof TAGS)[number]>(TAGS.map((tag) => [tag.id, tag]));
const ids = (assigned: readonly string[]): FlagTagId[] => {
  const expanded = new Set<FlagTagId>();
  for (const assignedId of assigned) {
    for (let id: string | undefined = assignedId; id !== undefined;) {
      const definition = byId.get(id);
      if (definition === undefined) throw new Error(`Unknown catalogue tag: ${id}`);
      if (expanded.has(definition.id)) break;
      expanded.add(definition.id);
      id = definition.parent;
    }
  }
  return [...expanded].sort();
};

// ISO 3166 gives two-letter codes to territories and special areas too. Use regional for those flags and for
// first-level subdivisions. Keep the former entities together under historical, using the manifest's era field.
const TERRITORIES = new Set("AI AS AW AX BL BM BQ BV CC CP CX EH FK FO GF GG GI GL GP GS GU HK HM IC IM IO JE KY MF MO MP MQ MS NC NF PF PM PN PR RE SH SJ SX TC TF TK UM VG VI WF YT".split(" "));
const placeKind = (place: { code: string; historical?: unknown }): FlagTagId => {
  if (place.historical !== undefined) return "historical";
  return place.code.length === 2 && !TERRITORIES.has(place.code) ? "national" : "regional";
};

const pictureMotifs = (key: string): readonly string[] => {
  const row = MOTIFS[key];
  return typeof row === "string" ? pictureMotifs(row) : (row ?? []).map(([index]) => TAG_NAMES[index]!);
};

const variantIds = (code: string, kind: FlagTagId, variant: Variant): FlagTagId[] => ids([
  kind,
  ...(variant.status === "historical" ? ["historical"] : []),
  ...pictureMotifs(`${code}--${variant.id}`),
]);

const geoIds: Record<string, FlagTagId[]> = {};
for (const record of RECORDS) {
  const current = record.variants.find((variant) => variant.default);
  geoIds[record.code] = ids([
    placeKind(record),
    ...record.tags.map(({ tag }) => tag),
    ...(current?.status === "historical" ? ["historical"] : []),
  ]);
}
const variants = [...RECORDS, ...LEFT_OUT].flatMap((place) => place.variants?.map((variant) => {
  const id = `${place.code}--${variant.id}`;
  geoIds[id] = variantIds(place.code, placeKind(place), variant);
  return [id, variant.name, variant.nameJa, variant.default] as const;
}) ?? []);
for (const { code, variant } of RESTRICTED_ROWS) {
  const place = RECORDS.find((record) => record.code === code) ?? LEFT_OUT.find((record) => record.code === code);
  if (place === undefined) throw new Error(`Unknown place for restricted variant: ${code}`);
  geoIds[`${code}--${variant.id}`] = variantIds(code, placeKind(place), variant);
}

// The set category is sourced by the set itself. The medieval cross group lists banners of the cross.
// A few additional motifs have explicit descriptions on their individual records.
const setKinds = {
  organisation: ids(["organisation"]),
  "maritime-signal": ids(["maritime-signal"]),
  samurai: ids(["samurai"]),
  military: ids(["military"]),
  medieval: ids(["medieval"]),
  "medieval:cross": ids(["medieval", "cross"]),
  "org:eu": ids(["organisation", "stars"]), // The record specifies twelve stars arranged in a ring.
  "org:oic": ids(["organisation", "crescent"]), // The set record's source describes a crescent.
};
const setRows = (kind: FlagTagId, rows: readonly { id: string; group?: string; name: { en: string; ja: string }; restricted?: unknown }[]) =>
  rows.filter((row) => row.restricted === undefined).map(({ id, group, name }) => [id, kind, group ?? "", name.en, name.ja] as const);
const sets = [
  ...setRows("organisation", ORGANISATIONS),
  ...setRows("maritime-signal", SIGNALS),
  ...setRows("samurai", SAMURAI),
  ...setRows("military", MILITARY),
  ...setRows("medieval", MEDIEVAL),
];

const header = "// Made by scripts/build-catalogue-tags.ts. Do not edit by hand.\n";
const write = (name: string, body: string) => writeFileSync(new URL(`../src/data/${name}.ts`, import.meta.url), header + body);
const lines = (rows: readonly unknown[]) => rows.map((row) => `  ${JSON.stringify(row)},`).join("\n");
const entries = (rows: Record<string, FlagTagId[]>) => Object.entries(rows).map(([id, tags]) => `  ${JSON.stringify(id)}: ${JSON.stringify(tags)},`).join("\n");
write("catalogue-tags.data", `export type FlagTagId = ${TAGS.map(({ id }) => JSON.stringify(id)).join(" | ")};
export type FlagTagLanguage = ${TAG_LANGUAGES.map((language) => JSON.stringify(language)).join(" | ")};
export type FlagTagDefinition = Readonly<Record<FlagTagLanguage, string> & {
  id: FlagTagId;
  reading: string;
  parent?: FlagTagId;
  search: Readonly<Record<FlagTagLanguage, readonly string[]>>;
}>;

const definitions: readonly FlagTagDefinition[] = [
${lines(TAGS)}
];

export const TAGS = Object.freeze(definitions.map((tag) => {
  for (const words of Object.values(tag.search)) Object.freeze(words);
  Object.freeze(tag.search);
  return Object.freeze(tag);
}));
`);
write("catalogue-tag-ids.data", `import type { FlagTagId } from "./catalogue-tags.data";

export const GEO_TAG_IDS: Readonly<Partial<Record<string, readonly FlagTagId[]>>> = {
${entries(geoIds)}
};

export const SET_TAG_IDS: Readonly<Partial<Record<string, readonly FlagTagId[]>>> = {
${entries(setKinds)}
};
`);
write("catalogue-search.data", `import type { FlagTagId } from "./catalogue-tags.data";

export const VARIANT_ROWS: readonly (readonly [id: string, en: string, ja: string, isDefault: boolean])[] = [
${lines(variants)}
];

export const SET_ROWS: readonly (readonly [id: string, kind: FlagTagId, group: string, en: string, ja: string])[] = [
${lines(sets)}
];
`);
console.log(`Catalogue tags: ${TAGS.length} definitions, ${RECORDS.length} defaults, ${variants.length} listed variants, ${sets.length} set flags`);
