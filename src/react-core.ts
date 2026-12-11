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
  const useFlag = (props: FlagProps): BoundFlag | null => {
    const hit = binding.cachedFlag(props);
    if (hit !== undefined) return hit;
    if (use !== undefined) return use(binding.resolveFlag(props));
    const [state, set] = React.useState<BoundFlag | null>(null);
    React.useEffect(() => {
      let live = true;
      void binding.resolveFlag(props).then((found) => live && set(found));

      return () => {
        live = false;
      };
    }, [props.code, props.shape, props.fit, props.variant, props.date, props.which, props.allowRestricted, props.label, props.lang]);

    return state;
  };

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
