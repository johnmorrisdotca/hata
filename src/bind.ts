// The part every framework binding shares (@johnmorrisdotca/hata/react, /vue, /svelte, /react-native): the props a flag takes, the flag's
// inline SVG loaded from the per-flag modules, and a cache that lets a server render the flag at once. It names no framework.
// Each binding is a thin component over this: it asks `cachedFlag` for a flag already loaded (a server render, a static build) and
// `resolveFlag` for one still to be loaded, and draws the SVG string inside a span that has the element's box.

import { createBinding } from "./bind-core";
import type { BoundFlag, FlagProps } from "./bind-core";
import { flag } from "./load.js";

export { boxStyle, inlineSvg, styleText } from "./bind-core";
export type { BoundFlag, FlagProps } from "./bind-core";

const binding = createBinding({ flag, names: () => import("./names.js") });

/**
 * A flag's inline SVG, loaded from its own module (`flag(code, options)` from `/load`) and kept, so that it is loaded once. The promise
 * is the same for the same flag, which is what a framework's suspending hook wants.
 *
 * @param props - The flag, as the element's attributes give it.
 * @returns A promise of the flag, or of `null` when the package has no flag for it (an unknown code, a restricted flag asked for without `allowRestricted`, a date with no flag).
 * @throws TypeError, synchronously, when `code` is not a string or an option is not as `flag()` takes it.
 *
 * @example
 * ```ts
 * import { resolveFlag } from "@johnmorrisdotca/hata/bind";
 *
 * const japan = await resolveFlag({ code: "JP", label: "Japan" });
 * console.log(japan?.svg.startsWith("<svg")); // true
 * console.log(await resolveFlag({ code: "XX" })); // null
 * ```
 */
const resolveFlag = (props: FlagProps): Promise<BoundFlag | null> => binding.resolveFlag(props);

/**
 * Load flags before a render that cannot wait: a server render to a string, a static build, the first render on the client that must match it.
 * After it, `cachedFlag` and the bindings' components give the flag at once.
 *
 * @param list - The flags to load.
 * @returns A promise that settles when every flag is loaded (a flag that has none is loaded as `null`).
 * @throws TypeError, synchronously, when a code is not a string.
 *
 * @example
 * ```ts
 * import { cachedFlag, preloadFlags } from "@johnmorrisdotca/hata/bind";
 *
 * await preloadFlags([{ code: "JP" }, { code: "CA", shape: "round" }]);
 * console.log(cachedFlag({ code: "JP" })?.name); // "Japan"
 * ```
 */
const preloadFlags = (list: readonly FlagProps[]): Promise<void> => binding.preloadFlags(list);

/**
 * The flag, if it is already loaded: what a component draws at once, on a server or in a static build, with no waiting.
 *
 * @param props - The flag, as the element's attributes give it.
 * @returns The flag; `null` where it was loaded and there is none; `undefined` where it is not loaded yet (call `resolveFlag` or `preloadFlags`).
 *
 * @example
 * ```ts
 * import { cachedFlag, preloadFlags } from "@johnmorrisdotca/hata/bind";
 *
 * console.log(cachedFlag({ code: "FR" }));  // undefined: not loaded yet
 * await preloadFlags([{ code: "FR" }]);
 * console.log(cachedFlag({ code: "FR" })?.aspect); // 1.5
 * ```
 */
const cachedFlag = (props: FlagProps): BoundFlag | null | undefined => binding.cachedFlag(props);

export { cachedFlag, preloadFlags, resolveFlag };
