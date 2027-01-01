"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { CircleCheck, Plus, X } from "lucide-react";

import type { FormBlock } from "@/types/play-and-learn/question-editor.type";

import { useListField, useQuestionForm } from "../../../_hooks/use-question-form";
import { readBlanks, readText } from "../../../_utils/question-text.util";
import BlockLabel from "./block-label";
import { INPUT_CLASSES } from "./field-styles";

interface ChipsBlockProps {
  block: Extract<FormBlock, { kind: "chips" }>;
}

const CHIP_CLASSES = "inline-flex h-8 items-center gap-1.5 rounded-full border border-b-[3px] pl-3 pr-2 text-xs font-bold";

const TONES = {
  lime: "border-[#1E4F00] bg-[#ADF683] text-[#1E4F00]",
  gray: "border-[#C1C9B6] bg-white text-[#1A1C1C]",
  orange: "border-[#6B3D00] bg-[#FFDCBE] text-[#6B3D00]",
};

const ChipsBlock = ({ block }: ChipsBlockProps) => {
  const { content } = useQuestionForm();
  const { items, setItems } = useListField<string>(block.name);
  const [draft, setDraft] = useState("");

  const correctWords = block.blanksOf ? readBlanks(readText(content, block.blanksOf)) : [];
  const isFull = items.length >= block.max;

  const add = () => {
    const text = draft.trim();

    if (!text) return;
    setDraft("");
    if ([...items, ...correctWords].some((item) => item.toLowerCase() === text.toLowerCase())) {
      toast.error(`"${text}" is already in the list.`);
      return;
    }
    setItems((current) => [...current, text]);
  };

  return (
    <div className="space-y-2">
      <BlockLabel label={block.label} hint={`${items.length} of ${block.max}`} />
      {correctWords.length + items.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {correctWords.map((word, index) => (
            <span key={`correct-${index}`} className={`${CHIP_CLASSES} ${TONES.lime}`}>
              {word}
              <CircleCheck className="h-3.5 w-3.5" />
            </span>
          ))}
          {items.map((text, index) => (
            <span key={`${index}-${text}`} className={`${CHIP_CLASSES} ${TONES[block.tone ?? "lime"]}`}>
              {text}
              <button
                type="button"
                aria-label={`Remove ${text}`}
                onClick={() => setItems((current) => current.filter((_, position) => position !== index))}
                className="flex h-5 w-5 items-center justify-center rounded-full hover:bg-black/10"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      )}
      {!isFull && (
        <div className="flex items-center gap-2">
          <input
            aria-label={block.addLabel}
            value={draft}
            maxLength={block.length}
            onChange={(event) => setDraft(event.target.value)}
            // Text left in the box is added too, so it cannot be lost on save.
            onBlur={add}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                add();
              }
            }}
            placeholder={block.placeholder}
            className={`${INPUT_CLASSES} h-9 flex-1`}
          />
          <button
            type="button"
            onClick={add}
            className="inline-flex h-9 shrink-0 items-center gap-1 rounded-full border border-[#2B6C00] bg-[#84FB42] px-4 text-xs font-bold text-[#1E4F00] hover:bg-[#ADF683]"
          >
            <Plus className="h-4 w-4" />
            {block.addLabel}
          </button>
        </div>
      )}
    </div>
  );
};

export default ChipsBlock;
