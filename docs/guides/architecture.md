---
title: Architecture and source data
section: explanation
order: 9
description: Read the complete original source tree and generation boundaries.
---

## Original architecture

```text
src/
├── index.ts            the main entry: the codes, flagCode, flagUrl, and the helpers from svg.ts
├── svg.ts              aspectOf, frame and toDataUri: pure string work on a flag's SVG
├── load.ts             the "/load" entry: a flag by its code, by dynamic import, framed as measured
├── nameFold.ts         the fold a name is compared by, the same one Kuni 1.18 uses, so /names does not pull Kuni in
├── names.ts            the "/names" entry: names, alpha-3, numeric, IOC and FIFA lookups, and flag emoji
├── names/              one "/names/<language>" entry each (fr, es, de, zh-Hans, zh-Hant, ko, pt, ar, ru): that language's country names only
├── organisations.ts    the "/organisations" entry: the flags of international organisations by their "org:" id
├── signals.ts          the "/signals" entry: the International Code of Signals' flags by their "ics:" id
├── samurai.ts          the "/samurai" entry: the battle banners of Sengoku daimyo by their "samurai:" id
├── military.ts         the "/military" entry: naval ensigns, jacks and war flags by their "mil:" id
├── medieval.ts         the "/medieval" entry: medieval banners by their "med:" id
├── drawn.ts            what the sets drawn for this package share (not an entry): ids, names, descriptions, sources, aspect ratios
├── sets/               the drawn sets' records (signals, samurai, military, medieval), made by scripts/draw-*.ts (pnpm draw, draw:samurai, draw:military, draw:medieval)
├── find-flags.ts       text search over the flag catalogue and its tags
├── flag-tag-ids.ts     tag IDs shared by the manifest, set records, and search
├── search.ts           the "/search" entry: each flag's colours and tags, and the flags that have the ones asked for
├── organisations.data.ts   the organisations' records (id, names, drawing, terms): the one place to add a flag
├── organisations.commons.data.ts   the six taken from Commons, made by scripts/draw-organisations.ts (pnpm draw:organisations)
├── custom.ts           the "/custom" entry: flags a page registers itself, as custom:<slug>, from a data-door source
├── custom-svg.ts       the check on a page's SVG: an allowlist, then written again from what was read
├── dates.ts            a date as a day, a month or a year, compared as text (`variantOn`, `flag(code, { date })`)
├── data-door.ts        the family's data door, copied unchanged from kazoku-ui: a source's licence and credit, and its checks
├── element.ts          the "/element" entry: <hata-flag>
├── element-define.ts   the "/element/define" entry: registers <hata-flag>
├── reflect.ts          an element's attributes as properties too, the family's way
├── bind.ts             the "/bind" entry: the framework-free core of the typed components (props, the inline SVG, a cache a server can fill)
├── bind-core.ts        what "/bind" and "/react-picked" share: the props, the box, and the cache over a source of flags (it imports no flag)
├── react.ts            the "/react" entry: the React component
├── react-core.ts       the React component and its hook, made over a binding; "/react" and "/react-picked" share it
├── react-picked.ts     the "/react-picked" entry: the React component for a table of flags the page gives
├── pick.ts             a flag source over that table (the page's loaders, framed as "/load" frames), with no flag, no table of flags and no manifest
├── vue.ts              the "/vue" entry: the Vue component
├── svelte/             the "/svelte" entry: Flag.svelte, copied to dist/svelte by scripts/build-extras.ts
├── react-native.ts     the "/react-native" entry: createFlag(SvgXml), the React Native component
├── facts.ts            the "/facts" entry for designs and changes
├── manifest.ts         the "/manifest" entry: every flag's record, and the codes left out
├── manifest.types.ts   the shapes of a flag's record and a code left out
├── manifest-framing.types.ts  the shapes of a frame and its crop
├── version.ts          the package's version
├── data/               written by scripts/build-data.ts: the codes, the loaders, the variants' loaders, the names, the frames, the manifest
└── flags/              written by scripts/build-data.ts: the "/flags/<code>" entries, the "<code>--<id>" variants, and the ".1x1" and ".4x3" drawings
```

`scripts/build-lookups.ts` writes the extra codes, folded names and emoji from Kuni 1.18.0 and the FIFA snapshot. Set `KUNI_ENTRY` to that version's `dist/index.js` when running the script. `scripts/build-name-languages.ts` writes `src/data/name-languages/` and the `src/names/<language>.ts` entries from Kuni's CLDR name tables. `scripts/build-data.ts` (`pnpm data`) makes `src/flags/` and the main tables in `src/data/` from the inputs in `data-sources/` and the
flag sets in `node_modules`, with no network and no browser, and checks every input's SHA-256 first; run twice, it
leaves the tree as it was. `scripts/choose.ts` (`pnpm data:choose`) is the comparison that decides which drawing
ships; `scripts/framing.ts` (`pnpm data:framing`) measures how each flag is framed; `scripts/colours.ts` (`pnpm data:colours`) measures each flag's colours, and `scripts/colour-data.ts` names them; `scripts/tags.ts` (`pnpm data:tags`) measures each flag's bands, `scripts/fetch-tags.ts` (`pnpm data:tags:fetch`) asks Wikidata and Commons what is on it, and `scripts/tag-data.ts` makes the tags by the tables in `scripts/tag-config.ts`; `scripts/optimise.ts` is the SVGO settings and the safety checks; `scripts/data-config.ts` holds the few
things decided by hand. Tests sit beside the code (`*.test.ts`). `scripts/` also builds the demo and its API page,
checks every export's documentation and checks the package as npm packs it; `demo/` is the page and `e2e/` its
browser tests.


## Documentation generation

The data writer owns generated flag comments. Its offline --docs-only mode refreshes examples without selecting drawings or changing data-source snapshots. The same transform is used by ordinary generation. Explicit catalogue entries point to the existing modules; wildcard flag and raw SVG exports remain available. The site indexes each direct export and type-checks browser examples without attempting DOM work on a server.
