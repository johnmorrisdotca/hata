// Asks Wikimedia Commons and Wikidata today what the snapshots in data-sources/ were made from, and lists what has moved
// since, for the quarterly check in MAINTENANCE.md. It writes nothing: a finding becomes a ticket.
//
//   pnpm data:currency
//
//   - Commons: uploads since the saved revision, redirects and missing files.
//   - Wikidata: open flag images (P41) and their start dates, and inception (P571) on the flag items (P163).
//
// Polite by design: fifty files a request for Commons, a hundred items a request for Wikidata, a pause between requests, and a
// User-Agent that names this project.

import { compareFiles, currentOf, inceptionOf, savedInception } from "./currency-check.ts";
import type { CommonsEntry, FlagSnapshot, History, Statement } from "./currency-check.ts";
import { flagItems, flagQuery } from "./flag-claims.ts";
import type { Binding } from "./flag-claims.ts";
import { readManifest, readSource, USER_AGENT } from "./sources.ts";

const COMMONS = "https://commons.wikimedia.org/w/api.php";
const WIKIDATA = "https://query.wikidata.org/sparql";
const PAUSE_MS = 1000;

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

// A later upload can restore the saved bytes.
const commons = JSON.parse(readSource(manifest, latest(/^commons-\d{4}-\d{2}-\d{2}\.json$/)).text) as { read: string; files: CommonsEntry[] };
const files: ReturnType<typeof compareFiles> = [];
const readHistory = async (batch: CommonsEntry[], end?: string): Promise<History[]> => {
  const history: History[] = [];
  let more: Record<string, string> | undefined = {};
  while (more !== undefined) {
    const params = new URLSearchParams({
      action: "query", format: "json", formatversion: "2", prop: "imageinfo", redirects: "1",
      iiprop: "sha1|timestamp", iilimit: end ? "max" : "1", titles: batch.map((one) => `File:${one.file}`).join("|"), ...more,
    });
    if (end) params.set("iiend", end);
    const response = await fetch(`${COMMONS}?${params}`, { headers: { "user-agent": USER_AGENT } });
    if (!response.ok) throw new Error(`Commons answered ${response.status}`);
    const body = (await response.json()) as { query: History; continue?: Record<string, string> };
    history.push(body.query);
    more = body.continue;
    await pause(PAUSE_MS);
  }
  return history;
};
for (let at = 0; at < commons.files.length; at += 50) {
  const batch = commons.files.slice(at, at + 50);
  const end = batch.map((one) => one.uploaded).sort()[0]!;
  const history = await readHistory(batch, end);
  const retry = compareFiles(batch, history).filter((one) => one.needsLatest);
  // A deleted revision can leave the latest surviving upload before the cutoff.
  if (retry.length > 0) history.push(...await readHistory(retry));
  files.push(...compareFiles(batch, history));
}
const changedFiles = files.filter((one) => one.newest !== null);
const renamedFiles = files.filter((one) => one.renamed !== null);
const missingFiles = files.filter((one) => one.missing);

const sparql = async (query: string): Promise<Binding[]> => {
  const response = await fetch(`${WIKIDATA}?format=json&query=${encodeURIComponent(query)}`, { headers: { accept: "application/sparql-results+json", "user-agent": USER_AGENT } });
  if (!response.ok) throw new Error(`Wikidata answered ${response.status}`);
  const body = (await response.json()) as { results: { bindings: Binding[] } };
  await pause(PAUSE_MS);
  return body.results.bindings;
};

// Wikidata: the flag images with no end date, by item.
const wikidata = JSON.parse(readSource(manifest, latest(/^wikidata-\d{4}-\d{2}-\d{2}\.json$/)).text) as Snapshot;
const items = new Map<string, { code: string; label: string | null; kept: string[] }>();
const tags = JSON.parse(readSource(manifest, latest(/^flag-tags-\d{4}-\d{2}-\d{2}\.json$/)).text) as { wikidata: FlagSnapshot };
const inceptionChanges: { code: string; kept: string[] | null; now: string[] }[] = [];
for (const table of [wikidata.countries, wikidata.subdivisions]) {
  for (const [code, list] of Object.entries(table)) for (const item of list) if (!item.ended) items.set(item.id, { code, label: item.label, kept: currentOf(item.flags) });
}
const ids = [...items.keys()];
const now = new Map<string, string[]>(ids.map((id) => [id, []]));
for (let at = 0; at < ids.length; at += 100) {
  const batch = ids.slice(at, at + 100);
  const query = `SELECT ?item ?flag ?rank ?start WHERE {
  VALUES ?item { ${batch.map((id) => `wd:${id}`).join(" ")} }
  ?item p:P41 ?statement .
  ?statement ps:P41 ?flag ; wikibase:rank ?rank .
  FILTER(?rank != wikibase:DeprecatedRank)
  OPTIONAL { ?statement pq:P580 ?start }
  FILTER NOT EXISTS { ?statement pq:P582 ?end }
}`;
  const rows = new Map<string, Statement[]>();
  for (const row of await sparql(query)) {
    const id = row.item!.value.slice(row.item!.value.lastIndexOf("/") + 1);
    const file = decodeURIComponent(row.flag!.value.slice(row.flag!.value.lastIndexOf("/") + 1)).replace(/_/g, " ");
    const rank = row.rank!.value.endsWith("PreferredRank") ? "preferred" : "normal";
    rows.set(id, [...(rows.get(id) ?? []), { file, rank, start: row.start?.value.slice(0, 10) }]);
  }
  for (const [id, list] of rows) now.set(id, currentOf(list));
  const flags = flagItems(await sparql(flagQuery(batch, false)));
  for (const id of batch) {
    const kept = savedInception(tags.wikidata, id);
    const current = inceptionOf(flags[id] ?? [])!;
    if (kept === null && current.length === 0 && tags.wikidata.flags[id] === undefined) continue;
    if (kept === null || kept.join("|") !== current.join("|")) inceptionChanges.push({ code: items.get(id)!.code, kept, now: current });
  }
}
const movedFlags = ids
  .map((id) => ({ id, ...items.get(id)!, now: now.get(id)! }))
  .filter((one) => one.kept.join("|") !== one.now.join("|"))
  .sort((a, b) => a.code.localeCompare(b.code));

const cell = (text: string): string => text.replace(/\|/g, "\\|");
console.log(`# Currency check, ${new Date().toISOString().slice(0, 10)}\n`);
console.log(`Commons snapshot read ${commons.read} (${commons.files.length} files); Wikidata snapshot items: ${ids.length}.\n`);
console.log(`## Commons files replaced since they were fetched: ${changedFiles.length}\n`);
if (changedFiles.length > 0) console.log(`| File | Kept version | Newest version |\n| --- | --- | --- |\n${changedFiles.map((one) => `| [${cell(one.file)}](${one.page}) | ${one.uploaded} | ${one.newest} |`).join("\n")}\n`);
console.log(`## Commons files renamed: ${renamedFiles.length}\n`);
for (const one of renamedFiles) console.log(`- [${cell(one.file)}](${one.page}) → ${cell(one.renamed!)}`);
console.log(`\n## Commons files missing: ${missingFiles.length}\n`);
if (missingFiles.length > 0) console.log(missingFiles.map((one) => `- [${one.file}](${one.page})`).join("\n") + "\n");
console.log(`## Places whose Wikidata flag image or start date (P41, no end date) differs from the snapshot: ${movedFlags.length}\n`);
if (movedFlags.length > 0) console.log(`| Code | Place | Snapshot | Now |\n| --- | --- | --- | --- |\n${movedFlags.map((one) => `| \`${one.code}\` | ${cell(one.label ?? "")} | ${cell(one.kept.join(", ") || "none")} | ${cell(one.now.join(", ") || "none")} |`).join("\n")}\n`);

for (const baseline of [false, true]) {
  const rows = inceptionChanges.filter((one) => (one.kept === null) === baseline);
  console.log(`## Flag inception (P571) ${baseline ? "without a saved baseline" : "changed"}: ${rows.length}\n`);
  if (rows.length === 0) continue;
  console.log("| Code | Snapshot | Now |\n| --- | --- | --- |");
  for (const one of rows) console.log(`| \`${one.code}\` | ${one.kept === null ? "unrecorded" : one.kept.join(", ") || "none"} | ${one.now.join(", ") || "none"} |`);
  console.log("");
}
