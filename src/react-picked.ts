// The entry @johnmorrisdotca/hata/react-picked: the React flag with only the flags a page names. `/react` reaches every flag the package has (its table of loaders
// is one dynamic import for each), and a server build that follows them puts them all in each page's function. Here the page gives the table, so a server
// function carries the flags in it and no others. It imports no flag, no table of flags and no manifest.

import type * as React from "react";

import { createBinding } from "./bind-core";
import type { BoundFlag, FlagProps, FlagSource } from "./bind-core";
import { pickSource } from "./pick";
import type { FlagLoaders } from "./pick";
import { createReactFlag } from "./react-core";
import type { ReactFlagProps } from "./react-core";

/**
 * What `pickFlags` gives: the `Flag` component, the `useFlag` hook and `preloadFlags`, as `/react` has them, for the flags in the table.
 *
 * @example
 * ```ts
 * import { pickFlags, type PickedFlags } from "@johnmorrisdotca/hata/react-picked";
 *
 * const picked: PickedFlags = pickFlags({ JP: () => import("@johnmorrisdotca/hata/flags/jp") });
 * console.log(typeof picked.Flag, typeof picked.useFlag, typeof picked.preloadFlags); // "function" "function" "function"
 * ```
 */
interface PickedFlags {
  /** The component: `<Flag code="JP" />`, with the props of `/react`'s. A code not in the table draws nothing. */
  Flag: (props: ReactFlagProps) => React.ReactElement | null;
  /** The hook under it: the flag of the props, suspending until it is loaded in React 19. */
  useFlag: (props: FlagProps) => BoundFlag | null;
  /** Load flags before a render that cannot wait (`renderToString`). */
  preloadFlags: (list: readonly FlagProps[]) => Promise<void>;
}

/**
 * The React flag for a table of flags the page gives, so that a server build carries those flags and no others. Make it once, at the top of a module, with a dynamic
 * import for each flag the site shows. The keys are `/load`'s: a code (`JP`, `JP-13`), a code and a variant (`AF--de-facto`), and a drawing made for a frame (`CA 1:1`).
 * Everything else `/react` does, it does: the box, the shapes and fits (framed as `frame()` frames them), a `label`. It has no manifest, so `date` and `which` are not
 * there (a `date` with no `variant` throws), and, with no `names`, a flag with no `label` is named by its code.
 *
 * @param loaders - The table: a key and a function that imports that flag's module, `() => import("@johnmorrisdotca/hata/flags/jp")`.
 * @param names - Optionally the package's names, `() => import("@johnmorrisdotca/hata/names")`, so that a flag with no `label` is named in `lang` and a flag with no viewBox has its proportions (about 90 KB; left out, none of it is in the build).
 * @returns `Flag`, `useFlag` and `preloadFlags`, for the flags in the table.
 * @throws TypeError when `code` is not a string, or a `date` has no `variant`, when a flag is asked for.
 *
 * @example
 * ```tsx
 * import { createElement } from "react";
 * import { renderToString } from "react-dom/server";
 * import { pickFlags } from "@johnmorrisdotca/hata/react-picked";
 *
 * const { Flag, preloadFlags } = pickFlags({ JP: () => import("@johnmorrisdotca/hata/flags/jp"), CA: () => import("@johnmorrisdotca/hata/flags/ca") });
 * await preloadFlags([{ code: "JP", label: "Japan" }]);
 * const html = renderToString(createElement(Flag, { code: "JP", label: "Japan" }));
 * console.log(html.includes('aria-label="Japan"'), html.includes("<svg")); // true true
 * ```
 */
const pickFlags = (loaders: FlagLoaders, names?: FlagSource["names"]): PickedFlags => {
  const binding = createBinding(pickSource(loaders, names));

  return { ...createReactFlag(binding), preloadFlags: binding.preloadFlags };
};

export { pickFlags };
export type { FlagLoaders, PickedFlags, ReactFlagProps };
