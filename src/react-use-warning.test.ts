// @vitest-environment jsdom
// A flag that suspends and then resolves must not make React 19 warn that `use()` was called in an earlier render and not in this one.
import { act, createElement, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

import { pickFlags } from "./react-picked";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

describe("the React flag after it suspends", () => {
  afterEach(() => vi.restoreAllMocks());

  it("draws the flag with no React warning once it has loaded", async () => {
    const logged = vi.spyOn(console, "error").mockImplementation(() => undefined);
    let open: () => void = () => undefined;
    const gate = new Promise<void>((resolve) => {
      open = resolve;
    });
    const { Flag } = pickFlags({ JP: () => gate.then(() => import("./flags/jp")) });
    const container = document.createElement("div");
    const root = createRoot(container);
    await act(async () => {
      root.render(createElement(Suspense, { fallback: "loading" }, createElement(Flag, { code: "JP", label: "Japan" })));
    });
    expect(container.textContent).toBe("loading");
    await act(async () => {
      open();
      await new Promise((resolve) => setTimeout(resolve, 500));
    });
    expect(container.querySelector('[aria-label="Japan"]')).not.toBeNull();
    await act(async () => {
      root.render(createElement(Suspense, { fallback: "loading" }, createElement(Flag, { code: "JP", label: "Japan", className: "again" })));
    });
    await act(async () => root.unmount());
    expect(logged.mock.calls.map((call) => String(call[0]))).toEqual([]);
  });
});
