"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

import type { EditorPair } from "@/types/play-and-learn/question-editor.type";

import BlockLabel from "./block-label";

interface PairsBlockProps {
  label: string;
  leftLabel: string;
  rightLabel: string;
  pairs: EditorPair[];
}

const PairsBlock = ({ label, leftLabel, rightLabel, pairs }: PairsBlockProps) => {
  const [items, setItems] = useState(pairs);

  const update = (id: string, patch: Partial<EditorPair>) =>
    setItems((current) => current.map((pair) => (pair.id === id ? { ...pair, ...patch } : pair)));

  return (
    <div className="space-y-2">
      <BlockLabel label={label} />
      <div className="grid grid-cols-[24px_1fr_1fr] gap-2 text-[10px] font-bold uppercase tracking-wide text-[#657069]">
        <span />
        <span>{leftLabel}</span>
        <span>{rightLabel}</span>
      </div>
      {items.map((pair, index) => (
        <div key={pair.id} className="grid grid-cols-[24px_1fr_1fr] items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2E5A12] text-[10px] font-bold text-white">
            {index + 1}
          </span>
          <input
            value={pair.left}
            onChange={(event) => update(pair.id, { left: event.target.value })}
            className="h-9 rounded-lg border border-[#DDE3DD] bg-[#FAFBFA] px-2.5 text-xs outline-none focus:border-[#2E5A12]"
          />
          <input
            value={pair.right}
            onChange={(event) => update(pair.id, { right: event.target.value })}
            className="h-9 rounded-lg border border-[#DDE3DD] bg-white px-2.5 text-xs outline-none focus:border-[#2E5A12]"
          />
        </div>
      ))}
      <button
        type="button"
        onClick={() => setItems((current) => [...current, { id: `pair-${Date.now()}`, left: "", right: "" }])}
        className="inline-flex h-8 items-center gap-1 rounded-full border border-[#DDE3DD] px-3 text-xs font-semibold text-[#202420] hover:bg-[#F4F7F4]"
      >
        <Plus className="h-3.5 w-3.5" />
        Add Pair
      </button>
    </div>
  );
};

export default PairsBlock;
