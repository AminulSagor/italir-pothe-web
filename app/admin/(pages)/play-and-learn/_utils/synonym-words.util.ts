import type { QuestionContent } from "@/types/play-and-learn/question-bank.type";

import { readBlanks, readList, readText } from "./question-text.util";

/** Options of one highlighted word. `word` exists only in the form. */
export interface SynonymWord {
  word: string;
  options: string[];
  /** Empty when a CSV file did not name the correct one. */
  correctIndex: number | null;
}

const createWord = (word: string): SynonymWord => ({ word, options: ["", "", "", ""], correctIndex: 0 });

/**
 * Keeps one entry for each [highlighted] word, in passage order. Entries of
 * words that are gone stay at the end, so options come back when a bracket is
 * removed and typed again.
 */
export const syncSynonymWords = (previous: QuestionContent, next: QuestionContent): QuestionContent => {
  const before = readBlanks(readText(previous, "passage"));
  const tokens = readBlanks(readText(next, "passage"));
  const words = readList<SynonymWord>(next, "words");

  if (before.join("|") === tokens.join("|")) return next;

  // Same number of words: one of them was renamed.
  if (before.length === tokens.length) {
    return {
      ...next,
      words: words.map((entry, index) => (index < tokens.length ? { ...entry, word: tokens[index] } : entry)),
    };
  }

  const spare = [...words];
  const used = tokens.map((token) => {
    const index = spare.findIndex((entry) => entry.word === token);

    return index < 0 ? createWord(token) : spare.splice(index, 1)[0];
  });

  return { ...next, words: [...used, ...spare.filter((entry) => entry.options.some(Boolean))] };
};

export const readSavedSynonyms = (content: QuestionContent): QuestionContent => {
  const saved = readList<Omit<SynonymWord, "word">>(content, "words");

  return {
    ...content,
    words: readBlanks(readText(content, "passage")).map((token, index) => {
      const empty = createWord(token);
      const entry = saved[index];

      return {
        ...empty,
        options: empty.options.map((text, position) => entry?.options[position] ?? text),
        correctIndex: entry ? entry.correctIndex : 0,
      };
    }),
  };
};

export const toSavedSynonyms = (content: QuestionContent): QuestionContent => ({
  ...content,
  words: readList<SynonymWord>(content, "words")
    .slice(0, readBlanks(readText(content, "passage")).length)
    .map(({ options, correctIndex }) => ({ options, correctIndex })),
});
