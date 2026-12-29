import { FACTS } from "./data/facts.data";
import { flagCode } from "./index";
import type { ColourName } from "./manifest.types";

type Text = { readonly en: string; readonly ja: string };

/**
 * A dated event. A year or month means the source gives no more precise date.
 *
 * @example
 * ```ts
 * import { flagFacts, type FlagChange } from "@johnmorrisdotca/hata/facts";
 * const events: readonly FlagChange[] = flagFacts("HN")?.changes ?? [];
 * console.log(events.length);
 * ```
 */
type FlagChange = {
  readonly date: string;
  readonly status: "adopted" | "changed" | "proposed" | "rejected" | "unofficial" | "de-facto" | "name-only";
  readonly description: Text;
  readonly source: string;
};

/**
 * Facts about the default drawing. A missing fact is null. Only government sources
 * supply meanings. Dates are ISO years or days. Changes may concern other designs.
 *
 * @example
 * ```ts
 * import { flagFacts } from "@johnmorrisdotca/hata/facts";
 * console.log(flagFacts("CA")?.design?.ja);
 * ```
 */
type FlagFacts = {
  readonly adopted: string | null;
  readonly designer: string | null;
  readonly design: Text | null;
  readonly colours: readonly { readonly name: ColourName; readonly meaning: Text | null }[];
  readonly symbols: readonly { readonly name: Text; readonly meaning: Text }[];
  readonly usage: {
    readonly status: "national" | "state" | "civil" | "unofficial";
    readonly whoMayFly: Text | null;
    readonly source: string;
  } | null;
  readonly sources: {
    readonly adopted: string | null;
    readonly designer: string | null;
    readonly design: string | null;
    readonly colours: string;
    readonly meanings: string | null;
  };
  readonly changes: readonly FlagChange[];
};

/**
 * Look up the default flag's facts by code or alias. Each call returns a fresh copy.
 *
 * @param code A code accepted by flagCode.
 * @returns The facts, or null if the code has no default flag.
 * @throws TypeError if code is not a string.
 *
 * @example
 * ```ts
 * import { flagFacts } from "@johnmorrisdotca/hata/facts";
 * console.log(flagFacts("jp")?.adopted); // "1999-08-13"
 * ```
 */
const flagFacts = (code: string): FlagFacts | null => {
  const key = flagCode(code);
  return key === null ? null : structuredClone(FACTS[key]);
};

export { flagFacts };
export type { FlagChange, FlagFacts };
