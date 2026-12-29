---
title: Read codes and names
section: how-to
order: 2
description: Distinguish exact code checks from normalized lookup.
---

## Use the native API

```ts
import { flagCode,isFlagCode,FLAG_CODES } from "@johnmorrisdotca/hata";
import { flagName,flagAspect } from "@johnmorrisdotca/hata/names";
console.log(flagCode("jp_13"),isFlagCode("JP-13"),isFlagCode("jp-13"),FLAG_CODES.length);
console.log(flagName("JP-13","ja"),flagAspect("JP-13"));
```

`isFlagCode` checks the exact stored uppercase primary code; `flagCode` normalizes the documented case and underscore forms and returns null for a code with no primary flag. A full subdivision code identifies a region; a country code is not its subdivision. The primary-code list is distinct from the larger catalogue of adapted drawings and variants.

## Look up by another code, a name, or an emoji

Use `flagCode` from `@johnmorrisdotca/hata/names` for ISO alpha-3 and numeric strings, IOC and FIFA codes, English and Japanese names, and flag emoji. `flagEmoji` returns the country emoji or the tag sequence for England, Scotland or Wales. Shared codes such as `CS`, `ANT`, `BRN` and `BUR` return null, as do ambiguous names such as `England` and `Georgia`. FIFA's `NIR` returns null because Hata offers Northern Ireland flags only as variants. [FIFA Member Associations](https://inside.fifa.com/associations)

```ts
import { FLAG_ALIASES, flagCode, flagEmoji } from "@johnmorrisdotca/hata/names";
console.log(flagCode("JPN"), flagCode("392"), flagCode("GER"), flagCode("Holland"), flagCode("日本"));
console.log(flagCode("ENG"), flagCode("EQG")); // "GB-ENG", "GQ"
console.log(flagEmoji("JP"), flagEmoji("GB-ENG"), flagCode("CS"));
console.log(FLAG_ALIASES.JPN, FLAG_ALIASES["392"]); // "JP", "JP"
```

The `FLAG_ALIASES` table in `/names` maps unambiguous alpha-3, numeric, IOC and FIFA codes to current countries with flags. The main entry has a separate table of former country codes.

## Name a country in another language

English and Japanese stay in `@johnmorrisdotca/hata/names`. A country Kuni names in another language is a separate entry, so a page that asks for French does not pay for the other languages. `flagName` there takes the code and returns that language's name, or null when Kuni has none (a prefecture, a former country). `<hata-flag lang="fr">` reads the French name for a country, and keeps the English name when that language has none, so the flag is still named.

```ts
import { flagName } from "@johnmorrisdotca/hata/names/fr";
console.log(flagName("JP"));
console.log(flagName("JP-13"));
```

The languages are `fr`, `es`, `de`, `zh-Hans`, `zh-Hant`, `ko`, `pt`, `ar` and `ru`.

## Ask for a former country

A medal table or a record book still names the Soviet Union, East Germany and Yugoslavia. Hata has their flags under codes no present-day country uses: the ISO 3166-3 code where that standard has one (`SUHH`, `DDDE`, `YUCS`), else the IOC's (`FRG`, `BOH`, `WIF`), else a code of Hata's own, `X` and two letters (`XAH` Austria-Hungary, `XOT` the Ottoman Empire), which ISO 3166 never gives a country ([former countries](former-countries.md)). The codes a table is likely to hold are `FLAG_ALIASES`, and `flagCode`, `flag`, `flagName` and `manifest` read them; `isFlagCode` and `FLAG_CODES` hold only the code itself.

```ts
import { flagCode, isFlagCode, FLAG_ALIASES } from "@johnmorrisdotca/hata";
import { flagName } from "@johnmorrisdotca/hata/names";
console.log(flagCode("urs"), flagCode("GDR"), isFlagCode("URS"), FLAG_ALIASES.TCH);
console.log(flagName("YUG"), flagCode("CS"));
```

A code that two countries held (`CS`: Czechoslovakia, then Serbia and Montenegro) is no alias, and `flagCode("CS")` is null, because a near miss would draw the wrong country. An Olympic team that marched under the Olympic flag (`EUN`) has no flag to ship and is in `LEFT_OUT` with the reason, so keep the code as a badge. [Every code, alias and reason](../historical.md) is listed.

## Keep a caption

`flagName` accepts English/Japanese language choices and returns null when a name is unavailable. Keep the code as an explicit fallback instead of inventing a translation. `flagAspect` returns width divided by height, or null for an unavailable primary flag. Language selection does not change the drawing or its source. Continue with [variants](variants.md) for a place without a default flag.

## Look a code up

The demo has [a page of every code](https://johnmorrisdotca.github.io/hata/codes.html) with its English and Japanese names, its flag and links to the flag's SVG file and its gallery entry. Type a code or part of a name, in either language, to narrow it; the codes with no flag are listed too, with the reason.
