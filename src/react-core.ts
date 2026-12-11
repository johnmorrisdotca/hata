// What /react and /react-picked share: the flag component and its hook, made over a binding (`createBinding`'s cache and loader). React is an optional peer dependency.

import * as React from "react";

import { boxStyle, inlineSvg } from "./bind-core";
import type { BoundFlag, FlagProps } from "./bind-core";

// React 19's `use` suspends on a promise, which is what lets a server stream wait for a flag and a client hydrate without a mismatch; React 18 has none, and loads in an effect.
const use = (React as unknown as { use?: <T>(promise: Promise<T>) => T }).use;

/**
 * What the React `Flag` takes: the props of `<hata-flag>` (`FlagProps`) and any other prop of a `<span>`.
 *
 * @example
 * ```ts
 * import type { ReactFlagProps } from "@johnmorrisdotca/hata/react-picked";
 *
 * const props: ReactFlagProps = { code: "JP", size: "medium", className: "flag" };
 * console.log(props.code);
 * ```
 */
type ReactFlagProps = FlagProps & Omit<React.HTMLAttributes<HTMLSpanElement>, keyof FlagProps | "role" | "dangerouslySetInnerHTML" | "children">;

const createReactFlag = (binding: { cachedFlag: (props: FlagProps) => BoundFlag | null | undefined; resolveFlag: (props: FlagProps) => Promise<BoundFlag | null> }) => {
  // biome-ignore lint/correctness/noComponentHookFactories: The factory runs once per entry at module level, so each hook and component keeps one identity.
  const useFlagWithSuspense = (props: FlagProps): BoundFlag | null => {
    const hit = binding.cachedFlag(props);

    return hit === undefined ? (use as <T>(promise: Promise<T>) => T)(binding.resolveFlag(props)) : hit;
  };

  // biome-ignore lint/correctness/noComponentHookFactories: The factory runs once per entry at module level, so each hook and component keeps one identity.
  const useFlagWithEffect = (props: FlagProps): BoundFlag | null => {
    const { code, shape, fit, variant, date, which, allowRestricted, label, lang } = props;
    const hit = binding.cachedFlag(props);
    const [, refresh] = React.useState(0);
    React.useEffect(() => {
      if (hit !== undefined) return;
      let live = true;
      void binding.resolveFlag({ code, shape, fit, variant, date, which, allowRestricted, label, lang }).then(() => {
        if (live) refresh((revision) => revision + 1);
      });

      return () => {
        live = false;
      };
    }, [hit, code, shape, fit, variant, date, which, allowRestricted, label, lang]);

    return hit ?? null;
  };

  const useFlag = use !== undefined ? useFlagWithSuspense : useFlagWithEffect;

  // biome-ignore lint/correctness/noComponentHookFactories: The factory runs once per entry at module level, so each hook and component keeps one identity.
  const Flag = (props: ReactFlagProps): React.ReactElement | null => {
    const { code, shape, fit, size, width, label, lang, border, shadow, theme, date, variant, which, allowRestricted, style, ...rest } = props;
    const asked: FlagProps = { code, shape, fit, size, width, label, lang, border, shadow, theme, date, variant, which, allowRestricted };
    const found = useFlag(asked);
    if (found === null) return null;

    return React.createElement("span", { ...rest, role: "img", "aria-label": found.name, "data-hata-flag": "", style: { ...boxStyle(asked, found.aspect), ...style }, dangerouslySetInnerHTML: { __html: inlineSvg(found.svg) } });
  };

  return { Flag, useFlag };
};

export { createReactFlag };
export type { ReactFlagProps };
