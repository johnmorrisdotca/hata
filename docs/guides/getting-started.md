---
title: Getting started
section: tutorial
order: 1
description: Import one flag and retain its proportions.
---

## A first flag in your framework

Install the package with `npm install @johnmorrisdotca/hata` (or `pnpm add`, or `yarn add`); a plain page needs no install, only its script tag. The code in each tab is a file the package's own tests build and open in a browser.

```html tab="HTML"
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Hata from jsDelivr</title>
    <script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/hata@1/dist/element-define.js"></script>
  </head>
  <body>
    <p>Tokyo: <hata-flag code="JP-13" label="Tokyo"></hata-flag></p>
  </body>
</html>
```

```ts no-run tab="Vite"
import "@johnmorrisdotca/hata/element/define";

const flag = document.querySelector("hata-flag")!;
flag.addEventListener("hata-load", (event) => console.log((event as CustomEvent<{ code: string }>).detail.code));
```

```tsx tab="React"
import { createRoot } from "react-dom/client";
import { Flag } from "@johnmorrisdotca/hata/react";

createRoot(document.getElementById("root")!).render(<Flag code="JP-13" shape="round" size="large" label="Tokyo" border />);
```

```ts no-run tab="Vue"
import { createApp, h } from "vue";
import { Flag } from "@johnmorrisdotca/hata/vue";

createApp({ render: () => h(Flag, { code: "JP-13", shape: "round", size: "large", label: "Tokyo", border: true }) }).mount("#app");
```

```svelte tab="Svelte"
<script>
  import Flag from "@johnmorrisdotca/hata/svelte";
</script>

<Flag code="JP-13" shape="round" size="large" label="Tokyo" border />
```

```ts no-check tab="Angular"
import { Component, CUSTOM_ELEMENTS_SCHEMA, Input } from "@angular/core";
import "@johnmorrisdotca/hata/element/define";

@Component({
  selector: "app-flag",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<hata-flag [attr.code]="code" label="Tokyo"></hata-flag>`,
})
export class FlagComponent {
  @Input() code = "JP-13";
}
```

The Vite file registers the `<hata-flag>` tag, and the page holds it: `<hata-flag code="JP-13" label="Tokyo"></hata-flag>`. Server rendering, TypeScript and the other ways in are in [In React, Vue, Svelte and Angular](frameworks.md), [Vite and webpack](bundlers.md) and [Plain HTML and CDNs](html-and-cdn.md).

## Use the native API

```ts
import japan from "@johnmorrisdotca/hata/flags/jp";
import { aspectOf } from "@johnmorrisdotca/hata";
console.log(japan.startsWith("<svg"),aspectOf(japan));
```

A fixed flag import contains the SVG string, not an image URL or a DOM node. Assign it to a host element in a browser, or retain it as text on a server. Each drawing has its own module, so a page carries only the flags it imports. Set height or width while preserving the SVG viewBox; stretching can misrepresent the flag.

## Choose a loading boundary

Use the root for codes, URLs and pure SVG helpers. Use `/load` for a code chosen at runtime, `/names` for captions and `/manifest` for source/author/licence metadata. The optional `/element/define` entry registers the browser element. See [loading](loading-flags.md), [the catalogue](flag-resources.md) and [framing](framing.md). Installing does not add runtime dependencies or a hosted service.
