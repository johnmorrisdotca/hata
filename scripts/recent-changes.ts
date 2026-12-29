import type { FlagChange } from "../src/facts.ts";

const news = "https://flaglog.com/news";
const martinique = "https://www.collectivitedemartinique.mq/le-drapeau-et-lhymne-de-la-martinique-officiellement-adoptes-en-pleniere/";
const utah = "https://le.utah.gov/~2023/bills/static/SB0031.html";
const wikidata = (id: string): string => `https://www.wikidata.org/wiki/${id}#P41`;

const change = (code: string, date: string, status: FlagChange["status"], en: string, ja: string, source = news): FlagChange & { code: string } =>
  ({ code, date, status, description: { en, ja }, source });

const turquoise = change("HN", "2022-01-27", "changed", "The bands and stars turned turquoise.", "帯と星の色が青緑に変わりました。", wikidata("Q783"));
const darkBlue = change("HN", "2026-01-25", "changed", "Dark blue returned to the bands and stars.", "帯と星の色が濃い青に戻りました。", wikidata("Q783"));
const rays = change("KG", "2023-12-26", "adopted", "Straight rays replaced the wavy rays around the sun.", "太陽の周りの波打つ光線が直線になりました。", wikidata("Q813"));
const magnolia = change("US-MS", "2021-01-11", "adopted", "Mississippi adopted the magnolia flag.", "ミシシッピ州がモクレンの旗を採用しました。", wikidata("Q1494"));
const beehive = change("US-UT", "2024-03-09", "adopted", "Utah’s new state flag took effect. The old flag became the historic state flag.", "ユタ州の新しい州旗が使われ始め、旧州旗は歴史的な州旗になりました。", utah);

const recentChanges = [
  change("NR", "2026-08", "name-only", "Flaglog began using Naoero for Nauru. The flag stayed the same.", "Flaglogはナウルの表記をNaoeroに変えました。旗は同じです。"),
  change("KG", "2026-03", "changed", "A new construction sheet set out the flag’s proportions.", "新しい作図仕様書で旗の各部分の比率が示されました。"),
  darkBlue,
  change("MF", "2026", "proposed", "A competition invited designs for a flag for the French part of Saint Martin.", "サン・マルタンのフランス領部分の旗のデザインを公募しました。"),
  change("SY", "2024-12-08", "changed", "The green, white and black flag with three red stars returned to use.", "赤い星が3つある緑・白・黒の旗が再び使われ始めました。"),
  beehive,
  rays,
  change("MQ", "2023-02-02", "adopted", "The assembly adopted the red, green and black flag.", "議会が赤・緑・黒の旗を採用しました。", martinique),
  turquoise,
  change("MF", "2022", "unofficial", "The unity flag appeared without official adoption.", "団結を表す旗が登場しましたが、正式な採用には至りませんでした。"),
  change("MQ", "2021-11", "rejected", "A court annulled the decision to adopt the 2019 flag.", "裁判所が2019年の旗の採用決定を取り消しました。"),
  change("AF", "2021-08-15", "de-facto", "The Taliban began flying its white flag after taking power.", "政権を握ったタリバンが白い旗を掲げ始めました。"),
  magnolia,
  change("FR", "2020-07-13", "changed", "The tricolour returned to a darker shade of blue.", "三色旗の青が濃い色に戻りました。", wikidata("Q142")),
];

export { beehive, darkBlue, magnolia, rays, recentChanges, turquoise };
