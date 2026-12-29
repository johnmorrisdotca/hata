type FlagItem = {
  flag: string;
  depicts: [id: string, label: string][];
  inception?: string[];
  designers?: string[];
};

type Binding = Record<string, { value: string } | undefined>;

// P571 belongs to the flag. The place's P571 can be centuries older.
const flagQuery = (places: readonly string[], details: boolean): string => `SELECT ?place ?flag ?time ?precision${details ? " ?thing ?thingLabel ?designer ?designerLabel" : ""} WHERE {
  VALUES ?place { ${places.map((place) => `wd:${place}`).join(" ")} }
  ?place wdt:P163 ?flag .
  OPTIONAL {
    ?flag p:P571 ?statement .
    ?statement a wikibase:BestRank ; psv:P571 ?value .
    ?value wikibase:timeValue ?time ; wikibase:timePrecision ?precision .
  }
  ${details ? `OPTIONAL { ?flag wdt:P180 ?thing . OPTIONAL { ?thing rdfs:label ?thingLabel . FILTER(LANG(?thingLabel) = "en") } }
  OPTIONAL { ?flag wdt:P287 ?designer . OPTIONAL { ?designer rdfs:label ?designerLabel . FILTER(LANG(?designerLabel) = "en") } }` : ""}
}`;

const id = (value: string): string => value.slice(value.lastIndexOf("/") + 1);
const flagItems = (rows: readonly Binding[]): Record<string, FlagItem[]> => {
  const flags: Record<string, FlagItem[]> = {};
  for (const row of rows) {
    const place = id(row.place!.value);
    const flag = id(row.flag!.value);
    flags[place] ??= [];
    const list = flags[place];
    let item = list.find((one) => one.flag === flag);
    if (item === undefined) {
      item = { flag, depicts: [], inception: [], designers: [] };
      list.push(item);
    }
    if (row.time !== undefined) {
      const precision = Number(row.precision?.value);
      const date = row.time.value.slice(0, precision >= 11 ? 10 : precision === 10 ? 7 : 4);
      if (precision >= 9 && !item.inception!.includes(date)) item.inception!.push(date);
    }
    const designer = row.designerLabel?.value;
    if (designer && !item.designers!.includes(designer)) item.designers!.push(designer);
    if (row.thing !== undefined && !item.depicts.some(([thing]) => thing === id(row.thing!.value))) item.depicts.push([id(row.thing.value), row.thingLabel?.value ?? ""]);
  }
  for (const list of Object.values(flags)) {
    list.sort((a, b) => Number(a.flag.slice(1)) - Number(b.flag.slice(1)));
    for (const item of list) {
      item.depicts.sort(([a], [b]) => Number(a.slice(1)) - Number(b.slice(1)));
      item.inception!.sort();
      item.designers!.sort();
    }
  }
  return flags;
};

export { flagItems, flagQuery };
export type { Binding, FlagItem };
