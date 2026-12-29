import type { FlagItem } from "./flag-claims.ts";

type CommonsEntry = { file: string; page: string; sha1: string; uploaded: string };
type Revision = { sha1: string; timestamp: string };
type Title = { from: string; to: string };
type History = {
  normalized?: Title[];
  redirects?: Title[];
  pages: { title: string; missing?: boolean; imageinfo?: Revision[] }[];
};

const compareFiles = (files: readonly CommonsEntry[], history: readonly History[]) => {
  const normalized = new Map<string, string>();
  const redirects = new Map<string, string>();
  const versions = new Map<string, Revision[]>();
  const missing = new Set<string>();
  for (const query of history) {
    for (const pair of query.normalized ?? []) normalized.set(pair.from, pair.to);
    for (const pair of query.redirects ?? []) redirects.set(pair.from, pair.to);
    for (const page of query.pages) {
      if (page.missing) missing.add(page.title);
      const list = versions.get(page.title) ?? [];
      list.push(...(page.imageinfo ?? []));
      versions.set(page.title, list);
    }
  }
  return files.map((one) => {
    const title = `File:${one.file}`;
    const original = normalized.get(title) ?? title;
    const target = redirects.get(original) ?? original;
    const revisions = versions.get(target);
    if (revisions === undefined) throw new Error(`Commons omitted ${target}`);
    const newest = revisions[0];
    const replaced = revisions.some((info) => Date.parse(info.timestamp) > Date.parse(one.uploaded)) || (newest !== undefined && newest.sha1 !== one.sha1);
    return {
      ...one,
      renamed: target === original ? null : target.slice(5),
      missing: missing.has(target) || newest === undefined,
      newest: replaced ? newest.timestamp : null,
    };
  });
};

type Statement = { file: string; rank: "preferred" | "normal"; end?: string; start?: string };
const currentOf = (flags: readonly Statement[]): string[] => {
  const open = flags.filter((one) => one.end === undefined);
  const preferred = open.filter((one) => one.rank === "preferred");
  return [...new Set((preferred.length > 0 ? preferred : open).map((one) => one.start ? `${one.file} (${one.start})` : one.file))].sort();
};

const inceptionOf = (items: readonly FlagItem[]): string[] | null => {
  if (items.some((item) => item.inception === undefined)) return null;
  return items.map((item) => `${item.flag} ${item.inception!.join(", ") || "no date"}`).sort();
};

export { compareFiles, currentOf, inceptionOf };
export type { CommonsEntry, History, Statement };
