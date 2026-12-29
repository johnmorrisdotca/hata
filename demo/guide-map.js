// The link also works when the guide is read as Markdown.
const link = document.querySelector('main a[href^="https://johnmorrisdotca.github.io/hata/?lang="][href$="&tab=map"]');
if (link) {
  const [{ WORLD, mountChizu }, { flagUrl }, { flagName }] = await Promise.all([
    import("./chizu/map.js"),
    import("./dist/index.js"),
    import("./dist/names.js"),
  ]);
  const language = document.documentElement.lang;
  const base = new URL("./dist/svg/", import.meta.url).href;
  const map = document.createElement("div");
  map.id = "guide-map";
  const caption = document.createElement("p");
  caption.setAttribute("aria-live", "polite");
  const picture = document.createElement("img");
  picture.alt = "";
  picture.hidden = true;
  picture.style.height = "32px";
  picture.style.width = "auto";
  picture.style.verticalAlign = "middle";
  const name = document.createElement("span");
  caption.append(picture, " ", name);
  link.closest("p").before(map, caption);

  let selected = null;
  function show(code) {
    const url = code === null ? null : flagUrl(code, { base });
    picture.hidden = url === null;
    if (url !== null) picture.src = url;
    name.textContent = code === null ? "" : flagName(code, language) ?? code;
  }
  const preview = (code) => show(code ?? selected);
  mountChizu(map, {
    map: WORLD,
    language,
    colors: { JP: "#b5483d" },
    onHover: preview,
    onFocus: preview,
    onSelect: (code) => {
      selected = code;
      show(code);
    },
  });
  Object.assign(map.querySelector(".czm-stage").style, { width: "100%", minHeight: "260px" });
}
