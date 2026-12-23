# Agents: start here

<!--
Template: kazoku-ui templates/AGENTS.md. When adopting it, copy it to the repo root and fill in Facts. For updates, copy only the text above the marker from this source so package rules stay in sync.
-->

## Read first

- **Family rules.** Before work, fast-forward any spx-stats checkout with `git pull --ff-only` to get current policy. Read its `AGENTS.md` section on who may change what and [`docs/package-work.md`](https://github.com/spxis/spx-stats/blob/main/docs/package-work.md) for board, check, release and hand-off rules.
- **Repo rules.** Before work, read `CONTRIBUTING.md`, the README and Facts for this repo's commands, board, port block, checks, release path and hand-off project.

## Work

- **Board.** To keep work and counts on one board, use the board in Facts with title `<title prefix>: ...` and `--area <title prefix>`. In spx-stats `web/`, list with `pnpm task --board <board> list`, read the full ticket, then use `pnpm task --board <board> claim <id> <who>` with the full ID and the actor as one argument. Claim before work. File and report separate tickets for out-of-scope findings. Leave `done` to the coordinator.
- **Shared look and parts.** When building family pages, use kazoku-ui's header, single Menu, footer and styles so visitors find the same controls. File gaps in shared parts as `kazoku-ui:` tickets on the `kazoku-ui` board and fix them at the source to avoid local copies or workarounds. See kazoku-ui `docs/guides/family-look.md`.
- **Worktrees.** Start in a new worktree from `origin/main` with one agent per repo. Leave the main checkout and other agents' worktrees alone so parallel work stays isolated.
- **Ports.** Use only the block in Facts. Before binding a port, run `lsof -iTCP:<port> -sTCP:LISTEN`. Stop only your own process by PID. Do not use `pkill`, which can stop another session's server.
- **Commits.** Use the configured git identity and Conventional Commits with subjects up to 50 characters for consistent history. Keep AI attribution out and stage named paths only to keep each commit scoped.
- **Generated files.** When output needs changing, edit its source and rerun the generator so the next build keeps the change.
- **Demo and site choices.** Use rows (kind, family, model), tabs, a grid or search so the selection and its options fit on one screen. Do not stack or loop accordions or `<details>`. A single small options fold or a code fold beside its demo is fine.
- **Public work.** Keep private hosts, addresses, home paths, logins, tokens and keys out of files, commits and tickets because they can spread. Keep ticket work on its board and leave GitHub issues, pull requests, discussions and comments untouched.
- **Permission.** Use free operations only so spending stays with the owner. Get owner approval for a new package name, first publish, major version, deprecation or licence change because these affect users or publishing rights.
- **Marks.** Keep SPX, SPXN and SPXIS marks out of MIT packages so the licence cannot be mistaken for permission to use the marks.
- **Languages.** Write user-facing words in English and Japanese for both audiences. In reports and hand-offs put the English beside any Japanese. Use one language per docs page so each version reads on its own.

## Checks, release, hand-off

- **Tooling.** When creating or syncing a family repo, apply `templates/tooling/` from kazoku-ui. Use Biome for lint, `pnpm test:coverage` for Vitest and its four coverage thresholds, and `pnpm test:demo` for Playwright screenshots and axe checks. Coverage thresholds only rise. Keep the release-age and build-script settings in pnpm. See kazoku-ui `docs/agents-template.md` for the files and commands.
- **Package standard.** Before release, require the Pages demo, embed page, docs site in English and Japanese, family files and tested usage examples so people can try and use the package. Copy kazoku-ui's `templates/check-standard.mjs` unchanged to `scripts/` so `pnpm check` catches missing items. See kazoku-ui `docs/package-standard.md`.
- **WebGL.** For live WebGL, use `SOFTWARE_GL_ARGS` from `@johnmorrisdotca/kazoku-ui/testing` in every Chromium project in `playwright.config` to keep draws off the GPU. Run `e2e/freeze.demo.*` via `pnpm test:freeze` in CI and pass `freeze-command: pnpm test:freeze` in `release.yml` to catch excess drawing or leaks. Allow at most one pending frame, no draws at rest or out of sight, no growth in live contexts or GPU objects, and at most 6 million canvas pixels and 4096 per side.
- **Browser runs.** To avoid test contention, run one native browser job at a time and close it when finished. Jobs in `kazoku-ci-image` may run up to the machine's image slots (kazoku-ui `docs/guides/browser-lock.md`).
- **Push gate.** Run `git fetch` and rebase before pushing. To keep main green, pass all Facts checks and the full release gate locally (`pnpm check`, browser tests, `pnpm test:usage` and `pnpm test:freeze` for live WebGL), push fast-forward to `main` and confirm CI with `gh run watch`.
- **Main stays green.** Fix or revert a break you caused on `main` within an hour and report it with `coord.py log --kind note` so it won't hide other failures. File flaky tests at once and fix them before rerunning. For shared files, require green branch CI in each repo before landing in any. machine1 checks each `main` daily and lists failures with their owners.
- **Release.** Bump `package.json`, move the CHANGELOG's Unreleased block under the version, push and wait for CI on that commit. Do not tag and do not publish. To avoid duplicates, the coordinator starts Release from `main` in Actions. Call kazoku-ui's `reusable-release.yml` from the repo's `release.yml`, the file named on npm for trusted publishing (kazoku-ui `docs/release-workflow.md`).
- **Release workflow.** It validates `v<version>` against `package.json`, creates a missing tag and publishes only versions absent from npm. With `require-ci-workflow`, green CI on the same commit counts on any branch and skips repeat checks and the freeze. Failed or timed-out CI without a green run blocks release. With no CI gate or conclusive result, the workflow runs the check and any freeze itself.
- **Hand-off.** To pass finished work to the coordinator, write `<ticket-id>.json` with the full ID and run `python3 -I scripts/handoff/handoff.py` from spx-stats with `check <file>` then `write <file>`, each with `SPX_HANDOFF_PROJECT=<hand-off project>` on the same line. Read replies at the start and before finishing, then release the hold with `pnpm task --board <board> release <id> --by <who>` (actor as one argument).
- **Report.** So the coordinator can act, keep the report under 12 lines. Start with `<your name>, ticket <id> (<title>)` and identify subagents as `subagent of <name>`. Include changes, commit SHAs, CI, decisions and new tickets. End with `HAND-OFF WRITTEN: <path>`. Report any stop at once.

<!-- repo-specific: everything below this line belongs to this repo. A template update never touches it. -->

## Facts

| | |
|---|---|
| Package | `@johnmorrisdotca/hata` |
| Repo | `johnmorrisdotca/hata` |
| Board | `modules` (Modules and misc; see the one-home table in spx-stats `docs/package-work.md`) |
| Title prefix and `--area` | `hata` |
| Ports | 8150 to 8174 only: 8150 demo and dev, 8151 tests, 8152 pictures, 8153 and up worktrees and other servers. The demo tests serve `site/` through Playwright route interception at the configured test origin |
| Checks before a push | `pnpm check`, `pnpm test:usage`, `pnpm test:demo` (or the files you touched with `pnpm exec playwright test`) |
| Release | `release.yml` (waits for CI to be green on the commit) → `reusable-release.yml`, with the GitHub release page; trusted publisher entry: `release.yml` |
| Hand-off project | `hata` |

## This repo

Country and region flags as SVG, keyed by ISO 3166 code, with the source, author and licence of each drawing. Rules true only here (the long form is `CONTRIBUTING.md`):

- `pnpm lint` uses Biome with the shared Kazoku UI rules. `pnpm check` also runs strict TypeScript, the build, the docs check, Vitest with V8 coverage and the packed package check. Run `pnpm build` before running `pnpm test:coverage` on its own. The line, branch, function and statement coverage floors may only rise.
- `pnpm test:demo` runs Playwright on the built demo and docs, with screenshots in the Linux x64 CI image and axe on the main pages. `pnpm test:usage` runs the packed examples. The demo and usage tests intercept requests at origins on ports 8170 and 8171 respectively.
- `pnpm lint` は Biome と Kazoku UI の共通ルールを使います。`pnpm check` は厳格な TypeScript 検査、ビルド、ドキュメント検査、Vitest の V8 カバレッジ検査、パッケージの検査も実行します。`pnpm test:coverage` を単独で実行する前に `pnpm build` を実行してください。行・分岐・関数・文のカバレッジ下限は引き上げのみ可能です。
- `pnpm test:demo` はビルド済みのデモとドキュメントに対して Playwright を実行します。Linux x64 の CI イメージではスクリーンショットを比較し、主なページは axe で検査します。`pnpm test:usage` はパッケージ化した使用例を検査します。デモと使用例のテストは、それぞれポート 8170 と 8171 を指定したリクエストをルートで処理します。
- Zero runtime dependencies. The family's shared parts (`@johnmorrisdotca/kazoku-ui`) are dev dependencies used by the demo site only.
- `src/data`, `src/flags` and the generated docs come from `pnpm data` and the committed inputs; CI reruns it and fails on any difference. Do not edit them by hand.
- **Run the data step as `pnpm data:image`**, not `pnpm data`, on a Mac. It runs `pnpm data` in Docker (`node:26.15.1-bookworm`, `linux/amd64`, the build CI's checks use), with a node_modules of its own in a Docker volume, so the gzip sizes it writes into `src/data/manifest.data.ts` and `docs/sizes.md` are CI's bytes; a Node that links the system's zlib (Homebrew's) writes others and CI's check then fails. Arguments go on to `pnpm data`. Copying CI's numbers in by hand is the fallback only, when Docker is not there.
- Drawings come from Wikimedia Commons or an MIT flag set. Hiroshima and Kagawa use original CC0 drawings from their official specifications. The manifest and `NOTICE.md` record each licence.
- Shared files are copied unchanged and held to recorded hashes (`src/family.test.js`, `src/docs-site.test.js`, `src/standard.test.ts`): `scripts/family-template.mjs`, `scripts/family-readme.mjs`, `demo/family.css`, `scripts/docs-site.mjs`, `e2e/docs-site.demo.mjs`, `scripts/check-standard.mjs`.
- The README stays under 64,000 characters (npm cuts it at 65,536); reference material goes to `docs/`.
- First npm publication and trusted publisher setup are the owner's.
