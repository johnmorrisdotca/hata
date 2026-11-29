---
title: はじめに
section: tutorial
order: 1
description: 旗を1つ読み込み、本来の縦横比を保ちます。
---

## フレームワークで最初の旗を出す

`npm install @johnmorrisdotca/hata` でパッケージをインストールします（`pnpm add` や `yarn add` でも同じです）。HTMLだけのページはインストールが要らず、scriptタグだけで使えます。どのタブのコードも、パッケージのテストでビルドし、ブラウザーで開いているファイルです。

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

Viteのファイルは `<hata-flag>` タグを登録し、ページにはそのタグ `<hata-flag code="JP-13" label="Tokyo"></hata-flag>` を書きます。サーバーサイドレンダリング、TypeScript、ほかの使い方は、[React・Vue・Svelte・Angular で使う](frameworks.md)、[Vite と webpack](bundlers.md)、[通常の HTML と CDN](html-and-cdn.md) にあります。

## 標準のAPIを使う

```ts
import japan from "@johnmorrisdotca/hata/flags/jp";
import { aspectOf } from "@johnmorrisdotca/hata";
console.log(japan.startsWith("<svg"),aspectOf(japan));
```

固定のimportはSVGの文字列で、画像のURLやDOMの要素ではありません。ブラウザーでは表示する要素に入れ、サーバーでは文章として保てます。絵ごとのモジュールで、使う旗だけを読み込みます。SVGのviewBoxを保って高さか幅を指定し、引き伸ばして旗の形を変えません。

## 読み込みの入口を選ぶ

主な入口はコード・URL・SVGの道具、`/load`は動的なコード、`/names`は説明、`/manifest`は資料・作者・ライセンスです。任意の`/element/define`はブラウザーの要素を登録します。[読み込み](loading-flags.md)、[一覧](flag-resources.md)、[枠](framing.md)へ進めます。実行時の依存関係や外部のサービスを加えません。
