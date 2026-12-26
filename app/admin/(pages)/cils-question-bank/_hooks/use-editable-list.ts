"use client";

import { useState } from "react";

export const useEditableList = <T extends { id: string }>(initial: T[]) => {
  const [items, setItems] = useState<T[]>(initial);

  const update = (id: string, patch: Partial<T>) =>
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    );

  const remove = (id: string) =>
    setItems((current) => current.filter((item) => item.id !== id));

  const add = (item: T) => setItems((current) => [...current, item]);

  return { items, update, remove, add };
};
