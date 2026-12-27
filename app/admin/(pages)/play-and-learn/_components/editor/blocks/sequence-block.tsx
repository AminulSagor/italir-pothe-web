"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, GripVertical, Plus } from "lucide-react";

import type { EditorChoice } from "@/types/play-and-learn/question-editor.type";

import BlockLabel from "./block-label";

interface SequenceBlockProps {
  label: string;
  items: EditorChoice[];
  addLabel?: string;
}

const SequenceBlock = ({ label, items, addLabel }: SequenceBlockProps) => {
  const [rows, setRows] = useState(items);

  const move = (index: number, delta: number) =>
    setRows((current) => {
      const target = index + delta;
      if (target < 0 || target >= current.length) return current;
      const next = [...current];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });

  return (
    <div className="space-y-2">
      <BlockLabel label={label} hint={addLabel ? undefined : `${rows.length} items`} />
      {rows.map((row, index) => (
        <div key={row.id} className="flex items-center gap-2 rounded-xl border border-[#E4E9E4] bg-[#FAFBFA] p-2">
          <GripVertical className="h-4 w-4 shrink-0 text-[#9AA39C]" />
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2E5A12] text-[10px] font-bold text-white">
            {index + 1}
          </span>
          <input
            value={row.text}
            onChange={(event) =>
              setRows((current) =>
                current.map((item) => (item.id === row.id ? { ...item, text: event.target.value } : item)),
              )
            }
            className="h-8 min-w-0 flex-1 rounded-lg border border-[#DDE3DD] bg-white px-2.5 text-xs outline-none focus:border-[#2E5A12]"
          />
          <button type="button" aria-label="Move up" onClick={() => move(index, -1)} className="text-[#657069] hover:text-[#202420]">
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
          <button type="button" aria-label="Move down" onClick={() => move(index, 1)} className="text-[#657069] hover:text-[#202420]">
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
      {addLabel && (
        <button
          type="button"
          onClick={() => setRows((current) => [...current, { id: `seq-${Date.now()}`, text: "" }])}
          className="inline-flex h-8 items-center gap-1 rounded-full bg-[#C8F5A0] px-3 text-xs font-bold text-[#2E5A12]"
        >
          <Plus className="h-3.5 w-3.5" />
          {addLabel}
        </button>
      )}
    </div>
  );
};

export default SequenceBlock;
