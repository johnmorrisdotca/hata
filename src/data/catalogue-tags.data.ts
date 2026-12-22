// Made by scripts/build-catalogue-tags.ts. Do not edit by hand.
/**
 * A stable catalogue tag ID.
 *
 * @example
 * ```ts
 * import type { FlagTagId } from "@johnmorrisdotca/hata/search";
 * const tag: FlagTagId = "nordic-cross";
 * console.log(tag);
 * ```
 */
export type FlagTagId = "national" | "regional" | "historical" | "organisation" | "maritime-signal" | "samurai" | "military" | "medieval" | "plain" | "stripes" | "stripes-horizontal" | "stripes-vertical" | "stripes-diagonal" | "cross" | "nordic-cross" | "saltire" | "canton" | "stars" | "crescent" | "sun" | "circle" | "triangle" | "emblem" | "coat-of-arms" | "animal" | "plant" | "building" | "weapon" | "crown" | "map" | "text";
/**
 * One of the languages used on a catalogue tag.
 *
 * @example
 * ```ts
 * import { TAGS, type FlagTagLanguage } from "@johnmorrisdotca/hata/search";
 * const language: FlagTagLanguage = "fr";
 * console.log(TAGS[0]?.[language]);
 * ```
 */
export type FlagTagLanguage = "en" | "ja" | "fr" | "es" | "de" | "zh-Hans" | "zh-Hant" | "ko" | "pt" | "ar" | "ru";
/**
 * A catalogue tag with localized labels, search words, a Japanese reading and an optional parent.
 *
 * @example
 * ```ts
 * import { TAGS, type FlagTagDefinition } from "@johnmorrisdotca/hata/manifest";
 * const tag: FlagTagDefinition | undefined = TAGS.find((one) => one.id === "saltire");
 * console.log(tag?.parent); // "cross"
 * ```
 */
export type FlagTagDefinition = Readonly<Record<FlagTagLanguage, string> & {
  id: FlagTagId;
  reading: string;
  parent?: FlagTagId;
  search: Readonly<Record<FlagTagLanguage, readonly string[]>>;
}>;

const definitions: readonly FlagTagDefinition[] = [
  {"id":"national","en":"National flag","ja":"国旗","fr":"Drapeau national","es":"Bandera nacional","de":"Nationalflagge","zh-Hans":"国旗","zh-Hant":"國旗","ko":"국기","pt":"Bandeira nacional","ar":"علم وطني","ru":"Национальный флаг","reading":"こっき","search":{"en":["national flags","country flag","country flags"],"ja":["国の旗","kokki"],"fr":["drapeaux nationaux"],"es":["banderas nacionales"],"de":["Nationalflaggen"],"zh-Hans":["国家旗帜"],"zh-Hant":["國家旗幟"],"ko":["나라의 깃발"],"pt":["bandeiras nacionais"],"ar":["أعلام وطنية"],"ru":["государственный флаг"]}},
  {"id":"regional","en":"Regional flag","ja":"地域の旗","fr":"Drapeau régional","es":"Bandera regional","de":"Regionalflagge","zh-Hans":"地区旗帜","zh-Hant":"地區旗幟","ko":"지역 깃발","pt":"Bandeira regional","ar":"علم إقليمي","ru":"Региональный флаг","reading":"ちいきのはた","search":{"en":["regional flags","region flag","subdivision flags","territorial flags"],"ja":["州の旗","県の旗"],"fr":["drapeaux régionaux"],"es":["banderas regionales"],"de":["Regionalflaggen"],"zh-Hans":["地方旗帜"],"zh-Hant":["地方旗幟"],"ko":["지방기"],"pt":["bandeiras regionais"],"ar":["أعلام إقليمية"],"ru":["флаги регионов"]}},
  {"id":"historical","en":"Historical flag","ja":"歴史の旗","fr":"Drapeau historique","es":"Bandera histórica","de":"Historische Flagge","zh-Hans":"历史旗帜","zh-Hant":"歷史旗幟","ko":"역사 속 깃발","pt":"Bandeira histórica","ar":"علم تاريخي","ru":"Исторический флаг","reading":"れきしのはた","search":{"en":["historical flags","historic flags","former flags"],"ja":["昔の旗","むかしのはた"],"fr":["anciens drapeaux"],"es":["banderas históricas"],"de":["historische Flaggen"],"zh-Hans":["旧旗"],"zh-Hant":["舊旗"],"ko":["옛 깃발"],"pt":["bandeiras históricas"],"ar":["أعلام تاريخية"],"ru":["исторические флаги"]}},
  {"id":"organisation","en":"Organisation flag","ja":"団体の旗","fr":"Drapeau d’organisation","es":"Bandera de organización","de":"Flagge einer Organisation","zh-Hans":"组织旗帜","zh-Hant":"組織旗幟","ko":"단체 깃발","pt":"Bandeira de organização","ar":"علم منظمة","ru":"Флаг организации","reading":"だんたいのはた","search":{"en":["organisation flags","organization flag","organization flags"],"ja":["組織の旗"],"fr":["drapeaux d’organisations"],"es":["banderas de organizaciones"],"de":["Organisationsflaggen"],"zh-Hans":["机构旗帜"],"zh-Hant":["機構旗幟"],"ko":["기관기"],"pt":["bandeiras de organizações"],"ar":["أعلام المنظمات"],"ru":["флаги организаций"]}},
  {"id":"maritime-signal","en":"Maritime signal flag","ja":"船の信号旗","fr":"Pavillon de signalisation maritime","es":"Bandera de señales marítimas","de":"Maritime Signalflagge","zh-Hans":"海上信号旗","zh-Hant":"海上信號旗","ko":"해상 신호기","pt":"Bandeira de sinalização marítima","ar":"علم إشارة بحري","ru":"Морской сигнальный флаг","reading":"ふねのしんごうき","search":{"en":["signal flags","signal flag","maritime signal flags","nautical flags"],"ja":["信号旗","しんごうき","shingouki"],"fr":["pavillons de signalisation"],"es":["banderas de señales"],"de":["Signalflaggen"],"zh-Hans":["航海信号旗"],"zh-Hant":["航海信號旗"],"ko":["신호기"],"pt":["bandeiras de sinalização"],"ar":["أعلام الإشارة البحرية"],"ru":["сигнальные флаги"]}},
  {"id":"samurai","en":"Samurai banner","ja":"侍の旗","fr":"Bannière de samouraï","es":"Estandarte samurái","de":"Samurai-Banner","zh-Hans":"武士旗帜","zh-Hant":"武士旗幟","ko":"사무라이 깃발","pt":"Estandarte samurai","ar":"راية الساموراي","ru":"Знамя самурая","reading":"さむらいのはた","parent":"historical","search":{"en":["samurai flags","samurai banners"],"ja":["武将の旗","ぶしょうのはた"],"fr":["bannières de samouraïs"],"es":["banderas samuráis"],"de":["Samuraiflaggen"],"zh-Hans":["日本武士旗"],"zh-Hant":["日本武士旗"],"ko":["무사 깃발"],"pt":["bandeiras samurais"],"ar":["رايات الساموراي"],"ru":["знамёна самураев"]}},
  {"id":"military","en":"Military flag","ja":"軍の旗","fr":"Drapeau militaire","es":"Bandera militar","de":"Militärflagge","zh-Hans":"军旗","zh-Hant":"軍旗","ko":"군기","pt":"Bandeira militar","ar":"علم عسكري","ru":"Военный флаг","reading":"ぐんのはた","search":{"en":["military flags","service flags"],"ja":["軍旗","ぐんき"],"fr":["drapeaux militaires"],"es":["banderas militares"],"de":["Militärflaggen"],"zh-Hans":["军用旗帜"],"zh-Hant":["軍用旗幟"],"ko":["군대 깃발"],"pt":["bandeiras militares"],"ar":["أعلام عسكرية"],"ru":["военные флаги"]}},
  {"id":"medieval","en":"Medieval flag","ja":"中世の旗","fr":"Drapeau médiéval","es":"Bandera medieval","de":"Mittelalterliche Flagge","zh-Hans":"中世纪旗帜","zh-Hant":"中世紀旗幟","ko":"중세 깃발","pt":"Bandeira medieval","ar":"علم من العصور الوسطى","ru":"Средневековый флаг","reading":"ちゅうせいのはた","parent":"historical","search":{"en":["medieval flags","medieval banners"],"ja":["中世ののぼり"],"fr":["bannières médiévales"],"es":["estandartes medievales"],"de":["mittelalterliche Banner"],"zh-Hans":["中世纪旗"],"zh-Hant":["中世紀旗"],"ko":["중세 군기"],"pt":["estandartes medievais"],"ar":["رايات العصور الوسطى"],"ru":["средневековые знамёна"]}},
  {"id":"plain","en":"Plain flag","ja":"模様のない旗","fr":"Drapeau sans motif","es":"Bandera sin motivos","de":"Flagge ohne Motiv","zh-Hans":"无图案旗帜","zh-Hant":"無圖案旗幟","ko":"무늬 없는 깃발","pt":"Bandeira sem motivo","ar":"علم بلا رموز","ru":"Флаг без символов","reading":"もようのないはた","search":{"en":["plain flags","unadorned flags"],"ja":["飾りのない旗"],"fr":["drapeaux sans emblème"],"es":["banderas sin emblemas"],"de":["Flaggen ohne Emblem"],"zh-Hans":["无徽记旗帜"],"zh-Hant":["無徽記旗幟"],"ko":["문장 없는 깃발"],"pt":["bandeiras sem emblema"],"ar":["أعلام بلا شعارات"],"ru":["флаги без эмблем"]}},
  {"id":"stripes","en":"Stripes","ja":"しま模様","fr":"Bandes","es":"Franjas","de":"Streifen","zh-Hans":"条纹","zh-Hant":"條紋","ko":"줄무늬","pt":"Faixas","ar":"خطوط","ru":"Полосы","reading":"しまもよう","search":{"en":["stripe","striped","striped flags"],"ja":["縞","しま"],"fr":["rayures"],"es":["rayas"],"de":["gestreifte Flaggen"],"zh-Hans":["条带"],"zh-Hant":["條帶"],"ko":["띠무늬"],"pt":["listras"],"ar":["أشرطة"],"ru":["полосатые флаги"]}},
  {"id":"stripes-horizontal","en":"Horizontal stripes","ja":"横じま","fr":"Bandes horizontales","es":"Franjas horizontales","de":"Waagerechte Streifen","zh-Hans":"横条纹","zh-Hant":"橫條紋","ko":"가로 줄무늬","pt":"Faixas horizontais","ar":"خطوط أفقية","ru":"Горизонтальные полосы","reading":"よこじま","parent":"stripes","search":{"en":["horizontal bands"],"ja":["横縞"],"fr":["rayures horizontales"],"es":["rayas horizontales"],"de":["Horizontalstreifen"],"zh-Hans":["横纹"],"zh-Hant":["橫紋"],"ko":["가로띠"],"pt":["listras horizontais"],"ar":["أشرطة أفقية"],"ru":["горизонтальные ленты"]}},
  {"id":"stripes-vertical","en":"Vertical stripes","ja":"縦じま","fr":"Bandes verticales","es":"Franjas verticales","de":"Senkrechte Streifen","zh-Hans":"竖条纹","zh-Hant":"直條紋","ko":"세로 줄무늬","pt":"Faixas verticais","ar":"خطوط عمودية","ru":"Вертикальные полосы","reading":"たてじま","parent":"stripes","search":{"en":["vertical bands"],"ja":["縦縞"],"fr":["rayures verticales"],"es":["rayas verticales"],"de":["Vertikalstreifen"],"zh-Hans":["竖纹"],"zh-Hant":["縱紋"],"ko":["세로띠"],"pt":["listras verticais"],"ar":["أشرطة عمودية"],"ru":["вертикальные ленты"]}},
  {"id":"stripes-diagonal","en":"Diagonal stripes","ja":"斜めのしま","fr":"Bandes diagonales","es":"Franjas diagonales","de":"Diagonale Streifen","zh-Hans":"斜条纹","zh-Hant":"斜條紋","ko":"대각선 줄무늬","pt":"Faixas diagonais","ar":"خطوط مائلة","ru":"Диагональные полосы","reading":"ななめのしま","parent":"stripes","search":{"en":["diagonal stripe","diagonal bands"],"ja":["斜めじま"],"fr":["rayures obliques"],"es":["rayas diagonales"],"de":["Diagonalstreifen"],"zh-Hans":["斜纹"],"zh-Hant":["斜紋"],"ko":["비스듬한 줄무늬"],"pt":["listras diagonais"],"ar":["أشرطة قطرية"],"ru":["косые полосы"]}},
  {"id":"cross","en":"Cross","ja":"十字","fr":"Croix","es":"Cruz","de":"Kreuz","zh-Hans":"十字","zh-Hant":"十字","ko":"십자","pt":"Cruz","ar":"صليب","ru":"Крест","reading":"じゅうじ","search":{"en":["crosses"],"ja":["十字形"],"fr":["drapeau à croix"],"es":["cruces"],"de":["Kreuze"],"zh-Hans":["十字形"],"zh-Hant":["十字形"],"ko":["십자가"],"pt":["cruzes"],"ar":["صلبان"],"ru":["кресты"]}},
  {"id":"nordic-cross","en":"Nordic cross","ja":"北欧十字","fr":"Croix nordique","es":"Cruz nórdica","de":"Nordisches Kreuz","zh-Hans":"北欧十字","zh-Hant":"北歐十字","ko":"북유럽 십자","pt":"Cruz nórdica","ar":"صليب إسكندنافي","ru":"Скандинавский крест","reading":"ほくおうじゅうじ","parent":"cross","search":{"en":["Scandinavian cross","Nordic crosses"],"ja":["北欧の十字","hokuou juuji"],"fr":["croix scandinave"],"es":["cruz escandinava"],"de":["Skandinavisches Kreuz"],"zh-Hans":["斯堪的纳维亚十字"],"zh-Hant":["斯堪地那維亞十字"],"ko":["스칸디나비아 십자"],"pt":["cruz escandinava"],"ar":["الصليب النوردي"],"ru":["северный крест"]}},
  {"id":"saltire","en":"Saltire","ja":"X形の十字","fr":"Sautoir","es":"Aspa","de":"Schrägkreuz","zh-Hans":"斜十字","zh-Hant":"斜十字","ko":"대각선 십자","pt":"Aspa","ar":"صليب مائل","ru":"Косой крест","reading":"えっくすがたのじゅうじ","parent":"cross","search":{"en":["saltires","diagonal cross","St Andrew’s cross"],"ja":["斜め十字"],"fr":["croix de Saint-André"],"es":["cruz de San Andrés"],"de":["Andreaskreuz"],"zh-Hans":["圣安德烈十字"],"zh-Hant":["聖安德烈十字"],"ko":["성 안드레아 십자가"],"pt":["cruz de Santo André"],"ar":["صليب القديس أندراوس"],"ru":["Андреевский крест"]}},
  {"id":"canton","en":"Canton","ja":"竿側の上の四角","fr":"Canton","es":"Cantón","de":"Oberecke","zh-Hans":"旗角","zh-Hant":"旗角","ko":"깃대 쪽 위 사각형","pt":"Cantão","ar":"ركن العلم","ru":"Крыж","reading":"さおがわのうえのしかく","search":{"en":["cantons","upper hoist corner"],"ja":["カントン"],"fr":["coin supérieur côté hampe"],"es":["esquina superior del asta"],"de":["Gösch"],"zh-Hans":["旗杆侧上角"],"zh-Hant":["旗桿側上角"],"ko":["깃대 쪽 위 모서리"],"pt":["canto superior junto à haste"],"ar":["الزاوية العليا عند السارية"],"ru":["верхний угол у древка"]}},
  {"id":"stars","en":"Stars","ja":"星","fr":"Étoiles","es":"Estrellas","de":"Sterne","zh-Hans":"星星","zh-Hant":"星星","ko":"별","pt":"Estrelas","ar":"نجوم","ru":"Звёзды","reading":"ほし","search":{"en":["star","constellation"],"ja":["星の模様","ほしのもよう"],"fr":["étoile"],"es":["estrella"],"de":["Stern"],"zh-Hans":["星形"],"zh-Hant":["星形"],"ko":["별 모양"],"pt":["estrela"],"ar":["نجمة"],"ru":["звезда"]}},
  {"id":"crescent","en":"Crescent","ja":"三日月","fr":"Croissant","es":"Media luna","de":"Halbmond","zh-Hans":"新月","zh-Hant":"新月","ko":"초승달","pt":"Crescente","ar":"هلال","ru":"Полумесяц","reading":"みかづき","search":{"en":["crescent moon","crescents"],"ja":["月の形"],"fr":["croissant de lune"],"es":["creciente lunar"],"de":["Mondsichel"],"zh-Hans":["月牙"],"zh-Hant":["月牙"],"ko":["초승달 모양"],"pt":["lua crescente"],"ar":["هلال القمر"],"ru":["лунный серп"]}},
  {"id":"sun","en":"Sun","ja":"太陽","fr":"Soleil","es":"Sol","de":"Sonne","zh-Hans":"太阳","zh-Hant":"太陽","ko":"태양","pt":"Sol","ar":"شمس","ru":"Солнце","reading":"たいよう","search":{"en":["suns","sun disc","sun disk"],"ja":["太陽の印"],"fr":["disque solaire"],"es":["disco solar"],"de":["Sonnenscheibe"],"zh-Hans":["日轮"],"zh-Hant":["日輪"],"ko":["해"],"pt":["disco solar"],"ar":["قرص الشمس"],"ru":["солнечный диск"]}},
  {"id":"circle","en":"Circle","ja":"丸","fr":"Cercle","es":"Círculo","de":"Kreis","zh-Hans":"圆形","zh-Hant":"圓形","ko":"원","pt":"Círculo","ar":"دائرة","ru":"Круг","reading":"まる","search":{"en":["circles","disc","disk","roundel"],"ja":["円","まるい形"],"fr":["disque"],"es":["disco"],"de":["Scheibe"],"zh-Hans":["圆盘"],"zh-Hant":["圓盤"],"ko":["원형"],"pt":["disco"],"ar":["قرص"],"ru":["диск"]}},
  {"id":"triangle","en":"Triangle","ja":"三角","fr":"Triangle","es":"Triángulo","de":"Dreieck","zh-Hans":"三角形","zh-Hant":"三角形","ko":"삼각형","pt":"Triângulo","ar":"مثلث","ru":"Треугольник","reading":"さんかく","search":{"en":["triangles","triangular"],"ja":["三角形","さんかくけい"],"fr":["triangles"],"es":["triángulos"],"de":["Dreiecke"],"zh-Hans":["三角图案"],"zh-Hant":["三角圖案"],"ko":["세모"],"pt":["triângulos"],"ar":["مثلثات"],"ru":["треугольники"]}},
  {"id":"emblem","en":"Emblem","ja":"しるし","fr":"Emblème","es":"Emblema","de":"Emblem","zh-Hans":"徽记","zh-Hant":"徽記","ko":"상징","pt":"Emblema","ar":"شعار","ru":"Эмблема","reading":"しるし","search":{"en":["emblems","badge","seal"],"ja":["シンボル","紋章付き"],"fr":["insigne"],"es":["distintivo"],"de":["Abzeichen"],"zh-Hans":["标志"],"zh-Hant":["標誌"],"ko":["표장"],"pt":["distintivo"],"ar":["شارة"],"ru":["эмблемы"]}},
  {"id":"coat-of-arms","en":"Coat of arms","ja":"紋章","fr":"Armoiries","es":"Escudo de armas","de":"Wappen","zh-Hans":"纹章","zh-Hant":"紋章","ko":"문장","pt":"Brasão de armas","ar":"شعار نبالة","ru":"Герб","reading":"もんしょう","parent":"emblem","search":{"en":["coats of arms","heraldry"],"ja":["西洋の紋章"],"fr":["blason"],"es":["blasón"],"de":["Heraldik"],"zh-Hans":["盾徽"],"zh-Hant":["盾徽"],"ko":["방패 문장"],"pt":["brasão"],"ar":["شعارات النبالة"],"ru":["гербы"]}},
  {"id":"animal","en":"Animal","ja":"動物","fr":"Animal","es":"Animal","de":"Tier","zh-Hans":"动物","zh-Hant":"動物","ko":"동물","pt":"Animal","ar":"حيوان","ru":"Животное","reading":"どうぶつ","search":{"en":["animals","bird","birds"],"ja":["生き物","いきもの"],"fr":["animaux"],"es":["animales"],"de":["Tiere"],"zh-Hans":["禽兽"],"zh-Hant":["禽獸"],"ko":["짐승"],"pt":["animais"],"ar":["حيوانات"],"ru":["животные"]}},
  {"id":"plant","en":"Plant","ja":"植物","fr":"Plante","es":"Planta","de":"Pflanze","zh-Hans":"植物","zh-Hant":"植物","ko":"식물","pt":"Planta","ar":"نبات","ru":"Растение","reading":"しょくぶつ","search":{"en":["plants","flora"],"ja":["草木","くさき"],"fr":["plantes"],"es":["plantas"],"de":["Pflanzen"],"zh-Hans":["花草树木"],"zh-Hant":["花草樹木"],"ko":["초목"],"pt":["plantas"],"ar":["نباتات"],"ru":["растения"]}},
  {"id":"building","en":"Building","ja":"建物","fr":"Bâtiment","es":"Edificio","de":"Gebäude","zh-Hans":"建筑","zh-Hant":"建築","ko":"건물","pt":"Edifício","ar":"مبنى","ru":"Здание","reading":"たてもの","search":{"en":["buildings","architecture"],"ja":["建造物"],"fr":["édifice"],"es":["edificios"],"de":["Bauwerk"],"zh-Hans":["建筑物"],"zh-Hant":["建築物"],"ko":["건축물"],"pt":["edifícios"],"ar":["مبان"],"ru":["здания"]}},
  {"id":"weapon","en":"Weapon","ja":"武器","fr":"Arme","es":"Arma","de":"Waffe","zh-Hans":"武器","zh-Hant":"武器","ko":"무기","pt":"Arma","ar":"سلاح","ru":"Оружие","reading":"ぶき","search":{"en":["weapons"],"ja":["武具","ぶぐ"],"fr":["armes"],"es":["armas"],"de":["Waffen"],"zh-Hans":["兵器"],"zh-Hant":["兵器"],"ko":["병기"],"pt":["armas"],"ar":["أسلحة"],"ru":["вооружение"]}},
  {"id":"crown","en":"Crown","ja":"王冠","fr":"Couronne","es":"Corona","de":"Krone","zh-Hans":"王冠","zh-Hant":"王冠","ko":"왕관","pt":"Coroa","ar":"تاج","ru":"Корона","reading":"おうかん","search":{"en":["crowns"],"ja":["王さまの冠"],"fr":["couronnes"],"es":["coronas"],"de":["Kronen"],"zh-Hans":["皇冠"],"zh-Hant":["皇冠"],"ko":["임금의 관"],"pt":["coroas"],"ar":["تيجان"],"ru":["короны"]}},
  {"id":"map","en":"Map","ja":"地図","fr":"Carte","es":"Mapa","de":"Landkarte","zh-Hans":"地图","zh-Hant":"地圖","ko":"지도","pt":"Mapa","ar":"خريطة","ru":"Карта","reading":"ちず","search":{"en":["maps","land outline"],"ja":["土地の形"],"fr":["cartes géographiques"],"es":["mapas"],"de":["Landkarten"],"zh-Hans":["地形轮廓"],"zh-Hant":["地形輪廓"],"ko":["땅의 윤곽"],"pt":["mapas"],"ar":["خرائط"],"ru":["карты"]}},
  {"id":"text","en":"Text","ja":"文字","fr":"Texte","es":"Texto","de":"Schrift","zh-Hans":"文字","zh-Hant":"文字","ko":"글자","pt":"Texto","ar":"نص","ru":"Надпись","reading":"もじ","search":{"en":["lettering","inscription","written character"],"ja":["字","じ"],"fr":["inscription"],"es":["inscripción"],"de":["Inschrift"],"zh-Hans":["题字"],"zh-Hant":["題字"],"ko":["문자"],"pt":["inscrição"],"ar":["كتابة"],"ru":["надписи"]}},
];

/**
 * The flag catalogue's localized tag vocabulary, frozen.
 *
 * @example
 * ```ts
 * import { TAGS } from "@johnmorrisdotca/hata/manifest";
 * console.log(TAGS.find((tag) => tag.id === "nordic-cross")?.en); // "Nordic cross"
 * ```
 */
export const TAGS = Object.freeze(definitions.map((tag) => {
  for (const words of Object.values(tag.search)) Object.freeze(words);
  Object.freeze(tag.search);
  return Object.freeze(tag);
}));
