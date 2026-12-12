// The standalone flag builder reuses the flag-specific writers and the shared controls.
import { FLAG_CODES, VERSION } from "./dist/index.js";
import { flagAspect, flagName } from "./dist/names.js";
import { FLAG_ELEMENT_ATTRIBUTES } from "./dist/element.js";
import { manifest, variantOn, variantsOf, LEFT_OUT } from "./dist/manifest.js";
import "./dist/element-define.js";
import { familyEmbedBuilder, FAMILY_EMBED_BUILDER_WORDS } from "./family-embed-builder.js";
import { OWED } from "./embed-credits.js";
// the credit line's element, defined before the builder measures it
import "./kazoku-page-frame.js";
// kazoku-ui's embed panel, the code section the builder fills: defined before the builder mounts.
import "./kazoku-embed-panel.js";
import { bindingCode, FLAG_OPTIONS, HATA_PRODUCT, unknownDate } from "./embed-hata.js";

const codeChoices = [...FLAG_CODES, ...LEFT_OUT.filter(one => one.variants.length > 0).map(one => one.code)];
const needsVariant = settings => settings.date && !settings.variant ? unknownDate({ ...settings, code: settings.code ?? "JP" }) : settings.variant ? !variantsOf(settings.code ?? "JP").some(one => one.id === settings.variant) : !FLAG_CODES.includes(settings.code ?? "JP");
const words = {
  en: {
    ...FAMILY_EMBED_BUILDER_WORDS.en,
    pitch: "Choose a flag, preview it, and copy the code for your page.",
    name: "Hata is Japanese for flag.",
    nameLink: "About the name",
    foot: "The choices are in the link. The flag is drawn in your browser.",
    toGallery: "Flag gallery",
    pageDocs: "Docs", pageApi: "API",
    makerFlag: "A flag",
    makerFlagSays: "A flag at its own proportions or in a frame.",
    copyLink: "Copy a link to this flag",
    missingVariant: "Choose a valid variant id from the gallery panel; a place with no default flag needs an explicit choice.",
    missingDate: "No flag is known for this place on that date. Try another day, or leave the date empty for today's flag.",
    loading: "Preparing the image code…"
  },
  ja: {
    ...FAMILY_EMBED_BUILDER_WORDS.ja,
    pitch: "旗を選んで表示を確認し、ページに埋め込むコードをコピーできます。",
    name: "「旗」は英語のflagに当たります。",
    nameLink: "名前について",
    foot: "選択はリンクに入ります。旗はブラウザで描画されます。",
    toGallery: "旗の一覧",
    pageDocs: "ドキュメント", pageApi: "API（英語）",
    makerFlag: "旗",
    makerFlagSays: "本来の縦横比、または枠に収めた旗です。",
    copyLink: "この旗へのリンクをコピー",
    missingVariant: "一覧のパネルにある別の旗のidを指定してください。既定の旗がない地域では、指定が必要です。",
    missingDate: "この地域のその日付の旗は分かっていません。別の日付を試すか、日付を空にして現在の旗を表示してください。",
    loading: "画像のコードを準備しています…"
  },
};
const row = (id, kind, en, ja, extra = {}) => ({ id, group: "flag", kind, names: { call: id, element: id },
  say: { en: { label: en[0], help: en[1] }, ja: { label: ja[0], help: ja[1] } }, ...extra });
const options = [
  row("code", "choice", ["Flag", "Choose a country or region."], ["旗", "国や地域を選びます。"], { default: "JP", choices: codeChoices, control: "select", choiceLabels: Object.fromEntries(["en", "ja"].map((lang) => [lang, Object.fromEntries(codeChoices.map((code) => [code, `${flagName(code, lang) ?? code} (${code})`]))])) }),
  row("shape", "choice", ["Shape", "Keep its proportions or choose a frame."], ["形", "本来の縦横比、または枠の形を選びます。"], { default: "own", choices: ["own", "4:3", "1:1", "round"] }),
  row("variant", "text", ["Variant (optional)", "Choose a variant id from the flag's gallery panel; empty uses the default."], ["別の旗（任意）", "旗の一覧のパネルにあるidで指定します。空のままなら既定の旗を描きます。"]),
  row("date", "text", ["Date (optional)", "Draw the flag in use on this day, such as 1962-09-29; empty uses the default."], ["日付（任意）", "その日に使われていた旗を描きます。例：1962-09-29。空のままなら既定の旗を描きます。"]),
  row("which", "choice", ["Which flag of the date", "With a date: the legal flag, or the flag in use."], ["その日の旗の種類", "日付を指定したときに、法律上の国旗と実際に使われた旗のどちらを描くか選びます。"], { default: "legal", choices: ["legal", "in-use"] }),
  row("fit", "choice", ["Whole or cropped", "Use the curated frame, the whole flag or a crop."], ["全体か切り抜きか", "旗に合わせた表示・旗の全体・切り抜きから選びます。"], { default: "auto", choices: ["auto", "whole", "crop", "cover", "hoist", "contain"] }),
  row("size", "choice", ["Display size", "Small, medium or large; width overrides it."], ["表示の大きさ", "小・中・大を選びます。幅の指定が優先されます。"], { choices: ["small", "medium", "large"] }),
  row("width", "number", ["Width", "Width in pixels, preserving the flag's proportions."], ["幅", "旗の縦横比を保った幅を、ピクセルで指定します。"], { range: { min: 12, max: 600, step: 4 } }),
  row("lang", "choice", ["Spoken name language", "The language of the name a screen reader reads."], ["読み上げる言語", "スクリーンリーダーが読む地名の言語です。"], { choices: ["en", "ja", "fr", "es", "de", "zh-Hans", "zh-Hant", "ko", "pt", "ar", "ru"] }),
  row("label", "text", ["Spoken name", "An optional name for a screen reader."], ["読み上げる名前", "スクリーンリーダー用の名前です。指定は任意です。"]),
  row("border", "boolean", ["Border", "Show a thin border around the flag."], ["枠線", "旗のまわりに細い線を表示します。"], { default: false }),
  row("shadow", "boolean", ["Shadow", "Show a soft shadow below the flag."], ["影", "旗の下にやわらかい影を表示します。"], { default: false }),
  row("theme", "choice", ["Theme", "Use a light or dark border, or follow the device."], ["配色", "明るい枠線・暗い枠線、または端末の設定に合わせます。"], { default: "auto", choices: ["auto", "light", "dark"] }),
];
for (const option of options.filter((one) => one.kind === "choice")) {
  const original = FLAG_OPTIONS.find((one) => one.id === option.id);
  if (original?.choices) option.choiceLabels = Object.fromEntries(["en", "ja"].map((lang) => [lang, Object.fromEntries(original.choices.map((choice) => [choice.value, choice.label[lang]]))]));
}
options.find((option) => option.id === "size").choiceLabels = { en: { small: "Small", medium: "Medium", large: "Large" }, ja: { small: "小", medium: "中", large: "大" } };
const sizes = { small: 24, medium: 48, large: 96 };
const aspect = (settings) => settings.shape === "4:3" ? 4 / 3 : settings.shape === "round" || settings.shape === "1:1" ? 1 : (() => { const variant = settings.variant || (settings.date && !unknownDate({ ...settings, code: settings.code ?? "JP" }) ? variantOn(settings.code ?? "JP", settings.date, { role: settings.which === "in-use" ? "in-use" : "legal" })?.id : ""); const drawing = variantsOf(settings.code ?? "JP").find(one => one.id === variant)?.drawing; return drawing ? drawing.width / drawing.height : flagAspect(settings.code ?? "JP") ?? 1.5; })();
const width = (settings) => Number(settings.width) > 0 ? Number(settings.width) : (sizes[settings.size] ?? 48) * aspect(settings);
// A drawing whose licence asks for credit (CC BY) shows a credit line in its frame, under the flag: the frame is taller
// by the line's height, measured here at the frame's width and in its language, as the embed page draws it (the same
// element, its own font and words, as in the frame).
const creditHeight = (settings) => {
  const owed = OWED[`${(settings.code ?? "JP").toUpperCase()}|${settings.variant ?? ""}`];
  if (owed === undefined) return 0;
  const probe = document.createElement("kazoku-page-credits");
  // in the language the frame will show: the code's address names the language chosen here, else this page's (an empty choice is the page's too)
  for (const [name, value] of [["embed", ""], ["lang", settings.lang || page.lang]]) probe.setAttribute(name, value);
  probe.credits = owed;
  probe.style.cssText = `position:absolute;visibility:hidden;left:0;top:0;display:block;width:${Math.ceil(width(settings))}px`;
  document.body.append(probe);
  const height = Math.ceil(probe.getBoundingClientRect().height);
  probe.remove();
  return height;
};
const legacy = (settings) => ({ code: "JP", shape: "own", lang: document.documentElement.lang, label: "", theme: "auto", ...settings, size: width(settings) / aspect(settings) });
let context = {};
let epoch = 0;
let mounted;
const page = globalThis.familyLanguage({ id: "hata", words, onChange: () => { docsLink(); mounted?.draw(); } });
const builder = familyEmbedBuilder({ id: "hata", packageName: "@johnmorrisdotca/hata", major: VERSION.split(".")[0], site: "https://johnmorrisdotca.github.io/hata/", title: "Hata · a flag", titleJa: "旗の埋め込み", options,
  groups: { flag: { en: "The flag", ja: "旗の設定" } },
  // the drawing shown: the chosen variant's own, else the flag's; its author, its licence (linked to its address where it
  // has one) and where it is from (linked to the drawing's page), in kazoku-ui's credit pieces
  credits: ({ settings, lang }) => {
    const { code, variant } = legacy(settings);
    const drawing = (variant ? variantsOf(code).find((one) => one.id === variant)?.drawing : undefined) ?? manifest(code);
    if (!drawing) return "";
    const by = drawing.author;
    const licence = drawing.licence.url ? { text: drawing.licence.name, href: drawing.licence.url } : drawing.licence.name;
    let source = drawing.source;
    if (drawing.source === "commons") source = "Wikimedia Commons";
    if (drawing.source === "drawn") source = lang === "ja" ? "公式仕様" : "Official specification";
    const from = { text: source, href: drawing.page };
    return lang === "ja" ? [`旗の図：${by ? `${by}、` : ""}`, licence, "（", from, "）"] : [`Flag drawing: ${by ? `${by}, ` : ""}`, licence, " (", from, ")"];
  },
  unit: (option) => option.id === "width" ? "px" : "",
  leftOut: {
    "element.loading": "The preview is eager; iframe snippets use lazy loading.",
    "element.rounded": "A look of the element alone, off by default: the image, the iframe and the typed components draw the flag as it is, so the builder does not write it. Add the attribute by hand (guides, Optional looks).",
    "element.gloss": "A look of the element alone, off by default: the image, the iframe and the typed components draw the flag as it is, so the builder does not write it. Add the attribute by hand (guides, Optional looks).",
    "element.wave": "A look of the element alone, off by default and still under reduced motion: the image, the iframe and the typed components draw the flag as it is, so the builder does not write it. Add the attribute by hand (guides, Optional looks).",
    "element.allow-restricted": "A flag the law restricts (Germany's of 1935 to 1945) is asked for in code, for history and education, never by a builder (docs/decisions.md, Restricted flags).",
  },
  makers: { flag: { names: "call", element: "element", tag: "hata-flag", embed: "embed/", description: "makerFlagSays", required: ["code"], width: (settings) => Math.ceil(width(settings)) + 8, height: (settings) => Math.ceil(width(settings) / aspect(settings)) + 8 + creditHeight(settings),
    formats: ["element", "img", "data", "iframe", "module", "react", "vue", "svelte", "angular", "html", "url"] } },
  formats: { ...familyEmbedBuilder({ packageName: "@example/embed", major: 1, site: "https://example.test/", makers: {} }).formats,
    img: HATA_PRODUCT.writers.img, data: HATA_PRODUCT.writers.data },
  code: ({ maker, format, attrs, settings }) => {
    if (needsVariant(settings)) return null;
    if (format === "react" || format === "vue" || format === "svelte") return bindingCode(format, attrs);
    if ((format === "iframe" || format === "url") && settings.lang === undefined) return builder.codeFor(maker, format, options, { ...settings, lang: page.lang });
    if (format === "data" && !context.uri) return null;
    return HATA_PRODUCT.writers[format]?.write(legacy(settings), attrs, context);
  },
});
builder.validateCoverage({ element: FLAG_ELEMENT_ATTRIBUTES });
mounted = builder.mount({ words, language: () => page, initial: { flag: { size: "medium", lang: page.lang } }, renderPreview: ({ stage, settings, attrs, note, say }) => {
  const current = ++epoch;
  if (needsVariant(settings)) { note.textContent = say(settings.date && !settings.variant ? "missingDate" : "missingVariant"); return { destroy() { epoch += 1; } }; }
  const values = legacy(settings);
  context = { framing: manifest(values.code)?.framings[values.shape] ?? null };
  const element = document.createElement("hata-flag");
  element.setAttribute("loading", "eager");
  for (const [name, value] of attrs) element.setAttribute(name, value);
  stage.append(element);
  note.textContent = say("loading");
  HATA_PRODUCT.context(values).then((made) => {
    if (current !== epoch) return;
    context = made;
    note.textContent = "";
    mounted.refreshCode();
  }).catch(() => { if (current === epoch) note.textContent = ""; });
  return { destroy() { epoch += 1; element.remove(); } };
} });

function docsLink() {
  document.querySelector('[data-say="pageDocs"]')?.setAttribute("href", page.lang === "ja" ? "docs/ja/index.html" : "docs/index.html");
  // the panel's docs link, the embed guide in the page's language
  document.getElementById("bld-embed")?.setAttribute("docs-href", page.lang === "ja" ? "docs/ja/guides/embed-in-an-iframe.html" : "docs/guides/embed-in-an-iframe.html");
}
docsLink();
