"use client";

import type { FormBlock } from "@/types/play-and-learn/question-editor.type";

import { useListField } from "../../../_hooks/use-question-form";
import { LETTERS, plural } from "../../../_utils/question-text.util";
import PlayBadge from "../../shared/play-badge";
import CorrectRadio from "./correct-radio";
import { getRowClasses, ROW_INPUT_CLASSES } from "./field-styles";

interface QuestionItem {
  question: string;
  options: string[];
  correctIndex: number;
}

interface QuestionsBlockProps {
  block: Extract<FormBlock, { kind: "questions" }>;
}

const QuestionsBlock = ({ block }: QuestionsBlockProps) => {
  const { items, updateItem } = useListField<QuestionItem>(block.name);

  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <div key={index} className="space-y-2 rounded-2xl border border-[#C1C9B6] bg-[#F3F4F3] p-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-[#1E4F00]">
              Question {index + 1} of {items.length}
            </span>
            <PlayBadge>{plural(item.options.length, "option")}</PlayBadge>
          </div>
          <input
            aria-label={`Question ${index + 1}`}
            value={item.question}
            maxLength={300}
            placeholder={index === 0 ? "e.g. Da quale stazione parte il treno?" : "e.g. Quanto dura il viaggio?"}
            onChange={({ target: { value } }) => updateItem(index, (current) => ({ ...current, question: value }))}
            className={ROW_INPUT_CLASSES}
          />
          <div className="grid gap-2 sm:grid-cols-3">
            {item.options.map((option, position) => {
              const isCorrect = item.correctIndex === position;

              return (
                <div
                  key={position}
                  className={`flex items-center gap-2 rounded-lg p-1.5 pl-2 ${getRowClasses(isCorrect)}`}
                >
                  <CorrectRadio
                    checked={isCorrect}
                    label={`Mark ${LETTERS[position]} as correct`}
                    onSelect={() => updateItem(index, (current) => ({ ...current, correctIndex: position }))}
                  />
                  <input
                    aria-label={`Question ${index + 1} option ${LETTERS[position]}`}
                    value={option}
                    maxLength={300}
                    placeholder={`Option ${LETTERS[position]}`}
                    onChange={({ target: { value } }) =>
                      updateItem(index, (current) => ({
                        ...current,
                        options: current.options.map((text, place) => (place === position ? value : text)),
                      }))
                    }
                    className="h-7 w-full min-w-0 rounded bg-white px-2 text-xs text-[#1A1C1C] outline-none placeholder:text-[#8B9484]"
                  />
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default QuestionsBlock;
