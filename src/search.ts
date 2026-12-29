// The entry @johnmorrisdotca/hata/search: finding flags by what is on them. Each flag's colours as exact hex values
// with the share of the flag each covers, its tags (stripes, stars, a cross, an emblem) with the source of each, and
// the flags that have the colours and the tags asked for. Data only, kept out of the main entry, /load and the
// flags, so that no page pays for it unless it searches.

import { FLAG_ALIASES } from "./data/aliases.data";
import { FLAG_CODES } from "./data/codes.data";
import { COLOUR_NAMES as NAMES, COLOURS } from "./data/colours.data";
import { FLAG_EMOJI } from "./data/lookups.data";
import { TAG_NAMES, TAG_SOURCES as SOURCES, TAGS as MOTIFS } from "./data/tags.data";
import type { ColourName, FlagColour, FlagTag, TagName, TagSource } from "./manifest.types";
import { mustBeString } from "./svg";

/**
 * The names a flag's colour can have, in the order a colour picker shows them: a closed list, so a page can draw a
 * chip for each. Frozen.
 *
 * @example
 * ```ts
 * import { COLOUR_NAMES } from "@johnmorrisdotca/hata/search";
 *
 * console.log(COLOUR_NAMES); // ["red", "orange", "yellow", "green", "light-blue", "blue", "purple", "brown", "black", "grey", "white"]
 * ```
 */
const COLOUR_NAMES: readonly ColourName[] = Object.freeze([...NAMES]);

// A flag "has" a colour when the colours of that name cover at least this share of it, and has "only" the colours
// asked for when no other name covers more than OTHER.
const HAS = 0.01;
const OTHER = 0.03;

const EMPTY: readonly FlagColour[] = Object.freeze([]);
const read = new Map<string, readonly FlagColour[]>();
const coloursAt = (key: string): readonly FlagColour[] => {
  const found = COLOURS[key];
  if (found === undefined) return EMPTY;
  if (typeof found === "string") return coloursAt(found);
  let made = read.get(key);
  if (made === undefined) {
    made = Object.freeze(found.map(([hex, share, name]) => Object.freeze({ hex, share, name: NAMES[name]! })));
    read.set(key, made);
  }

  return made;
};
const NO_TAGS: readonly FlagTag[] = Object.freeze([]);
const readTags = new Map<string, readonly FlagTag[]>();
const tagsAt = (key: string): readonly FlagTag[] => {
  const found = MOTIFS[key];
  if (found === undefined) return NO_TAGS;
  if (typeof found === "string") return tagsAt(found);
  let made = readTags.get(key);
  if (made === undefined) {
    made = Object.freeze(found.map(([tag, source]) => Object.freeze({ tag: TAG_NAMES[tag]!, source: SOURCES[source]! })));
    readTags.set(key, made);
  }

  return made;
};
const normal = (code: string): string => {
  const written = mustBeString(code, "code").trim().toUpperCase().replace(/_/g, "-");

  return FLAG_ALIASES[written] ?? written;
};

/**
 * A flag's colours, the one that covers most of it first: each an exact hex as the drawing has it, the share of the
 * flag it covers and its name. Measured from the flag's own drawing, never from a frame or a crop
 * (`manifest(code).colours` is the same list).
 *
 * @param code - A flag's code in any case: "JP", "jp-13", "CA_ON"; a former country by its code or one of its aliases.
 * @param options - `variant`: the `id` of another of the place's flags (`variantsOf(code)`), such as Afghanistan's "de-facto".
 * @returns The colours, frozen; an empty list when the code has no flag here, or no such variant.
 * @throws TypeError when `code` or `options.variant` is not a string.
 *
 * @example
 * ```ts
 * import { coloursOf } from "@johnmorrisdotca/hata/search";
 *
 * console.log(coloursOf("JP"));                          // [{ hex: "#ffffff", share: 0.8116, name: "white" }, { hex: "#bc002d", share: 0.1884, name: "red" }]
 * console.log(coloursOf("FR").map((one) => one.name));   // ["blue", "red", "white"]
 * console.log(coloursOf("AF", { variant: "de-facto" })); // the Taliban's flag: white and black
 * console.log(coloursOf("XX"));                          // []
 * ```
 */
const coloursOf = (code: string, options?: { variant?: string }): readonly FlagColour[] => {
  const key = normal(code);
  if (options?.variant === undefined) return coloursAt(key);

  return coloursAt(`${key}--${mustBeString(options.variant, "variant")}`);
};

/**
 * The names a flag's tag can have, in the order `tagsOf` gives them: a closed list, so a page can draw a chip for
 * each. Frozen. docs/tags.md says when each applies.
 *
 * @example
 * ```ts
 * import { FLAG_TAGS } from "@johnmorrisdotca/hata/search";
 *
 * console.log(FLAG_TAGS.includes("stars"), FLAG_TAGS.length); // true 22
 * ```
 */
const FLAG_TAGS: readonly TagName[] = Object.freeze([...TAG_NAMES]);

/**
 * Where a tag can come from, the most trusted first: `reviewed` (a person looked), `computed` (measured from the
 * drawing with no judgement), `wikidata` (the flag's Wikidata item says so) and `unreviewed` (an automated guess
 * nobody has checked). Frozen.
 *
 * @example
 * ```ts
 * import { TAG_SOURCES } from "@johnmorrisdotca/hata/search";
 *
 * console.log(TAG_SOURCES); // ["reviewed", "computed", "wikidata", "unreviewed"]
 * ```
 */
const TAG_SOURCES: readonly TagSource[] = Object.freeze([...SOURCES]);

/**
 * What is on a flag, as tags from the closed list, each with where it comes from. A tag that is `unreviewed` is a
 * guess: show it as one, or leave it out. A flag with no tag yet has an empty list, which does not say it is plain.
 * `manifest(code).tags` has the same tags with what each rests on.
 *
 * @param code - A flag's code in any case: "JP", "jp-13", "CA_ON"; a former country by its code or one of its aliases.
 * @param options - `variant`: the `id` of another of the place's flags (`variantsOf(code)`), such as Afghanistan's "de-facto".
 * @returns The tags, frozen, in the order of `FLAG_TAGS`; an empty list when the code has no flag here, no such variant, or no tag yet.
 * @throws TypeError when `code` or `options.variant` is not a string.
 *
 * @example
 * ```ts
 * import { tagsOf } from "@johnmorrisdotca/hata/search";
 *
 * console.log(tagsOf("DE")); // [{ tag: "plain", source: "computed" }, { tag: "stripes-horizontal", source: "computed" }]
 * console.log(tagsOf("DK")); // [{ tag: "cross", source: "wikidata" }, { tag: "nordic-cross", source: "wikidata" }]
 * console.log(tagsOf("XX")); // []
 * ```
 */
const tagsOf = (code: string, options?: { variant?: string }): readonly FlagTag[] => {
  const key = normal(code);
  if (options?.variant === undefined) return tagsAt(key);

  return tagsAt(`${key}--${mustBeString(options.variant, "variant")}`);
};

/**
 * The colours and features a flag must have, and where to look for it.
 *
 * @example
 * ```ts
 * import { flagsWith, type FlagFilter } from "@johnmorrisdotca/hata/search";
 * const filter: FlagFilter = { within: "JP", colours: ["white"], features: ["emblem"] };
 * console.log(flagsWith(filter));
 * ```
 */
type FlagFilter = {
  colours?: readonly ColourName[];
  only?: boolean;
  features?: readonly TagName[];
  tags?: readonly TagName[];
  sources?: readonly TagSource[];
  within?: string | readonly string[];
};

const scopeOf = (within: FlagFilter["within"]) => {
  if (Array.isArray(within)) {
    const codes = new Set(within.map((code) => normal(code)));
    return (code: string) => codes.has(code);
  }
  const scope = mustBeString(within === undefined ? "all" : within, "within").trim().toUpperCase();
  if (scope === "ALL") return () => true;
  if (scope === "COUNTRIES") return (code: string) => code.length === 2 && Object.hasOwn(FLAG_EMOJI, code);
  if (scope === "RESERVED") return (code: string) => code.length === 2 && !Object.hasOwn(FLAG_EMOJI, code);
  if (scope === "HISTORICAL") return (code: string) => code.length > 2 && !code.includes("-");
  if (scope === "SUBDIVISIONS") return (code: string) => code.includes("-");
  return (code: string) => code.startsWith(`${scope}-`);
};

const emptyCounts = <T extends string>(names: readonly T[]) => Object.fromEntries(names.map((name) => [name, 0])) as Record<T, number>;
type Counts = { features: Record<TagName, number>; colours: Record<ColourName, number> };

const matching = (query: FlagFilter, counts?: Counts): string[] => {
  const listOf = <T extends string>(given: readonly T[] | undefined, all: readonly T[], what: string, list: string, whenLeftOut: readonly T[]): readonly T[] => {
    if (given === undefined) return whenLeftOut;
    if (!Array.isArray(given) || !given.every((name) => all.includes(name))) throw new TypeError(`${what} must be a list of names of ${list}: ${all.join(", ")}`);

    return given;
  };
  if (typeof query !== "object" || query === null) throw new TypeError("flagsWith takes { colours, only, features, tags, sources, within }");
  const asked = listOf(query.colours, NAMES, "colours", "COLOUR_NAMES", []);
  const tags = [...listOf(query.tags, TAG_NAMES, "tags", "FLAG_TAGS", []), ...listOf(query.features, TAG_NAMES, "features", "FLAG_TAGS", [])];
  const sources = listOf(query.sources, SOURCES, "sources", "TAG_SOURCES", SOURCES);
  const inScope = scopeOf(query.within);
  const found: string[] = [];
  for (const key of FLAG_CODES) {
    if (!inScope(key)) continue;
    const shares = new Map<ColourName, number>();
    for (const one of coloursAt(key)) shares.set(one.name, (shares.get(one.name) ?? 0) + one.share);
    if (!asked.every((name) => (shares.get(name) ?? 0) >= HAS)) continue;
    const has = tagsAt(key).filter((one) => sources.includes(one.source));
    if (!tags.every((tag) => has.some((one) => one.tag === tag))) continue;
    const extra = query.only === true ? [...shares].filter(([name, share]) => !asked.includes(name) && share > OTHER) : [];
    if (extra.length === 0) found.push(key);
    if (counts === undefined) continue;
    // With "only", adding the one extra colour can bring a flag back into the results.
    if (extra.length === 1) counts.colours[extra[0]![0]] += 1;
    if (extra.length > 0) continue;
    for (const one of has) counts.features[one.tag] += 1;
    for (const [name, share] of shares) if (share >= HAS) counts.colours[name] += 1;
  }

  return found;
};

/**
 * The flags that have every colour and every tag asked for. A flag has a colour when the colours of that name cover
 * at least 1% of it. With `only`, the flags with those colours and no other: no other name covers more than 3% of
 * the flag, so a small emblem does not keep Mexico out of "green, white and red". A flag has a tag when one of the
 * `sources` gives it: every source when left out, or only the ones named, to leave the guesses out.
 *
 * @param query - `colours`: the names to look for, of `COLOUR_NAMES`. `only`: true to leave out a flag with another
 *   colour. `features` and `tags`: the tags to look for, of `FLAG_TAGS`. `sources`: the tag sources that count, of `TAG_SOURCES`.
 *   `within`: all flags by default, "countries", "reserved", "historical", "subdivisions", a country's code for
 *   its subdivisions, or a list of flag codes. With no colours and no tags, every flag in scope is found (with `only`, none).
 * @returns The codes, in the order of `FLAG_CODES`; a place's default flag is the one looked at.
 * @throws TypeError for an invalid list of colours, features, tags or sources, or a scope other than a string or list of strings.
 *
 * @example
 * ```ts
 * import { flagsWith } from "@johnmorrisdotca/hata/search";
 *
 * console.log(flagsWith({ colours: ["red", "white"], only: true }).includes("JP")); // true
 * console.log(flagsWith({ colours: ["green", "white", "orange"], only: true }));    // Ireland, Côte d'Ivoire, India, Niger …
 * console.log(flagsWith({ tags: ["nordic-cross"] }));                               // Denmark, Finland, Iceland, Norway, Sweden …
 * console.log(flagsWith({ tags: ["stripes-horizontal"], sources: ["reviewed", "computed"], colours: ["yellow"] })); // Germany, Ukraine …
 * ```
 */
const flagsWith = (query: FlagFilter): string[] => matching(query);

/**
 * Count the flags that would match after adding each feature or colour to the current filters.
 *
 * @param query - The same filters as `flagsWith`, defaulting to all flags.
 * @returns The matching codes and the counts for every feature and colour, including zero.
 * @example
 * ```ts
 * import { flagCounts } from "@johnmorrisdotca/hata/search";
 * const result = flagCounts({ within: ["JP", "PL", "US"], colours: ["red"] });
 * console.log(result.colours.white, result.features.stars); // 3, 1
 * ```
 */
const flagCounts = (query: FlagFilter = {}) => {
  const counts = { features: emptyCounts(FLAG_TAGS), colours: emptyCounts(COLOUR_NAMES) };
  return { codes: matching(query, counts), ...counts };
};

export { COLOUR_NAMES, coloursOf, flagCounts, FLAG_TAGS, flagsWith, TAG_SOURCES, tagsOf };
export type { ColourName, FlagColour, FlagFilter, FlagTag, TagName, TagSource };

export { TAGS } from "./data/catalogue-tags.data";
export type { FlagTagDefinition, FlagTagId, FlagTagLanguage } from "./data/catalogue-tags.data";
export { facets, findFlags } from "./find-flags";
export type { FlagMatch, FlagSearchOptions, FlagSet } from "./find-flags";
