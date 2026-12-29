import { variantOn } from "./dist/manifest.js";
import { flagCode } from "./dist/names.js";
import { CONTINENTS, NAMES } from "./names.js";
import { fold } from "./quiz-fold.js";

const keyOf = (text) => fold(text).replaceAll(" ", "");

// A place’s own name takes priority over another place’s alias in the same set.
export function answersFor(pool) {
  const names = new Map();
  const official = new Map();
  for (const code of pool) {
    const place = NAMES[code];
    for (const word of [place.en, place.ja]) {
      const key = keyOf(word);
      official.set(key, official.has(key) && official.get(key) !== code ? null : code);
    }
    const words = [place.short, place.shortJa, place.reading, ...(place.aliases ?? [])];
    for (const word of words) {
      if (!word) continue;
      const key = keyOf(word);
      if (code === "GB" && ["england", "scotland", "wales", "northernireland"].includes(key)) continue;
      if (names.has(key) && names.get(key) !== code) names.set(key, null);
      else names.set(key, code);
    }
  }
  for (const [key, code] of official) names.set(key, code);
  return (text) => {
    const typed = text.trim().normalize("NFKC");
    if (/^[A-Za-z0-9-]{1,3}$|^[A-Za-z]{2}[-_][A-Za-z0-9]{1,3}$/.test(typed)) return null;
    const key = keyOf(typed);
    // Keep the older spellings Hata accepts, including former countries.
    const code = names.has(key) ? names.get(key) : flagCode(typed);
    return code && code !== typed.toUpperCase() ? code : null;
  };
}

// Count each colour once, even where several shades of it cover the flag.
export function palette(record) {
  const shares = new Map();
  for (const { name, share } of record.colours) shares.set(name, (shares.get(name) ?? 0) + share);
  return [...shares].filter(([, share]) => share >= 0.01).map(([name]) => name).sort();
}

// These groups have the same or nearly the same bands. Record the shared
// colours and motifs for every choice, including the extra flag outside a group.
const families = [
  ["RO", "TD", "AD"],
  ["ID", "MC", "PL"],
  ["IE", "CI", "IT"],
];

export function lookAlikes(pool, records, questions = pool) {
  const colours = new Map(pool.map((code) => [code, palette(records.get(code))]));
  const motifs = new Map(pool.map((code) => [code, records.get(code).tags.filter((one) => one.source !== "unreviewed").map((one) => one.tag)]));
  return new Map(questions.map((answer) => {
    const family = families.find((group) => group.includes(answer)) ?? [];
    const candidates = pool.filter((code) => code !== answer).map((code) => {
      const shared = colours.get(answer).filter((name) => colours.get(code).includes(name));
      const tags = motifs.get(answer).filter((tag) => motifs.get(code).includes(tag));
      const total = new Set([...colours.get(answer), ...colours.get(code)]).size;
      const similarity = shared.length / Math.max(1, total) + tags.length / 4;
      return { code, colours: shared, tags, similarity, inFamily: family.includes(code) };
    });
    candidates.sort((a, b) => Number(b.inFamily) - Number(a.inFamily) || b.similarity - a.similarity);
    return [answer, candidates.slice(0, 3)];
  }));
}

export function datedFlags(record) {
  const flags = [];
  for (const variant of record.variants) {
    const date = variant.roleDates["in-use"]?.from;
    if (!date || variant.restricted || flags.some((one) => one.module === variant.module)) continue;
    const found = variantOn(record.code, date, { role: "in-use" });
    if (found?.id === variant.id && !found.withheld) flags.push({ date, module: variant.module, file: variant.drawing.file });
  }
  return flags;
}

// Flags that differ only in the number of their stars look the same at the size of an answer.
const lookOf = (flag) => flag.module.replace(/--(?:[a-z]+-\d+-stars|stars-\d+)$/, "");

export function questionsOf(kind, pool, records, random, shuffle) {
  const pick = (list, n) => shuffle(list, random).slice(0, n);
  const make = (answer, others, extra = {}) => ({
    answer,
    options: shuffle([answer, ...others], random),
    picked: null,
    ...extra,
  });
  if (kind === "all") return shuffle(pool, random).map((answer) => ({ answer, picked: null, options: [] }));
  if (kind === "date") {
    const dates = pool.map((code) => ({ code, flags: datedFlags(records.get(code)) }))
      .filter(({ flags }) => flags.some((one) => one.file !== flags[0].file && lookOf(one) !== lookOf(flags[0])));
    return pick(dates, 10).map(({ code, flags }) => {
      const [right, ...others] = shuffle(flags, random);
      const seen = new Set([right.file, lookOf(right)]);
      const options = [];
      for (const one of others) {
        if (seen.has(one.file) || seen.has(lookOf(one))) continue;
        seen.add(one.file).add(lookOf(one));
        options.push(one.module);
        if (options.length === 3) break;
      }
      return make(right.module, options, { code, date: right.date });
    });
  }
  const labels = kind === "capital" ? Object.fromEntries(pool.map((code) => [code, NAMES[code].capital])) : CONTINENTS;
  if (kind === "capital") pool = pool.filter((code) => labels[code]);
  const groups = new Map();
  if (kind === "continent" || kind === "odd") {
    for (const code of pool) {
      const continent = NAMES[code].continent;
      if (!groups.has(continent)) groups.set(continent, []);
      groups.get(continent).push(code);
    }
  }
  const palettes = kind === "colours" ? new Map(pool.map((code) => [code, palette(records.get(code))])) : null;
  if (palettes) pool = pool.filter((code) => palettes.get(code).length > 0);
  const questions = pick(pool, 10);
  const similar = kind === "similar" ? lookAlikes(pool, records, questions) : null;
  return questions.map((answer) => {
    const others = pool.filter((code) => code !== answer);
    if (kind === "similar") {
      const reasons = similar.get(answer);
      return make(answer, reasons.map((one) => one.code), { reasons });
    }
    if (kind === "colours") {
      const colours = palettes.get(answer);
      const different = others.filter((code) => palettes.get(code).join() !== colours.join());
      return make(answer, pick(different, 3), { colours });
    }
    if (kind === "odd") {
      const choices = [...groups.keys()].filter((key) => key !== NAMES[answer].continent && groups.get(key).length >= 3);
      const [continent] = pick(choices, 1);
      return make(answer, pick(groups.get(continent), 3));
    }
    if (kind === "capital" || kind === "continent") {
      const right = kind === "capital" ? answer : NAMES[answer].continent;
      const distractors = kind === "capital" ? others : [...groups.keys()].filter((code) => code !== right);
      const options = [right];
      for (const code of shuffle(distractors, random)) {
        if (options.some((one) => labels[one].en === labels[code].en || labels[one].ja === labels[code].ja)) continue;
        options.push(code);
        if (options.length === 4) break;
      }
      return make(right, options.slice(1), { code: answer, labels });
    }
    return make(answer, pick(others, 3), { crop: Math.floor(random() * 3) });
  });
}
