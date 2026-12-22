// The catalogue vocabulary. Motif IDs are the evidence IDs in scripts/tag-config.ts, plus their broader stripe tag.
import { NAME_LANGUAGES } from "../src/names/languages.ts";

const TAG_LANGUAGES = ["en", "ja", ...NAME_LANGUAGES] as const;
type TagLanguage = (typeof TAG_LANGUAGES)[number];
type Localized<Value> = Readonly<Record<TagLanguage, Value>>;
type LocaleRow<Value> = readonly [
  en: Value, ja: Value, fr: Value, es: Value, de: Value, zhHans: Value, zhHant: Value, ko: Value, pt: Value, ar: Value, ru: Value,
];

function localized<Value>(read: (index: number) => Value): Localized<Value> {
  return Object.fromEntries(TAG_LANGUAGES.map((language, index) => [language, read(index)])) as Localized<Value>;
}

function tag<Id extends string>(id: Id, reading: string, labels: LocaleRow<string>, synonyms: LocaleRow<string>, parent?: string) {
  return {
    id, ...localized((index) => labels[index]!), reading, ...(parent === undefined ? {} : { parent }),
    search: localized((index) => synonyms[index]!.split("|")),
  };
}

/** The flag catalogue's tag labels, Japanese readings, synonyms and parent IDs. */
const TAGS = [
  tag("national", "こっき",
    ["National flag", "国旗", "Drapeau national", "Bandera nacional", "Nationalflagge", "国旗", "國旗", "국기", "Bandeira nacional", "علم وطني", "Национальный флаг"],
    ["national flags|country flag|country flags", "国の旗|kokki", "drapeaux nationaux", "banderas nacionales", "Nationalflaggen", "国家旗帜", "國家旗幟", "나라의 깃발", "bandeiras nacionais", "أعلام وطنية", "государственный флаг"]),
  tag("regional", "ちいきのはた",
    ["Regional flag", "地域の旗", "Drapeau régional", "Bandera regional", "Regionalflagge", "地区旗帜", "地區旗幟", "지역 깃발", "Bandeira regional", "علم إقليمي", "Региональный флаг"],
    ["regional flags|region flag|subdivision flags|territorial flags", "州の旗|県の旗", "drapeaux régionaux", "banderas regionales", "Regionalflaggen", "地方旗帜", "地方旗幟", "지방기", "bandeiras regionais", "أعلام إقليمية", "флаги регионов"]),
  tag("historical", "れきしのはた",
    ["Historical flag", "歴史の旗", "Drapeau historique", "Bandera histórica", "Historische Flagge", "历史旗帜", "歷史旗幟", "역사 속 깃발", "Bandeira histórica", "علم تاريخي", "Исторический флаг"],
    ["historical flags|historic flags|former flags", "昔の旗|むかしのはた", "anciens drapeaux", "banderas históricas", "historische Flaggen", "旧旗", "舊旗", "옛 깃발", "bandeiras históricas", "أعلام تاريخية", "исторические флаги"]),
  tag("organisation", "だんたいのはた",
    ["Organisation flag", "団体の旗", "Drapeau d’organisation", "Bandera de organización", "Flagge einer Organisation", "组织旗帜", "組織旗幟", "단체 깃발", "Bandeira de organização", "علم منظمة", "Флаг организации"],
    ["organisation flags|organization flag|organization flags", "組織の旗", "drapeaux d’organisations", "banderas de organizaciones", "Organisationsflaggen", "机构旗帜", "機構旗幟", "기관기", "bandeiras de organizações", "أعلام المنظمات", "флаги организаций"]),
  tag("maritime-signal", "ふねのしんごうき",
    ["Maritime signal flag", "船の信号旗", "Pavillon de signalisation maritime", "Bandera de señales marítimas", "Maritime Signalflagge", "海上信号旗", "海上信號旗", "해상 신호기", "Bandeira de sinalização marítima", "علم إشارة بحري", "Морской сигнальный флаг"],
    ["signal flags|signal flag|maritime signal flags|nautical flags", "信号旗|しんごうき|shingouki", "pavillons de signalisation", "banderas de señales", "Signalflaggen", "航海信号旗", "航海信號旗", "신호기", "bandeiras de sinalização", "أعلام الإشارة البحرية", "сигнальные флаги"]),
  tag("samurai", "さむらいのはた",
    ["Samurai banner", "侍の旗", "Bannière de samouraï", "Estandarte samurái", "Samurai-Banner", "武士旗帜", "武士旗幟", "사무라이 깃발", "Estandarte samurai", "راية الساموراي", "Знамя самурая"],
    ["samurai flags|samurai banners", "武将の旗|ぶしょうのはた", "bannières de samouraïs", "banderas samuráis", "Samuraiflaggen", "日本武士旗", "日本武士旗", "무사 깃발", "bandeiras samurais", "رايات الساموراي", "знамёна самураев"], "historical"),
  tag("military", "ぐんのはた",
    ["Military flag", "軍の旗", "Drapeau militaire", "Bandera militar", "Militärflagge", "军旗", "軍旗", "군기", "Bandeira militar", "علم عسكري", "Военный флаг"],
    ["military flags|service flags", "軍旗|ぐんき", "drapeaux militaires", "banderas militares", "Militärflaggen", "军用旗帜", "軍用旗幟", "군대 깃발", "bandeiras militares", "أعلام عسكرية", "военные флаги"]),
  tag("medieval", "ちゅうせいのはた",
    ["Medieval flag", "中世の旗", "Drapeau médiéval", "Bandera medieval", "Mittelalterliche Flagge", "中世纪旗帜", "中世紀旗幟", "중세 깃발", "Bandeira medieval", "علم من العصور الوسطى", "Средневековый флаг"],
    ["medieval flags|medieval banners", "中世ののぼり", "bannières médiévales", "estandartes medievales", "mittelalterliche Banner", "中世纪旗", "中世紀旗", "중세 군기", "estandartes medievais", "رايات العصور الوسطى", "средневековые знамёна"], "historical"),
  tag("plain", "もようのないはた",
    ["Plain flag", "模様のない旗", "Drapeau sans motif", "Bandera sin motivos", "Flagge ohne Motiv", "无图案旗帜", "無圖案旗幟", "무늬 없는 깃발", "Bandeira sem motivo", "علم بلا رموز", "Флаг без символов"],
    ["plain flags|unadorned flags", "飾りのない旗", "drapeaux sans emblème", "banderas sin emblemas", "Flaggen ohne Emblem", "无徽记旗帜", "無徽記旗幟", "문장 없는 깃발", "bandeiras sem emblema", "أعلام بلا شعارات", "флаги без эмблем"]),
  tag("stripes", "しまもよう",
    ["Stripes", "しま模様", "Bandes", "Franjas", "Streifen", "条纹", "條紋", "줄무늬", "Faixas", "خطوط", "Полосы"],
    ["stripe|striped|striped flags", "縞|しま", "rayures", "rayas", "gestreifte Flaggen", "条带", "條帶", "띠무늬", "listras", "أشرطة", "полосатые флаги"]),
  tag("stripes-horizontal", "よこじま",
    ["Horizontal stripes", "横じま", "Bandes horizontales", "Franjas horizontales", "Waagerechte Streifen", "横条纹", "橫條紋", "가로 줄무늬", "Faixas horizontais", "خطوط أفقية", "Горизонтальные полосы"],
    ["horizontal bands", "横縞", "rayures horizontales", "rayas horizontales", "Horizontalstreifen", "横纹", "橫紋", "가로띠", "listras horizontais", "أشرطة أفقية", "горизонтальные ленты"], "stripes"),
  tag("stripes-vertical", "たてじま",
    ["Vertical stripes", "縦じま", "Bandes verticales", "Franjas verticales", "Senkrechte Streifen", "竖条纹", "直條紋", "세로 줄무늬", "Faixas verticais", "خطوط عمودية", "Вертикальные полосы"],
    ["vertical bands", "縦縞", "rayures verticales", "rayas verticales", "Vertikalstreifen", "竖纹", "縱紋", "세로띠", "listras verticais", "أشرطة عمودية", "вертикальные ленты"], "stripes"),
  tag("stripes-diagonal", "ななめのしま",
    ["Diagonal stripes", "斜めのしま", "Bandes diagonales", "Franjas diagonales", "Diagonale Streifen", "斜条纹", "斜條紋", "대각선 줄무늬", "Faixas diagonais", "خطوط مائلة", "Диагональные полосы"],
    ["diagonal stripe|diagonal bands", "斜めじま", "rayures obliques", "rayas diagonales", "Diagonalstreifen", "斜纹", "斜紋", "비스듬한 줄무늬", "listras diagonais", "أشرطة قطرية", "косые полосы"], "stripes"),
  tag("cross", "じゅうじ",
    ["Cross", "十字", "Croix", "Cruz", "Kreuz", "十字", "十字", "십자", "Cruz", "صليب", "Крест"],
    ["crosses", "十字形", "drapeau à croix", "cruces", "Kreuze", "十字形", "十字形", "십자가", "cruzes", "صلبان", "кресты"]),
  tag("nordic-cross", "ほくおうじゅうじ",
    ["Nordic cross", "北欧十字", "Croix nordique", "Cruz nórdica", "Nordisches Kreuz", "北欧十字", "北歐十字", "북유럽 십자", "Cruz nórdica", "صليب إسكندنافي", "Скандинавский крест"],
    ["Scandinavian cross|Nordic crosses", "北欧の十字|hokuou juuji", "croix scandinave", "cruz escandinava", "Skandinavisches Kreuz", "斯堪的纳维亚十字", "斯堪地那維亞十字", "스칸디나비아 십자", "cruz escandinava", "الصليب النوردي", "северный крест"], "cross"),
  tag("saltire", "えっくすがたのじゅうじ",
    ["Saltire", "X形の十字", "Sautoir", "Aspa", "Schrägkreuz", "斜十字", "斜十字", "대각선 십자", "Aspa", "صليب مائل", "Косой крест"],
    ["saltires|diagonal cross|St Andrew’s cross", "斜め十字", "croix de Saint-André", "cruz de San Andrés", "Andreaskreuz", "圣安德烈十字", "聖安德烈十字", "성 안드레아 십자가", "cruz de Santo André", "صليب القديس أندراوس", "Андреевский крест"], "cross"),
  tag("canton", "さおがわのうえのしかく",
    ["Canton", "竿側の上の四角", "Canton", "Cantón", "Oberecke", "旗角", "旗角", "깃대 쪽 위 사각형", "Cantão", "ركن العلم", "Крыж"],
    ["cantons|upper hoist corner", "カントン", "coin supérieur côté hampe", "esquina superior del asta", "Gösch", "旗杆侧上角", "旗桿側上角", "깃대 쪽 위 모서리", "canto superior junto à haste", "الزاوية العليا عند السارية", "верхний угол у древка"]),
  tag("stars", "ほし",
    ["Stars", "星", "Étoiles", "Estrellas", "Sterne", "星星", "星星", "별", "Estrelas", "نجوم", "Звёзды"],
    ["star|constellation", "星の模様|ほしのもよう", "étoile", "estrella", "Stern", "星形", "星形", "별 모양", "estrela", "نجمة", "звезда"]),
  tag("crescent", "みかづき",
    ["Crescent", "三日月", "Croissant", "Media luna", "Halbmond", "新月", "新月", "초승달", "Crescente", "هلال", "Полумесяц"],
    ["crescent moon|crescents", "月の形", "croissant de lune", "creciente lunar", "Mondsichel", "月牙", "月牙", "초승달 모양", "lua crescente", "هلال القمر", "лунный серп"]),
  tag("sun", "たいよう",
    ["Sun", "太陽", "Soleil", "Sol", "Sonne", "太阳", "太陽", "태양", "Sol", "شمس", "Солнце"],
    ["suns|sun disc|sun disk", "太陽の印", "disque solaire", "disco solar", "Sonnenscheibe", "日轮", "日輪", "해", "disco solar", "قرص الشمس", "солнечный диск"]),
  tag("circle", "まる",
    ["Circle", "丸", "Cercle", "Círculo", "Kreis", "圆形", "圓形", "원", "Círculo", "دائرة", "Круг"],
    ["circles|disc|disk|roundel", "円|まるい形", "disque", "disco", "Scheibe", "圆盘", "圓盤", "원형", "disco", "قرص", "диск"]),
  tag("triangle", "さんかく",
    ["Triangle", "三角", "Triangle", "Triángulo", "Dreieck", "三角形", "三角形", "삼각형", "Triângulo", "مثلث", "Треугольник"],
    ["triangles|triangular", "三角形|さんかくけい", "triangles", "triángulos", "Dreiecke", "三角图案", "三角圖案", "세모", "triângulos", "مثلثات", "треугольники"]),
  tag("emblem", "しるし",
    ["Emblem", "しるし", "Emblème", "Emblema", "Emblem", "徽记", "徽記", "상징", "Emblema", "شعار", "Эмблема"],
    ["emblems|badge|seal", "シンボル|紋章付き", "insigne", "distintivo", "Abzeichen", "标志", "標誌", "표장", "distintivo", "شارة", "эмблемы"]),
  tag("coat-of-arms", "もんしょう",
    ["Coat of arms", "紋章", "Armoiries", "Escudo de armas", "Wappen", "纹章", "紋章", "문장", "Brasão de armas", "شعار نبالة", "Герб"],
    ["coats of arms|heraldry", "西洋の紋章", "blason", "blasón", "Heraldik", "盾徽", "盾徽", "방패 문장", "brasão", "شعارات النبالة", "гербы"], "emblem"),
  tag("animal", "どうぶつ",
    ["Animal", "動物", "Animal", "Animal", "Tier", "动物", "動物", "동물", "Animal", "حيوان", "Животное"],
    ["animals|bird|birds", "生き物|いきもの", "animaux", "animales", "Tiere", "禽兽", "禽獸", "짐승", "animais", "حيوانات", "животные"]),
  tag("plant", "しょくぶつ",
    ["Plant", "植物", "Plante", "Planta", "Pflanze", "植物", "植物", "식물", "Planta", "نبات", "Растение"],
    ["plants|flora", "草木|くさき", "plantes", "plantas", "Pflanzen", "花草树木", "花草樹木", "초목", "plantas", "نباتات", "растения"]),
  tag("building", "たてもの",
    ["Building", "建物", "Bâtiment", "Edificio", "Gebäude", "建筑", "建築", "건물", "Edifício", "مبنى", "Здание"],
    ["buildings|architecture", "建造物", "édifice", "edificios", "Bauwerk", "建筑物", "建築物", "건축물", "edifícios", "مبان", "здания"]),
  tag("weapon", "ぶき",
    ["Weapon", "武器", "Arme", "Arma", "Waffe", "武器", "武器", "무기", "Arma", "سلاح", "Оружие"],
    ["weapons", "武具|ぶぐ", "armes", "armas", "Waffen", "兵器", "兵器", "병기", "armas", "أسلحة", "вооружение"]),
  tag("crown", "おうかん",
    ["Crown", "王冠", "Couronne", "Corona", "Krone", "王冠", "王冠", "왕관", "Coroa", "تاج", "Корона"],
    ["crowns", "王さまの冠", "couronnes", "coronas", "Kronen", "皇冠", "皇冠", "임금의 관", "coroas", "تيجان", "короны"]),
  tag("map", "ちず",
    ["Map", "地図", "Carte", "Mapa", "Landkarte", "地图", "地圖", "지도", "Mapa", "خريطة", "Карта"],
    ["maps|land outline", "土地の形", "cartes géographiques", "mapas", "Landkarten", "地形轮廓", "地形輪廓", "땅의 윤곽", "mapas", "خرائط", "карты"]),
  tag("text", "もじ",
    ["Text", "文字", "Texte", "Texto", "Schrift", "文字", "文字", "글자", "Texto", "نص", "Надпись"],
    ["lettering|inscription|written character", "字|じ", "inscription", "inscripción", "Inschrift", "题字", "題字", "문자", "inscrição", "كتابة", "надписи"]),
] as const;

/** A stable catalogue tag ID, used by a flag's tagIds. */
type FlagTagId = (typeof TAGS)[number]["id"];

export { TAG_LANGUAGES, TAGS };
export type { FlagTagId };
