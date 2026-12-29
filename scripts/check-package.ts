// Packs the package the way it is published (`npm pack`, npm and not pnpm), installs the tarball into an empty
// project, and uses it as somebody who installed it would: every entry in `exports` imported, one flag by its own
// subpath, /load's dynamic import, an SVG file and manifest.json by their addresses, `require()` of the ESM build as
// Node 24 allows, and the types checked by TypeScript under Node's own resolution. A package whose `exports` name
// a file that is not in the tarball fails here, before it can be published. `pnpm test:package` builds first.
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

import { groupOf } from "./flag-assets.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
type ExportTarget = string | { [condition: string]: ExportTarget };
type PackedFile = { filename: string; files: { path: string }[]; size: number; unpackedSize: number };

const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8")) as { name: string; main: string; module: string; types: string; exports: Record<string, ExportTarget>; files: string[]; version: string };
const windows = process.platform === "win32";
const scratch = mkdtempSync(join(tmpdir(), "hata-package-"));

// Run a command and hand back what it printed. On Windows, npm is a .cmd file, which only a shell runs.
function run(command: string, args: string[], cwd: string, viaShell = false) {
  const shell = viaShell && windows;
  const ran = spawnSync(shell && /[\\/]/.test(command) ? `"${command}"` : command, args, { cwd, encoding: "utf8", shell, maxBuffer: 64 * 1024 * 1024 });
  if (ran.status !== 0) {
    console.error(`FAIL ${command} ${args.join(" ")}\n${ran.stdout}\n${ran.stderr}`);
    process.exit(1);
  }

  return ran.stdout;
}

function fail(message: string) {
  console.error(`FAIL ${message}`);
  process.exit(1);
}

const { FLAG_CODES } = await import(new URL("../dist/index.js", import.meta.url).href) as typeof import("../src/index.ts");

// 1. Pack, with npm.
const packed = JSON.parse(run("npm", ["pack", "--json", "--ignore-scripts", "--pack-destination", scratch], root, true)) as PackedFile[];
const tarball = join(scratch, packed[0].filename);
const inTarball = new Set(packed[0].files.map((file) => file.path));
console.log(`ok   npm pack: ${packed[0].filename}, ${packed[0].files.length} files, ${(packed[0].size / 1024 / 1024).toFixed(2)} MB packed, ${(packed[0].unpackedSize / 1024 / 1024).toFixed(2)} MB unpacked`);
const shipped = [...inTarball].filter((file) => file.startsWith("docs/") || file.startsWith("data-sources/") || file.startsWith("src/") || /\.(webp|png|jpe?g|gif)$/.test(file));
if (shipped.length > 0) fail(`the tarball holds pictures, sources, docs or data sources: ${shipped.slice(0, 5).join(", ")}`);
console.log("ok   nothing from src/, docs/ or data-sources/ and no raster picture is in the tarball");

// 2. Everything package.json points at is in the tarball; a wildcard is checked through every flag, and a set's through every drawing in its folder.
const targets = (entry: ExportTarget): string[] => (typeof entry === "string" ? [entry] : Object.values(entry).flatMap(targets));
const groups = new Set(FLAG_CODES.map(groupOf));
const pointed = [pkg.main, pkg.module, pkg.types, ...Object.values(pkg.exports).flatMap(targets)].flatMap((file) => {
  if (!file.includes("*")) return [file];
  if (/^\.\/dist\/(css|sprite)\//.test(file)) return [...groups].map((group) => file.replace("*", group));
  if (/^\.\/dist\/(signals|samurai|military|medieval|organisations)\//.test(file)) {
    return readdirSync(join(root, "dist", file.split("/")[2])).filter((name) => name.endsWith(".js")).map((name) => file.replace("*", name.slice(0, -3)));
  }
  return FLAG_CODES.map((code) => file.replace("*", file.includes("/svg/") ? `${code.toLowerCase()}.svg` : code.toLowerCase()));
});
for (const file of new Set(pointed)) if (!inTarball.has(file.replace(/^\.\//, ""))) fail(`package.json points at ${file}, which is not in the tarball`);
console.log(`ok   every file package.json points at is in the tarball (${new Set(pointed).size}, every flag's module, types and SVG among them)`);
for (const named of pkg.files) {
  if (![...inTarball].some((file) => file === named || file.startsWith(`${named}/`))) fail(`package.json's files names ${named}, which is not in the tarball`);
}

// 3. Install it into an empty project.
const project = join(scratch, "project");
mkdirSync(project);
writeFileSync(join(project, "package.json"), JSON.stringify({ name: "scratch", private: true, version: "0.0.0", type: "module" }));
run("npm", ["install", "--no-audit", "--no-fund", "--silent", tarball], project, true);
console.log("ok   npm install of the tarball");

// 4. Every entry, one flag, the lookup, the files; and require() of the ESM build.
const japan = readFileSync(join(root, "dist", "svg", "jp.svg"), "utf8").trim();
writeFileSync(
  join(project, "esm.mjs"),
  `import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { FLAG_CODES, flagCode, frame, toDataUri, VERSION } from "${pkg.name}";
import japan, { svg } from "${pkg.name}/flags/jp";
import tokyo from "${pkg.name}/flags/jp-13";
import { flag } from "${pkg.name}/load";
import { manifest, MANIFEST, LEFT_OUT } from "${pkg.name}/manifest";
import { flagFacts } from "${pkg.name}/facts";
import json from "${pkg.name}/manifest.json" with { type: "json" };
import { flagName, flagAspect } from "${pkg.name}/names";
import { organisationFlag, organisationName, ORGANISATION_IDS } from "${pkg.name}/organisations";
import { signalFlag, signalMeaning, signalName, SIGNAL_IDS } from "${pkg.name}/signals";
import { samuraiFlag, samuraiName, SAMURAI_IDS } from "${pkg.name}/samurai";
import { medievalFlag, medievalName, MEDIEVAL_IDS } from "${pkg.name}/medieval";
import { militaryFlag, militaryName, MILITARY_IDS } from "${pkg.name}/military";
import { customFlag, registerFlags } from "${pkg.name}/custom";
import { defineFlag, FLAG_ELEMENT_NAME } from "${pkg.name}/element";
import { resolveFlag } from "${pkg.name}/bind";
import "${pkg.name}/element/define";
import canadaSquare from "${pkg.name}/flags/ca.1x1";
const wanted = ${JSON.stringify(japan)};
if (VERSION !== ${JSON.stringify(pkg.version)}) throw new Error("VERSION is " + VERSION);
if (japan !== wanted || svg !== wanted) throw new Error("flags/jp is not the built SVG");
if (FLAG_CODES.length !== ${FLAG_CODES.length} || flagCode("jp-13") !== "JP-13") throw new Error("the codes are wrong");
if ((await flag("JP-13")) !== tokyo || (await flag("XX")) !== null) throw new Error("/load answered wrongly");
if (!frame(japan, { shape: "round" }).includes("clipPath") || !toDataUri(japan).startsWith("data:image/svg+xml,")) throw new Error("the helpers answered wrongly");
if (flagName("JP-13", "ja") !== "東京都" || flagAspect("CA") !== 2) throw new Error("/names answered wrongly");
if (ORGANISATION_IDS[0] !== "org:eu" || !organisationFlag("org:eu").startsWith("<svg") || organisationName("org:eu", "ja") !== "欧州連合") throw new Error("/organisations answered wrongly");
if (SIGNAL_IDS.length !== 58 || !(await signalFlag("ics:a")).startsWith("<svg") || !signalMeaning("ics:o").includes("Man overboard") || signalName("usn:turn", "ja") !== "回頭旗" || !(await signalFlag("usn:turn")).startsWith("<svg")) throw new Error("/signals answered wrongly");
if (SAMURAI_IDS.length !== 135 || !(await samuraiFlag("samurai:ii-igeta")).startsWith("<svg") || samuraiName("samurai:ii-igeta", "ja") !== "井伊直政の赤地に金の井桁") throw new Error("/samurai answered wrongly");
if (MEDIEVAL_IDS.length !== 42 || !(await medievalFlag("med:red-cross")).startsWith("<svg") || medievalName("med:red-cross", "ja") !== "白地に赤い十字（聖ジョージ十字）") throw new Error("/medieval answered wrongly");
if (MILITARY_IDS.length !== 58 || !(await militaryFlag("mil:us-navy-jack")).startsWith("<svg") || militaryName("mil:us-navy-jack", "ja") !== "アメリカ：海軍の艦首旗") throw new Error("/military answered wrongly");
if (customFlag("custom:none") !== null || typeof registerFlags !== "function") throw new Error("/custom answered wrongly");
if (FLAG_ELEMENT_NAME !== "hata-flag" || typeof defineFlag !== "function") throw new Error("/element is wrong");
if ((await resolveFlag({ code: "JP" }))?.svg !== wanted || (await resolveFlag({ code: "XX" })) !== null) throw new Error("/bind answered wrongly");
if ((await flag("CA", { shape: "1:1" })) !== canadaSquare) throw new Error("/load did not use the square drawn for Canada");
if (manifest("JP")?.code !== "JP" || MANIFEST.length !== FLAG_CODES.length || json.flags.length !== MANIFEST.length || json.leftOut.length !== LEFT_OUT.length) throw new Error("the manifest is wrong");
const facts = flagFacts("jp");
if (!facts || JSON.stringify(facts) !== JSON.stringify(json.flags.find((one) => one.code === "JP")?.facts)) throw new Error("the flag facts differ from the manifest");
const file = readFileSync(createRequire(import.meta.url).resolve("${pkg.name}/svg/jp.svg"), "utf8").trim();
if (file !== wanted) throw new Error("svg/jp.svg is not the module's SVG");
for (const [entry, marker] of [["css", ".hata-jp {"], ["css/us", ".hata-us-tx {"], ["sprite.svg", '<symbol id="hata-jp"'], ["sprite/us", '<symbol id="hata-us-tx"']]) {
  const asset = readFileSync(createRequire(import.meta.url).resolve("${pkg.name}/" + entry), "utf8");
  if (!asset.includes(marker)) throw new Error(entry + " is missing " + marker);
}
const required = createRequire(import.meta.url)("${pkg.name}/flags/jp");
if (required.default !== wanted) throw new Error("require() of flags/jp gave " + typeof required.default);
console.log("every entry, flags/jp, flags/ca.1x1, /load, /names, /organisations, /signals, /samurai, /military, /medieval, /custom, /element, svg/jp.svg, manifest.json and require()");
`,
);
console.log(`ok   ${run(process.execPath, ["esm.mjs"], project).trim()}`);

// 5. The types, as TypeScript finds them through `exports` under Node's resolution.
writeFileSync(
  join(project, "types.mts"),
  `import { FLAG_CODES, flagCode, flagUrl, frame, type FlagCode, type FrameOptions } from "${pkg.name}";
import japan from "${pkg.name}/flags/jp";
import { flag, flagDataUri } from "${pkg.name}/load";
import { manifest, type FlagRecord, type Framing } from "${pkg.name}/manifest";
import { flagFacts, type FlagFacts } from "${pkg.name}/facts";
import { flagName } from "${pkg.name}/names";
import { defineFlag, type HataFlagElement } from "${pkg.name}/element";
import { organisationFlag, type OrganisationId } from "${pkg.name}/organisations";
import { signalFlag, type SignalId } from "${pkg.name}/signals";
import { samuraiFlag, type SamuraiId } from "${pkg.name}/samurai";
import { medievalFlag, type MedievalId } from "${pkg.name}/medieval";
import { militaryFlag, type MilitaryId } from "${pkg.name}/military";
import { registerFlags, type CustomFlagRecord } from "${pkg.name}/custom";
import { resolveFlag, type FlagProps } from "${pkg.name}/bind";

const code: FlagCode | null = flagCode("jp");
const first: FlagCode = FLAG_CODES[0];
const options: FrameOptions = { shape: "round", fit: "contain", label: "Japan" };
const framed: string | null = frame(japan, options);
const url: string | null = flagUrl("JP");
const later: Promise<string | null> = flag("JP-13");
const uri: Promise<string | null> = flagDataUri("JP");
const record: FlagRecord | null = manifest("JP");
const facts: FlagFacts | null = flagFacts("JP");
const square: Framing | undefined = record?.framings["1:1"];
const name: string | null = flagName("JP", "ja");
const organisation: string | null = organisationFlag("org:eu");
const eu: OrganisationId = "org:eu";
const diver: SignalId = "ics:a";
const alfa: Promise<string | null> = signalFlag(diver);
const nobori: SamuraiId = "samurai:sanada-rokumonsen";
const sanada: Promise<string | null> = samuraiFlag(nobori);
const banner: MedievalId = "med:red-cross";
const cross: Promise<string | null> = medievalFlag(banner);
const ensign: MilitaryId = "mil:gb-white-ensign";
const white: Promise<string | null> = militaryFlag(ensign);
const mine: CustomFlagRecord = { id: "custom:mine", name: { en: "Mine" }, svg: "<svg/>" };
const register = registerFlags;
const define: (name?: string) => void = defineFlag;
const props: FlagProps = { code: "JP", which: "in-use", date: "1962" };
const bound: Promise<unknown> = resolveFlag(props);
type Element = HataFlagElement;
export { alfa, bound, code, cross, define, eu, facts, mine, register, sanada, first, framed, later, name, organisation, record, square, uri, url, white };
export type { Element };
`,
);
writeFileSync(join(project, "tsconfig.json"), JSON.stringify({ compilerOptions: { module: "nodenext", moduleResolution: "nodenext", target: "es2022", lib: ["es2022", "dom"], strict: true, noEmit: true, types: [], skipLibCheck: false }, files: ["types.mts"] }));
run(process.execPath, [join(root, "node_modules", "typescript", "bin", "tsc"), "-p", project], project);
console.log("ok   types: every entry resolves and checks under nodenext");

rmSync(scratch, { recursive: true, force: true });
console.log("the package installs and runs as published, on", process.platform, process.version);
