---
title: Show the flags on a map with chizu
section: how-to
order: 30
description: Point a mounted chizu map at Hata's flags, by country or by a country's first level, without Hata depending on chizu.
---

Hata draws flags and does not draw maps. [Chizu](https://github.com/johnmorrisdotca/chizu) (地図) draws the world and the first level of many countries, and tells a page which place is pointed at, reached by the keyboard or pressed. Putting the two together takes one function, because both name a place by its ISO code: the world's regions are alpha-2 codes (`JP`), the same as Hata's.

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

`onHover` is the pointer and `onFocus` the keyboard; both give `null` when the place is left. A place Hata has no flag for gives `null` from `flagUrl`, so the picture is hidden.

A country's first level is a `divisions` map (`@johnmorrisdotca/chizu/divisions/jp`) and names a region by the part of its ISO 3166-2 code after the hyphen: `AK` for `US-AK`, `13` for Tokyo, which Hata writes `JP-13`. Join the country's code and the region's, and pad Japan's two digits:

```js no-run
import JAPAN from "@johnmorrisdotca/chizu/divisions/jp";

const hataCode = (code) => `JP-${code.padStart(2, "0")}`;
mountChizu(document.querySelector("#map"), { map: JAPAN, onHover: (code) => show(code === null ? null : hataCode(code)) });
```

Colour the regions with `colors: { JP: "#b5483d" }`, a code and a CSS colour each; a region Hata has no flag for (Hiroshima and Kagawa, in Japan's case) is a place to leave faded. The demo's Map tab does all of this: its source is the section "The map" of `demo/demo.js`. Hata has no dependency on chizu; the demo takes it as a development dependency.
