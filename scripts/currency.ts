// Asks Wikimedia Commons and Wikidata today what the snapshots in data-sources/ were made from, and lists what has moved
// since, for the quarterly check in MAINTENANCE.md. It writes nothing: a finding becomes a ticket.
//
//   pnpm data:currency
//
//   - Commons: for every file in the Commons snapshot, its SHA-1 now against the SHA-1 kept, so a file that was replaced is listed
//     with the time of its newest version, and a file that was renamed or deleted is listed as missing.
//   - Wikidata: for the item of every place in the Wikidata snapshot, the flag images (P41) with no end date now against the
//     ones the snapshot has, so a place whose flag image was replaced or added is listed.
//
// Polite by design: fifty files a request for Commons, a hundred items a request for Wikidata, a pause between requests, and a
// User-Agent that names this project.

import { readManifest, readSource, USER_AGENT } from "./sources.ts";

const COMMONS = "https://commons.wikimedia.org/w/api.php";
const WIKIDATA = "https://query.wikidata.org/sparql";
const PAUSE_MS = 1000;

interface CommonsEntry {
  file: string;
  page: string;
  sha1: string;
  uploaded: string;
}
interface Statement {
  file: string;
  rank: "preferred" | "normal";
  end?: string;
}
interface Item {
  id: string;
  label: string | null;
  ended: boolean;
  flags: Statement[];
}
interface Snapshot {
  countries: Record<string, Item[]>;
  subdivisions: Record<string, Item[]>;
  historical?: Record<string, Item[]>;
}

const pause = (ms: number): Promise<void> => new Promise((done) => setTimeout(done, ms));
const manifest = readManifest();
const latest = (pattern: RegExp): string => {
  const entry = manifest.files.find((file) => pattern.test(file.path));
  if (entry === undefined) throw new Error(`no ${pattern} in data-sources/sources.json`);

  return entry.path;
};

// Commons: the SHA-1 of each file's newest version.
const commons = JSON.parse(readSource(manifest, latest(/^commons-\d{4}-\d{2}-\d{2}\.json$/)).text) as { read: string; files: CommonsEntry[] };
const changedFiles: { file: string; page: string; kept: string; now: string }[] = [];
const missingFiles: CommonsEntry[] = [];
for (let at = 0; at < commons.files.length; at += 50) {
  const batch = commons.files.slice(at, at + 50);
  const url = `${COMMONS}?${new URLSearchParams({ action: "query", format: "json", formatversion: "2", prop: "imageinfo", iiprop: "sha1|timestamp", titles: batch.map((one) => `File:${one.file}`).join("|") })}`;
  const response = await fetch(url, { headers: { "user-agent": USER_AGENT } });
  if (!response.ok) throw new Error(`Commons answered ${response.status}`);
  const body = (await response.json()) as { query: { pages: { title: string; missing?: boolean; imageinfo?: { sha1: string; timestamp: string }[] }[]; normalized?: { from: string; to: string }[] } };
  const toTitle = new Map((body.query.normalized ?? []).map((one) => [one.from, one.to]));
  const byTitle = new Map(body.query.pages.map((page) => [page.title, page]));
  for (const one of batch) {
    const title = `File:${one.file}`;
    const page = byTitle.get(toTitle.get(title) ?? title);
    const info = page?.imageinfo?.[0];
    if (page === undefined || page.missing === true || info === undefined) missingFiles.push(one);
    else if (info.sha1 !== one.sha1) changedFiles.push({ file: one.file, page: one.page, kept: one.uploaded.slice(0, 10), now: info.timestamp.slice(0, 10) });
  }
  await pause(PAUSE_MS);
}

// Wikidata: the flag images with no end date, by item.
const wikidata = JSON.parse(readSource(manifest, latest(/^wikidata-\d{4}-\d{2}-\d{2}\.json$/)).text) as Snapshot;
const items = new Map<string, { code: string; label: string | null; kept: string[] }>();
const currentOf = (flags: readonly Statement[]): string[] => {
  const open = flags.filter((one) => one.end === undefined);
  const preferred = open.filter((one) => one.rank === "preferred");

  return [...new Set((preferred.length > 0 ? preferred : open).map((one) => one.file))].sort();
};
for (const table of [wikidata.countries, wikidata.subdivisions]) {
  for (const [code, list] of Object.entries(table)) for (const item of list) if (!item.ended) items.set(item.id, { code, label: item.label, kept: currentOf(item.flags) });
}
const ids = [...items.keys()];
const now = new Map<string, string[]>(ids.map((id) => [id, []]));
for (let at = 0; at < ids.length; at += 100) {
  const query = `SELECT ?item ?flag ?rank WHERE {
  VALUES ?item { ${ids.slice(at, at + 100).map((id) => `wd:${id}`).join(" ")} }
  ?item p:P41 ?statement .
  ?statement ps:P41 ?flag ; wikibase:rank ?rank .
  FILTER(?rank != wikibase:DeprecatedRank)
  FILTER NOT EXISTS { ?statement pq:P582 ?end }
}`;
  const response = await fetch(`${WIKIDATA}?format=json&query=${encodeURIComponent(query)}`, { headers: { accept: "application/sparql-results+json", "user-agent": USER_AGENT } });
  if (!response.ok) throw new Error(`Wikidata answered ${response.status}`);
  const body = (await response.json()) as { results: { bindings: { item: { value: string }; flag: { value: string }; rank: { value: string } }[] } };
  const rows = new Map<string, { file: string; preferred: boolean }[]>();
  for (const row of body.results.bindings) {
    const id = row.item.value.slice(row.item.value.lastIndexOf("/") + 1);
    const file = decodeURIComponent(row.flag.value.slice(row.flag.value.lastIndexOf("/") + 1)).replace(/_/g, " ");
    rows.set(id, [...(rows.get(id) ?? []), { file, preferred: row.rank.value.endsWith("PreferredRank") }]);
  }
  for (const [id, list] of rows) {
    const preferred = list.filter((one) => one.preferred);
    now.set(id, [...new Set((preferred.length > 0 ? preferred : list).map((one) => one.file))].sort());
  }
  await pause(PAUSE_MS);
}
const movedFlags = ids
  .map((id) => ({ id, ...items.get(id)!, now: now.get(id)! }))
  .filter((one) => one.kept.join("|") !== one.now.join("|"))
  .sort((a, b) => a.code.localeCompare(b.code));

const cell = (text: string): string => text.replace(/\|/g, "\\|");
console.log(`# Currency check, ${new Date().toISOString().slice(0, 10)}\n`);
console.log(`Commons snapshot read ${commons.read} (${commons.files.length} files); Wikidata snapshot items: ${ids.length}.\n`);
console.log(`## Commons files replaced since they were fetched: ${changedFiles.length}\n`);
if (changedFiles.length > 0) console.log(`| File | Kept version | Newest version |\n| --- | --- | --- |\n${changedFiles.map((one) => `| [${cell(one.file)}](${one.page}) | ${one.kept} | ${one.now} |`).join("\n")}\n`);
console.log(`## Commons files missing (renamed or deleted): ${missingFiles.length}\n`);
if (missingFiles.length > 0) console.log(missingFiles.map((one) => `- [${one.file}](${one.page})`).join("\n") + "\n");
console.log(`## Places whose Wikidata flag image (P41, no end date) differs from the snapshot: ${movedFlags.length}\n`);
if (movedFlags.length > 0) console.log(`| Code | Place | Snapshot | Now |\n| --- | --- | --- | --- |\n${movedFlags.map((one) => `| \`${one.code}\` | ${cell(one.label ?? "")} | ${cell(one.kept.join(", ") || "none")} | ${cell(one.now.join(", ") || "none")} |`).join("\n")}\n`);
