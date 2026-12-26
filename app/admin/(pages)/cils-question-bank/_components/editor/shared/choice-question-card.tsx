"use client";

import { Trash2 } from "lucide-react";

import type { ChoiceQuestion } from "@/types/cils-exam/editor.type";

interface ChoiceQuestionCardProps {
  item: ChoiceQuestion;
  questionLabel: string;
  optionsLabel: string;
  onChange: (patch: Partial<ChoiceQuestion>) => void;
  onDelete: () => void;
}

const optionLetters = ["A", "B", "C", "D"];

const ChoiceQuestionCard = ({
  item,
  questionLabel,
  optionsLabel,
  onChange,
  onDelete,
}: ChoiceQuestionCardProps) => {
  const isBlank = !item.question.trim();

  const updateOption = (index: number, value: string) =>
    onChange({ options: item.options.map((option, i) => (i === index ? value : option)) });

  return (
    <div
      className={`rounded-2xl p-4 ${
        isBlank ? "border-2 border-dashed border-[#B9C9AE] bg-white" : "border border-[#E4E9E4] bg-[#F7F9F6]"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
            isBlank ? "bg-[#FDE2CC] text-[#B45309]" : "bg-[#C8F5A0] text-[#2E5A12]"
          }`}
        >
          {item.label}
          {isBlank && " · Blank Item"}
        </span>
        <div className="flex items-center gap-1.5">
          <input
            value={item.range}
            onChange={(event) => onChange({ range: event.target.value })}
            className="w-32 rounded-full border border-[#DDE3DD] bg-white px-2 py-1 text-center text-[11px] text-[#3A433C] outline-none"
          />
          <button
            type="button"
            aria-label={`Delete ${item.label}`}
            onClick={onDelete}
            className="rounded-full p-1.5 text-[#657069] hover:bg-[#FDE2E0] hover:text-[#B42318]"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <label className="mt-3 block">
        <span className="text-[10px] font-bold uppercase text-[#3A433C]">{questionLabel}</span>
        <textarea
          rows={2}
          value={item.question}
          placeholder="Enter the question to complete this test..."
          onChange={(event) => onChange({ question: event.target.value })}
          className="mt-1 w-full resize-none rounded-xl border border-[#DDE3DD] bg-white px-3 py-2 text-sm outline-none focus:border-[#2E5A12]"
        />
      </label>

      <p className="mt-3 text-[10px] font-bold uppercase text-[#3A433C]">{optionsLabel}</p>
      <div className="mt-1.5 space-y-1.5">
        {item.options.map((option, index) => {
          const isCorrect = item.correctIndex === index;

          return (
            <div
              key={optionLetters[index]}
              className={`flex items-center gap-2 rounded-xl border px-3 py-1.5 ${
                isCorrect ? "border-[#7CC94A] bg-[#E3F6D5]" : "border-[#DDE3DD] bg-white"
              }`}
            >
              <button
                type="button"
                aria-label={`Mark option ${optionLetters[index]} correct`}
                onClick={() => onChange({ correctIndex: index })}
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                  isCorrect ? "border-[#2E5A12]" : "border-[#9AA39C]"
                }`}
              >
                {isCorrect && <span className="h-2 w-2 rounded-full bg-[#2E5A12]" />}
              </button>
              <span className="text-xs font-bold text-[#202420]">{optionLetters[index]}.</span>
              <input
                value={option}
                placeholder={`Type option ${optionLetters[index]}...`}
                onChange={(event) => updateOption(index, event.target.value)}
                className="w-full bg-transparent text-xs text-[#202420] outline-none"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ChoiceQuestionCard;
