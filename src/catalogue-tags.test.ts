import { describe, expect, it } from "vitest";

import { FLAG_CODES } from "./index";
import { LEFT_OUT, MANIFEST, manifest, RESTRICTED, TAGS as manifestTags, variantsOf } from "./manifest";
import { MEDIEVAL_IDS, medievalInfo } from "./medieval";
import { MILITARY_IDS, MILITARY_RESTRICTED_IDS, militaryInfo } from "./military";
import { NAME_LANGUAGES } from "./names/languages";
import { ORGANISATION_IDS, organisationTagIds } from "./organisations";
import { SAMURAI_IDS, samuraiInfo } from "./samurai";
import { facets, findFlags, FLAG_TAGS, flagsWith, TAGS, tagsOf } from "./search";
import type { FlagTagId } from "./search";
import { SIGNAL_IDS, signalInfo } from "./signals";

describe("flag catalogue tags", () => {
  const definitions = new Map(TAGS.map((tag) => [tag.id, tag]));
  const languages = ["en", "ja", ...NAME_LANGUAGES] as const;

  it("defines unique IDs, a full vocabulary in each language and valid parents", () => {
    expect(TAGS).toEqual(manifestTags);
    expect(definitions.size).toBe(TAGS.length);
    expect([...definitions.keys()]).toEqual(expect.arrayContaining([...FLAG_TAGS]));
    for (const tag of TAGS) {
      expect(tag.id).toMatch(/^[a-z]+(?:-[a-z]+)*$/);
      expect(tag.reading).toMatch(/^[\p{Script=Hiragana}ー]+$/u);
      for (const language of languages) {
        expect(tag[language].trim(), `${tag.id} ${language}`).not.toBe("");
        expect(tag.search[language].length).toBeGreaterThan(0);
        expect(tag.search[language].every((word) => word.trim().length > 0)).toBe(true);
      }
      const seen = new Set<FlagTagId>([tag.id]);
      for (let parent = tag.parent; parent !== undefined; parent = definitions.get(parent)?.parent) {
        expect(definitions.has(parent)).toBe(true);
        expect(seen.has(parent)).toBe(false);
        seen.add(parent);
      }
    }
  });

  it("covers every published flag and variant with sorted IDs and inherited parents", () => {
    const rows = [
      ...MANIFEST.map((one) => [one.code, one.tagIds] as const),
      ...[...MANIFEST, ...LEFT_OUT].flatMap((one) => one.variants.map((variant) => [`${one.code}--${variant.id}`, variant.tagIds] as const)),
      ...RESTRICTED.map(({ code, variant }) => [`${code}--${variant.id}`, variant.tagIds] as const),
      ...SIGNAL_IDS.map((id) => [id, signalInfo(id)?.tagIds] as const),
      ...SAMURAI_IDS.map((id) => [id, samuraiInfo(id)?.tagIds] as const),
      ...[...MILITARY_IDS, ...MILITARY_RESTRICTED_IDS].map((id) => [id, militaryInfo(id)?.tagIds] as const),
      ...MEDIEVAL_IDS.map((id) => [id, medievalInfo(id)?.tagIds] as const),
      ...ORGANISATION_IDS.map((id) => [id, organisationTagIds(id)] as const),
    ];
    const seen = new Set<FlagTagId>();
    for (const [id, tags] of rows) {
      expect(tags?.length, id).toBeGreaterThan(0);
      expect(tags, id).toEqual([...new Set(tags)].sort());
      expect(Object.isFrozen(tags), id).toBe(true);
      for (const tag of tags ?? []) {
        const definition = definitions.get(tag);
        expect(definition, id).toBeDefined();
        if (definition?.parent !== undefined) expect(tags).toContain(definition.parent);
        seen.add(tag);
      }
    }
    expect(seen).toEqual(new Set(definitions.keys()));
    const tagsById = new Map(rows);
    for (const flag of findFlags("", { variants: true })) expect(flag.tagIds, flag.id).toEqual(tagsById.get(flag.id));
    for (const id of MILITARY_RESTRICTED_IDS) expect(findFlags(id).map((flag) => flag.id)).not.toContain(id);
    expect(manifest("DK")?.tags.map(({ tag, source }) => ({ tag, source }))).toEqual(tagsOf("DK"));
    expect(manifest("AX")?.tagIds).toContain("regional");
    expect(manifest("DK")?.tagIds).toContain("national");
    expect(variantsOf("JP").find((flag) => flag.id === "hinomaru-1870")?.tagIds).toContain("historical");
    expect(medievalInfo("med:scotland-saltire")?.tagIds).toEqual(["cross", "historical", "medieval", "saltire"]);
  });

  it("finds war flags and naval ensigns under military, keeping historical tags", () => {
    const options = { set: "geographic", variants: true } as const;
    const military = findFlags("", { ...options, tag: "military" }).map((flag) => flag.id);
    const national = findFlags("", { ...options, tag: "national" }).map((flag) => flag.id);
    for (const id of ["JP--jmsdf-ensign", "JP--ijn-ensign", "PE--war-flag"]) {
      expect(military).toContain(id);
      expect(national).not.toContain(id);
    }
    expect(variantsOf("JP").find((flag) => flag.id === "ijn-ensign")?.tagIds).toContain("historical");
  });

  it("finds Nordic crosses by ID, script, kana and every shipped language", () => {
    for (const text of [
      "nordic-cross", "Scandinavian cross", "北欧十字", "ほくおうじゅうじ", "hokuou juuji",
      "croix scandinave", "cruz nórdica", "Nordisches Kreuz", "斯堪的纳维亚十字",
      "北歐十字", "북유럽 십자", "cruz escandinava", "صليب إسكندنافي", "Скандинавский крест",
    ]) {
      const results = findFlags(text);
      expect(results.map((flag) => flag.id), text).toEqual(expect.arrayContaining(["DK", "FI", "IS", "NO", "SE"]));
      expect(results.every((flag) => flag.tagIds.includes("nordic-cross")), text).toBe(true);
    }
  });

  it("finds diagonal stripes, signal flags and motifs combined with a place", () => {
    expect(findFlags("diagonal stripes").map((flag) => flag.id)).toContain("TZ");
    expect(findFlags("signal flags").map((flag) => flag.id)).toEqual(SIGNAL_IDS);
    expect(findFlags("船の信号旗").map((flag) => flag.id)).toEqual(SIGNAL_IDS);
    expect(findFlags("Tanzania stripes").map((flag) => flag.id)).toContain("TZ");
    expect(findFlags("Drapeau régional", { set: "geographic", tag: ["nordic-cross", "saltire"] }).map((flag) => flag.id)).toEqual(expect.arrayContaining(["AX", "GB-SCT"]));
    expect(findFlags("signal flags", { set: "geographic" })).toEqual([]);
  });

  it("ranks exact names and codes, keeps structured evidence filters, and scopes variants", () => {
    expect(findFlags("Denmark")[0]?.id).toBe("DK");
    expect(findFlags("AX")[0]?.id).toBe("AX");
    const nordic = findFlags("nordic-cross").map((flag) => flag.id);
    expect(nordic.indexOf("NO")).toBeLessThan(nordic.indexOf("BV"));
    expect(flagsWith({ tags: ["cross", "nordic-cross"], sources: ["wikidata"] })).toContain("DK");
    expect(flagsWith({ tags: ["cross", "nordic-cross"], sources: ["computed"] })).not.toContain("DK");
    expect(findFlags("hinomaru-1870")).toEqual([]);
    expect(findFlags("JP--hinomaru-1870", { variants: true })[0]?.id).toBe("JP--hinomaru-1870");
    expect(findFlags("DE--swastika-1935", { variants: true })).toEqual([]);
    expect(findFlags("qzworphlax")).toEqual([]);
    expect(findFlags("", { set: "geographic" }).map((flag) => flag.id)).toEqual(FLAG_CODES);
  });

  it("counts each matching design once per tag, including inherited tags", () => {
    const options = { set: "geographic", tag: "nordic-cross" } as const;
    const rows = findFlags("", options);
    const counts = facets("", options).tags;
    expect(counts["nordic-cross"]).toBe(rows.length);
    expect(counts.cross).toBe(rows.length);
    expect(counts["maritime-signal"]).toBe(0);
    expect(facets().tags["maritime-signal"]).toBe(SIGNAL_IDS.length);
    const all = facets("", { variants: true }).tags;
    for (const tag of TAGS) expect(all[tag.id]).toBeGreaterThan(0);
  });
});
