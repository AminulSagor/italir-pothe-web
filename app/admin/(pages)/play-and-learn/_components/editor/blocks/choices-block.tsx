"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

import type { EditorChoice } from "@/types/play-and-learn/question-editor.type";

import BlockLabel from "./block-label";

interface ChoicesBlockProps {
  label: string;
  hint?: string;
  choices: EditorChoice[];
  correctId: string;
  letters?: boolean;
}

const LETTERS = "ABCDEFGH";

const ChoicesBlock = ({ label, hint, choices, correctId, letters = false }: ChoicesBlockProps) => {
  const [items, setItems] = useState(choices);
  const [correct, setCorrect] = useState(correctId);

  const updateText = (id: string, text: string) =>
    setItems((current) => current.map((item) => (item.id === id ? { ...item, text } : item)));

  return (
    <div className="space-y-2">
      <BlockLabel label={label} hint={hint} />
      {items.map((item, index) => {
        const isCorrect = item.id === correct;

        return (
          <div
            key={item.id}
            className={`flex items-center gap-2 rounded-xl border p-2 ${
              isCorrect ? "border-2 border-[#2E5A12] bg-[#EEFBE3]" : "border-[#E4E9E4] bg-[#FAFBFA]"
            }`}
          >
            <button
              type="button"
              aria-label="Mark as correct"
              onClick={() => setCorrect(item.id)}
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                isCorrect ? "border-[#2E5A12]" : "border-[#C9D1CA]"
              }`}
            >
              {isCorrect && <span className="h-2 w-2 rounded-full bg-[#2E5A12]" />}
            </button>
            {letters && (
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                  isCorrect ? "bg-[#2E5A12] text-white" : "bg-[#EEF0EE] text-[#3A433C]"
                }`}
              >
                {LETTERS[index]}
              </span>
            )}
            <input
              value={item.text}
              onChange={(event) => updateText(item.id, event.target.value)}
              className="h-8 min-w-0 flex-1 rounded-lg border border-[#DDE3DD] bg-white px-2.5 text-xs text-[#202420] outline-none focus:border-[#2E5A12]"
            />
            {isCorrect ? (
              <span className="rounded-full bg-[#B5F27A] px-2.5 py-1 text-[10px] font-bold text-[#1F3D0C]">Correct</span>
            ) : (
              <button
                type="button"
                aria-label="Remove option"
                onClick={() => setItems((current) => current.filter((choice) => choice.id !== item.id))}
                className="flex h-7 w-7 items-center justify-center rounded-full text-[#657069] hover:bg-[#FDE2E0] hover:text-[#B42318]"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        );
      })}
      <button
        type="button"
        onClick={() => setItems((current) => [...current, { id: `new-${current.length}-${Date.now()}`, text: "" }])}
        className="inline-flex h-8 items-center gap-1 rounded-full border border-[#DDE3DD] px-3 text-xs font-semibold text-[#202420] hover:bg-[#F4F7F4]"
      >
        <Plus className="h-3.5 w-3.5" />
        Add Option
      </button>
    </div>
  );
};

export default ChoicesBlock;
