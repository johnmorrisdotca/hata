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
  <a href="https://johnmorrisdotca.github.io/hata/docs/api/main/index.html"><img alt="4.4 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-4.4%20kB-2f5d4a"></a>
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
<br><em>The gallery on a desk: every flag at its own proportions, found by name or code.</em><br><em>パソコンのギャラリー。すべての旗を本来の縦横比で表示し、名前やコードで探せます。</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/quiz-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/quiz-phone-light.webp" alt="The quiz on a phone, in Japanese: the scores 正解, 連続正解 and 最高連続正解, then question 1 of 10 on a green felt, Mie prefecture's green flag, and four prefecture names. 山梨県 was picked and is red, the right answer 三重県 is green, and the line under them says 残念！これは三重県の旗です。 above the 次の旗 button." width="150">
</picture>
<br><em>The quiz on a phone, in Japanese, after a wrong answer.</em><br><em>スマートフォンのクイズ（日本語）。答えを間違えたところです。</em>
</td>
</tr>
</table>

Hata is the flag set a site that already knows its countries and regions by ISO code (from [Kuni](https://github.com/johnmorrisdotca/kuni), say) can show beside them: 582 flags, each drawn at its own proportions (a law's ratio where a page that was read states one, otherwise as its source draws it), as an SVG that scales to any size, with its source, author and licence. It works in [the demo](https://johnmorrisdotca.github.io/hata/) with nothing to install. [Why Hata, and what is in it](./docs/guides/what-is-in-hata.md).

Hata は、国や地域を ISO コードですでに扱っているサイト（たとえば [Kuni](https://github.com/johnmorrisdotca/kuni) を使うサイト）が、そのすぐ横に表示できる旗のセットです。582の旗はどれも本来の縦横比（法律の比率を示すページを確認できた場合はその比率、それ以外は元の図のとおり）で描いた SVG で、どんな大きさにも拡大でき、出典、作者、ライセンスが付いています。[デモ](https://johnmorrisdotca.github.io/hata/)なら何もインストールせずに使えます。[Hata がある理由と中身](./docs/guides/what-is-in-hata.md)もご覧ください。

## In 30 seconds / 30秒で始める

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

スコープ付きの名前でインストールしてください。npm のスコープなしの `hata` は別の人のパッケージです。

## Who it is for / こんな方に

- **Forms and profiles** that show where somebody is from.
  <br>出身地を表示する**フォームやプロフィール**。
- **Sites rendered on a server**, which need a flag as a string, with no network and no DOM.
  <br>ネットワークも DOM もなしで旗を文字列として使いたい、**サーバーで描画するサイト**。
- **Japanese-language sites** that need the 47 prefectures' flags, and Canadian, American, Australian, British,
  German, French, Swiss, Austrian, Brazilian, Spanish, Italian, Dutch, Portuguese, Pakistani and Ethiopian ones that need their regions' flags, keyed the same way as their
  countries.
  <br>47都道府県の旗が必要な**日本語のサイト**。カナダ、アメリカ、オーストラリア、イギリス、ドイツ、フランス、スイス、オーストリア、ブラジル、スペイン、イタリア、オランダ、ポルトガル、パキスタン、エチオピアの地域の旗が必要なサイトにも向きます。国と同じようにコードで引けます。
- **Any page at all**, with one script tag and a `<hata-flag>`, or an iframe.
  <br>スクリプトタグ1つと `<hata-flag>`、または iframe で使う**あらゆるページ**。
- **Maps, quizzes and games**, with flags as square tiles or round markers, never stretched.
  <br>旗を正方形のタイルや丸い目印にする**地図、クイズ、ゲーム**。引き伸ばすことはありません。
- **Anybody who has to say where a picture came from**: every flag has its source, author and licence in the manifest.
  <br>**画像の出どころを示す必要がある方**。すべての旗の出典、作者、ライセンスがマニフェストにあります。

## The best of it / 主な魅力

- **Round and square frames that never stretch a flag.** `frame()` and `flag(code, { shape })` put a flag in a 4:3, square or round frame, cropped only where a crop keeps every colour, and drawn again for the shape where flag-icons has done so ([frames](./docs/guides/frames-whole-and-cropped.md)).
  <br>**旗を引き伸ばさない丸と正方形の枠**。`frame()` と `flag(code, { shape })` は旗を 4:3、正方形、丸の枠に入れます。切り抜くのはすべての色が残る場合だけで、flag-icons が形に合わせて描き直したものはそれを使います（[枠](./docs/guides/frames-whole-and-cropped.md)）。

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/frames-live-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/frames-live-desk-light.webp" alt="Eight flags (Japan, Canada, the United States, Switzerland, Nepal, Brazil, Tokyo and Bavaria) moving through the four frames in turn: first at their own proportions, then every one in a 4:3 frame, a square one and a round one, with the name of the frame above them and each flag's code below." width="760">
</picture>
<br><em>Flags through the frames: their own proportions, 4:3, square and round, never stretched.</em><br><em>旗を枠に入れた様子：本来の比率、4:3、正方形、丸。引き伸ばしません。</em>
</p>

- **Every province and territory of Canada**, and the regions of nine other countries: 13 of 13 here, keyed by ISO 3166-2 (`CA-BC`, `CA-ON`).
  <br>**カナダのすべての州と準州**、ほかに9か国の地域。カナダは13のうち13を収録し、ISO 3166-2（`CA-BC`、`CA-ON`）で引けます。

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/provinces-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/provinces-desk-light.webp" alt="The ten provinces and three territories of Canada as round flags with their names, in two rows, a red ring passing over one after another from British Columbia in the west to Nunavut in the north." width="760">
</picture>
<br><em>Canada's thirteen, in round frames, each loaded by its code.</em><br><em>カナダの13の州と準州を丸い枠で。それぞれコードで読み込みます。</em>
</p>

- **Former countries that a medal table still names**: the Soviet Union, East and West Germany, Czechoslovakia, Yugoslavia and seven more, with their years ([disputed, former and historic flags](./docs/guides/places-with-more-than-one-flag.md#former-countries)).
  <br>**メダル表に今も名前が残る、かつての国**：ソ連、東西ドイツ、チェコスロバキア、ユーゴスラビアほか7か国を、存在した年とともに収録しています（[争いのある旗、かつての旗、歴史上の旗](./docs/guides/places-with-more-than-one-flag.md#former-countries)）。

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/former-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/former-desk-light.webp" alt="The flags of the twelve former countries one after another, each beside its name, the years it existed and its code: the Netherlands Antilles, Bohemia, Burma, Czechoslovakia, Serbia and Montenegro, East Germany and the rest, with a row of twelve dots marking the place in the list." width="760">
</picture>
<br><em>Twelve countries that no longer exist, each under a code no present-day country uses.</em><br><em>今はない12の国。それぞれ、今の国が使っていないコードを持ちます。</em>
</p>

- **`<hata-flag>`, one tag in any page**: change `code`, `shape` or `size` and the flag follows, with no framework and no bundler ([the element](./docs/guides/embed-element-and-builder.md)).
  <br>**どのページでもタグ1つの `<hata-flag>`**。`code`、`shape`、`size` を変えると旗も変わります。フレームワークもバンドラーも要りません（[要素](./docs/guides/embed-element-and-builder.md)）。

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/element-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/element-desk-light.webp" alt="The hata-flag element's attributes in a code box beside the flag the element draws: Japan at its own proportions, then British Columbia, Bavaria, Texas and the Soviet Union, with the attribute that changed in red, and the flag turning round, square or 4:3 as the shape changes." width="760">
</picture>
<br><em>The same tag with a different code and shape.</em><br><em>同じタグで、コードと形を変えた例です。</em>
</p>

## Features / 特長

<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/hero-phone-light.webp" alt="The flag gallery on a phone in Japanese, with the language chooser, Docs link, tabs and controls at the top of the page." width="390">
</picture>
<br><em>The gallery header and filters on a phone, in Japanese.</em><br><em>スマートフォンのギャラリー上部と絞り込み（日本語）。</em>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/detail-desk-dark.webp">
  <img src="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/detail-desk-light.webp" alt="Tokyo’s flag in the detail panel, with its full drawing, whole and cropped frames, and stored source facts." width="960">
</picture>
<br><em>Tokyo’s detail panel keeps the drawing, frames and source together.</em><br><em>東京都の詳細パネル。図、枠、出典がまとまっています。</em>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/frames-desk-dark.webp">
  <img src="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/frames-desk-light.webp" alt="Tokyo’s whole and cropped flags in square, 4:3 and round frames, preserving the native framing decisions." width="960">
</picture>
<br><em>Compare whole and cropped views at each supported frame shape.</em><br><em>枠の形ごとに、全体表示と切り抜きを比べられます。</em>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/provenance-desk-dark.webp">
  <img src="https://raw.githubusercontent.com/johnmorrisdotca/hata/main/docs/images/provenance-desk-light.webp" alt="Tokyo’s drawing metadata with its source, licence, author and proportions in the gallery’s native detail panel." width="960">
</picture>
<br><em>Read the stored source, author, licence and drawing proportions.</em><br><em>記録された出典、作者、ライセンス、図の比率を確認できます。</em>

### What's in it / 内容

- **582 flags**: 247 of the 250 countries Kuni knows, two places ISO 3166-1 reserves a code for (the Canary Islands and Clipperton Island), 47 of Japan's 47 prefectures,
  13 of Canada's 13 provinces and territories, 57 of the United States' 57 states, district and outlying areas,
  8 of Australia's 8 states and territories, 3 of the United Kingdom's 4 countries, 16 of Germany's 16 states,
  17 of France's 26 regions and overseas collectivities, 26 of Switzerland's 26 cantons, 9 of Austria's 9 states,
  27 of Brazil's 27 states and Federal District, 12 of Spain's 19 autonomous communities and cities, 15 of Italy's 20 regions, 16 of the Netherlands' 18 provinces and Caribbean territories, 1 of Portugal's 20 districts and autonomous regions, 3 of Pakistan's 7 provinces and territories, 11 of Ethiopia's 13 regions and chartered cities and 52 former countries that a medal table or a record book
  still names (the Soviet Union, East and West Germany, Czechoslovakia, Yugoslavia, Austria-Hungary, the Ottoman Empire, Prussia, the Kingdom of Hawaii
  and 44 more, every ISO 3166-3 code that has a flag among them: [former countries](./docs/guides/former-countries.md)). The 197 codes with no flag are listed with their reasons. These include India's 36 states and union territories, Indonesia's seven island groups and Russia's 83 federal subjects. The Russian flags and licences still need checking.
  <br>**582の旗**：Kuni にある250か国のうち247か国、ISO 3166-1 がコードを確保している2つの地域（カナリア諸島とクリッパートン島）、日本の都道府県47/47、カナダの州と準州13/13、アメリカの州・地区・海外領域57/57、オーストラリアの州と準州8/8、イギリスの構成国3/4、ドイツの州16/16、フランスの地域と海外自治体17/26、スイスのカントン26/26、オーストリアの州9/9、ブラジルの州と連邦直轄区27/27、スペインの自治州と自治都市12/19、イタリアの州15/20、オランダの州とカリブ海の領域16/18、ポルトガルの県と自治地域1/20、パキスタンの州と地域3/7、エチオピアの州と特別市11/13、そしてメダル表や記録集に今も名前がある、かつての国52です（ソ連、東西ドイツ、チェコスロバキア、ユーゴスラビア、オーストリア＝ハンガリー、オスマン帝国、プロイセン、ハワイ王国ほか44。ISO 3166-3 のコードのうち旗があるものすべてです：[かつての国](./docs/guides/former-countries.md)）。旗のない197のコードは理由とともに一覧にしています。インドの36の州・連邦直轄領、インドネシアの7つの島のグループ、ロシアの83の連邦構成主体も含みます。ロシアの旗とライセンスの確認はこれからです。
- **Disputed and alternative flags**, side by side, each with a status, dates and a source; Hata takes no side ([disputed, former and historic flags](./docs/guides/places-with-more-than-one-flag.md)).
  <br>**争いのある旗や別の旗**を並べて収録し、それぞれに状態、日付、出典があります。Hata はどの立場も取りません（[争いのある旗、かつての旗、歴史上の旗](./docs/guides/places-with-more-than-one-flag.md)）。
- **True proportions, and frames that keep the flag**: 4:3, square and round, whole or cropped where a crop keeps every colour ([frames](./docs/guides/frames-whole-and-cropped.md)).
  <br>**本来の縦横比と、旗を損なわない枠**：4:3、正方形、丸で、全体を表示するか、すべての色が残る場合は切り抜きます（[枠](./docs/guides/frames-whole-and-cropped.md)）。
- **Embed it anywhere**: `<hata-flag>`, an iframe page, and a builder that writes the code ([the element, the iframe and the builder](./docs/guides/embed-element-and-builder.md)).
  <br>**どこにでも埋め込めます**：`<hata-flag>`、iframe 用のページ、コードを書き出すビルダーがあります（[要素、iframe、ビルダー](./docs/guides/embed-element-and-builder.md)）。
- **Provenance for every flag**, small where it matters, safe to inline, typed, with no dependencies, no network and no DOM.
  <br>**すべての旗に出所の記録**。容量が気になる所では小さく、そのままページに入れても安全で、型が付き、依存パッケージもネットワークも DOM も要りません。
- **Find flags by kind**: `findFlags` searches by name, motif, colour and kind, with tags in eleven languages ([example](./docs/guides/common-tasks.md)). It comes from `@johnmorrisdotca/hata/search`, with [minified](https://github.com/johnmorrisdotca/hata/blob/main/docs/bundle-size.json) and [gzipped](https://johnmorrisdotca.github.io/hata/docs/api/search/index.html) sizes available online.
  <br>**種類から旗を探せます**：`findFlags` は名前、図柄、色、種類で検索し、タグは11言語にあります（[使用例](./docs/guides/common-tasks.md)）。`@johnmorrisdotca/hata/search` から読み込みます。大きさは[ミニファイ後](https://github.com/johnmorrisdotca/hata/blob/main/docs/bundle-size.json)と[gzip 後](https://johnmorrisdotca.github.io/hata/docs/ja/api/search/index.html)の両方を確認できます。

Every point in full: [what is in Hata](./docs/guides/what-is-in-hata.md); how a drawing is chosen and what each set weighs: [sources, sizes and limits](./docs/guides/sources-sizes-and-limits.md).

詳しくは [Hata に入っているもの](./docs/guides/what-is-in-hata.md)を、図の選び方と各セットの大きさは[出典、大きさ、制限](./docs/guides/sources-sizes-and-limits.md)をご覧ください。

## Use it in your project / プロジェクトで使う

The [flag builder](https://johnmorrisdotca.github.io/hata/builder.html) previews each choice and writes code for custom elements, images, iframes, framework components and website code blocks. Its link preserves the setup. See [embedding flags](./docs/embeds.md) for sizes, validated iframe parameters and event messages.

[旗ビルダー](https://johnmorrisdotca.github.io/hata/builder.html)は選んだ内容をその場で表示し、カスタム要素、画像、iframe、フレームワークのコンポーネント、サイトのコードブロック用のコードを書き出します。リンクを開くと同じ設定になります。大きさ、確認される iframe のパラメーター、イベントのメッセージは[旗の埋め込み](./docs/embeds.md)をご覧ください。

### Install / インストール

```sh
npm install @johnmorrisdotca/hata
# or: pnpm add @johnmorrisdotca/hata
# or: yarn add @johnmorrisdotca/hata
```

It ships ES modules with types; nothing has a side effect but `/element/define`, which registers `<hata-flag>`.
Node 24 can also `require()` it.

型付きの ES モジュールとして配布します。副作用があるのは `<hata-flag>` を登録する `/element/define` だけです。Node 24 では `require()` も使えます。

### Install under another name / 別の名前でインストールする

```sh
npm install flags@npm:@johnmorrisdotca/hata
```

```ts no-check
import { flagCode } from "flags";
console.log(flagCode("jp-13"));
```

The alias changes only the import name in your project.

別名で変わるのは、プロジェクト内の読み込み名だけです。

### Guides / ガイド

| Guide / ガイド | What it covers / 内容 |
| --- | --- |
| [Entry points and exports / エントリーとエクスポート](docs/guides/entry-points.md) | Every import, what it carries, its size and its exports.<br>すべての読み込み先、内容、大きさ、エクスポートです。 |
| [Common tasks / よくある使い方](docs/guides/common-tasks.md) | One flag, a flag by code, frames, embedding, former flags, images, sources, names and search.<br>旗1つ、コードでの読み込み、枠、埋め込み、かつての旗、画像、出どころ、名前、検索の例です。 |
| [Data and licences / データとライセンス](docs/guides/data-and-licences.md) | Where each part of the data comes from, and its licence.<br>データの各部分の出どころとライセンスです。 |

## Every way to use it / いろいろな使い方

The [demo](https://johnmorrisdotca.github.io/hata/), the [docs](https://johnmorrisdotca.github.io/hata/docs/) (English and Japanese) and the [embed page](https://johnmorrisdotca.github.io/hata/embed.html). Each way below is a tested file in [`examples/`](./examples) (`pnpm test:usage`).

[デモ](https://johnmorrisdotca.github.io/hata/)、[ドキュメント](https://johnmorrisdotca.github.io/hata/docs/)（英語と日本語）、[埋め込みページ](https://johnmorrisdotca.github.io/hata/embed.html)があります。次の使い方はどれも [`examples/`](./examples) にあり、テストしています（`pnpm test:usage`）。

Guides: [script tag](./docs/guides/html-and-cdn.md), [Vite and webpack](./docs/guides/bundlers.md), [React, Vue, Svelte, Angular](./docs/guides/frameworks.md), [iframe](./docs/guides/embed-in-an-iframe.md), [TypeScript and Node](./docs/guides/typescript-and-node.md), [the element and the builder](./docs/guides/embed-element-and-builder.md), [frames](./docs/guides/frames-whole-and-cropped.md), [disputed, former and historic flags](./docs/guides/places-with-more-than-one-flag.md).

ガイド：[スクリプトタグ](./docs/guides/html-and-cdn.md)、[Vite と webpack](./docs/guides/bundlers.md)、[React、Vue、Svelte、Angular](./docs/guides/frameworks.md)、[iframe](./docs/guides/embed-in-an-iframe.md)、[TypeScript と Node](./docs/guides/typescript-and-node.md)、[要素とビルダー](./docs/guides/embed-element-and-builder.md)、[枠](./docs/guides/frames-whole-and-cropped.md)、[争いのある旗、かつての旗、歴史上の旗](./docs/guides/places-with-more-than-one-flag.md)。

About the set: [what is in Hata](./docs/guides/what-is-in-hata.md), [sources, sizes and limits](./docs/guides/sources-sizes-and-limits.md), [formats, sizes and licences](./docs/guides/formats-and-licences.md), [Hata and the other flag sets](./docs/guides/other-flag-sets.md) and [moving to Hata from another set](./docs/guides/moving-to-hata.md).

セットについて：[Hata に入っているもの](./docs/guides/what-is-in-hata.md)、[出典、大きさ、制限](./docs/guides/sources-sizes-and-limits.md)、[形式、大きさ、ライセンス](./docs/guides/formats-and-licences.md)、[Hata とほかの旗のセット](./docs/guides/other-flag-sets.md)、[ほかのセットから Hata への移行](./docs/guides/moving-to-hata.md)。

## Examples / 使用例

### A country select with flags, from Kuni / Kuni を使った国の選択リスト

```ts
import { countries } from "@johnmorrisdotca/kuni";
import { flagUrl } from "@johnmorrisdotca/hata";

const options = countries({ order: "ja" }).map((one) => ({ value: one.alpha2, label: one.name.ja, flag: flagUrl(one.alpha2) }));
// flag is null for the few places with no flag here: draw the name alone
```

### Square tiles and round markers, in CSS / CSS で作る正方形のタイルと丸い目印

A flag's SVG file in an `&lt;img&gt;` behaves like any picture, so CSS frames it without stretching it too. Use
`manifest(code).framings` to frame it as the package does: the `.1x1.svg` or `.4x3.svg` file where the method is
`adapted`, `object-fit: contain` where the fit is `contain`, and `cover` otherwise, with `object-position: left` (or
`right`) where the fit is `crop` and `crop.at` says so.

旗の SVG ファイルは `&lt;img&gt;` でふつうの画像と同じように扱えるので、CSS の枠でも引き伸ばさずに表示できます。パッケージと同じ枠にするには `manifest(code).framings` を使います。方法が `adapted` なら `.1x1.svg` か `.4x3.svg`、fit が `contain` なら `object-fit: contain`、それ以外は `cover` にします。fit が `crop` で `crop.at` が指定する場合は `object-position: left`（または `right`）にします。

```css
.tile img { width: 48px; height: 36px; object-fit: cover; }                       /* 4:3 */
.marker img { width: 32px; height: 32px; object-fit: cover; border-radius: 50%; } /* round */
.marker img.whole { object-fit: contain; background: #e6e6e6; }                   /* where a crop would lose a colour */
```

### A credits page / 出典の一覧ページ

```ts
import { MANIFEST } from "@johnmorrisdotca/hata/manifest";

const credits = MANIFEST.filter((one) => one.sameAs === null && one.attributionRequired)
  .map((one) => `${one.code}: ${one.file}, ${one.author}, ${one.licence.name}`);
```

### React, Vue and Svelte components / React、Vue、Svelte のコンポーネント

Typed components draw the SVG inline, so the flag is in a server render and a static build. They take the element's props (`code`, `shape`, `size`, `label`, `date`, `variant` and the rest).
React, Vue and Svelte are optional peer dependencies: nothing new is installed for anyone who does not import one.

型付きのコンポーネントが SVG を直接描くので、サーバー描画や静的ビルドにも旗が入ります。要素と同じ指定（`code`、`shape`、`size`、`label`、`date`、`variant` など）を受け取ります。React、Vue、Svelte は任意の peer dependency なので、読み込まない人に何かが追加でインストールされることはありません。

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

サーバー描画、ハイドレーション、ほかのフレームワークで要素を使う方法は[フレームワークのガイド](./docs/guides/frameworks.md)にあります。

## API

Read the [complete API reference](https://johnmorrisdotca.github.io/hata/docs/index.html), including typed imports, parameters, missing results and checked examples. The [drawing catalogue](./docs/guides/flag-resources.md) names all fixed modules; existing wildcard imports remain available.

型付きのインポート、引数、見つからない場合の結果、確認済みの例は [API リファレンス全体](https://johnmorrisdotca.github.io/hata/docs/index.html)をご覧ください。固定のモジュールはすべて[図の一覧](./docs/guides/flag-resources.md)にあります。これまでのワイルドカードのインポートもそのまま使えます。

The [API reference](https://johnmorrisdotca.github.io/hata/api.html) lists every export of every entry point with its signature, its parameters, what it returns and an example. It is made from the source by `pnpm site`, so it cannot fall behind the code, and `pnpm check` fails if an export has no summary, no example, or a parameter it does not describe.

[API リファレンス](https://johnmorrisdotca.github.io/hata/api.html)には、全エントリーの全エクスポートが、シグネチャ、引数、戻り値、例とともに載っています。`pnpm site` がソースから作るのでコードと食い違うことはなく、要約や例がないエクスポート、説明のない引数があると `pnpm check` が失敗します。

The table of every entry and its exports is in [entry points and exports](docs/guides/entry-points.md).

すべてのエントリーとエクスポートの表は[エントリーとエクスポート](docs/guides/entry-points.md)にあります。

A flag's record, field by field, is in [sources, sizes, limits and the flag record](./docs/guides/sources-sizes-and-limits.md#a-flags-record). Every function is pure and every record it hands out is frozen.

旗の記録の各項目は[出典、大きさ、制限と旗の記録](./docs/guides/sources-sizes-and-limits.md#a-flags-record)にあります。関数はすべて純粋で、返される記録は書き換えできないようになっています。

## Theming / 見た目の設定

Use [CSS classes or an SVG sprite](docs/guides/html-and-cdn.md) for flags on a plain page. Import `@johnmorrisdotca/hata/css` and add `class="hata-jp"`, or serve `@johnmorrisdotca/hata/sprite.svg` with your page and use `#hata-jp`.

通常のページでは[CSSのクラスやSVGスプライト](docs/guides/ja/html-and-cdn.md)で旗を表示できます。`@johnmorrisdotca/hata/css` を読み込んで `class="hata-jp"` を付けるか、ページと同じサイトに `@johnmorrisdotca/hata/sprite.svg` を置いて `#hata-jp` を使います。

A flag is its government's colours, so there is nothing to theme in it. What a page chooses is the frame: its
shape (`flag(code, { shape })`, `frame()` or CSS `object-fit`), a border or a shadow for a white flag on a white page
(`<hata-flag border shadow theme="dark">`, and its three CSS custom properties), and its size. The demo is the worked example:
[`demo/demo.js`](./demo/demo.js) and [`demo/hata.css`](./demo/hata.css).

旗の色はそれぞれの政府が定めたものなので、旗そのものの見た目は設定できません。ページで選ぶのは枠です。形（`flag(code, { shape })`、`frame()`、CSS の `object-fit`）、白いページ上の白い旗のための縁や影（`<hata-flag border shadow theme="dark">` と3つの CSS カスタムプロパティ）、大きさを選びます。実例はデモの [`demo/demo.js`](./demo/demo.js) と [`demo/hata.css`](./demo/hata.css) です。

## Flag kinds / 旗の種類

Choose **Flag kind** in the gallery or check the `kind` and `usage` of a variant. A missing usage is `null`. Open a place to see its other flags and the sources for their use. The flag of a day still follows the national flag timeline.

ギャラリーで「旗の種類」を選ぶか、バリアントの `kind` と `usage` を確認します。誰が掲げるか分からない場合は `null` です。地域を開くと、ほかの旗とその使用についての出典が見られます。日付で探す場合は、その日の国旗を表示します。

```ts
import { flag } from "@johnmorrisdotca/hata/load";
import { variantsOf } from "@johnmorrisdotca/hata/manifest";

const ensigns = variantsOf("JP").filter((one) => one.kind === "war-ensign");
const whiteEnsign = await flag("GB", { variant: "white-ensign" });
const civil = await flag("ES", { variant: "civil" });
```

## Limits / 制限

247 of the 250 countries Kuni knows; first-level flags for sixteen countries; 52 former countries; 197 codes with a reason and no flag (`LEFT_OUT`); public domain, CC0, CC BY and MIT drawings, plus two licensed exceptions; and the largest flag is 372 KB (Virginia), with 59 over the 40 KB budget. Not here: other countries' regions, the United Kingdom's counties, cities, a complete collection of ensigns and standards, or packaged raster flag files. The demo saves PNGs on request. A flag's licence covers the drawing; using a country's flag or seal may still be limited by its law, which [NOTICE.md](./NOTICE.md) explains. The table is in [sources, sizes and limits](./docs/guides/sources-sizes-and-limits.md#limits).

Kuni にある250か国のうち247か国、16か国の第1階層の地域の旗、かつての国52、旗がなく、その理由を記録した197のコード（`LEFT_OUT`）。図はパブリックドメイン、CC0、CC BY、MIT と、ライセンス上の例外2つです。最大の旗は372 KB（バージニア州）で、40 KB の目安を超える旗は59あります。ほかの国の地域、イギリスのカウンティ、都市、軍艦旗や軍旗の完全な収集、ラスター画像の旗ファイルは含みません。デモでは PNG を保存できます。旗のライセンスは図に対するものです。国の旗や紋章の使用は、法律で制限される場合があります。詳しくは [NOTICE.md](./NOTICE.md) をご覧ください。表は[出典、大きさ、制限](./docs/guides/sources-sizes-and-limits.md#limits)にあります。

## Accessibility / アクセシビリティ

A flag is a picture, so what Hata can do is make it easy to name.

旗は画像なので、Hata にできるのは名前を付けやすくすることです。

What a page can rely on, and what is not done yet, is listed in the [accessibility guide](docs/guides/accessibility.md).

ページで使えることと、まだできていないことは、[アクセシビリティのガイド](docs/guides/accessibility.md)にまとめています。

## Browser and runtime support / 対応ブラウザーと実行環境

The package is strings and plain functions, so it runs anywhere JavaScript does: any current browser and Node. The
SVG files work in every browser that shows SVG. Building it needs Node 24 or later; CI tests on Linux, macOS and Windows,
and the demo is played in Chromium at a phone's width and a desk's, and in WebKit at a phone's.

パッケージは文字列と普通の関数なので、JavaScript が動く所ならどこでも動きます。最新のブラウザーと Node です。SVG ファイルは SVG を表示できるすべてのブラウザーで使えます。ビルドには Node 24 以降が必要です。CI は Linux、macOS、Windows で確認し、デモは Chromium のスマートフォン幅とパソコン幅、WebKit のスマートフォン幅で操作しています。

## Languages / 言語

Codes and SVG are the same in every language. The demo speaks English and Japanese, with the places' names from Kuni.
Catalogue tags are available in English, Japanese, French, Spanish, German, Simplified Chinese, Traditional Chinese,
Korean, Portuguese, Arabic and Russian. The manifest's reasons are in English as their sources give them.
**Japanese: included; not yet reviewed by a native reader. Corrections welcome.** Every line of the demo is listed beside its English in
[docs/strings-ja.md](./docs/strings-ja.md), and there is an [issue template](https://github.com/johnmorrisdotca/hata/issues/new?template=fix-a-translation.md) for fixing one.

コードと SVG はどの言語でも同じです。デモは英語と日本語で、地域名は Kuni のものです。一覧のタグは英語、日本語、フランス語、スペイン語、ドイツ語、簡体字中国語、繁体字中国語、韓国語、ポルトガル語、アラビア語、ロシア語にあります。マニフェストの理由は、出典のとおり英語です。**日本語は収録済みですが、母語話者の確認はまだです。直しの提案を歓迎します**。デモの文言はすべて、英語と並べて [docs/strings-ja.md](./docs/strings-ja.md) にあります。直すための [issue テンプレート](https://github.com/johnmorrisdotca/hata/issues/new?template=fix-a-translation.md)もあります。

## Roadmap / 今後の予定

Not here yet; each is welcome as an [issue](https://github.com/johnmorrisdotca/hata/issues):

次の内容はまだありません。どれも [issue](https://github.com/johnmorrisdotca/hata/issues) で歓迎します。

- Check the official flags and licences for Russia's federal subjects. Review Mexico's states for official flags.
  <br>ロシアの連邦構成主体の公式旗とライセンスを確認します。メキシコの各州に公式旗があるか調べます。
- A simplified drawing of the heaviest seals, beside the full one.
  <br>特に重い紋章の簡略版を、完全版と並べて用意します。
- Dated earlier flags for the countries not yet researched ([docs/decisions.md](./docs/decisions.md#historic-flags-of-present-day-countries)).
  <br>まだ調べていない国の、日付の付いた以前の旗（[docs/decisions.md](./docs/decisions.md#historic-flags-of-present-day-countries)）。

Not planned: share-alike or GPL drawings, or Angular or Solid components. Angular and Solid apps can use the custom element.

予定していないもの：share-alike や GPL の図、Angular や Solid のコンポーネント。Angular と Solid のアプリではカスタム要素を使えます。

## Architecture / 構成

The root keeps codes and pure SVG helpers separate from lazy loading, names, provenance and the optional element. The [complete original source tree and generation boundaries](./docs/guides/architecture.md) are preserved in the architecture guide.

ルートのエントリーは、コードと純粋な SVG の補助関数を、遅延読み込み、名前、出所の記録、任意の要素から分けています。[ソース構成の全体と生成物の境界](./docs/guides/architecture.md)は構成ガイドにあります。

## Data and licences / データとライセンス

Each part of the data, where it comes from and its licence are listed in [data and licences](docs/guides/data-and-licences.md).

データの各部分の出どころとライセンスは[データとライセンス](docs/guides/data-and-licences.md)にまとめています。

flag-icons 7.6.0 was compared on 2026-11-27 for the twelve codes whose files differ and that hata ships. Commons still won each one, so the frame drawings stay these 7.5.0 files. [The sizes guide](./docs/guides/sources-sizes-and-limits.md) names the files.

2026-11-27に、ファイルが異なり Hata が収録する12のコードについて flag-icons 7.6.0 と比べました。どれも Commons の図のほうがよかったため、枠用の図は 7.5.0 のファイルのままです。ファイル名は[大きさのガイド](./docs/guides/sources-sizes-and-limits.md)にあります。

How a drawing is chosen and checked, and what each set weighs: [sources, sizes and limits](./docs/guides/sources-sizes-and-limits.md). [NOTICE.md](./NOTICE.md) carries the credit CC BY asks for, country-flag-icons' and flag-icons' MIT notices, and the note on
insignia, and ships with the package. [data-sources/README.md](./data-sources/README.md) says where every input
came from and how to refresh it.

図の選び方と確かめ方、各セットの大きさは[出典、大きさ、制限](./docs/guides/sources-sizes-and-limits.md)にあります。CC BY が求めるクレジット、country-flag-icons と flag-icons の MIT の表示、紋章についての注記は [NOTICE.md](./NOTICE.md) にあり、パッケージに同梱します。入力データの出どころと更新方法は [data-sources/README.md](./data-sources/README.md) にあります。

<a name="the-name"></a>

## The name / 名前について

*Hata* (旗) is Japanese for "flag": a banner on a pole, as in 国旗 (*kokki*, a national flag), 旗揚げ (*hata-age*,
raising a flag, and so founding something) and 旗印 (*hatajirushi*, the emblem on a samurai's banner, and so a
cause). ([Wiktionary: 旗](https://en.wiktionary.org/wiki/旗), which gives "flag, banner".)

*Hata*（旗）は日本語で、竿に掲げる布のことです。国旗（*こっき*）、旗揚げ（*はたあげ*、旗を掲げることから、何かを始めること）、旗印（*はたじるし*、武士の旗の紋から、掲げる目標）といった言葉があります（[Wiktionary の「旗」](https://en.wiktionary.org/wiki/旗)は "flag, banner" としています）。

## Where it comes from, and where it is used / 作られた背景と使われている場所

Hata was written for [Kuni](https://github.com/johnmorrisdotca/kuni), which showed each country's flag as an
emoji: a picture that cannot be sized, looks different on every system, and is two letters on Windows. A survey of
the flag sets on npm found none with Japan's prefectures, none with all of Canada's provinces and territories, and
none keyed by ISO 3166-2 codes; every one of them draws from Wikimedia Commons, so Hata goes there too, and says
which file each flag is.

Hata は [Kuni](https://github.com/johnmorrisdotca/kuni) のために作りました。Kuni は各国の旗を絵文字で表示していましたが、絵文字は大きさを変えられず、環境ごとに見た目が違い、Windows では2文字になります。npm の旗のセットを調べたところ、日本の都道府県があるもの、カナダの州と準州がすべてあるもの、ISO 3166-2 のコードで引けるものはありませんでした。どれも Wikimedia Commons から図を取っているので、Hata も Commons を使い、各旗がどのファイルかを示しています。

### Used by / 利用例

- **[REST in Pieces](https://github.com/spxis/rest-in-pieces)**, a fake-data REST service, gives every country and region a `flag` link to Hata's SVG and draws `/flags/{code}.svg` (with Hata's shapes, crops and variants) when Hata is installed beside it.
  <br>テストデータを返す REST サービス **[REST in Pieces](https://github.com/spxis/rest-in-pieces)** は、すべての国と地域に Hata の SVG への `flag` リンクを付けます。Hata を一緒にインストールすると、`/flags/{code}.svg` を（Hata の形、切り抜き、別の旗を含めて）描きます。

Using Hata in something? Open an *Add my project* issue and we will add you.

Hata を使っていれば、*Add my project* の issue を開いてください。追加します。

### The family / ファミリー

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Hata is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Hata は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

**Drawings / 図とイラスト**

- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
  世界と各地域の地図。
- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
  SVG のスポーツのエンブレムと用具。
- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): frames for collectible cards.
  コレクション用のカード枠。
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computer, phone and console drawings.
  コンピューター、携帯電話、ゲーム機の図。
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
  SVG の旗。
- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.
  日本の家紋を SVG で。
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and calendars as SVG.
  SVG のカレンダーアイコンと月間カレンダー。
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
  縮尺どおりに描いた競技場。
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
  SVG のスポーツ用ジャージとユニフォーム。
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.
  SVG のトーナメント表。

**Games / ゲーム**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
  ドミノとメキシカントレイン。
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
  駒の階級を隠して遊ぶ戦略ゲーム。
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a coloured-card shedding game.
  色つきのカードを出し切るゲーム。
- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
  宝石をそろえるパズル。
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
  SVG の麻雀牌。
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
  当てずっぽうに頼らず解けるマインスイーパー。
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
  手軽に遊べる8種類のパズル。
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
  ナンプレなどの数字パズル。
- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
  ダイスと出目の確率。
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a fast crossword tile game.
  文字タイルをクロスワードのように並べて速さを競うゲーム。
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a cube puzzle, 2×2 to 7×7.
  回して遊ぶキューブパズル（2×2〜7×7）。
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on grids of many shapes.
  さまざまな形のマスで作る迷路。
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games on one engine.
  一つのエンジンで動くアブストラクトゲーム。
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
  バックギャモンとその派生ルール。
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
  パイプをつなぐパズル。
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): a conquest game on a real map.
  実際の地図で遊ぶ征服ゲーム。
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
  ペグ・ソリティア。
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaire.
  トランプとソリティア。
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a connect-the-pairs puzzle.
  線をつなぐ論理パズル。

**Look-ups / 辞典・データ**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
  漢字を部品から探す。
- [Darekana](https://github.com/johnmorrisdotca/darekana) (誰かな), [demo](https://johnmorrisdotca.github.io/darekana/): Japanese family names looked up.
  日本の名字を調べる。
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
  日本語の単語と漢字。
- [Kinshu](https://github.com/johnmorrisdotca/kinshu) (金種), [demo](https://johnmorrisdotca.github.io/kinshu/): currencies, cash and exchange rates.
  通貨、現金、為替レート。
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
  単語リストとことば遊びのルール。
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.
  世界の国と行政区画。
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
  スポーツの名言と歴史。
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.
  テストデータ用の日本人の名前。

**Text tools / テキストツール**

- [Address Plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): address parsing and formatting.
  住所の解析と整形。
- [Dokokana](https://github.com/johnmorrisdotca/dokokana) (どこかな), [demo](https://johnmorrisdotca.github.io/dokokana/): Japanese name search.
  日本人の名前の検索。
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): tools for Japanese text.
  日本語の文章に使える小さなツール。
- [Kirimoji](https://github.com/johnmorrisdotca/kirimoji) (切り文字), [demo](https://johnmorrisdotca.github.io/kirimoji/): a Japanese word splitter, with readings.
  日本語の文章の分かち書きと読み。
- [Korasiku](https://github.com/johnmorrisdotca/korasiku) (コラシック), [demo](https://johnmorrisdotca.github.io/korasiku/): many terms found in a text at once.
  文章の中の多くの語をまとめて検索。
- [Ludishtein](https://github.com/johnmorrisdotca/ludishtein) (ルーディシュタイン), [demo](https://johnmorrisdotca.github.io/ludishtein/): the closest word in a list.
  いちばん近い単語の検索。

**Developer tools / 開発ツール**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.
  シード値で再現できるテストデータと REST API。
- [SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client) (スミラブ・クライアント), [demo](https://johnmorrisdotca.github.io/sumilabu-client/): a ticket and telemetry client.
  チケットとテレメトリーのクライアント。
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.
  シード値で再現できる乱数。

**Fonts / フォント**

- [Asanova](https://github.com/johnmorrisdotca/asanova) (アサノヴァ), [demo](https://johnmorrisdotca.github.io/asanova/): a single-case Latin and kana display font.
  欧文大文字とかなの見出し用書体。
- [Dotastra](https://github.com/johnmorrisdotca/dotastra) (ドタストラ), [demo](https://johnmorrisdotca.github.io/dotastra/): an alphabet of bars and dots.
  棒と点だけのアルファベットのフォント。
- [Kamon Font](https://github.com/johnmorrisdotca/kamon-font) (家紋フォント), [demo](https://johnmorrisdotca.github.io/kamon-font/): Japanese family crests as a font. Not on npm yet.
  日本の家紋を収録したフォント。npm ではまだ公開していません。
- [Microma JP](https://github.com/johnmorrisdotca/michroma-jp) (ミクロマ), [demo](https://johnmorrisdotca.github.io/michroma-jp/): a wide Latin and kana display font.
  横長の欧文・かなの見出し用書体。
- [Moji Editor](https://github.com/johnmorrisdotca/moji-editor) (文字エディター), [demo](https://johnmorrisdotca.github.io/moji-editor/): an open-source glyph editor.
  フォントの字形を描くオープンソースのエディター。

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
  線画の地球儀。
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
  恒星、星座、星図。
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rocket drawings and 3D views.
  ロケットの図と3D表示。
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.
  太陽、惑星、衛星。


**This package is Hata.** All the demos share one header and footer and link to each other.

**このパッケージは Hata です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
<!-- family:end -->

## Development / 開発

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

## Contributing / 参加する

See [CONTRIBUTING.md](./CONTRIBUTING.md); the commands are under [Development](#development--開発), and the rules for the flags are in its own section. Please follow the [code of conduct](./CODE_OF_CONDUCT.md). A security concern is for the [security policy](./SECURITY.md), not a public issue.

[CONTRIBUTING.md](./CONTRIBUTING.md) をご覧ください。コマンドは[開発](#development--開発)に、旗の決まりは専用の節にあります。[行動規範](./CODE_OF_CONDUCT.md)を守ってください。セキュリティの心配は、公開の issue ではなく[セキュリティ方針](./SECURITY.md)に従って連絡してください。

## Changes / 変更履歴

See [CHANGELOG.md](./CHANGELOG.md). The first version is 1.0.0.

[CHANGELOG.md](./CHANGELOG.md) をご覧ください。最初のバージョンは1.0.0です。

## Licence / ライセンス

MIT, © John Morris. Most default flags come from Wikimedia Commons under each drawing's own terms. The Hiroshima and Kagawa drawings are CC0. The drawings made for frames are from flag-icons (MIT). [NOTICE.md](./NOTICE.md), which ships with the package, gives the credits and notices.

MIT ライセンス、© John Morris。ほとんどの初期の旗は Wikimedia Commons のもので、各図の条件に従います。広島と香川の図は CC0、枠用の図は flag-icons（MIT）です。クレジットと表示は、パッケージに同梱する [NOTICE.md](./NOTICE.md) にあります。
