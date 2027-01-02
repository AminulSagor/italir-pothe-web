"use client";

import { Fragment } from "react";
import { Trash2 } from "lucide-react";

import type { ListeningQuestion } from "@/types/cils-exam/question-set.type";

import { normalizeClock } from "../../../_utils/clock.util";
import { toLetter } from "../../../_utils/set-problem.util";

interface ChoiceQuestionCardProps {
  item: ListeningQuestion;
  label: string;
  questionLabel: string;
  optionsLabel: string;
  onChange: (patch: Partial<ListeningQuestion>) => void;
  onDelete: () => void;
}

const TIME_FIELDS = [
  { name: "start", label: "start time" },
  { name: "end", label: "end time" },
] as const;

const ChoiceQuestionCard = ({
  item,
  label,
  questionLabel,
  optionsLabel,
  onChange,
  onDelete,
}: ChoiceQuestionCardProps) => {
  const isBlank = !item.question.trim();

  const updateTime = (name: "start" | "end", value: string) => {
    if (value !== item[name]) onChange(name === "start" ? { start: value } : { end: value });
  };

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
          {label}
          {isBlank && " · Blank Item"}
        </span>
        <div className="flex items-center gap-1.5">
          <span className="flex items-center rounded-full border border-[#DDE3DD] bg-white px-2 py-1 text-[11px] text-[#3A433C] focus-within:border-[#2E5A12]">
            {TIME_FIELDS.map((field, index) => (
              <Fragment key={field.name}>
                {index > 0 && "–"}
                <input
                  aria-label={`${label} ${field.label}`}
                  value={item[field.name]}
                  placeholder="00:00"
                  onChange={(event) => updateTime(field.name, event.target.value)}
                  onBlur={(event) => updateTime(field.name, normalizeClock(event.target.value))}
                  className="w-12 bg-transparent text-center outline-none placeholder:text-[#9AA39C]"
                />
              </Fragment>
            ))}
          </span>
          <button
            type="button"
            aria-label={`Delete ${label}`}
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
              key={toLetter(index)}
              className={`flex items-center gap-2 rounded-xl border px-3 py-1.5 ${
                isCorrect ? "border-[#7CC94A] bg-[#E3F6D5]" : "border-[#DDE3DD] bg-white"
              }`}
            >
              <button
                type="button"
                aria-label={`Mark option ${toLetter(index)} correct`}
                onClick={() => onChange({ correctIndex: index })}
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                  isCorrect ? "border-[#2E5A12]" : "border-[#9AA39C]"
                }`}
              >
                {isCorrect && <span className="h-2 w-2 rounded-full bg-[#2E5A12]" />}
              </button>
              <span className="text-xs font-bold text-[#202420]">{toLetter(index)}.</span>
              <input
                value={option}
                placeholder={`Type option ${toLetter(index)}...`}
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
