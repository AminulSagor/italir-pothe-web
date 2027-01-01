import type { QuestionContent } from "@/types/play-and-learn/question-bank.type";

/** "Vorrei un [caffè]" gives ["caffè"]. */
export const readBlanks = (text: string): string[] =>
  [...text.matchAll(/\[([^[\]]+)\]/g)].map((match) => match[1].trim()).filter(Boolean);

export const splitWords = (text: string): string[] => text.split(/\s+/).filter(Boolean);

export const readText = (content: QuestionContent, name: string): string =>
  typeof content[name] === "string" ? content[name] : "";

export const readList = <T,>(content: QuestionContent, name: string): T[] =>
  Array.isArray(content[name]) ? (content[name] as T[]) : [];

export const plural = (count: number, word: string): string => `${count} ${word}${count === 1 ? "" : "s"}`;

export const LETTERS = "ABCDEF";
