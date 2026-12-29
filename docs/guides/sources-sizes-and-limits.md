---
title: Sources, sizes, limits and the flag record
section: explanation
order: 5
description: How a flag's drawing is chosen and checked, what each set of flags weighs, what is not here, and every field of a flag's record.
---

## Flag sources

1. **Wikidata names each place's flag** (P41, flag image), a CC0 statement: the preferred one, with any that has
   ended left out. `scripts/data-config.ts` settles the few places where it leaves a choice, each with its reason.
   A former country's statements have all ended, so its Commons file is named there by hand and checked to be one
   of its Wikidata item's flag images.
2. **Wikimedia Commons has the drawing**, at the flag's true proportions, usually made from the government's
   construction sheet and cited on its page. `pnpm data:commons` downloads it, with its licence, author and
   licence templates, into `data-sources/`, checked by SHA-256.
3. **The flag sets are compared with it** (`pnpm data:choose`, in Chromium): flag-icons, country-flag-icons and
   circle-flags, all MIT. A set's drawing ships only where it is drawn at the flag's own proportions, draws the
   same flag (the same construction and colours, to 0.5% of pixels), and is at least 10% smaller, or is free where
   Commons' is not. On 2026-10-09 Commons' drawing won 462 times and country-flag-icons' once (Yemen, where
   Commons' file is marked CC BY-SA). Where a set draws a different design (an old flag, a local flag, a
   simplified emblem), the place was looked at and the verdict written down ([the comparison](../compared.md)).
4. **Each is optimised and checked** (`pnpm data`): SVGO 4, rounding measured per flag, ids prefixed, anything
   that could reach outside the picture refused, and `pnpm data:compare` proves every one draws within 0.1% of
   pixels of its source at 960 pixels wide.

The package ships public-domain, CC0, CC BY and MIT drawings, with separate accepted terms for Oman and Mississippi. [The provenance list](../provenance.md)
lists each flag's source, licence and author. Hiroshima and Kagawa use original CC0 drawings from the
prefectures' specifications. See [the left-out list](../left-out.md) for missing flags, [the decisions](../decisions.md)
for how flags were chosen, and [the variant list](../variants.md) for other flags in use.

## Sizes

[The sizes list](../sizes.md) gives Hata's current totals, drawing counts and median. The comparison below records the other flag sets as measured on 2026-10-09, as SVG and gzipped at level 9.

| Set | Flags | SVG | Gzipped | Median flag |
| --- | --- | --- | --- | --- |
| flag-icons 7.5.0, 4:3 (a crop, not the true proportions) | 271 | 1,955 KB | 651 KB | 804 B |
| country-flag-icons 1.6.20, 3:2 (simplified) | 265 | 174 KB | 87 KB | 479 B |
| circle-flags 2.8.3 (round) | 430 | 301 KB | 159 KB | 585 B |

flag-icons 7.6.0 was read on 2026-11-27. Its changelog says "Fix color bleed in Chrome", "Fix the white border on the Panama flag", and fixes for Ascension Island, Ethiopia, Yemen, Ivory Coast, New Caledonia, Burkina Faso and Vanuatu. Of the 542 SVG files in its 4:3 and square folders, 20 differ from 7.5.0: both shapes of Ethiopia, Yemen, Ivory Coast, New Caledonia, Burkina Faso, Vanuatu and `sh-ac`, and the 4:3 file only of France, Poland, Ukraine, Latvia, Hungary and Panama. `pnpm data:choose` for the twelve of those codes that hata ships (PA, ET, YE, CI, NC, BF, VU, FR, PL, UA, LV, HU) still chooses the Commons drawing every time. The drawings made for a frame stay the 7.5.0 files. Ascension Island is `sh-ac` in flag-icons, and it is not a hata code.

Many US state flags are large because they carry full seals (Virginia's is 372 KB); 59 flags are over the 40 KB budget, and 12 drawings made for a frame,
listed in [the sizes list](../sizes.md). A page pays only for the flags it imports or loads.

## Limits

| Limit | Value | Where |
| --- | --- | --- |
| Countries | 247 of the 250 Kuni knows | `FLAG_CODES` |
| Subdivisions | the first level of Japan (47 of 47), Canada (13 of 13), the United States (57 of 57), Australia (8 of 8), the United Kingdom (3 of 4), Germany (16 of 16), France (17 of 26), Switzerland (26 of 26), Austria (9 of 9), Brazil (27 of 27), Spain (12 of 19), Italy (15 of 20), the Netherlands (16 of 18), Portugal (1 of 20), Pakistan (3 of 7) and Ethiopia (11 of 13) | `FLAG_CODES` |
| Former countries | 52 flags, 19 more codes with a reason | `FLAG_CODES`, `LEFT_OUT`, [the former countries list](../historical.md) |
| Codes with no flag | 197 codes, each with its reason. India (36), Indonesia (7) and Russia (83) have entries here for every first-level region. | `LEFT_OUT`, [the left-out list](../left-out.md) |
| Licences | public domain, CC0, CC BY, MIT and two accepted exceptions | `manifest(code).licence` |
| Largest flag | 372 KB (Virginia); 59 over the 40 KB budget | [the sizes list](../sizes.md) |

Not here: other countries' regions (the reasons are in [the decisions](../decisions.md)), the United Kingdom's counties, cities, the earlier flags of the countries not yet researched, a complete collection of ensigns and standards, or packaged raster flag files. The demo saves PNGs on request. A flag's licence covers the drawing; using a country's flag or seal may still be limited by its law (Commons marks most flags "insignia"), which [the notice](https://github.com/johnmorrisdotca/hata/blob/main/NOTICE.md) explains.

## A flag's record

```ts no-check
interface FlagRecord {
  code: string;                   // "JP-13"
  source: "commons" | "flag-icons" | "country-flag-icons" | "drawn";
  file: string;                   // Commons file, flag set path, or prefectural notice citation
  page: string;                   // Commons page, versioned flag set file, or official notice
  version: string | null;         // version when the drawing came from a flag set
  wikidata: string;               // the place's Wikidata item, for example "Q1490"
  licence: { kind: LicenceKind; name: string; url: string | null };
  author: string | null;          // drawing's author or the flag set's copyright line
  credit: string | null;
  attributionRequired: boolean;
  restrictions: string[];         // ["insignia"]: limits apart from copyright, as Commons notes them
  templates: string[];            // the licence templates on the Commons page: ["PD-Japan-organization", …]
  uploaded: string | null;        // when Commons' current version was uploaded
  fetched: string;                // when the package read the source
  reference: { file: string; page: string; licence: string } | null;  // Commons' file, where a set's drawing won
  why: string;                    // why this drawing, in a sentence or two
  sameAs: string | null;          // "FR" for Guadeloupe: the flag whose picture this is
  width: number;                  // the viewBox: width / height is the flag's proportions
  height: number;
  bytes: number;                  // the SVG's size
  gzip: number;
  notes: string[];                // text drawn with a font, an embedded raster picture
  colours: FlagColour[];  // "#bc002d", 0.1884, "red": measured from the drawing
  tags: FlagTagRecord[];  // docs/tags.md
  readonly tagIds: readonly FlagTagId[];  // Catalogue tags, including their parents
  disputed: boolean;              // whether different authorities or communities claim the flag
  defaultVariant: string | null;  // the default variant ID
  variants: Variant[];            // the place’s listed variants
  historical?: HistoricalEra;     // a former country’s years and aliases
  framings: Record<"4:3" | "1:1" | "round", Framing>;  // how each frame is made, and which crop: the `Framing` type
}
```

Every function is pure and every record it hands out is frozen. See also [retain source and licence metadata](provenance.md).
