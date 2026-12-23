// The entry @johnmorrisdotca/hata/organisations: the flags of international organisations, apart from the countries'
// so that a page with countries only does not pay for them. Ids are `org:<slug>` ("org:eu"), a namespace no ISO 3166
// code can be in. Every function reads the table in organisations.data.ts, so adding an organisation is one record.
//
// Every function is pure and works on strings: no DOM, no network, the same answer on a server and in a browser.

import { ORGANISATION_LOADERS, ORGANISATIONS } from "./organisations.data";
import { svg as EUROPEAN_UNION } from "./sets/organisations/eu";
import type { FlagTagId } from "./data/catalogue-tags.data";
import { setTagIds } from "./flag-tag-ids";
import { mustBeString } from "./svg";

/**
 * The id of an organisation's flag, written exactly as this package writes it: `org:` and a lower-case slug.
 * Country and region codes never contain a colon, so no organisation id can be taken for one.
 *
 * @example
 * ```ts
 * import { type OrganisationId } from "@johnmorrisdotca/hata/organisations";
 *
 * const european: OrganisationId = "org:eu";
 * console.log(european);
 * ```
 */
type OrganisationId = (typeof ORGANISATIONS)[number]["id"];

/**
 * Every organisation id with a flag, in the order of the table.
 *
 * @example
 * ```ts
 * import { ORGANISATION_IDS } from "@johnmorrisdotca/hata/organisations";
 *
 * console.log(ORGANISATION_IDS); // ["org:eu", "org:caricom", …]
 * ```
 */
const ORGANISATION_IDS: readonly OrganisationId[] = ORGANISATIONS.map((one) => one.id);

// The drawings held in this entry, answered at once by `organisationFlag`: the European Union's.
const HELD: Readonly<Record<string, string>> = { "org:eu": EUROPEAN_UNION };

const BY_ID: ReadonlyMap<string, (typeof ORGANISATIONS)[number]> = new Map(ORGANISATIONS.map((one) => [one.id, one]));

/**
 * True for one of the ids with a flag here, written exactly as this package writes it: "org:eu". Lower case is
 * required, and a country's code ("JP") is not an organisation's id; `organisationId` is the forgiving one.
 *
 * @param value - Anything.
 * @returns `true` when `value` is a string in `ORGANISATION_IDS`, and `false` for anything else, never throwing.
 *
 * @example
 * ```ts
 * import { isOrganisationId } from "@johnmorrisdotca/hata/organisations";
 *
 * console.log(isOrganisationId("org:eu")); // true
 * console.log(isOrganisationId("ORG:EU")); // false: see organisationId
 * console.log(isOrganisationId("EU"));     // false: no ISO code is an id here
 * ```
 */
const isOrganisationId = (value: unknown): value is OrganisationId => typeof value === "string" && BY_ID.has(value);

/**
 * The id of an organisation's flag, from an id written loosely: either case, with spaces around it. The `org:` may
 * be left off ("EU", " eu ").
 *
 * @param input - An id, with or without `org:`, in any case.
 * @returns The id as this package writes it (`"org:eu"`), or `null` when it is no id or the organisation has no flag here.
 * @throws TypeError when `input` is not a string.
 *
 * @example
 * ```ts
 * import { organisationId } from "@johnmorrisdotca/hata/organisations";
 *
 * console.log(organisationId("ORG:EU")); // "org:eu"
 * console.log(organisationId(" eu "));   // "org:eu"
 * console.log(organisationId("org:xx")); // null
 * ```
 */
const organisationId = (input: string): OrganisationId | null => {
  const written = mustBeString(input, "id").trim().toLowerCase();
  const id = written.startsWith("org:") ? written : `org:${written}`;

  return isOrganisationId(id) ? id : null;
};

/**
 * An organisation's flag as an SVG string, the same kind of string a country's module holds: it has a viewBox and no
 * width or height. `frame()` and `toDataUri()` from the main entry take it like any other. The entry holds the drawing of the
 * European Union (the flag drawn for this package), so this answers at once; the bodies taken from Wikimedia Commons are drawings
 * of their own, loaded on demand: `loadOrganisationFlag` gives any of them.
 *
 * @param id - An organisation's id, in any case, with or without `org:` ("org:eu", "EU").
 * @returns The SVG string, or `null` when the id has no flag here or its drawing is not held in this entry (see `loadOrganisationFlag`).
 * @throws TypeError when `id` is not a string.
 *
 * @example
 * ```ts
 * import { frame } from "@johnmorrisdotca/hata";
 * import { organisationFlag } from "@johnmorrisdotca/hata/organisations";
 *
 * const european = organisationFlag("org:eu"); // "<svg …>"
 * console.log(european === null ? null : frame(european, { shape: "round", label: "European Union" }));
 * console.log(organisationFlag("org:xx"));     // null
 * ```
 */
const organisationFlag = (id: string): string | null => {
  const known = organisationId(id);

  return known === null ? null : (HELD[known] ?? null);
};

/**
 * Any organisation's flag as an SVG string, loaded when it is asked for: each drawing is a module of its own
 * (`@johnmorrisdotca/hata/organisations/<slug>`), so a page carries the drawings it asks for and no others. The same string
 * `organisationFlag` gives for the European Union, and the drawing of each body taken from Wikimedia Commons.
 *
 * @param id - An organisation's id, in any case, with or without `org:` ("org:caricom", "CARICOM").
 * @returns The SVG string, or `null` when the id has no flag here.
 * @throws TypeError, as a rejection, when `id` is not a string.
 *
 * @example
 * ```ts
 * import { loadOrganisationFlag } from "@johnmorrisdotca/hata/organisations";
 *
 * console.log((await loadOrganisationFlag("org:caricom"))?.startsWith("<svg")); // true
 * console.log(await loadOrganisationFlag("org:xx"));                            // null
 * ```
 */
const loadOrganisationFlag = async (id: string): Promise<string | null> => {
  const known = organisationId(id);
  const load = known === null ? undefined : ORGANISATION_LOADERS[known];

  return load === undefined ? null : (await load()).svg;
};

/**
 * An organisation's name, in English or Japanese: what a screen reader should say for the flag, or a caption. Any
 * language tag that starts with `ja` is Japanese; anything else is English.
 *
 * @param id - An organisation's id, in any case, with or without `org:`.
 * @param lang - `"en"` (the default), `"ja"`, or a language tag such as `"ja-JP"`.
 * @returns The name, or `null` when the id has no flag here.
 * @throws TypeError when `id` is not a string.
 *
 * @example
 * ```ts
 * import { organisationName } from "@johnmorrisdotca/hata/organisations";
 *
 * console.log(organisationName("org:eu"));       // "European Union"
 * console.log(organisationName("org:eu", "ja")); // "欧州連合"
 * console.log(organisationName("org:xx"));       // null
 * ```
 */
const organisationName = (id: string, lang: string = "en"): string | null => {
  const known = organisationId(id);
  const found = known === null ? undefined : BY_ID.get(known);
  if (found === undefined) return null;

  return /^ja\b/i.test(String(lang)) ? found.name.ja : found.name.en;
};

/**
 * An organisation's flag's width over its height, from its viewBox: 1.5 for the European Union's 3:2. For keeping a
 * box before the picture is drawn.
 *
 * @param id - An organisation's id, in any case, with or without `org:`.
 * @returns The aspect ratio, or `null` when the id has no flag here.
 * @throws TypeError when `id` is not a string.
 *
 * @example
 * ```ts
 * import { organisationAspect } from "@johnmorrisdotca/hata/organisations";
 *
 * console.log(organisationAspect("org:eu")); // 1.5
 * console.log(organisationAspect("org:xx")); // null
 * ```
 */
const organisationAspect = (id: string): number | null => {
  const known = organisationId(id);

  return known === null ? null : (BY_ID.get(known)?.aspect ?? null);
};

/**
 * Where the terms for an organisation's flag were read: the page, the day, and what they say. A flag is here only
 * where those terms let an MIT package carry it; `NOTICE.md` has the same sentences.
 *
 * @param id - An organisation's id, in any case, with or without `org:`.
 * @returns `{ url, read, says }`, or `null` when the id has no flag here.
 * @throws TypeError when `id` is not a string.
 *
 * @example
 * ```ts
 * import { organisationTerms } from "@johnmorrisdotca/hata/organisations";
 *
 * console.log(organisationTerms("org:eu")?.url); // "https://european-union.europa.eu/legal-notice_en"
 * console.log(organisationTerms("org:xx"));      // null
 * ```
 */
const organisationTerms = (id: string): { url: string; read: string; says: string } | null => {
  const known = organisationId(id);
  const found = known === null ? undefined : BY_ID.get(known);

  return found === undefined ? null : { ...found.terms };
};

/**
 * Where a drawing taken from Wikimedia Commons comes from: its file, its page, its licence as Commons states it (public domain or CC0, never
 * share-alike) and its author as Commons gives it. The European Union's flag is drawn for this package, not a file, so it has none.
 *
 * @param id - An organisation's id, in any case, with or without `org:`.
 * @returns `{ file, page, licence, author }`, or `null` for the European Union's drawing and for an id with no flag here.
 * @throws TypeError when `id` is not a string.
 *
 * @example
 * ```ts
 * import { organisationSource } from "@johnmorrisdotca/hata/organisations";
 *
 * console.log(organisationSource("org:caricom")?.licence); // "Public domain"
 * console.log(organisationSource("org:eu"));               // null
 * ```
 */
const organisationSource = (id: string): { file: string; page: string; licence: string; author: string } | null => {
  const known = organisationId(id);
  const found = known === null ? undefined : BY_ID.get(known);

  return found?.source === undefined ? null : { ...found.source };
};

/**
 * The catalogue tag IDs for an organisation's flag.
 *
 * @param id - The organisation's ID, with or without the `org:` prefix.
 * @returns The tag IDs, or an empty list for an unknown ID.
 *
 * @example
 * ```ts
 * import { organisationTagIds } from "@johnmorrisdotca/hata/organisations";
 * console.log(organisationTagIds("eu")); // ["organisation", "stars"]
 * ```
 */
const organisationTagIds = (id: string): readonly FlagTagId[] => {
  const known = organisationId(id);
  return known === null ? Object.freeze([]) : setTagIds(known, "organisation");
};

export { isOrganisationId, ORGANISATION_IDS, organisationAspect, loadOrganisationFlag, organisationFlag, organisationId, organisationName, organisationSource, organisationTagIds, organisationTerms };
export type { OrganisationId };
