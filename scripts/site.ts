// Builds the static demo for GitHub Pages into ./site: the page, written here from the family's shared header and
// footer, with the family's stylesheet, Hata's own, the page's script, its words, the names of the places (from
// Kuni, at build time, so the page needs no network and no Kuni of its own) and the built package beside it.
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { FAMILY_EMBED_BUILDER_WORDS, FAMILY_SCRIPT, familyEmbedBuilder, familyFooter, familyUnreviewed, familyHead as sharedHead, familyHeader as sharedHeader, withFamilyTabs } from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml, pageHeaderHtml, pageTitle } from "@johnmorrisdotca/kazoku-ui/page-frame";

import { continentName, country, subregionName } from "@johnmorrisdotca/kuni";
import { capitalsOf } from "@johnmorrisdotca/kuni/capitals";
import { subdivision, subdivisions } from "@johnmorrisdotca/kuni/subdivisions";
import { build } from "esbuild";
import type { DrawnRecord } from "../src/drawn.ts";
import type { Variant } from "../src/manifest.types.ts";
import { API_CSS, apiBody, apiPage } from "./api.ts";
// The former countries and teams of sport are Hata's own list, not Kuni's (which knows the countries of today).
import { HISTORICAL, RESERVED } from "./data-config.ts";
import type { FamilyHead, FamilyHeader } from "./family-header.types.ts";
import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

const familyHead = sharedHead as FamilyHead;
const familyHeader = sharedHeader as FamilyHeader;

const id = "hata";
const { FLAG_CODES } = await import(new URL("../dist/index.js", import.meta.url).href) as typeof import("../src/index.ts");
const { LEFT_OUT, MANIFEST, RESTRICTED } = await import(new URL("../dist/manifest.js", import.meta.url).href) as typeof import("../src/manifest.ts");

// A flag on a pole, in the family's green.
const ICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='20' fill='%232f5d4a'/%3E%3Cpath d='M28 84V16' stroke='%23f3efe4' stroke-width='6' stroke-linecap='round'/%3E%3Cpath d='M31 20h44l-9 14 9 14H31z' fill='%23f3efe4'/%3E%3Ccircle cx='50' cy='34' r='6' fill='%23b5452c'/%3E%3C/svg%3E";

// The names of every place, in English and Japanese, and each country's continent: what the gallery searches and
// the quiz asks. Written into the site as a module.
const names: Record<string, { en: string; ja: string; reading: string | null; short?: string | null; shortJa?: string | null; continent?: string; subregion?: string; reserved?: boolean; capital?: { en: string; ja: string }; aliases?: string[] }> = {};
const subregions: Record<string, { en: string | null; ja: string | null }> = {};
for (const code of [...FLAG_CODES, ...LEFT_OUT.map((one) => one.code)]) {
  if (HISTORICAL[code] !== undefined) {
    names[code] = { en: HISTORICAL[code].en, ja: HISTORICAL[code].ja, reading: null };
  } else if (RESERVED[code] !== undefined) {
    names[code] = { en: RESERVED[code].en, ja: RESERVED[code].ja, reading: null, reserved: true };
  } else if (code.length === 2) {
    const one = country(code)!;
    names[code] = { en: one.name.en, ja: one.name.ja, short: one.shortName?.en ?? null, shortJa: one.shortName?.ja ?? null, reading: one.reading ?? null, continent: one.continent, subregion: one.subregion };
    if (one.subregion) subregions[one.subregion] = { en: subregionName(one.subregion, "en"), ja: subregionName(one.subregion, "ja") };
    names[code].aliases = [...(one.aliases ?? []), ...(one.name.local ? [one.name.local] : [])];
    if (one.capital && capitalsOf(code) === null) names[code].capital = one.capital;
  } else {
    const one = subdivision(code)!;
    names[code] = { en: one.name.en, ja: one.name.ja ?? one.name.en, reading: one.reading ?? null };
    names[code].aliases = [...(one.aliases ?? [])];
  }
}
const continents = Object.fromEntries((["AF", "AN", "AS", "EU", "NA", "OC", "SA"] as const).map((code) => [code, { en: continentName(code, "en"), ja: continentName(code, "ja") }]));
// Chizu draws departments in France and councils in the UK. Some of the councils have since merged.
const departments = Object.fromEntries(subdivisions("FR", { level: 2 })!.map((one) => [one.code, one.parent]));
const britishCountries = Object.fromEntries(subdivisions("GB")!.map((one) => [one.name.en, one.code]));

const escapeMarkup = (text: unknown) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const row = (help: readonly [string, string], content: string, extra = "") => `<div class="fam-row"${extra} data-help-en="${escapeMarkup(help[0])}" data-help-ja="${escapeMarkup(help[1])}">${content}</div>`;
const seg = (name: string, say: string, options: readonly (readonly [string, string])[], help: readonly [string, string]) => `<div class="fam-seg" role="group" id="${name}" data-testid="${name}" data-say-label="${say}" data-help-en="${escapeMarkup(help[0])}" data-help-ja="${escapeMarkup(help[1])}">${options.map(([value, key]) => `<button type="button" data-value="${value}" data-say="${key}"></button>`).join("")}</div>`;

const uses = [
  `import japan from "@johnmorrisdotca/hata/flags/jp";  // one flag, one module`,
  `import { flag } from "@johnmorrisdotca/hata/load";`,
  `await flag("JP-13")  // Tokyo's flag, loaded when asked`,
  `await flag("ca", { shape: "round", label: "Canada" })`,
  `frame(svg, { shape: "4:3", fit: "contain" })  // never stretched`,
  `flagUrl("US-TX")  // ".../dist/svg/us-tx.svg" on jsDelivr`,
  `toDataUri(svg)  // for an <img src>`,
  `<hata-flag code="DE-BY" shape="round" size="48"></hata-flag>`,
  `manifest("YE")?.source  // "country-flag-icons"`,
];

const gallery = `<div class="fam-panels" id="gallery-panel" data-testid="gallery-panel">
        <div class="fam-panel">
          <p class="blurb" data-say="gallery_blurb"></p>
          <div class="framebar" id="framebar" data-testid="framebar">
            ${seg("shape", "shape", [["flag", "shape_flag"], ["4:3", "shape_43"], ["1:1", "shape_11"], ["round", "shape_round"]], ["See every flag at its own proportions, or framed at 4:3, square or round as the package frames it: never stretched, cropped only where a crop keeps every colour, and drawn again for the shape where flag-icons has done so.", "旗を本来の縦横比のまま、またはこのパッケージと同じ方法で4:3・正方形・円形の枠に収めて表示します。引き伸ばさず、切り抜くのはどの色も残る場合だけで、flag-iconsがその形用に描いた図があればそれを使います。"])}
            <button type="button" class="fam-button" id="play" data-testid="play" aria-pressed="false" data-tip-en="Play the frames: the flags go from their own proportions to 4:3, square and round, and round again, while you search and filter. Choosing a shape stops it." data-tip-ja="枠を順に切り替えます。旗が本来の縦横比から4:3、正方形、円形へと変わり、また元に戻ります。検索や絞り込みをしている間も続きます。形を選ぶと止まります。"></button>
            <button type="button" class="fam-button filters-toggle" id="more-filters" data-testid="more-filters" data-say="more_filters" aria-expanded="false"></button>
            ${seg("fit", "fit", [["auto", "fit_auto"], ["whole", "fit_whole"], ["crop", "fit_crop"]], ["How a 4:3, square or round frame shows a flag: the best for the flag (a crop where one keeps it true, else the whole flag), always the whole flag, or a crop kept at the side chosen for it, such as the United States' stars and stripes rather than its middle stripes.", "4:3・正方形・円形の枠での旗の見せ方を選びます。旗に合わせた最適な表示（正しく表せる切り抜きがあれば切り抜き、なければ全体）、常に旗の全体、または旗ごとに選んだ側を残した切り抜き（アメリカなら、中央の縞ではなく星のある側）です。"]).replace('<div class="fam-seg"', '<div class="fam-seg" hidden')}
          </div>
          <div class="filters">
            ${row(["Type a place's name in English or Japanese, or its code (JP-13, CA-ON, US-TX).", "地名（英語でも日本語でも）か、コード（JP-13、CA-ON、US-TX）を入力します。"], `<label class="fam-label" for="search" data-say="search"></label><input id="search" class="fam-field" data-testid="search" type="search" spellcheck="false" autocomplete="off" autocapitalize="off" data-say-placeholder="search_hint" />`)}
            ${row(["Show every flag, or only the countries, or one country's regions: Japan's prefectures, Canada's provinces, the American states, Australia's states, the United Kingdom's four countries, Germany's states, France's regions, Switzerland's cantons, Austria's states, Brazil's states, Spain's autonomous communities, Italy's regions, the Netherlands' provinces, Portugal's autonomous regions, Pakistan's provinces, Ethiopia's regions or the former countries (the Soviet Union, East and West Germany, Yugoslavia and more).", "すべての旗を表示するか、国だけ、または一つの国の地域だけに絞り込みます。日本の都道府県、カナダの州と準州、アメリカの州、オーストラリアの州と準州、イギリスの4つの構成国、ドイツの州、フランスの地域圏、スイスの州、オーストリアの州、ブラジルの州、スペインの自治州、イタリアの州、オランダの州、ポルトガルの自治州、パキスタンの州、エチオピアの州、旧国（ソビエト連邦、東西ドイツ、ユーゴスラビアなど）から選べます。"], `<label class="fam-label" for="set" data-say="set"></label><select id="set" class="fam-field" data-testid="set"></select>`)}
            ${row(["Narrow the countries to one continent.", "国を大陸で絞り込みます。"], `<label class="fam-label" for="region" data-say="region"></label><select id="region" class="fam-field" data-testid="region"></select>`, ` id="region-row"`)}
            ${row(["Choose a kind of flag. Open a place to see its other flags.", "旗の種類を選びます。地域を開くと、ほかの旗も見られます。"], `<label class="fam-label" for="flag-kind" data-say="flag_kind"></label><select id="flag-kind" class="fam-field" data-testid="flag-kind"></select>`, " data-extra")}
          </div>
          <div class="gallery-chips" data-extra role="group" data-say-label="features">
            <span class="fam-label" data-say="features"></span>
            <div class="chip-row" id="features"></div>
          </div>
          <div class="gallery-chips" data-extra role="group" data-say-label="colours">
            <span class="fam-label" data-say="colours"></span>
            <div class="chip-row" id="colours"></div>
            <button type="button" class="fam-button" id="only" data-testid="only" data-say="only_colours" aria-pressed="false"></button>
          </div>
          <div class="tools">
            <p class="count" id="count" data-testid="count" aria-live="polite"></p>
            <div class="fam-actions">
              <button type="button" class="fam-button" id="download-list" data-testid="download-list" data-say="download_list" data-tip-en="A text file listing the flags shown: code, English name, Japanese name, source and licence." data-tip-ja="表示中の旗の一覧（コード、英語名、日本語名、出典、ライセンス）をテキストファイルで保存します。"></button>
              <button type="button" class="fam-button" id="download-list-md" data-testid="download-list-md" data-say="download_list_md" data-tip-en="The flags shown as a Markdown table, for a README or a note: code, English name, Japanese name, source and licence." data-tip-ja="表示中の旗の一覧（コード、英語名、日本語名、出典、ライセンス）をREADMEやメモ用のMarkdownの表で保存します。"></button>
              <button type="button" class="fam-button" id="download-list-sql" data-testid="download-list-sql" data-say="download_list_sql" data-tip-en="The flags shown as SQL, a table named flags to load into a database: code, English name, Japanese name, source, licence and file." data-tip-ja="表示中の旗の一覧を、データベースに読み込めるflagsテーブルのSQLで保存します（コード、英語名、日本語名、出典、ライセンス、ファイル）。"></button>
              <button type="button" class="fam-button" id="download-manifest" data-testid="download-manifest" data-say="download_manifest" data-tip-en="The whole manifest as JSON: every flag's source, licence, author and size, and the codes with no flag." data-tip-ja="マニフェスト全体をJSONで保存します。各旗の出典・ライセンス・作者・サイズと、旗のないコードが含まれます。"></button>
            </div>
          </div>
          <ul class="grid" id="grid" data-testid="grid" data-shape="flag"></ul>
          <p class="fam-empty" id="empty" data-testid="empty" hidden data-say="empty"></p>
          <details class="fam-fold left-out" data-testid="left-out">
            <summary data-say="left_out_title"></summary>
            <p class="fam-fine" data-say="left_out_blurb"></p>
            <ul id="left-out-list"></ul>
          </details>
        </div>
      </div>`;

const quiz = `<div class="fam-panels" id="quiz-panel" data-testid="quiz-panel">
        <div class="fam-panel">
          <div class="quiz-settings">
            ${row(["Choose a game. Press 1 to 4 to pick an answer.", "遊び方を選びます。1～4のキーで答えを選べます。"], `<label class="fam-label" for="kind" data-say="kind"></label><select id="kind" class="fam-field" data-testid="kind"></select>`)}
            ${row(["Choose the places for this game.", "出題する国や地域を選びます。"], `<label class="fam-label" for="mode" data-say="mode"></label><select id="mode" class="fam-field" data-testid="mode"></select>`, ' id="quiz-mode"')}
            <a id="map-quiz" href="https://johnmorrisdotca.github.io/chizu/?map=world&amp;mode=quiz" data-say="map_quiz"></a>
          </div>
          ${row(["The same game, word for word, comes from the same seed: share the link and a friend gets your flags in your order.", "同じシードからは同じ問題が出ます。リンクを共有すると、友だちにも同じ問題が同じ順で出ます。"], `<span class="fam-label" data-say="seed"></span><code class="fam-code" id="seed" data-testid="seed"></code><button type="button" class="fam-button" id="new-game" data-testid="new-game" data-say="new_game"></button><button type="button" class="fam-button" id="daily" data-testid="daily" data-say="daily"></button><button type="button" class="fam-button" id="share" data-testid="share" data-say="share"></button>`)}
          <div id="match" hidden>
            <div class="fam-row">
              <button type="button" class="fam-button" id="match-options" aria-expanded="false" aria-controls="match-settings" data-say="options"></button>
              <button type="button" class="fam-button" id="match-full" data-say="fullscreen"></button>
              <button type="button" class="fam-button" id="match-sound" aria-pressed="false" data-say="sound"></button>
            </div>
            <div id="match-settings" hidden>
              ${["players", "pair", "board", "level", "cards", "speed", "theme"].map((key) => `<label><span data-say="${key}"></span><select class="fam-field" id="match-${key}"></select></label>`).join("")}
              ${["clock", "moves", "mistakes"].map((key) => `<label><input type="checkbox" id="match-${key}" checked /> <span data-say="${key}"></span></label>`).join("")}
              <button class="fam-button" id="match-play" type="button" data-say="play"></button>
            </div>
            <div class="fam-felt" id="match-table">
              <div id="match-stats">
                ${["clock", "moves", "mistakes", "record"].map((key) => `<span><span data-say="${key}"></span> <b id="match-${key}-value"></b></span>`).join("")}
              </div>
              <p id="match-status" aria-live="polite"></p>
              <div id="match-grid"></div>
            </div>
          </div>
          <div class="scores" id="scores" data-testid="scores">
            <div class="fam-card"><b id="score" data-testid="score">0</b><span data-say="score"></span></div>
            <div class="fam-card"><b id="streak" data-testid="streak">0</b><span data-say="streak"></span></div>
            <div class="fam-card"><b id="best" data-testid="best">0</b><span id="best-label" data-say="best"></span></div>
          </div>
          <div class="fam-felt stage" id="stage" data-testid="stage">
            <p class="fam-hint" id="progress" data-testid="progress"></p>
            <div class="question"><img id="question" data-testid="question" alt="" /></div>
            <p class="prompt" id="prompt" data-testid="prompt" hidden></p>
            <div id="swatches" hidden></div>
            <div class="choices" id="choices" data-testid="choices" role="group" aria-label=""></div>
            <form class="typed" id="typed" data-testid="typed" hidden>
              <label class="fam-hint" for="typed-input" id="typed-label" data-say="typed_label"></label>
              <input id="typed-input" class="fam-field" data-testid="typed-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-say-placeholder="typed_placeholder" />
              <button type="submit" class="fam-button" id="typed-check" data-testid="typed-check" data-say="check"></button>
            </form>
            <p class="fam-hint" id="verdict" data-testid="verdict" aria-live="polite"></p>
            <div class="fam-actions next"><button type="button" class="fam-button" id="next" data-testid="next" data-primary="true" data-say="next" hidden></button></div>
          </div>
          <p class="fam-fine" id="shared" data-testid="shared" aria-live="polite"></p>
        </div>
      </div>`;

const worldMap = `<div class="fam-panels" id="map-panel" data-testid="map-panel">
        <div class="fam-panel">
          <p class="blurb" data-say="map_blurb"></p>
          <div class="map-chips" id="map-chips" data-testid="map-chips" role="group" data-say-label="map_continents"></div>
          <div class="map-subregions">
            <label class="fam-label" for="map-subregion" data-say="map_subregion"></label>
            <select class="fam-field" id="map-subregion" data-testid="map-subregion"></select>
          </div>
          <div class="map-view" id="map-view" data-testid="map-view"></div>
          <p class="map-caption" aria-live="polite"><img id="map-flag" data-testid="map-flag" alt="" hidden /><span id="map-name" data-testid="map-name"></span></p>
          <div class="map-regions" id="map-regions" data-testid="map-regions" role="group" data-say-label="map_regions"></div>
        </div>
      </div>`;

const dialog = `<dialog id="detail" class="detail" data-testid="detail" aria-labelledby="detail-title">
      <form method="dialog" class="detail-close"><button type="submit" class="fam-button" data-testid="close" data-say="close"></button></form>
      <h2 id="detail-title" data-testid="detail-title"></h2>
      <p class="detail-other" id="detail-other" data-testid="detail-other"></p>
      <button type="button" class="fam-button" id="detail-regions" data-testid="detail-regions" hidden></button>
      <p class="disputed-note" id="disputed-note" data-testid="disputed-note" data-say="disputed_note" hidden></p>
      <div class="variants" id="variants" data-testid="variants" hidden>
        <p class="fam-fine" data-say="variants_title"></p>
        <div class="fam-seg" role="group" id="variant-switch" data-testid="variant-switch" data-say-label="variants_title"></div>
        <div class="variant-date" id="variant-date-row" data-testid="variant-date-row" hidden>
          <label class="fam-label" for="variant-date" data-say="variant_date_label"></label>
          <input type="date" id="variant-date" class="fam-field" data-testid="variant-date" />
          <span class="fam-fine" id="variant-date-note" data-testid="variant-date-note" aria-live="polite"></span>
        </div>
        <p class="variant-why" id="variant-why" data-testid="variant-why"></p>
      </div>
      <div class="detail-flag"><img id="detail-flag" data-testid="detail-flag" alt="" /></div>
      <div class="frames" id="frames" data-testid="frames"></div>
      <dl class="facts" id="facts" data-testid="facts"></dl>
      <h3 data-say="copy_title"></h3>
      <div class="copies" id="copies" data-testid="copies"></div>
      <h3 data-say="embed_title"></h3>
      <p class="fam-fine" data-say="embed_blurb"></p>
      <div class="embed" id="embed" data-testid="embed"></div>
      <h3 data-say="download_title"></h3>
      <div class="fam-actions downloads">
        <button type="button" class="fam-button" id="download-svg" data-testid="download-svg" data-say="download_svg"></button>
        <span class="png"><label class="fam-sr" for="png-size" data-say="png_size"></label><select id="png-size" class="fam-field" data-testid="png-size">${[64, 128, 256, 512, 1024, 2048].map((size) => `<option value="${size}"${size === 512 ? " selected" : ""}>${size} px</option>`).join("")}</select><button type="button" class="fam-button" id="download-png" data-testid="download-png" data-say="download_png"></button></span>
        <button type="button" class="fam-button" id="download-json" data-testid="download-json" data-say="download_json"></button>
      </div>
      <p class="fam-fine" id="copied" data-testid="copied" aria-live="polite"></p>
    </dialog>`;

// The page is demo/index.html; each <!-- family:key --> in it is replaced by the text below.
// The family's page frame on each page (kazoku-ui's page-frame): one line saying what the page is, with a way home, and the
// flags' credit line above the footer. One table of words per page makes the header line, the built <title> and the
// title the header keeps in the reader's language, so they cannot disagree.
const NOTICE = "https://github.com/johnmorrisdotca/hata/blob/main/NOTICE.md";
const INDEX_DESCRIPTION =
  "Every country's flag, and the regions of Japan, Canada, the United States, Australia, the United Kingdom, Germany, France, Switzerland, Austria, Brazil, Spain, Italy, the Netherlands, Portugal, Pakistan and Ethiopia, as optimised SVG keyed by ISO 3166 code, with each flag's source and licence. Search, embed anywhere, download as SVG or PNG, and play the flag quiz. Free and open source.";
const BUILDER_DESCRIPTION = "Choose a flag, preview it and copy its embed code.";
const CODES_DESCRIPTION = "Every code the package knows, with its English and Japanese names and a link to its flag, searchable by code or name: the countries, the regions, the former countries and the codes with no flag.";
const HISTORIC_DESCRIPTION = "Every country and all of its flags in date order: the earlier flags of countries that still exist and of former countries, each with its years, status and source.";
const FRAME_TEXTS: Record<string, Parameters<typeof pageHeaderHtml>[0]> = {
  "index.html": {
    en: { name: "Hata 旗", what: "flags of countries and regions", description: INDEX_DESCRIPTION },
    ja: { name: "旗 Hata", what: "国と地域の旗", description: "国の旗と、日本、カナダ、アメリカ、オーストラリア、イギリス、ドイツ、フランス、スイス、オーストリア、ブラジル、スペイン、イタリア、オランダ、ポルトガル、パキスタン、エチオピアの地域の旗を、本来の縦横比のSVGで見られます。旗を選ぶと、出どころ、ライセンス、埋め込みのコード、ダウンロードが見られ、クイズもできます。" },
  },
  "builder.html": {
    en: { name: "Hata 旗", what: "embed builder", description: BUILDER_DESCRIPTION },
    ja: { name: "旗 Hata", what: "埋め込みを作る", description: "旗を選んでプレビューを確かめ、埋め込みのコードをコピーできます。" },
  },
  "codes.html": {
    en: { name: "Hata 旗", what: "every code", description: CODES_DESCRIPTION },
    ja: { name: "旗 Hata", what: "コード一覧", description: "パッケージが扱うすべてのコードを、英語と日本語の名前と旗へのリンクとともに並べ、コードか名前で探せます。国、地域、かつての国、旗のないコードを含みます。" },
  },
  "historic.html": {
    en: { name: "Hata 旗", what: "historic flags", description: HISTORIC_DESCRIPTION },
    ja: { name: "旗 Hata", what: "歴代の旗", description: "どの国のどの旗も、年代順に見られます。今もある国の以前の旗と、かつての国の旗に、使われた年、位置づけ、出典を添えています。" },
  },
};
const CREDITS = {
  en: "Flag drawings from Wikimedia Commons and the flag-icons and country-flag-icons sets, each under its own licence; a flag's own author and licence are with it.",
  ja: "旗の図はWikimedia Commonsと、flag-iconsとcountry-flag-iconsのセットのもので、それぞれのライセンスに従います。旗ごとの作者とライセンスは、その旗といっしょに示します。",
};
const FRAME_CREDITS = pageCreditsHtml(CREDITS, { href: NOTICE });
const cards = process.env.FAMILY_CARDS;
const footer = familyFooter({ id, credits: CREDITS.en, creditsJa: CREDITS.ja, creditsHref: NOTICE, cards });
/** A page's <!--frame:header--> and <!--frame:credits--> filled with its frame. */
const framed = (html: string, file: string) => html.replace("<!--frame:header-->", pageHeaderHtml(FRAME_TEXTS[file], { meta: true })).replace("<!--frame:credits-->", FRAME_CREDITS);

const pageParts = {
  head: familyHead({
    id,
    title: pageTitle(FRAME_TEXTS["index.html"].en),
    description: INDEX_DESCRIPTION,
    ogTitle: "Hata旗 — Country and region flags as SVG",
    ogDescription: `${FLAG_CODES.length} flags at their true proportions, from Wikimedia Commons and MIT flag sets, with provenance for each, an element to embed one anywhere, and a flag quiz in English and Japanese.`,
  }),
  thumbnail: thumbnailHead(JSON.parse(readFileSync("package.json", "utf8")), { alt: "Hata: the flags of Japan, Canada, Switzerland, Nepal, Texas, Tokyo and more, drawn as SVG at their true proportions." }),
  icon: ICON,
  header: familyHeader({ id, links: [{ href: "docs/index.html", say: "pageDocs" }, { href: "api.html", say: "pageApi" }] }),
  gallery,
  quiz,
  map: worldMap,
  unreviewed: familyUnreviewed({ id }),
  uses: uses.map((line) => `<li><code>${escapeMarkup(line)}</code></li>`).join("\n          "),
  footer,
  dialog,
  script: `<script>${FAMILY_SCRIPT}</script>\n    <script type="module" src="kazoku-parts.js"></script>`,
};
const page = withFamilyTabs(readFileSync("demo/index.html", "utf8").replace(/<!-- ?family:([A-Za-z]+) ?-->/g, (whole, key: keyof typeof pageParts) => pageParts[key] ?? whole), {
  id,
  own: [{ id: "map", en: "Map", ja: "地図" }],
  api: "api.html",
  cards,
});

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
cpSync("demo", "site", { recursive: true });
// The page imports the ESM build and shows the SVG files; the type declarations are left out.
cpSync("dist", "site/dist", { recursive: true, filter: (source) => !/\.d\.ts$/.test(source) });
writeFileSync("site/names.js", `// Made by scripts/site.ts from Kuni ${JSON.parse((await import("node:fs")).readFileSync("node_modules/@johnmorrisdotca/kuni/package.json", "utf8")).version}: every place's names, and the continents.\nexport const NAMES = ${JSON.stringify(names)};\nexport const CONTINENTS = ${JSON.stringify(continents)};\n`);
writeFileSync("site/index.html", page);
writeFileSync("site/map-groups.js", `export const SUBREGIONS = ${JSON.stringify(subregions)};\nexport const DEPARTMENTS = ${JSON.stringify(departments)};\nexport const BRITISH_COUNTRIES = ${JSON.stringify(britishCountries)};\n`);
await build({
  stdin: { contents: 'export { fold } from "@johnmorrisdotca/kuni";', resolveDir: process.cwd() },
  outfile: "site/quiz-fold.js",
  bundle: true,
  format: "esm",
  minify: true,
  logLevel: "silent",
});
// The family's card, dark card and icon, at <site>/thumbnail.png, thumbnail-dark.png and icon.png.
publishThumbnails(".", "site");
// The family header's language picker and theme switch, as one small module for every page of the site (the demo, the builder, the API reference and the docs).
await build({
  stdin: { contents: 'import "@johnmorrisdotca/kazoku-ui/language-picker/define";\nimport "@johnmorrisdotca/kazoku-ui/theme-switch/define";\nimport "@johnmorrisdotca/kazoku-ui/menu/define";\nimport "@johnmorrisdotca/kazoku-ui/page-frame/define";\n', resolveDir: process.cwd() },
  outfile: "site/kazoku-parts.js",
  bundle: true,
  format: "esm",
  minify: true,
  logLevel: "silent",
});
// kazoku-ui's embed panel, for the builder's code section only.
await build({
  stdin: { contents: 'import "@johnmorrisdotca/kazoku-ui/embed-panel/define";\n', resolveDir: process.cwd() },
  outfile: "site/kazoku-embed-panel.js",
  bundle: true,
  format: "esm",
  minify: true,
  logLevel: "silent",
});
// The map tab: chizu's world and the divisions of the countries Hata has first-level flags for, as one bundle with a chunk for each country.
await build({
  entryPoints: ["demo/chizu-entry.js"],
  outdir: "site/chizu",
  entryNames: "map",
  bundle: true,
  splitting: true,
  format: "esm",
  minify: true,
  logLevel: "silent",
});
// The API reference, made from the source: every export of every entry point, and a word on the flags' own entries.
const api = apiBody();
api.html = `<section class="api-entry" id="flags-"><h2><code>@johnmorrisdotca/hata/flags/&lt;code&gt;</code></h2>
        <p>One module for each of the ${FLAG_CODES.length} flags, named by its code in lower case: <code>/flags/jp</code>, <code>/flags/jp-13</code>, <code>/flags/ca-on</code>, <code>/flags/us-tx</code>. Each exports the flag's SVG string as its default export and as <code>svg</code>, and its types carry a doc comment naming the place, its size, its proportions and its source. The same SVG is a file at <code>@johnmorrisdotca/hata/svg/&lt;code&gt;.svg</code>, and every flag's record is in <code>@johnmorrisdotca/hata/manifest.json</code>.</p>
        <pre>import japan from "@johnmorrisdotca/hata/flags/jp";
import { svg as tokyo } from "@johnmorrisdotca/hata/flags/jp-13";</pre>
      </section>\n${api.html}`;
writeFileSync("site/api.css", API_CSS);
writeFileSync("site/api.html", apiPage({ id, name: "Hata", icon: ICON, footer, api }));
console.log("site/ is ready: serve it, or let the Pages workflow publish it.");

// The embed pages' credit line, owed only where a flag's drawing is under a licence that asks for credit (CC BY), in
// kazoku-ui's credit pieces: the licence linked to its address (CC BY 2.5, section 4(a)) and the source linked to the
// drawing's Commons page, which names its author in full. The builder measures the line at the frame's width. A flag that owes none keeps its frame its own size and loads
// nothing more. Keyed by "CODE|variant" ("|" alone for the flag's default drawing).
const owed: Record<string, ReturnType<typeof credit>> = {};
const credit = (drawing: Pick<Variant["drawing"], "licence" | "page">) => {
    const licence = drawing.licence.url ? { text: drawing.licence.name, href: drawing.licence.url } : drawing.licence.name;
    const source = { text: "Wikimedia Commons", href: drawing.page };
    return { en: ["Flag: ", licence, ", ", source], ja: ["旗：", licence, "、", source] };
};
for (const record of MANIFEST) {
  if (record.attributionRequired) owed[`${record.code}|`] = credit(record);
  for (const variant of record.variants) if (variant.drawing.attributionRequired) owed[`${record.code}|${variant.id}`] = credit(variant.drawing);
}
for (const place of LEFT_OUT)
  for (const variant of place.variants ?? []) if (variant.drawing.attributionRequired) owed[`${place.code}|${variant.id}`] = credit(variant.drawing);
writeFileSync("site/embed-credits.js", `// Made by scripts/site.ts from the manifest: the credit each embed owes, by "CODE|variant".\nexport const OWED = ${JSON.stringify(owed)};\n`);
await build({
  stdin: { contents: 'import "@johnmorrisdotca/kazoku-ui/page-frame/define";\n', resolveDir: process.cwd() },
  outfile: "site/kazoku-page-frame.js",
  bundle: true,
  format: "esm",
  minify: true,
  logLevel: "silent",
});

writeFileSync("site/family-embed-builder.js", `export const FAMILY_EMBED_BUILDER_WORDS = ${JSON.stringify(FAMILY_EMBED_BUILDER_WORDS)};\nexport ${familyEmbedBuilder.toString()};\n`);
writeFileSync("site/embed-builder.js", readFileSync("demo/embed-builder.js", "utf8").replace('from "@johnmorrisdotca/kazoku-ui/family-template"', 'from "./family-embed-builder.js"'));

const builderWords = {
  "head": familyHead({ id, title: pageTitle(FRAME_TEXTS["builder.html"].en), description: BUILDER_DESCRIPTION }),
  "builderHeader": familyHeader({ id, links: [{ href: "./", say: "toGallery" }, { href: "docs/index.html", say: "pageDocs" }, { href: "api.html", say: "pageApi" }] }),
  "unreviewed": familyUnreviewed({ id }), "footer": footer, "script": `<script>${FAMILY_SCRIPT}</script>\n    <script type="module" src="kazoku-parts.js"></script>`,
};
writeFileSync("site/builder.html", framed(readFileSync("demo/builder.html", "utf8").replace(/<!-- ?family:([A-Za-z]+) ?-->/g, (_match, key: keyof typeof builderWords) => builderWords[key]), "builder.html"));

// The Historic flags page: every country and former country with all of its flags in date order, made from the manifest here so
// that it lists exactly what the package holds (e2e/historic.demo.ts holds the page to the manifest).
// A flag's roles for the page: which of legal and in-use it is, the days of each, and why it is only one (the reason and its source).
const roleFields = (variant: Variant) => ({
  roles: variant.roles,
  roleDates: variant.roleDates,
  note: variant.roleNote === null ? null : { why: variant.roleNote.why, whyJa: variant.roleNoteJa, source: variant.roleNote.source, kind: variant.roleNote.sourceKind },
});
const historicRows = MANIFEST.filter((record) => (record.code.length === 2 && RESERVED[record.code] === undefined) || record.historical !== undefined)
  .map((record) => {
    // The restricted flags are on this page and no other (docs/decisions.md, "Restricted flags"): in the row of their place, with their context note.
    const restricted = RESTRICTED.filter((one) => one.code === record.code).map(({ variant }) => ({ ...variant, restrictedHere: true }));
    const flags = record.variants.length === 0
      ? [{ id: null, module: record.code.toLowerCase(), en: "", ja: "", from: null, until: null, status: "official", kind: "commons", source: record.page, roles: [], roleDates: {}, note: null }]
      : [...record.variants, ...restricted].sort((a, b) => (a.from ?? "9999").localeCompare(b.from ?? "9999")).map((variant) => ({ id: variant.id, isDefault: variant.default, module: variant.module, en: variant.name, ja: variant.nameJa, from: variant.from, until: variant.until, status: variant.status, kind: variant.sourceKind, why: variant.why, whyJa: variant.whyJa, source: variant.source, ...roleFields(variant), ...(variant.restricted === null ? {} : { restricted: { en: variant.restricted.reason, ja: variant.restricted.reasonJa } }) }));

    return { code: record.code, en: names[record.code].en, ja: names[record.code].ja, continent: names[record.code].continent ?? null, former: record.historical !== undefined, years: record.historical === undefined ? null : [record.historical.from, record.historical.until], flags };
  })
  .sort((a, b) => a.en.localeCompare(b.en));
writeFileSync("site/historic-data.js", `// Made by scripts/site.ts from the manifest: every country and former country with all of its flags, in date order.\nexport const ROWS = ${JSON.stringify(historicRows)};\nexport const CONTINENTS = ${JSON.stringify(continents)};\n`);
const historicWords = {
  "head": familyHead({ id, title: pageTitle(FRAME_TEXTS["historic.html"].en), description: HISTORIC_DESCRIPTION }),
  "historicHeader": familyHeader({ id, links: [{ href: "./", say: "toGallery" }, { href: "docs/index.html", say: "pageDocs" }, { href: "api.html", say: "pageApi" }] }),
  "unreviewed": familyUnreviewed({ id }), "footer": footer, "script": `<script>${FAMILY_SCRIPT}</script>\n    <script type="module" src="kazoku-parts.js"></script>`,
};
writeFileSync("site/historic.html", framed(readFileSync("demo/historic.html", "utf8").replace(/<!-- ?family:([A-Za-z]+) ?-->/g, (_match, key: keyof typeof historicWords) => historicWords[key]), "historic.html"));

// The Codes page: every code the package knows (the flags' and the codes with no flag), with its names and a link to its flag,
// made from the manifest and the names here so that it lists exactly what the package holds (e2e/codes.demo.ts holds the page to them).
const kindOf = (code: string) => (HISTORICAL[code] !== undefined ? "former" : RESERVED[code] !== undefined ? "reserved" : code.length === 2 ? "country" : "region");
const codeRows = [
  ...FLAG_CODES.map((code: string) => [code, names[code].en, names[code].ja, kindOf(code), names[code].reading, ""] as const),
  ...LEFT_OUT.map((one) => [one.code, names[one.code].en, names[one.code].ja, "none", names[one.code].reading, one.reason] as const),
].sort((a, b) => a[0].localeCompare(b[0]));
writeFileSync("site/codes-data.js", `// Made by scripts/site.ts from the names and the manifest: every code, [code, English, Japanese, kind, reading, reason].\nexport const ROWS = ${JSON.stringify(codeRows)};\n`);
const codesWords = {
  "head": familyHead({ id, title: pageTitle(FRAME_TEXTS["codes.html"].en), description: CODES_DESCRIPTION }),
  "codesHeader": familyHeader({ id, links: [{ href: "./", say: "toGallery" }, { href: "docs/index.html", say: "pageDocs" }, { href: "api.html", say: "pageApi" }] }),
  "unreviewed": familyUnreviewed({ id }), "footer": footer, "script": `<script>${FAMILY_SCRIPT}</script>\n    <script type="module" src="kazoku-parts.js"></script>`,
};
writeFileSync("site/codes.html", framed(readFileSync("demo/codes.html", "utf8").replace(/<!-- ?family:([A-Za-z]+) ?-->/g, (_match, key: keyof typeof codesWords) => codesWords[key]), "codes.html"));

// The pages of the sets drawn for this package (demo/sets/<name>.json: the ship signal flags, the samurai banners ...), each one demo/set.html
// with its set's records (src/sets/<name>.data.ts) written beside it as <name>-data.js (e2e/sets.demo.ts holds each page to them).
rmSync("site/sets", { recursive: true, force: true });
rmSync("site/set.html", { force: true });
type SetText = { en: string; ja: string };
type SetConfig = { name: string; what: SetText; description: SetText; groups: Record<string, SetText>; intro: SetText; spell?: SetText };
for (const file of readdirSync("demo/sets").filter((one) => one.endsWith(".json")).sort()) {
  const config = JSON.parse(readFileSync(`demo/sets/${file}`, "utf8")) as SetConfig;
  // The records have no drawings (each is a module of its own, src/sets/<set>/<slug>.ts): the page's data file brings each in, but not the restricted ones.
  const records = await Promise.all(
    Object.values(await import(new URL(`../src/sets/${config.name}.data.ts`, import.meta.url).href) as Record<string, readonly DrawnRecord[]>)[0]
      .filter((one) => one.restricted === undefined)
      .map(async (one) => ({ ...one, svg: (await import(new URL(`../src/sets/${config.name}/${one.id.slice(one.id.indexOf(":") + 1)}.ts`, import.meta.url).href) as { svg: string }).svg })),
  );
  const page = `${config.name}.html`;
  writeFileSync(`site/${config.name}-data.js`, `// Made by scripts/site.ts from src/sets/${config.name}.data.ts: the set's config and every record.\nexport const CONFIG = ${JSON.stringify({ groups: config.groups, intro: config.intro, spell: config.spell })};\nexport const ITEMS = ${JSON.stringify(records)};\n`);
  FRAME_TEXTS[page] = { en: { name: "Hata 旗", what: config.what.en, description: config.description.en }, ja: { name: "旗 Hata", what: config.what.ja, description: config.description.ja } };
  const parts = {
    head: `${familyHead({ id, title: pageTitle(FRAME_TEXTS[page].en), description: config.description.en })}\n    <meta name="hata-set" content="${config.name}" />`,
    setHeader: familyHeader({ id, links: [{ href: "./", say: "toGallery" }, { href: "docs/index.html", say: "pageDocs" }, { href: "api.html", say: "pageApi" }] }),
    unreviewed: familyUnreviewed({ id }),
    footer,
    script: `<script>${FAMILY_SCRIPT}</script>\n    <script type="module" src="kazoku-parts.js"></script>`,
  };
  writeFileSync(`site/${page}`, framed(readFileSync("demo/set.html", "utf8").replace(/<!-- ?family:([A-Za-z]+) ?-->/g, (_match, key: keyof typeof parts) => parts[key]), page));
}
