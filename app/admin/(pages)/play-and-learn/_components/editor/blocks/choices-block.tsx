"use client";

import { Plus, Trash2 } from "lucide-react";

import type { FormBlock } from "@/types/play-and-learn/question-editor.type";

import { useListField, useQuestionForm } from "../../../_hooks/use-question-form";
import { LETTERS } from "../../../_utils/question-text.util";
import PlayBadge from "../../shared/play-badge";
import BlockLabel from "./block-label";
import CorrectRadio from "./correct-radio";
import { getRowClasses, ROW_INPUT_CLASSES } from "./field-styles";

interface ChoicesBlockProps {
  block: Extract<FormBlock, { kind: "choices" }>;
}

const ChoicesBlock = ({ block }: ChoicesBlockProps) => {
  const { content, setField } = useQuestionForm();
  const { items, setItems, updateItem } = useListField<string>(block.name);
  const correctIndex = content.correctIndex;

  const remove = (index: number) => {
    setItems((current) => current.filter((_, position) => position !== index));
    setField<number>("correctIndex", (current) => (current > index ? current - 1 : current));
  };

  return (
    <div className="space-y-2">
      <BlockLabel label={block.label} hint={block.hint} />
      {items.map((text, index) => {
        const isCorrect = index === correctIndex;

        return (
          <div key={index} className={`flex items-center gap-2 rounded-xl p-2 ${getRowClasses(isCorrect)}`}>
            <CorrectRadio
              checked={isCorrect}
              label={`Mark ${LETTERS[index]} as correct`}
              onSelect={() => setField("correctIndex", () => index)}
            />
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                isCorrect ? "bg-[#1E4F00] text-white" : "bg-[#E1E3DD] text-[#41493B]"
              }`}
            >
              {LETTERS[index]}
            </span>
            <input
              aria-label={`${block.label} ${LETTERS[index]}`}
              value={text}
              maxLength={block.name === "segments" ? 500 : 300}
              onChange={({ target: { value } }) => updateItem(index, () => value)}
              className={ROW_INPUT_CLASSES}
            />
            {isCorrect ? (
              <PlayBadge tone="bright">{block.correctLabel ?? "Correct"}</PlayBadge>
            ) : (
              items.length > block.min && (
                <button
                  type="button"
                  aria-label={`Remove ${LETTERS[index]}`}
                  onClick={() => remove(index)}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#41493B] hover:bg-[#FDE2E0] hover:text-[#B42318]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )
            )}
          </div>
        );
      })}
      {items.length < block.max && (
        <button
          type="button"
          onClick={() => setItems((current) => [...current, ""])}
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#C1C9B6] bg-[#F3F4F3] px-4 text-xs font-bold text-[#1A1C1C] hover:bg-[#EBECE9]"
        >
          <Plus className="h-4 w-4" />
          Add Option
        </button>
      )}
    </div>
  );
};

export default ChoicesBlock;
