// The demo page's own script: a gallery of every flag with a detail panel, and a flag quiz, each drawn from the
// package's own built files, as a page that installed it would. The gallery shows dist/svg/<code>.svg; the detail
// panel loads the flag's module with /load and its frames with flag(code, { shape }), and writes the code to embed
// it with the family's builder (embed-builder.js, given Hata's side in embed-hata.js); the facts are /manifest's. The names are
// Kuni's, written into names.js when the site is built. The page's words are set as text, never as HTML.
import "./dist/element-define.js";
import { aspectOf, FLAG_CODES, flagUrl, toDataUri } from "./dist/index.js";
import { flag } from "./dist/load.js";
import { LEFT_OUT, MANIFEST, manifest, variantOn } from "./dist/manifest.js";
import { flagCode } from "./dist/names.js";
import { answersFor, questionsOf } from "./quiz.js";
import { matching } from "./matching.js";
import { COLOUR_NAMES, findFlags, flagCounts, FLAG_TAGS, TAGS, tagsOf } from "./dist/search.js";
import { toMarkdown, toSql } from "./downloads.js";
import { mountEmbedBuilder } from "./embed-builder.js";
import { FLAG_OPTIONS, HATA_PRODUCT } from "./embed-hata.js";
import { BRITISH_COUNTRIES, DEPARTMENTS, SUBREGIONS } from "./map-groups.js";
import { CONTINENTS, NAMES } from "./names.js";
import { WORDS } from "./words.js";

const $ = (id) => document.getElementById(id);
const language = familyLanguage({ id: "hata", words: WORDS, onChange: () => sayAll() });
const say = (key, values) => {
  const word = WORDS[language.lang][key] ?? WORDS.en[key];
  return values === undefined ? word : word.replace(/\{(\w+)\}/g, (whole, name) => String(values[name] ?? ""));
};
const ja = () => language.lang === "ja";
const nameOf = (code) => (ja() ? NAMES[code].ja : NAMES[code].en);
const otherName = (code) => (ja() ? NAMES[code].en : NAMES[code].ja);
// A country is two letters, a place with a code ISO 3166-1 reserves (IC, CP) is two letters and is no country, a region has a hyphen, and a former country (SUHH, FRG) is three or four letters without one.
const groupOf = (code) => (NAMES[code]?.reserved ? "reserved" : code.length === 2 ? "country" : code.includes("-") ? code.slice(0, 2).toLowerCase() : "historical");
// The sets the gallery can show, in the order of the codes: the countries, then each country's first level, then the former countries.
const GROUPS = ["country", ...new Set(FLAG_CODES.filter((code) => code.length > 2 || NAMES[code]?.reserved).map(groupOf))];
// The quiz's modes: a set with at least four flags of its own to ask about, and Europe's regions together, since the
// United Kingdom, France and Austria each have fewer than four flags no other place flies.
const EUROPE = ["gb", "de", "fr", "ch", "at", "es", "it", "nl", "pt"];
// Keep the original four games on the same draw so an old link still asks the same questions.
const CLASSIC = ["flag", "name", "typed", "timed"];
const KINDS = [...CLASSIC, "similar", "colours", "fragment", "odd", "all", "capital", "continent", "date", "match"];
const countriesOnly = ["similar", "odd", "capital", "continent", "date", "match"];
const MODES = ["country", "jp", "ca", "us", "au", "br", "es", "it", "nl", "et", "de", "ch", "europe", "historical"];
const fileOf = (code) => `dist/svg/${code.toLowerCase()}.svg`;
const KB = (bytes) => (bytes < 1024 ? `${bytes} B` : `${(bytes / 1024).toFixed(1)} KB`);
const RATIOS = [[1, "1:1"], [4 / 3, "4:3"], [3 / 2, "3:2"], [5 / 3, "5:3"], [8 / 5, "8:5"], [5 / 4, "5:4"], [7 / 4, "7:4"], [13 / 7, "13:7"], [19 / 10, "19:10"], [2, "2:1"], [11 / 8, "11:8"], [7 / 5, "7:5"], [10 / 7, "10:7"], [9 / 7, "9:7"], [11 / 6, "11:6"], [5 / 2, "5:2"]];
const ratioOf = (record) => {
  const value = record.width / record.height;
  const near = RATIOS.find(([target]) => Math.abs(target - value) / target < 0.004);
  return `${near ? `${near[1]} · ` : ""}${value.toFixed(3)} : 1`;
};

// Letters as a search compares them: NFKC, lower case, accents off, katakana as hiragana.
const fold = (text) =>
  String(text ?? "")
    .normalize("NFKC")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[ァ-ヶ]/g, (letter) => String.fromCharCode(letter.charCodeAt(0) - 0x60))
    .replace(/[\s'’.\-_,()（）・]/g, "");

// What the address says, and keeping it there: the tab, the gallery's choices and the quiz's game.
const asked = new URLSearchParams(location.search);
const selected = (key, names) => names.filter((name) => asked.get(key)?.split(",").includes(name));
/** Play the frames: the gallery's flags wait still, and go from their own proportions to 4:3, square and round and round again while the mouse is over them, or after Play (or `?play=1`, for a reader who has not asked for less motion). Leaving them stops them. */
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const SHAPE_ORDER = ["flag", "4:3", "1:1", "round"];
/** How long each shape stays, in milliseconds: 3800, or what `?gap=` says (the tests make it shorter). */
const FRAME_MS = Math.min(Math.max(Number(asked.get("gap")) || 3800, 150), 20000);
const flagKinds = new Set(["national", ...MANIFEST.flatMap((record) => record.variants.map((one) => one.kind))]);
const state = {
  flagKind: flagKinds.has(asked.get("flagKind")) ? asked.get("flagKind") : "all",
  playing: !reducedMotion.matches && !asked.has("shape") && asked.get("play") === "1",
  /** True while the mouse is over the flags (it plays them and leaving stops them). */
  hover: false,
  tab: ["quiz", "map"].includes(asked.get("tab")) ? asked.get("tab") : "gallery",
  /** The map tab: the world, or one country's first level (a lower-case country code). */
  map: /^[a-z]{2}$/.test(asked.get("map") ?? "") ? asked.get("map") : "world",
  continent: ["AF", "AS", "EU", "NA", "OC", "SA"].includes(asked.get("continent")) ? asked.get("continent") : "all",
  subregion: Object.hasOwn(SUBREGIONS, asked.get("subregion")) ? asked.get("subregion") : "all",
  query: asked.get("q") ?? "",
  features: selected("features", FLAG_TAGS),
  colours: selected("colours", COLOUR_NAMES),
  only: asked.get("only") === "1",
  set: ["all", ...GROUPS].includes(asked.get("set")) ? asked.get("set") : "all",
  region: Object.keys(CONTINENTS).includes(asked.get("region")) ? asked.get("region") : "all",
  shape: ["flag", "4:3", "1:1", "round"].includes(asked.get("shape")) ? asked.get("shape") : "flag",
  fit: ["auto", "whole", "crop"].includes(asked.get("fit")) ? asked.get("fit") : "auto",
  mode: MODES.includes(asked.get("mode")) ? asked.get("mode") : "country",
  kind: KINDS.includes(asked.get("kind")) ? asked.get("kind") : "flag",
  seed: /^[\w-]{1,32}$/.test(asked.get("seed") ?? "") ? asked.get("seed") : null,
};
/** The frames are going: after Play, or while the pointer is over the flags. */
const running = () => state.playing || state.hover;
const remember = () => {
  const query = new URLSearchParams(location.search);
  const put = (key, value, plain) => (value === plain || value === "" || value === null ? query.delete(key) : query.set(key, value));
  put("tab", state.tab, "gallery");
  put("q", state.query, "");
  put("features", state.features.join(","), "");
  put("colours", state.colours.join(","), "");
  put("only", state.only ? "1" : "", "");
  put("set", state.set, "all");
  put("region", state.region, "all");
  put("flagKind", state.flagKind, "all");
  put("shape", running() ? "" : state.shape, "flag");
  put("play", state.playing ? "1" : "", "");
  put("fit", state.fit, "auto");
  put("mode", state.tab === "quiz" ? state.mode : null, null);
  put("kind", state.tab === "quiz" ? state.kind : null, "flag");
  for (const [key, value] of game.parameters()) put(key, state.tab === "quiz" && state.kind === "match" ? value : null, null);
  put("map", state.tab === "map" ? state.map : null, "world");
  put("continent", state.tab === "map" ? state.continent : null, "all");
  put("subregion", state.tab === "map" ? state.subregion : null, "all");
  put("seed", state.tab === "quiz" ? state.seed : null, null);
  const search = query.toString();
  history.replaceState(history.state, "", `${location.pathname}${search ? `?${search}` : ""}${location.hash}`);
};

// Saving a file the page made.
const save = (name, content, type) => {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(content instanceof Blob ? content : new Blob([content], { type }));
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 4000);
};

const copy = async (text, field, status) => {
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = say("copied");
  } catch (_error) {
    if (field) field.focus();
    if (field && "select" in field) field.select();
    status.textContent = say("copy_failed");
  }
};

// ----- Tabs ----------------------------------------------------------------------------------------------------

/** The page's tabs, and what each shows here. */
const VIEWS = { browse: "gallery", quiz: "quiz", map: "map" };
function showTab(tab) {
  state.tab = tab;
  if (tab !== "quiz" && state.kind === "match") game.stop();
  if (tab === "map") drawMap();
  if (tab === "quiz" && (state.kind === "match" || quiz.questions.length === 0)) startGame(state.seed ?? newSeed());
  remember();
}
document.addEventListener("family-tab", (event) => showTab(VIEWS[event.detail.tab] ?? "gallery"));

// ----- The gallery ---------------------------------------------------------------------------------------------

const records = new Map(MANIFEST.map((record) => [record.code, record]));
const tiles = new Map();
for (const code of FLAG_CODES) {
  const item = document.createElement("li");
  const button = document.createElement("button");
  button.type = "button";
  button.className = "tile";
  button.dataset.code = code;
  button.dataset.testid = `tile-${code}`;
  button.setAttribute("data-testid", `tile-${code}`);
  const picture = document.createElement("span");
  picture.className = "pic";
  const image = document.createElement("img");
  image.loading = "lazy";
  image.src = fileOf(code);
  image.alt = "";
  image.decoding = "async";
  picture.append(image);
  const label = document.createElement("span");
  label.className = "label";
  const name = document.createElement("span");
  name.className = "name";
  const small = document.createElement("code");
  small.textContent = code;
  label.append(name, small);
  button.append(picture, label);
  // A place whose flag is claimed by more than one authority or community says so, on the card.
  let badge = null;
  if (MANIFEST.find((record) => record.code === code)?.disputed) {
    badge = Object.assign(document.createElement("span"), { className: "badge" });
    badge.setAttribute("data-testid", `disputed-${code}`);
    button.append(badge);
  }
  button.addEventListener("click", () => showDetail(code, tiles.get(code).variant?.id));
  item.append(button);
  tiles.set(code, { item, name, badge });
  $("grid").append(item);
}
const searchText = new Map(FLAG_CODES.map((code) => [code, [code, NAMES[code].en, NAMES[code].ja, NAMES[code].short, NAMES[code].shortJa, NAMES[code].reading].map(fold).join("|")]));

// The picture a tile shows at the gallery's shape and frame (best for the flag, whole, or cropped): the drawing made by
// hand for it where there is one and the frame is not "whole", else the flag's own file, fitted by CSS the way the package
// fits it (data-fit: cover, crop or contain; data-at: the side a crop keeps).
function drawTilePicture(code) {
  const { item, variant } = tiles.get(code);
  const image = item.querySelector("img");
  if (variant && !variant.default) {
    const src = MODULE_FILE(variant.module);
    if (image.getAttribute("src") !== src) image.src = src;
    image.dataset.fit = state.shape === "flag" ? "cover" : state.fit === "whole" ? "contain" : state.fit === "crop" ? "crop" : variant.frames[state.shape];
    delete image.dataset.at;
    return;
  }
  const framing = state.shape === "flag" ? null : records.get(code).framings[state.shape];
  const owner = (records.get(code).sameAs ?? code).toLowerCase();
  const drawn = framing?.method === "adapted" && state.fit !== "whole";
  const src = drawn ? `dist/svg/${owner}.${state.shape === "4:3" ? "4x3" : "1x1"}.svg` : fileOf(code);
  if (image.getAttribute("src") !== src) image.src = src;
  // Asked for by name, "whole" is the whole flag and "crop" is a crop (kept at the side chosen for the flag); "best" is the package's own choice.
  const fit = framing === null || drawn ? "cover" : state.fit === "whole" ? "contain" : state.fit === "crop" ? "crop" : framing.fit;
  image.dataset.fit = fit;
  if (fit === "crop") image.dataset.at = framing.crop.at;
  else delete image.dataset.at;
}

function fillSets() {
  const kinds = $("flag-kind");
  kinds.replaceChildren(...["all", ...flagKinds].map((value) => Object.assign(document.createElement("option"), { value, textContent: say(`flag_kind_${value.replace("-", "_")}`) })));
  kinds.value = state.flagKind;
  const set = $("set");
  set.replaceChildren(...["all", ...GROUPS].map((value) => Object.assign(document.createElement("option"), { value, textContent: say(`set_${value}`) })));
  set.value = state.set;
  $("kind").replaceChildren(...KINDS.map((value) => Object.assign(document.createElement("option"), { value, textContent: say(`kind_${value}`) })));
  $("kind").value = state.kind;
  $("map-quiz").href = `https://johnmorrisdotca.github.io/chizu/?map=world&mode=quiz&lang=${language.lang}`;
  const mode = $("mode");
  mode.replaceChildren(...MODES.map((value) => Object.assign(document.createElement("option"), { value, textContent: say(`mode_${value}`) })));
  mode.value = state.mode;
}

function fillRegion() {
  const select = $("region");
  const options = [["all", say("region_all")], ...Object.entries(CONTINENTS).filter(([code]) => FLAG_CODES.some((one) => NAMES[one].continent === code)).map(([code, names]) => [code, names[language.lang]])];
  select.replaceChildren(...options.map(([value, text]) => Object.assign(document.createElement("option"), { value, textContent: text })));
  select.value = state.region;
}

const tagWords = new Map(TAGS.map((tag) => [tag.id, tag]));
const featureName = (tag) => tagWords.get(tag)[language.lang];
const chips = [];
for (const [key, names] of [["features", FLAG_TAGS], ["colours", COLOUR_NAMES]]) {
  for (const name of names) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "fam-button";
    button.dataset.testid = `${key}-${name}`;
    button.addEventListener("click", () => {
      state[key] = state[key].includes(name) ? state[key].filter((one) => one !== name) : [...state[key], name];
      if (state.colours.length === 0) state.only = false;
      drawGallery();
      remember();
    });
    $(key).append(button);
    chips.push({ button, key, name });
  }
}
if (state.colours.length === 0) state.only = false;
const showFilters = (on) => {
  $("gallery-panel").toggleAttribute("data-filters", on);
  $("more-filters").setAttribute("aria-expanded", String(on));
};
$("more-filters").addEventListener("click", () => showFilters(!$("gallery-panel").hasAttribute("data-filters")));
showFilters(state.flagKind !== "all" || state.features.length > 0 || state.colours.length > 0);
$("only").addEventListener("click", () => {
  state.only = !state.only;
  drawGallery();
  remember();
});

let galleryQuery;
let galleryOrder = FLAG_CODES;
let galleryMatches = new Set(FLAG_CODES);
// Keep one card per place. Prefer a current flag and let the detail panel show the rest.
function variantOfKind(code, wanted) {
  const matches = records.get(code).variants.filter((one) => {
    const sameKind = state.flagKind === "national" ? one.default : one.kind === state.flagKind;
    return sameKind && (galleryMatches.has(code) || [one.name, one.nameJa].some((name) => fold(name).includes(wanted)));
  });
  return matches.find((one) => one.default) ?? matches.find((one) => one.until === null) ?? matches[0];
}

let galleryFilters;
let visibleCodes;
function drawGallery() {
  const wanted = fold(state.query);
  if (galleryQuery !== state.query) {
    galleryQuery = state.query;
    const ranked = findFlags(state.query, { set: "geographic" }).map((flag) => flag.id);
    galleryMatches = new Set(ranked);
    // Retain site-only short names and readings in the gallery's name search.
    for (const code of FLAG_CODES) if (searchText.get(code).includes(wanted)) galleryMatches.add(code);
    galleryOrder = [...galleryMatches, ...FLAG_CODES.filter((code) => !galleryMatches.has(code))];
    const grid = $("grid");
    for (const [index, code] of galleryOrder.entries()) {
      const item = tiles.get(code).item;
      if (grid.children[index] !== item) grid.insertBefore(item, grid.children[index]);
    }
  }
  // Changing a frame need only redraw the pictures.
  const filters = JSON.stringify([state.query, state.set, state.region, state.flagKind, state.features, state.colours, state.only, language.lang]);
  if (filters !== galleryFilters) {
    galleryFilters = filters;
    const within = galleryOrder.filter((code) => {
      const group = groupOf(code);
      const tile = tiles.get(code);
      tile.variant = state.flagKind === "all" ? undefined : variantOfKind(code, wanted);
      const placeKind = group === "country" ? "national" : code.includes("-") ? "regional" : null;
      const matchesPlace = galleryMatches.has(code) && (state.flagKind === "all" || (state.flagKind === placeKind && records.get(code).variants.length === 0));
      const matchesVariant = tile.variant !== undefined && (state.flagKind !== "national" || group === "country");
      return (matchesPlace || matchesVariant) && (state.set === "all" || state.set === group) && (state.region === "all" || (group === "country" && NAMES[code].continent === state.region));
    });
    const result = flagCounts({ within, features: state.features, colours: state.colours, only: state.only });
    visibleCodes = new Set(result.codes);
    for (const { button, key, name } of chips) {
      const label = key === "features" ? featureName(name) : say(`colour_${name}`);
      button.textContent = `${label} (${result[key][name]})`;
      button.setAttribute("aria-pressed", String(state[key].includes(name)));
    }
    $("only").disabled = state.colours.length === 0;
    $("only").setAttribute("aria-pressed", String(state.only));
    $("count").textContent = say("count", { shown: visibleCodes.size, total: FLAG_CODES.length });
    $("empty").hidden = visibleCodes.size > 0;
  }
  for (const code of galleryOrder) {
    const tile = tiles.get(code);
    const variant = tile.variant;
    tile.name.textContent = variant && !variant.default ? (ja() ? variant.nameJa : variant.name) : nameOf(code);
    tile.name.lang = language.lang;
    if (tile.badge !== null) tile.badge.textContent = say("disputed");
    tile.item.hidden = !visibleCodes.has(code);
    if (!tile.item.hidden) drawTilePicture(code);
  }
  $("grid").dataset.shape = state.shape;
  $("region-row").hidden = state.set !== "all" && state.set !== "country";
  $("set").value = state.set;
  for (const button of $("shape").querySelectorAll("button")) button.setAttribute("aria-pressed", String(button.dataset.value === state.shape));
  $("fit").hidden = state.shape === "flag";
  $("play").textContent = say(running() ? "pause_frames" : "play_frames");
  $("play").setAttribute("aria-pressed", String(running()));
  $("grid").dataset.fit = state.fit;
  for (const button of $("fit").querySelectorAll("button")) button.setAttribute("aria-pressed", String(button.dataset.value === state.fit));
}

function drawLeftOut() {
  $("left-out-list").replaceChildren(
    ...LEFT_OUT.map((one) => {
      const item = document.createElement("li");
      const head = document.createElement("b");
      head.textContent = `${one.code} ${nameOf(one.code)}`;
      const reason = document.createElement("span");
      reason.lang = "en";
      reason.textContent = ` ${one.reason}`;
      item.append(head, reason);
      // A place with no flag of its own can still have flags in real use: its panel shows them (Northern Ireland).
      if (one.variants.length > 0) {
        const button = Object.assign(document.createElement("button"), { type: "button", className: "fam-button", textContent: say("show_variants", { n: one.variants.length }) });
        button.setAttribute("data-testid", `variants-${one.code}`);
        button.addEventListener("click", () => showDetail(one.code));
        item.append(" ", button);
      }
      return item;
    }),
  );
  document.querySelector('[data-testid="left-out"] summary').textContent = say("left_out_title", { n: LEFT_OUT.length });
}

$("search").value = state.query;
$("search").addEventListener("input", () => {
  state.query = $("search").value;
  drawGallery();
  remember();
});
// One more shape: the grid is drawn again as it stands, and what the reader typed or chose is left alone.
setInterval(() => {
  if (!running() || document.hidden || state.tab !== "gallery") return;
  state.shape = SHAPE_ORDER[(SHAPE_ORDER.indexOf(state.shape) + 1) % SHAPE_ORDER.length];
  drawGallery();
}, FRAME_MS);
// The mouse over the flags plays them and leaving stops them; Play keeps them going wherever the pointer is. A touch screen uses Play.
$("grid").addEventListener("pointerenter", (event) => {
  if (event.pointerType !== "mouse" || reducedMotion.matches || running() || state.tab !== "gallery") return;
  state.hover = true;
  drawGallery();
  remember();
});
$("grid").addEventListener("pointerleave", (event) => {
  if (event.pointerType !== "mouse" || !state.hover) return;
  state.hover = false;
  drawGallery();
  remember();
});
$("play").addEventListener("click", () => {
  const on = !running();
  state.hover = false;
  state.playing = on;
  drawGallery();
  remember();
});
for (const button of $("shape").querySelectorAll("button")) {
  button.addEventListener("click", () => {
    // Choosing a shape is choosing to look at it: the frames stop on it.
    state.playing = false;
    state.hover = false;
    state.shape = button.dataset.value;
    drawGallery();
    remember();
  });
}
for (const button of $("fit").querySelectorAll("button")) {
  button.addEventListener("click", () => {
    state.fit = button.dataset.value;
    drawGallery();
    remember();
  });
}
$("set").addEventListener("change", () => {
  state.set = $("set").value;
  if (state.set !== "all" && state.set !== "country") state.region = "all";
  $("region").value = state.region;
  drawGallery();
  remember();
});
$("flag-kind").addEventListener("change", () => {
  state.flagKind = $("flag-kind").value;
  drawGallery();
  remember();
});
$("region").addEventListener("change", () => {
  state.region = $("region").value;
  drawGallery();
  remember();
});
/** The flags shown, a row each: what the list downloads (TXT, Markdown and SQL) hold. */
const LIST_COLUMNS = ["code", "english", "japanese", "source", "licence", "file"];
const listRows = () =>
  FLAG_CODES.filter((code) => !tiles.get(code).item.hidden).map((code) => {
    const variant = tiles.get(code).variant;
    const selected = variant && !variant.default ? variant : null;
    const record = selected?.drawing ?? records.get(code);
    return {
      code: selected ? `${code}--${selected.id}` : code,
      english: selected?.name ?? NAMES[code].en,
      japanese: selected?.nameJa ?? NAMES[code].ja,
      source: record.source,
      licence: record.licence.name,
      file: record.file,
    };
  });
$("download-list").addEventListener("click", () => {
  const lines = [LIST_COLUMNS.join("\t"), ...listRows().map((row) => LIST_COLUMNS.map((column) => row[column]).join("\t"))];
  save("hata-flags.txt", `${lines.join("\n")}\n`, "text/plain;charset=utf-8");
});
$("download-list-md").addEventListener("click", () => save("hata-flags.md", toMarkdown(LIST_COLUMNS, listRows()), "text/markdown;charset=utf-8"));
$("download-list-sql").addEventListener("click", () => save("hata-flags.sql", toSql("flags", LIST_COLUMNS, listRows()), "application/sql;charset=utf-8"));
$("download-manifest").addEventListener("click", () => save("hata-manifest.json", `${JSON.stringify({ flags: MANIFEST, leftOut: LEFT_OUT }, null, 1)}\n`, "application/json"));

// ----- The detail panel ----------------------------------------------------------------------------------------

let opened = null;
let openedSvg = null;

const fact = (list, label, value, options = {}) => {
  if (value === null || value === undefined || value === "") return;
  const term = document.createElement("dt");
  term.textContent = label;
  const detail = document.createElement("dd");
  if (options.href) {
    const link = Object.assign(document.createElement("a"), { href: options.href, textContent: value, rel: "noopener" });
    detail.append(link);
  } else detail.textContent = value;
  if (options.lang) detail.lang = options.lang;
  list.append(term, detail);
};

// The flags of a place in real use besides, or instead of, the one its code gives (variantsOf): the panel's switch.
const variantsOfPlace = (code) => (manifest(code) ?? LEFT_OUT.find((one) => one.code === code))?.variants ?? [];
const MODULE_FILE = (module) => `dist/svg/${module}.svg`;
let openedVariant = null;

async function showDetail(code, variantId, date = "") {
  opened = code;
  const record = manifest(code);
  const variants = variantsOfPlace(code);
  const chosen = variants.length === 0 ? null : (variants.find((one) => one.id === variantId) ?? variants.find((one) => one.default) ?? variants[0]);
  // A variant that is not the place's own flag has a drawing of its own; the default is the place's flag as the code gives it.
  const own = chosen !== null && !chosen.default ? chosen : null;
  openedVariant = own === null ? null : own.id;
  $("detail-title").textContent = nameOf(code);
  $("detail-title").lang = language.lang;
  $("detail-other").textContent = `${otherName(code)} · ${code}`;
  const regions = $("detail-regions");
  regions.hidden = state.tab !== "map" || state.map !== "world" || !Object.hasOwn(mapState.chizu?.COUNTRY_MAPS ?? {}, code.toLowerCase());
  if (!regions.hidden) regions.textContent = say("map_regions_of", { name: nameOf(code) });
  $("detail-flag").src = own === null ? fileOf(code) : MODULE_FILE(own.module);
  $("detail-flag").alt = own === null ? nameOf(code) : ja() ? own.nameJa : own.name;
  drawVariants(code, variants, chosen);
  $("variant-date").value = date;
  $("variant-date-note").textContent = "";
  const facts = $("facts");
  facts.replaceChildren();
  if (own !== null) {
    const drawing = own.drawing;
    fact(facts, say("fact_code"), `${code} · ${own.id}`);
    fact(facts, say("fact_ratio"), ratioOf(drawing));
    fact(facts, say("fact_size"), say("fact_size_plain", { bytes: KB(drawing.bytes) }));
    fact(facts, say("fact_source"), say(drawing.source === "drawn" ? "source_drawn" : "source_commons"));
    fact(facts, say("fact_file"), drawing.file, { href: drawing.page, lang: "en" });
    fact(facts, say("fact_author"), drawing.author ?? say("none"), { lang: "en" });
    fact(facts, say("fact_licence"), drawing.licence.name, drawing.licence.url ? { href: drawing.licence.url, lang: "en" } : { lang: "en" });
    fact(facts, say("fact_restrictions"), drawing.restrictions.length > 0 ? drawing.restrictions.join(", ") : say("none"), { lang: "en" });
    if (drawing.uploaded !== null) fact(facts, say("fact_dates"), say("fact_dates_uploaded", { uploaded: drawing.uploaded }));
  } else {
    fact(facts, say("fact_code"), code);
    fact(facts, say("fact_ratio"), ratioOf(record));
    fact(facts, say("fact_size"), say("fact_size_value", { bytes: KB(record.bytes), gzip: KB(record.gzip) }));
    if (record.source === "drawn") fact(facts, say("fact_source"), say("source_drawn"));
    else fact(facts, say("fact_source"), record.source === "commons" ? say("source_commons") : say("source_set", { source: record.source }));
    fact(facts, say("fact_why"), record.why, { lang: "en" });
    fact(facts, say("fact_file"), record.file, { href: record.page, lang: "en" });
    fact(facts, say("fact_author"), record.author ?? say("none"), { lang: "en" });
    fact(facts, say("fact_licence"), record.licence.name, record.licence.url ? { href: record.licence.url, lang: "en" } : { lang: "en" });
    if (record.reference) fact(facts, say("fact_reference"), `${record.reference.file} (${record.reference.licence})`, { href: record.reference.page, lang: "en" });
    fact(facts, say("fact_restrictions"), record.restrictions.length > 0 ? record.restrictions.join(", ") : say("none"), { lang: "en" });
    if (record.sameAs) fact(facts, say("fact_shared"), `${record.sameAs} ${nameOf(record.sameAs)}`);
    for (const note of record.notes) fact(facts, say("fact_notes"), note, { lang: "en" });
    if (record.source === "drawn") fact(facts, say("fact_dates"), say("fact_dates_drawn", { fetched: record.fetched }));
    else fact(facts, say("fact_dates"), record.uploaded ? say("fact_dates_value", { uploaded: record.uploaded, fetched: record.fetched }) : say("fact_dates_set", { source: record.source, version: record.version, fetched: record.fetched }));
  }
  const motifs = tagsOf(code, own === null ? undefined : { variant: own.id });
  if (motifs.length > 0) {
    fact(facts, say("features"), motifs.map(({ tag, source }) => `${featureName(tag)} (${say(`tag_source_${source}`)})`).join(" · "));
  }
  $("copied").textContent = "";
  const dialog = $("detail");
  if (!dialog.open) dialog.showModal();
  // The flag's own module, loaded the way a page would, then framed three ways.
  const svg = await flag(code, own === null ? undefined : { variant: own.id });
  if (opened !== code || openedVariant !== (own?.id ?? null)) return;
  openedSvg = svg;
  await drawFrames(code, own);
  if (opened !== code || openedVariant !== (own?.id ?? null)) return;
  drawCopies(code, svg, own);
  drawEmbed(code, own);
}

// The flag a place had on a day, from the panel's date: variantOn finds the variant; none is said, not guessed.
$("variant-date").addEventListener("change", (event) => {
  const day = event.target.value;
  if (day === "" || opened === null) return;
  const found = variantOn(opened, day);
  if (found === null) $("variant-date-note").textContent = say("variant_date_none", { date: day });
  // A flag the law restricts is not drawn here: the panel says why, and the Historic flags page is where it is shown.
  else if (found.withheld) $("variant-date-note").textContent = ja() ? found.restricted.reasonJa : found.restricted.reason;
  else {
    showDetail(opened, found.id, day);
    // The legal flag is shown; where the flag flown was another, say so.
    if (found.other !== null) $("variant-date-note").textContent = say("variant_date_other", { name: ja() ? found.other.nameJa : found.other.name });
  }
});

// Which of a place's flags is shown: a switch with a button for each, and below it the chosen one's status, dates, reason
// and source. Nothing shows for a place that has no entry in VARIANTS; a place with one flag and a status (Brittany) shows it.
function drawVariants(code, variants, chosen) {
  const box = $("variants");
  box.hidden = variants.length === 0;
  const place = manifest(code) ?? LEFT_OUT.find((one) => one.code === code);
  $("disputed-note").hidden = !place?.disputed;
  if (variants.length === 0) return;
  // The flag on a day: a place with dated flags (the earlier flags of a country, a former country's) can be asked what it flew on one.
  $("variant-date-row").hidden = !variants.some((one) => (one.status === "official" || one.status === "historical") && (one.from !== null || one.until !== null));
  $("variant-switch").replaceChildren(
    ...variants.map((one) => {
      const button = Object.assign(document.createElement("button"), { type: "button", textContent: ja() ? one.nameJa : one.name });
      button.dataset.value = one.id;
      button.setAttribute("data-testid", `variant-${one.id}`);
      button.setAttribute("aria-pressed", String(one.id === chosen.id));
      button.lang = language.lang;
      button.addEventListener("click", () => showDetail(code, one.id));
      return button;
    }),
  );
  const why = $("variant-why");
  const dates = chosen.from !== null && chosen.until !== null ? say("variant_dates_between", { from: chosen.from, until: chosen.until }) : chosen.from !== null ? say("variant_dates_since", { from: chosen.from }) : chosen.until !== null ? say("variant_dates_until", { until: chosen.until }) : "";
  const status = Object.assign(document.createElement("b"), { textContent: say(`status_${chosen.status.replace("-", "_")}`) });
  status.dataset.status = chosen.status;
  const reason = Object.assign(document.createElement("span"), { textContent: ` ${ja() ? chosen.whyJa : chosen.why}`, lang: language.lang });
  const kind = say(`flag_kind_${chosen.kind.replace("-", "_")}`);
  const usage = chosen.usage === null ? "" : ` · ${say(`usage_${chosen.usage.replace("-", "_")}`)}`;
  const source = Object.assign(document.createElement("a"), { href: chosen.source, textContent: `${say("variant_source")} (${say(`source_kind_${chosen.sourceKind}`)})`, rel: "noopener" });
  why.replaceChildren(status, ` · ${kind}${usage}`, ...(dates === "" ? [] : [` · ${dates}`]), ...(chosen.default ? [` · ${say("variant_default")}`] : []), document.createElement("br"), reason, " ", source);
  why.dataset.variant = chosen.id;
}

// What a crop of the flag is, in words: the drawing made for the shape by hand, the side a person chose, or the centre,
// and, where the package shows the whole flag by default, why.
function cropHow(framing) {
  const { rule, at, loses } = framing.crop;
  if (rule === "own") return say("how_crop_own");
  if (framing.method === "adapted") return say("how_crop_adapted");
  const side = say(`side_${at}`);
  if (rule === "curated") return loses.length > 0 ? say("how_crop_allowed", { side }) : side;
  if (rule === "centre") return say("how_crop_centre");
  if (at !== "centre") return say("how_crop_side_loses", { side });
  return loses.length > 0 ? say("how_crop_whole_loses") : say("how_crop_whole_judged");
}

// Each shape's two frames side by side, the whole flag and the crop, each loaded the way a page would
// (flag(code, { shape, fit })), and labelled with how it was made and which of the two is the default.
async function drawFrames(code, own) {
  const record = own === null ? manifest(code) : null;
  const shapes = [["4:3", "frame_43"], ["1:1", "frame_11"], ["round", "frame_round"]];
  const framed = await Promise.all(shapes.flatMap(([shape]) => [flag(code, { shape, fit: "whole", ...(own === null ? {} : { variant: own.id }) }), flag(code, { shape, fit: "crop", ...(own === null ? {} : { variant: own.id }) })]));
  if (opened !== code) return;
  const heading = Object.assign(document.createElement("p"), { className: "fam-fine", textContent: say("frames_title") });
  $("frames").replaceChildren(
    heading,
    ...shapes.map(([shape, key], at) => {
      // A variant's picture has no side chosen by hand: its frames are measured, a centre crop or the whole flag.
      const framing = own === null ? record.framings[shape] : { method: "cover", fit: own.frames[shape], crop: { rule: own.frames[shape] === "contain" ? "whole" : "centre", at: "centre", why: null, loses: [] } };
      const pair = document.createElement("div");
      pair.className = "frame-pair";
      pair.setAttribute("data-testid", `frame-${shape}`);
      pair.dataset.method = framing.method;
      // What `auto` does: the whole flag where the crop loses a colour or misrepresents it, else the crop.
      const preferred = framing.method === "own" ? "whole" : framing.fit === "contain" && framing.method !== "adapted" ? "whole" : "crop";
      pair.dataset.default = framing.method === "own" ? "both" : preferred;
      for (const [which, offset] of [["whole", 0], ["crop", 1]]) {
        const figure = document.createElement("figure");
        figure.dataset.frame = which;
        figure.setAttribute("data-testid", `frame-${shape}-${which}`);
        const image = Object.assign(document.createElement("img"), { src: toDataUri(framed[at * 2 + offset]), alt: "" });
        image.dataset.shape = shape;
        const caption = Object.assign(document.createElement("figcaption"), { textContent: `${say(key)} · ${say(`frame_${which}`)}` });
        const how = Object.assign(document.createElement("small"), { textContent: which === "whole" ? say("how_whole") : cropHow(framing) });
        if (which === "crop" && framing.crop.why !== null) {
          how.title = framing.crop.why;
          how.dataset.why = "true";
        }
        if (which === "crop" && framing.crop.loses.length > 0) how.title = `${how.title ? `${how.title} ` : ""}(${framing.crop.loses.join(", ")})`;
        caption.append(document.createElement("br"), how);
        if (framing.method !== "own" && preferred === which) {
          const tag = Object.assign(document.createElement("small"), { textContent: say("frame_default") });
          tag.dataset.default = "true";
          caption.append(document.createElement("br"), tag);
        }
        figure.append(image, caption);
        pair.append(figure);
      }
      return pair;
    }),
  );
}

// "Embed this flag": the family's builder, given Hata's options and code writers, on the flag that is open.
let builder = null;
function drawEmbed(code, own) {
  const variant = own === null ? "" : own.id;
  if (builder === null) builder = mountEmbedBuilder($("embed"), { product: HATA_PRODUCT, schema: FLAG_OPTIONS, values: { code, variant }, lang: language.lang });
  else builder.update({ code, variant });
}

function drawCopies(code, svg, own) {
  const lower = own === null ? code.toLowerCase() : own.module;
  const rows = [
    ["copy_import", `import flag from "@johnmorrisdotca/hata/flags/${lower}";`],
    ["copy_load", `import { flag } from "@johnmorrisdotca/hata/load";\nconst svg = await flag("${code}"${own === null ? "" : `, { variant: "${own.id}" }`});`],
    ["copy_img", `<img src="${own === null ? flagUrl(code) : flagUrl("JP").replace("jp.svg", `${own.module}.svg`)}" alt="${NAMES[code].en.replace(/"/g, "&quot;")}" height="48">`],
    ["copy_svg", svg],
  ];
  $("copies").replaceChildren(
    ...rows.map(([key, text]) => {
      const box = document.createElement("div");
      box.className = "copy";
      const head = document.createElement("div");
      head.className = "copy-head";
      const label = Object.assign(document.createElement("span"), { textContent: say(key) });
      const button = Object.assign(document.createElement("button"), { type: "button", className: "fam-button", textContent: say("copy") });
      button.dataset.copy = key;
      button.setAttribute("data-testid", `copy-${key}`);
      const field = Object.assign(document.createElement("textarea"), { className: "fam-field", value: text, readOnly: true, rows: key === "copy_svg" ? 3 : text.split("\n").length, spellcheck: false });
      field.setAttribute("aria-label", say(key));
      button.addEventListener("click", () => copy(text, field, $("copied")));
      head.append(label, button);
      box.append(head, field);
      return box;
    }),
  );
}

const openedName = () => (openedVariant === null ? opened.toLowerCase() : `${opened.toLowerCase()}--${openedVariant}`);
$("download-svg").addEventListener("click", () => openedSvg && save(`${openedName()}.svg`, `${openedSvg}\n`, "image/svg+xml"));
$("download-json").addEventListener("click", () => opened && save(`${openedName()}.json`, `${JSON.stringify({ ...(manifest(opened) ?? LEFT_OUT.find((one) => one.code === opened)), names: { en: NAMES[opened].en, ja: NAMES[opened].ja } }, null, 1)}\n`, "application/json"));
$("download-png").addEventListener("click", async () => {
  if (!openedSvg) return;
  const width = Number($("png-size").value);
  const height = Math.round(width / aspectOf(openedSvg));
  const image = new Image();
  image.src = toDataUri(openedSvg);
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.getContext("2d").drawImage(image, 0, 0, width, height);
  canvas.toBlob((blob) => save(`${openedName()}-${width}.png`, blob), "image/png");
});
$("detail").addEventListener("close", () => {
  opened = null;
  openedVariant = null;
  openedSvg = null;
});
// A tap on the backdrop, outside the panel, closes it.
$("detail").addEventListener("click", (event) => {
  if (event.target === $("detail")) $("detail").close();
});

// ----- The quiz ------------------------------------------------------------------------------------------------

const QUESTIONS = 10;
const ROUND_SECONDS = 60;
const quiz = { questions: [], at: 0, score: 0, streak: 0, readName: null, endsAt: 0, over: false, timer: 0 };

// Each mode asks only flags no other place shares, so every question has one right answer.
const shared = new Set(MANIFEST.filter((record) => record.sameAs !== null).flatMap((record) => [record.code, record.sameAs]));
const poolOf = (mode, includeShared = false) => FLAG_CODES.filter((code) =>
  (mode === "europe" ? EUROPE.includes(groupOf(code)) : groupOf(code) === mode) && (includeShared || !shared.has(code)),
);

// A seeded generator: the same seed and mode give the same game in every browser.
const hash = (text) => {
  let value = 2166136261;
  for (let at = 0; at < text.length; at += 1) value = Math.imul(value ^ text.charCodeAt(at), 16777619);
  return value >>> 0;
};
const generator = (seed) => {
  let value = seed;
  return () => {
    value = (value + 0x6d2b79f5) | 0;
    let mixed = Math.imul(value ^ (value >>> 15), 1 | value);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
};
const shuffle = (list, random) => {
  const out = [...list];
  for (let at = out.length - 1; at > 0; at -= 1) {
    const other = Math.floor(random() * (at + 1));
    [out[at], out[other]] = [out[other], out[at]];
  }
  return out;
};
const newSeed = () => {
  const bytes = new Uint8Array(4);
  window.crypto.getRandomValues(bytes);
  return [...bytes].map((byte) => byte.toString(36).padStart(2, "0")).join("").slice(0, 6);
};
const today = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
};
const bestKey = () => (state.kind === "flag" ? `hata.quiz.best.${state.mode}` : `hata.quiz.best.${state.kind}.${state.mode}`);
const readBest = () => {
  try {
    return Number(localStorage.getItem(bestKey()) ?? 0) || 0;
  } catch (_error) {
    return 0;
  }
};
const keepBest = (value) => {
  if (value <= readBest()) return;
  try {
    localStorage.setItem(bestKey(), String(value));
  } catch (_error) {
    // Not remembered on this device; the run still counts here.
  }
};

const game = matching({ $, say, nameOf, language, records, pool: poolOf("country"), generator, hash, shuffle, asked, remember });

const secondsLeft = () => Math.max(0, Math.ceil((quiz.endsAt - Date.now()) / 1000));

function startGame(seed) {
  window.clearInterval(quiz.timer);
  state.seed = seed;
  $("seed").textContent = seed;
  if (countriesOnly.includes(state.kind)) state.mode = "country";
  const matchingGame = state.kind === "match";
  $("kind").value = state.kind;
  $("quiz-mode").hidden = countriesOnly.includes(state.kind);
  $("match").hidden = !matchingGame;
  $("scores").hidden = matchingGame;
  $("stage").hidden = matchingGame;
  $("shared").textContent = "";
  if (matchingGame) {
    game.start(seed);
    remember();
    return;
  }
  game.stop();
  const random = generator(hash(`${state.mode}|${seed}`));
  const pool = poolOf(state.mode, state.kind === "all");
  quiz.questions = CLASSIC.includes(state.kind)
    ? shuffle(pool, random)
        .slice(0, state.kind === "timed" ? pool.length : QUESTIONS)
        .map((answer) => ({ answer, options: shuffle([answer, ...shuffle(pool.filter((code) => code !== answer), random).slice(0, 3)], random), picked: null }))
    : questionsOf(state.kind, pool, records, random, shuffle);
  quiz.at = 0;
  quiz.score = 0;
  quiz.streak = 0;
  if (state.kind === "typed" || state.kind === "all") quiz.readName = answersFor(pool);
  quiz.over = false;
  if (state.kind === "timed") {
    quiz.endsAt = Date.now() + ROUND_SECONDS * 1000;
    quiz.timer = window.setInterval(tick, 250);
  }
  $("verdict").textContent = "";
  drawQuestion();
  remember();
}

function tick() {
  if (state.kind !== "timed" || quiz.over) return window.clearInterval(quiz.timer);
  if (secondsLeft() === 0) return endRound();
  $("progress").textContent = say("timer_left", { s: secondsLeft() });
}

function endRound() {
  window.clearInterval(quiz.timer);
  quiz.over = true;
  keepBest(quiz.score);
  drawQuestion();
}

function drawQuestion() {
  const kind = state.kind;
  const question = quiz.questions[quiz.at];
  const timed = kind === "timed";
  $("seed").textContent = state.seed;
  $("mode").value = state.mode;

  const all = kind === "all";
  const typed = all || kind === "typed";
  const pictures = ["name", "colours", "odd", "date"].includes(kind);
  $("best-label").textContent = say(timed || all ? "best_round" : "best");
  $("score").textContent = String(quiz.score);
  $("streak").textContent = String(quiz.streak);
  $("best").textContent = String(readBest());
  $("progress").textContent = timed ? say("timer_left", { s: secondsLeft() }) : say("progress", { n: quiz.at + 1, total: quiz.questions.length });
  const finished = timed && quiz.over;
  $("question").closest(".question").hidden = pictures || quiz.over;
  const hasPrompt = pictures || kind === "capital" || kind === "continent";
  $("prompt").hidden = !hasPrompt || finished;
  $("typed").hidden = !typed || quiz.over;
  $("choices").hidden = typed || finished;
  $("choices").classList.toggle("flags", pictures);
  $("swatches").hidden = kind !== "colours";
  if (all) {
    $("progress").textContent = say("all_progress", { score: quiz.score, total: quiz.questions.length });
    $("next").hidden = false;
    $("next").textContent = say(quiz.over ? "again" : "skip");
    if (quiz.over) {
      $("verdict").textContent = say("all_done", { total: quiz.score });
      return;
    }
  }
  if (finished) {
    $("verdict").textContent = say("timed_done", { score: quiz.score, asked: quiz.at + (question?.picked === null ? 0 : 1) });
    $("next").hidden = false;
    $("next").textContent = say("again");
    return;
  }
  const place = question.code ?? question.answer;
  const label = question.labels?.[question.answer][language.lang] ?? nameOf(place);
  const picture = $("question");
  if (!pictures) picture.src = fileOf(place);
  picture.style.clipPath = kind === "fragment" && question.picked === null
    ? ["inset(0 45% 30% 0)", "inset(20% 20% 20% 20%)", "inset(30% 0 0 45%)"][question.crop]
    : "";
  picture.alt = say(kind === "fragment" ? "kind_fragment" : "question");
  picture.dataset.code = place;
  if (hasPrompt) $("prompt").textContent = say(`prompt_${kind}`, { name: label, date: question.date });
  $("choices").setAttribute("aria-label", hasPrompt ? $("prompt").textContent : say("choices"));
  if (kind === "colours") {
    $("swatches").replaceChildren(...question.colours.map((colour) => {
      const swatch = document.createElement("span");
      swatch.dataset.colour = colour;
      swatch.textContent = say(`colour_${colour}`);
      return swatch;
    }));
  }
  $("prompt").lang = language.lang;
  $("prompt").dataset.code = question.answer;
  if (kind === "date") {
    $("prompt").dataset.place = place;
    $("prompt").dataset.date = question.date;
  }
  $("typed-label").textContent = say(all ? "any_name" : "typed_label");
  const answered = question.picked !== null;
  if (typed) {
    const input = $("typed-input");
    input.disabled = answered;
    $("typed-check").disabled = answered;
    if (!answered) input.value = "";
  }
  $("choices").replaceChildren(
    ...question.options.map((code, at) => {
      const button = Object.assign(document.createElement("button"), { type: "button", className: "fam-button choice" });
      const reason = question.reasons?.find((one) => one.code === code);
      if (reason) button.dataset.reason = JSON.stringify(reason);
      if (pictures) {
        const picture = Object.assign(document.createElement("img"), { src: kind === "date" ? MODULE_FILE(code) : fileOf(code), alt: "" });
        button.append(picture);
        button.setAttribute("aria-label", answered && kind !== "date" ? nameOf(code) : say("flag_number", { n: at + 1 }));
      } else button.textContent = question.labels?.[code][language.lang] ?? nameOf(code);
      button.lang = language.lang;
      button.dataset.code = code;
      button.setAttribute("data-testid", `choice-${at}`);
      if (answered) {
        button.disabled = true;
        if (code === question.answer) button.dataset.state = "right";
        else if (code === question.picked) button.dataset.state = "wrong";
      }
      button.addEventListener("click", () => answer(code));
      return button;
    }),
  );
  if (all) {
    if (state.tab === "quiz") $("typed-input").focus({ preventScroll: true });
    return;
  }
  const last = quiz.at === quiz.questions.length - 1;
  if (!answered) {
    if (!timed) $("verdict").textContent = "";
  } else {
    const right = question.picked === question.answer;
    let verdict = say(right ? "right" : "wrong", { name: label });
    if (kind === "odd") {
      const continent = CONTINENTS[NAMES[place].continent][language.lang];
      verdict = say(right ? "date_right" : "date_wrong") + " " + say("odd_result", { name: label, continent });
    } else if (kind === "date") verdict = say(right ? "date_right" : "date_wrong");
    else if (kind === "capital" || kind === "continent") verdict = say(right ? "right" : "place_wrong", { name: label });
    $("verdict").textContent = last && !timed ? `${verdict} ${say("done", { score: quiz.score, total: quiz.questions.length })}` : verdict;
  }
  $("next").hidden = !answered || timed;
  $("next").textContent = last ? say("again") : say("next");
  if (kind === "typed" && !answered && document.activeElement !== $("typed-input") && state.tab === "quiz") $("typed-input").focus({ preventScroll: true });
}

function answer(code) {
  const question = quiz.questions[quiz.at];
  if (question.picked !== null || quiz.over) return;
  if (state.kind === "timed" && secondsLeft() === 0) return endRound();
  question.picked = code;
  const right = code === question.answer;
  if (right) {
    quiz.score += 1;
    quiz.streak += 1;
    if (state.kind !== "timed") keepBest(quiz.streak);
  } else quiz.streak = 0;
  if (state.kind === "timed") {
    const verdict = right ? say("right", { name: nameOf(question.answer) }) : say("wrong", { name: nameOf(question.answer) });
    if (quiz.at === quiz.questions.length - 1) return endRound();
    quiz.at += 1;
    drawQuestion();
    $("verdict").textContent = verdict;
    $("choices").firstElementChild.focus({ preventScroll: true });
    return;
  }
  drawQuestion();
  $("next").focus();
}

$("next").addEventListener("click", () => {
  if (state.kind === "all" && !quiz.over) {
    $("verdict").textContent = "";
    advanceAll();
    return;
  }
  if (quiz.over || quiz.at === quiz.questions.length - 1) startGame(state.seed);
  else {
    quiz.at += 1;
    drawQuestion();
    if (state.kind !== "typed") $("choices").firstElementChild.focus({ preventScroll: true });
  }
});
function advanceAll() {
  const total = quiz.questions.length;
  for (let offset = 1; offset <= total; offset += 1) {
    const index = (quiz.at + offset) % total;
    if (quiz.questions[index].picked === null) {
      quiz.at = index;
      break;
    }
  }
  drawQuestion();
}

$("typed").addEventListener("submit", (event) => {
  event.preventDefault();
  const question = quiz.questions[quiz.at];
  if (quiz.over || question.picked !== null || $("typed-input").value.trim() === "") return;
  const code = quiz.readName($("typed-input").value);
  if (state.kind !== "all") return answer(code ?? "");
  const found = quiz.questions.find((one) => one.answer === code);
  if (!found || found.picked !== null) {
    quiz.streak = 0;
    $("streak").textContent = "0";
    $("verdict").textContent = say(found ? "already" : "try_name");
    $("typed-input").select();
    return;
  }
  found.picked = code;
  quiz.score += 1;
  quiz.streak += 1;
  keepBest(quiz.score);
  quiz.over = quiz.score === quiz.questions.length;
  $("verdict").textContent = say("right", { name: nameOf(code) });
  if (found === question && !quiz.over) advanceAll();
  else drawQuestion();
  if (quiz.over) $("next").focus();
});
$("kind").addEventListener("change", () => {
  state.kind = $("kind").value;
  startGame(state.seed ?? newSeed());
});
// Keyboard play: 1 to 4 pick the choices, and Enter goes on when a button has the focus elsewhere.
document.addEventListener("keydown", (event) => {
  if (state.tab !== "quiz" || state.kind === "match" || event.ctrlKey || event.metaKey || event.altKey || !/^[1-4]$/.test(event.key) || ["INPUT", "SELECT", "TEXTAREA"].includes(event.target.tagName)) return;
  const button = $("choices").querySelectorAll("button")[Number(event.key) - 1];
  if (button && !button.disabled && !$("choices").hidden) {
    event.preventDefault();
    button.click();
  }
});
$("mode").addEventListener("change", () => {
  state.mode = $("mode").value;
  startGame(state.seed ?? newSeed());
});
$("new-game").addEventListener("click", () => startGame(newSeed()));
$("daily").addEventListener("click", () => startGame(today()));
$("share").addEventListener("click", async () => {
  const query = new URLSearchParams({ tab: "quiz", mode: state.mode, ...(state.kind === "flag" ? {} : { kind: state.kind }), seed: state.seed, lang: language.lang });
  if (state.kind === "match") for (const [key, value] of game.parameters()) query.set(key, value);
  const url = `${location.origin}${location.pathname}?${query}`;
  try {
    await navigator.clipboard.writeText(url);
    $("shared").textContent = say("shared", { url });
  } catch (_error) {
    $("shared").textContent = say("share_failed", { url });
  }
});

// ----- The map ----------------------------------------------------------------------------------------------------

const CONTINENT_COLOURS = { AF: "#c9822b", AS: "#b5483d", EU: "#3f6fb5", NA: "#4c9a6a", OC: "#8a5cb0", SA: "#b99a1c" };
const FADED = "#d8d3c4";
const FLAG_SET = new Set(FLAG_CODES);
function hataCodeOf(country, region) {
  if (country === "world") return region.code;
  if (country === "gb") return BRITISH_COUNTRIES[region.group];
  if (country === "fr") return DEPARTMENTS[region.iso];
  return region.iso;
}
const mapState = { chizu: null, mount: null, resize: null, drawing: 0 };
const countryCodes = FLAG_CODES.filter((code) => groupOf(code) === "country");

function mapChips() {
  const counts = new Map();
  for (const code of countryCodes) {
    const { continent, subregion } = NAMES[code];
    counts.set(continent, (counts.get(continent) ?? 0) + 1);
    counts.set(subregion, (counts.get(subregion) ?? 0) + 1);
  }
  const select = $("map-subregion");
  const options = Object.entries(SUBREGIONS).map(([value, names]) => {
    const text = say("map_chip", { name: names[language.lang], n: counts.get(value) ?? 0 });
    return new Option(text, value);
  });
  options.sort((a, b) => a.text.localeCompare(b.text, language.lang));
  select.replaceChildren(new Option(say("map_subregion_all"), "all"), ...options);
  select.value = state.subregion;
  select.onchange = () => {
    state.subregion = select.value;
    state.continent = "all";
    state.map = "world";
    drawMap();
  };
  const chips = [["all", say("map_all", { n: countryCodes.length }), null], ...Object.keys(CONTINENT_COLOURS).map((value) => [value, say("map_chip", { name: CONTINENTS[value][language.lang], n: counts.get(value) ?? 0 }), CONTINENT_COLOURS[value]])];
  $("map-chips").replaceChildren(
    ...chips.map(([value, text, colour]) => {
      const button = Object.assign(document.createElement("button"), { type: "button", className: "fam-button chip", textContent: text });
      button.dataset.value = value;
      button.setAttribute("aria-pressed", String(state.subregion === "all" && state.continent === value));
      if (colour !== null) button.style.setProperty("--swatch", colour);
      button.addEventListener("click", () => {
        state.continent = value;
        state.subregion = "all";
        state.map = "world";
        remember();
        drawMap();
      });
      return button;
    }),
  );
}

function mapRegions() {
  const countries = Object.keys(mapState.chizu.COUNTRY_MAPS).map((value) => [value, say("map_regions_of", { name: nameOf(value.toUpperCase()) })]);
  $("map-regions").replaceChildren(
    ...[["world", say("map_world")], ...countries].map(([value, text]) => {
      const button = Object.assign(document.createElement("button"), { type: "button", className: "fam-button", textContent: text });
      button.dataset.value = value;
      button.lang = language.lang;
      button.setAttribute("aria-pressed", String(state.map === value));
      button.addEventListener("click", () => openMap(value));
      return button;
    }),
  );
}

async function openMap(country) {
  const fromDetail = $("detail").open;
  if (fromDetail) $("detail").close();
  state.map = country;
  remember();
  await drawMap();
  if (fromDetail && state.tab === "map") $("map-view").querySelector(".czm-stage")?.focus();
}

$("detail-regions").addEventListener("click", () => openMap(opened.toLowerCase()));

function showMapName(code) {
  const known = code !== null && FLAG_SET.has(code);
  $("map-flag").hidden = !known;
  if (known) {
    $("map-flag").src = fileOf(code);
    $("map-flag").alt = nameOf(code);
    $("map-name").textContent = nameOf(code);
    $("map-name").lang = language.lang;
  } else $("map-name").textContent = say(code === null ? "map_hint" : "map_no_flag");
}

function mapMarkers(regions, codes, colors, { zoom }) {
  const view = $("map-view");
  for (const marker of view.querySelectorAll(".map-marker")) marker.remove();
  if (zoom < 4) return;
  const stage = view.querySelector(".czm-stage").getBoundingClientRect();
  const controls = view.querySelector(".czm-controls").getBoundingClientRect();
  const placed = [];
  for (const group of view.querySelectorAll(".cz-region")) {
    const key = group.dataset.code;
    const code = codes.get(key);
    if (colors[key] === FADED || placed.some((one) => one.code === code)) continue;
    const { centroid, bbox, anchor } = regions.get(key);
    const matrix = group.getScreenCTM();
    if (!matrix) continue;
    const paths = [...group.querySelectorAll("path.cz-land")];
    const inset = paths.some((path) => path.hasAttribute("transform"));
    const bounds = inset ? group.getBBox() : { width: bbox[2] - bbox[0], height: bbox[3] - bbox[1] };
    if (bounds.width * matrix.a < 64 || bounds.height * matrix.d < 44) continue;
    let centre = new DOMPoint(...centroid);
    if (inset || !paths.some((path) => path.isPointInFill?.(centre))) {
      if (!anchor) continue;
      centre = new DOMPoint(...anchor);
      const onLand = paths.some((path) => {
        const screen = path.getScreenCTM();
        if (!screen) return false;
        const local = centre.matrixTransform(screen.inverse().multiply(matrix));
        return path.isPointInFill?.(local);
      });
      if (!onLand) continue;
    }
    const { x, y } = centre.matrixTransform(matrix);
    if (x < stage.left + 24 || x > stage.right - 24 || y < stage.top + 18 || y > stage.bottom - 18) continue;
    if (x > controls.left - 24 && y > controls.top - 18) continue;
    if (placed.some((one) => Math.abs(x - one.x) < 48 && Math.abs(y - one.y) < 34)) continue;
    const marker = document.createElementNS("http://www.w3.org/2000/svg", "image");
    marker.classList.add("map-marker");
    marker.setAttribute("href", fileOf(code));
    marker.setAttribute("x", String(centre.x - 21 / matrix.a));
    marker.setAttribute("y", String(centre.y - 14 / matrix.d));
    marker.setAttribute("width", String(42 / matrix.a));
    marker.setAttribute("height", String(28 / matrix.d));
    marker.setAttribute("aria-hidden", "true");
    group.append(marker);
    placed.push({ code, x, y });
  }
}

async function drawMap() {
  mapState.drawing += 1;
  const drawing = mapState.drawing;
  mapState.chizu ??= await import("./chizu/map.js");
  if (drawing !== mapState.drawing || state.tab !== "map") return;
  const { COUNTRY_MAPS, loadCountry, mapOutlines, mountChizu, WORLD } = mapState.chizu;
  const country = Object.hasOwn(COUNTRY_MAPS, state.map) ? state.map : "world";
  state.map = country;
  if (state.subregion !== "all") state.continent = "all";
  mapChips();
  mapRegions();
  const map = country === "world" ? WORLD : await loadCountry(country);
  if (drawing !== mapState.drawing || state.tab !== "map") return;
  // The map already caches its land anchors in the coordinates of the drawn insets.
  const outlines = mapOutlines(map);
  const regions = new Map(map.regions.map((region, index) => [region.code, { ...region, anchor: outlines[index].anchor }]));
  const codes = new Map();
  const colors = {};
  for (const region of map.regions) {
    const code = hataCodeOf(country, region);
    codes.set(region.code, code);
    const place = country === "world" ? NAMES[code] : NAMES[country.toUpperCase()];
    const highlighted = country !== "world" || (
      (state.continent === "all" || state.continent === place?.continent) &&
      (state.subregion === "all" || state.subregion === place?.subregion)
    );
    colors[region.code] = FLAG_SET.has(code) && highlighted ? CONTINENT_COLOURS[place?.continent] ?? FADED : FADED;
  }
  const preview = (key) => showMapName(key === null ? null : codes.get(key) ?? "");
  mapState.resize?.disconnect();
  mapState.mount?.destroy();
  mapState.mount = mountChizu($("map-view"), {
    map,
    language: language.lang,
    colors,
    onHover: preview,
    onFocus: preview,
    onView: (view) => mapMarkers(regions, codes, colors, view),
    keepSelection: false,
    onSelect: (key) => {
      mapState.mount.select(key);
      const code = codes.get(key);
      if (FLAG_SET.has(code)) showDetail(code);
    },
  });
  const mount = mapState.mount;
  mapState.resize = new ResizeObserver(() => mapMarkers(regions, codes, colors, mount.view()));
  mapState.resize.observe($("map-view").querySelector(".czm-stage"));
  showMapName(null);
  remember();
}

// ----- Words, and the first drawing ---------------------------------------------------------------------------

function docsLink() { document.querySelector('[data-say="pageDocs"]')?.setAttribute("href", language.lang === "ja" ? "docs/ja/index.html" : "docs/index.html"); }
function sayAll() {
  docsLink();
  fillSets();
  fillRegion();
  builder?.setLanguage(language.lang);
  drawGallery();
  drawLeftOut();
  if (state.kind === "match") game.translate();
  else if (quiz.questions.length > 0) drawQuestion();
  if (state.tab === "map") drawMap();
  if (opened !== null) showDetail(opened, openedVariant ?? undefined);
}

fillSets();
fillRegion();
drawGallery();
drawLeftOut();
// An address may name the tab as ?tab=quiz, which is how a shared game is written.
if (location.hash === "" && state.tab !== "gallery") {
  history.replaceState(history.state, "", `#${state.tab}`);
  dispatchEvent(new Event("hashchange"));
} else showTab(VIEWS[document.querySelector('[data-family-tabs] > [role="tablist"] > [aria-selected="true"]').getAttribute("aria-controls")] ?? "gallery");
docsLink();
document.querySelector("main").dataset.ready = "true";
