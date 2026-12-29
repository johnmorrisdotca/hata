---
title: Show the flags on a map with chizu
section: how-to
order: 30
description: Point a mounted chizu map at Hata's flags, by country or by a country's first level, without Hata depending on chizu.
---

[Chizu](https://github.com/johnmorrisdotca/chizu) uses `JP` for Japan on its world map. Hata uses the same code to find the flag and the name. Point at a country or move to it with the keyboard. Press it to zoom in.

[Open the Map tab in the demo](https://johnmorrisdotca.github.io/hata/?lang=en&tab=map)

Add a place for the map and a caption to your page.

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

`onHover` and `onFocus` give the code under the pointer or at the keyboard focus. When either gives `null`, the caption returns to the last selection. For a place with no flag, `flagUrl` returns `null` and the picture stays hidden. This page passes the site's own SVG folder as the `base` option to `flagUrl`.

To show Japan's prefectures, replace the call to `mountChizu` above with this one. Look up the ISO code in the map data to turn `13` into `JP-13` for Tokyo.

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

The demo counts flags by continent and UN subregion. Choose a country below the map to see its regional flags. In the UK, each council uses the flag of its constituent country. In France, each department uses its region's flag where available. Zoom in to see flags on places with enough room for them.
