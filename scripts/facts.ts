import type { FlagFacts } from "../src/facts.ts";
import type { ColourName, ColourRecord } from "./colour-data.ts";
import type { FlagItem } from "./flag-claims.ts";
import { HISTORIC } from "./historic-flags.ts";
import { recentChanges } from "./recent-changes.ts";
import type { Measured, TagRecord } from "./tag-data.ts";

const text = (en: string, ja: string) => ({ en, ja });
const japan = "https://laws.e-gov.go.jp/law/411AC0000000127";
const india = "https://knowindia.india.gov.in/national-identity-elements/national-flag.php";
const us = "https://uscode.house.gov/view.xhtml?req=granuleid:USC-prelim-title4-section2";
const mississippi = "https://www.mdah.ms.gov/msflag";
const utah = "https://flag.utah.gov/content/";
const martinique = "https://www.collectivitedemartinique.mq/le-drapeau-et-lhymne-de-la-martinique-officiellement-adoptes-en-pleniere/";
const southAfrica = "https://www.gov.za/about-sa/national-symbols/national-flag";
const symbolGuide = "https://www.pmc.gov.au/government/australian-national-symbols/australian-national-flag";

const descriptions: Record<string, ReturnType<typeof text>> = {
  AF: text("A white emblem sits on the red centre stripe between black and green stripes.", "黒と緑の帯に挟まれた赤い帯の中央に白い紋章があります。"),
  AR: text("A golden sun sits on the white band between two pale blue bands.", "水色の2本の帯に挟まれた白い帯に金色の太陽があります。"),
  AU: text("The Union Jack, a large white star and the five stars of the Southern Cross lie on a blue field.", "青地にユニオンジャック、大きな白い星、南十字星の5つの星があります。"),
  BR: text("A blue globe with stars and a white ribbon sits inside a yellow diamond on green.", "緑地に黄色いひし形があり、その中に星と白い帯を描いた青い球があります。"),
  CA: text("Two red bands frame a white square with a red maple leaf in the middle.", "左右の赤い帯に挟まれた白い正方形の中央に赤いカエデの葉があります。"),
  CH: text("A white cross with four equal arms stands in the centre of a red square.", "赤い正方形の中央に、4本の腕が同じ長さの白い十字があります。"),
  CN: text("Four small yellow stars curve around a larger one at the upper left of a red field.", "赤地の左上で、4つの小さな黄色い星が大きな星を弧を描いて囲んでいます。"),
  "DE-BY": text("Blue and white diamonds fill the flag in slanting rows.", "青と白のひし形が斜めの列を作り、旗全体に並んでいます。"),
  DK: text("A white cross on red has its upright closer to the hoist.", "赤地に白い十字があり、縦の帯は旗ざお側に寄っています。"),
  FI: text("A blue cross on white has its upright closer to the hoist.", "白地に青い十字があり、縦の帯は旗ざお側に寄っています。"),
  "FR-BRE": text("Nine black and white stripes meet a white corner dotted with black ermine marks.", "黒と白の9本の帯が、黒いオコジョの模様を散らした左上の白い部分に接しています。"),
  GB: text("Red and white crosses run straight and diagonally across a blue field.", "青地に赤と白の十字が縦横と斜めに重なっています。"),
  HN: text("Five blue stars form an X on a white stripe between two blue stripes.", "2本の青い帯の間の白い帯に、青い星が5つ、X字に並んでいます。"),
  IN: text("A navy wheel with 24 spokes sits on the white stripe between saffron and green.", "サフラン色と緑の帯の間の白い帯に、24本のスポークがある紺色の車輪があります。"),
  JP: text("A red disc sits at the centre of a white rectangle.", "白い長方形の中央に赤い円があります。"),
  KG: text("A yellow sun with straight rays encloses the roof frame of a yurt on a red field.", "赤地に直線の光を放つ黄色い太陽があり、その中にユルトの屋根の骨組みが描かれています。"),
  KR: text("Four black trigrams surround a red and blue circle on white.", "白地に赤と青の円があり、周りに黒い三つの線からなる模様が4つあります。"),
  MF: text("Three vertical bands run blue, white and red from left to right.", "左から青、白、赤の3本の縦の帯が並んでいます。"),
  MX: text("An eagle holding a snake stands on a cactus in the white stripe of a green, white and red tricolour.", "緑・白・赤の縦三色旗の白い帯に、ヘビをくわえてサボテンに立つワシがあります。"),
  MQ: text("A red triangle at the hoist meets a green upper band and a black lower band.", "旗ざお側の赤い三角形に、上の緑の帯と下の黒い帯が接しています。"),
  NR: text("A thin yellow stripe crosses a blue field above a white twelve-pointed star near the hoist.", "青地を細い黄色の帯が横切り、その下の旗ざお寄りに先が12個ある白い星があります。"),
  NZ: text("Four red stars outlined in white sit to the right of the Union Jack on blue.", "青地にユニオンジャックがあり、その右に白い縁の赤い星が4つあります。"),
  SE: text("A yellow cross on blue has its upright closer to the hoist.", "青地に黄色い十字があり、縦の帯は旗ざお側に寄っています。"),
  SY: text("Three red stars line the white band between green above and black below.", "上の緑の帯と下の黒い帯の間の白い帯に、赤い星が3つ並んでいます。"),
  US: text("Thirteen red and white stripes run across the flag with fifty white stars in the blue upper corner.", "赤と白の帯が13本あり、左上の青い部分に白い星が50個あります。"),
  "US-MS": text("A white magnolia and a ring of stars fill the blue panel between red and gold bands.", "赤と金の帯に挟まれた青い部分に、白いモクレンと輪に並んだ星があります。"),
  "US-UT": text("A gold beehive sits in a hexagon over blue, white and red bands.", "青・白・赤の帯に重なる六角形の中に金色の蜂の巣箱があります。"),
  ZA: text("A green Y divides red and blue bands and borders a black triangle edged in gold.", "緑のY字が赤と青の帯を分け、金色の縁の黒い三角形に接しています。"),
};

const dates: Record<string, [string, string]> = {
  AU: ["1954-04-14", "https://www.nma.gov.au/defining-moments/resources/australian-flag-defined"],
  IN: ["1947-07-22", india],
  MQ: ["2023-02-02", martinique],
  NZ: ["1902-03-24", "https://www.wipo.int/wipolex/en/text/497108"],
  "US-UT": ["2024-03-09", "https://le.utah.gov/~2023/bills/static/SB0031.html"],
};
// Some timelines start at the first known use or a later change of shade.
// Only reuse dates that the cited law or government record gives for the design.
for (const code of ["BR", "CA", "DE", "EG", "ES", "GR", "IL", "JP", "KR", "LY", "MM", "MX", "NG", "PL", "PT", "SE", "TR", "US", "ZA"]) {
  const flag = HISTORIC[code]?.variants.find((one) => one.file === null && one.sourceKind === "official");
  if (flag?.from) dates[code] = [flag.from, flag.source];
}

const designers: Record<string, string> = {
  AD: "Napoleon III",
  AE: "Abdulla Mohammed Al Maainah",
  AG: "Sir Reginald Samuel",
  AM: "Stepan Malkhasyants",
  AO: "Henrique de Carvalho Santos",
  AR: "Manuel Belgrano",
  AW: "Whitney Smith",
  BR: "Raimundo Teixeira Mendes",
  CA: "George F. G. Stanley",
  CN: "Zeng Liansong",
  CV: "Pedro Gregório",
  IS: "Matthías Þórðarson",
  KG: "Shakiev N.T., Primov U.B.",
  LT: "Jonas Basanavičius, Tadas Daugirdas and Antanas Žmuidzinavičius",
  LV: "Ansis Cīrulis",
  NO: "Fredrik Meltzer",
  NZ: "Albert Hastings Markham",
  PT: "Columbano Bordalo Pinheiro",
  PW: "John Blau Skebong",
  SI: "Marko Pogačnik",
  SK: "Ladislav Čisárik and Ladislav Vrtel",
  "US-MS": "Rocky Vaughn, Sue Anna Joe, Dominique Pugh, Clay Moss, Kara Giles, Micah Whitson and the Mississippi Department of Archives and History",
  WS: "Malietoa Tanumafili II and Tupua Tamasese Meaʻole",
  ZA: "Frederick Brownell",
};

const usage: Record<string, FlagFacts["usage"]> = {
  AU: { status: "national", source: symbolGuide, whoMayFly: null },
  CA: { status: "national", source: "https://www.canada.ca/en/canadian-heritage/services/flag-canada-etiquette.html", whoMayFly: text("Anyone may fly it.", "誰でも掲げられます。") },
  IN: { status: "national", source: india, whoMayFly: null },
  JP: { status: "national", source: japan, whoMayFly: null },
  US: { status: "national", source: us, whoMayFly: null },
  MQ: { status: "state", source: martinique, whoMayFly: null },
  "US-MS": { status: "state", source: mississippi, whoMayFly: null },
  "US-UT": { status: "state", source: utah, whoMayFly: null },
  ZA: { status: "national", source: southAfrica, whoMayFly: null },
};

const useOf = (code: string, page: string): FlagFacts["usage"] => {
  if (usage[code]) return usage[code];
  if (code.startsWith("DE-")) return { status: "civil", source: page, whoMayFly: text("Anyone may fly it.", "誰でも掲げられます。") };
  if (code.startsWith("AT-")) return { status: "civil", source: page, whoMayFly: null };
  if ((code.startsWith("US-") || code.startsWith("BR-")) && code !== "US-DC" && code !== "BR-DF") return { status: "state", source: page, whoMayFly: null };
  if (code === "FR-BRE") return { status: "unofficial", source: page, whoMayFly: null };
  const official = HISTORIC[code]?.variants.find((one) => one.file === null && one.sourceKind === "official");
  return official ? { status: "national", source: official.source, whoMayFly: null } : null;
};

const indiaColours: Partial<Record<ColourName, ReturnType<typeof text>>> = {
  orange: text("Saffron stands for strength and courage.", "サフラン色は力と勇気を表します。"),
  white: text("White stands for peace and truth.", "白は平和と真実を表します。"),
  green: text("Green stands for fertility, growth and good fortune.", "緑は豊かさ、成長、幸運を表します。"),
};
const symbols: Record<string, FlagFacts["symbols"]> = {
  AU: [{ name: text("Commonwealth Star", "連邦の星"), meaning: text("Six points represent the states and one represents the territories.", "6つの先が州を、残る1つが準州を表します。") }],
  IN: [{ name: text("Ashoka Chakra", "アショーカ・チャクラ"), meaning: text("The wheel represents the law.", "車輪は法を表します。") }],
  US: [{ name: text("Stars", "星"), meaning: text("Each star stands for a state.", "星は1つずつ州を表します。") }],
};

const japanese: Record<ColourName, string> = {
  red: "赤", orange: "オレンジ", yellow: "黄", green: "緑", "light-blue": "水色", blue: "青", purple: "紫",
  brown: "茶", black: "黒", grey: "灰色", white: "白",
};
const motifs: Record<string, ReturnType<typeof text>> = {
  stars: text("stars", "星"), cross: text("a cross", "十字"), crescent: text("a crescent", "三日月"),
  sun: text("a sun", "太陽"), "coat-of-arms": text("a coat of arms", "紋章"), crown: text("a crown", "王冠"),
  plant: text("a plant", "植物"), animal: text("an animal", "動物"), emblem: text("an emblem", "記章"),
  text: text("lettering", "文字"), triangle: text("a triangle", "三角形"), circle: text("a circle", "円"),
};

const describe = (picture: Measured | undefined, colours: ColourRecord[], tags: TagRecord[]): FlagFacts["design"] => {
  const bands = picture?.across ?? picture?.down;
  if (bands?.length === 1 && colours.length === 1) {
    const name = colours[0]!.name;
    return text("The whole flag is " + name + ".", "旗全体が" + japanese[name] + "です。");
  }
  if (bands && bands.length > 1) {
    const names = bands.map(([hex]) => colours.find((one) => one.hex === hex)?.name);
    if (names.every((name) => name !== undefined)) {
      const across = picture?.across != null;
      return text(
        `The ${across ? "horizontal" : "vertical"} bands run ${names.join(", ")} from ${across ? "top to bottom" : "left to right"}.`,
        `${across ? "横の帯は上から" : "縦の帯は左から"}${names.map((name) => japanese[name!]).join("、")}の順です。`,
      );
    }
  }
  const motif = tags.find((one) => (one.source === "reviewed" || one.source === "wikidata") && motifs[one.tag] !== undefined);
  if (motif === undefined || colours.length === 0) return null;
  const shape = motifs[motif.tag];
  const names = [...new Set(colours.map((one) => one.name))];
  return text(
    `The flag shows ${shape.en} and uses ${names.join(", ")}.`,
    `旗には${shape.ja}があり、${names.map((name) => japanese[name]).join("、")}が使われています。`,
  );
};

const adoptionOf = (item: FlagItem | undefined): string | null => {
  if (item?.inception?.length !== 1) return null;
  const date = item.inception[0]!;
  if (!/^\d{4}(-\d{2}){0,2}$/.test(date)) return null;
  return date.length === 7 ? date.slice(0, 4) : date;
};

const factsOf = (code: string, page: string, picture: Measured | undefined, colours: ColourRecord[], tags: TagRecord[], items: FlagItem[]): FlagFacts => {
  const item = items.length === 1 ? items[0] : undefined;
  const source = item ? `https://www.wikidata.org/wiki/${item.flag}` : null;
  const adopted = dates[code]?.[0] ?? adoptionOf(item);
  const designer = designers[code] ?? (item?.designers?.join(", ") || null);
  const design = descriptions[code] ?? describe(picture, colours, tags);
  return {
    adopted, designer, design,
    colours: [...new Set(colours.map((one) => one.name))].map((name) => ({ name, meaning: code === "IN" ? indiaColours[name] ?? null : null })),
    symbols: symbols[code] ?? [],
    usage: useOf(code, page),
    sources: {
      adopted: dates[code]?.[1] ?? (adopted && source ? `${source}#P571` : null),
      designer: designers[code] ? page : designer && source ? `${source}#P287` : null,
      design: design ? page : null,
      colours: page,
      meanings: code === "IN" ? india : code === "US" ? us : code === "AU" ? symbolGuide : null,
    },
    changes: recentChanges.filter((event) => event.code === code).map(({ code: _code, ...event }) => event),
  };
};

export { factsOf };
