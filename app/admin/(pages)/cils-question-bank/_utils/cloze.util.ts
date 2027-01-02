export interface ClozeMark {
  kind: "blank" | "example";
  word: string;
  /** Position in the passage, with the brackets. */
  start: number;
  end: number;
}

const MARKS = /\[([^[\]{}]*)\]|\{([^[\]{}]*)\}/g;
const BRACKETS = /[[\]{}]/g;

/** "Un ufficio {pubblico} che [aiuta]" has one example and one blank. */
export const readMarks = (passage: string): ClozeMark[] =>
  [...passage.matchAll(MARKS)].map((match) => ({
    kind: match[1] === undefined ? "example" : "blank",
    word: match[1] ?? match[2],
    start: match.index,
    end: match.index + match[0].length,
  }));

export const readBlanks = (passage: string): ClozeMark[] => readMarks(passage).filter(({ kind }) => kind === "blank");

export const setMarkWord = (passage: string, { start, end }: ClozeMark, word: string): string =>
  passage.slice(0, start + 1) + word.replace(BRACKETS, "") + passage.slice(end - 1);

/** Leaves the word in the passage as normal text. */
export const removeMark = (passage: string, { start, end, word }: ClozeMark): string =>
  passage.slice(0, start) + word + passage.slice(end);

export interface TextRange {
  start: number;
  end: number;
}

/** The selected words without the spaces around them. Null when they cannot become a blank. */
export const readSelection = (passage: string, { start, end }: TextRange): TextRange | null => {
  const text = passage.slice(start, end);
  const word = text.trim();
  const from = start + text.indexOf(word);
  const to = from + word.length;
  const touchesMark = readMarks(passage).some((mark) => from < mark.end && to > mark.start);

  if (!word || /[[\]{}\n]/.test(word) || touchesMark) return null;
  return { start: from, end: to };
};

export const addMark = (passage: string, { start, end }: TextRange, kind: ClozeMark["kind"]): string => {
  const word = passage.slice(start, end);

  if (kind === "blank") return `${passage.slice(0, start)}[${word}]${passage.slice(end)}`;
  // There is only one example, so the old one becomes normal text again.
  const clear = (text: string) => text.replace(/[{}]/g, "");
  return `${clear(passage.slice(0, start))}{${word}}${clear(passage.slice(end))}`;
};

/** The sentence around one blank, split where the blank is. */
export const readSentence = (passage: string, blank: ClozeMark): { before: string; after: string } => {
  const clean = (text: string) => text.replace(BRACKETS, "");
  const before = clean(passage.slice(0, blank.start));
  const after = clean(passage.slice(blank.end));
  const sentenceStart = Math.max(...[". ", "! ", "? ", "\n"].map((mark) => before.lastIndexOf(mark))) + 1;
  const sentenceEnd = after.search(/[.!?](\s|$)|\n/);

  return {
    before: before.slice(sentenceStart).trimStart(),
    after: sentenceEnd < 0 ? after : after.slice(0, sentenceEnd + 1).trimEnd(),
  };
};
