---
title: "最近の旗の変更"
section: explanation
order: 33
description: "2020年以降の旗の変更と提案を日付と出典つきで紹介します。"
---

年や月だけの日付は、出典で分かる範囲を示します。提案や非公式の旗、名称の変更も載せています。日付で調べられるのは、使用期間が分かる図がある旗だけです。

| 日付 | コード | 地域 | 状況 | 変更内容 | 出典 |
| --- | --- | --- | --- | --- | --- |
| 2026-08 | `NR` | ナウル | 名称のみ | Flaglogはナウルの表記をNaoeroに変えました。旗は同じです。 | [flaglog.com](https://flaglog.com/news) |
| 2026-03 | `KG` | キルギス | 変更 | 新しい作図仕様書で旗の各部分の比率が示されました。 | [flaglog.com](https://flaglog.com/news) |
| 2026-01-25 | `HN` | ホンジュラス | 変更 | 帯と星の色が濃い青に戻りました。 | [www.wikidata.org](https://www.wikidata.org/wiki/Q783#P41) |
| 2026 | `MF` | サン・マルタン | 提案 | サン・マルタンのフランス領部分の旗のデザインを公募しました。 | [flaglog.com](https://flaglog.com/news) |
| 2024-12-08 | `SY` | シリア | 変更 | 赤い星が3つある緑・白・黒の旗が再び使われ始めました。 | [flaglog.com](https://flaglog.com/news) |
| 2024-03-09 | `US-UT` | ユタ州 | 採用 | ユタ州の新しい州旗が使われ始め、旧州旗は歴史的な州旗になりました。 | [le.utah.gov](https://le.utah.gov/~2023/bills/static/SB0031.html) |
| 2023-12-26 | `KG` | キルギス | 採用 | 太陽の周りの波打つ光線が直線になりました。 | [www.wikidata.org](https://www.wikidata.org/wiki/Q813#P41) |
| 2023-02-02 | `MQ` | マルティニーク | 採用 | 議会が赤・緑・黒の旗を採用しました。 | [www.collectivitedemartinique.mq](https://www.collectivitedemartinique.mq/le-drapeau-et-lhymne-de-la-martinique-officiellement-adoptes-en-pleniere/) |
| 2022-01-27 | `HN` | ホンジュラス | 変更 | 帯と星の色が青緑に変わりました。 | [www.wikidata.org](https://www.wikidata.org/wiki/Q783#P41) |
| 2022 | `MF` | サン・マルタン | 非公式 | 団結を表す旗が登場しましたが、正式な採用には至りませんでした。 | [flaglog.com](https://flaglog.com/news) |
| 2021-11 | `MQ` | マルティニーク | 取り消し | 裁判所が2019年の旗の採用決定を取り消しました。 | [flaglog.com](https://flaglog.com/news) |
| 2021-08-15 | `AF` | アフガニスタン | 実際の使用 | 政権を握ったタリバンが白い旗を掲げ始めました。 | [flaglog.com](https://flaglog.com/news) |
| 2021-01-11 | `US-MS` | ミシシッピ州 | 採用 | ミシシッピ州がモクレンの旗を採用しました。 | [www.wikidata.org](https://www.wikidata.org/wiki/Q1494#P41) |
| 2020-07-13 | `FR` | フランス | 変更 | 三色旗の青が濃い色に戻りました。 | [www.wikidata.org](https://www.wikidata.org/wiki/Q142#P41) |

## 旗を調べる

`@johnmorrisdotca/hata/facts` の `flagFacts(code)` やマニフェストの `manifest(code)?.facts` を使います。`changes` はその地域の履歴です。他の項目は初期設定の旗についての情報です。日付、デザイナー、意味、使用規則が不明な場合は null です。色や図柄の意味は政府の資料にあるものだけを載せています。

ホンジュラスでは濃い青の旗を使った2つの時期の間に青緑の旗を使いました。この図がないため、`flag("HN", { date: "2023-01-01" })` は null を返します。サン・マルタンにはフランスの旗を使います。NR の名前はナウルです。

日付で調べる方法は[歴史上の旗](historic-flags.md)をご覧ください。
