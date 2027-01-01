"use client";

import { useState } from "react";

import type { FormBlock } from "@/types/play-and-learn/question-editor.type";

import { useListField, useQuestionForm } from "../../../_hooks/use-question-form";
import { LETTERS, readBlanks, readText } from "../../../_utils/question-text.util";
import type { SynonymWord } from "../../../_utils/synonym-words.util";
import PlayBadge from "../../shared/play-badge";
import BlockLabel from "./block-label";
import CorrectRadio from "./correct-radio";
import { getRowClasses, ROW_INPUT_CLASSES } from "./field-styles";

interface SynonymsBlockProps {
  block: Extract<FormBlock, { kind: "synonyms" }>;
}

const PLACEHOLDERS = ["e.g. abituale (usual)", "e.g. raro (rare)", "e.g. lento (slow)", "e.g. chiuso (closed)"];

const SynonymsBlock = ({ block }: SynonymsBlockProps) => {
  const { content } = useQuestionForm();
  const { items, updateItem } = useListField<SynonymWord>(block.name);
  const [selected, setSelected] = useState(0);

  const tokens = readBlanks(readText(content, block.of));
  const activeIndex = Math.min(selected, tokens.length - 1);
  const active = items[activeIndex];

  if (!active) {
    return (
      <p className="rounded-xl border border-dashed border-[#C1C9B6] bg-[#F3F4F3] p-4 text-center text-xs text-[#41493B]">
        Put a word of the passage in [brackets] to add its synonym options.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {tokens.map((token, index) => (
          <button
            key={index}
            type="button"
            aria-pressed={index === activeIndex}
            onClick={() => setSelected(index)}
            className={`h-8 rounded-full border px-3.5 text-xs font-bold ${
              index === activeIndex
                ? "border-[#1E4F00] bg-[#1E4F00] text-white"
                : "border-[#C1C9B6] bg-[#F3F4F3] text-[#1A1C1C] hover:bg-[#EBECE9]"
            }`}
          >
            {token}
          </button>
        ))}
      </div>
      <BlockLabel label={`Synonym Options for “${tokens[activeIndex]}”`} />
      {active.options.map((option, position) => {
        const isCorrect = active.correctIndex === position;

        return (
          <div
            key={`${activeIndex}-${position}`}
            className={`flex items-center gap-2 rounded-xl p-2 ${getRowClasses(isCorrect)}`}
          >
            <CorrectRadio
              checked={isCorrect}
              label={`Mark ${LETTERS[position]} as correct`}
              onSelect={() => updateItem(activeIndex, (current) => ({ ...current, correctIndex: position }))}
            />
            <input
              aria-label={`Synonym option ${LETTERS[position]}`}
              value={option}
              maxLength={80}
              placeholder={PLACEHOLDERS[position]}
              onChange={({ target: { value } }) =>
                updateItem(activeIndex, (current) => ({
                  ...current,
                  options: current.options.map((text, place) => (place === position ? value : text)),
                }))
              }
              className={ROW_INPUT_CLASSES}
            />
            {isCorrect && <PlayBadge tone="bright">Correct</PlayBadge>}
          </div>
        );
      })}
    </div>
  );
};

export default SynonymsBlock;
