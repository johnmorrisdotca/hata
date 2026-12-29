---
title: Plain HTML and CDNs
section: how-to
order: 13
description: Put a flag on a plain page with one script tag from jsDelivr or unpkg.
---

A page needs no build step. The `element/define` entry registers the `<hata-flag>` tag; a script tag from a CDN loads it, and the tag draws the flag named by its `code`. Each flag is a file of its own, fetched when the tag asks for it.

## jsDelivr

jsDelivr serves the package's files as they are, so the address is the built file.

```html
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

## unpkg

unpkg serves the package's own files too; `?module` makes it rewrite the imports inside them for the browser.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Hata from unpkg</title>
    <script type="module" src="https://unpkg.com/@johnmorrisdotca/hata@1/dist/element-define.js?module"></script>
  </head>
  <body>
    <p>Tokyo: <hata-flag code="JP-13" label="Tokyo"></hata-flag></p>
  </body>
</html>
```

## CSS classes

Load one stylesheet and use the lower-case code. The height is one em and the width follows the flag. Change the font size to scale it. Add `hata-4x3`, `hata-1x1` or `hata-round` for a frame. Give a flag a label unless the text beside it names the place.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/hata@1/dist/hata.css">
<span class="hata-jp" role="img" aria-label="Japan"></span>
<span class="hata-ca hata-4x3" role="img" aria-label="Canada"></span>
<span class="hata-us-tx hata-round" role="img" aria-label="Texas"></span>
```

The browser fetches only the SVGs it uses. For countries alone, use [country.css](https://cdn.jsdelivr.net/npm/@johnmorrisdotca/hata@1/dist/css/country.css). Add `css/us.css` for US states or `css/jp.css` for prefectures. With a bundler, import `@johnmorrisdotca/hata/css` for all flags or `@johnmorrisdotca/hata/css/country` for one group.

## SVG sprite

Download [sprite.svg](https://cdn.jsdelivr.net/npm/@johnmorrisdotca/hata@1/dist/sprite.svg) or [country.svg](https://cdn.jsdelivr.net/npm/@johnmorrisdotca/hata@1/dist/sprite/country.svg). Serve it from the same origin as the page. Browsers can block cross-origin `<use>` requests. The package paths are `@johnmorrisdotca/hata/sprite.svg` and `@johnmorrisdotca/hata/sprite/country`.

```html
<svg width="48" height="32" role="img" aria-label="Japan">
  <use href="sprite.svg#hata-jp"/>
</svg>
```

Each symbol keeps the flag's own viewBox. The sprite downloads all its drawings together. See [file sizes](../sizes.md) for the full files and each group.

## Choose just a few flags

From the source checkout, run either command with a comma-separated list of codes that have a default flag.

```sh
pnpm css --only jp,ca,us
pnpm sprite --only jp,ca,us
```

Copy `dist/hata-subset.css` with the SVGs it references in `dist/svg/`, keeping the relative paths. For the sprite, copy `dist/sprite-subset.svg` alone and use `sprite-subset.svg#hata-jp`. Keep the [credits](formats-and-licences.md) with the drawings.

## Notes

- Use `<script type="module">`. A classic script cannot `import`.
- Pin a major version in the address (`@johnmorrisdotca/hata@1`) so the page stays as it is.
- The attributes are in [the flag element and its events](element-and-events.md). If nothing appears, see [troubleshooting](troubleshooting.md).
