---
title: コードと名前を読む
section: how-to
order: 2
description: 正確なコードの確認と、表記をそろえる検索を区別します。
---

## 標準のAPIを使う

```ts
import { flagCode,isFlagCode,FLAG_CODES } from "@johnmorrisdotca/hata";
import { flagName,flagAspect } from "@johnmorrisdotca/hata/names";
console.log(flagCode("jp_13"),isFlagCode("JP-13"),isFlagCode("jp-13"),FLAG_CODES.length);
console.log(flagName("JP-13","ja"),flagAspect("JP-13"));
```

`isFlagCode`は保存した大文字の既定のコードを正確に確認します。`flagCode`は大小文字とアンダースコアをそろえ、既定の旗がないコードにnullを返します。行政区画は完全なコードで区別します。既定のコードの一覧と、枠に合わせた絵や別の旗を含む一覧は別です。

## 別のコード、名前、絵文字で引く

`@johnmorrisdotca/hata/names` の `flagCode` は、ISOの3文字コードと数字の文字列、IOC・FIFAコード、英語・日本語の名称、旗の絵文字から旗を探せます。`flagEmoji` は国旗の絵文字を返し、イングランド、スコットランド、ウェールズにはタグシーケンスを返します。`CS`、`ANT`、`BRN`、`BUR` のように複数の場所が使うコードや、`England`、`Georgia` のように意味が一つに決まらない名前には null を返します。北アイルランドの旗は異なる版としてのみ収録しているため、FIFAコードの `NIR` も null になります。[FIFA加盟協会](https://inside.fifa.com/associations)

```ts
import { FLAG_ALIASES, flagCode, flagEmoji } from "@johnmorrisdotca/hata/names";
console.log(flagCode("JPN"), flagCode("392"), flagCode("GER"), flagCode("Holland"), flagCode("日本"));
console.log(flagCode("ENG"), flagCode("EQG")); // "GB-ENG", "GQ"
console.log(flagEmoji("JP"), flagEmoji("GB-ENG"), flagCode("CS"));
console.log(FLAG_ALIASES.JPN, FLAG_ALIASES["392"]); // "JP", "JP"
```

`/names` の `FLAG_ALIASES` は、ISOの3文字コードと数字の文字列、IOC・FIFAコードから、旗のある現在の国を一つに特定できる場合に、その国のコードを返します。メインの入口には旧国のコードをまとめた別の表があります。

## ほかの言語で国の名前を読む

英語と日本語は `@johnmorrisdotca/hata/names` のままです。言語ごとに別の入口にあります。フランス語を読み込むページは、ほかの言語を読み込みません。その入口の `flagName` はコードを受け取り、その言語の名前を返します。Kuniがその言語の名前を持たない場所（都道府県、かつての国）は null です。`<hata-flag lang="fr">` は国のフランス語名を読み、その言語に名前がない場所では英語の名前を残すので、旗には名前がついたままです。

```ts
import { flagName } from "@johnmorrisdotca/hata/names/fr";
console.log(flagName("JP"));
console.log(flagName("JP-13"));
```

言語は `fr`、`es`、`de`、`zh-Hans`、`zh-Hant`、`ko`、`pt`、`ar`、`ru` です。

## 旧国の旗を求める

メダル表や記録集には、いまもソビエト連邦、東ドイツ、ユーゴスラビアが出てきます。Hataはこれらの旗を、現在の国が使わないコードで収録しています。ISO 3166-3のコードがあればそれ（`SUHH`、`DDDE`、`YUCS`）を、なければIOCのコード（`FRG`、`BOH`、`WIF`）を、それもなければHata独自の、`X` に2文字を続けたコード（`XAH` オーストリア＝ハンガリー帝国、`XOT` オスマン帝国）を使います。ISO 3166は、このコードを国に割り当てません（[かつての国](former-countries.md)）。表でよく使われるコードは`FLAG_ALIASES`にあり、`flagCode`・`flag`・`flagName`・`manifest`が読みます。`isFlagCode`と`FLAG_CODES`はコードそのものだけを持ちます。

```ts
import { flagCode, isFlagCode, FLAG_ALIASES } from "@johnmorrisdotca/hata";
import { flagName } from "@johnmorrisdotca/hata/names";
console.log(flagCode("urs"), flagCode("GDR"), isFlagCode("URS"), FLAG_ALIASES.TCH);
console.log(flagName("YUG"), flagCode("CS"));
```

二つの国が使ったコード（`CS`はチェコスロバキア、のちにセルビア・モンテネグロ）は別名にせず、`flagCode("CS")`はnullです。近いものを返すと別の国の旗を描いてしまうためです。オリンピック旗のもとで行進したチーム（`EUN`）には収録する旗がなく、理由とともに`LEFT_OUT`にあります。コードをバッジとして表示してください。[すべてのコード・別名・理由](../../historical.md)は一覧にあります。

## 説明を保つ

`flagName`は英語・日本語を選び、名前がない場合にnullです。翻訳を作らず、コードを代わりに表示できます。`flagAspect`は幅を高さで割った値で、既定の旗がなければnullです。言語で絵や資料は変わりません。既定の旗がない地域は[別の旗](variants.md)を読めます。

## コードを引く

デモには、すべてのコードを一覧にした[コードのページ](https://johnmorrisdotca.github.io/hata/codes.html)があり、英語と日本語の名前、旗、旗、旗のSVGファイルと旗の一覧へのリンクが見られます。コードか名前の一部を、どちらの言語でも入力すると絞り込めます。旗のないコードも、理由とともに並んでいます。
