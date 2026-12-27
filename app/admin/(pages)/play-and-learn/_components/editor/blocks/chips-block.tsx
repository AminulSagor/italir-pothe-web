"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";

import type { EditorChip } from "@/types/play-and-learn/question-editor.type";

import BlockLabel from "./block-label";

interface ChipsBlockProps {
  label: string;
  hint?: string;
  chips: EditorChip[];
  addLabel?: string;
}

const ChipsBlock = ({ label, hint, chips, addLabel }: ChipsBlockProps) => {
  const [items, setItems] = useState(chips);
  const [draft, setDraft] = useState("");

  const toggle = (id: string) =>
    setItems((current) => current.map((chip) => (chip.id === id ? { ...chip, highlighted: !chip.highlighted } : chip)));

  const add = () => {
    const text = draft.trim();
    if (!text) return;
    setItems((current) => [...current, { id: `chip-${Date.now()}`, text }]);
    setDraft("");
  };

  return (
    <div className="space-y-2">
      <BlockLabel label={label} hint={hint} />
      <div className="flex flex-wrap gap-1.5">
        {items.map((chip) => (
          <span
            key={chip.id}
            className={`inline-flex h-8 items-center gap-1.5 rounded-full border pl-3 pr-1.5 text-xs font-semibold ${
              chip.highlighted
                ? "border-2 border-[#2E5A12] bg-[#C8F5A0] text-[#1F3D0C]"
                : "border-[#DDE3DD] bg-white text-[#202420]"
            }`}
          >
            <button type="button" onClick={() => toggle(chip.id)}>
              {chip.text}
            </button>
            <button
              type="button"
              aria-label={`Remove ${chip.text}`}
              onClick={() => setItems((current) => current.filter((item) => item.id !== chip.id))}
              className="flex h-5 w-5 items-center justify-center rounded-full hover:bg-black/10"
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
      </div>
      {addLabel && (
        <div className="flex items-center gap-2">
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                add();
              }
            }}
            placeholder="Type and press Enter..."
            className="h-8 min-w-0 flex-1 rounded-full border border-[#DDE3DD] bg-[#FAFBFA] px-3 text-xs outline-none focus:border-[#2E5A12]"
          />
          <button
            type="button"
            onClick={add}
            className="inline-flex h-8 items-center gap-1 rounded-full bg-[#C8F5A0] px-3 text-xs font-bold text-[#2E5A12]"
          >
            <Plus className="h-3.5 w-3.5" />
            {addLabel}
          </button>
        </div>
      )}
    </div>
  );
};

export default ChipsBlock;
