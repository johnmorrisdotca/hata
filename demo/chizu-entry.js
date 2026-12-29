// The map tab's one bundle: the world, the mounted map, and the divisions maps of the countries whose first level is the one Hata has flags for, each a chunk of its own.

import { mapOutlines } from "@johnmorrisdotca/chizu";
import { mountChizu } from "@johnmorrisdotca/chizu/mount";
import WORLD from "@johnmorrisdotca/chizu/world";

const COUNTRY_MAPS = {
  jp: () => import("@johnmorrisdotca/chizu/divisions/jp"),
  ca: () => import("@johnmorrisdotca/chizu/divisions/ca"),
  us: () => import("@johnmorrisdotca/chizu/divisions/us"),
  au: () => import("@johnmorrisdotca/chizu/divisions/au"),
  gb: () => import("@johnmorrisdotca/chizu/divisions/gb"),
  fr: () => import("@johnmorrisdotca/chizu/divisions/fr"),
  de: () => import("@johnmorrisdotca/chizu/divisions/de"),
  ch: () => import("@johnmorrisdotca/chizu/divisions/ch"),
  at: () => import("@johnmorrisdotca/chizu/divisions/at"),
  br: () => import("@johnmorrisdotca/chizu/divisions/br"),
  nl: () => import("@johnmorrisdotca/chizu/divisions/nl"),
};

const loadCountry = async (code) => {
  const load = COUNTRY_MAPS[code];

  return load === undefined ? null : (await load()).default;
};

export { COUNTRY_MAPS, loadCountry, mapOutlines, mountChizu, WORLD };
