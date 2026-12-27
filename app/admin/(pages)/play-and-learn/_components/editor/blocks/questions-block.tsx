"use client";

import { useState } from "react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import type { EditorQuestion } from "@/types/play-and-learn/question-editor.type";

interface QuestionsBlockProps {
  questions: EditorQuestion[];
}

const QuestionsBlock = ({ questions }: QuestionsBlockProps) => {
  const [items, setItems] = useState(questions);

  const update = (id: string, patch: Partial<EditorQuestion>) =>
    setItems((current) => current.map((question) => (question.id === id ? { ...question, ...patch } : question)));

  return (
    <div className="space-y-3">
      {items.map((question, index) => (
        <div key={question.id} className="space-y-2 rounded-2xl border border-[#E4E9E4] bg-[#FAFBFA] p-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wide text-[#3A433C]">Question {index + 1}</span>
            <ToneBadge tone="lime">{question.options.length} Options</ToneBadge>
          </div>
          <input
            value={question.prompt}
            onChange={(event) => update(question.id, { prompt: event.target.value })}
            className="h-9 w-full rounded-lg border border-[#DDE3DD] bg-white px-2.5 text-xs font-semibold outline-none focus:border-[#2E5A12]"
          />
          <div className="grid gap-2 sm:grid-cols-3">
            {question.options.map((option) => {
              const isCorrect = option.id === question.correctId;

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => update(question.id, { correctId: option.id })}
                  className={`flex h-9 items-center gap-2 rounded-lg border px-2.5 text-left text-xs ${
                    isCorrect
                      ? "border-2 border-[#2E5A12] bg-[#C8F5A0] font-bold text-[#1F3D0C]"
                      : "border-[#DDE3DD] bg-white text-[#202420]"
                  }`}
                >
                  <span
                    className={`h-3 w-3 shrink-0 rounded-full border-2 ${isCorrect ? "border-[#2E5A12] bg-[#2E5A12]" : "border-[#C9D1CA]"}`}
                  />
                  <span className="truncate">{option.text}</span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default QuestionsBlock;
