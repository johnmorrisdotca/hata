// Flags from a table the page gives, for a build that must carry only the flags it shows: what /load does with its table of every flag, done with the
// page's own. The table's keys are /load's: a code ("JP", "JP-13"), a code and a variant ("AF--de-facto"), and a drawing made for a frame ("CA 1:1").
// It imports no flag, no table of flags and no manifest, so a bundler has nothing to add but what the table names.

import { FLAG_ALIASES } from "./data/aliases.data";
import type { FlagSource } from "./bind-core";
import type { FlagOptions } from "./load.js";
import { checkFrameOptions, frame, mustBeString } from "./svg";

/**
 * The table `pickFlags` takes: a key and a function that imports that flag's module. The keys are `/load`'s: a code (`JP`, `JP-13`), a code and a variant (`AF--de-facto`), a drawing made for a frame (`CA 1:1`).
 *
 * @example
 * ```ts
 * import type { FlagLoaders } from "@johnmorrisdotca/hata/react-picked";
 *
 * const loaders: FlagLoaders = { JP: () => import("@johnmorrisdotca/hata/flags/jp") };
 * console.log(Object.keys(loaders)); // ["JP"]
 * ```
 */
type FlagLoaders = Readonly<Record<string, () => Promise<{ svg: string }>>>;

const pickSource = (loaders: FlagLoaders, names?: FlagSource["names"]): FlagSource => ({
  names,
  flag: (code: string, options?: FlagOptions): Promise<string | null> => {
    const written = mustBeString(code, "code").trim().toUpperCase().replace(/_/g, "-");
    const known = FLAG_ALIASES[written] ?? written;
    if (options !== undefined) checkFrameOptions(options);
    if (options?.date !== undefined && options.variant === undefined) throw new TypeError("date needs the manifest: use /react, not /react-picked, or give the variant");
    const named = options?.variant !== undefined;
    const loader = loaders[named ? `${known}--${options.variant}` : known];
    if (loader === undefined) return Promise.resolve(null);
    const shape = options?.shape ?? "flag";
    const framedOnly = options === undefined || (options.shape === undefined && options.fit === undefined && options.label === undefined);
    const own = (): Promise<string | null> => loader().then((module) => (framedOnly ? module.svg : frame(module.svg, options)));
    const asked = options?.fit ?? "auto";
    const drawn = loaders[`${known} ${shape}`];
    if (shape === "flag" || named || (asked !== "auto" && asked !== "crop") || drawn === undefined) return own();

    return drawn().then((module) => frame(module.svg, { ...options, shape: shape === "round" ? "round" : "flag", fit: "cover" }));
  },
});

export { pickSource };
export type { FlagLoaders };
