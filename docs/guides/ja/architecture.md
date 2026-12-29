---
title: 構成と元のデータ
section: explanation
order: 9
description: 元のソース全体と生成の境界を読みます。
---

## ソースの構成

```text
src/
├── index.ts            メインの入口。旗のコード、flagCode、flagUrl、SVG の関数
├── svg.ts              SVG 文字列の処理。aspectOf、frame、toDataUri
├── load.ts             /load。コードで旗を必要なときに読み込み、枠に収める
├── nameFold.ts         名前の比較に使う表記の正規化
├── names.ts            /names。旗の名前、3文字・数字・IOC・FIFAコードからの検索、旗の絵文字
├── names/              /names/<language>。言語ごとの国名
├── organisations.ts    /organisations。国際機関の旗
├── signals.ts          /signals。国際信号旗
├── samurai.ts          /samurai。戦国大名の旗印
├── military.ts         /military。軍艦旗、艦首旗、軍用旗
├── medieval.ts         /medieval。中世の旗
├── drawn.ts            各旗セットで共通の情報。ID、名前、説明、出典、縦横比
├── sets/               各旗セットのデータ。scripts/draw-*.ts で生成
├── find-flags.ts       旗の一覧を名前やタグで検索
├── flag-tag-ids.ts     マニフェスト、旗セット、検索で共通のタグID
├── search.ts           /search。旗の色とタグによる検索
├── organisations.data.ts   国際機関の旗の名前、図版、利用条件
├── organisations.commons.data.ts   コモンズ由来の図版。pnpm draw:organisations で生成
├── custom.ts           /custom。利用者が登録する custom:<slug> の旗
├── custom-svg.ts       登録前の SVG の検査と書き出し
├── dates.ts            歴史旗の日付の検査と比較
├── data-door.ts        登録する旗の利用条件とクレジットの検査
├── element.ts          /element。カスタム要素 <hata-flag>
├── element-define.ts   /element/define。<hata-flag> を登録
├── reflect.ts          要素の属性とプロパティーの同期
├── bind.ts             フレームワーク向けコンポーネントに共通の処理
├── bind-core.ts        /bind と /react-picked に共通の処理。旗の読み込み元を渡して使う（旗は何も import しない）
├── react.ts            /react。React コンポーネント
├── react-core.ts       React コンポーネントとフック。/react と /react-picked で共通
├── react-picked.ts     /react-picked。ページが渡した旗の表だけを使う React コンポーネント
├── pick.ts             ページが渡した読み込み表から旗を取り出す処理（枠の収め方は `/load` と同じ）。旗も、全旗の読み込み表も、マニフェストも import しない
├── vue.ts              /vue。Vue コンポーネント
├── svelte/             /svelte。Svelte コンポーネント
├── react-native.ts     /react-native。createFlag(SvgXml) で使うコンポーネント
├── facts.ts            /facts。旗の図柄や変更履歴
├── manifest.ts         /manifest。旗の記録と未収録の理由
├── manifest.types.ts   旗の記録と未収録コードの型
├── manifest-framing.types.ts   枠と切り抜きの型
├── version.ts          パッケージのバージョン
├── data/               pnpm data で生成するコード、読み込み表、名前、枠、マニフェスト
└── flags/              pnpm data で生成する旗、別旗、正方形・4:3 の図版
```

`scripts/build-data.ts` は `data-sources/` の入力ファイルを SHA-256 で検証し、指定された旗セットと合わせて旗を生成します。通常の生成にネットワークやブラウザーは不要です。図版の比較、枠や色、縞の測定にはブラウザーを使います。各言語の国名は `scripts/build-name-languages.ts` が Kuni の CLDR データから個別に生成します。

`scripts/build-lookups.ts` は Kuni 1.18.0 とFIFAのスナップショットから、追加コード、表記を正規化した名前、旗の絵文字の表を生成します。実行時は `KUNI_ENTRY` に Kuni 1.18.0 の `dist/index.js` を指定します。

## 説明を生成する

元のデータ生成がコメントも管理します。端末で動く --docs-onlyは、絵や資料を変えず例を更新し、通常の生成も同じ処理です。明確な一覧の入口は元のモジュールを指し、旗とSVGのワイルドカードも保ちます。サイトは公開の項目を一覧にし、ブラウザーの例はサーバーでDOMを使わず型を確認します。
