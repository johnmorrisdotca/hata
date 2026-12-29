---
title: 旗の要素とイベントを使う
section: how-to
order: 7
description: 一度登録し、読み込みと説明を明確にします。
---

## 標準のAPIを使う

```ts
import "@johnmorrisdotca/hata/element/define";
import { FLAG_ELEMENT_ATTRIBUTES } from "@johnmorrisdotca/hata/element";
console.log(FLAG_ELEMENT_ATTRIBUTES);
```

副作用の入口はブラウザーで`<hata-flag>`を登録します。作成前に一度読み込み、表示側で登録を管理するときは未登録の入口を使います。属性とプロパティにはcode・shape・size・width・fit・variant・label・lang・theme・border・shadow・rounded・gloss・wave・loadingがあります。読み上げる名前の言語はlang、文脈に応じた説明はlabelです。

## 任意の見た目

`<hata-flag>` 要素には、旗の見た目を変える属性が4つあります。どれも初期状態ではオフです。型付きコンポーネントは旗をそのまま描きます。

```html
<hata-flag code="CA" size="96" rounded gloss shadow></hata-flag>
<hata-flag code="JP" size="96" wave></hata-flag>
```

- `rounded` は枠の角を丸めます（既定は8%で、`--hata-flag-corner` で変えられます）。円形の枠はそのままです。
- `gloss` は枠の上端にやわらかな光を添えます。
- `shadow` は枠の外側にやわらかな影をつけます。
- `wave` は旗をゆっくり揺らします。`--hata-flag-wave-time` で周期、`--hata-flag-depth` で遠近感を変えられます。動きを減らす設定では旗は止まったままです。画面の外に出ると止まり、見えるようになると再び動きます。旗のタイトルと読み上げる名前はそのままです。

`rounded` や `gloss` を使うと、旗の周りに余白をとって枠の内側に収めます。旗全体が元の色で見えます。

どれもプロパティ（`flag.wave = true`）としても設定できます。フレームワークはこの形で設定します。

## イベントを聞いて片付ける

`hata-load`と`hata-error`は元のコード・形・理由を伝えます。旗がない場合とモジュールの失敗を区別し、要素を消すときに表示側のリスナーも外します。見えるプレビューには即時、画面外の埋め込みには遅延の読み込みを選べます。元のREADMEにフレームワークとiframe、CSP、作成画面の例を保ちます。
