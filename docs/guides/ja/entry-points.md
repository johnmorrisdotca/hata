---
title: "エントリーとエクスポート"
section: explanation
order: 30
description: "すべての読み込み先、内容、大きさ、エクスポートです。"
---

## 各エントリーの内容

| エントリー | 内容 | 大きさ |
| --- | --- | --- |
| `@johnmorrisdotca/hata` | コード、`flagCode`、`flagUrl`、`frame`、`aspectOf`、`toDataUri`。旗は含みません | 13 KB（gzip で4.7 KB） |
| `@johnmorrisdotca/hata/flags/<code>` | 旗1つの SVG 文字列（`/flags/jp`、`/flags/jp-13`、`/flags/ca-on`、`/flags/de-by`、かつての国は `/flags/suhh` のように小文字）。枠用に描かれた flag-icons の図がある旗には `/flags/<code>.1x1` と `.4x3` もあります | 中央値755バイト。日本は176バイト |
| `@johnmorrisdotca/hata/load` | `flag(code, { shape, fit, variant, date, role })`。旗ごとに動的インポートします | 26 KB（gzip で5.7 KB）と旗のファイル。枠を指定すると gzip で3.6 KB の表、別の旗を指定すると0.5 KB の表も読みます |
| `@johnmorrisdotca/hata/facts` | 旗の図柄、採用日、デザイナー、公的な意味、使い方、変更履歴 | データのみ |
| `@johnmorrisdotca/hata/names` | 英語と日本語の名前、縦横比、コードと名前の検索、旗の絵文字 | [ミニファイ後](https://github.com/johnmorrisdotca/hata/blob/main/docs/bundle-size.json) · [gzip 後](https://johnmorrisdotca.github.io/hata/docs/ja/api/names/index.html) |
| `@johnmorrisdotca/hata/names/fr` | `flagName(code)`：Kuni が持つ Unicode CLDR の名前による、フランス語の国名です。`es`、`de`、`zh-Hans`、`zh-Hant`、`ko`、`pt`、`ar`、`ru` の `/names/` エントリーも同じです。読み込んだ言語の分だけを受け取ります。その言語の名前が Kuni にない地域は null です | その言語の国名だけ |
| `@johnmorrisdotca/hata/signals` | 国際信号書の船舶信号旗40枚（`ics:`）とアメリカ海軍の特別な長旗18枚（`usn:`）。意味は英語と日本語です | 記録だけで91 KB（gzip で8.6 KB）。図は別のファイルで、必要なときに読みます |
| `@johnmorrisdotca/hata/signals/<code>` | 図1つの SVG 文字列（`/signals/a`）。エントリーが `ics:a` に読み込むモジュールです。制限付きのものは名前を指定した場合だけです | 中央値324 B、最大500 B |
| `@johnmorrisdotca/hata/samurai` | 戦国時代と江戸初期の大名の旗印135点（幟、旗、馬印）を `samurai:` の ID で収録します。9点は言葉の記述から復元し、126点は巻物『御馬印』（国立国会図書館）から描きました。どこまでが記録で、どこからが復元かを示します | 記録だけで128 KB（gzip で21 KB）。図は必要なときに読みます |
| `@johnmorrisdotca/hata/samurai/<code>` | 図1つの SVG 文字列（`/samurai/ii-igeta`）。`samurai:ii-igeta` で読み込むモジュールです。制限付きは名前指定のみです | 中央値388 B、最大4.8 KB |
| `@johnmorrisdotca/hata/medieval` | 中世の旗印42点（このパッケージで描いた6点と、Wikimedia Commons のパブリックドメインまたは CC0 の36点）。`med:` の ID で、年代、出典、ファイル、ライセンスがあります | 記録だけで83 KB（gzip で12 KB）。図は必要なときに読みます |
| `@johnmorrisdotca/hata/medieval/<code>` | 図1つの SVG 文字列（`/medieval/red-cross`）。`med:red-cross` で読み込むモジュールです。制限付きは名前指定のみです | 中央値1.6 KB、最大110 KB |
| `@johnmorrisdotca/hata/military` | 30を超える海軍の軍艦旗、艦首旗、戦闘旗60点（日本の旭日旗は軍艦旗2点として収録しています）を `mil:` の ID で収録し、日付、出典、ライセンス、作者があります。南軍の戦闘旗は初期設定では出しません | 記録だけで99 KB（gzip で11 KB）。図は必要なときに読みます |
| `@johnmorrisdotca/hata/military/<code>` | 図1つの SVG 文字列（`/military/gb-white-ensign`）。`mil:gb-white-ensign` で読み込むモジュールです。制限付きは名前指定のみです | 中央値1.5 KB、最大134 KB |
| `@johnmorrisdotca/hata/organisations` | 団体の旗（欧州連合の旗と Commons の6点）を `org:` の ID で収録します | 7.4 KB（gzip で2.5 KB）：記録と欧州連合の図。ほかは別のファイルで、必要なときに読みます |
| `@johnmorrisdotca/hata/organisations/<code>` | 図1つの SVG 文字列（`/organisations/eu`）。`org:eu` で読み込むモジュールです。制限付きは名前指定のみです | 中央値885 B、最大40 KB |
| `@johnmorrisdotca/hata/search` | 各旗の色とタグ。名前、図柄、色、種類で検索します | [ミニファイ後](https://github.com/johnmorrisdotca/hata/blob/main/docs/bundle-size.json) · [gzip 後](https://johnmorrisdotca.github.io/hata/docs/ja/api/search/index.html) |
| `@johnmorrisdotca/hata/custom` | ページが登録する旗（`custom:<slug>`） | 11 KB |
| `@johnmorrisdotca/hata/element` | `<hata-flag>`：`defineFlag`、`FLAG_ELEMENT_NAME`、`FLAG_ELEMENT_ATTRIBUTES` | 8 KB（gzip で2.8 KB）、そのあと /load と /names |
| `@johnmorrisdotca/hata/element/define` | 読み込むと `<hata-flag>` を登録します（CDN では `dist/element-define.js`） | 1行と /element |
| `@johnmorrisdotca/hata/manifest` | すべての旗の出典、ライセンス、作者、選んだ理由、各枠の作り方、ほかに実際に使われている旗と国の以前の旗（`variantsOf`、`variantOn`）、旗のないコード | 1,185 KB（gzip で151 KB） |
| `@johnmorrisdotca/hata/svg/<code>.svg` | すべての旗のファイル。`&lt;img&gt;`、CSS の `url()`、CDN で使います。`<code>.1x1.svg` と `.4x3.svg` もあります | モジュールの文字列と同じ |
| `@johnmorrisdotca/hata/manifest.json` | JSON 形式のマニフェスト | 848 KB |
| `@johnmorrisdotca/hata/css` | すべての旗のクラス | [大きさ](../../sizes.md) |
| `@johnmorrisdotca/hata/css/<group>` | `css/country` や `css/us` など、1グループ | [大きさ](../../sizes.md) |
| `@johnmorrisdotca/hata/sprite.svg` | すべての旗のシンボル | [大きさ](../../sizes.md) |
| `@johnmorrisdotca/hata/sprite/<group>` | `sprite/country` や `sprite/us` など、1グループ | [大きさ](../../sizes.md) |

## 各エントリーのエクスポート

| エントリー | エクスポート |
| --- | --- |
| `@johnmorrisdotca/hata` | `FLAG_CODES`、`FLAG_ALIASES`、`isFlagCode`、`flagCode`、`flagUrl`、`aspectOf`、`frame`、`toDataUri`、`VERSION` と、型 `FlagCode`、`FlagUrlOptions`、`FrameOptions`、`Shape`、`Fit` |
| `@johnmorrisdotca/hata/flags/<code>` | 旗の SVG 文字列（default と `svg`） |
| `@johnmorrisdotca/hata/load` | `flag`、`flagDataUri`、`flagOn` と、型 `FlagOptions`、`FrameOptions`、`LoadedFlagOn` |
| `@johnmorrisdotca/hata/facts` | `flagFacts` と、型 `FlagFacts`、`FlagChange` |
| `@johnmorrisdotca/hata/names` | `flagName`、`flagAspect`、`flagCode`（alpha-3、数字、IOC、FIFA、名前、絵文字も可）、`flagEmoji`、`FLAG_ALIASES` と、型 `NameLanguage` |
| `@johnmorrisdotca/hata/names/fr` | `flagName`。`es`、`de`、`zh-Hans`、`zh-Hant`、`ko`、`pt`、`ar`、`ru` の `/names/` エントリーも同じです |
| `@johnmorrisdotca/hata/signals` | `SIGNAL_IDS`、`isSignalId`、`signalId`、`signalFlag`、`signalName`、`signalMeaning`、`signalAspect`、`signalInfo`、`signalsFor`、型 `SignalId`、`SignalInfo` |
| `@johnmorrisdotca/hata/samurai` | `SAMURAI_IDS`、`isSamuraiId`、`samuraiId`、`samuraiFlag`、`samuraiName`、`samuraiAbout`、`samuraiAspect`、`samuraiInfo`、`samuraiIn`、型 `SamuraiId`、`SamuraiInfo` |
| `@johnmorrisdotca/hata/medieval` | `MEDIEVAL_IDS`、`isMedievalId`、`medievalId`、`medievalFlag`、`medievalName`、`medievalAbout`、`medievalAspect`、`medievalInfo`、`medievalIn`、型 `MedievalId`、`MedievalInfo` |
| `@johnmorrisdotca/hata/military` | `MILITARY_IDS`、`MILITARY_RESTRICTED_IDS`、`isMilitaryId`、`militaryId`、`militaryFlag`、`militaryName`、`militaryAbout`、`militaryAspect`、`militaryInfo`、`militaryIn`、型 `MilitaryId`、`MilitaryInfo`、`MilitaryRestriction` |
| `@johnmorrisdotca/hata/organisations` | `ORGANISATION_IDS`, `isOrganisationId`, `organisationId`, `organisationFlag`, `organisationName`, `organisationAspect`, `loadOrganisationFlag`, `organisationSource`, `organisationTagIds`, `organisationTerms`, type `OrganisationId` |
| `@johnmorrisdotca/hata/search` | `COLOUR_NAMES`、`coloursOf`、`FLAG_TAGS`、`TAG_SOURCES`、`tagsOf`、`flagsWith`、`flagCounts`、`TAGS`、`findFlags`、`facets` とそれぞれの型 |
| `@johnmorrisdotca/hata/custom` | `registerFlags`, `removeFlags`, `enableFlags`, `customFlag`, `customName`, `customAspect`, `customId`, `isCustomId`, `listCustomFlags`, `customGroups`, `searchCustomFlags`, `customCreditLine`, `CUSTOM_GROUP`, `MAX_CUSTOM_FLAGS` |
| `@johnmorrisdotca/hata/element` | `defineFlag`、`FLAG_ELEMENT_NAME`、`FLAG_ELEMENT_ATTRIBUTES` と、型 `HataFlagElement`、`FlagElementEventDetail` |
| `@johnmorrisdotca/hata/element/define` | `<hata-flag>` を登録したうえで `defineFlag` |
| `@johnmorrisdotca/hata/react` | `Flag`、`preloadFlags`、`useFlag`：旗の SVG を直接描くコンポーネント |
| `@johnmorrisdotca/hata/react-picked` | `pickFlags(loaders)`：ページで指定した旗だけの同じコンポーネント。サーバーのビルドにはその旗だけが入ります |
| `@johnmorrisdotca/hata/vue` | `Flag` と `preloadFlags` |
| `@johnmorrisdotca/hata/svelte` | default エクスポートの `Flag`（`.svelte` ファイル） |
| `@johnmorrisdotca/hata/react-native` | react-native-svg を使う `createFlag(SvgXml)` と `preloadFlags` |
| `@johnmorrisdotca/hata/bind` | `resolveFlag`、`preloadFlags`、`cachedFlag`、`boxStyle`、`inlineSvg`、`styleText` と、型 `FlagProps`、`BoundFlag` |
| `@johnmorrisdotca/hata/manifest` | `MANIFEST`、`LEFT_OUT`、`RESTRICTED`、`TAGS`、`manifest`、`leftOut`、`variantsOf`、`variantOn`、`flagOn` と、型 `FlagRecord`、`Framing`、`FramingCrop`、`LeftOutRecord`、`LicenceKind`、`FlagSource`、`Variant`、`FlagRole`、`RoleNote`、`Restricted`、`RestrictedVariant`、`DatedVariant`、`OtherFlag`、`NoFlag`、`FlagOnDay`、`VariantOptions`、`FlagColour`、`ColourName` |
