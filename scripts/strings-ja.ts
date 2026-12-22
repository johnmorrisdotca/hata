import { WORDS } from "../demo/words.js";
import { TAGS } from "./catalogue-tags.ts";

export const stringsJa = (): string => {
  const cell = (text: string) => String(text).replace(/\|/g, "\\|").replace(/\n/g, " ");
  const lines = [
    "# Hata's demo words and catalogue tags, in English and Japanese",
    "",
    "Made from `demo/words.js` and `scripts/catalogue-tags.ts` by `pnpm docs:make` or `pnpm data`.",
    "",
    "**The Japanese has not yet been reviewed by a native reader.** If a line reads wrongly or unnaturally, please",
    "open a *Fix a translation* issue with the string's name. `{name}` and the other braces are filled in when shown.",
    "",
    "| Name | English | Japanese |",
    "| --- | --- | --- |",
  ];
  for (const key of Object.keys(WORDS.en) as (keyof typeof WORDS.en)[]) lines.push(`| \`${key}\` | ${cell(WORDS.en[key])} | ${cell(WORDS.ja[key] ?? "")} |`);
  lines.push("", "## Catalogue tags", "", "| Tag | English | Japanese and reading | Japanese search words |", "| --- | --- | --- | --- |");
  for (const tag of TAGS) lines.push(`| \`${tag.id}\` | ${cell(tag.en)} | ${cell(tag.ja)} (${tag.reading}) | ${cell(tag.search.ja.join(", "))} |`);
  return `${lines.join("\n")}\n`;
};
