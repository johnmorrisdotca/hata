---
title: "Recent flag changes"
section: explanation
order: 33
description: "Flag changes and proposals since 2020, with dates and sources."
---

A year or month gives the finest date available. The log includes proposals, unofficial flags and changes of name. Only a dated drawing can appear in a lookup by date.

| Date | Code | Place | Status | What changed | Source |
| --- | --- | --- | --- | --- | --- |
| 2026-08 | `NR` | Nauru | name-only | Flaglog began using Naoero for Nauru. The flag stayed the same. | [flaglog.com](https://flaglog.com/news) |
| 2026-03 | `KG` | Kyrgyzstan | changed | A new construction sheet set out the flag’s proportions. | [flaglog.com](https://flaglog.com/news) |
| 2026-01-25 | `HN` | Honduras | changed | Dark blue returned to the bands and stars. | [www.wikidata.org](https://www.wikidata.org/wiki/Q783#P41) |
| 2026 | `MF` | St. Martin | proposed | A competition invited designs for a flag for the French part of Saint Martin. | [flaglog.com](https://flaglog.com/news) |
| 2024-12-08 | `SY` | Syria | changed | The green, white and black flag with three red stars returned to use. | [flaglog.com](https://flaglog.com/news) |
| 2024-03-09 | `US-UT` | Utah | adopted | Utah’s new state flag took effect. The old flag became the historic state flag. | [le.utah.gov](https://le.utah.gov/~2023/bills/static/SB0031.html) |
| 2023-12-26 | `KG` | Kyrgyzstan | adopted | Straight rays replaced the wavy rays around the sun. | [www.wikidata.org](https://www.wikidata.org/wiki/Q813#P41) |
| 2023-02-02 | `MQ` | Martinique | adopted | The assembly adopted the red, green and black flag. | [www.collectivitedemartinique.mq](https://www.collectivitedemartinique.mq/le-drapeau-et-lhymne-de-la-martinique-officiellement-adoptes-en-pleniere/) |
| 2022-01-27 | `HN` | Honduras | changed | The bands and stars turned turquoise. | [www.wikidata.org](https://www.wikidata.org/wiki/Q783#P41) |
| 2022 | `MF` | St. Martin | unofficial | The unity flag appeared without official adoption. | [flaglog.com](https://flaglog.com/news) |
| 2021-11 | `MQ` | Martinique | rejected | A court annulled the decision to adopt the 2019 flag. | [flaglog.com](https://flaglog.com/news) |
| 2021-08-15 | `AF` | Afghanistan | de-facto | The Taliban began flying its white flag after taking power. | [flaglog.com](https://flaglog.com/news) |
| 2021-01-11 | `US-MS` | Mississippi | adopted | Mississippi adopted the magnolia flag. | [www.wikidata.org](https://www.wikidata.org/wiki/Q1494#P41) |
| 2020-07-13 | `FR` | France | changed | The tricolour returned to a darker shade of blue. | [www.wikidata.org](https://www.wikidata.org/wiki/Q142#P41) |

## Look up a flag

Use `flagFacts(code)` from `@johnmorrisdotca/hata/facts` or read `manifest(code)?.facts` from the manifest. The `changes` list covers the place. The other fields describe the default flag. Unknown dates, designers, meanings and rules are null. Only government sources supply meanings.

Honduras used turquoise between the two dark blue periods. The package has no turquoise drawing, so `flag("HN", { date: "2023-01-01" })` returns null. Saint Martin still uses the French flag here. The name for NR is Nauru.

See [historic flags](historic-flags.md) for dated lookups.
