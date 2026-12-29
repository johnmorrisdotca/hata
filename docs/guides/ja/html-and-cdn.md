---
title: 通常の HTML と CDN
section: how-to
order: 13
description: jsDelivr や unpkg の script タグ1つで、通常のページに旗を載せます。
---

ビルドは要りません。`element/define` を読み込むと `<hata-flag>` のタグが登録されます。CDN の script タグで読み込めば、タグが `code` で指定した旗を自分で描きます。旗は1つずつ別のファイルで、タグが必要としたときに読み込まれます。

## jsDelivr

jsDelivr はパッケージのファイルをそのまま配るので、アドレスはビルド済みのファイルです。

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Hata from jsDelivr</title>
    <script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/hata@1/dist/element-define.js"></script>
  </head>
  <body>
    <p>Tokyo: <hata-flag code="JP-13" label="Tokyo"></hata-flag></p>
  </body>
</html>
```

## unpkg

unpkg もパッケージのファイルをそのまま配ります。`?module` を付けると、ファイルの中の import をブラウザ用に書き換えてくれます。

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Hata from unpkg</title>
    <script type="module" src="https://unpkg.com/@johnmorrisdotca/hata@1/dist/element-define.js?module"></script>
  </head>
  <body>
    <p>Tokyo: <hata-flag code="JP-13" label="Tokyo"></hata-flag></p>
  </body>
</html>
```

## CSSのクラス

スタイルシートを1つ読み込み、小文字のコードを使います。高さは1emで、幅は旗の縦横比で決まります。文字の大きさを変えると、旗の大きさも変わります。4:3、正方形、円形の枠にするには、`hata-4x3`、`hata-1x1`、`hata-round` のどれかを加えます。隣に地名がないときは旗に名前を付けます。

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/hata@1/dist/hata.css">
<span class="hata-jp" role="img" aria-label="日本"></span>
<span class="hata-ca hata-4x3" role="img" aria-label="カナダ"></span>
<span class="hata-us-tx hata-round" role="img" aria-label="テキサス州"></span>
```

ブラウザーは使うSVGだけを読み込みます。国の旗だけなら [country.css](https://cdn.jsdelivr.net/npm/@johnmorrisdotca/hata@1/dist/css/country.css) を使います。米国の州旗には `css/us.css`、日本の都道府県旗には `css/jp.css` を加えます。バンドラーですべての旗を使うには `@johnmorrisdotca/hata/css`、国の旗だけなら `@johnmorrisdotca/hata/css/country` を読み込みます。

## SVGスプライト

[sprite.svg](https://cdn.jsdelivr.net/npm/@johnmorrisdotca/hata@1/dist/sprite.svg) または [country.svg](https://cdn.jsdelivr.net/npm/@johnmorrisdotca/hata@1/dist/sprite/country.svg) をダウンロードします。ページと同じオリジンに置いてください。別のオリジンへの `<use>` はブラウザーが止めることがあります。パッケージの読み込み先は `@johnmorrisdotca/hata/sprite.svg` と `@johnmorrisdotca/hata/sprite/country` です。

```html
<svg width="48" height="32" role="img" aria-label="日本">
  <use href="sprite.svg#hata-jp"/>
</svg>
```

シンボルはそれぞれの旗の `viewBox` を保ちます。スプライトに入った旗はまとめて読み込まれます。全体とグループごとの大きさは[ファイルの大きさ](../../sizes.md)で確認できます。

## 使う旗だけを選ぶ

ソースを取得したフォルダーで、次のどちらかのコマンドを実行します。既定の旗があるコードをカンマで区切って指定してください。

```sh
pnpm css --only jp,ca,us
pnpm sprite --only jp,ca,us
```

`dist/hata-subset.css` と、そこから参照する `dist/svg/` のSVGを、同じフォルダー構成でコピーします。スプライトは `dist/sprite-subset.svg` だけをコピーして `sprite-subset.svg#hata-jp` を使います。旗と一緒に[出典とライセンス](formats-and-licences.md)も載せてください。

## 注意

- `<script type="module">` を使います。普通の script では `import` できません。
- ページを変えたくないときは、アドレスにメジャーバージョンを書きます (`@johnmorrisdotca/hata@1`)。
- 属性は [旗の要素とイベント](element-and-events.md) にあります。何も表示されないときは、[困ったとき](troubleshooting.md) を見てください。
