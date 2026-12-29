// The few things about the flags that are written by hand rather than read from Wikidata or Commons. Every entry
// says why it is here. scripts/select.ts and scripts/build-data.ts read this file; nothing else is hand-written.

import { FORMER_HISTORICAL, FORMER_VARIANTS } from "./former-flags.ts";
import type { Variant } from "../src/manifest.types.ts";
import { KIND_VARIANTS } from "./flag-kinds.ts";
import { HISTORIC } from "./historic-flags.ts";
import { beehive, darkBlue, magnolia, rays, turquoise } from "./recent-changes.ts";

// These countries' first-level subdivisions are covered. Kuni's lists are the ones checked, and
// a country is added only whole: every first-level code Kuni gives it has a flag here or a reason in NO_FLAG (or one
// the build writes itself, such as a licence that is not free). Japan, Canada and the United States came in 1.0.0;
// Australia, the United Kingdom, Germany and France in 1.1.0, with Switzerland, Austria and Brazil; Spain and Italy
// after them, each community and region with a flag or a reason, then the Netherlands and Portugal. The reasons for the other countries are in docs/decisions.md.
const SUBDIVISION_COUNTRIES = ["JP", "CA", "US", "AU", "GB", "DE", "FR", "CH", "AT", "BR", "ES", "IT", "NL", "PT", "PK", "ET", "ID", "IN", "RU"] as const;

// Subdivision codes that are the same place as a country code: France's overseas regions and collectivities, which
// ISO 3166 lists both as countries and as French subdivisions. The subdivision takes whatever the country's code
// takes, by the same rule and the same lines in CHOSEN, so a decision about Guadeloupe's flag is made once (see
// docs/decisions.md, the French territories) and the two codes share one picture.
const SAME_PLACE: Readonly<Record<string, string>> = {
  "FR-971": "GP",
  "FR-972": "MQ",
  "FR-973": "GF",
  "FR-974": "RE",
  "FR-976": "YT",
  "FR-BL": "BL",
  "FR-MF": "MF",
  "FR-NC": "NC",
  "FR-PF": "PF",
  "FR-PM": "PM",
  "FR-TF": "TF",
  "FR-WF": "WF",
  // ISO 3166-1's exceptionally reserved code for Clipperton Island (RESERVED): it flies France's flag, as FR-CP does.
  CP: "FR-CP",
};

// Subdivisions whose flag is a Commons file named here by hand, because the file Wikidata names is not the flag as
// it is flown: the government's service flag where the civil flag (the one anybody may fly) is the place's flag in
// everyday use, or a drawing at other proportions than the law's. The file need not be one of the item's
// statements; it is fetched from Commons and checked like any other, and its reason goes into the manifest.
const NAMED: Readonly<Record<string, { file: string; why: string }>> = {
  AF: {
    file: "Flag of Afghanistan (2013–2021).svg",
    why: "Afghanistan's flag is the Islamic Republic's black, red and green tricolour, still the flag at the United Nations and the one every flag set draws. Wikidata's preferred flag since 2021-08-15 is the Taliban's, which is the de-facto variant (`variants`, docs/decisions.md: Disputed and alternative flags).",
  },
  SH: {
    file: "Flag of Saint Helena.svg",
    why: "Saint Helena takes its own flag, the blue ensign with the island's badge. Wikidata gives the Union Flag for the territory as a whole, which is the `union-flag` variant.",
  },
  YT: {
    file: "Flag of France.svg",
    why: "Each French territory takes its official flag, else France's. Mayotte's flag with the hibiscus and the lettering (Wikidata's choice) is a local one used by the departmental council, the `local` variant.",
  },
  BQ: {
    file: "Flag of the Netherlands.svg",
    why: "Bonaire, Saba and Sint Eustatius are special municipalities of the Netherlands, and the law gives the three together no flag of their own: the Netherlands' flag is the official one, as flagpack draws it. Bonaire's own flag, the one of the three whose Commons drawing is public domain, is the `bonaire` variant.",
  },
  BL: {
    file: "Flag of France.svg",
    why: "Each French territory takes its official flag, else France's. Saint-Barthélemy's flag with its arms (Wikidata's choice) is a local one, the `local` variant.",
  },
  PM: {
    file: "Flag of France.svg",
    why: "Each French territory takes its official flag, else France's. The flag of Saint-Pierre and Miquelon with its three ships (Wikidata's choice) is a local, unofficial one, the `local` variant.",
  },
  WF: {
    file: "Flag of France.svg",
    why: "Each French territory takes its official flag, else France's. The red flag with the saltire and the tricolour canton (Wikidata's choice) is a local, unofficial one, the `local` variant.",
  },
  "FR-BRE": {
    file: "Flag of Brittany (Gwenn ha du).svg",
    why: "The Gwenn-ha-du is the flag flown across Brittany, by its people, its towns and its council's buildings, though the Région Bretagne's official symbol is a logo. Wikidata names \"Flag of Brittany.svg\", which Commons marks CC BY-SA 4.0; this drawing of the same flag is marked public domain (Open Clip Art Library, PD-OpenClipart, CC0, PD-old, PD-France), so it ships with no share-alike. Its status is `local` (`variants`).",
  },
  "CA-MB": {
    file: "Flag of Manitoba.svg",
    why: "Manitoba stays out unless a public-domain drawing of the same flag is named on Commons. Wikidata names \"Flag of the Province of Manitoba.svg\", which Commons marks CC BY-SA 4.0; \"Flag of Manitoba.svg\" (Kooma's drawing, kept up to date by Echando una mano) draws the same flag, the Red Ensign with the province's shield (adopted in 1966), at its true 2:1, and Commons marks it public domain (PD-author, PD-Layout; Copyrighted: False), so it ships with no share-alike.",
  },
  "AT-4": {
    file: "Flag of Tirol and Upper Austria.svg",
    why: "Upper Austria's flag (Landesflagge) is white over red, plain; Wikidata gives only the government's service flag (Landesdienstflagge), which adds the arms. Tyrol's flag is the same white over red.",
  },
  "AT-7": {
    file: "Flag of Tirol and Upper Austria.svg",
    why: "Tyrol's flag (Landesflagge) is white over red, plain; Wikidata prefers the government's service flag (Landesdienstflagge), which adds the eagle. Upper Austria's flag is the same white over red.",
  },
  "CH-GR": {
    file: "Flag of Canton of Graubünden.svg",
    why: "A canton's flag is square, as Switzerland's is; the drawing Wikidata names is 0.90:1. Commons' square drawing of the same flag is used.",
  },
};

// Where Wikidata's flag statements do not settle on one current file, the file to use and why. A code here is
// still checked: the file must be one of the item's statements, so a typo cannot bring in another picture.
const CHOSEN: Readonly<Record<string, { file: string; why: string }>> = {
  "DE-BY": {
    file: "Flag of Bavaria (lozengy).svg",
    why: "Bavaria has two flags of equal standing, white and blue in stripes or in lozenges, and Wikidata ranks neither first. The lozenges are the one the state's government and most people fly; the stripes are as official (docs/decisions.md).",
  },
  GP: {
    file: "Flag of France.svg",
    why: "Wikidata ranks two files preferred: France's flag, which is Guadeloupe's official flag, and the regional council's local flag. The official one is used, as Wikidata does for Réunion, French Guiana and Saint Martin (docs/decisions.md: the French territories are not all treated alike).",
  },
};

// Codes that more than one current Wikidata item carries, and the item that is the place Kuni means. The build
// stops at any other code with two current items, rather than take the first.
const ITEM: Readonly<Record<string, { item: string; why: string }>> = {
  AQ: { item: "Q51", why: "Antarctica. The other item is the Antarctic Treaty area, whose flag is the treaty's, not the continent's." },
  BQ: { item: "Q27561", why: "Caribbean Netherlands. The other item is the British Antarctic Territory, whose ISO code BQ was until 1979." },
  CY: { item: "Q229", why: "The Republic of Cyprus. The other item, also labelled Cyprus, is the island." },
  "CH-BE": { item: "Q11911", why: "The Canton of Bern. The other item, a mountain (Kleines Schneehorn), carries the canton's code by mistake." },
};

// Files whose licence is not public domain, CC0 or CC BY, brought in by the maintainer's decision, with the
// decision in words, one file at a time (never a kind of licence): every other such file is left out and listed in
// docs/left-out.md until somebody decides.
const ACCEPTED: Readonly<Record<string, string>> = {
  "Flag of Mississippi.svg":
    "the holder allows any use for any purpose with no condition, freer than CC BY, so Mississippi is included (decided 2026-10-09)",
  "Flag of Oman.svg":
    "held back on 2026-10-09 because Article 6 of the licence excludes official government emblems and the file was vectorised from qanoon.om, a site the licence does not name, so it could not be confirmed to cover a flag; kept since 2026-11-17 as world data (docs/decisions.md)",
};

// What a person found on looking at each place where a flag set draws something quite different from Commons
// (docs/compared.md, and the pictures from `pnpm data:sheet`). "same design" means the difference is a
// simplified emblem, another shade or another layout at the set's shape, and Commons' drawing is right; "design"
// means the sources show different flags, and docs/decisions.md says which ships and why. A test holds every
// flagged place to a line here, so a new difference is looked at.
const REVIEWED: Readonly<Record<string, string>> = {
  AF: "design: Wikidata's preferred flag is the Taliban's (since 2021-08-15); every set draws the Islamic Republic's tricolour, which ships as the default (NAMED) and the Taliban's is the de-facto variant.",
  BL: "design: France's flag ships (NAMED, each French territory's official flag else France's); Commons' and the sets' local flag is the `local` variant.",
  BQ: "design: the Netherlands' flag ships (NAMED, the official flag of the three islands); country-flag-icons and circle-flags draw an island's own flag instead, and Bonaire's is the `bonaire` variant.",
  CP: "design: Clipperton Island flies France's flag, as FR-CP does; flag-icons and circle-flags draw an unofficial local design.",
  "FR-CP": "design: Wikidata gives France's flag, the only one flown on Clipperton Island; circle-flags draws an unofficial local design.",
  GF: "design: Wikidata gives France's flag; country-flag-icons and circle-flags draw the regional flag of French Guiana.",
  GP: "design: Commons gives France's flag (data-config CHOSEN); circle-flags draws a local flag.",
  MF: "design: Wikidata gives France's flag; the sets draw Saint Martin's local flag.",
  NC: "same design: every source draws the FLNKS (Kanak) flag, Wikidata's choice; which of New Caledonia's two flags to ship is in docs/decisions.md.",
  PM: "design: France's flag ships (NAMED); Commons' local flag is the `local` variant, and flag-icons and country-flag-icons draw France's.",
  RE: "design: Wikidata gives France's flag; circle-flags draws the Lofo, a flag proposed for Réunion.",
  SH: "design: Wikidata gives the Union Flag for Saint Helena, Ascension and Tristan da Cunha; the sets draw Saint Helena's own flag, which ships as the default (NAMED) and the Union Flag is a variant.",
  WF: "design: France's flag ships (NAMED); Commons' local flag is the `local` variant, and flag-icons draws France's.",
  YT: "design: France's flag ships (NAMED); Commons' local flag, with its lettering, is the `local` variant, and flag-icons draws France's.",
};
const SAME_DESIGN = "same design: the sets draw it simplified, in other shades, or laid out again at their shape; Commons' drawing is the full one";
for (const code of ["AU-ACT", "BB", "BS", "BZ", "CA-BC", "DJ", "DM", "ES", "ET", "GS", "GY", "IO", "JM", "KI", "KN", "KY", "LK", "LT", "MP", "MU", "MY", "MZ", "NP", "PK", "PN", "SB", "SZ", "TM", "UM", "US", "US-DC", "US-MS", "US-SC", "US-UM", "US-VI", "US-WY", "UY", "VI", "ZW", "IT-57", "IT-62", "IT-65", "IT-78", "NL-FR", "PK-JK", "PK-SD"]) {
  (REVIEWED as Record<string, string>)[code] = SAME_DESIGN;
}

// Codes with no flag in this version, and why. The coverage test holds every covered code to either a flag or a
// line here (or a line the build writes itself, such as a licence that is not free).
const PORTUGAL_DISTRICT = "Portugal's districts are administrative divisions of the State, not self-governing places, and have no official flag; Wikidata names none.";
const INDONESIAN_ISLAND_GROUP = "This code covers an island group. Provincial flags belong to the second level and do not represent the whole group.";
const INDIAN_REGION = "No official flag is recorded for this state or union territory.";
const NO_FLAG: Readonly<Record<string, string>> = {
  "ID-JW": INDONESIAN_ISLAND_GROUP,
  "ID-KA": INDONESIAN_ISLAND_GROUP,
  "ID-ML": INDONESIAN_ISLAND_GROUP,
  "ID-NU": INDONESIAN_ISLAND_GROUP,
  "ID-PP": INDONESIAN_ISLAND_GROUP,
  "ID-SL": INDONESIAN_ISLAND_GROUP,
  "ID-SM": INDONESIAN_ISLAND_GROUP,
  "IN-AN": INDIAN_REGION,
  "IN-AP": INDIAN_REGION,
  "IN-AR": INDIAN_REGION,
  "IN-AS": INDIAN_REGION,
  "IN-BR": INDIAN_REGION,
  "IN-CG": INDIAN_REGION,
  "IN-CH": INDIAN_REGION,
  "IN-DH": INDIAN_REGION,
  "IN-DL": "Delhi has not adopted the flag listed for it.",
  "IN-GA": INDIAN_REGION,
  "IN-GJ": INDIAN_REGION,
  "IN-HP": INDIAN_REGION,
  "IN-HR": INDIAN_REGION,
  "IN-JH": INDIAN_REGION,
  "IN-JK": "The former state of Jammu and Kashmir stopped using its flag in 2019. The present union territory has no official flag.",
  "IN-KA": "Karnataka has proposed a flag but has not adopted it.",
  "IN-KL": INDIAN_REGION,
  "IN-LA": "No official flag is recorded for the union territory of Ladakh.",
  "IN-LD": INDIAN_REGION,
  "IN-MH": INDIAN_REGION,
  "IN-ML": INDIAN_REGION,
  "IN-MN": INDIAN_REGION,
  "IN-MP": INDIAN_REGION,
  "IN-MZ": INDIAN_REGION,
  "IN-NL": INDIAN_REGION,
  "IN-OD": INDIAN_REGION,
  "IN-PB": INDIAN_REGION,
  "IN-PY": INDIAN_REGION,
  "IN-RJ": INDIAN_REGION,
  "IN-SK": INDIAN_REGION,
  "IN-TN": INDIAN_REGION,
  "IN-TR": INDIAN_REGION,
  "IN-TS": INDIAN_REGION,
  "IN-UK": INDIAN_REGION,
  "IN-UP": INDIAN_REGION,
  "IN-WB": INDIAN_REGION,
  "ET-DD":
    "Dire Dawa has a flag on Commons (Flag of Dire Dawa, Ethiopia.svg), but the file declares more XML entities than the optimiser reads (its limit guards against an entity-expansion attack), so it cannot be shipped as it is, and nothing is redrawn. Held back until Commons has a cleaner drawing of the same flag.",
  "PT-01": PORTUGAL_DISTRICT,
  "PT-02": PORTUGAL_DISTRICT,
  "PT-03": PORTUGAL_DISTRICT,
  "PT-04": PORTUGAL_DISTRICT,
  "PT-05": PORTUGAL_DISTRICT,
  "PT-06": PORTUGAL_DISTRICT,
  "PT-07": PORTUGAL_DISTRICT,
  "PT-08": PORTUGAL_DISTRICT,
  "PT-09": PORTUGAL_DISTRICT,
  "PT-10": PORTUGAL_DISTRICT,
  "PT-11": PORTUGAL_DISTRICT,
  "PT-12": PORTUGAL_DISTRICT,
  "PT-13": PORTUGAL_DISTRICT,
  "PT-14": PORTUGAL_DISTRICT,
  "PT-15": PORTUGAL_DISTRICT,
  "PT-16": PORTUGAL_DISTRICT,
  "PT-17": PORTUGAL_DISTRICT,
  "PT-18": PORTUGAL_DISTRICT,
  "GB-NIR":
    "Northern Ireland has had no official flag of its own since 1973: the Union Flag is the only flag its government flies. The Ulster Banner (the former Government of Northern Ireland's, 1953 to 1972) and St Patrick's Saltire are flown by some and not by others, and Wikidata gives neither. It has no default flag here; the Union Flag and the Ulster Banner are its variants, asked for by name (`flag(\"GB-NIR\", { variant: \"union-flag\" })`, docs/decisions.md).",
  // France's regions: only those with a flag of their own in public use. Most regional councils use a logo, and the
  // banners on Commons for those regions are combinations of old provinces' arms that nobody adopted.
  "FR-ARA":
    "Auvergne-Rhône-Alpes has no flag: its regional council uses a logo, and the flag on Commons that Wikidata names joins the arms of the old provinces in a design that no authority adopted.",
  "FR-BFC":
    "Bourgogne-Franche-Comté has no flag: its regional council uses a logo, and the flag on Commons that Wikidata names joins the arms of Burgundy and Franche-Comté in a design that no authority adopted.",
  "FR-CVL":
    "Centre-Val de Loire has no flag: its regional council uses a logo, and the banner on Commons that Wikidata names is one no authority adopted.",
  "FR-GES": "Grand Est has no flag: its regional council uses a logo, and Wikidata names no flag for it.",
  "FR-HDF":
    "Hauts-de-France has no flag: its regional council uses a logo, and the flag on Commons that Wikidata names is a proposal that no authority adopted.",
  "FR-IDF":
    "Île-de-France has no flag: its regional council uses a logo, and the banner of fleurs-de-lis that Wikidata names is a cultural flag that no authority adopted.",
  "FR-OCC":
    "Occitanie has no flag: its regional council uses a logo joining the cross of Toulouse and the Catalan stripes, and the flag Wikidata names is one variant of it. The Occitan cross flag belongs to the wider cultural region of Occitania, not to this administrative one.",
  "FR-PAC":
    "Provence-Alpes-Côte d'Azur has no flag: its regional council uses a logo, and the flag on Commons that Wikidata names joins the arms of Provence, the Dauphiné and Nice in a design that no authority adopted. Provence's own flag covers only part of the region.",
  "FR-PDL":
    "Pays de la Loire has no flag: its regional council uses a logo, and the flag that Wikidata names is a cultural flag that no authority adopted.",
  AQ: "Antarctica has no official flag. Wikidata's flag for the code is the Antarctic Treaty's, on another item, and its drawing is CC BY-SA; the flags proposed for the continent are no government's. It has no default flag here: Graham Bartram's and the True South proposals are its variants, asked for by name (`flag(\"AQ\", { variant: \"true-south\" })`, docs/decisions.md).",
  EH: "Western Sahara has no flag of its own on Wikidata, and two states claim it: the Sahrawi Arab Democratic Republic and Morocco. It has no default flag here, so as to take neither side: each one's flag is a variant, asked for by name (`flag(\"EH\", { variant: \"sadr\" })`, docs/decisions.md).",
};

// Where a square, 4:3 or round crop of a flag should sit, judged flag by flag (scripts/framing.ts reads it). A crop
// from the centre passes the colour test for most flags, and is right for the ones whose meaning is in the middle
// (Japan's disc, a coat of arms, a plain tricolour), so those have no line here. A line says the centre is wrong: the
// meaning sits at the hoist or in a canton (the United States' stars and its stripes, Uruguay's Sun of May), at the
// fly (Rwanda's sun), or is spread across the flag so that no square crop shows it ("whole").
//
//   at: "left" | "right" | "top" | "bottom"  the side a crop keeps; the crop fills the frame and loses the other side.
//   at: "whole"                              no crop shows this flag: `auto` shows all of it. A crop asked for by name
//                                            (fit: "crop") is still the centre crop, because that is what was asked.
//   why                                      written beside every line, and listed in docs/framing.md.
//   loses                                    a colour the crop may drop, with the reason. A crop that drops a colour
//                                            covering 5% of the flag is used only where this is written; otherwise the
//                                            flag is shown whole.
//
// Judged on 2026-10-09 by looking at every flag's whole picture beside its centre crop (docs/framing.md).
type Anchor = "left" | "right" | "top" | "bottom" | "centre";
interface Focus {
  at: Exclude<Anchor, "centre"> | "whole";
  why: string;
  loses?: string;
}

const group = (at: Focus["at"], why: string, codes: readonly string[]): Record<string, Focus> => Object.fromEntries(codes.map((code) => [code, { at, why }]));

const SIDES: Readonly<Record<string, Focus>> = {
  ...group("left", "An emblem sits in a canton at the hoist and the flag's body runs on from it, so a crop from the left keeps the emblem and a slice of the body, as a hand-drawn square of the flag does; the centre crop shows only the body.", [
    "US", "UM", "LR", "MY", "TW", "CL", "CN", "AW", "CW", "SB", "UZ", "WS", "TG", "TO", "MT", "SG", "UY", "GR", "US-HI", "US-GA", "BR-AC", "BR-AM", "BR-GO", "BR-MA", "BR-PI", "BR-SE", "BR-SP", "FR-BRE",
  ]),
  ...group("left", "A triangle, chevron or wedge at the hoist holds the flag's emblem or its meaning, and a crop from the left keeps it with the stripes it points into; the centre crop shows the stripes and loses it.", [
    "CU", "CZ", "DJ", "ER", "GQ", "JO", "KM", "KW", "MZ", "PH", "PR", "PS", "SD", "SS", "ST", "SX", "TL", "VU", "ZA", "ZW", "BR-BA", "US-OH", "BH",
  ]),
  ...group("left", "A bar or band at the hoist (a different colour or a pattern) is part of what makes the flag this one, and a crop from the left keeps it beside the main field; the centre crop drops it.", ["AE", "BJ", "MG", "BY", "DE-HB", "TM"]),
  ...group("left", "The flag's emblem sits nearer the hoist than the middle, so a crop from the left shows all of it where the centre crop cuts it.", [
    "CD", "CF", "GW", "MH", "MN", "NA", "NR", "TR", "KP", "SC", "US-CO", "US-MN", "US-NC", "US-NV", "US-SC", "US-TX", "DE-RP",
  ]),
  ...group("left", "The cross is set towards the hoist, as on the other Nordic flags, so a crop from the centre puts it in the wrong place; a crop from the left keeps its shape and its place.", ["DK", "FI", "FO", "IS", "NO", "SE", "AX"]),
  ...group("right", "The emblem sits in the fly, away from the pole, so a crop from the right keeps it with the stripes beside it.", ["RW", "ZM"]),
  ...group("whole", "A Blue or Red Ensign: the Union Flag in the canton and a badge or stars in the fly make the flag, and no square crop holds both, so a crop would show one half of it.", [
    "AI", "AU", "AU-NSW", "AU-QLD", "AU-SA", "AU-TAS", "AU-VIC", "AU-WA", "BM", "CK", "FJ", "FK", "GS", "IO", "KY", "MS", "NU", "NZ", "PN", "TC", "TV", "VG", "CA-MB", "CA-ON",
  ]),
  ...group("whole", "The meaning is spread across the whole flag (two emblems, or a design that runs from one end to the other), so any square crop is a part of it that another flag could share.", [
    "AS", "AU-NT", "BR-MS", "CA-SK", "CA-NL", "CA-NU", "CX", "TF", "TK", "US-AK", "US-DC", "LK",
  ]),
  ...group("left", "The emblem sits in a canton at the hoist on a plain field, so a crop from the centre is a square of one colour; a crop from the left keeps the emblem, as a hand-drawn square of the flag would.", ["SUHH", "SUHH--1936"]),
  ...group("left", "The blue canton with its stars or its wheel sits at the hoist, and a crop from the centre cuts half of it away; a crop from the left keeps it whole with the red field beside it.", ["BUMM", "BUMM--union", "MM--union-of-burma"]),
  QA: {
    at: "whole",
    why: "The serrated white band covers the hoist for more than a third of the flag, so a square at the hoist is white and a square from the centre is plain maroon; neither is the flag, which is both.",
  },
  // A crop that keeps the hoist and drops a colour covering 5% of the flag, with the reason it is still the better frame.
  BS: {
    at: "left",
    why: "The black triangle at the hoist is the Bahamas' flag at a glance, and a crop from the left keeps it with the three stripes it points into; the centre crop shows only the stripes.",
    loses: "The gold band is shorter in the crop because the triangle takes most of its width, and it still reads as a band between two aqua ones.",
  },
};

// Crops that keep the hoist and drop a colour covering 5% of the flag, each with the reason it is still the better frame.
// Seen beside the whole flag on 2026-10-09: the colour is still on the frame, only smaller, and what the crop
// keeps is what a person would draw if asked for the flag in a square.
const ALLOWED: Readonly<Record<string, string>> = {
  ER: "The green and blue fields are cut to the corners above and below the red triangle, and the triangle with its emblem is what makes the flag.",
  GW: "The green band is half as long, and the red bar with its black star and the yellow and green bands are all there.",
  JO: "The white band is shorter because the red triangle takes most of the width, and the three bands and the triangle with its star are all there.",
  MT: "The red field is narrower in the crop, and the white field with the George Cross in its corner, which is what makes the flag, is whole.",
  NA: "The green triangle is cut short, and the sun, the red diagonal and the blue field are all there.",
  SB: "The green triangle is cut short, and the stars on the blue field and the yellow diagonal are all there, large.",
  SC: "The white and green rays are shorter, and the five rays fanning from the hoist, which is the flag, are all there.",
  SS: "The red and green stripes are shorter because the triangle takes most of the width, and the black stripe, the triangle and its star are all there.",
};
const FOCUS: Readonly<Record<string, Focus>> = { ...SIDES, ...Object.fromEntries(Object.entries(ALLOWED).map(([code, loses]) => [code, { ...SIDES[code]!, loses }])) };

// A place's other flags in real use, each with its status and the reason, for `flag(code, { variant })`,
// `variantsOf(code)` and the manifest. Where a place has more than one flag in real use, `default` names the one
// `flag(code)` gives (its drawing is the place's own selection: NAMED, CHOSEN or Wikidata's), and every variant with a
// `file` is another Commons drawing, fetched, licence-checked and shipped as `/flags/<code>--<id>`. A variant whose
// `file` is null and has no military slug is the place's own flag. A military slug names a drawing in that set. `default: null` means the place has no flag of its own here (Northern
// Ireland): `flag(code)` is null and the variants are asked for by name. `disputed` is true where the territory
// or the choice of flag is disputed. The package takes no side (README, Disputed and
// alternative flags). `status`: official (adopted by the authority that has the right to), de-facto (flown by whoever
// holds the territory, without that recognition), historical (no longer official, still flown) or local (a flag in
// use there that its authority has not made the place's own) or proposed (a design put forward for a place that has no
// flag of its own, adopted by no government). Documented use has no turn in the national timeline. A variant whose drawing's licence cannot ship is left out, and the build says so.
// `name`/`nameJa` are for a menu; the Japanese is marked for review (docs/strings-ja.md).
type VariantStatus = Variant["status"];
// What kind of page a variant's dates come from: `official` (a government, parliament, archive or law text), `reference` (a
// vexillological reference or a scholarly article) or `encyclopedia` (Wikipedia: a better source is wanted). Left out, `encyclopedia`.
type SourceKind = "official" | "reference" | "encyclopedia";
// What a variant is the answer to on its days: `legal` is the flag the law made the country's national flag, `in-use` the flag it flew
// as its own in practice. Most flags are both. A role may start or end on another day than the flag's own `from` and `until`
// (Australia's Blue Ensign was flown from 1901 and became the national flag in law in 1954).
type FlagRole = "legal" | "in-use";
type RoleSpec = FlagRole | { role: FlagRole; from?: string | null; until?: string | null };
// Why a flag is only one of the two, and who says so: required wherever a variant is not both.
interface RoleNote {
  why: string;
  source: string;
  sourceKind: SourceKind;
}
// A flag whose display is restricted by law outside history and education: never returned by a default lookup, and left out of every list, picker, quiz and pack.
interface RestrictedSpec {
  reason: string;
  reasonJa: string;
  law: readonly string[];
  allowedFor: string;
  allowedForJa: string;
}
interface VariantSpec {
  kind?: Variant["kind"];
  usage?: Variant["usage"];
  military?: string;
  id: string;
  name: string;
  nameJa: string;
  status: VariantStatus;
  from: string | null;
  until: string | null;
  // Left out, an official or historical variant must say (historic-flags.ts always does); a de-facto or local one has no turn and has none.
  roles?: readonly RoleSpec[];
  roleNote?: RoleNote;
  roleNoteJa?: string;
  restricted?: RestrictedSpec;
  why: string;
  whyJa: string;
  source: string;
  sourceKind?: SourceKind;
  file: string | null;
}
interface VariantSet {
  disputed: boolean;
  default: string | null;
  variants: readonly VariantSpec[];
}

const FRANCE_FILE = "Flag of France.svg";
const france = (place: string, placeJa: string, article: string): VariantSpec => ({
  id: "france",
  name: "France's flag",
  nameJa: "フランスの国旗",
  status: "official",
  from: null,
  until: null,
  why: `The French tricolour is ${place}'s official flag: it is part of France, and its law gives it no flag of its own.`,
  whyJa: `フランスの三色旗が${placeJa}の公式の旗です。${placeJa}はフランスの一部で、法律で独自の旗は定められていません。`,
  source: article,
  file: FRANCE_FILE,
});

const current = (event: typeof darkBlue, id: string, name: string, nameJa: string, earlier?: VariantSpec): VariantSet => ({
  disputed: false,
  default: id,
  variants: [
    ...(earlier === undefined ? [] : [earlier]),
    {
      id, name, nameJa, status: "official", from: event.date, until: null, file: null,
      source: event.source, sourceKind: event === beehive ? "official" : "reference",
      why: `${event.description.en} This is the drawing in use from ${event.date}.`,
      whyJa: `${event.description.ja}この図は${event.date}から使われています。`,
    },
  ],
});

const VARIANTS: Readonly<Record<string, VariantSet>> = {
  ...HISTORIC,
  ...FORMER_VARIANTS,
  HN: current(darkBlue, "dark-blue", "Dark blue bands and stars", "濃い青の帯と星", {
    id: "dark-blue-1949",
    name: "Dark blue before the turquoise flag",
    nameJa: "青緑の旗の前の濃い青の旗",
    status: "historical",
    from: "1949-01-26",
    until: turquoise.date,
    why: "The earlier dark blue flag used the same drawing as the one restored in 2026.",
    whyJa: "以前の濃い青の旗は、2026年に復活した旗と同じ図です。",
    source: turquoise.source,
    sourceKind: "reference",
    file: "Flag of Honduras (1949–2022, 2026–present).svg",
  }),
  KG: current(rays, "straight-rays", "Sun with straight rays", "直線の光を放つ太陽"),
  "US-MS": current(magnolia, "magnolia", "Magnolia flag", "モクレンの旗"),
  "US-UT": current(beehive, "beehive", "Beehive flag", "蜂の巣箱の旗"),
  ...KIND_VARIANTS,
  AF: {
    disputed: true,
    default: "republic",
    variants: [
      {
        id: "republic",
        name: "The Islamic Republic's tricolour",
        nameJa: "アフガニスタン・イスラム共和国の三色旗",
        status: "official",
        from: "2013",
        until: null,
        why: "The flag of the Islamic Republic of Afghanistan (2013 to 2021) in black, red and green: still the flag at the United Nations and the one every flag set draws, so it is the default. Its government fell on 2021-08-15; it is still flown by its representatives abroad and by the people who oppose the new rulers.",
        whyJa: "2013年から2021年までのアフガニスタン・イスラム共和国の旗で、黒・赤・緑です。国連ではいまもこの旗が使われ、どの旗の一覧にもこの旗が載っているので、初期設定の旗にしています。政府は2021年8月15日に倒れましたが、海外にいる政府の代表や、新しい政権に反対する人たちが、いまも掲げています。",
        source: "https://en.wikipedia.org/wiki/Flag_of_Afghanistan",
        file: null,
      },
      {
        id: "de-facto",
        name: "The Taliban's flag",
        nameJa: "タリバンの旗",
        status: "de-facto",
        from: "2021-08-15",
        until: null,
        why: "The white flag with the shahada, flown by the Islamic Emirate of Afghanistan since it took the government on 2021-08-15. Wikidata's preferred flag for the country. The United Nations has not recognised the Taliban government, and its seat is not theirs.",
        whyJa: "シャハーダ（信仰告白）が書かれた白い旗です。2021年8月15日に政権をとったアフガニスタン・イスラム首長国が、それ以来掲げています。Wikidataが優先している旗です。国連はタリバン政権を承認しておらず、国連の議席もタリバン政権のものではありません。",
        source: "https://en.wikipedia.org/wiki/Flag_of_the_Taliban",
        file: "Flag of the Taliban.svg",
      },
    ],
  },
  SH: {
    disputed: false,
    default: "saint-helena",
    variants: [
      {
        id: "saint-helena",
        name: "Saint Helena's flag",
        nameJa: "セントヘレナの旗",
        status: "official",
        from: null,
        until: null,
        why: "Saint Helena's own flag, the blue ensign with the island's badge: what the island flies.",
        whyJa: "セントヘレナ独自の旗で、島のバッジがついたブルー・エンサインです。島が掲げている旗です。",
        source: "https://en.wikipedia.org/wiki/Flag_of_Saint_Helena",
        file: null,
      },
      {
        id: "union-flag",
        name: "The Union Flag",
        nameJa: "ユニオン・フラッグ（イギリス国旗）",
        status: "official",
        from: null,
        until: null,
        why: "Wikidata gives the Union Flag as the flag of Saint Helena, Ascension and Tristan da Cunha as a whole, the British Overseas Territory that these three islands form.",
        whyJa: "Wikidataはユニオン・フラッグを、セントヘレナ、アセンション、トリスタンダクーニャ全体（この3つの島でできているイギリス海外領土）の旗としています。",
        source: "https://en.wikipedia.org/wiki/Saint_Helena,_Ascension_and_Tristan_da_Cunha",
        file: "Flag of the United Kingdom (1-2).svg",
      },
    ],
  },
  "DE-BY": {
    disputed: false,
    default: "lozenges",
    variants: [
      {
        id: "lozenges",
        name: "White and blue lozenges",
        nameJa: "白と青の菱形模様の旗",
        status: "official",
        from: null,
        until: null,
        why: "One of Bavaria's two flags of equal standing, the one the state government and most people fly: the default.",
        whyJa: "バイエルンにある同じ地位の2つの旗の一方で、州政府と多くの人が掲げる旗です。初期設定の旗にしています。",
        source: "https://en.wikipedia.org/wiki/Flag_of_Bavaria",
        file: null,
      },
      {
        id: "stripes",
        name: "White and blue stripes",
        nameJa: "白と青の横縞の旗",
        status: "official",
        from: null,
        until: null,
        why: "Bavaria's other flag of equal standing, in two horizontal stripes. Wikidata ranks neither first.",
        whyJa: "バイエルンの同じ地位のもう一方の旗で、2本の横縞です。Wikidataは、どちらも優先していません。",
        source: "https://en.wikipedia.org/wiki/Flag_of_Bavaria",
        file: "Flag of Bavaria (striped).svg",
      },
    ],
  },
  "GB-NIR": {
    disputed: true,
    default: null,
    variants: [
      {
        id: "union-flag",
        name: "The Union Flag",
        nameJa: "ユニオン・フラッグ（イギリス国旗）",
        status: "official",
        from: "1973",
        until: null,
        why: "The only flag Northern Ireland's government flies, and the only official one there since the Parliament of Northern Ireland was abolished in 1973. Flown by many unionists, and not by many nationalists, who prefer the Irish tricolour.",
        whyJa: "北アイルランド政府が掲げる唯一の旗で、1973年に北アイルランド議会が廃止されてから、ここでの唯一の公式の旗です。多くのユニオニスト（連合維持派）が掲げますが、アイルランドの三色旗のほうを好む多くのナショナリスト（アイルランド統一派）は掲げません。",
        source: "https://en.wikipedia.org/wiki/Flags_in_Northern_Ireland",
        file: "Flag of the United Kingdom (3-5).svg",
      },
      {
        id: "ulster-banner",
        name: "The Ulster Banner",
        nameJa: "アルスター旗",
        status: "historical",
        from: "1953",
        until: "1972",
        why: "The flag of the former Government of Northern Ireland (1953 to 1972), with the Red Hand of Ulster under a crown. No longer official, and still flown by many unionists, and by some sports teams. Nationalists do not fly it.",
        whyJa: "1953年から1972年までの北アイルランド政府の旗で、王冠の下にアルスターの赤い手があります。いまは公式ではありませんが、多くのユニオニストと一部のスポーツチームがいまも使っています。ナショナリストは掲げません。",
        source: "https://en.wikipedia.org/wiki/Ulster_Banner",
        file: "Ulster Banner.svg",
      },
    ],
  },
  AQ: {
    disputed: false,
    default: null,
    variants: [
      {
        id: "bartram",
        name: "Graham Bartram's proposal",
        nameJa: "グラハム・バートラムの案",
        status: "proposed",
        from: "1996",
        until: null,
        why: "A plain white map of the continent on a blue field, modelled on the United Nations flag to show neutrality, designed in 1996 by Graham Bartram of the Flag Institute. It is the picture most phones and platforms draw for the flag emoji of Antarctica. No government or body of the Antarctic Treaty has adopted it.",
        whyJa: "青地に大陸の白い地図だけを置いた旗で、中立を表すため国連旗を手本にしています。1996年にフラッグ・インスティテュートのグラハム・バートラムが考案しました。多くのスマートフォンやOSが、南極の旗の絵文字にこの図を使っています。どの政府も、南極条約の機関も採用していません。",
        source: "https://en.wikipedia.org/wiki/Flag_of_Antarctica",
        file: "Proposed flag of Antarctica (Graham Bartram).svg",
      },
      {
        id: "true-south",
        name: "True South",
        nameJa: "トゥルー・サウス（南極の旗案）",
        status: "proposed",
        from: "2018",
        until: null,
        why: "Navy and white stripes with a white peak whose shadow makes an arrow pointing south, designed in 2018 by Evan Townsend and since published as a free vector. It is a proposal for the continent; no government or body of the Antarctic Treaty has adopted it.",
        whyJa: "紺と白の縞に白い山があり、その影が南を指す矢になっています。2018年にエヴァン・タウンゼントが考案し、自由に使えるベクター画像として公開されました。大陸のための案で、どの政府も南極条約の機関も採用していません。",
        source: "https://en.wikipedia.org/wiki/Flag_of_Antarctica",
        file: "True South Antarctic Flag.svg",
      },
    ],
  },
  BQ: {
    disputed: false,
    default: "netherlands",
    variants: [
      {
        id: "netherlands",
        name: "The Netherlands' flag",
        nameJa: "オランダの国旗",
        status: "official",
        from: null,
        until: null,
        why: "The Dutch tricolour is the official flag of the Caribbean Netherlands: Bonaire, Saba and Sint Eustatius are special municipalities of the Netherlands, and the law gives the three together no flag of their own.",
        whyJa: "オランダの三色旗が、カリブ・オランダの公式の旗です。ボネール島、サバ島、シント・ユースタティウス島はオランダの特別自治体で、3島をまとめた独自の旗は、法律で定められていません。",
        source: "https://en.wikipedia.org/wiki/Caribbean_Netherlands",
        file: null,
      },
      {
        id: "bonaire",
        name: "Bonaire's flag",
        nameJa: "ボネール島の旗",
        status: "local",
        from: "1981-12-11",
        until: null,
        why: "Bonaire's own flag, set by its island council's ordinance of 1981-12-11: a white field cut by a diagonal, with a yellow triangle at the top left, a blue one at the bottom right, and a compass ring around a red six-pointed star. It stands for one island of the three, so it is not the place's flag.",
        whyJa: "ボネール島の旗で、1981年12月11日の島議会の条例で定められました。白地を斜めに分け、左上に黄色、右下に青の三角があり、赤い六芒星を羅針盤の輪が囲みます。3島のうちの1島の旗なので、この地域全体の旗ではありません。",
        source: "https://lokaleregelgeving.overheid.nl/CVDR812/2",
        sourceKind: "official",
        file: "Flag of Bonaire.svg",
      },
    ],
  },
  EH: {
    disputed: true,
    default: null,
    variants: [
      {
        id: "sadr",
        name: "The Sahrawi Arab Democratic Republic's flag",
        nameJa: "サハラ・アラブ民主共和国の旗",
        status: "de-facto",
        from: "1976-02-27",
        until: null,
        why: "Black, white and green stripes with a red triangle at the hoist and a red crescent and star in the middle: the flag of the Sahrawi Arab Democratic Republic, which the Polisario Front proclaimed in 1976 and which governs the part of the territory east of the Moroccan berm. It claims all of Western Sahara. Hata takes no side.",
        whyJa: "黒・白・緑の縞で、旗竿側に赤い三角があり、中央に赤い三日月と星があります。ポリサリオ戦線が1976年に建国を宣言したサハラ・アラブ民主共和国の旗です。同国はモロッコの砂の壁より東の地域を治め、西サハラ全体の領有権を主張しています。Hataはどちらの側にも立ちません。",
        source: "https://en.wikipedia.org/wiki/Flag_of_the_Sahrawi_Arab_Democratic_Republic",
        file: "Flag of the Sahrawi Arab Democratic Republic.svg",
      },
      {
        id: "morocco",
        name: "Morocco's flag",
        nameJa: "モロッコの旗",
        status: "de-facto",
        from: null,
        until: null,
        why: "Morocco's red flag with the green pentagram, flown in the part of the territory that Morocco administers, about four fifths of it, and the flag of the state that claims the whole of it. Hata takes no side.",
        whyJa: "赤地に緑の五芒星のモロッコの旗です。モロッコが管理する、西サハラの約5分の4にあたる地域で掲げられています。モロッコは西サハラ全体の領有権を主張しています。Hataはどちらの側にも立ちません。",
        source: "https://en.wikipedia.org/wiki/Western_Sahara",
        file: "Flag of Morocco.svg",
      },
    ],
  },
  SY: {
    disputed: false,
    default: "2025",
    variants: [
      {
        id: "2025",
        name: "The green, white and black flag",
        nameJa: "緑・白・黒の旗",
        status: "official",
        from: "2024-12-08",
        until: null,
        why: "Green, white and black with three red stars: the flag of the Syrian opposition from 2011, and the flag of the government that took Damascus on 2024-12-08. Wikidata's preferred flag.",
        whyJa: "緑・白・黒で、赤い星が3つあります。2011年からのシリアの反体制派の旗で、2024年12月8日にダマスカスを押さえた政権の旗です。Wikidataが優先している旗です。",
        source: "https://en.wikipedia.org/wiki/Flag_of_Syria",
        file: null,
      },
      {
        id: "assad-era",
        name: "The red, white and black flag",
        nameJa: "赤・白・黒の旗（アサド政権時代）",
        status: "historical",
        from: "1980",
        until: "2024-12-08",
        why: "Red, white and black with two green stars: Syria's flag under the Assad governments (1980 to 2024), and still flown by their supporters and in some communities.",
        whyJa: "赤・白・黒で、緑の星が2つあります。アサド政権時代（1980年から2024年）のシリアの旗で、いまも支持者や、一部の地域で掲げられています。",
        source: "https://en.wikipedia.org/wiki/Flag_of_Syria",
        file: "Flag of Syria (1980–2024).svg",
      },
    ],
  },
  GP: {
    disputed: false,
    default: "france",
    variants: [
      { ...france("Guadeloupe", "グアドループ", "https://en.wikipedia.org/wiki/Flag_of_Guadeloupe"), file: null },
      {
        id: "local",
        name: "Guadeloupe's local flag",
        nameJa: "グアドループの非公式の旗",
        status: "local",
        from: null,
        until: null,
        why: "A red flag with a golden sun and a palm branch under three fleurs-de-lis, flown by the regional authorities and many people in Guadeloupe, without official status.",
        whyJa: "赤地に金色の太陽とヤシの枝があり、その上にユリの花（フルール・ド・リス）が3つあります。地域の行政機関と、グアドループの多くの人が掲げていますが、公式なものではありません。",
        source: "https://en.wikipedia.org/wiki/Flag_of_Guadeloupe",
        file: "Flag of Guadeloupe (local) variant.svg",
      },
    ],
  },
  MQ: {
    disputed: false,
    default: "martinique",
    variants: [
      {
        id: "martinique",
        name: "Martinique's flag",
        nameJa: "マルティニークの旗",
        status: "official",
        from: "2023-02-02",
        until: null,
        why: "A red triangle at the hoist with green over black: Martinique's own flag, adopted by the Assembly of Martinique on 2023-02-02 by 44 votes to none, and Wikidata's choice. It was flown for decades before that by the independence movement and by many people there.",
        whyJa: "旗ざお側に赤い三角形があり、その右側に上が緑、下が黒の帯がある、マルティニーク独自の旗です。2023年2月2日にマルティニーク議会が、賛成44、反対なしで採択しました。Wikidataが選んでいる旗でもあります。それ以前から何十年も、独立運動の人たちや、多くの人が掲げていました。",
        source: "https://en.wikipedia.org/wiki/Flag_of_Martinique",
        file: null,
      },
      {
        id: "france",
        name: "France's flag",
        nameJa: "フランスの国旗",
        status: "official",
        from: null,
        until: null,
        why: "The French tricolour, the national flag: Martinique is part of France, and the flag of the Republic flies there beside Martinique's own. It was the only official flag there until 2023-02-02.",
        whyJa: "国旗であるフランスの三色旗です。マルティニークはフランスの一部で、共和国の旗が、マルティニーク独自の旗と並んで掲げられます。2023年2月2日まで、ここで公式な旗はこの旗だけでした。",
        source: "https://en.wikipedia.org/wiki/Flag_of_Martinique",
        file: FRANCE_FILE,
      },
    ],
  },
  GF: {
    disputed: false,
    default: "france",
    variants: [
      { ...france("French Guiana", "仏領ギアナ", "https://en.wikipedia.org/wiki/Flag_of_French_Guiana"), file: null },
      {
        id: "local",
        name: "French Guiana's local flag",
        nameJa: "仏領ギアナの非公式の旗",
        status: "local",
        from: null,
        until: null,
        why: "A green and yellow flag divided on the diagonal, with a red star, flown by many people in French Guiana, without official status.",
        whyJa: "緑と黄色が斜めに分かれていて、赤い星がある旗です。仏領ギアナで多くの人が掲げていますが、公式なものではありません。",
        source: "https://en.wikipedia.org/wiki/Flag_of_French_Guiana",
        file: "Flag of French Guiana.svg",
      },
    ],
  },
  RE: {
    disputed: false,
    default: "france",
    variants: [
      { ...france("Réunion", "レユニオン", "https://en.wikipedia.org/wiki/Flag_of_R%C3%A9union"), file: null },
      {
        id: "local",
        name: "The Lofo",
        nameJa: "ロフォ（レユニオンの旗案）",
        status: "local",
        from: null,
        until: null,
        why: "The Lofo, a flag proposed for Réunion, with a volcano and rays, flown by many people there, without official status.",
        whyJa: "ロフォは、レユニオンの旗として出された案で、火山と光線が描かれています。多くの人が掲げていますが、公式なものではありません。",
        source: "https://en.wikipedia.org/wiki/Flag_of_R%C3%A9union",
        file: "Proposed flag of Réunion (VAR).svg",
      },
    ],
  },
  YT: {
    disputed: false,
    default: "france",
    variants: [
      { ...france("Mayotte", "マヨット", "https://en.wikipedia.org/wiki/Flag_of_Mayotte"), file: null },
      {
        id: "local",
        name: "Mayotte's local flag",
        nameJa: "マヨットの非公式の旗",
        status: "local",
        from: null,
        until: null,
        why: "A flag with the hibiscus and the lettering, used by the departmental council, without official status. Wikidata's choice for the place.",
        whyJa: "ハイビスカスと文字がついた旗で、県議会が使っていますが、公式なものではありません。Wikidataがこの地域の旗として選んでいます。",
        source: "https://en.wikipedia.org/wiki/Flag_of_Mayotte",
        file: "Flag of Mayotte (Local).svg",
      },
    ],
  },
  BL: {
    disputed: false,
    default: "france",
    variants: [
      { ...france("Saint-Barthélemy", "サン・バルテルミー", "https://en.wikipedia.org/wiki/Flag_of_Saint_Barth%C3%A9lemy"), file: null },
      {
        id: "local",
        name: "Saint-Barthélemy's local flag",
        nameJa: "サン・バルテルミーの非公式の旗",
        status: "local",
        from: null,
        until: null,
        why: "A flag with the island's arms, used by the territorial collectivity, without official status. Wikidata's choice for the place.",
        whyJa: "島の紋章がついた旗で、地域共同体が使っていますが、公式なものではありません。Wikidataがこの地域の旗として選んでいます。",
        source: "https://en.wikipedia.org/wiki/Flag_of_Saint_Barth%C3%A9lemy",
        file: "Flag of Saint Barthélemy (local).svg",
      },
    ],
  },
  PM: {
    disputed: false,
    default: "france",
    variants: [
      { ...france("Saint-Pierre and Miquelon", "サンピエール島・ミクロン島", "https://en.wikipedia.org/wiki/Flag_of_Saint_Pierre_and_Miquelon"), file: null },
      {
        id: "local",
        name: "The local flag of Saint-Pierre and Miquelon",
        nameJa: "サンピエール島・ミクロン島の非公式の旗",
        status: "local",
        from: null,
        until: null,
        why: "A flag with three ships, one for each of the cultures of the islands (the Basque, Breton and Norman ones), flown by the territorial council, without official status. Wikidata's choice for the place.",
        whyJa: "3隻の船が描かれた旗で、島の3つの文化（バスク、ブルターニュ、ノルマンディー）を1隻ずつで表します。地方議会が掲げていますが、公式なものではありません。Wikidataがこの地域の旗として選んでいます。",
        source: "https://en.wikipedia.org/wiki/Flag_of_Saint_Pierre_and_Miquelon",
        file: "Flag of Saint-Pierre and Miquelon.svg",
      },
    ],
  },
  WF: {
    disputed: false,
    default: "france",
    variants: [
      { ...france("Wallis and Futuna", "ウォリス・フツナ", "https://en.wikipedia.org/wiki/Flag_of_Wallis_and_Futuna"), file: null },
      {
        id: "local",
        name: "The local flag of Wallis and Futuna",
        nameJa: "ウォリス・フツナの非公式の旗",
        status: "local",
        from: null,
        until: null,
        why: "A red flag with a white saltire and the French tricolour in the canton, flown by the territory, without official status. Wikidata's choice for the place.",
        whyJa: "赤地に白い斜め十字があり、左上にフランスの三色旗があります。この地域が掲げていますが、公式なものではありません。Wikidataがこの地域の旗として選んでいます。",
        source: "https://en.wikipedia.org/wiki/Flag_of_Wallis_and_Futuna",
        file: "Flag of Wallis and Futuna.svg",
      },
    ],
  },
  NC: {
    disputed: false,
    default: "kanak",
    variants: [
      {
        id: "kanak",
        name: "The Kanak flag",
        nameJa: "カナック旗",
        status: "official",
        from: "2010",
        until: null,
        why: "The flag of the FLNKS, the Kanak independence movement, which has flown beside France's in New Caledonia since 2010, by agreement between the French State and the territory's institutions: the territory's own flag and Wikidata's choice.",
        whyJa: "カナック独立運動FLNKSの旗で、フランス政府と地域の機関の合意により、2010年からニューカレドニアでフランスの旗と並んで掲げられています。この地域独自の旗で、Wikidataが選んでいる旗です。",
        source: "https://en.wikipedia.org/wiki/Flag_of_New_Caledonia",
        file: null,
      },
      france("New Caledonia", "ニューカレドニア", "https://en.wikipedia.org/wiki/Flag_of_New_Caledonia"),
    ],
  },
  PF: {
    disputed: false,
    default: "french-polynesia",
    variants: [
      {
        id: "french-polynesia",
        name: "French Polynesia's flag",
        nameJa: "仏領ポリネシアの旗",
        status: "official",
        from: "1984",
        until: null,
        why: "French Polynesia's own flag, official since the territory's statute of 1984, and Wikidata's preferred flag.",
        whyJa: "仏領ポリネシア独自の旗で、1984年の自治法から公式になりました。Wikidataが優先している旗です。",
        source: "https://en.wikipedia.org/wiki/Flag_of_French_Polynesia",
        file: null,
      },
      france("French Polynesia", "仏領ポリネシア", "https://en.wikipedia.org/wiki/Flag_of_French_Polynesia"),
    ],
  },
  "FR-BRE": {
    disputed: false,
    default: "gwenn-ha-du",
    variants: [
      {
        id: "gwenn-ha-du",
        name: "The Gwenn-ha-du",
        nameJa: "グウェン・ハ・ドゥ（ブルターニュの旗）",
        status: "local",
        from: "1923",
        until: null,
        why: "The black and white flag of Brittany with its ermine canton, designed in 1923 and flown across the region by its people and its towns. It is the flag in real use, but not the region's official symbol: the Région Bretagne's official symbol is a logo.",
        whyJa: "ブルターニュの黒と白の旗で、左上にアーミン（オコジョの毛皮）の模様があります。1923年にデザインされ、地域の人々や町が掲げています。実際によく使われている旗ですが、地域の公式なシンボルではありません。ブルターニュ地域圏の公式なシンボルは、ロゴです。",
        source: "https://en.wikipedia.org/wiki/Flag_of_Brittany",
        file: null,
      },
    ],
  },
  "IN-JK": { disputed: true, default: null, variants: [] },
  "IN-LA": { disputed: true, default: null, variants: [] },
  "PK-GB": { disputed: true, default: null, variants: [] },
  "PK-JK": {
    disputed: true,
    default: "azad-kashmir",
    variants: [
      {
        id: "azad-kashmir",
        name: "Azad Kashmir's flag",
        nameJa: "アザド・カシミールの旗",
        status: "official",
        from: "1975",
        until: null,
        why: "The flag of the Azad Jammu and Kashmir government, set by its State Flag Ordinance of 1975. The territory is administered by Pakistan and claimed by India, and the flag is the one used by the government its ISO 3166-2 code belongs to; the package takes no side on the claim.",
        whyJa: "アザド・ジャンムー・カシミール政府の旗で、1975年の州旗条例で定められました。この地域はパキスタンが支配し、インドが領有を主張しています。この旗は、ISO 3166-2のコードの地域の政府が使っています。領有の主張には、どちらの側にも立ちません。",
        source: "https://en.wikipedia.org/wiki/Flag_of_Azad_Kashmir",
        file: null,
      },
    ],
  },
  // The former countries (HISTORICAL): where a state flew more than one flag in the years a sport knows it, the one a table
  // most often needs is the default and the others are dated variants (none is chosen by year: `flag(code, { variant })`).
  SUHH: {
    disputed: false,
    default: "1955",
    variants: [
      {
        id: "1955",
        name: "The flag of 1955 to 1991",
        nameJa: "1955年から1991年の国旗",
        status: "official",
        from: "1955-08-19",
        until: "1991-12-25",
        why: "The red flag with the gold hammer and sickle and the gold-edged red star in the canton that the Soviet Union flew from 1955 until it was dissolved, at every Games from 1956 to 1988 except the 1984 Summer Games.",
        whyJa: "鎌とハンマーと、金のふちのある赤い星が左上にある赤い旗で、ソ連が1955年から解体するまで掲げていました。1956年から1988年までのオリンピック大会（1984年の夏季大会を除く）で使われました。",
        source: "https://en.wikipedia.org/wiki/Flag_of_the_Soviet_Union",
        file: null,
      },
      {
        id: "1936",
        name: "The flag of 1936 to 1955",
        nameJa: "1936年から1955年の国旗",
        status: "historical",
        from: "1936-12-05",
        until: "1955-08-19",
        why: "The earlier version of the flag, in a darker red with the emblem drawn a little differently, which the Soviet Union flew at its first Olympic Games, Helsinki 1952.",
        whyJa: "それより前の旗で、赤がより濃く、紋章の描き方が少し違います。ソ連が初めて参加したオリンピック、1952年のヘルシンキ大会で使われました。",
        source: "https://en.wikipedia.org/wiki/Flag_of_the_Soviet_Union",
        file: "Flag of the Soviet Union (1936 – 1955).svg",
      },
    ],
  },
  YUCS: {
    disputed: false,
    default: "sfry",
    variants: [
      {
        id: "sfry",
        name: "The flag of the Socialist Federal Republic",
        nameJa: "ユーゴスラビア社会主義連邦共和国の国旗",
        status: "official",
        from: "1946",
        until: "1992-04-27",
        why: "The blue, white and red tricolour with a gold-edged red star, the flag of Yugoslavia's years as a sporting power (every Games from 1948 to 1988): the default.",
        whyJa: "青・白・赤の三色旗に、金のふちのある赤い星がある旗で、ユーゴスラビアがスポーツの強国だった時代の旗です（1948年から1988年のすべての大会）。初期設定の旗です。",
        source: "https://en.wikipedia.org/wiki/Flag_of_Yugoslavia",
        file: null,
      },
      {
        id: "fry",
        name: "The flag of the Federal Republic",
        nameJa: "ユーゴスラビア連邦共和国の国旗",
        status: "official",
        from: "1992-04-27",
        until: "2003-02-04",
        why: "The plain blue, white and red tricolour of the Federal Republic of Yugoslavia (Serbia and Montenegro), which competed as Yugoslavia at the Games of 1996 and 2000. The same drawing is the flag of Serbia and Montenegro (CSXX).",
        whyJa: "ユーゴスラビア連邦共和国（セルビア・モンテネグロ）の、星のない青・白・赤の三色旗で、1996年と2000年の大会にユーゴスラビアとして参加しました。同じ絵がセルビア・モンテネグロ（CSXX）の旗です。",
        source: "https://en.wikipedia.org/wiki/Flag_of_Yugoslavia",
        file: "Flag of Serbia and Montenegro (1992–2006).svg",
      },
      {
        id: "kingdom",
        name: "The flag of the Kingdom",
        nameJa: "ユーゴスラビア王国の国旗",
        status: "historical",
        from: "1918",
        until: "1941",
        why: "The blue, white and red tricolour of the Kingdom of the Serbs, Croats and Slovenes and then of Yugoslavia, without a star, under which the country competed at the Games of 1920 to 1936.",
        whyJa: "セルビア・クロアチア・スロベニア王国、のちのユーゴスラビア王国の、星のない青・白・赤の三色旗で、1920年から1936年の大会にこの旗で参加しました。",
        source: "https://en.wikipedia.org/wiki/Flag_of_Yugoslavia",
        file: "Flag of Yugoslavia (1918–1941).svg",
      },
    ],
  },
  BUMM: {
    disputed: false,
    default: "socialist",
    variants: [
      {
        id: "socialist",
        name: "The flag of 1974 to 2010",
        nameJa: "1974年から2010年の国旗",
        status: "official",
        from: "1974-01-03",
        until: "2010-10-21",
        why: "The red flag with the blue canton, the cogwheel and ears of rice and the ring of fourteen stars, adopted with the 1974 constitution and kept by Myanmar until 2010: the default.",
        whyJa: "赤地に、左上の青い四角があり、歯車と稲穂、14個の星の輪があります。1974年憲法で採択され、2010年までミャンマーが使いました。初期設定の旗です。",
        source: "https://en.wikipedia.org/wiki/Flag_of_Myanmar",
        file: null,
      },
      {
        id: "union",
        name: "The flag of 1948 to 1974",
        nameJa: "1948年から1974年の国旗",
        status: "historical",
        from: "1948-01-04",
        until: "1974-01-03",
        why: "The flag of the Union of Burma from its independence: red, with a blue canton holding one large white star among five small ones.",
        whyJa: "ビルマ連邦が独立したときからの旗です。赤地で、左上の青い四角に、大きな白い星が1つと、小さな星が5つあります。",
        source: "https://en.wikipedia.org/wiki/Flag_of_Myanmar",
        file: "Flag of Burma (1948–1974).svg",
      },
    ],
  },
};

// Former countries, for the places a medal table, a record book or a history of a sport still names: each is a
// place of its own under a code that no present-day country uses, with its flag, the years it flew, and the sports
// and ISO codes that also find it. The canonical code is the ISO 3166-3 code (four letters: SUHH, DDDE, YUCS ...)
// where the standard has one, else the IOC's (FRG, BOH, WIF). `aliases` are the other codes a table is likely to
// hold: the ISO 3166-1 alpha-2 and alpha-3 the place had (SU, SUN, DD, DDR ...) and the IOC's three letters (URS, GDR,
// TCH, YUG ...). A code that two former countries held (CS: Czechoslovakia until 1992, Serbia and Montenegro from
// 2003) is an alias of neither, and is listed with `file: null` so that it says why. `file` is a Wikimedia Commons file that must be
// one of the flag images (P41) of Wikidata's `item` (scripts/select.ts checks), or null where the place has no flag
// here: the flag of an Olympic team that marched under the Olympic flag is the IOC's mark, not a country's, and a
// site draws a badge for it. A place's other flags in real use are in VARIANTS, as for any place. Added in 1.7.0.
// The places ISO 3166-1 reserves a code for without making them countries (Kuni 1.1.0 has none of them), each with the
// flag it has: a place of Hata's own list, like a former country but with no years. `file` is its Commons file, named by hand
// and checked as every other is; null where the place flies another's flag and SAME_PLACE says whose. The ones with no free
// flag, or none of their own, are not here: docs/decisions.md, "Reserved codes".
interface ReservedSpec {
  en: string;
  ja: string;
  file: string | null;
  why: string;
}

const RESERVED: Readonly<Record<string, ReservedSpec>> = {
  IC: {
    en: "Canary Islands",
    ja: "カナリア諸島",
    file: "Flag of the Canary Islands (simple).svg",
    why: "The flag of the Autonomous Community of the Canary Islands, white, blue and yellow vertical stripes as the Statute of Autonomy (Organic Law 10/1982) describes it, without the coat of arms that the government's own version has. The law gives no ratio; Commons' drawing is 3:2, the usual one.",
  },
  CP: {
    en: "Clipperton Island",
    ja: "クリッパートン島",
    file: null,
    why: "Clipperton Island has no flag of its own; France administers it and its flag is France's tricolour, as FR-CP's is.",
  },
};

interface HistoricalSpec {
  en: string;
  ja: string; // the usual Japanese name; marked for review with the rest of the Japanese (docs/strings-ja.md)
  item: string | null; // the Wikidata item whose flag image names `file`; null with a file: a state with no item here (former-flags.ts), its Commons file named by hand
  from: string; // the first year it flew its flag (or the state's first year)
  until: string; // the last
  aliases: readonly string[];
  file: string | null;
  why: string;
}

const HISTORICAL: Readonly<Record<string, HistoricalSpec>> = {
  SUHH: {
    en: "Soviet Union",
    ja: "ソビエト連邦",
    item: "Q15180",
    from: "1922",
    until: "1991",
    aliases: ["SU", "SUN", "URS"],
    file: "Flag of the Soviet Union.svg",
    why: "The flag of 1955 to 1991, the one the Soviet Union flew at the Olympic Games from 1956 to 1988 (it stayed away in 1984) and at every world championship of its last 36 years; Wikidata's statement for it runs 1955-08-19 to 1991-12-25. The flag of 1936 to 1955 (a darker red, the emblem drawn a little differently), which it flew at its first Games, Helsinki 1952, is the `1936` variant.",
  },
  DDDE: {
    en: "East Germany",
    ja: "東ドイツ",
    item: "Q16957",
    from: "1949",
    until: "1990",
    aliases: ["DD", "DDR", "GDR"],
    file: "Flag of the German Democratic Republic.svg",
    why: "The flag with the hammer and compass in a wreath of rye, which the German Democratic Republic flew from 1959-10-01 to 1990 and under which it competed at the Games from 1968 to 1988 (it stayed away in 1984), after a team it shared with West Germany until 1964; before 1959 its flag was Germany's plain tricolour. Wikidata's preferred flag.",
  },
  FRG: {
    en: "West Germany",
    ja: "西ドイツ",
    item: "Q713750",
    from: "1949",
    until: "1990",
    aliases: [],
    file: "Flag of Germany.svg",
    why: "The Federal Republic of Germany's flag from 1949 to 1990 is the black, red and gold tricolour that Germany flies today (Basic Law, Article 22), so West Germany ships the same picture as Germany's: `FRG` and `DE` are one drawing, and `manifest('FRG').sameAs` says `DE`. The code exists so that a table can keep West Germany's row apart from the united country's.",
  },
  CSHH: {
    en: "Czechoslovakia",
    ja: "チェコスロバキア",
    item: "Q33946",
    from: "1918",
    until: "1992",
    aliases: ["CSK", "TCH"],
    file: "Flag of the Czech Republic.svg",
    why: "Czechoslovakia's flag from 1920 to 1992 (white over red with a blue wedge at the hoist) is the flag the Czech Republic took over unchanged in 1993, so it ships the same picture as Czechia's and `manifest('CSHH').sameAs` says `CZ`; Wikidata names the same Commons file for the Czechoslovak item. Its alpha-2 code, CS, is not an alias: Serbia and Montenegro held it from 2003 (`CS` is listed with that reason).",
  },
  YUCS: {
    en: "Yugoslavia",
    ja: "ユーゴスラビア",
    item: "Q83286",
    from: "1918",
    until: "2003",
    aliases: ["YU", "YUG"],
    file: "Flag of Yugoslavia (1946-1992).svg",
    why: "The flag of the Socialist Federal Republic (blue, white and red with a gold-edged red star, 1946 to 1992), because it is the flag Yugoslavia's teams marched under at every Olympic Games from 1948 to 1988 and at the world championships in basketball, handball, water polo, football and hockey. The state used two other flags in 1918 to 2003, each a variant with its dates: the Kingdom's tricolour (`kingdom`) and the Federal Republic's plain one (`fry`).",
  },
  CSXX: {
    en: "Serbia and Montenegro",
    ja: "セルビア・モンテネグロ",
    item: "Q37024",
    from: "2003",
    until: "2006",
    aliases: ["SCG"],
    file: "Flag of Serbia and Montenegro (1992–2006).svg",
    why: "The State Union of Serbia and Montenegro (2003 to 2006) kept the blue, white and red tricolour that the Federal Republic of Yugoslavia had flown since 1992, so Commons has one file for both and it ships the same picture as Yugoslavia's `fry` variant. Wikidata's flag for the item. Its alpha-2 code, CS, is not an alias (Czechoslovakia held it first).",
  },
  ANHH: {
    en: "Netherlands Antilles",
    ja: "オランダ領アンティル",
    item: "Q25227",
    from: "1954",
    until: "2010",
    aliases: ["AN", "ANT", "AHO"],
    file: "Flag of the Netherlands Antilles (1986–2010).svg",
    why: "The flag of 1986 to 2010, with five stars for the islands that remained after Aruba left, which the Netherlands Antilles flew at its Olympic Games from 1988 to 2008. Wikidata's preferred flag. The flag of 1959 to 1986 (six stars) has no variant here: its Commons file is CC BY-SA 2.5, which this package does not ship (docs/decisions.md).",
  },
  BUMM: {
    en: "Burma",
    ja: "ビルマ",
    item: "Q13072974",
    from: "1948",
    until: "1989",
    aliases: ["BU", "BUR", "BIR"],
    file: "Flag of Myanmar (1974–2010).svg",
    why: "Burma's flag from 1974 to 2010 (the red field with the blue canton, the cogwheel and rice ears ringed by fourteen stars, for the fourteen states and divisions of the Socialist Republic), which the country kept under the name Myanmar from 1989 until the 2010 flag replaced it; the flag before 1974 is the `union` variant. The code BUMM is ISO 3166-3's for the country as Burma (until 1989).",
  },
  ZRCD: {
    en: "Zaire",
    ja: "ザイール",
    item: "Q6500954",
    from: "1971",
    until: "1997",
    aliases: ["ZR", "ZAR", "ZAI"],
    file: "Flag of Zaire (1971–1997).svg",
    why: "Zaire's flag from 1971 to 1997 (green with a yellow disc and the hand holding a flaming torch), the flag of the country now called the Democratic Republic of the Congo (CD) while it was Zaire. Wikidata's statement on the Zaire item.",
  },
  RHZW: {
    en: "Rhodesia",
    ja: "ローデシア",
    item: "Q217169",
    from: "1965",
    until: "1979",
    aliases: ["RH", "RHO"],
    file: "Flag of Rhodesia (1968–1979).svg",
    why: "Rhodesia's flag from 1968 to 1979 (green, white and green, with the arms in the centre of the white band), the flag it flew until 1979. ISO 3166-3 names the code RHZW for Southern Rhodesia (it was RH, then ZW from 1980). The blue ensign that preceded it (1964 to 1968) has a Commons page that also carries a CC BY-SA 4.0 template beside the public-domain ones, so it is not offered.",
  },
  BOH: {
    en: "Bohemia",
    ja: "ボヘミア",
    item: "Q39193",
    from: "1198",
    until: "1918",
    aliases: [],
    file: "Flag of Bohemia.svg",
    why: "Bohemia's flag (white over red), the flag of the Kingdom of Bohemia and of the Czech lands, under which Bohemian athletes competed at the Games of 1900, 1908 and 1912 (the IOC's BOH). Wikidata's flag for Bohemia, and a public-domain drawing on Commons.",
  },
  WIF: {
    en: "West Indies Federation",
    ja: "西インド連邦",
    item: "Q652560",
    from: "1958",
    until: "1962",
    aliases: ["BWI"],
    file: "Flag of the West Indies Federation (1958–1962).svg",
    why: "The flag of the West Indies Federation (1958 to 1962: blue with white wavy bands and an orange sun), under which the British West Indies team competed at the 1960 Games (the IOC's BWI).",
  },
  CS: {
    en: "Czechoslovakia or Serbia and Montenegro",
    ja: "チェコスロバキアまたはセルビア・モンテネグロ",
    item: null,
    from: "1974",
    until: "2006",
    aliases: [],
    file: null,
    why: "CS is ambiguous: ISO 3166-1 gave it to Czechoslovakia until 1992 and to Serbia and Montenegro from 2003, so it is not an alias of either, because a near miss would draw the wrong country. Ask for Czechoslovakia by `CSHH`, `CSK` or `TCH`, and for Serbia and Montenegro by `CSXX` or `SCG`.",
  },
  EUN: {
    en: "Unified Team",
    ja: "合同チーム",
    item: null,
    from: "1992",
    until: "1992",
    aliases: [],
    file: null,
    why: "The Unified Team of the former Soviet republics (the Winter and Summer Games of 1992) competed under the Olympic flag, the IOC's own mark, not a country's: it has no flag of its own, and the package does not ship the Olympic rings. A site that needs a mark for this row draws a badge with the code.",
  },
  EUA: {
    en: "United Team of Germany",
    ja: "ドイツ合同チーム",
    item: null,
    from: "1956",
    until: "1964",
    aliases: [],
    file: null,
    why: "The United Team of Germany (the Games of 1956, 1960 and 1964) flew the German tricolour with the white Olympic rings across its middle, a flag that carries the IOC's mark, so it is not shipped. East and West Germany, which entered separate teams from 1968, are DDDE and FRG; a site that needs a mark for this row draws a badge with the code.",
  },
  ROC: {
    en: "Russian Olympic Committee",
    ja: "ロシア・オリンピック委員会",
    item: null,
    from: "2020",
    until: "2022",
    aliases: [],
    file: null,
    why: "The Russian Olympic Committee's team at Tokyo 2020 and Beijing 2022 marched under the committee's own emblem on white, a federation's mark and not a country's flag (Russia's flag was not allowed), so it is not shipped. A site draws a badge with the code.",
  },
  OAR: {
    en: "Olympic Athletes from Russia",
    ja: "ロシアからのオリンピック選手",
    item: null,
    from: "2018",
    until: "2018",
    aliases: [],
    file: null,
    why: "The athletes at Pyeongchang 2018 competed under the Olympic flag, the IOC's mark, so there is no flag to ship. A site draws a badge with the code.",
  },
  AIN: {
    en: "Individual Neutral Athletes",
    ja: "個人の中立選手",
    item: null,
    from: "2024",
    until: "2024",
    aliases: [],
    file: null,
    why: "The neutral athletes at Paris 2024 competed under the Olympic flag, the IOC's mark, so there is no flag to ship. A site draws a badge with the code.",
  },
  IOP: {
    en: "Independent Olympic Participants",
    ja: "独立オリンピック参加者",
    item: null,
    from: "1992",
    until: "1992",
    aliases: [],
    file: null,
    why: "The athletes from Yugoslavia (and Macedonia) who competed independently in 1992 marched under the Olympic flag, the IOC's mark, so there is no flag to ship. A site draws a badge with the code.",
  },
  EOR: {
    en: "Refugee Olympic Team",
    ja: "難民選手団",
    item: null,
    from: "2016",
    until: "2024",
    aliases: ["ROT"],
    file: null,
    why: "The Refugee Olympic Team (2016, where the IOC's code was ROT, and from 2020, EOR) competes under the Olympic flag, the IOC's mark, not a country's, so there is no flag to ship. A site draws a badge with the code.",
  },
  RU1: {
    en: "Russian Empire",
    ja: "ロシア帝国",
    item: null,
    from: "1900",
    until: "1912",
    aliases: [],
    file: null,
    why: "The Russian Empire's teams of 1900, 1908 and 1912 are listed under one IOC code, RU1, but the Empire had no single flag in sporting use: the black, yellow and white state flag, the white, blue and red tricolour of its merchant ships and the imperial standard were each flown, and sources differ on which a team carried. Left out rather than chosen for it; a site draws a badge with the code.",
  },
  ANZ: {
    en: "Australasia",
    ja: "オーストララシア",
    item: null,
    from: "1908",
    until: "1912",
    aliases: [],
    file: null,
    why: "The combined team of Australia and New Zealand at the Games of 1908 and 1912 had no flag of its own, and the Australian and New Zealand flags of the time are not one picture, so there is none to ship. A site draws a badge with the code.",
  },
  ...FORMER_HISTORICAL,
};

// Every alias to the code it finds, for the lookups and the manifest (the builder checks no alias is a code of its own).
const ALIASES: Readonly<Record<string, string>> = Object.fromEntries(Object.entries(HISTORICAL).flatMap(([code, spec]) => spec.aliases.map((alias) => [alias, code])));

// A variant id that was renamed, "<code> <old id>": still accepted as a deprecated alias of the new id (flag(), the
// element, /search and its /flags/<code>--<old id> module), so that a caller is not broken before the next major version.
// It is in no list: variantsOf and the manifest give only the new id.
const VARIANT_ALIASES: Readonly<Record<string, { to: string; since: string; why: string }>> = {
  "MQ local": {
    to: "martinique",
    since: "1.12.0",
    why: "Until 1.12.0 the red, green and black flag was Martinique's `local` variant and France's tricolour its default; since the Assembly of Martinique adopted it (2023-02-02) it is the default, `martinique`.",
  },
};

// The size budget of one optimised flag, in bytes of SVG. Flags carrying a detailed coat of arms or seal go over
// it; the build lists them in docs/sizes.md and the size test holds the list, so a new one is a decision.
const BUDGET_BYTES = 40 * 1024;

// Flags may go over the budget only up to this, after which the build fails: a picture this large is not an icon.
const CEILING_BYTES = 400 * 1024;

export { ACCEPTED, ALIASES, BUDGET_BYTES, CEILING_BYTES, CHOSEN, FOCUS, HISTORICAL, ITEM, NAMED, NO_FLAG, RESERVED, REVIEWED, SAME_PLACE, SUBDIVISION_COUNTRIES, VARIANT_ALIASES, VARIANTS };
export type { Anchor, Focus, FlagRole, HistoricalSpec, ReservedSpec, RestrictedSpec, RoleNote, RoleSpec, SourceKind, VariantSet, VariantSpec, VariantStatus };
