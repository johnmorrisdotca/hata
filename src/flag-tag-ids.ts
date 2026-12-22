// The generated assignments shared by the manifest, set records and search.
import { GEO_TAG_IDS, SET_TAG_IDS } from "./data/catalogue-tag-ids.data";
import type { FlagTagId } from "./data/catalogue-tags.data";

const EMPTY_TAG_IDS: readonly FlagTagId[] = Object.freeze([]);

const geographicTagIds = (id: string): readonly FlagTagId[] => Object.freeze(GEO_TAG_IDS[id] ?? EMPTY_TAG_IDS);
const setTagIds = (id: string, kind: FlagTagId, group = ""): readonly FlagTagId[] =>
  Object.freeze(SET_TAG_IDS[id] ?? SET_TAG_IDS[`${kind}:${group}`] ?? SET_TAG_IDS[kind] ?? EMPTY_TAG_IDS);

export { geographicTagIds, setTagIds };
