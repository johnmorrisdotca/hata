# Changelog

All notable changes to this project are written here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- Show flags with CSS classes or an SVG sprite. Choose a group or build a file with just the codes you use (MODULES-1426).
- CSSのクラスやSVGスプライトで旗を表示できます。国や地域のグループを選んだり、使う旗のコードだけでファイルを作ったりできます（MODULES-1426）。
## [1.39.0] - 2026-12-29

### Added

- Look up the design, adoption date, designer, official meanings and use of a flag with `flagFacts` in `/facts` or through the manifest.
- `/facts` の `flagFacts` やマニフェストで、旗の図柄、採用日、デザイナー、公的な意味、使い方を調べられます。
- Filter the gallery by flag kind: see Spain’s plain civil flag, the UK White Ensign and both Japanese naval ensigns, with their sources and dates. National shows country flags, Regional shows flags such as those of Japan’s prefectures, and downloads name the flag you chose.
- ギャラリーで旗の種類を選べます。スペインの紋章のない民間旗、イギリスのホワイト・エンサイン、日本の2つの軍艦旗を、出典や使用期間とともに見られます。「国旗」では各国の旗を、「地域の旗」では日本の都道府県などの旗を表示し、ダウンロードした一覧には選んだ旗の名前が入ります。
- Find flags by features and colours with `flagsWith` and `flagCounts`. The gallery shows a count on each choice, and the details show where each feature comes from.
- `flagsWith` と `flagCounts` で旗の模様と色から探せます。ギャラリーでは各項目に件数を、旗の詳細に模様の出どころを表示します。
- The `/names` entry now exports `FLAG_ALIASES` for current countries. Look up the Caribbean Netherlands by `BES`, `535` or 🇧🇶.
- `/names` に現在の国のコードをまとめた `FLAG_ALIASES` を追加しました。オランダ領カリブは `BES`、`535`、🇧🇶 で探せます。
- `leftOut(code)` now explains why there is no flag for each of India’s 36 states and union territories and Indonesia’s seven island groups. It also lists Russia’s 83 federal subjects, whose flags and licences are still to be checked.
- `leftOut(code)` で、インドの36の州・連邦直轄領とインドネシアの7つの島のグループに旗がない理由を確認できます。ロシアの83の連邦構成主体も一覧に加えました。旗とライセンスの確認はこれからです。
- The guides list recent flag changes and proposals. Dated lookups now cover the current flags of Honduras, Kyrgyzstan, Mississippi and Utah.
- ガイドで最近の旗の変更や提案を読めます。日付を指定して、ホンジュラス、キルギス、ミシシッピ州、ユタ州の現在の旗を調べられます。
- On a phone, the gallery’s flag kind, features and colours filters open from a “More filters” button, so the flags stay on the first screen.
- スマートフォンのギャラリーでは、旗の種類、模様、色の絞り込みは「ほかの絞り込み」ボタンから開きます。そのため、最初の画面に旗が表示されます。

### Fixed

- The "Flags by date" quiz no longer offers two flags that differ only in their number of stars, such as two of Brazil’s.
- 「日付で選ぶ旗」のクイズでは、星の数だけが違う旗（ブラジルの旗など）を、同じ問題の選択肢に並べなくなりました。
- `<hata-flag>` now leaves room around the whole flag for `rounded` and `gloss`, so the corners stay visible and the highlight sits on the frame. False values for `gloss` and `wave` turn those effects off.
- `<hata-flag>` の `rounded` と `gloss` は旗の周りに余白をとるようになり、旗の角まで見えて、光は枠に当たります。`gloss` と `wave` に偽の値を指定すると効果がオフになります。
- When a place has no dated flags and no default flag, `flagOn(code, date)` now gives the reason from `leftOut(code)`.
- 日付のある旗も既定の旗もない地域では、`flagOn(code, date)` が `leftOut(code)` と同じ理由を返すようになりました。

## [1.38.0] - 2026-12-28

### Added

- The Map tab counts flags by UN subregion and shows flags on the map as you zoom in. Choose the UK or France to see regional flags. Both guides now have a live map (MODULES-1430).
- 「地図」タブで国連の地域区分ごとに旗の数を確認できます。地図を拡大すると旗が表示されます。英国とフランスの地域の旗も見られます。英語と日本語のガイドで地図を試せます（MODULES-1430）。
- Play new quizzes on similar flags, colours, fragments, continents, capitals and flags by date. Find the odd one out or name every place in any order. Typed answers now accept more names and kana (MODULES-1424).
- 似た旗、色、旗の一部、大陸、首都、日付で選ぶ旗のクイズを追加しました。仲間はずれを探したり、好きな順番で全部の名前を答えたりできます。別名やかなでも答えられます（MODULES-1424）。
- Match flags with flags, names, capitals, outlines or earlier flags. Play alone, with a friend or against the computer, or try to beat your best time. Share a board or play the daily game (MODULES-1419).
- 旗を、同じ旗、名前、首都、国の形、昔の旗のどれかと組み合わせるペア探しを追加しました。ひとりでも、友だちやコンピューターと対戦しても遊べます。最短記録に挑戦したり、カードの並びを共有したり、今日の問題を遊んだりできます（MODULES-1419）。

## [1.37.1] - 2026-12-28

- The demo and the docs site have the family's new header, tabs, buttons and footer, from Kazoku UI 2.1. / デモとドキュメントサイトのヘッダー、タブ、ボタン、フッターを、Kazoku UI 2.1 の新しいものにしました。

## [1.37.0] - 2026-12-22

### Added

- Browse flags by motif or kind in eleven languages with `findFlags`, `TAGS` and tag counts. The galleries now find Nordic crosses, diagonal stripes and maritime signal flags by kind (MODULES-2198).
- `findFlags`、`TAGS`、タグごとの件数を追加しました。旗の模様や種類で11言語から探せます。ギャラリーでも北欧十字、斜めのしま、船の信号旗などを種類で探せます（MODULES-2198）。

### Changed

- `@johnmorrisdotca/hata/search` is larger, because it now carries the tag words and the names it searches: 315 KB minified, 81.4 KB gzipped (it was 83 KB, 25.4 KB gzipped). Importing `coloursOf`, `tagsOf` or `flagsWith` from it loads the same file.
- `@johnmorrisdotca/hata/search` は、検索に使うタグの言葉と名前を含むようになり、大きくなりました。ミニファイ後で315 KB、gzip で81.4 KB です（以前は83 KB、gzip で25.4 KB）。`coloursOf`、`tagsOf`、`flagsWith` を読み込む場合も同じファイルを読みます。
- The README is in English and Japanese, and its long tables and examples are in guides.
- README を英語と日本語にし、長い表と例はガイドに移しました。

## [1.36.0] - 2026-12-12

### Added

- **Azad Kashmir** (`PK-JK`): its government's flag, public domain on Commons, with `disputed` set on the place (MODULES-2086). A region whose territory is contested shows the flag used by the government its ISO 3166-2 code belongs to; the package takes no side on the claim (`docs/decisions.md`).
- **アザド・カシミール**（`PK-JK`）の旗を追加しました。コモンズでパブリックドメインの図で、場所には `disputed`（領有が争われている）が付きます（MODULES-2086）。領有が争われている地域には、ISO 3166-2のコードが属する政府が使っている旗を表示します。領有の主張には、どちらの側にも立ちません（`docs/decisions.md`）。
- Hiroshima (`JP-34`) and Kagawa (`JP-37`) complete the set of 47 Japanese prefecture flags. Both SVGs are CC0 drawings made from the official construction figures (MODULES-1609).
- 広島県（`JP-34`）と香川県（`JP-37`）の県旗を追加し、47都道府県の旗がそろいました。両県の公式割出図に基づいて作図したSVGはCC0です（MODULES-1609）。

### Fixed

- React 19 in development no longer warns that `use()` was called in an earlier render and not when the flag finished loading: the React `Flag` and `useFlag` of `/react` and `/react-picked` call `use()` on every render.
- React 19 の開発モードで、旗の読み込みが終わったときに「前の描画で `use()` を呼んだのに今回は呼ばれていない」という警告が出ていたのを直しました。`/react` と `/react-picked` の `Flag` と `useFlag` は、描画のたびに `use()` を呼びます。

## [1.35.0] - 2026-12-12

### Added

- `@johnmorrisdotca/hata/react-picked`: `pickFlags(loaders)` gives the React `Flag`, `useFlag` and `preloadFlags` for a table of flags the page names (`{ JP: () => import("@johnmorrisdotca/hata/flags/jp") }`). A server build that follows `/react`'s table of loaders puts every flag in each page's function (about 16 MB; one site's function went from 35 MB to 51 MB); this entry imports no flag, no table of flags and no manifest, so a function carries the flags in the table and no others. The keys are `/load`'s (a code, `AF--de-facto`, `CA 1:1`); `date` and `which` need the manifest and are not there. `/react` and `/bind` no longer load the names when a `label` is given and the flag's own drawing says its proportions (MODULES-2051).
- `@johnmorrisdotca/hata/react-picked` の `pickFlags(loaders)` は、ページが渡した旗の表（`{ JP: () => import("@johnmorrisdotca/hata/flags/jp") }`）に合わせた React の `Flag`、`useFlag`、`preloadFlags` を返します。サーバー用のビルドが `/react` の読み込み表をたどると、すべての旗が各ページの関数に入ります（約16 MB。あるサイトの関数は 35 MB から 51 MB に増えました）。この入口は旗も、全旗の読み込み表も、マニフェストも import しないので、関数には表にある旗だけが入ります。表のキーは `/load` と同じです（コード、`AF--de-facto`、`CA 1:1`）。`date` と `which` はマニフェストが必要なので使えません。また、`/react` と `/bind` は、`label` があり旗の図そのものから縦横比がわかるときは、名前の表を読み込まなくなりました（MODULES-2051）。
- `/names` resolves FIFA member-association codes such as `ENG`, `SCO` and `EQG`. Codes shared by multiple places return `null` (MODULES-1425).
- `/names` で `ENG`、`SCO`、`EQG` などのFIFA加盟協会コードから旗を探せます。複数の場所で使われるコードは `null` を返します（MODULES-1425）。
- Antarctica and Western Sahara have no default flag, and their flags are variants asked for by name. Antarctica has Graham Bartram's proposal and the True South proposal, with the new status `proposed`. Western Sahara has the Sahrawi Arab Democratic Republic's flag and Morocco's, both `de-facto`, with no side taken. The Caribbean Netherlands (`BQ`) draw the Netherlands' flag, and Bonaire's flag is its `bonaire` variant. Saba's and Sint Eustatius's drawings are CC BY-SA and are not shipped (MODULES-1414).
- 南極と西サハラには既定の旗がなく、旗は名前を指定して取得する別の旗です。南極には、グラハム・バートラムの案とトゥルー・サウスの案があり、新しい状態 `proposed`（旗案）が付きます。西サハラには、サハラ・アラブ民主共和国の旗とモロッコの旗があり、どちらも `de-facto` で、どちらの立場もとりません。カリブ・オランダ（`BQ`）はオランダの旗を描き、ボネール島の旗は別の旗 `bonaire` です。サバ島とシント・ユースタティウス島の図はCC BY-SAのため同梱しません（MODULES-1414）。
- **Spain's and Italy's regions** (MODULES-1412). 12 of Spain's 19 autonomous communities and cities and 15 of Italy's 20 regions, keyed by ISO 3166-2 (`ES-CT`, `IT-21`), each from Commons under public domain, CC0 or CC BY. The other 7 and 5 drawings are CC BY-SA and are listed in `docs/left-out.md` with that reason. The gallery and the quiz have a set for each, and the quiz's Europe mode includes them. `pnpm data:wikidata -- --add ES IT` and `pnpm data:commons -- --add` bring in a country's records without asking again for the others.
- スペインの19の自治州・自治都市のうち12と、イタリアの20州のうち15の旗を、ISO 3166-2のコード（`ES-CT`、`IT-21`）で引けるようにしました。どれもコモンズの、パブリックドメイン、CC0、CC BYの図です。残りのスペイン7件とイタリア5件の図はCC BY-SAのため同梱せず、理由とともに `docs/left-out.md` に載せています。ギャラリーとクイズに、スペインとイタリアの項目があり、クイズの「ヨーロッパの地域」にも入ります（MODULES-1412）。
- **The Netherlands' provinces and Portugal's autonomous regions** (MODULES-1415). 16 of the Netherlands' 18 first-level codes (the twelve provinces, Aruba, Curaçao, Sint Maarten and Bonaire) and the Azores, keyed by ISO 3166-2 (`NL-FR`, `PT-20`). Saba, Sint Eustatius and Madeira are CC BY-SA and are left out; Portugal's 18 districts have no flag. The gallery has a set for each, and the quiz has a Dutch provinces mode. The main entry grew to 13.1 KB, and the size limits in `src/sizes.test.ts` with it.
- オランダの第1級行政区画のコード18件のうち16（12の州、アルバ、キュラソー、シント・マールテン、ボネール島）と、ポルトガルのアゾレス諸島の旗を、ISO 3166-2のコード（`NL-FR`、`PT-20`）で引けるようにしました。サバ島、シント・ユースタティウス島、マデイラ諸島の図はCC BY-SAのため同梱せず、ポルトガルの18の県には旗がありません。ギャラリーにはオランダとポルトガルのセットがあり、クイズにはオランダの州のモードがあります（MODULES-1415）。
- **Pakistan's and Ethiopia's regions** (MODULES-1415). 2 of Pakistan's 7 provinces and territories and 11 of Ethiopia's 13 regions and chartered cities, keyed by ISO 3166-2 (`PK-SD`, `ET-OR`). Two Pakistani drawings are CC BY-SA, Azad Kashmir is held back until the rule for contested places is set, and Dire Dawa's file cannot be read by the optimiser; each is in `docs/left-out.md` with its reason. The gallery has a set for each, and the quiz has an Ethiopian regions mode.
- パキスタンの7つの州・地域のうち2と、エチオピアの13の州・特別市のうち11の旗を、ISO 3166-2のコード（`PK-SD`、`ET-OR`）で引けるようにしました。パキスタンの2件の図はCC BY-SAのため同梱していません。アザド・カシミールは、領有が争われている地域の扱いが決まるまで保留しています。ディレ・ダワの図は、最適化ツールで読み込めないため同梱していません。理由はどれも `docs/left-out.md` に載せています。ギャラリーにそれぞれのセットがあり、クイズにはエチオピアの州のモードがあります。

- **The demo's quiz asks four ways** (MODULES-1424). Flag to name (as before), name to flag (four flags to pick from), type the name (any spelling the names table knows, in English or Japanese, never a code), and a sixty-second round that goes on at once after each answer and keeps the best score on the device. The kind is in the link (`kind=name`, `typed`, `timed`), the questions come from the same seed in the same order, and the keys 1 to 4 pick a choice. Not done yet: look-alike distractors, colours, fragments, odd one out, name them all, capitals and continents.
- デモのクイズが4つの遊び方になりました。旗から名前（これまでどおり）、名前から旗（4つの旗から選ぶ）、名前の入力（名前表にある表記なら英語でも日本語でも可、コードは不可）、そして答えるとすぐ次に進む60秒のラウンド（最高得点をこの端末に保存）です。遊び方はリンクに入り（`kind=name`、`typed`、`timed`）、同じシードなら同じ順で同じ問題が出ます。1〜4のキーで選択肢を選べます。まだできないこと：似た旗を選択肢に混ぜる、色当て、旗の一部だけの出題、仲間はずれ探し、全部答える、首都と大陸の出題（MODULES-1424）。
- `pnpm data:currency` asks Commons and Wikidata today what the snapshots were made from and lists the drawings replaced or missing and the places whose Wikidata flag image differs. `docs/changes.md` lists the flag changes since 2020 that the data already holds, with their dates and sources (MODULES-1410).
- `pnpm data:currency` は、スナップショットの元になったコモンズとウィキデータに今あらためて問い合わせ、差し替わった図、なくなった図、ウィキデータの旗画像がスナップショットと違う地域を一覧にします。`docs/changes.md` には、データがすでに持っている2020年以降の旗の変更を、日付と出典つきで載せています（MODULES-1410）。
- **A Map tab in the demo** (MODULES-1430), made with chizu 2.2: the world coloured by continent with the number of flags on each (a row of chips narrows the colour to one continent), the flag and name of the place the pointer is on or the keyboard has reached, the flag's panel when a place is pressed, and the first level of Japan, Canada, the United States, Australia, Germany, Switzerland, Austria, Brazil and the Netherlands, where a region with no flag is left faded. The choices are in the link (`tab=map&map=jp&continent=EU`). Chizu is a development dependency of the demo only; a guide shows how to join the two. Not done: grouping by UN subregion, and the flag drawn on the map at high zoom.
- デモに「地図」タブを追加しました（chizu 2.2を使用）。世界地図を大陸ごとに色分けして旗の数を示し（チップで1つの大陸だけに絞れます）、カーソルやキーボードで選んだ場所の旗と名前を表示し、押すとその旗のパネルを開きます。日本、カナダ、アメリカ、オーストラリア、ドイツ、スイス、オーストリア、ブラジル、オランダでは第1級行政区画も表示し、旗のない地域は薄い色のままです。選んだ内容はリンクに入ります（`tab=map&map=jp&continent=EU`）。chizu はデモだけの開発用の依存で、2つをつなぐ方法はガイドにあります。まだできないこと：国連の地域区分でのまとめ、拡大したときの地図上への旗の描画（MODULES-1430）。

### Documentation

- The flag audit compares eight small emblems with official illustrations and records the Commons alternatives reviewed (MODULES-1606).
- 旗の監査記録に、8件の小さな紋章を公式図版と照合した結果と、確認したコモンズの別図版を記載しました（MODULES-1606）。
### Changed

- Repository checks now use Biome, Vitest coverage floors, Playwright screenshots and axe, and the shared pnpm dependency policy (MODULES-2080).
- リポジトリの検査に Biome、Vitest のカバレッジ下限、Playwright のスクリーンショット比較と axe、共通の pnpm 依存関係ポリシーを導入しました（MODULES-2080）。
- Hata's build scripts and test helpers use TypeScript, checked by `pnpm check`.
- Hata のビルドスクリプトとテスト用ヘルパーを TypeScript に移行し、`pnpm check` で型を検査します。

### Fixed

- The React 18 binding keeps its hooks in order as flags load. Custom flag registrations with an already-aborted signal return before reading records.
- React 18 のバインディングは旗の読み込み中もフックの順序を保ちます。すでに中止されたカスタム旗の登録は、レコードを読み込む前に終了します。

## [1.34.0] - 2026-12-06

### Added

- Date lookups cover the current flags of Greece, Ireland and Romania from their documented legal dates, using the existing drawings.
- Date lookups cover ten additional national flags, the 1975–1978 Greek cross flag, the Kingdom of Libya's flag, and the Burmese and Myanmar flags of 1948–1974 and 1974–2010. Ireland's tricolour lookup distinguishes Free State use from constitutional recognition.
- 日付指定で新たに10か国の国旗、1975〜1978年のギリシャの十字旗、リビア王国の旗、1948〜1974年と1974〜2010年のビルマ・ミャンマーの国旗を取得できます。アイルランドの三色旗は、自由国での使用と憲法での制定を区別します。

### Fixed

- Date lookups accept real calendar dates with four-digit years, including years before 0100, and read `Date` objects in UTC.
- Historic flags filters describe the earlier flags in the catalogue. The country list excludes reserved codes.
- The English and Japanese guides describe current flag sources, licences, sizes and PNG downloads. The Japanese architecture guide includes the source tree.
- Selected Node and server usage examples can run without starting Chromium.

## [1.33.0] - 2026-11-29

### Added

- **Two places ISO 3166-1 reserves a code for: `IC` the Canary Islands and `CP` Clipperton Island** (MODULES-1416). `IC` is the flag of the Autonomous Community (white, blue and yellow vertical stripes, from Commons' public-domain drawing; the law gives no ratio, the drawing is 3:2); `CP` has France's flag, as `FR-CP` does, and shares its picture. They are in `FLAG_CODES` after the countries and are no countries: Kuni does not list them, the gallery has them under their own set, "Reserved codes", and the Codes page filters them as "Reserved codes". Left out, with the reasons in docs/decisions.md: `EA`, `AC`, `TA` and `DG`; the disputed and user-assigned places wait for the maintainer.
- **Japanese for the history notes** (MODULES-1605). Every flag of a place with more than one flag has `whyJa`, the Japanese of `why`, and a flag with a `roleNote` has `roleNoteJa`, its reason in Japanese (`null` where `roleNote` is). `variantOn(...).other` has `noteJa` beside `note`. The Historic flags page shows each flag's reason and each role note in the page's language: the role notes were English only, and a flag's reason was not shown. The Japanese was reviewed. The English of `BYAA/1951` is corrected (red over green, not light blue), and `SUHH/1955` no longer says every Games from 1956 to 1988 (the Soviet Union stayed away from the 1984 Summer Games). The build refuses a flag with no `whyJa`.

## [1.32.0] - 2026-11-29

### Added

- **Getting started shows the first flag in each framework as tabs** (MODULES-1519). HTML, Vite, React, Vue, Svelte and Angular get one tab each, in English and Japanese. Each tab holds an example file that `pnpm test:usage` builds and opens in a browser, word for word. Without JavaScript every snippet is shown under its name. With JavaScript the arrow keys, Home and End move between tabs, and the page remembers the last tab picked when the browser allows it.

### Changed

- **The documentation site uses the family's 2026-11-29-tabs generator.** The sidebar shows short names for the entry points, `docs:check` reads a guide's front matter as strictly as YAML does, and a guide can show one snippet per framework as tabs. One guide's description is now in quotes, as the strict reader asks.

## [1.31.0] - 2026-11-27

### Added

- **Country names in nine more languages** (MODULES-1432). `@johnmorrisdotca/hata/names/fr`, and the same entry for `es`, `de`, `zh-Hans`, `zh-Hant`, `ko`, `pt`, `ar` and `ru`, give `flagName(code)` from Unicode CLDR, as Kuni ships those names. Each language is its own entry, so a page pays for one. English and Japanese stay in `/names`. A prefecture or a former country has no name there (`null`). `<hata-flag lang="fr">` reads the French name, and keeps the English name when that language has none, so the flag is still named.

### Fixed

- **Three samurai banners match their 御馬印 pages more closely** (MODULES-1877). The red disc of Matsudaira, titled Kai-no-kami (nobori), now has the two thin concentric rings the page paints at its centre, drawn in a dark brown whose shade is this package's. The white ring of Matsudaira, titled Yamato-no-kami, is 6.0 thick (was 4.6), with the same outer size and centre. The gold saltire bars of Matsushita's nobori, titled Iwami-no-kami, are about 6.3 wide (were 5.0 and 4.6), with the same angles and crossing. Widths were measured from the page photos. Colours, counts and positions are unchanged.
- **The dated-flag counts in decisions.md match the history page** (MODULES-1610). The history page, written from the data and leaving out the restricted flag, has 81 flags, 69 with both roles, and 45 official, 35 reference and 1 encyclopedia source. decisions.md still said 80 flags and 68 with both roles. A test reads both sentences from the data.
- **The README no longer says every flag is drawn at a proportion its government gives** (MODULES-1602). Japan's Cabinet Office page states 3:2, which is the drawing. The United Kingdom's proclamation, the United States order's printed text, France's presidency page and South Africa's flag page do not state one ratio; Argentina's page says a decree fixed the measurements and does not print them. Each finding is kept with the page. The drawings are unchanged.
- **Germany and Canada no longer count as agreeing with their colour specifications** (MODULES-1603). The 2026-10 audit said they did, without the pages being fetched. Germany's style guide gives screen red `#FF0000` and gold `#FFCC00` (the flag ships `#dd0000` and `#ffce00`). Canada's Federal Identity Program gives red as RGB 235, 45, 55, `#EB2D37` (the flag ships `#d52b1e`). The official screen colour is recorded beside the shipped one. A mismatch is flagged only past CIE76 ΔE of 5, and the drawings are unchanged.

## [1.30.0] - 2026-11-26

### Added

- **Six more samurai banners from the handscroll 御馬印** (MODULES-1818, twelfth and last batch), flat banners left over from the earlier rounds, each cited to its own scroll and frame and `documented`: from scroll 5, the plain white nobori of Kinoshita, titled Uemon-no-taifu, and the plain black banner of Matsudaira, titled Nagato-no-kami; and from scroll 6, the plain red banner and the four black bands on a white nobori of Ōtawara, titled Bizen-no-kami, the plain white narrow nobori of Horio, titled Yamashiro-no-kami, and the plain gold narrow nobori of Matsushita, titled Iwami-no-kami. Eight flat banners are left in the pool in `docs/decisions.md`. The samurai entry is 128 KB.

## [1.29.0] - 2026-11-26

### Added

- **Ten more samurai banners from the handscroll 御馬印** (MODULES-1818, eleventh batch), flat banners left over from the earlier rounds, each cited to its own scroll and frame and `documented`: from scroll 3, the black disc on red of Matsudaira, titled Shōgen (將監), and the four black bands on white of Ogasawara, titled Shinano-no-kami; from scroll 5, the black band on a narrow white nobori of Hitotsuyanagi, titled Kenmotsu, the six black bands on a white nobori and the five black bands on a narrow white nobori of Matsudaira, titled Suō-no-kami, and the white band on a black nobori of Matsudaira, titled Uemon-no-suke; and from scroll 6, the white band on black of Matsudaira, titled Yamato-no-kami, the gold saltire on black of Matsushita, titled Iwami-no-kami, the red disc on white of Mukai, titled Shōgen (將監), and the red band on a narrow white nobori of Sanada, titled Izu-no-kami. Fourteen flat banners are left in the pool in `docs/decisions.md`. The samurai entry is 124 KB.

## [1.28.0] - 2026-11-26

### Added

- **Nine more samurai banners from the handscroll 御馬印** (MODULES-1818, tenth batch), flat banners left over from the earlier rounds, each cited to its own scroll and frame and `documented`: from scroll 3, the three white discs and two white bands on a red nobori of Matsura, titled Hizen-no-kami, and the nine white discs scattered on black of Ikoma, titled Iki-no-kami; from scroll 5, the three black discs on a white nobori of Kuriyama, titled Saemon-no-suke, the three groups of six white discs on a black nobori of Togawa, titled Higo-no-kami, the two black bands and black foot on a white nobori of Hitotsuyanagi, titled Kenmotsu, and the five black bands on a white nobori of Date, titled Tōtōmi-no-kami; and from scroll 6, the three black bullseyes on a white nobori and the white bullseye on black of Hori, titled Mimasaka-no-kami, and the plain black nobori of Inoue, titled Kawachi-no-kami. Twenty-four flat banners are left in the pool in `docs/decisions.md`. The samurai entry is 115 KB.

## [1.27.0] - 2026-11-26

### Added

- **Ten more samurai banners from the handscroll 御馬印** (MODULES-1818, ninth batch), all from scroll 6 (NDL 1287803), the last scroll, frames 7 to 36, each measured from its frame and `documented`: the black band on a red nobori of Honda, titled Ise-no-kami, the white ring on red and the white band on a black nobori of Matsudaira, titled Yamato-no-kami, the nine white discs on a black nobori of Kamei, titled Noto-no-kami, the gold saltire on a black nobori of Matsushita, titled Iwami-no-kami, the red disc on white of Ogasawara, titled Uemon-no-suke, the nobori black above and white below of Hasegawa, styled Shikibu (式部), a shortened court title, the five red discs on a narrow white nobori of Mukai, titled Shōgen (將監), the nobori black above, with a white band, and red below of Matsukura, titled Bungo-no-kami, and the red band on a white nobori of Sanada, titled Izu-no-kami. `docs/decisions.md` lists the flat banners of all six scrolls not yet taken. The samurai entry is 107 KB.

## [1.26.0] - 2026-11-26

### Added

- **Ten more samurai banners from the handscroll 御馬印** (MODULES-1818, eighth batch), all from scroll 5 (NDL 1288244), frames 11 to 30, each measured from its frame and `documented`: the black band and black slant on a white nobori of Katagiri, titled Izumo-no-kami, the black band on a white nobori and the two white bands on black of Kurushima, titled Dewa-no-kami, the red saltire on white (labelled 大馬しるし) of Niwa, styled Sakyō (左京), a shortened court title, the three white discs on a red nobori of Nakagawa, styled Naizen (内膳), a shortened court title, the two white slanted bands on a black nobori of Shinjō, titled Echizen-no-kami, the black nobori with 山 of Yamazaki, titled Kai-no-kami, the white band on a red nobori of Matsudaira, titled Nagato-no-kami, the red disc and black slant on a white nobori of Endō, titled Tajima-no-kami, and the white nobori with a black foot of Sugihara, titled Hōki-no-kami. 山 is lettered in Yuji Syuku. The samurai entry is 99 KB.

## [1.25.0] - 2026-11-26

### Added

- **Eleven more samurai banners from the handscroll 御馬印** (MODULES-1818, seventh batch), all from scroll 4 (NDL 1288217), frames 15 to 34, each measured from its frame and `documented`: the two black bands on a white nobori of Asano, titled Aki-no-kami, the white disc on black and the seven black bands on a white nobori of Abe, titled Bitchū-no-kami, the red disc on white and the five black bands on a white nobori of Okabe, titled Mino-no-kami, the white disc on red and the three white discs on a red nobori of Mōri, titled Kai-no-kami, the five black bands on a white nobori of Oda, titled Izumo-no-kami, the plain black banner and the plain gold banner of Honda, titled Shimōsa-no-kami, and the two white bands on a red nobori of Sō, titled Tsushima-no-kami. The samurai entry is 90 KB.

## [1.24.0] - 2026-11-26

### Added

- **Ten more samurai banners from the handscroll 御馬印** (MODULES-1818, sixth batch), all from scroll 3 (NDL 1288243), frames 7 to 33, each measured from its frame and `documented`: the four black bands on white of Ogasawara, titled Iki-no-kami, the black disc on a red nobori of Matsudaira, titled Shōgen (將監), the four black bands on a white nobori of Tsuchiya, styled Minbu (民部), a shortened court title, the white band on a black nobori and the three white discs on red of Kuriyama, titled Kaga-no-kami, the red disc and black band on a white nobori of Matsudaira, titled Iwami-no-kami, the four black bands on a white nobori and the white ring on black of Mizoguchi, titled Hōki-no-kami, the plain red nobori of Matsudaira, titled Hizen-no-kami, and the black disc on red of Nagai, titled Hyūga-no-kami. The samurai entry is 81 KB.

### Changed

- **The samurai entry is about half the size for the same records** (MODULES-1818): 73 KB, down from 135 KB, before the banners above. The note and source that every banner from the handscroll 御馬印 shares, but for its scroll and frame, are built by the entry instead of written out in each record. Every record is the same as in 1.23.0.

## [1.23.0] - 2026-11-26

### Added

- **Nine more samurai banners from the handscroll 御馬印** (MODULES-1818, fifth batch), scroll 2, each measured from its frame and `documented`: the white slant with six black discs on a black nobori of Matsudaira, titled Oki-no-kami (frame 9); and from frames 22 to 32, the white disc on a black nobori of Inaba, titled Mino-no-kami, the white disc on red of Matsudaira, titled Shikibu-no-shō, the gold bullseye on red of Andō, styled Ukyō (右京), a shortened court title, the black band on a white nobori of Naitō, styled Sama (左馬), a shortened court title, the five black bands on a white nobori and the red disc on white of Tozawa, styled Ukyō (右京), a shortened court title, the gold disc on white (labelled 小むましるし) of Tsugaru, titled Etchū-no-kami, and the red disc on black of Kuki, titled Nagato-no-kami. The samurai entry is 135 KB, within its budget of 136 KB.

## [1.22.0] - 2026-11-26

### Added

- **Sixteen more samurai banners from the handscroll 御馬印** (MODULES-1818, fourth batch), each measured from its frame and `documented`: the four gold bands on black of Matsudaira, titled Tanba-no-kami, from scroll 1, frame 38; and from scroll 2, frames 7 to 20, the red disc on a white nobori of Matsudaira, titled Kai-no-kami, the two white bands on a black nobori, the six white discs on black and the plain black banner of Matsudaira, titled Yamashiro-no-kami, the small white disc on black of Matsudaira, titled Dewa-no-kami, the nobori and the banner parted white and red on a slant and the red lozenge on white (labelled 大馬しるし) of Matsudaira, titled Uemon-no-taifu, 山 in pale blue on white and 山 in white on pale blue of Aoyama, titled Ōkura-no-shō, the red square on white of Sengoku, titled Echizen-no-kami, the five white discs on a black nobori and the white disc on black of Asano, titled Uneme-no-shō, and the nobori with four black bands on white and the gold bullseye on black of Mizoguchi, titled Izumo-no-kami. The two 山 are lettered in Yuji Syuku. The samurai entry is 118 KB and its budget 136 KB.

## [1.21.0] - 2026-11-26

### Added

- **Eleven more samurai banners from the handscroll 御馬印** (MODULES-1818, third batch), each measured from its frame and `documented`: the white disc on black of Sakai, titled Uta-no-kami, and the two gold zigzags on black of Sakai, titled Awa-no-kami, from scroll 1; and from scroll 2 (NDL 1288242), the red ring and disc on white and the plain gold banner of Matsudaira, titled Kai-no-kami, the gold band on red on a slant of Matsudaira, titled Echigo-no-kami, the nine white discs on red and the gold ring on black of Matsudaira, titled Yamashiro-no-kami, the white disc on black of Matsudaira, titled Dewa-no-kami, on a banner and a nobori, the white ring on black of Ōkubo, titled Kaga-no-kami, and the pale blue nobori with 山 of Aoyama, titled Ōkura-no-shō. 山 is lettered in Yuji Syuku. The samurai entry is 85 KB and its budget 96 KB.

## [1.20.0] - 2026-11-26

### Added

- **Twelve more samurai banners from the handscroll 御馬印** (MODULES-1818, second batch), scroll 1, frames 25 to 37, each measured from its frame and `documented`: the plain red nobori and the plain red banner of Ii, titled Kamon-no-kami; Koide, titled Yamato-no-kami's nobori parted white and black on a slant and his red disc on white; the three black discs on white of Terazawa, titled Shima-no-kami; the six coins on black (labelled 大馬しるし) and the red band on white of Sanada, titled Kawachi-no-kami; the white disc on black of Kōriki, titled Settsu-no-kami; the gold lozenge on black of Matsudaira, titled Shimōsa-no-kami, on a nobori and a banner; the three stacked lozenges on black (labelled 大馬しるし) of Ogasawara, titled Ukon-no-taifu; and the six black bands on white of Matsudaira, titled Tanba-no-kami. The samurai entry is 64 KB (9.0 KB gzipped) and its budget 72 KB.

### Changed

- **御馬印 is a handscroll, not a picture book.** The National Diet Library's own slip on every frame reads 「御馬印 6軸」 (six scrolls), frame 1 shows the scroll rolled and tied and frame 39 its roller, so the records, the guide and the demo call it a handscroll (絵巻), scroll 1 of six, where 1.19.0 said a picture book (絵本).

## [1.19.0] - 2026-11-26

### Added

- **Twelve samurai banners drawn from a picture of about the period** (MODULES-1818): the picture book 御馬印 (*Go-umajirushi*), volume 1, from around the Kan'ei years (1624 to 1644, the National Diet Library's estimate), at the National Diet Library (NDL 1286895, public domain). Each is measured from the frame its record names and cited to it, and each is `documented`: Taitoku-in's banner with 五 (`samurai:taitokuin-go`), the Lord of Mito's gold disc on black, the Lord of Echizen's red disc on white, the pale blue nobori with twenty-seven black dots of Hoshina, titled Higo-no-kami, three of Sakai Kunai's, Uesugi Danjō's gold disc on black and his banner with 毘, the three white discs on black of Tōdō of Tsu, titled Izumi-no-kami, and the nobori with 本 and the gold band on black (`samurai:honda-mino-kin-obi`) of Honda, titled Mino-no-kami. The characters are lettered in Yuji Syuku, an SIL Open Font License brush font named in `NOTICE.md`; `pnpm data:glyphs` keeps the outlines of the characters used, not the font. The samurai entry is 40 KB (6.8 KB gzipped) and its budget 48 KB.

### Changed

- **`pnpm data:image` runs the data step in a Linux x64 container with the official Node 24**, as CI does, so the gzip sizes it writes are the same bytes CI makes. A repository change only.

## [1.18.0] - 2026-11-26

### Added

- **The US Navy's special signal pennants** (MODULES-1819), in the `/signals` entry as a group of their own, `tactical`, under ids `usn:<slug>`: the code or answering pennant, Corpen (course), Designation, Emergency, Formation, Interrogative, Negative, Preparative, Screen, Speed, Starboard, Station, Subdivision, Turn and four substitutes. 18 flags, so `SIGNAL_IDS` has 58 (the Code's 40 first). Each is a public-domain Commons file by Carl Lindberg drawn "per the U.S. Navy specification" (read 2026-11-26, `pnpm data:tactical`), with its author and licence in the record and in `NOTICE.md`, and a meaning in English and Japanese that follows, in general terms, the Navy's Signalman manual (NAVEDTRA 14244) and the Royal Canadian Navy's visual signalling page. They are 18 of the Navy's special pennants: Port, Division, Squadron and Flotilla are not here, nor is the allied (NATO ACP 129) set where it differs, because no public-domain drawing was found. The Navy's numeral pennants are the Code's own (`ics:0` to `ics:9`). The entry is 91 KB (8.6 KB gzipped), up from 58 KB, so its size budget is 96 KB (was 64 KB).

## [1.17.0] - 2026-11-26

### Added

- **Seven more former states** (MODULES-1820): the Kingdom of Bavaria (`XBA`), the Kingdom of Saxony (`XSX`), the Kingdom of Württemberg (`XWU`), the Kingdom of Hejaz (`XHJ`, with the Arab Revolt flag of 1917 to 1920 as a variant), the Orange Free State (`XOF`), the Russian Empire (`XRE`, the tricolour of 1896 to 1917 and the black, yellow and white state flag of 1858 to 1896 as a variant) and the Dominion of Newfoundland (`XNF`, the Red Ensign with the colony's badge, as the flag in use). 52 former countries in all, 519 flags. Every drawing is a public-domain file on Commons (named by hand, read 2026-11-26), under a code of Hata's own, with its dates and a source on Wikipedia. The Kingdom of the Two Sicilies (`XTS`) is in `LEFT_OUT`: its one public-domain drawing is 615 KB after optimising, over the 400 KB ceiling.

## [1.16.0] - 2026-11-24

### Added

- **Every former country's flag: all 30 ISO 3166-3 codes, and the larger states that never had one** (MODULES-1808). 33 more flags (45 former countries in all, 512 flags): 15 ISO 3166-3 codes (`AIDJ`, `BYAA`, `DYBJ`, `FQHH`, `GEHH`, `HVBF`, `JTUM`, `MIUM`, `NQAQ`, `PCHH`, `PUUM`, `PZPA`, `VDVN`, `WKUM`, `YDYE`) and 18 states under codes of Hata's own, `X` and two letters (Austria-Hungary, the Ottoman Empire, Prussia, the Kingdom of Hawaii, the German Empire, South Vietnam, the Korean Empire, the Qing Empire, the United Arab Republic, the Republic of Texas, the Kingdom of Italy, the Sultanate of Zanzibar, the Papal States, the Kingdom of Sardinia, Siam, Tibet (1912 to 1950), Manchukuo and the Confederate States of America, whose three national flags are dated variants; the battle flag is not a national flag and is in the military set). Each has dated flags with the legal flag and the flag in use, a source and a licence. Eight more codes are in `LEFT_OUT` with their reasons (six ISO 3166-3 codes, and Gran Colombia and Tanganyika for their licence). `manifest(code).wikidata` is the empty string for a state with no Wikidata item. New guide: [former countries](docs/guides/former-countries.md), in English and Japanese.
- **Ship signal flags: the International Code of Signals** (MODULES-1809). A new entry point, `@johnmorrisdotca/hata/signals` (the records, 58 KB; each flag a module of its own, `@johnmorrisdotca/hata/signals/<id>`, loaded by the async `signalFlag`), with an id namespace of its own, `ics:`: the 26 alphabet flags, the 10 numeral pennants, the 3 substitutes and the answering pennant, drawn for this package from the Code's own plate (Pub. 102, a United States Government work) as exact geometry under the MIT licence, with each flag's meaning in English (the Code's words) and Japanese. `signalFlag`, `signalName`, `signalMeaning`, `signalAspect`, `signalInfo`, `signalId`, `isSignalId`, `signalsFor` and `SIGNAL_IDS`. `pnpm draw` makes the data from `scripts/draw-signals.ts`. A page of them in the demo (`signals.html`, kinds as chips) and a guide in English and Japanese. The shared parts for the sets drawn for this package are `src/drawn.ts`, `scripts/draw-lib.ts`, `demo/set.*` and `src/sets.test.ts`.
- **Samurai battle banners** (MODULES-1810). A new entry point, `@johnmorrisdotca/hata/samurai` (the records, 19 KB; each banner a module of its own, `@johnmorrisdotca/hata/samurai/<id>`, loaded by the async `samuraiFlag`), with an id namespace of its own, `samurai:`: nine banners of Sengoku daimyo (nobori, hata and uma-jirushi: Uesugi, Hojo, Date, Toyotomi, Tokugawa, Oda, Sanada and Ii), drawn for this package as geometry under the MIT licence from the words of the Japanese Wikipedia's articles on uma-jirushi and the Sanada clan. No cloth survives, so each is a `reconstruction`, and its `note` says which part follows the source and which is this package's. `samuraiFlag`, `samuraiName`, `samuraiAbout`, `samuraiAspect`, `samuraiInfo`, `samuraiId`, `isSamuraiId`, `samuraiIn` and `SAMURAI_IDS`; `pnpm draw:samurai` makes the data. A page of them in the demo (`samurai.html`, kinds as chips) and a guide in English and Japanese. Left out, with the reason in the guide: the banners that are written characters (Fūrinkazan, 毘, 厭離穢土欣求浄土).
- **Medieval banners** (MODULES-1811). A new entry point, `@johnmorrisdotca/hata/medieval`, and one module for each drawing (`@johnmorrisdotca/hata/medieval/<id>`; the entry is 83 KB, 12 KB gzipped, the records only), with an id namespace of its own, `med:`: 42 banners. Six are drawn for this package as geometry under the MIT licence from dated pages (the Templars', the red cross on white, Denmark's in the Gelre Armorial, the arms of Aragon, Scotland's saltire and the Hospitallers' cross); 36 are Wikimedia Commons drawings taken as the country flags are (public domain and CC0 only, through the licence check, optimised, with each file's page, licence and author kept and listed in `NOTICE.md`; `pnpm data:medieval` fetches them): England's Royal Banner, France's blue banner and fleurs-de-lis, France and Navarre, the Holy Roman Empire's red cross and Reichssturmfahne, Genoa, the Teutonic Order, León, Navarre, Portugal's first banner, Hungary's royal standards, Poland's crowned eagle, the Cross of Burgundy, the Byzantine banners, the Papal States, Jerusalem, Florence, Pisa, Milan, Corsica, Serbia, the Almoravids, the Ayyubids, Saladin, Morocco, Owain Glyn Dŵr's dragon, Rostock, the early Swiss cross, Unterwalden and Ragusa. Each is a `reconstruction` with its dates where its file gives them. Left out: the Lion of St Mark (301 KB optimised, over the 140 KB ceiling), and every Commons drawing under CC BY-SA. `medievalFlag`, `medievalName`, `medievalAbout`, `medievalAspect`, `medievalInfo`, `medievalId`, `isMedievalId`, `medievalIn` and `MEDIEVAL_IDS`; `pnpm draw:medieval` makes the data. A page of them in the demo (`medieval.html`, kinds as chips) and a guide in English and Japanese.
- **Military flags: naval ensigns, jacks and war flags of more than thirty navies** (MODULES-1812). A new entry point, `@johnmorrisdotca/hata/military`, and one module for each drawing (`@johnmorrisdotca/hata/military/<id>`), so a page carries only the drawings it asks for (the entry is 99 KB, 11 KB gzipped, the records only), with an id namespace of its own, `mil:`: 60 flags. Five are drawn for this package as geometry under the MIT licence (Japan's Maritime Self-Defense Force ensign and the Imperial Japanese Navy's, the United Kingdom's White Ensign and Union Jack as naval jack, the United States' Navy jack); the others are 55 Wikimedia Commons files taken as the country flags are (public domain and CC0 only, through the licence check, optimised, with each file's page, licence and author kept and listed in `NOTICE.md`; `pnpm data:military` fetches them): the ensigns, jacks and war flags of Germany (1871 to 1892, the Weimar Republic, the Reichsmarine and today's), France, Italy, Belgium, Denmark, Finland, Poland, Greece, Russia, the Soviet Union, India, Pakistan, China, Taiwan, Australia, Canada, New Zealand, Thailand, Singapore, South Africa, Egypt, Israel, Ukraine, Colombia, Indonesia (the jack), Argentina, Chile, Mexico, Norway, Portugal, Spain, South Korea, the Philippines, Ireland, Peru and Romania, and the United States' national flags of 1861 to 1865. Each has its dates where its file gives them, its source and a status. Japan's Rising Sun Flag is in this set only, as an ensign among the other navies', and in no country's record. The two Confederate battle flags (the Army of Northern Virginia's and the Navy's jack) are shipped for history and education and withheld by default, as Germany's swastika flag is: `MILITARY_RESTRICTED_IDS`, `militaryFlag(id, { allowRestricted: true })`, `militaryInfo(id)?.restricted`. `militaryFlag`, `militaryName`, `militaryAbout`, `militaryAspect`, `militaryInfo`, `militaryId`, `isMilitaryId`, `militaryIn` and `MILITARY_IDS`; `pnpm draw:military` makes the data. A page of them in the demo (`military.html`, kinds as chips) and a guide in English and Japanese.
- **Six more organisations' flags, taken from Commons, and the rule for the others** (MODULES-1813, decided 2026-11-24). A body whose own terms or law explicitly restrict its flag or emblem stays out; a body with no terms found for its flag or emblem may come in, as a public-domain or CC0 Commons drawing through the licence check, with a note saying no terms were found and the day read. In: CARICOM (`org:caricom`), the League of Arab States (`org:arab-league`), the Commonwealth of Independent States (`org:cis`), the Commonwealth of Nations (`org:commonwealth`), the Andean Community (`org:andean-community`) and the Organisation of Islamic Cooperation (`org:oic`, its flag of 1981 to 2011). New `organisationSource(id)` gives each file, page, licence and author; `pnpm data:organisations` fetches the files and `pnpm draw:organisations` makes the data. Out because their own terms or law restrict the flag or emblem: the United Nations, NATO, the Red Cross and Red Crescent, the African Union, ASEAN, the Nordic Council, the Olympic rings; out because their pages could not be read (403, not worked around): the Organization of American States and Mercosur; out for want of a drawing: the Pacific Islands Forum. `NOTICE.md` and `docs/decisions.md` record each decision. The guide is updated in English and Japanese.

### Changed

- **The drawn sets and the organisations load one drawing at a time.** `signalFlag`, `samuraiFlag`, `militaryFlag` and `medievalFlag` (new in this release) return a promise, and a new `loadOrganisationFlag` loads any organisation's drawing on demand (`organisationFlag` is unchanged: synchronous, the European Union's drawing, as in 1.15.0): each drawing is a module of its own (`@johnmorrisdotca/hata/<set>/<id>`), loaded by a dynamic import when it is asked for, as `/load` does for a country, so a page carries only the drawings it asks for. Each set's entry holds the records only (signals 58 KB, samurai 19 KB, military 99 KB, medieval 83 KB, organisations 7 KB). The restricted Confederate flags stay withheld unless asked for by name.
- **The main entry is 13 KB** (4.5 KB gzipped), up from 12 KB, for the new codes and aliases; the size test holds the new budget.
- **The terms of the organisations left out were read again** (MODULES-1813). On 2026-11-24 the page of each body listed in `NOTICE.md` as left out was read again, and what it said that day is recorded beside the earlier reading. None of the terms lets an MIT package pass on a drawing made from the description of the flag or emblem, so no organisation is added and the European Union is still the only one in. Three pages could not be read (the ICRC's database page returned no text, ASEAN's answered with a browser check, the Nordic Council's with 403) and the earlier readings stand; none was worked around.

## [1.15.0] - 2026-11-23

### Added

- **Dated flags for Portugal and Czechia** (MODULES-1607). Portugal's green and red flag is dated from the Constituent Assembly's decree of 19 June 1911, on the Presidency's page. Czechia's white-over-red flag with the blue wedge is dated from 1 January 1993, the day Act 3/1993 takes effect. Thirteen of the fifteen named countries are not added: their official pages did not load, or no shippable drawing was found.

### Changed

- **Two encyclopedia-only flag dates, replaced from the pages that were read** (MODULES-1608). Canada's provincial-arms Red Ensign is dated from 1871, the year Canadian Heritage's timeline gives for its unofficial use, not 1868. Russia's letters flag (РСФСР) is dated from 10 July 1918, the day the Fifth All-Russian Congress of Soviets adopted the constitution whose article 90 describes it, not 17 June. Italy's Savoy tricolour is unchanged: the Presidency's page would not load. Iran is unchanged.

## [1.14.0] - 2026-11-17

### Changed

- **A shorter README opening, with the long sections in guides** (MODULES-1520). The README went from 63,984 to about 45,000 of its 64,000 characters (the budget is unchanged): the first screen is the title, a two-line summary, the links and the demo's pictures, then the 30-second example. Moved, word for word apart from their links, into five guides in English and Japanese: the long introduction and the list of what is in Hata (`what-is-in-hata`), whole and cropped frames and how a frame is measured (`frames-whole-and-cropped`), the element's attribute table, the iframe, framework notes and the builder (`embed-element-and-builder`), disputed, former and historic flags (`places-with-more-than-one-flag`), and the flag sources, the sizes table, the limits and the `FlagRecord` type (`sources-sizes-and-limits`). The README keeps a short form of each, with a link, and links the guides that compare Hata with other flag sets.

### Added

- **A page of every code, searchable** (MODULES-1518). `codes.html` on the demo site lists every code the package knows (the 479 flags, and the 26 codes with no flag with their reasons) with its English and Japanese names, its flag, and links to the flag's SVG file and its gallery entry; a box narrows it by a code or part of a name in either language, and a menu by countries, regions, former countries or codes with no flag. It is written from the package's names and manifest when the demo is built, so it cannot drift, and the Codes guide links it. The docs site's own search (a Pagefind index of every guide and every reference page, with a box on each page) was already there. The family's `scripts/docs-site.mjs` is unchanged.

## [1.13.0] - 2026-11-17

### Added

- **Optional looks on `<hata-flag>`: `rounded`, `gloss` and `wave`** (MODULES-1428). All off by default, and attributes and properties of the element. `rounded` rounds the corners of the box (8%, `--hata-flag-corner`; not on a round frame). `gloss` lays a soft light over the flag, a layer over the picture, so the SVG and its colours are untouched. `wave` sways the picture gently as a CSS transform on the graphics card, with no timer and no script: it is still for a reader who asks for reduced motion (`prefers-reduced-motion`), paused while the flag is out of sight (an IntersectionObserver sets `data-hata-offscreen`; with none, the wave stays paused), keeps the flag inside its box so nothing is cropped, and never recolours it. `--hata-flag-wave-time` and `--hata-flag-depth` tune it. The typed framework components do not take them: they draw the flag as it is. Guide: [Optional looks](docs/guides/element-and-events.md#optional-looks), English and Japanese; tests `e2e/element-looks.demo.mjs`.

## [1.12.0] - 2026-11-17

### Added

- **What is on each flag, as tags with the source of each** (MODULES-1422). Every flag, and every variant with a drawing of its own, has tags from a closed list of 22 (`plain`, `stripes-horizontal`, `stripes-vertical`, `stripes-diagonal`, `cross`, `nordic-cross`, `saltire`, `canton`, `stars`, `crescent`, `sun`, `circle`, `triangle`, `emblem`, `coat-of-arms`, `animal`, `plant`, `building`, `weapon`, `crown`, `map`, `text`), and each tag says where it comes from: `computed` (measured from the drawing: the whole flag is bands, or one colour), `wikidata` (the flag's Wikidata item says it depicts a thing of that kind, P180), `unreviewed` (an automated guess: a Commons category of the file, the same bands at both edges, a great many colours) or `reviewed` (a person looked; none yet). Nothing automated passes as checked: a person's review goes in `TAG_REVIEWS` (`scripts/tag-config.ts`) and flips a tag to `reviewed` or takes it away. `@johnmorrisdotca/hata/search` gains `tagsOf(code, { variant })`, `FLAG_TAGS`, `TAG_SOURCES`, and `flagsWith({ tags, sources })` beside its colours; `manifest(code).tags` has each tag with what it rests on, and `docs/tags.md` lists every flag's for a reviewer. `/manifest` grew to 155 KB gzipped with the tags. Germany's restricted flag of 1935 to 1945 is measured like every picture but is in neither /search table nor `docs/tags.md`, as it is in no list. Made by scripts, with nothing typed for a flag: `pnpm data:tags` (Chromium) measures the bands into `scripts/tags.data.json`, `pnpm data:tags:fetch` takes the Wikidata and Commons snapshot `data-sources/flag-tags-2026-11-17.json` (two queries a minute apart and a few slow calls), and `pnpm data` applies the tables in `scripts/tag-config.ts`. 42 of the 501 pictures in `docs/tags.md` have no tag yet (Oman among them: the Wikidata and Commons snapshot was taken before it shipped), and the automated tags are incomplete (the United States has `stars` and not yet its stripes) until they are reviewed. A guide, "Find flags by what is on them", is in English and Japanese.
- **Every flag's colours, as exact hex values with the share each covers, and a search by colour** (MODULES-1421). A new entry point, `@johnmorrisdotca/hata/search`: `coloursOf(code, { variant })` gives a flag's colours, the largest first, each with its hex as the drawing has it, its share of the flag and a name from a closed list (`COLOUR_NAMES`: red, orange, yellow, green, light-blue, blue, purple, brown, black, grey, white); `flagsWith({ colours, only })` lists the flags that have the colours named (each covers at least 1%), and with `only` those with no other colour over 3%. `manifest(code).colours` and `manifest.json` carry the same list, so `/manifest` grew from 118 KB to 139 KB gzipped; the main entry, `/load` and the flags did not change. The colours are measured, never typed: `pnpm data:colours` (`scripts/colours.mjs`, Chromium) draws each of the 502 shipped pictures (every flag's own drawing and every variant's, no frame or crop) 1200 pixels wide and counts its pixels by exact colour, into `scripts/colours.data.json`; `pnpm data` names each colour by a rule on its hue, saturation and lightness (`scripts/colour-data.ts`) and stops at a picture with no measure. A guide, "Find flags by their colours", is in English and Japanese. The README's listing of a flag's record names the `Framing` type for the frames rather than repeating its fields, to stay within npm's length.

### Changed

- **Martinique's flag is its own** (MODULES-1409). `MQ` and `FR-972` drew France's tricolour and kept the red, green and black flag as a `local` variant, on the ground that Martinique had no official flag. That was out of date: the Assembly of Martinique adopted it on 2023-02-02. It is now the default (variant `martinique`, official, from 2023-02-02), with flag-icons' drawings of it for the 4:3 and square frames (`/flags/mq.4x3`, `/flags/mq.1x1`), and France's tricolour is the `france` variant (`/flags/mq--france`). **Changed for a caller:** `flag("MQ")` gives another picture, at the same 2:3; the variant `local` and the module `/flags/mq--local` still work and give Martinique's own flag, the same as `martinique` and `/flags/mq` (see Deprecated). `docs/decisions.md` has the correction; Saint-Martin still has no official flag and is unchanged.

### Deprecated

- **Martinique's `local` variant and `/flags/mq--local`**, kept as aliases, to be removed in 2.0. `flag("MQ", { variant: "local" })` (and `FR-972`, `<hata-flag variant="local">`, `coloursOf` and `tagsOf`) gives the same as `martinique`, and `/flags/mq--local` the same picture as `/flags/mq`, marked `@deprecated` in its types; neither is listed by `variantsOf` or the manifest. Ask for `martinique`, or import `/flags/mq`, instead. The table is `VARIANT_ALIASES` in `scripts/data-config.ts`.

## [1.11.0] - 2026-11-17

### Added

- **Typed framework bindings** (MODULES-1431). Hata ships typed components so applications can render flags on the server and in React Native. `<hata-flag>` works in every framework, but it draws in the browser, has no types and has no React Native, so the site had to write its own server component. New subpaths: `@johnmorrisdotca/hata/react` (`Flag`, `useFlag`, `preloadFlags`), `/vue` (`Flag`, `preloadFlags`), `/svelte` (the component, a `.svelte` file for Svelte 5), `/react-native` (`createFlag(SvgXml)`, which the app hands react-native-svg's `SvgXml`: Hata imports nothing from React Native) and `/bind`, the framework-free core they share (`resolveFlag`, `preloadFlags`, `cachedFlag`, `boxStyle`, `inlineSvg`, `styleText`, `FlagProps`, `BoundFlag`). Each draws the flag's SVG inline from its own module inside a `<span role="img" aria-label>` with the element's box, so it is in a server render and a static build, with the element's props, typed: `code`, `shape`, `fit`, `size`, `width`, `label`, `lang`, `border`, `shadow`, `theme`, `date`, `variant`, `which`, `allowRestricted`. `renderToString` cannot wait for a flag, so `preloadFlags` loads them first; React 19's streaming render and Vue's server renderer wait by themselves. React, Vue and Svelte are optional `peerDependencies` (`peerDependenciesMeta` optional): nothing new for anyone who does not import a binding. Angular and Solid are not shipped (a component for either needs its own compile step; the element works in both). The embed builder writes the React, Vue and Svelte code with the components and has a `which` option; the frameworks guide, in English and Japanese, and the README are updated, and the "left out on purpose" wording is gone. `pnpm test:usage` builds each binding in a browser and renders React and Vue to a string.
- **The legal flag and the flag in use, both kept and labelled** (MODULES-1447). Decided 2026-11-17 to keep both flags and explain how each was used. Every earlier flag has `roles` (`legal`, `in-use` or both) and `roleDates`, and where it is only one of them a `roleNote` gives the reason and its source. Of the 80 dated flags, 68 are both on the same days and 12 carry a note: Canada's three Red Ensigns (in use) and its new Union Flag (legal, 1867-07-01 to 1965-02-15, the United Kingdom's drawing), Australia's three ensigns and Union Flag (law until the Flags Act in force on 1954-04-14), New Zealand's Ensign (legal from 1902-03-24) and Union Flag, and Ukraine's flag of 1991 (in use) and the Ukrainian SSR's (legal to 1992-01-28). `variantOn(code, date)` and `flag(code, { date })` give the **legal** flag by default (this changes Canada before 1965 from the Red Ensign to the Union Flag), `{ role: "in-use" }` the other, and `variantOn` says in `other` that another flag exists that day and why. New: `flagOn(code, date)` in `/manifest` and `/load`, which never answers with a bare `null` (`none` has a `kind` and a sentence), `<hata-flag which="in-use">`, the types `FlagRole`, `RoleNote`, `DatedVariant`, `OtherFlag`, `NoFlag`, `FlagOnDay`, `LoadedFlagOn` and `VariantOptions`. The Historic flags page shows the legal flag and the flag in use side by side with the reason, in English and Japanese.
- **Germany's flag of 1935 to 1945, as a restricted flag** (MODULES-1447). Ships for history and education with `restricted: { reason, reasonJa, law, allowedFor, allowedForJa }` (StGB §86a with the §86(4) exception, and Austria's Verbotsgesetz). Default lookups give its restriction and reason and never the drawing (`variantOn(...).withheld`, `flag()` is `null`, `flagOn().none.kind` is `restricted`, `<hata-flag>` draws nothing and sets `data-restricted`) unless the caller opts in with `allowRestricted: true` or `allow-restricted`. It is in no list, picker, quiz, pack or the CDN listing (`variantsOf`, a record's `variants`, `docs/variants.md`, `dist/svg` and `manifest.json`'s `flags` leave it out); `RESTRICTED` in `/manifest` and `manifest.json`'s `restricted` list it. It is shown only on the Historic flags page, in Germany's row, with a context note in English and Japanese. Dates 1935-09-17 (the Reichsflaggengesetz in force) to 1945-05-23; the black, white and red flag of 1933 now ends on 1935-09-17, not 1935-09-15. See docs/decisions.md, "Restricted flags".
- **Oman's flag** (MODULES-1411). Oman ships as part of the world flag data, using the Commons drawing "Flag of Oman.svg", as the snapshot of 2026-11-17 recorded it (7:4, with the 4:3 and square frames flag-icons draws by hand). Its licence, plainly: Commons gives it the Open Government Licence – Oman 1.0 (OGL-om 1.0, attribution required), which is not public domain, CC0 or CC BY. It was left out on 2026-10-09 because Article 6 of that licence excludes official government emblems and the file was vectorised from qanoon.om, a site the licence does not name, so the licence could not be confirmed to cover a flag; that reading still stands. It is **one explicit entry, for that one file, in `ACCEPTED`** (`scripts/data-config.ts`): the licence check is not loosened for anything else. The manifest's licence kind is `accepted` and its name carries the decision and the reason, NOTICE.md credits it, and docs/decisions.md has the full account. The other licence-blocked flags stay out: Cocos (Keeling) Islands (CC BY-SA 4.0), Hiroshima (no licence on Commons) and Kagawa (CC BY-SA 3.0 and GFDL, with a note asking for the prefecture's approval). 479 flags, 246 of the 250 countries, 26 codes with no flag.

## [1.10.0] - 2026-11-17

- **The earlier flags of 33 countries that still exist, and the flag of a day** (MODULES-1405). Each national flag change since 1900 (and the flag in force on 1900-01-01) of the United States, Canada, the United Kingdom, Australia, New Zealand, South Africa, Japan, Russia, Ukraine, Kazakhstan, Turkey, Egypt, Germany, France, Italy, Spain, Luxembourg, Norway, Sweden, China, India, Pakistan, Iran, Israel, South Korea, Vietnam, the Philippines, Indonesia, Brazil, Argentina, Mexico, Nigeria and the United Arab Emirates is a `historical` variant with `from` and `until` (the first day of the next flag), English and Japanese names, a `source` that documents the dates and a new `sourceKind` (`official`, `reference` or `encyclopedia`): 76 flags, 39 with an official source. `variantOn(code, date)` from `/manifest` finds the variant in use on a day (a `Date`, `"1962-09-29"`, `"1962-09"` or `"1962"`; the change day belongs to the new flag; `null` means not known here, and a former country answers only within its years); `flag(code, { date })` from `/load` loads it; `<hata-flag date>` draws it; the builder and the embed page take a `date`; the demo's flag panel has a date picker. `docs/historical.md` lists every flag with its dates and source, `docs/decisions.md` says which were left out (drawings under CC BY-SA, dates with no page, the swastika flag) and why, and `docs/guides/historic-flags.md` (and its Japanese twin) is the guide.
- **A Historic flags page** (MODULES-1405). `historic.html` shows every country and former country with all of its flags in date order, each with its years, status and source, filtered by search, by continent and by whether the flag changed since 1900, in English and Japanese. It is made from the manifest when the site is built, and `e2e/historic.demo.mjs` holds it to the manifest.
- The Commons snapshot is `data-sources/commons-2026-11-17.json`: the 76 earlier flags' files are in it, and the four files that changed on Commons since 2026-11-02 (Egypt, Oman, Schleswig-Holstein, the Cocos Islands) are kept as they were, so no shipped flag changed. `/load` grew to under 32 KB for the date lookup.

## [1.9.0] - 2026-11-13

Two new entry points, `./organisations` (the European Union's flag, by `org:eu`) and `./custom` (flags a page registers itself, by `custom:<slug>`); the main entry, `./load`'s countries, `./names` and `./manifest` are unchanged, and the demo, the docs and the builder follow the family's must-have list.

- **Flags a page registers itself** (MODULES-1244). `@johnmorrisdotca/hata/custom` takes a set from the page (a records source of the family's data door, `src/data-door.ts`, copied unchanged from kazoku-ui: its id, names, credit and licence, checked at once with a `TypeError`; the same set id twice is refused), and draws its flags through `flag("custom:<slug>")`, `<hata-flag code="custom:<slug>">`, `frame()` and `toDataUri()`. `registerFlags`, `removeFlags`, `enableFlags`, `customFlag`, `customName`, `customAspect`, `customId`, `listCustomFlags`, `customGroups` (a `"custom"` group by default), `searchCustomFlags` and `customCreditLine`. A flag's id is `custom:<slug>`, so it can never shadow a country code or an `org:` id (tested against every code, alias and organisation id). Each SVG is read by a strict reader, held to an allowlist of elements and attributes and written again from what was read: no scripts, styles, images, links, animation, `foreignObject`, event attributes, prefixed names, character references, external or page-pointing `href`/`url()`, or `<use>` loop or bomb (each `<use>` counts as what it points to); 64 KiB, 32 levels, 4,000 elements, 1,000 flags; ids become `custom-<slug>--<id>`. A record that fails is left out with its reason and never drawn part-cleaned. The package bundles nothing of the sort: `.` and `./organisations` are unchanged, and `/load` and the element import `./custom` only for a `custom:` code. A guide in English and Japanese and a tested usage example.

- **The custom flags' checker, hardened after an attacker's review** (MODULES-1244). Ids inside a flag are `custom-<slug>--<id>`, so slug `a` with id `b-c` and slug `a-b` with id `c` no longer write the same id; a mask, a clip path and a gradient `href` count as a `<use>` does (ten levels of masks of ten shapes, and loops of them, are refused); a title and a description hold only text with no control character, separator or direction override, and `'` is written `&apos;`; a fill's fallback after `url(#id)` must be a plain-spaced colour; a set's info is copied and frozen when it is registered, so a getter cannot take another set's id and the page cannot change a credit afterwards; names refuse control characters. Tested in `src/custom-attacks.test.ts`.

- **Flags of international organisations, as their own import** (MODULES-1241). `@johnmorrisdotca/hata/organisations` carries `organisationFlag`, `organisationName` (English and Japanese), `organisationAspect`, `organisationTerms`, `organisationId`, `isOrganisationId` and `ORGANISATION_IDS`; the country bundle and every other entry are unchanged. An organisation's id is `org:` and a slug (`org:eu`): a colon is in no ISO 3166 code, so no organisation id can shadow a country, and the ids of flags a page registers itself (MODULES-1244) will use `custom:`. Adding a body is one record in `src/organisations.data.ts`. Today it holds the European Union, drawn from its published description; the bodies whose terms an MIT package cannot pass on (the United Nations, NATO, the Red Cross and Red Crescent emblems, the African Union, ASEAN, the Nordic Council) and those with no published terms (the Commonwealth, CARICOM, the Pacific Islands Forum, the OIC, the Arab League, the CIS) are left out, each with its reason and page in `NOTICE.md`. No Olympic flag. A guide in English and Japanese and a tested usage example.

- The builder's frame-height test covers 480, 240 and 120 px, from the English and the Japanese builder page and with Japanese chosen (MODULES-1094), and loads the address the iframe code gives, so it checks the frame a reader would paste: the flag at its full size and the whole credit line inside, in the frame's own language. The builder measures the credit line in the language the code's address names: the one chosen, else the page's, an empty choice included (it read an empty choice as no language).

- **The Japanese page's first screen holds the flags too** (MODULES-1087). On a phone it opened 33 px short of its first row of flags (25 px in CI's Playwright image): its links (ドキュメント, API（英語）, GitHub, npm) did not fit one row, so npm took a fourth, and its header's lines are taller in Japanese. On a phone the links are narrower (8 px at each side, still at least 48 px wide), and the header's lines, the filters' labels and the count of flags have line heights of their own, so neither Japanese nor a fallback font with taller lines can push the flags down. The first flag now has 40 px to spare in Japanese and 57 px in English on a 390 by 844 phone, and the first-screen test opens the page in both languages.
- **A phone's first screen holds the first row of flags in any font** (MODULES-1083). The page frame's header (0107a7d to 7d223e4) left 11 px between the first flag and the bottom of a phone's screen, and CI's Playwright image, which draws in a wider fallback font, wrapped the header's controls to a fourth row and pushed the flags below it (`e2e/frames.demo.mjs`, on both phones, since 7d223e4). On a phone the header's controls now sit in three fixed rows (the language and the theme; the cloth and Help; the links) instead of wrapping by the width of their words, the page frame's Home link sits beside its line, and the count of flags shares its row with the download buttons. The first flag now has 60 px to spare in English on a 390 by 844 phone, and 48 px when every font on the page is swapped for a wider one with a taller line. The Japanese page gains 47 px but still opens just above the first row of flags (33 px short). Desks are unchanged.
- **The credit line's licence and source are links** (kazoku-ui 0.39's credit pieces). In the embed pages (`embed.html` and `embed/`) a CC BY flag's credit reads "Flag: CC BY 2.5, Wikimedia Commons", the licence linked to its address and the source to the drawing's Commons page, each in a tab of its own, instead of the licence's address written out; the line is shorter, so the frame the builder gives such a flag is too (about 31 px taller than the flag at 480 px wide, 50 px at 240 px and 88 px at 120 px, down from 50, 88 and 144). The builder's embed panel credits the drawing the same way: its licence links to its address where it has one, and its source to the drawing's page. kazoku-ui is ^0.39.0. Demo only.
- The must-have check is kazoku-ui's check-standard 2026-11-11b (`scripts/check-standard.mjs`, copied unchanged, its new hash recorded in `src/standard.test.js`). Its new item, `playwright-image`, holds CI's Playwright image to the version `pnpm-lock.yaml` pins for `@playwright/test`; here both are 1.64.0.
- **Every demo page says what it is and credits its flags** (kazoku-ui's page frame, check-standard 2026-11-11). The gallery and the embed builder each have a header line ("Hata 旗: embed builder", with a way home) and a credit line above the footer (the drawings' sources, and a link to `NOTICE.md`), in English and Japanese, with a title of their own made from the same words.
- **An embedded flag whose drawing asks for credit shows it.** The embed pages (`embed.html` and the builder's `embed/`) show a small credit line under a flag whose drawing is under a licence that asks for credit, today only Saint Barthélemy's local flag (CC BY 2.5): the licence with its address and the source, linked to the drawing's page, which names its author. A public-domain flag's frame is unchanged and loads nothing more. The builder measures the line at the frame's width and makes such a frame taller by it, so the flag keeps its size: about 31 px at 480 px wide, 50 px at 240 px and 88 px at 120 px, with the licence and source as links (above). An iframe of that flag already on a page at a fixed height needs that much more to show the credit the licence requires.
- CI's browser job runs in the Playwright image and needs no apt mirror (KAZOKU-UI-100). The runner's apt mirror stopped answering on 2026-11-11, so `playwright install --with-deps` failed before a test ran; the demo job now runs in `mcr.microsoft.com/playwright:v1.64.0-noble`, the lockfile's Playwright version, which has the browsers and their system libraries. CI can also be started by hand (`workflow_dispatch`).

- **The builder's code is in the family's embed panel** (kazoku-ui 0.38, family template 2026-11-11). The eleven tabs (the `<img>` and `data:` URI ones too), Copy, "Copy a link to this flag" and "Start again" are all kept, and the panel adds a link that opens the embed page with the choices, the embed guide in the page's language, and the credit of the chosen flag's drawing: its author, its licence and where it is from. The tab chosen stays in the address.
- The README opens with the package's thumbnail, and the demo carries it as its link preview (og:image) and publishes the card, a dark card and an icon on Pages at `thumbnail.png`, `thumbnail-dark.png` and `icon.png`.

## [1.8.0] - 2026-11-03

The demo, the docs and the release tooling follow the family's must-have list. No change to the package's code beyond its version.

### Added

- **Every way to use it, tested.** `examples/` holds a script tag from jsDelivr and from unpkg, Vite, webpack, React (with a server render), Vue, Svelte, Angular, an iframe of the embed page, TypeScript and Node. `pnpm test:usage` builds, type-checks or runs each against the package as npm packs it, opens the ones with a page in a browser, and checks that the guides hold the same text word for word. CI runs it.
- **Five guides, English and Japanese:** plain HTML and CDNs, Vite and webpack, React, Vue, Svelte and Angular, an iframe, and TypeScript and Node. The README links them ("Use it anywhere").
- **`scripts/check-standard.mjs`**, the family's must-have list as a check (kazoku-ui's, copied unchanged), run by `pnpm test`.

### Changed

- **The demo's header** has the family's language picker and theme switch (kazoku-ui), and the page is `demo/index.html`. The README's pictures are new screenshots of it.
- **The Release workflow** calls kazoku-ui's shared release workflow, and refuses a commit CI has not passed.

## [1.7.3] - 2026-11-02

Three flags follow Commons' new files, and Yemen's is Commons' own drawing now. No change to the package's code beyond its version.

### Changed

- **Data: the Commons snapshot is read again (2026-11-02).** Baden-Württemberg's and the Australian Capital Territory's flags are Commons' new drawings of the same flags (`de-bw` 143 B; `au-act` 38.2 KB, was 38.8 KB). Yemen's flag is Commons' drawing, no longer country-flag-icons': Commons' licence for the file reads public domain now, where it read CC BY-SA until this snapshot, so `ye` and its frames are drawn from Commons, and the credit for country-flag-icons leaves `NOTICE.md` as it no longer supplies any shipped flag. Three files that changed on Commons were not taken: Uzbekistan's (re-uploaded today with its blue and green in other shades than the flag's), Oman's (still not free to ship) and the Cocos (Keeling) Islands' (Commons now redirects it to Australia's flag; the islands stay out). A Commons file no place names (the Netherlands Antilles' flag of 1959 to 1986) is no longer kept in `data-sources/commons/`.

## [1.7.2] - 2026-10-21

The README opens on the still gallery again and the pictures and the demo are slower. No change to the package's code beyond its version.

### Changed

- **README: it opens on the still picture of the gallery again** (`docs/images/hero-desk-*.webp`, a new screenshot of the demo with its shape bar). Flags moving through the frames is now beside the "Round and square frames" point of "The best of it" (`docs/images/frames-live-desk-*.webp`, renamed from `hero-desk`), the Tokyo frames picture is back under the detail panel, and each moving picture is in its own point.
- **The moving pictures run at half the speed.** `pnpm animations` keeps each step twice as long (`SLOW=2`, `SLOW=1` for the old pace); the files are the same size.
- **Demo: the gallery waits.** The flags stay at their own proportions until the mouse is over them, then go through 4:3, square and round (a shape every 3.8 seconds, twice as long as before) and stop when the pointer leaves, with the address naming the shape they stopped on. Play keeps them going wherever the pointer is (a touch screen's way in), Pause or choosing a shape stops them, and a reader who prefers reduced motion is never played to by the pointer. `?play=1` starts them; `?shape=` and `?play=0` open still, as before.

## [1.7.1] - 2026-10-20

The npm page and the demo open on the best of it, in motion. No change to the package's code beyond its version.

### Changed

- **README: the first thing is flags moving through the frames.** Eight flags go from their own proportions to 4:3, square and round (`docs/images/hero-desk-*.webp`), then "The best of it", a picture each: the round and square frames, Canada's thirteen provinces and territories, the twelve former countries with their years, and the `<hata-flag>` element drawing a different flag as its attributes change. Each moving picture is an animated webp in a light and a dark twin, under 200 kB. The gallery's old hero is now `gallery-desk-*.webp`. The README is shorter than it would be: five notes on the former countries moved to `docs/decisions.md` (nothing removed).
- **The pictures are made by a script from the built demo:** `pnpm animations` (`scripts/animations.mjs`) takes one frame per step with Playwright and joins them with `img2webp`. `pnpm screenshots:readme` leaves them alone and makes the gallery's and the phone's pictures.
- **Demo: the gallery opens on the frames.** The shape bar (own proportions, 4:3, 1:1, round, with a Play button and the frame choice) is the first thing in the gallery and stays in view while the flags scroll past; the three filters share a row; on a phone the header is shorter, so flags are in the first screen. The flags go through the shapes by themselves (not for a reader who prefers reduced motion, nor for an address that names a shape or says `play=0`); searching and filtering leave them going, and choosing a shape or Pause stops them.

## [1.7.0] - 2026-10-20

Flags of former countries, for the medal tables and record books that still name them (`docs/historical.md`, `docs/decisions.md`, "Former countries").

### Added

- **Twelve former countries**, each under a code no present-day country has: `SUHH` the Soviet Union, `DDDE` East Germany, `FRG` West Germany, `CSHH` Czechoslovakia, `YUCS` Yugoslavia, `CSXX` Serbia and Montenegro, `ANHH` the Netherlands Antilles, `BUMM` Burma, `ZRCD` Zaire, `RHZW` Rhodesia, `BOH` Bohemia and `WIF` the West Indies Federation (478 flags in all, and `/flags/<code>` modules, `dist/svg/<code>.svg` files and manifest records for each). The code is the ISO 3166-3 one where that standard has one, else the IOC's. Every drawing is a public-domain file on Commons that is one of the flag images of its Wikidata item (the build checks); West Germany's is Germany's picture and Czechoslovakia's is Czechia's (`manifest(code).sameAs`), kept as codes of their own so a table keeps the row.
- **`FLAG_ALIASES`**: the codes a table holds for them find them too, in any case, through `flagCode`, `flag`, `flagName`, `flagAspect`, `flagUrl`, `manifest`, `leftOut`, `variantsOf` and `<hata-flag>`: the ISO 3166-1 alpha-2 and alpha-3 (`SU`, `SUN`, `DD`, `DDR`, `YU`, `AN`, `BU`, `ZR`, `RH`, `CSK`, `ANT`, `BUR`, `ZAR`) and the IOC's letters (`URS`, `GDR`, `TCH`, `YUG`, `SCG`, `AHO`, `BIR`, `ZAI`, `RHO`, `BWI`). An alias is never a code of a flag (`isFlagCode("URS")` is false). **`CS` finds nothing** on purpose: Czechoslovakia and Serbia and Montenegro both held it, so `leftOut("CS")` says which codes to use.
- **Dated variants**: Yugoslavia's default is the Socialist Federal Republic's star flag (1946 to 1992, the one it competed under from 1948 to 1988), with the Federal Republic's tricolour (`fry`, 1992 to 2003) and the Kingdom's (`kingdom`, 1918 to 1941); the Soviet Union's flag of 1936 to 1955 (`1936`) and Burma's of 1948 to 1974 (`union`) are variants beside their defaults. Nothing is chosen by year: you ask for the one you mean.
- **Ten more codes with a reason and no flag**, in `LEFT_OUT`: the Olympic teams that marched under the Olympic flag or the committee's emblem, which are marks and not countries' flags (`EUN` the Unified Team of 1992, `EUA` the United Team of Germany, `ROC`, `OAR`, `AIN`, `IOP`, `EOR`), `RU1` the Russian Empire and `ANZ` Australasia (no one flag in sport), and the ambiguous `CS`. A page draws a badge with the code for these.
- `manifest(code).historical` (`from`, `until`, `aliases`) on a former country's record, and on a left-out team's.
- The demo's **Former countries** set in the gallery and in the quiz, `docs/historical.md`, and a section in the codes guide, in English and Japanese.
- `pnpm data:wikidata -- --historical` asks Wikidata for the former countries' items only, and puts them into the snapshot; `FOCUS` (the side a crop keeps) may now name a variant's own picture.

### Changed

- `FLAG_CODES` is countries, then subdivisions, then the former countries (it was the first two). `LEFT_OUT` is 27 codes (was 17). The main entry grows by 0.2 KB gzipped.
- The Netherlands Antilles' flag of 1959 to 1986 and Rhodesia's of 1964 to 1968 are not offered: their Commons pages are CC BY-SA (2.5, and 4.0 beside public-domain templates), which this package does not ship.
- Burma's flag of 1974 to 2010, once "considered and not offered", is now `BUMM`'s.

## [1.6.3] - 2026-10-20

The second batch from the October 2026 audit (`docs/audit-2026-10.md`): the Commons snapshot is refreshed, and every flag now names its author.

### Changed

- **Commons snapshot of 2026-10-20** (was 2026-10-09). Every chosen file was read again: 448 of the 449 are byte for byte the ones kept (same SHA-1), and thirteen of them changed only what Commons says about them, none of it touching a licence: licence sub-templates added (`PD-Japan-organization/layout` on Iwate, Kanagawa, Saitama, Shiga, Tochigi and Yamaguchi), footnote markers dropped from a credit line (British Columbia, Russia, Yamagata, the United Arab Emirates), the order of its two restrictions (Burkina Faso), and a re-upload of identical bytes (Christmas Island, Uzbekistan). The audit's fifteenth, the Philippines, reads as it did on 2026-10-09.
- **Schleswig-Holstein (`DE-SH`)**: Commons re-uploaded the drawing on 2026-10-11 (362 B to 232 B, 5:3 as before). It is the same flag, blue, white and red stripes, still public domain (`PD-Flag-Germany`); its blue is `#0f47af` (was `#0039ad`) and its red `#da121a` (was `#d61810`), and it now carries an author on Commons. Re-tuned, rebuilt and compared with its source at 0.000% of pixels different.

### Fixed

- **Every flag names its author.** 38 flags had none in their record (Commons' `Artist` field was empty): `CK FM GN GS GW JE KW MG MP MS NF TM TZ AT-1 AT-2 AT-5 AT-8 AT-9 BR-GO BR-PA DE-BB DE-HB DE-HE DE-MV DE-NI DE-SH DE-SL DE-ST DE-TH US-AR US-GA US-IA US-ME US-MI US-MP US-NC US-NM US-WI`, and the variant drawings of Guadeloupe's local flag and Wallis and Futuna. Schleswig-Holstein's comes from Commons; the others are read from each file's description page into `scripts/authors.data.json`, each with where on the page it says so: a name where the page gives one ("Drawn by SKopp", "Written by Jon Harald Søby", "by Steve Hall", `{{PD-user|E2m}}`, the xrmap flag collection), and "Unknown author", Commons' own words, where it names nobody. No author is taken from the file history. `docs/decisions.md` says how, and the manifest's `author` is now filled for every flag.

### Added

- A test that every flag and variant has an author, that a recorded author is used only where Commons' own field is empty, and that an entry is dropped once Commons gives the file an author.

## [1.6.2] - 2026-10-20

The first fixes from the October 2026 audit (`docs/audit-2026-10.md`): two flags were at the wrong shape.

### Fixed

- **Qatar (`QA`) is 28:11 (about 2.55:1), as the flag is, not 4.17:1.** Commons' file is a 75 by 18 drawing with `preserveAspectRatio="none"` for a 1400 by 550 picture, meant to be stretched; Hata dropped the attribute and shipped the unstretched drawing, 64% too wide with flattened scallops. The optimiser now scales a drawing like that into its width and height. The names table and the manifest follow the new shape.
- **Prince Edward Island (`CA-PE`) is 3:2, not 1.459:1.** The Provincial Flag Act's Schedule (R.S.P.E.I. 1988, Cap. P-27) gives six feet in the fly and four in the hoist, inclusive of the band. The Commons drawing is about 2.8% too narrow (seven band tiles across the top, not 7.2), so it is stretched across to 3:2. The ratio and its source are recorded in `scripts/official-ratios.data.json`, and the manifest's reason for the flag says so.
- The README's Subdivisions row said the United States was 56 of 57; it is 57 of 57.

### Added

- A test that every shipped Commons flag has the shape of its source file's width and height, or the official ratio recorded for it with a source and a reason, so a stretched or squeezed flag cannot come back, and that a recorded ratio is dropped once its drawing is right.

## [1.6.1] - 2026-10-20

### Added

- **Manitoba's flag** (`CA-MB`, 466 flags in all, 13 of Canada's 13 provinces and territories): the Red Ensign with the province's shield,
  from Commons' public-domain drawing "Flag of Manitoba.svg" (Kooma, kept up to date by Echando una mano; PD-author and PD-Layout),
  not the CC BY-SA file Wikidata names, which `NAMED` now replaces. It is 2:1, like the flag, and its square, 4:3 and round frames show
  the whole flag, as Ontario's do. Manitoba is no longer on the list of flags left out for their licence: 17 codes have no flag (was 18),
  and `docs/decisions.md` lists four flags left out for their licence (was five).
- A test that all 13 of Canada's provinces and territories (10 provinces, 3 territories) have a flag that loads as a whole SVG with no
  script, external reference or embedded picture.

## [1.6.0] - 2026-10-14

The flag is a custom element with the family's standard embed attributes and a shared builder, and the package has an English and Japanese documentation site with a checked example for every export. The flags, the codes, the variants and the loaders are unchanged.

### Added

- Add English/Japanese documentation guides, a complete drawing catalogue, checked public-export examples, local search and Markdown/llms references. Keep API anchors, native drawing data, provenance and existing wildcard assets; add language-aware Docs links to the gallery and builder.
- Add a shared standalone flag builder and standard embed/ page, compatible pixel-width and display-size attributes, composed load/error events, and styling inside shadow roots.
- Share a package-independent embed builder for option controls, preview adapters, code tabs and shareable links.

### Changed

- The API link in the header reads "API" in English, so that the header takes the same number of rows in English and in Japanese on a phone, as the demo's test of a language change asks.
- Synchronize documentation tooling for repository layouts, generated type references, Node entry points and repository-specific README links.
- Reconcile standard embeds with the released flag variants, whole/crop choices and Brittany; validate variant ids in the canonical frame and keep variant proportions in copied code.
- Group the package family by kind, alphabetize each group, and include the geography packages and REST in Pieces in the shared footer and README.
- Update the shared family description for addresses in all seven supported countries, including France and Germany.

## [1.5.0] - 2026-10-10

### Added

- **Brittany's flag** (`FR-BRE`, 465 flags in all, 17 of France's 26 regions): the Gwenn-ha-du, from Commons' public-domain
  drawing "Flag of Brittany (Gwenn ha du).svg" (Open Clip Art Library; PD-OpenClipart, CC0, PD-old and PD-France), not the CC BY-SA
  file Wikidata names, which `NAMED` now replaces. It is the default and the only variant of `FR-BRE`, with the status `local`
  (`variantsOf("FR-BRE")`): the flag in real use across the region, though the Région Bretagne's official symbol is a logo. Its
  square, 4:3 and round frames keep the ermine canton at the hoist (`FOCUS`). The demo shows its status and reason in the panel.

### Changed

- **Brittany is no longer on the list of flags left out for their licence**: 18 codes have no flag (was 19), and
  `docs/decisions.md` lists five flags left out for their licence (was six), with Brittany's decision dated 2026-10-10.
- **The README's pictures are re-taken** (`docs/images`): the gallery's count (465 of 465 flags) and the Markdown and SQL list buttons were out of date
  in the hero, and `pnpm screenshots:readme` stopped at the detail picture because two frames matched one selector; it waits on the first.

## [1.4.0] - 2026-10-09

### Added

- **The demo's list of flags also downloads as a Markdown table and as SQL**, beside the TXT list: the flags shown, with their code, names, source, licence and file. The Markdown is a GitHub table (`|` escaped, a line break `<br>`); the SQL is a `CREATE TABLE flags` and an `INSERT` a row, with double-quoted names, single-quoted text and NULL for what is missing, and runs in SQLite, PostgreSQL and MySQL (MySQL needs `ANSI_QUOTES` and `NO_BACKSLASH_ESCAPES`, which the file's second line says). The writers are `demo/downloads.js`, the same file in kuni, chizu and hata, held to one hash and tested by loading the SQL into SQLite.

## [1.3.0] - 2026-10-09

### Added

- **Disputed and alternative flags.** A place with more than one flag in real use has them all as variants, each with a
  `status` (`official`, `de-facto`, `historical` or `local`), `from` and `until`, a `why`, a `source` and its Commons
  drawing, one marked the default, and a `disputed` mark on the place where more than one authority claims its flag.
  Hata takes no side; `docs/variants.md` lists them and `docs/decisions.md` says why each default was chosen.
  - `variantsOf(code)` from `/manifest`, and the type `Variant`; `FlagRecord` and `LeftOutRecord` gain `disputed`,
    `defaultVariant` and `variants`.
  - `flag(code, { variant })` and `flagDataUri` from `/load` (the new type `FlagOptions`), `<hata-flag variant="…">`, and a
    module and an SVG file for each variant: `/flags/af--de-facto`, `svg/af--de-facto.svg`. A variant is loaded from its own
    table, so `/load` stays small.
  - Offered: Afghanistan (the Islamic Republic's tricolour, the Taliban's flag), Saint Helena (its own flag, the Union
    Flag), Bavaria (lozenges, stripes), Northern Ireland (the Union Flag, the former Ulster Banner), Syria (the flag since
    2024-12-08, the Assad-era flag), New Caledonia and French Polynesia (their own flag, France's), and the local flag of
    Guadeloupe, Martinique, French Guiana, Réunion, Mayotte, Saint-Barthélemy, Saint-Pierre and Miquelon and Wallis and
    Futuna beside France's.
  - The demo: a "disputed" mark on the card, a switch between a place's flags in its panel with the status, dates, reason
    and source of the one shown, Northern Ireland's flags from the list of places with no flag, and a `variant` field in the
    embed builder. The Japanese is not yet read by a native reader.
- **Mississippi's flag** (`US-MS`, 464 flags in all), under Commons' "Copyrighted free use" licence, accepted by decision
  (`ACCEPTED`); its licence kind in the manifest is `accepted`.

### Changed

- **Afghanistan's flag is the Islamic Republic's black, red and green tricolour**, as every flag set draws it and as it is
  still at the United Nations; Wikidata's preferred flag, the Taliban's, is the `de-facto` variant.
- **Saint Helena's flag is the island's own blue ensign**, not the Union Flag, which is its `union-flag` variant.
- **Each French territory's flag is its official flag, else France's.** Martinique, Mayotte, Saint-Barthélemy,
  Saint-Pierre and Miquelon and Wallis and Futuna now give France's tricolour, with the local flag they gave before as
  their `local` variant; Guadeloupe, French Guiana, Réunion and Saint-Martin already gave France's, with a `local` variant
  for the first three. New Caledonia keeps the Kanak flag and French Polynesia its own, with France's as a variant.
- `pnpm data` stops at its end, naming what to measure, when a picture has no line in `scripts/framings.data.json`,
  where it used to stop at the first.

### Left out, on purpose

- **Oman's flag**, again: the Open Government Licence – Oman 1.0 was read (2026-10-09) and does not cover an official government
  emblem, and the drawing came from another site than the one the licence covers. Manitoba, Kagawa, Cocos and Brittany
  stay out; Hiroshima waits for a licence tag on Commons. Northern Ireland has no default flag, as before.

## [1.2.0] - 2026-10-09

### Added

- **Every flag is offered whole and cropped.** `fit: "whole"` shows all of the flag (the same as `contain`) and
  `fit: "crop"` crops it at the side a person chose for that flag, not at the middle. `fit: "auto"`, the default,
  takes the crop where it shows the flag fairly and the whole flag where it does not. `frame()`, `flag()` and
  `<hata-flag fit="…">` take both. The sides a crop can be kept at are `left` (the hoist), `right` (the fly), `top`,
  `bottom` and `centre`.
- **121 flags have a side chosen by hand** (`FOCUS` in `scripts/data-config.ts`, each with its reason, listed in
  `docs/framing.md`): the United States, Uruguay, Chile, Taiwan and the other flags with a canton at the hoist,
  and the American states with one, kept at the left so that the emblem and a slice of the stripes show; Cuba,
  the Czech Republic, Bahrain and the other flags with a triangle or a serrated edge at the hoist; the Nordic
  crosses, set towards the hoist; Rwanda and Zambia at the fly. 37 more (the Blue Ensigns, Alaska, Sri Lanka, Qatar
  and others whose meaning is spread across the flag) are shown whole by default, because no square crop holds them.
- **`crop` in every manifest `framings` record**, and the type `FramingCrop`: which crop `auto` uses (`own`,
  `curated`, `centre` or `whole`), the side (`at`), the reason (`why`) and the colours the crop drops (`loses`).
- **The demo** shows the whole flag beside its crop at 4:3, square and round in the flag's panel, each labelled with
  how it was made and which is the default; the gallery has a Best / Whole / Cropped switch for the framed shapes;
  and the embed builder offers `fit`. A browser test draws every chosen crop and checks it is the flag cut at the
  side `FOCUS` names.

### Changed

- **A crop of a flag with a side chosen for it is kept there by default**: `frame(usa, { shape: "1:1" })` is the canton
  and a slice of the stripes, where 1.1.0 gave the middle stripes. A crop that drops a colour covering 5% of the flag
  is the default only where the reason beside the flag says why (nine flags: the Bahamas, Eritrea, Guinea-Bissau,
  Jordan, Malta, Namibia, the Solomon Islands, Seychelles and South Sudan); otherwise the flag is shown whole. The 37
  flags judged to have no good square crop (the Blue Ensigns among them) are now shown whole by `auto`, where 1.1.0
  gave a centre crop that showed half of each.
- **`Fit`** gains `whole` and `crop`; `hoist` and `cover` are unchanged. `Framing.method` can be `crop` (no longer
  `hoist`, which was never produced) and `Framing.fit` can be `crop`.
- The main entry is 11 KB (3.9 KB gzipped), from 10 KB, for the table of sides.

## [1.1.0] - 2026-10-09

### Added

- **105 more flags, 463 in all**: the first level of seven more countries, each whole (every code Kuni 1.1.0
  gives it has a flag or a reason). Australia's 8 states and territories; the United Kingdom's England, Scotland
  and Wales (Northern Ireland has no flag of its own); Germany's 16 states, each its civil flag (Bavaria's
  lozenges); France's Corsica, Nouvelle-Aquitaine and Normandy, and its 13 overseas codes, which fly their
  country code's flag (nine regions use a logo, and Brittany's drawing is CC BY-SA); Switzerland's 26 cantons;
  Austria's 9 states, each its civil flag; and Brazil's 26 states and Federal District. Spain, Italy, Mexico and
  India wait, for the reasons in `docs/decisions.md`.
- **`<hata-flag>`**, a custom element (`@johnmorrisdotca/hata/element`, and `/element/define` or
  `dist/element-define.js` to register it): `code`, `shape`, `size`, `fit`, `label`, `lang`, `theme`, `border`,
  `shadow` and `loading`; named for a screen reader from Kuni's names in the page's language; lazy; `hata-load`
  and `hata-error` events; a code with no flag draws nothing and warns once. The family's conventions, from
  Kyuubu's `<kyuubu-cube>`.
- **`embed.html`** in the demo: one flag for an iframe, from the same attributes in its address.
- **`@johnmorrisdotca/hata/names`**: `flagName(code, lang)` and `flagAspect(code)`.
- **Drawings made for a frame**: flag-icons' 4:3 and square drawings of 212 and 213 flags, as
  `/flags/<code>.4x3` and `.1x1` and `svg/<code>.4x3.svg` and `.1x1.svg`, used by `flag(code, { shape })`.
- **`framings` in every manifest record**, and the type `Framing`: how each frame is made, and what a centre crop
  would lose.
- The demo: the new countries in the gallery's set list (now a menu) and the quiz (Australia's, Brazil's,
  Germany's and Switzerland's regions, and Europe's together), the frames each say how they were made, and
  **Embed this flag**, a builder that writes the code for an element, an `<img>`, a data: URI, an iframe, an ES
  module, React, Vue, Svelte or Angular, each with a Copy button.

### Changed

- **Frames no longer misrepresent a flag.** `frame()`'s default fit is now `auto`: a crop from the centre only
  where it keeps every colour that covers 5% of the flag at half its share or more, and the whole flag otherwise
  (on a neutral disc when round). 1.0.0 always cropped, which turned Canada's square into a white square with a
  leaf; `fit: "cover"` gives the old frame. `flag(code, { shape })` uses flag-icons' drawing made for the shape
  where there is one. A new fit, `hoist`, crops from the fly. Every frame of every flag is checked in a browser.
- Every shipped SVG names its flag on its root (`data-hata="ca"`), which is how `frame()` finds its measured fit.
- Kuni 1.1.0 for the codes and names. The Wikidata snapshot asks only for the codes Kuni lists at the first level.

## [1.0.0] - 2026-10-09

The first version: flags as SVG for every country, and for the first-level subdivisions of Japan, Canada and the
United States, keyed by the ISO 3166 codes Kuni uses.

### Added

- **358 flags** at their true proportions: 245 of the 250 countries Kuni knows, 45 of Japan's 47 prefectures,
  12 of Canada's 13 provinces and territories, and 56 of the United States' 57 states, district and outlying
  areas. 345 pictures, since some places fly another's flag (Guadeloupe and France, Bouvet Island and Norway).
- **`@johnmorrisdotca/hata/flags/<code>`**: one module for each flag (`/flags/jp`, `/flags/jp-13`,
  `/flags/ca-on`, `/flags/us-tx`), its SVG string as the default export and as `svg`, with types whose doc
  comment names the place, its proportions, its size and its source.
- **`@johnmorrisdotca/hata`**: `FLAG_CODES`, `isFlagCode`, `flagCode` (either case, an underscore for the
  hyphen), `flagUrl` (the SVG file on jsDelivr or in a folder of one's own), `aspectOf`, `frame` (4:3, 1:1 or
  round, cropped or whole, with a label for assistive technology, never stretched) and `toDataUri`, and no flag.
- **`@johnmorrisdotca/hata/load`**: `flag(code, options)` and `flagDataUri(code, options)`, one dynamic import
  for each flag.
- **`@johnmorrisdotca/hata/manifest`** and **`manifest.json`**: each flag's source, file and page, Wikidata
  item, licence, author, restrictions (insignia), licence templates, upload and fetch dates, proportions, size,
  and why that drawing was chosen; and `LEFT_OUT`, the nine codes with no flag, each with its reason.
- **`@johnmorrisdotca/hata/svg/<code>.svg`**: every flag as a file.
- Every unknown or malformed code gives `null`; only an argument of the wrong type throws.
- The flags are chosen and built by a checksummed pipeline: `pnpm data:wikidata` and `pnpm data:commons` fetch
  Wikidata's flag image for each place and the Commons file it names, with its licence and author, into
  `data-sources/`; `pnpm data:choose` compares each with flag-icons', country-flag-icons' and circle-flags'
  drawings in a browser and keeps the best accurate one at the flag's true proportions (357 from Commons, one
  from country-flag-icons); `pnpm data` optimises them with SVGO 4, prefixes their ids, refuses anything that
  could reach outside the picture, and writes the modules and the lists in `docs/`; `pnpm data:compare` proves
  every shipped flag draws within 0.1% of pixels of its source.
- Only public-domain, CC0, CC BY and MIT drawings are shipped. Six flags whose only drawing is under another
  licence are left out and listed, with a recommendation each, in `docs/decisions.md`.
- `pnpm check` holds every export, in the shipped types, to a summary, an example, its parameters and what
  `null` means, and type-checks every example against the build.
- A demo with a gallery of every flag (search in English or Japanese, filters, frames, a detail panel with the
  flag's source and licence, code to copy, and SVG, PNG and JSON downloads) and a flag quiz (seeded, shareable,
  with streaks; countries, prefectures, provinces and states), in English and Japanese, an API reference page,
  and browser tests at a phone's width and a desk's.
