<p align="center"><a href="https://johnmorrisdotca.github.io/hata/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/thumbnail.png" alt="Hata: the flags of Japan, Canada, Switzerland, Nepal, Texas, Tokyo and more, drawn as SVG at their true proportions." width="1200"></picture></a></p>

<h1 align="center">Hata <sub>旗</sub> — Country and region flags as SVG</h1>

<p align="center"><strong>Hata 旗: flags as SVG for every country, and the regions of Japan, Canada, the United States, Australia, the United Kingdom, Germany, France, Switzerland, Austria, Brazil, Spain, Italy, the Netherlands, Portugal, Pakistan and Ethiopia, keyed by ISO 3166 code.</strong><br>
At their true proportions, with the source, author and licence of every flag. One module per flag, a lookup by code, frames that never stretch a flag, and a <code>&lt;hata-flag&gt;</code> element. Zero dependencies.</p>

<p align="center" lang="ja">世界の国々と、日本・カナダ・アメリカ・オーストラリア・イギリス・ドイツ・フランス・スイス・オーストリア・ブラジル・スペイン・イタリア・オランダ・ポルトガル・パキスタン・エチオピアの地域の旗を、本来の縦横比の SVG で収録し、ISO 3166 のコードで引けるようにした、依存関係のない TypeScript パッケージです。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/hata/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/hata/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/hata"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/hata?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <a href="https://johnmorrisdotca.github.io/hata/docs/api/main/index.html"><img alt="4.3 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-4.3%20kB-2f5d4a"></a>
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/hata#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/hata/"><strong>Try it →</strong></a> · <a href="https://johnmorrisdotca.github.io/hata/builder.html">Build a flag</a> · <a href="https://johnmorrisdotca.github.io/hata/codes.html">Every code</a> · <a href="https://johnmorrisdotca.github.io/hata/docs/index.html">Documentation</a> · <a href="https://johnmorrisdotca.github.io/hata/docs/guides/getting-started.html">Getting started</a> · <a href="https://johnmorrisdotca.github.io/hata/api.html">API reference</a></p>

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/hero-desk-light.webp" alt="The demo on a desk, in English: the header with its language chooser, the Docs and API reference links, five cloth patches and the Help switch, then the Flags and Quiz tabs. The Flags tab has a search box, a menu of which flags to show (All, the countries, or one of ten countries' regions), a continent menu, the shapes Own, 4:3, 1:1 and Round, the line 465 of 465 flags with List (TXT), List (Markdown), List (SQL) and Manifest (JSON) buttons, and the first rows of flags: Andorra, the United Arab Emirates, Afghanistan, Antigua and Barbuda, Anguilla and Albania, each with its name and code." width="520">
</picture>
<br><em>The gallery on a desk: every flag at its own proportions, found by name or code.</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/quiz-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/quiz-phone-light.webp" alt="The quiz on a phone, in Japanese: the scores 正解, 連続正解 and 最高連続正解, then question 1 of 10 on a green felt, Mie prefecture's green flag, and four prefecture names. 山梨県 was picked and is red, the right answer 三重県 is green, and the line under them says 残念！これは三重県の旗です。 above the 次の旗 button." width="150">
</picture>
<br><em>The quiz on a phone, in Japanese, after a wrong answer.</em>
</td>
</tr>
</table>

Hata is the flag set a site that already knows its countries and regions by ISO code (from [Kuni](https://github.com/johnmorrisdotca/kuni), say) can show beside them: 582 flags, each drawn at its own proportions (a law's ratio where a page that was read states one, otherwise as its source draws it), as an SVG that scales to any size, with its source, author and licence. It works in [the demo](https://johnmorrisdotca.github.io/hata/) with nothing to install. [Why Hata, and what is in it](./docs/guides/what-is-in-hata.md).

## In 30 seconds

```sh
npm install @johnmorrisdotca/hata
```

```ts
import japan from "@johnmorrisdotca/hata/flags/jp";     // one flag, one module: 158 bytes
import { flag } from "@johnmorrisdotca/hata/load";

element.innerHTML = japan;                             // an <svg> with a viewBox: it fills its box, never stretched
const tokyo = await flag("JP-13");                     // any flag by its code, loaded when asked
const round = await flag("ca", { shape: "round", label: "Canada" }); // drawn for the circle, red bars and all
await flag("XX");                                      // null: not a code with a flag
```

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/hata@1/dist/element-define.js"></script>
<hata-flag code="DE-BY" shape="round" size="48"></hata-flag>
```

Install the scoped name: an unscoped `hata` on npm is somebody else's package.

## Who it is for

- **Forms and profiles** that show where somebody is from.
- **Sites rendered on a server**, which need a flag as a string, with no network and no DOM.
- **Japanese-language sites** that need the 47 prefectures' flags, and Canadian, American, Australian, British,
  German, French, Swiss, Austrian, Brazilian, Spanish, Italian, Dutch, Portuguese, Pakistani and Ethiopian ones that need their regions' flags, keyed the same way as their
  countries.
- **Any page at all**, with one script tag and a `<hata-flag>`, or an iframe.
- **Maps, quizzes and games**, with flags as square tiles or round markers, never stretched.
- **Anybody who has to say where a picture came from**: every flag has its source, author and licence in the manifest.

## The best of it

- **Round and square frames that never stretch a flag.** `frame()` and `flag(code, { shape })` put a flag in a 4:3, square or round frame, cropped only where a crop keeps every colour, and drawn again for the shape where flag-icons has done so ([frames](./docs/guides/frames-whole-and-cropped.md)).

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/frames-live-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/frames-live-desk-light.webp" alt="Eight flags (Japan, Canada, the United States, Switzerland, Nepal, Brazil, Tokyo and Bavaria) moving through the four frames in turn: first at their own proportions, then every one in a 4:3 frame, a square one and a round one, with the name of the frame above them and each flag's code below." width="760">
</picture>
<br><em>Flags through the frames: their own proportions, 4:3, square and round, never stretched.</em>
</p>

- **Every province and territory of Canada**, and the regions of nine other countries: 13 of 13 here, keyed by ISO 3166-2 (`CA-BC`, `CA-ON`).

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/provinces-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/provinces-desk-light.webp" alt="The ten provinces and three territories of Canada as round flags with their names, in two rows, a red ring passing over one after another from British Columbia in the west to Nunavut in the north." width="760">
</picture>
<br><em>Canada's thirteen, in round frames, each loaded by its code.</em>
</p>

- **Former countries that a medal table still names**: the Soviet Union, East and West Germany, Czechoslovakia, Yugoslavia and seven more, with their years ([disputed, former and historic flags](./docs/guides/places-with-more-than-one-flag.md#former-countries)).

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/former-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/former-desk-light.webp" alt="The flags of the twelve former countries one after another, each beside its name, the years it existed and its code: the Netherlands Antilles, Bohemia, Burma, Czechoslovakia, Serbia and Montenegro, East Germany and the rest, with a row of twelve dots marking the place in the list." width="760">
</picture>
<br><em>Twelve countries that no longer exist, each under a code no present-day country uses.</em>
</p>

- **`<hata-flag>`, one tag in any page**: change `code`, `shape` or `size` and the flag follows, with no framework and no bundler ([the element](./docs/guides/embed-element-and-builder.md)).

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/element-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/element-desk-light.webp" alt="The hata-flag element's attributes in a code box beside the flag the element draws: Japan at its own proportions, then British Columbia, Bavaria, Texas and the Soviet Union, with the attribute that changed in red, and the flag turning round, square or 4:3 as the shape changes." width="760">
</picture>
<br><em>The same tag with a different code and shape.</em>
</p>

## Features

<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/hero-phone-light.webp" alt="The flag gallery on a phone in Japanese, with the language chooser, Docs link, tabs and controls at the top of the page." width="390">
</picture>
<br><em>The gallery header and filters on a phone, in Japanese.</em>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/detail-desk-dark.webp">
  <img src="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/detail-desk-light.webp" alt="Tokyo’s flag in the detail panel, with its full drawing, whole and cropped frames, and stored source facts." width="960">
</picture>
<br><em>Tokyo’s detail panel keeps the drawing, frames and source together.</em>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/frames-desk-dark.webp">
  <img src="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/frames-desk-light.webp" alt="Tokyo’s whole and cropped flags in square, 4:3 and round frames, preserving the native framing decisions." width="960">
</picture>
<br><em>Compare whole and cropped views at each supported frame shape.</em>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/provenance-desk-dark.webp">
  <img src="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/provenance-desk-light.webp" alt="Tokyo’s drawing metadata with its source, licence, author and proportions in the gallery’s native detail panel." width="960">
</picture>
<br><em>Read the stored source, author, licence and drawing proportions.</em>

### What's in it

- **582 flags**: 247 of the 250 countries Kuni knows, two places ISO 3166-1 reserves a code for (the Canary Islands and Clipperton Island), 47 of Japan's 47 prefectures,
  13 of Canada's 13 provinces and territories, 57 of the United States' 57 states, district and outlying areas,
  8 of Australia's 8 states and territories, 3 of the United Kingdom's 4 countries, 16 of Germany's 16 states,
  17 of France's 26 regions and overseas collectivities, 26 of Switzerland's 26 cantons, 9 of Austria's 9 states,
  27 of Brazil's 27 states and Federal District, 12 of Spain's 19 autonomous communities and cities, 15 of Italy's 20 regions, 16 of the Netherlands' 18 provinces and Caribbean territories, 1 of Portugal's 20 districts and autonomous regions, 3 of Pakistan's 7 provinces and territories, 11 of Ethiopia's 13 regions and chartered cities and 52 former countries that a medal table or a record book
  still names (the Soviet Union, East and West Germany, Czechoslovakia, Yugoslavia, Austria-Hungary, the Ottoman Empire, Prussia, the Kingdom of Hawaii
  and 44 more, every ISO 3166-3 code that has a flag among them: [former countries](./docs/guides/former-countries.md)). The 71 codes with no flag are listed with their reasons.
- **Disputed and alternative flags**, side by side, each with a status, dates and a source; Hata takes no side ([disputed, former and historic flags](./docs/guides/places-with-more-than-one-flag.md)).
- **True proportions, and frames that keep the flag**: 4:3, square and round, whole or cropped where a crop keeps every colour ([frames](./docs/guides/frames-whole-and-cropped.md)).
- **Embed it anywhere**: `<hata-flag>`, an iframe page, and a builder that writes the code ([the element, the iframe and the builder](./docs/guides/embed-element-and-builder.md)).
- **Provenance for every flag**, small where it matters, safe to inline, typed, with no dependencies, no network and no DOM.

Every point in full: [what is in Hata](./docs/guides/what-is-in-hata.md); how a drawing is chosen and what each set weighs: [sources, sizes and limits](./docs/guides/sources-sizes-and-limits.md).

## Use it in your project

The [flag builder](https://johnmorrisdotca.github.io/hata/builder.html) previews each choice and writes code for custom elements, images, iframes, framework components and website code blocks. Its link preserves the setup. See [embedding flags](./docs/embeds.md) for sizes, validated iframe parameters and event messages.

### Install

```sh
npm install @johnmorrisdotca/hata
# or: pnpm add @johnmorrisdotca/hata
# or: yarn add @johnmorrisdotca/hata
```

It ships ES modules with types; nothing has a side effect but `/element/define`, which registers `<hata-flag>`.
Node 24 can also `require()` it.

### Install under another name

```sh
npm install flags@npm:@johnmorrisdotca/hata
```

```ts no-check
import { flagCode } from "flags";
console.log(flagCode("jp-13"));
```

The alias changes only the import name in your project.

### The entry points

| Entry | What it carries | Size |
| --- | --- | --- |
| `@johnmorrisdotca/hata` | The codes, `flagCode`, `flagUrl`, `frame`, `aspectOf`, `toDataUri`; no flag | 13 KB, 4.7 KB gzipped |
| `@johnmorrisdotca/hata/flags/<code>` | One flag's SVG string (`/flags/jp`, `/flags/jp-13`, `/flags/ca-on`, `/flags/de-by`, and a former country's, `/flags/suhh`, lower case); `/flags/<code>.1x1` and `.4x3`, flag-icons' drawing made for that frame, where there is one | median 755 bytes; 176 bytes for Japan |
| `@johnmorrisdotca/hata/load` | `flag(code, { shape, fit, variant, date, role })`, one dynamic import per flag | 26 KB, 5.7 KB gzipped, then the flag's own file (and a 3.6 KB gzipped table when a frame is asked for, and a 0.5 KB one when a variant is) |
| `@johnmorrisdotca/hata/names` | Names in English and Japanese, aspect ratios, code and name lookup, and flag emoji | 85 KB, 26 KB gzipped |
| `@johnmorrisdotca/hata/names/fr` | `flagName(code)`: the country's name in French, from Kuni's Unicode CLDR names. The same entry for `@johnmorrisdotca/hata/names/es`, `@johnmorrisdotca/hata/names/de`, `@johnmorrisdotca/hata/names/zh-Hans`, `@johnmorrisdotca/hata/names/zh-Hant`, `@johnmorrisdotca/hata/names/ko`, `@johnmorrisdotca/hata/names/pt`, `@johnmorrisdotca/hata/names/ar` and `@johnmorrisdotca/hata/names/ru`. A page pays for the one language it imports. A place Kuni does not name in that language is null | that language's country names only |
| `@johnmorrisdotca/hata/signals` | The International Code of Signals' 40 ship signal flags (`ics:`) and 18 of the US Navy's special pennants (`usn:`), with their meanings in English and Japanese | 91 KB, 8.6 KB gzipped, the records only; a drawing is its own file, loaded when asked for |
| `@johnmorrisdotca/hata/signals/<code>` | One drawing's SVG string (`/signals/a`), the module the entry loads for `ics:a`; the restricted ones only by name | median 324 B, at most 500 B |
| `@johnmorrisdotca/hata/samurai` | A hundred and thirty-five battle banners of Sengoku and early Edo daimyo (nobori, hata, uma-jirushi), by `samurai:` id: nine reconstructed from words, a hundred and twenty-six drawn from the handscroll 御馬印 (National Diet Library), each saying what is documented and what is reconstruction | 128 KB, 21 KB gzipped, the records only; a drawing is its own file, loaded when asked for |
| `@johnmorrisdotca/hata/samurai/<code>` | One drawing's SVG string (`/samurai/ii-igeta`), the module the entry loads for `samurai:ii-igeta`; the restricted ones only by name | median 388 B, at most 4.8 KB |
| `@johnmorrisdotca/hata/medieval` | 42 medieval banners (six drawn for this package, 36 Wikimedia Commons drawings in the public domain or CC0), by `med:` id, each with its dates, source, file and licence | 83 KB, 12 KB gzipped, the records only; a drawing is its own file, loaded when asked for |
| `@johnmorrisdotca/hata/medieval/<code>` | One drawing's SVG string (`/medieval/red-cross`), the module the entry loads for `med:red-cross`; the restricted ones only by name | median 1.6 KB, at most 110 KB |
| `@johnmorrisdotca/hata/military` | 60 naval ensigns, jacks and war flags of more than thirty navies (Japan's Rising Sun Flag only here, as two ensigns), by `mil:` id, with dates, sources, licences and authors; the Confederate battle flags withheld by default | 99 KB, 11 KB gzipped, the records only; a drawing is its own file, loaded when asked for |
| `@johnmorrisdotca/hata/military/<code>` | One drawing's SVG string (`/military/gb-white-ensign`), the module the entry loads for `mil:gb-white-ensign`; the restricted ones only by name | median 1.5 KB, at most 134 KB |
| `@johnmorrisdotca/hata/organisations` | Organisations' flags (the European Union's and six taken from Commons), by `org:` id | 7.4 KB, 2.5 KB gzipped: the records and the European Union\'s drawing; the others are their own files, loaded when asked for |
| `@johnmorrisdotca/hata/organisations/<code>` | One drawing's SVG string (`/organisations/eu`), the module the entry loads for `org:eu`; the restricted ones only by name | median 885 B, at most 40 KB |
| `@johnmorrisdotca/hata/search` | Each flag’s colours and tags, and search by name, motif, colour and kind | 315 KB, 81 KB gzipped |
| `@johnmorrisdotca/hata/custom` | Flags the page registers (`custom:<slug>`) | 11 KB |
| `@johnmorrisdotca/hata/element` | `<hata-flag>`: `defineFlag`, `FLAG_ELEMENT_NAME`, `FLAG_ELEMENT_ATTRIBUTES` | 8 KB, 2.8 KB gzipped, then /load and /names |
| `@johnmorrisdotca/hata/element/define` | Registers `<hata-flag>` when imported (`dist/element-define.js` on a CDN) | a line, then /element |
| `@johnmorrisdotca/hata/manifest` | Every flag's source, licence, author and why it was chosen, how each frame is made, the flags in real use besides and the earlier flags of a country (`variantsOf`, `variantOn`), and the codes with no flag | 1,185 KB, 151 KB gzipped |
| `@johnmorrisdotca/hata/svg/<code>.svg` | Every flag as a file, for an `&lt;img&gt;`, a CSS `url()` or a CDN; `<code>.1x1.svg` and `.4x3.svg` too | the same as the module's string |
| `@johnmorrisdotca/hata/manifest.json` | The manifest as JSON | 848 KB |

### 1. One flag

```ts
import japan from "@johnmorrisdotca/hata/flags/jp";
import { svg as tokyo } from "@johnmorrisdotca/hata/flags/jp-13";
import bavaria from "@johnmorrisdotca/hata/flags/de-by";

element.innerHTML = japan;
```

Each flag's types carry a doc comment naming the place, its proportions, its size and its source, so an editor
shows which flag an import is.

### 2. Any flag by its code

```ts
import { flag, flagDataUri } from "@johnmorrisdotca/hata/load";

const svg = await flag(form.country);              // "JP", "jp", "JP-13", "ca_on": any case
image.src = (await flagDataUri("US-TX")) ?? "";    // ready for an image element
```

A code with no flag here, a malformed one, or anything that is not a code gives `null`, never a near miss. Only an
argument that is not a string throws.

### 3. Frames that never stretch, and never misrepresent

```ts
import { frame } from "@johnmorrisdotca/hata";
import canada from "@johnmorrisdotca/hata/flags/ca";
import { flag } from "@johnmorrisdotca/hata/load";

await flag("CA", { shape: "1:1" });                // flag-icons' square of Canada, drawn for the shape
frame(canada, { shape: "round", label: "Canada" }); // the whole flag on a neutral disc, with role="img" and a title
await flag("US", { shape: "1:1", fit: "crop" });   // the canton and a slice of the stripes, not the middle stripes
```

Every flag is offered whole and cropped, at 4:3, square and round, and a crop is kept only where it shows the flag fairly. [Whole and cropped, and how each frame is measured](./docs/guides/frames-whole-and-cropped.md).

### 4. Embed it anywhere

One script tag and an element, for any page:

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/hata@1/dist/element-define.js"></script>
<p>Where I live: <hata-flag code="CA-BC"></hata-flag> British Columbia</p>
<hata-flag code="JP-13" shape="round" size="48" border shadow></hata-flag>
```

`code`, `shape`, `size`, `variant`, `date`, `fit`, `label`, `lang`, `theme`, `border`, `shadow` and `loading` are attributes and properties. The table of them, the iframe for a site that allows no scripts, the framework notes and the **Embed this flag** builder are in [the element, the iframe and the builder](./docs/guides/embed-element-and-builder.md).

### Disputed, former and historic flags

A place with more than one flag in real use has them all, each with a status, and Hata takes no side. 52 former countries have flags under codes no present-day country uses, and 48 present-day countries have dated flag entries.

```ts
import { flag } from "@johnmorrisdotca/hata/load";

await flag("AF", { variant: "de-facto" });             // the Taliban's flag; flag("AF") is the Republic's tricolour
await flag("URS");                                     // the Soviet Union (also "SU", "SUHH")
await flag("CA", { date: "1962-09-29", role: "in-use" }); // the Red Ensign, flown that day
```

[Disputed, former and historic flags](./docs/guides/places-with-more-than-one-flag.md) has the variants, the codes, the dates and the reasons.

### 5. An `&lt;img&gt;`, from the CDN or your own folder

```ts
import { flagUrl, toDataUri } from "@johnmorrisdotca/hata";

flagUrl("JP-13");                       // "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/hata@1/dist/svg/jp-13.svg"
flagUrl("US-TX", { base: "/flags" });   // "/flags/us-tx.svg", for a copy of dist/svg/ in your own site
toDataUri(svg);                         // "data:image/svg+xml,…", smaller than base64
```

### 6. Where a flag comes from

```ts
import { leftOut, manifest } from "@johnmorrisdotca/hata/manifest";

manifest("JP-13");   // { source: "commons", file: "Flag of Tokyo Metropolis.svg", licence: { kind: "public-domain", … }, author, why, … }
manifest("YE")?.why; // why the Commons drawing ships
manifest("CA")?.framings["1:1"]; // { method: "adapted", fit: "contain", source: "flag-icons", coverLoses: ["red 65% to 29%"], … }
leftOut("EH");       // { kind: "no-flag", reason: "Western Sahara has no flag of its own on Wikidata …" }
```

### 7. Names, for a caption or a screen reader

```ts
import { flagAspect, flagName } from "@johnmorrisdotca/hata/names";

flagName("DE-BY");        // "Bavaria"
flagName("DE-BY", "ja");  // "バイエルン自由州"
flagAspect("CH");         // 1: Switzerland's flag is square
```

### 8. Find flags by kind

Search the flag gallery for **diagonal stripes** or **Nordic cross**, or the
signal gallery for **signal flags**. The same tag labels, readings and search
words are available to `findFlags` in all eleven package languages.

```ts
import { facets, findFlags, TAGS } from "@johnmorrisdotca/hata/search";

const crosses = findFlags("Nordic cross", { set: "geographic" });
const signals = findFlags("signal flags");
const striped = findFlags("", { tag: ["stripes-horizontal", "stripes-diagonal"] });
const count = facets("signal flags").tags["maritime-signal"];
console.log(crosses.map((flag) => flag.id), signals.length, striped.length, count);
console.log(TAGS.find((tag) => tag.id === "nordic-cross")?.ja);
```

Use `tagIds` on manifest records, named variants and the drawing set's info
records to display the tag labels. `organisationTagIds(id)` gives the same list
for organisation flags. Tag IDs include parents, so a diagonal stripe also
counts as a stripe. Pass `variants: true` to browse additional dated or named
designs. Use `flagsWith` when every requested colour and motif must match,
and `tagsOf` to see the source of each motif tag.

### In a page, with no bundler

[Read the complete original HTML image recipe](./docs/guides/loading-flags.md#original-html-image-recipes).

## Every way to use it

The [demo](https://johnmorrisdotca.github.io/hata/), the [docs](https://johnmorrisdotca.github.io/hata/docs/) (English and Japanese) and the [embed page](https://johnmorrisdotca.github.io/hata/embed.html). Each way below is a tested file in [`examples/`](./examples) (`pnpm test:usage`).

Guides: [script tag](./docs/guides/html-and-cdn.md), [Vite and webpack](./docs/guides/bundlers.md), [React, Vue, Svelte, Angular](./docs/guides/frameworks.md), [iframe](./docs/guides/embed-in-an-iframe.md), [TypeScript and Node](./docs/guides/typescript-and-node.md), [the element and the builder](./docs/guides/embed-element-and-builder.md), [frames](./docs/guides/frames-whole-and-cropped.md), [disputed, former and historic flags](./docs/guides/places-with-more-than-one-flag.md).

About the set: [what is in Hata](./docs/guides/what-is-in-hata.md), [sources, sizes and limits](./docs/guides/sources-sizes-and-limits.md), [formats, sizes and licences](./docs/guides/formats-and-licences.md), [Hata and the other flag sets](./docs/guides/other-flag-sets.md) and [moving to Hata from another set](./docs/guides/moving-to-hata.md).

## Examples

### A country select with flags, from Kuni

```ts
import { countries } from "@johnmorrisdotca/kuni";
import { flagUrl } from "@johnmorrisdotca/hata";

const options = countries({ order: "ja" }).map((one) => ({ value: one.alpha2, label: one.name.ja, flag: flagUrl(one.alpha2) }));
// flag is null for the few places with no flag here: draw the name alone
```

### Square tiles and round markers, in CSS

A flag's SVG file in an `&lt;img&gt;` behaves like any picture, so CSS frames it without stretching it too. Use
`manifest(code).framings` to frame it as the package does: the `.1x1.svg` or `.4x3.svg` file where the method is
`adapted`, `object-fit: contain` where the fit is `contain`, and `cover` otherwise, with `object-position: left` (or
`right`) where the fit is `crop` and `crop.at` says so.

```css
.tile img { width: 48px; height: 36px; object-fit: cover; }                       /* 4:3 */
.marker img { width: 32px; height: 32px; object-fit: cover; border-radius: 50%; } /* round */
.marker img.whole { object-fit: contain; background: #e6e6e6; }                   /* where a crop would lose a colour */
```

### A credits page

```ts
import { MANIFEST } from "@johnmorrisdotca/hata/manifest";

const credits = MANIFEST.filter((one) => one.sameAs === null && one.attributionRequired)
  .map((one) => `${one.code}: ${one.file}, ${one.author}, ${one.licence.name}`);
```

### React, Vue and Svelte components

Typed components draw the SVG inline, so the flag is in a server render and a static build. They take the element's props (`code`, `shape`, `size`, `label`, `date`, `variant` and the rest).
React, Vue and Svelte are optional peer dependencies: nothing new is installed for anyone who does not import one.

```jsx
import { Flag, preloadFlags } from "@johnmorrisdotca/hata/react"; // /vue, /svelte and /react-native work the same way
await preloadFlags([{ code: "JP", label: "Japan" }]); // a server's renderToString cannot wait
export const Japan = () => <Flag code="JP" label="Japan" />;
```

```vue
<script setup>import { Flag } from "@johnmorrisdotca/hata/vue";</script>
<template><Flag code="CA" label="Canada" /></template>
```

```svelte
<script>import Flag from "@johnmorrisdotca/hata/svelte";</script>
<Flag code="JP-13" label="Tokyo" />
```

[The frameworks guide](./docs/guides/frameworks.md) has server rendering, hydration, and the element for any other framework.

## API

Read the [complete API reference](https://johnmorrisdotca.github.io/hata/docs/index.html), including typed imports, parameters, missing results and checked examples. The [drawing catalogue](./docs/guides/flag-resources.md) names all fixed modules; existing wildcard imports remain available.

The [API reference](https://johnmorrisdotca.github.io/hata/api.html) lists every export of every entry point with its signature, its parameters, what it returns and an example. It is made from the source by `pnpm site`, so it cannot fall behind the code, and `pnpm check` fails if an export has no summary, no example, or a parameter it does not describe.

| Entry | Exports |
| --- | --- |
| `@johnmorrisdotca/hata` | `FLAG_CODES`, `FLAG_ALIASES`, `isFlagCode`, `flagCode`, `flagUrl`, `aspectOf`, `frame`, `toDataUri`, `VERSION`, and the types `FlagCode`, `FlagUrlOptions`, `FrameOptions`, `Shape` and `Fit` |
| `@johnmorrisdotca/hata/flags/<code>` | the flag's SVG string as the default export and as `svg` |
| `@johnmorrisdotca/hata/load` | `flag`, `flagDataUri`, `flagOn` and the types `FlagOptions`, `FrameOptions` and `LoadedFlagOn` |
| `@johnmorrisdotca/hata/names` | `flagName`, `flagAspect`, `flagCode` (also alpha-3, numeric, IOC, FIFA, a name, an emoji), `flagEmoji`, and the type `NameLanguage` |
| `@johnmorrisdotca/hata/names/fr` | `flagName`, and the same on `@johnmorrisdotca/hata/names/es`, `@johnmorrisdotca/hata/names/de`, `@johnmorrisdotca/hata/names/zh-Hans`, `@johnmorrisdotca/hata/names/zh-Hant`, `@johnmorrisdotca/hata/names/ko`, `@johnmorrisdotca/hata/names/pt`, `@johnmorrisdotca/hata/names/ar` and `@johnmorrisdotca/hata/names/ru` |
| `@johnmorrisdotca/hata/signals` | `SIGNAL_IDS`, `isSignalId`, `signalId`, `signalFlag`, `signalName`, `signalMeaning`, `signalAspect`, `signalInfo`, `signalsFor`, types `SignalId`, `SignalInfo` |
| `@johnmorrisdotca/hata/samurai` | `SAMURAI_IDS`, `isSamuraiId`, `samuraiId`, `samuraiFlag`, `samuraiName`, `samuraiAbout`, `samuraiAspect`, `samuraiInfo`, `samuraiIn`, types `SamuraiId`, `SamuraiInfo` |
| `@johnmorrisdotca/hata/medieval` | `MEDIEVAL_IDS`, `isMedievalId`, `medievalId`, `medievalFlag`, `medievalName`, `medievalAbout`, `medievalAspect`, `medievalInfo`, `medievalIn`, types `MedievalId`, `MedievalInfo` |
| `@johnmorrisdotca/hata/military` | `MILITARY_IDS`, `MILITARY_RESTRICTED_IDS`, `isMilitaryId`, `militaryId`, `militaryFlag`, `militaryName`, `militaryAbout`, `militaryAspect`, `militaryInfo`, `militaryIn`, types `MilitaryId`, `MilitaryInfo`, `MilitaryRestriction` |
| `@johnmorrisdotca/hata/organisations` | `ORGANISATION_IDS`, `isOrganisationId`, `organisationId`, `organisationFlag`, `organisationName`, `organisationAspect`, `loadOrganisationFlag`, `organisationSource`, `organisationTagIds`, `organisationTerms`, type `OrganisationId` |
| `@johnmorrisdotca/hata/search` | `COLOUR_NAMES`, `coloursOf`, `FLAG_TAGS`, `TAG_SOURCES`, `tagsOf`, `flagsWith`, `TAGS`, `findFlags`, `facets`, and their types |
| `@johnmorrisdotca/hata/custom` | `registerFlags`, `removeFlags`, `enableFlags`, `customFlag`, `customName`, `customAspect`, `customId`, `isCustomId`, `listCustomFlags`, `customGroups`, `searchCustomFlags`, `customCreditLine`, `CUSTOM_GROUP`, `MAX_CUSTOM_FLAGS` |
| `@johnmorrisdotca/hata/element` | `defineFlag`, `FLAG_ELEMENT_NAME`, `FLAG_ELEMENT_ATTRIBUTES`, and the types `HataFlagElement` and `FlagElementEventDetail` |
| `@johnmorrisdotca/hata/element/define` | `defineFlag`, after registering `<hata-flag>` |
| `@johnmorrisdotca/hata/react` | `Flag`, `preloadFlags`, `useFlag`: a component that draws the flag's SVG inline |
| `@johnmorrisdotca/hata/react-picked` | `pickFlags(loaders)`: the same component for the flags a page names, so a server build carries only those |
| `@johnmorrisdotca/hata/vue` | `Flag` and `preloadFlags` |
| `@johnmorrisdotca/hata/svelte` | the default export, `Flag` (a `.svelte` file) |
| `@johnmorrisdotca/hata/react-native` | `createFlag(SvgXml)` and `preloadFlags`, over react-native-svg |
| `@johnmorrisdotca/hata/bind` | `resolveFlag`, `preloadFlags`, `cachedFlag`, `boxStyle`, `inlineSvg`, `styleText`, and the types `FlagProps` and `BoundFlag` |
| `@johnmorrisdotca/hata/manifest` | `MANIFEST`, `LEFT_OUT`, `RESTRICTED`, `TAGS`, `manifest`, `leftOut`, `variantsOf`, `variantOn`, `flagOn`, and the types `FlagRecord`, `Framing`, `FramingCrop`, `LeftOutRecord`, `LicenceKind`, `FlagSource`, `Variant`, `FlagRole`, `RoleNote`, `Restricted`, `RestrictedVariant`, `DatedVariant`, `OtherFlag`, `NoFlag`, `FlagOnDay`, `VariantOptions`, `FlagColour` and `ColourName` |

A flag's record, field by field, is in [sources, sizes, limits and the flag record](./docs/guides/sources-sizes-and-limits.md#a-flags-record). Every function is pure and every record it hands out is frozen.

## Theming

A flag is its government's colours, so there is nothing to theme in it. What a page chooses is the frame: its
shape (`flag(code, { shape })`, `frame()` or CSS `object-fit`), a border or a shadow for a white flag on a white page
(`<hata-flag border shadow theme="dark">`, and its three CSS custom properties), and its size. The demo is the worked example:
[`demo/demo.js`](./demo/demo.js) and [`demo/hata.css`](./demo/hata.css).

## Limits

247 of the 250 countries Kuni knows; the first level of sixteen countries' subdivisions; 52 former countries; 71 codes with a reason and no flag (`LEFT_OUT`); public domain, CC0, CC BY and MIT drawings, plus two licensed exceptions; and the largest flag is 372 KB (Virginia), with 59 over the 40 KB budget. Not here: other countries' regions, the United Kingdom's counties, cities, a complete collection of ensigns and standards, or packaged raster flag files. The demo saves PNGs on request. A flag's licence covers the drawing; using a country's flag or seal may still be limited by its law, which [NOTICE.md](./NOTICE.md) explains. The table is in [sources, sizes and limits](./docs/guides/sources-sizes-and-limits.md#limits).

## Accessibility

A flag is a picture, so what Hata can do is make it easy to name.

- **A label on request.** `frame(svg, { label })` and `flag(code, { label })` give the SVG `role="img"`, an
  `aria-label` and a `<title>`; an `&lt;img&gt;` takes the place's name as its `alt`.
- **Named by default in the element.** `<hata-flag>` is `role="img"` with the place's name from Kuni as its
  `aria-label`, in English or Japanese by the page's language, or in French, Spanish, German, Simplified or Traditional Chinese, Korean, Portuguese, Arabic or Russian when the page asks for that language (a place with no name in it keeps the English one), unless `label` says otherwise; a code with no flag
  leaves no unnamed picture behind.
- **A frame that does not mislead.** A square or round flag never drops the colours that make it the flag.
- **Never the only label.** The demo always writes the name beside a flag, in the page's language.
- **In the demo**, every control is at least 44 pixels square, the fields do not zoom on a phone, the detail
  panel is a modal dialog that Escape closes, and the page fits a phone at 390 pixels with no sideways scroll.
- **Not yet.** The demo's colours have not been measured against WCAG contrast ratios, and its Japanese has not
  been read by a native reader (see [Languages](#languages)).

## Browser and runtime support

The package is strings and plain functions, so it runs anywhere JavaScript does: any current browser and Node. The
SVG files work in every browser that shows SVG. Building it needs Node 24 or later; CI tests on Linux, macOS and Windows,
and the demo is played in Chromium at a phone's width and a desk's, and in WebKit at a phone's.

## Languages

Codes and SVG are the same in every language. The demo speaks English and Japanese, with the places' names from Kuni.
Catalogue tags are available in English, Japanese, French, Spanish, German, Simplified Chinese, Traditional Chinese,
Korean, Portuguese, Arabic and Russian. The manifest's reasons are in English as their sources give them.
**Japanese: included; not yet reviewed by a native reader. Corrections welcome.** Every line of the demo is listed beside its English in
[docs/strings-ja.md](./docs/strings-ja.md), and there is an [issue template](https://github.com/johnmorrisdotca/hata/issues/new?template=fix-a-translation.md) for fixing one.

## Roadmap

Not here yet; each is welcome as an [issue](https://github.com/johnmorrisdotca/hata/issues):

- More countries' regions, a whole country at a time: Spain and Italy once their drawings are free, Mexico and India for states with an official flag.
- A simplified drawing of the heaviest seals, beside the full one.
- Dated earlier flags for the countries not yet researched ([docs/decisions.md](./docs/decisions.md#historic-flags-of-present-day-countries)).

Not planned: share-alike or GPL drawings, or Angular or Solid components. Angular and Solid apps can use the custom element.

## Architecture

The root keeps codes and pure SVG helpers separate from lazy loading, names, provenance and the optional element. The [complete original source tree and generation boundaries](./docs/guides/architecture.md) are preserved in the architecture guide.

## Data and licences

| What | From | Licence |
| --- | --- | --- |
| Which file is each place's flag | Wikidata, a snapshot of 2026-10-09 | CC0 |
| Most default flags | Wikimedia Commons, with the file, author and terms in the [provenance list](./docs/provenance.md) | as stated on each file's page, including the accepted terms for Oman and Mississippi |
| Hiroshima and Kagawa | Drawn from the official prefectural specifications | CC0 1.0 |
| The drawings made for a frame | flag-icons 7.5.0 | MIT |
| The other drawings compared | country-flag-icons 1.6.20 and circle-flags 2.8.3 | MIT |
| The places' names, in the docs, the demo, `/names` and `<hata-flag>` | Kuni 1.1.0 (Unicode CLDR and Wikidata) | MIT, Unicode-3.0, CC0 |
| The alpha-3, numeric and IOC lookup, and the flag emoji, in `/names` | Kuni 1.18.0 | MIT |
| The FIFA association codes in `/names` | [FIFA Member Associations](https://inside.fifa.com/associations) | Code facts |
| The pipeline, the frames, the lookups and the demo | written for this package | MIT |

flag-icons 7.6.0 was compared on 2026-11-27 for the twelve codes whose files differ and that hata ships. Commons still won each one, so the frame drawings stay these 7.5.0 files. [The sizes guide](./docs/guides/sources-sizes-and-limits.md) names the files.

How a drawing is chosen and checked, and what each set weighs: [sources, sizes and limits](./docs/guides/sources-sizes-and-limits.md). [NOTICE.md](./NOTICE.md) carries the credit CC BY asks for, country-flag-icons' and flag-icons' MIT notices, and the note on
insignia, and ships with the package. [data-sources/README.md](./data-sources/README.md) says where every input
came from and how to refresh it.

## The name

*Hata* (旗) is Japanese for "flag": a banner on a pole, as in 国旗 (*kokki*, a national flag), 旗揚げ (*hata-age*,
raising a flag, and so founding something) and 旗印 (*hatajirushi*, the emblem on a samurai's banner, and so a
cause). ([Wiktionary: 旗](https://en.wiktionary.org/wiki/旗), which gives "flag, banner".)

## Where it comes from, and where it is used

Hata was written for [Kuni](https://github.com/johnmorrisdotca/kuni), which showed each country's flag as an
emoji: a picture that cannot be sized, looks different on every system, and is two letters on Windows. A survey of
the flag sets on npm found none with Japan's prefectures, none with all of Canada's provinces and territories, and
none keyed by ISO 3166-2 codes; every one of them draws from Wikimedia Commons, so Hata goes there too, and says
which file each flag is.

### Used by

- **[REST in Pieces](https://github.com/spxis/rest-in-pieces)**, a fake-data REST service, gives every country and region a `flag` link to Hata's SVG and draws `/flags/{code}.svg` (with Hata's shapes, crops and variants) when Hata is installed beside it.

Using Hata in something? Open an *Add my project* issue and we will add you.

### The family

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Hata is one of forty-three packages, each made for the same site, each at
[github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). The code of every one is MIT.

**Games — board**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games, one engine.
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): world conquest on a real map.

**Games — cards & tiles**

- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): collectible card frames.
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a colour-card shedding game.
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a crossword tile race.
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaires.

**Games — puzzles**

- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a turning cube, 2×2 to 7×7.
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on many grids.
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a line-joining logic puzzle.

**Games — dice & random**

- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.

**Language**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): small Japanese text tools.
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rockets as drawings and 3D.
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.

**Geography & data**

- [address-plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): addresses in seven countries.
- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computers, phones and consoles, drawn.
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and months as SVG.
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.

**Sports**

- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.

**Emblems & heraldry**

- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.

**Developer tools**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.


**This package is Hata.** The demos of all forty-three share one header and footer, so each links the rest.
<!-- family:end -->

## Development

Biome lints against the shared Kazoku UI configuration. Vitest enforces V8 floors for line, branch, function and statement coverage. Playwright checks the demo and docs in Chromium and WebKit, compares screenshots in the Linux CI image, and scans the main views with axe.

Biome は Kazoku UI の共通設定でリントを行います。Vitest は V8 で行・分岐・関数・文のカバレッジを計測し、下限を検査します。Playwright は Chromium と WebKit でデモとドキュメントの動作を検査し、Linux の CI イメージでスクリーンショットを比較し、axe で主な画面のアクセシビリティを検査します。

```sh
pnpm install
pnpm check                # lint, strict types, build, docs, coverage and the packed package
pnpm lint                 # Biome
pnpm test:coverage        # Vitest with V8 coverage, after pnpm build
pnpm test:package         # pack, install and import it as somebody who installed it would
pnpm test:demo            # Playwright, screenshots and axe on the built demo and docs
pnpm test:usage           # test the packed package's usage examples
pnpm site                 # build the demo into site/, as the Pages workflow publishes it
pnpm screenshots:readme   # take the README's pictures from the built demo, in light and dark
pnpm data                 # rebuild src/flags, src/data and the lists in docs/ (no network, no browser)
pnpm data:compare         # draw every shipped flag beside its source, pixel by pixel
pnpm data:choose          # compare the drawings of every flag and choose what ships
pnpm docs:make            # rewrite docs/strings-ja.md after changing a word of the demo
```

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md); the commands are under [Development](#development), and the rules for the flags are in its own section. Please follow the [code of conduct](./CODE_OF_CONDUCT.md). A security concern is for the [security policy](./SECURITY.md), not a public issue.

## Changes

See [CHANGELOG.md](./CHANGELOG.md). The first version is 1.0.0.

## Licence

MIT, © John Morris. Most default flags come from Wikimedia Commons under each drawing's own terms. The Hiroshima and Kagawa drawings are CC0. The drawings made for frames are from flag-icons (MIT). [NOTICE.md](./NOTICE.md), which ships with the package, gives the credits and notices.
