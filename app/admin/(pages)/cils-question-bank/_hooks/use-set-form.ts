"use client";

import { createContext, useContext } from "react";

import type { SetContent, SetFile } from "@/types/cils-exam/question-set.type";

export interface SetFormState<T extends SetContent = SetContent> {
  content: T;
  /** Always gets the newest content, so a slow upload never undoes later typing. */
  update: (change: (current: T) => T) => void;
  files: Record<string, SetFile>;
  addFile: (file: SetFile) => void;
  /** Saving waits until every upload has ended. */
  trackUpload: (upload: Promise<unknown>) => void;
}

export const SetFormContext = createContext<SetFormState | null>(null);

/** The content type must be the one of the part that is open. */
export const useSetForm = <T extends SetContent>(): SetFormState<T> => {
  const form = useContext(SetFormContext);

  if (!form) throw new Error("useSetForm needs a SetFormContext.");
  return form as unknown as SetFormState<T>;
};

export const changeItem = <T,>(items: T[], index: number, patch: Partial<T>): T[] =>
  items.map((item, position) => (position === index ? { ...item, ...patch } : item));

export const removeItem = <T,>(items: T[], index: number): T[] => items.filter((_, position) => position !== index);
