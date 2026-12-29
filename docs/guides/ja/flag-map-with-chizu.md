---
title: chizuで旗を地図に表示する
section: how-to
order: 30
description: chizuの地図を Hataの旗につなぎます。国ごと、国の第1級行政区画ごとに表示でき、Hataは chizuに依存しません。
---

[chizu](https://github.com/johnmorrisdotca/chizu) の世界地図では、日本のコードは `JP` です。Hata も同じコードで旗と国名を探せます。地図にカーソルを合わせるか、キーボードで国を選んでみましょう。国を押すと地図が拡大します。

[デモの「地図」タブを開く](https://johnmorrisdotca.github.io/hata/?lang=ja&tab=map)

ページに地図と旗の表示欄を用意します。

```html
<div id="map"></div>
<p aria-live="polite"><img id="flag" height="32" alt="" hidden> <span id="name"></span></p>
```

```js no-run
import WORLD from "@johnmorrisdotca/chizu/world";
import { mountChizu } from "@johnmorrisdotca/chizu/mount";
import { flagUrl } from "@johnmorrisdotca/hata";
import { flagName } from "@johnmorrisdotca/hata/names";

const language = document.documentElement.lang;
const picture = document.querySelector("#flag");
const name = document.querySelector("#name");
let selected = null;

function show(code) {
  const url = code === null ? null : flagUrl(code);
  picture.hidden = url === null;
  if (url !== null) picture.src = url;
  name.textContent = code === null ? "" : flagName(code, language) ?? code;
}

const preview = (code) => show(code ?? selected);
mountChizu(document.querySelector("#map"), {
  map: WORLD,
  language,
  colors: { JP: "#b5483d" },
  onHover: preview,
  onFocus: preview,
  onSelect: (code) => {
    selected = code;
    show(code);
  },
});
```

`onHover` はポインターを合わせた国、`onFocus` はキーボードで移動した国のコードを渡します。国から離れると `null` が渡され、最後に押した国の旗に戻ります。旗がない場合は `flagUrl` が `null` を返し、画像を隠します。このページでは `flagUrl` の `base` にサイト内の SVG の保存先を指定しています。

日本の都道府県を表示するには、上の `mountChizu` の呼び出しを次のコードに置き換えます。地図上のコード `13` から、東京の ISO コード `JP-13` を取得します。

```js no-run
import JAPAN from "@johnmorrisdotca/chizu/divisions/jp";

const codes = new Map(JAPAN.regions.map((region) => [region.code, region.iso]));
const previewRegion = (code) => preview(codes.get(code));
mountChizu(document.querySelector("#map"), {
  map: JAPAN,
  language,
  onHover: previewRegion,
  onFocus: previewRegion,
  onSelect: (code) => {
    selected = codes.get(code) ?? null;
    show(selected);
  },
});
```

デモでは、大陸や国連の地域区分ごとに旗の数を表示します。国を選ぶと、その国の地域の旗を見られます。英国の自治体にはイングランドなどの構成国の旗を、フランスの県には、旗がある場合は地域圏の旗を表示します。地図を拡大すると、旗を表示できる広さの場所に旗が出ます。
