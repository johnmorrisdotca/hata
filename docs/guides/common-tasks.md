---
title: "Common tasks / よくある使い方"
section: how-to
order: 30
description: "Short examples for the things a page does most with flags. / 旗でよく行うことの短い例です。"
---

## 1. One flag / 1. 旗を1つ読み込む

```ts no-check
import japan from "@johnmorrisdotca/hata/flags/jp";
import { svg as tokyo } from "@johnmorrisdotca/hata/flags/jp-13";
import bavaria from "@johnmorrisdotca/hata/flags/de-by";

element.innerHTML = japan;
```

Each flag's types carry a doc comment naming the place, its proportions, its size and its source, so an editor
shows which flag an import is.

各旗の型には、地域名、縦横比、大きさ、出典を書いた説明コメントがあるので、エディターでどの旗の読み込みかが分かります。

## 2. Any flag by its code / 2. コードでどの旗も読み込む

```ts no-check
import { flag, flagDataUri } from "@johnmorrisdotca/hata/load";

const svg = await flag(form.country);              // "JP", "jp", "JP-13", "ca_on": any case
image.src = (await flagDataUri("US-TX")) ?? "";    // ready for an image element
```

A code with no flag here, a malformed one, or anything that is not a code gives `null`, never a near miss. Only an
argument that is not a string throws.

旗のないコード、形のおかしいコード、コードでないものは `null` になり、似た旗を返すことはありません。例外になるのは、引数が文字列でない場合だけです。

## 3. Frames that never stretch, and never misrepresent / 3. 引き伸ばさず、誤解させない枠

```ts no-check
import { frame } from "@johnmorrisdotca/hata";
import canada from "@johnmorrisdotca/hata/flags/ca";
import { flag } from "@johnmorrisdotca/hata/load";

await flag("CA", { shape: "1:1" });                // flag-icons' square of Canada, drawn for the shape
frame(canada, { shape: "round", label: "Canada" }); // the whole flag on a neutral disc, with role="img" and a title
await flag("US", { shape: "1:1", fit: "crop" });   // the canton and a slice of the stripes, not the middle stripes
```

Every flag is offered whole and cropped, at 4:3, square and round, and a crop is kept only where it shows the flag fairly. [Whole and cropped, and how each frame is measured](frames-whole-and-cropped.md).

すべての旗に、4:3、正方形、丸の全体表示と切り抜きがあります。切り抜きは、旗を正しく伝える場合だけ残しています。[全体表示と切り抜き、枠ごとの測り方](frames-whole-and-cropped.md)をご覧ください。

## 4. Embed it anywhere / 4. どこにでも埋め込む

One script tag and an element, for any page:

どのページでも、スクリプトタグ1つと要素で使えます。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/hata@1/dist/element-define.js"></script>
<p>Where I live: <hata-flag code="CA-BC"></hata-flag> British Columbia</p>
<hata-flag code="JP-13" shape="round" size="48" border shadow></hata-flag>
```

`code`, `shape`, `size`, `variant`, `date`, `fit`, `label`, `lang`, `theme`, `border`, `shadow` and `loading` are attributes and properties. The table of them, the iframe for a site that allows no scripts, the framework notes and the **Embed this flag** builder are in [the element, the iframe and the builder](embed-element-and-builder.md).

`code`、`shape`、`size`、`variant`、`date`、`fit`、`label`、`lang`、`theme`、`border`、`shadow`、`loading` は属性でもプロパティでもあります。その一覧、スクリプトを使えないサイト向けの iframe、フレームワークの注意点、**Embed this flag** ビルダーは[要素、iframe、ビルダー](embed-element-and-builder.md)にあります。

## Disputed, former and historic flags / 争いのある旗、かつての旗、歴史上の旗

A place with more than one flag in real use has them all, each with a status, and Hata takes no side. 52 former countries have flags under codes no present-day country uses, and 48 present-day countries have dated flag entries.

実際に使われている旗が複数ある地域は、すべてを状態付きで収録し、Hata はどの立場も取りません。かつての国52には、今の国が使っていないコードで旗があり、今の国48には日付の付いた旗の記録があります。

```ts no-check
import { flag } from "@johnmorrisdotca/hata/load";

await flag("AF", { variant: "de-facto" });             // the Taliban's flag; flag("AF") is the Republic's tricolour
await flag("URS");                                     // the Soviet Union (also "SU", "SUHH")
await flag("CA", { date: "1962-09-29", role: "in-use" }); // the Red Ensign, flown that day
```

[Disputed, former and historic flags](places-with-more-than-one-flag.md) has the variants, the codes, the dates and the reasons.

別の旗、コード、日付、理由は[争いのある旗、かつての旗、歴史上の旗](places-with-more-than-one-flag.md)にあります。

## 5. An `&lt;img&gt;`, from the CDN or your own folder / 5. CDN や自分のフォルダーの `&lt;img&gt;`

```ts no-check
import { flagUrl, toDataUri } from "@johnmorrisdotca/hata";

flagUrl("JP-13");                       // "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/hata@1/dist/svg/jp-13.svg"
flagUrl("US-TX", { base: "/flags" });   // "/flags/us-tx.svg", for a copy of dist/svg/ in your own site
toDataUri(svg);                         // "data:image/svg+xml,…", smaller than base64
```

## 6. Where a flag comes from / 6. 旗の出どころ

```ts no-check
import { leftOut, manifest } from "@johnmorrisdotca/hata/manifest";

manifest("JP-13");   // { source: "commons", file: "Flag of Tokyo Metropolis.svg", licence: { kind: "public-domain", … }, author, why, … }
manifest("YE")?.why; // why the Commons drawing ships
manifest("CA")?.framings["1:1"]; // { method: "adapted", fit: "contain", source: "flag-icons", coverLoses: ["red 65% to 29%"], … }
leftOut("EH");       // { kind: "no-flag", reason: "Western Sahara has no flag of its own on Wikidata …" }
```

## 7. Names, for a caption or a screen reader / 7. キャプションや画面読み上げ用の名前

```ts no-check
import { flagAspect, flagName } from "@johnmorrisdotca/hata/names";

flagName("DE-BY");        // "Bavaria"
flagName("DE-BY", "ja");  // "バイエルン自由州"
flagAspect("CH");         // 1: Switzerland's flag is square
```

## 8. Find flags by kind / 8. 種類から旗を探す

Search the flag gallery for **diagonal stripes** or **Nordic cross**, or the
signal gallery for **signal flags**. The same tag labels, readings and search
words are available to `findFlags` in all eleven package languages.

旗のギャラリーでは**斜めのしま**や**北欧十字**、信号旗のギャラリーでは**信号旗**を検索できます。同じタグ名、読み、検索語は、パッケージの11言語すべてで `findFlags` に使えます。

```ts no-check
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

タグ名の表示には、マニフェストの記録、名前付きの別の旗、各図セットの情報にある `tagIds` を使います。団体の旗は `organisationTagIds(id)` で同じ一覧を得られます。タグ ID は上位のタグも含むので、斜めのしまは、しまにも数えます。`variants: true` を渡すと、日付や名前の付いた追加の図も見られます。指定した色と図柄がすべて一致する必要があるときは `flagsWith`、各図柄タグの根拠を見るには `tagsOf` を使います。

## In a page, with no bundler / バンドラーなしのページで使う

[Read the complete original HTML image recipe](loading-flags.md#original-html-image-recipes).

[HTML で画像を使う元の手順の全文](loading-flags.md#original-html-image-recipes)をご覧ください。
