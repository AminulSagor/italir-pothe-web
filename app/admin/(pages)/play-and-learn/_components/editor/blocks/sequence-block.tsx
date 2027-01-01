"use client";

import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";

import type { FormBlock } from "@/types/play-and-learn/question-editor.type";

import { useListField } from "../../../_hooks/use-question-form";
import { ROW_INPUT_CLASSES } from "./field-styles";

interface SequenceBlockProps {
  block: Extract<FormBlock, { kind: "sequence" }>;
}

const ICON_BUTTON_CLASSES =
  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#41493B] hover:bg-[#E1E3DD] disabled:opacity-30";

const SequenceBlock = ({ block }: SequenceBlockProps) => {
  const { items, setItems, updateItem } = useListField<string>(block.name);

  const moveUp = (index: number) =>
    setItems((current) => {
      const next = [...current];
      [next[index - 1], next[index]] = [next[index], next[index - 1]];
      return next;
    });

  return (
    <div className="space-y-2">
      {items.map((text, index) => (
        <div key={index} className="flex items-center gap-1.5 rounded-xl border border-[#C1C9B6] bg-[#F3F4F3] p-2">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1E4F00] text-[11px] font-bold text-white">
            {index + 1}
          </span>
          <input
            aria-label={`Sentence ${index + 1}`}
            value={text}
            maxLength={300}
            onChange={({ target: { value } }) => updateItem(index, () => value)}
            className={ROW_INPUT_CLASSES}
          />
          <button
            type="button"
            aria-label={`Move sentence ${index + 1} up`}
            disabled={index === 0}
            onClick={() => moveUp(index)}
            className={ICON_BUTTON_CLASSES}
          >
            <ArrowUp className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label={`Move sentence ${index + 1} down`}
            disabled={index === items.length - 1}
            onClick={() => moveUp(index + 1)}
            className={ICON_BUTTON_CLASSES}
          >
            <ArrowDown className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label={`Remove sentence ${index + 1}`}
            disabled={items.length <= block.min}
            onClick={() => setItems((current) => current.filter((_, position) => position !== index))}
            className={ICON_BUTTON_CLASSES}
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ))}
      {items.length < block.max && (
        <button
          type="button"
          onClick={() => setItems((current) => [...current, ""])}
          className="inline-flex h-9 items-center gap-1 rounded-full border border-[#2B6C00] bg-[#84FB42] px-4 text-xs font-bold text-[#1E4F00] hover:bg-[#ADF683]"
        >
          <Plus className="h-4 w-4" />
          Add Block
        </button>
      )}
    </div>
  );
};

export default SequenceBlock;
