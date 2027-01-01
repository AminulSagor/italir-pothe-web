"use client";

import { createContext, useContext } from "react";

import type { QuestionContent, QuestionFile } from "@/types/play-and-learn/question-bank.type";

import { readList } from "../_utils/question-text.util";

export interface QuestionFormState {
  content: QuestionContent;
  /** Always gets the newest value, so a slow upload never undoes later typing. */
  setField: <T>(name: string, change: (current: T) => T) => void;
  files: Record<string, QuestionFile>;
  addFile: (file: QuestionFile) => void;
  /** Saving waits until every upload has ended. */
  trackUpload: (upload: Promise<unknown>) => void;
}

export const QuestionFormContext = createContext<QuestionFormState | null>(null);

export const useQuestionForm = (): QuestionFormState => {
  const form = useContext(QuestionFormContext);

  if (!form) throw new Error("useQuestionForm needs a QuestionFormContext.");
  return form;
};

/** A field that holds a list of objects or texts. */
export const useListField = <T,>(name: string) => {
  const { content, setField } = useQuestionForm();

  const setItems = (change: (items: T[]) => T[]) =>
    setField<T[] | undefined>(name, (current) => change(current ?? []));

  return {
    items: readList<T>(content, name),
    setItems,
    updateItem: (index: number, change: (item: T) => T) =>
      setItems((items) => items.map((item, position) => (position === index ? change(item) : item))),
  };
};
