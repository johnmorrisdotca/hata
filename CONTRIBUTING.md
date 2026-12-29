# Contributing

Thank you for helping. Bug reports, ideas, corrections to the Japanese and pull
requests are all welcome.

This first part is the same in every package of the family. It is the master
text kept in
[johnmorrisdotca/.github](https://github.com/johnmorrisdotca/.github/blob/main/CONTRIBUTING.md),
copied unchanged into `scripts/community/CONTRIBUTING.md`, and a test holds
this file to that copy. What is particular to the package follows it, under
the heading "Particular to" and the package's name.

## Before you start

Open an issue first for anything bigger than a typo, so that we can agree on the
shape before you spend time on it. Taking part follows the
[Code of Conduct](CODE_OF_CONDUCT.md); report a security concern privately, as
[SECURITY.md](SECURITY.md) says.

## Making a change

```sh
pnpm install
pnpm check          # lint, types and tests: the same as CI
pnpm test:package   # pack it as npm does, install it in an empty project, import every entry
pnpm site           # build the demo into ./site, as GitHub Pages publishes it
```

The package's own further commands (its browser tests, its command line, its
data scripts) are listed under its own heading below.

## House rules, shared by every package of the family

- **No runtime dependencies.** Development dependencies are for tests, builds and
  documentation only.
- **The core is pure.** Every function in it returns new values and never
  changes what it was given.
- **Test what you change.** Tests sit beside the code they test. A rule you
  change has a test that would have caught it.
- **Words a person reads come in English and Japanese.** If you cannot write the
  Japanese, say so in the pull request and someone will.
- **Option values and names are kebab case.**
- **Art and sound are CC0 or public domain only**, checked at the source and
  credited. Data and word lists may be under another licence that lets them be
  shipped, with its notice kept in `NOTICE.md`. No GPL or LGPL code.
- **Needs Node 24 or later.**
- **A README table, example or count that a test holds to the code** changes
  together with the code.
- **The page's header, footer and look, and the family's list in the README, come
  from [`@johnmorrisdotca/kazoku-ui`](https://github.com/johnmorrisdotca/kazoku-ui).**
  No copy is kept here. A change to one of them is made there, and reaches this
  package with its next kazoku-ui version. What is the package's own goes in its
  own stylesheet, `demo/<name>.css`, and its page builder, `scripts/site.ts`.
- **The list of the family in the README is made, not written.**
  `pnpm exec kazoku-family-readme` writes it between its markers.
- **The files the packages still share are the same in every one**:
  `scripts/release-notes.mjs`, the files in `scripts/community/`, and
  `family.test.js` (in `src/`). Do not edit one here. To change one, change
  it in every repository at once and record the new hash in `family.test.js`.
- **The workflows are the family's too.** `ci.yml` runs `pnpm check`, the demo's
  browser tests and the packed package on Linux, macOS and Windows; `pages.yml`
  is the same text in every package. A package adds jobs of its own after those.

## Pull requests

One change per pull request. Say what changed and how you checked it, and add a
line to `CHANGELOG.md` under **Unreleased**: for a change a user would notice,
and for one to the repository alone.

## Releasing

Maintainers bump the version in `package.json` (and in `src/version.ts`, where
the package has one), move *Unreleased* to the new version in `CHANGELOG.md`,
dated, push, wait for CI and tag `vX.Y.Z`, the same as `package.json`'s version.
The Release workflow (`.github/workflows/release.yml`) checks and builds the
package, attaches the tarball to a GitHub release and publishes it to npm by
trusted publishing, with provenance and no token. A version already on npm is
not published again.

## Particular to Hata

Bug reports and ideas go in the [issues](https://github.com/johnmorrisdotca/hata/issues). Hata needs Node 24 or
later to build, because its scripts are TypeScript that Node runs as it is. Hata's page builder is `scripts/site.ts`.

### Commands

```sh
pnpm check            # lint, types, build, every export's documentation, tests (sizes included), the packed package
pnpm test:demo        # build the demo and play it in a real browser
pnpm css --only jp,ca,us     # write dist/hata-subset.css and its SVGs
pnpm sprite --only jp,ca,us  # write dist/sprite-subset.svg
pnpm data             # rebuild src/flags, src/data and the lists in docs/ from data-sources/ (no network, no browser)
pnpm data:image       # the same in a Linux x64 container with the official Node 26 (Docker), so the gzip sizes are CI's
pnpm data:compare     # draw every shipped flag beside its source, pixel by pixel (Chromium)
pnpm data:choose      # compare every flag's drawings and choose what ships (Chromium); then pnpm data
pnpm data:framing     # measure each flag's 4:3, square and round frames (Chromium); then pnpm data
pnpm data:colours     # measure each flag's colours as hex shares (Chromium); then pnpm data
pnpm data:tags        # measure each flag's bands, for its tags (Chromium); then pnpm data
pnpm data:catalogue-tags # rebuild search tags and their review table from the existing flag data
pnpm data:tags:fetch  # ask Wikidata and Commons what is on each flag, for its tags (network); then pnpm data
pnpm data:sheet <out.png> <codes…> | --compared   # the drawings side by side, for a person to look at
pnpm data:wikidata    # take a new Wikidata snapshot (network)
pnpm data:commons     # fetch the Commons files it names, and what Commons says about them (network)
pnpm docs:make        # rewrite docs/strings-ja.md after changing a word of the demo
```

### The flags

Every file under `src/flags/` and `src/data/`, and `docs/provenance.md`, `docs/left-out.md`, `docs/sizes.md`,
`docs/compared.md`, `docs/tags.md` and the credits in `NOTICE.md`, is written by `scripts/build-data.ts`; never edit one by hand.
`pnpm data` run twice leaves the tree as it was, and CI checks that it does.

- **A wrong or out-of-date flag is fixed at its source.** Wikidata's flag image for the place (P41) and the
  Commons file it names take edits from anyone; the next snapshot brings the change in. What only this package
  decides is in `scripts/data-config.ts`, each with its reason: `CHOSEN` (which file where Wikidata names two),
  `ITEM` (which item where two carry a code), `NAMED` (a Commons file named by hand: a civil flag where Wikidata
  gives the service flag, a drawing at the law's proportions), `SAME_PLACE` (a subdivision code that is a country
  code too), `ACCEPTED` (an explicit licence exception), `NO_FLAG`, `FOCUS` (a flag that may be cropped from
  the hoist), `REVIEWED` (what a person found where the flag sets draw something else), and
  `SUBDIVISION_COUNTRIES`.
- **A country's regions come in whole**: every first-level code Kuni gives it has a flag or a reason, or the
  country waits (`docs/decisions.md`).
- **Use Commons and the MIT flag sets.** The two original prefecture drawings follow the official notices, as detailed in
  [docs/decisions.md](docs/decisions.md). A drawing ships under public domain, CC0,
  CC BY or MIT, with explicit decisions in `ACCEPTED`.
- **A changed flag is compared before it ships**: `pnpm data:choose <code>`, `pnpm data`, `pnpm data:framing
  <code>`, `pnpm data:colours <code>` and `pnpm data:tags <code>`, `pnpm data` again, then `pnpm data:compare <code>`. A place newly listed in `docs/compared.md` needs a line in `REVIEWED`, written after
  looking at `pnpm data:sheet`; the tests fail until it has one.
- **Sizes**: a flag over the budget is listed in `docs/sizes.md`, and the size test holds the list; a flag over
  the ceiling stops the build.
