// Text search uses metadata only. Drawing loaders stay in their own entry points.
import { FLAG_ALIASES } from "./data/aliases.data";
import { SET_ROWS, SHARED_FLAGS, VARIANT_ROWS } from "./data/catalogue-search.data";
import { TAGS } from "./data/catalogue-tags.data";
import type { FlagTagId } from "./data/catalogue-tags.data";
import { FLAG_CODES } from "./data/codes.data";
import { CODE_LOOKUP, NAME_LOOKUP } from "./data/lookups.data";
import { NAMES } from "./data/names.data";
import { geographicTagIds, setTagIds } from "./flag-tag-ids";
import { fold, foldKey } from "./nameFold";
import { mustBeString } from "./svg";

/**
 * The flag collections that can be searched together or individually.
 *
 * @example
 * ```ts
 * import { findFlags, type FlagSet } from "@johnmorrisdotca/hata/search";
 * const set: FlagSet = "maritime-signal";
 * console.log(findFlags("", { set }).length);
 * ```
 */
type FlagSet = "geographic" | "organisation" | "maritime-signal" | "samurai" | "military" | "medieval";
/**
 * Optional tag, set and variant filters for text search and its counts.
 *
 * @example
 * ```ts
 * import { findFlags, type FlagSearchOptions } from "@johnmorrisdotca/hata/search";
 * const options: FlagSearchOptions = { tag: ["stars", "sun"], set: "geographic" };
 * console.log(findFlags("", options).length);
 * ```
 */
type FlagSearchOptions = {
  /** Match any of these catalogue tag IDs. An empty list leaves this filter open. */
  tag?: FlagTagId | readonly FlagTagId[];
  set?: FlagSet;
  /** Include named geographic variants beyond the default flags. */
  variants?: boolean;
};
/**
 * A matching flag's catalogue ID, set and tag IDs.
 *
 * @example
 * ```ts
 * import { findFlags, type FlagMatch } from "@johnmorrisdotca/hata/search";
 * const first: FlagMatch | undefined = findFlags("JP")[0];
 * console.log(first?.id); // "JP"
 * ```
 */
type FlagMatch = {
  /** A default code, a code and variant joined by `--`, or a namespaced set ID. */
  readonly id: string;
  readonly set: FlagSet;
  readonly tagIds: readonly FlagTagId[];
};

type SearchRow = { match: FlagMatch; fields: readonly string[]; variant: boolean };
const shared = new Set(SHARED_FLAGS);
const tagTerms = new Map(TAGS.map((tag) => {
  const { id, parent: _parent, search, ...labels } = tag;
  return [id, new Set([id, ...Object.values(labels), ...Object.values(search).flat()].map(foldKey))];
}));

const addTerms = (terms: Map<string, string[]>, rows: Readonly<Record<string, string | null | undefined>>) => {
  for (const [term, code] of Object.entries(rows)) {
    if (code === null || code === undefined) continue;
    const found = terms.get(code);
    if (found === undefined) terms.set(code, [term]);
    else found.push(term);
  }
};

let index: readonly SearchRow[] | undefined;
const searchRows = (): readonly SearchRow[] => {
  if (index !== undefined) return index;
  const placeTerms = new Map<string, string[]>();
  addTerms(placeTerms, NAME_LOOKUP);
  addTerms(placeTerms, CODE_LOOKUP);
  addTerms(placeTerms, FLAG_ALIASES);
  const namesOf = (code: string): readonly string[] => {
    const names = NAMES[code];
    return [code, ...(names === undefined ? [] : names.slice(0, 2).map(String)), ...(placeTerms.get(code) ?? [])];
  };
  const row = (id: string, set: FlagSet, tagIds: readonly FlagTagId[], fields: readonly string[], variant = false): SearchRow => ({
    match: Object.freeze({ id, set, tagIds }),
    fields: [id, ...fields].map(foldKey),
    variant,
  });
  index = [
    ...FLAG_CODES.map((code) => row(code, "geographic", geographicTagIds(code), namesOf(code))),
    ...SET_ROWS.map(([id, set, group, en, ja]) => row(id, set, setTagIds(id, set, group), [en, ja])),
    ...VARIANT_ROWS.filter(([, , , isDefault]) => !isDefault).map(([id, en, ja]) =>
      row(id, "geographic", geographicTagIds(id), [en, ja, ...namesOf(id.split("--")[0]!)], true)),
  ];
  return index;
};

/**
 * Find flags by code, name, or a catalogue tag's ID, label, Japanese reading or search words.
 * Set and tag filters combine with the text.
 *
 * @param text - The search text. An empty string browses the catalogue.
 * @param options - A set, any of a list of tag IDs, and whether to include extra geographic variants.
 * @returns Matching flags, with exact codes and names before tag hits.
 *
 * @example
 * ```ts
 * import { findFlags } from "@johnmorrisdotca/hata/search";
 *
 * console.log(findFlags("北欧十字").some((flag) => flag.id === "DK")); // true
 * ```
 */
const findFlags = (text = "", options: FlagSearchOptions = {}): FlagMatch[] => {
  const query = mustBeString(text, "text").trim().normalize("NFKC");
  const explicitId = /^(?:[\w-]+--[\w-]+|(?:ics|usn|mil|med|samurai|org):[\w-]+)$/i.test(query);
  const words = fold(query).split(" ").filter(Boolean);
  const wanted = words.join("");
  const exactTags = new Set([...tagTerms].filter(([, terms]) => terms.has(wanted)).map(([id]) => id));
  const asked = typeof options.tag === "string" ? [options.tag] : options.tag ?? [];
  const found: { match: FlagMatch; rank: number }[] = [];
  for (const { match, fields, variant } of searchRows()) {
    if (variant && options.variants !== true) continue;
    if (explicitId && fields[0] !== wanted) continue;
    if (options.set !== undefined && options.set !== match.set) continue;
    if (asked.length > 0 && !asked.some((id) => match.tagIds.includes(id))) continue;

    let rank = 0;
    if (wanted === "" || fields[0] === wanted) rank = 0;
    else if (fields.includes(wanted)) rank = 1;
    else if (fields.some((field) => field.includes(wanted))) rank = 2;
    else if (match.tagIds.some((id) => exactTags.has(id))) rank = 3;
    else if (exactTags.size === 0) {
      const terms = match.tagIds.flatMap((id) => [...(tagTerms.get(id) ?? [])]);
      if (!words.every((word) => fields.some((field) => field.includes(word)) || terms.some((term) => term.includes(word)))) continue;
      rank = 4;
    } else continue;
    found.push({ match, rank: rank * 2 + Number(variant || (rank >= 3 && shared.has(match.id))) });
  }

  return found.sort((left, right) => left.rank - right.rank).map(({ match }) => match);
};

/**
 * Counts of the catalogue tags on the flags matching the same text and filters as `findFlags`.
 *
 * @param text - The search text.
 * @param options - The same filters as `findFlags`.
 * @returns Counts by tag, including inherited tags and zero counts.
 *
 * @example
 * ```ts
 * import { facets } from "@johnmorrisdotca/hata/search";
 * console.log(facets("signal flags").tags["maritime-signal"]); // 58
 * ```
 */
const facets = (text = "", options?: FlagSearchOptions): { tags: Record<FlagTagId, number> } => {
  const tags = Object.fromEntries(TAGS.map(({ id }) => [id, 0])) as Record<FlagTagId, number>;
  for (const flag of findFlags(text, options)) for (const id of flag.tagIds) tags[id] += 1;
  return { tags };
};

export { facets, findFlags };
export type { FlagMatch, FlagSearchOptions, FlagSet };
