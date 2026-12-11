---
title: chizuで旗を地図に表示する
section: how-to
order: 30
description: chizuの地図を Hataの旗につなぎます。国ごと、国の第1級行政区画ごとに表示でき、Hataは chizuに依存しません。
---

Hataは旗を描き、地図は描きません。[chizu](https://github.com/johnmorrisdotca/chizu)（地図）は世界と多くの国の第1級行政区画を描き、どの場所にポインターを合わせたか、キーボードで移動したか、押したかをページに知らせます。2つはどちらもISOコードで場所を指すので、つなぐのに必要なのは関数1つだけです。世界地図の地域は2文字のコード（`JP`）で、Hata と同じです。

```js no-run
import WORLD from "@johnmorrisdotca/chizu/world";
import { mountChizu } from "@johnmorrisdotca/chizu/mount";
import { flagUrl } from "@johnmorrisdotca/hata";

const picture = document.querySelector("#flag");
const show = (code) => {
  const url = code === null ? null : flagUrl(code);
  picture.hidden = url === null;
  if (url !== null) picture.src = url;
};

mountChizu(document.querySelector("#map"), { map: WORLD, onHover: show, onFocus: show, onSelect: show });
```

`onHover` はポインターで、`onFocus` はキーボードで場所に移ったときに呼ばれ、どちらも場所から離れると `null` が渡されます。Hata に旗のない場所では `flagUrl` が `null` を返すので、画像は隠れます。

国の第1級行政区画は `divisions` 地図（`@johnmorrisdotca/chizu/divisions/jp`）で、地域はISO 3166-2コードのハイフンより後の部分で指されます。`US-AK` なら `AK`、東京は `13` で、Hata では `JP-13` と書きます。国のコードと地域のコードをハイフンでつなぎ、日本は2桁にそろえます。

```js no-run
import JAPAN from "@johnmorrisdotca/chizu/divisions/jp";

const hataCode = (code) => `JP-${code.padStart(2, "0")}`;
mountChizu(document.querySelector("#map"), { map: JAPAN, onHover: (code) => show(code === null ? null : hataCode(code)) });
```

地域の色は `colors: { JP: "#b5483d" }` のように、コードとCSSの色の組で指定します。Hata に旗のない地域（日本では広島と香川）は、薄い色のままにしておくとよいでしょう。デモの「地図」タブはこれをすべて行っています。ソースは `demo/demo.js` の「The map」の節です。Hataはchizuに依存しません。chizuを `devDependencies` に入れているのはデモだけです。
