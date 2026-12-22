---
title: "Accessibility / アクセシビリティ"
section: explanation
order: 32
description: "What a page can rely on for naming flags, and what is not done yet. / 旗の名前付けでできることと、まだできていないことです。"
---

## Naming flags / 旗に名前を付ける

- **A label on request.** `frame(svg, { label })` and `flag(code, { label })` give the SVG `role="img"`, an
  `aria-label` and a `<title>`; an `&lt;img&gt;` takes the place's name as its `alt`.
  <br>**指定するとラベルが付きます。**`frame(svg, { label })` と `flag(code, { label })` は SVG に `role="img"`、`aria-label`、`<title>` を付けます。`&lt;img&gt;` では地域名を `alt` にします。
- **Named by default in the element.** `<hata-flag>` is `role="img"` with the place's name from Kuni as its
  `aria-label`, in English or Japanese by the page's language, or in French, Spanish, German, Simplified or Traditional Chinese, Korean, Portuguese, Arabic or Russian when the page asks for that language (a place with no name in it keeps the English one), unless `label` says otherwise; a code with no flag
  leaves no unnamed picture behind.
  <br>**要素は初めから名前が付きます。**`<hata-flag>` は `role="img"` で、Kuni の地域名が `aria-label` になります。ページの言語に合わせて英語か日本語で、指定があればフランス語、スペイン語、ドイツ語、簡体字・繁体字中国語、韓国語、ポルトガル語、アラビア語、ロシア語にします（その言語の名前がない地域は英語のままです）。`label` があればそれを使います。旗のないコードでは、名前のない画像が残ることはありません。
- **A frame that does not mislead.** A square or round flag never drops the colours that make it the flag.
  <br>**誤解させない枠。**正方形や丸の旗でも、その旗を表す色がなくなることはありません。
- **Never the only label.** The demo always writes the name beside a flag, in the page's language.
  <br>**色や図だけに頼りません。**デモは旗の横に、ページの言語で必ず名前を書きます。
- **In the demo**, every control is at least 44 pixels square, the fields do not zoom on a phone, the detail
  panel is a modal dialog that Escape closes, and the page fits a phone at 390 pixels with no sideways scroll.
  <br>**デモでは**、すべての操作部が44ピクセル角以上で、スマートフォンで入力欄が拡大されず、詳細パネルは Escape で閉じるモーダルダイアログです。幅390ピクセルのスマートフォンでも横スクロールしません。
- **Not yet.** The demo's colours have not been measured against WCAG contrast ratios, and its Japanese has not
  been read by a native reader (see [Languages](../../README.md#languages--言語)).
  <br>**まだできていないこと。**デモの色は WCAG のコントラスト比を測っていません。日本語は母語話者の確認を受けていません（[言語](../../README.md#languages--言語)）。
