// Keep name lookup independent of Kuni at runtime. The build checks the keys against Kuni's fold.

const KATAKANA_FIRST = 0x30a1;
const KATAKANA_LAST = 0x30f6;
const KANA_OFFSET = 0x60;
const VOICED_MARK = "\u3099";
const SEMI_VOICED_MARK = "\u309a";
const FULL_SIZE = { ァ: "ア", ィ: "イ", ゥ: "ウ", ェ: "エ", ォ: "オ", ッ: "ツ", ャ: "ヤ", ュ: "ユ", ョ: "ヨ", ヮ: "ワ", ヵ: "カ", ヶ: "ケ" } as const;
const PLAIN = { ł: "l", ß: "ss", ø: "o", đ: "d", ı: "i", æ: "ae", œ: "oe", ð: "d", þ: "th" } as const;

const fold = (text: string): string =>
  String(text)
    .normalize("NFKC")
    .replace(/[ぁ-ゖゝゞ]/g, (kana) => String.fromCharCode(kana.charCodeAt(0) + KANA_OFFSET))
    .replace(/[ァィゥェォッャュョヮヵヶ]/g, (kana) => FULL_SIZE[kana as keyof typeof FULL_SIZE])
    .toLowerCase()
    .replace(/[łßøđıæœðþ]/g, (letter) => PLAIN[letter as keyof typeof PLAIN])
    .normalize("NFD")
    .replace(/\p{M}/gu, (mark: string) => (mark === VOICED_MARK || mark === SEMI_VOICED_MARK ? mark : ""))
    .normalize("NFC")
    .replace(/[\u30a1-\u30f6]/g, (katakana: string) => {
      const code = katakana.charCodeAt(0);

      return code >= KATAKANA_FIRST && code <= KATAKANA_LAST ? String.fromCharCode(code - KANA_OFFSET) : katakana;
    })
    .replace(/['\u2018\u2019`]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

/** The key a name lookup compares: the fold with its spaces taken out, so "Viet Nam" and "Vietnam" meet. */
const foldKey = (text: string): string => fold(text).replace(/ /g, "");

export { fold, foldKey };
