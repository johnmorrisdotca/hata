---
title: 出どころ・大きさ・限界・旗の記録
section: explanation
order: 5
description: 旗の絵の選び方と検査、各集まりの重さ、収録しないもの、旗の記録のすべての項目を説明します。
---

## 旗の出どころ

1. **Wikidataが、それぞれの国や地域の旗を示します**（P41、旗の画像）。CC0の記述で、優先されるものを使い、
   終わったものは除きます。選択肢が残るわずかな地域は `scripts/data-config.ts` が、理由つきで決めます。
   かつての国は記述がすべて終わっているので、そのCommonsのファイルを手で指定し、
   Wikidataの項目の旗の画像の1つであることを確かめています。
2. **Wikimedia Commonsに絵があります。** 旗の本来の縦横比で、たいていは政府の
   規格図から作られ、そのページに出典が示されています。`pnpm data:commons` が、ライセンス、作者、
   ライセンスのテンプレートとともに `data-sources/` へ取得し、SHA-256で検査します。
3. **旗のセットはそれと比べます**（`pnpm data:choose`、Chromiumで）：flag-icons、country-flag-icons、
   circle-flagsで、すべてMITです。ほかの集まりの絵が収録されるのは、旗の本来の縦横比で描かれ、
   同じ旗（同じ構成と色、ピクセルの0.5%以内）を描き、少なくとも10%小さいとき、
   またはCommonsの絵が自由に使えないときだけです。2026年10月9日には、Commonsの絵が462回、country-flag-iconsの絵が1回（イエメン、
   Commonsのファイルは CC BY-SA）選ばれました。集まりが違うデザイン（古い旗、地方旗、
   簡略化した紋章）を描いている場合は、その地域を調べて判断を書き残しています（[比較](../../compared.md)）。
4. **それぞれ最適化して検査します**（`pnpm data`）：SVGO 4、旗ごとに測った丸め、idの接頭辞、
   絵の外部を参照しうるものの拒否。そして `pnpm data:compare` が、すべての旗が幅960ピクセルで元の絵と0.1%以内のピクセルで描かれることを証明します。

パブリックドメイン、CC0、CC BY、MITの図版を収録しています。オマーンとミシシッピ州の図版は、それぞれ別の条件で収録しています。[来歴の一覧](../../provenance.md)には、
すべての旗の出典、ライセンス、作者があります。広島県旗と香川県旗には、県の公式仕様に基づいて作成したCC0の図版を使っています。
未収録の旗は[旗のないコードの一覧](../../left-out.md)、収録する旗を選んだ経緯は[判断の記録](../../decisions.md)、
各地域で実際に使われているほかの旗は[別の旗の一覧](../../variants.md)を参照してください。

## 大きさ

Hata の現行の容量、図版の数、中央値は[大きさの一覧](../../sizes.md)にあります。下の表は2026年10月9日に測定した他の旗セットの容量で、元の SVG とレベル9で圧縮した場合の容量を示しています。

| 集まり | 旗 | SVG | gzip後 | 旗の中央値 |
| --- | --- | --- | --- | --- |
| flag-icons 7.5.0、4:3（切り抜きで、本来の縦横比ではない） | 271 | 1,955 KB | 651 KB | 804 B |
| country-flag-icons 1.6.20、3:2（簡略化） | 265 | 174 KB | 87 KB | 479 B |
| circle-flags 2.8.3（円） | 430 | 301 KB | 159 KB | 585 B |

flag-icons 7.6.0は2026-11-27に読んだ。変更履歴には「Fix color bleed in Chrome」、「Fix the white border on the Panama flag」、そしてアセンション島、エチオピア、イエメン、コートジボワール、ニューカレドニア、ブルキナファソ、バヌアツの旗の修正が書かれている。4:3と正方形のフォルダーにある542枚のSVGのうち、7.5.0と違うのは20枚である。エチオピア、イエメン、コートジボワール、ニューカレドニア、ブルキナファソ、バヌアツ、`sh-ac`は両方の形が違い、フランス、ポーランド、ウクライナ、ラトビア、ハンガリー、パナマは4:3だけが違う。Hataが収録する12のコード（PA、ET、YE、CI、NC、BF、VU、FR、PL、UA、LV、HU）で`pnpm data:choose`を7.6.0に対して走らせても、どれもCommonsの絵が選ばれた。枠のために作った絵は、7.5.0のファイルのままである。アセンション島はflag-iconsでは`sh-ac`であり、Hataのコードではない。

アメリカの州の旗は、容量の大きなものが多くあります。
完全な紋章を持つためです（バージニアは372 KB）。59の旗が40 KBの目安を超え、枠のために作った絵にも12あります。
[大きさの一覧](../../sizes.md)にあります。ページに加わるのは、importまたは読み込んだ旗の分だけです。

## 限界

| 限界 | 値 | 場所 |
| --- | --- | --- |
| 国 | Kuniに含まれる250か国のうち247 | `FLAG_CODES` |
| 地域 | 日本（47のうち47）、カナダ（13のうち13）、アメリカ（57のうち57）、オーストラリア（8のうち8）、イギリス（4のうち3）、ドイツ（16のうち16）、フランス（26のうち17）、スイス（26のうち26）、オーストリア（9のうち9）、ブラジル（27のうち27）、スペイン（19のうち12）、イタリア（20のうち15）、オランダ（18のうち16）、ポルトガル（20のうち1）、パキスタン（7のうち3）、エチオピア（13のうち11）の第1レベルの行政区画 | `FLAG_CODES` |
| かつての国 | 旗52、理由つきのコードがさらに19 | `FLAG_CODES`、`LEFT_OUT`、[かつての国の一覧](../../historical.md) |
| 旗のないコード | 197のコード、それぞれに理由。インド（36）、インドネシア（7）、ロシア（83）は第1レベルの行政区画をすべて掲載 | `LEFT_OUT`、[旗のないコードの一覧](../../left-out.md) |
| ライセンス | パブリックドメイン、CC0、CC BY、MIT、および承認済みの例外2件 | `manifest(code).licence` |
| 最大の旗 | 372 KB（バージニア）、40 KBの目安を超えるものが59 | [大きさの一覧](../../sizes.md) |

収録しないもの：ほかの国の地域（理由は[判断の記録](../../decisions.md)にあります）、イギリスのカウンティ、市、まだ調べていない国の以前の旗、船舶旗・標旗の完全な一覧、同梱のラスター形式の旗ファイル。デモではPNGを保存できます。旗のライセンスは絵についてのもので、国の旗や紋章を使うことは、その国の法律で制限される場合があります（Commonsはたいていの旗に「記章」の印を付けています）。[注意書き](https://github.com/johnmorrisdotca/hata/blob/main/NOTICE.md)が説明しています。

## 旗の記録

```ts no-check
interface FlagRecord {
  code: string;                   // "JP-13"
  source: "commons" | "flag-icons" | "country-flag-icons" | "drawn";
  file: string;                   // Commons file, flag set path, or prefectural notice citation
  page: string;                   // Commons page, versioned flag set file, or official notice
  version: string | null;         // version when the drawing came from a flag set
  wikidata: string;               // the place's Wikidata item, for example "Q1490"
  licence: { kind: LicenceKind; name: string; url: string | null };
  author: string | null;          // drawing's author or the flag set's copyright line
  credit: string | null;
  attributionRequired: boolean;
  restrictions: string[];         // ["insignia"]: limits apart from copyright, as Commons notes them
  templates: string[];            // the licence templates on the Commons page: ["PD-Japan-organization", …]
  uploaded: string | null;        // when Commons' current version was uploaded
  fetched: string;                // when the package read the source
  reference: { file: string; page: string; licence: string } | null;  // Commons' file, where a set's drawing won
  why: string;                    // why this drawing, in a sentence or two
  sameAs: string | null;          // "FR" for Guadeloupe: the flag whose picture this is
  width: number;                  // the viewBox: width / height is the flag's proportions
  height: number;
  bytes: number;                  // the SVG's size
  gzip: number;
  notes: string[];                // text drawn with a font, an embedded raster picture
  colours: FlagColour[];  // "#bc002d", 0.1884, "red": measured from the drawing
  tags: FlagTagRecord[];  // docs/tags.md
  readonly tagIds: readonly FlagTagId[];  // 検索用のタグと、その上位のタグ
  disputed: boolean;              // 領有や旗の選択について見解が分かれているか
  defaultVariant: string | null;  // 既定の別旗のID
  variants: Variant[];            // 収録している別旗
  historical?: HistoricalEra;     // かつての国の存続期間と別コード
  framings: Record<"4:3" | "1:1" | "round", Framing>;  // how each frame is made, and which crop: the `Framing` type
}
```

すべての関数は純粋で、返す記録はすべて凍結されています。関連：[資料とライセンスの情報を保つ](provenance.md)。
