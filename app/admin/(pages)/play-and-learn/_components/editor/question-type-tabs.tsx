"use client";

import type { QuestionForm } from "@/types/play-and-learn/question-editor.type";

interface QuestionTypeTabsProps {
  forms: QuestionForm[];
  activeId: string;
  /** The type of a saved question cannot change. */
  locked: boolean;
  onChange: (id: string) => void;
}

const QuestionTypeTabs = ({ forms, activeId, locked, onChange }: QuestionTypeTabsProps) => {
  return (
    <div className="flex gap-1.5 overflow-x-auto rounded-full border border-[#D7DCD0] bg-white p-1.5">
      {forms.map(({ id, label, icon: Icon }) => {
        const isActive = id === activeId;

        return (
          <button
            key={id}
            type="button"
            disabled={locked && !isActive}
            aria-pressed={isActive}
            onClick={() => !isActive && onChange(id)}
            className={`inline-flex h-9 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-40 ${
              isActive ? "border-b-[3px] border-[#082100] bg-[#1E4F00] text-white" : "bg-[#F3F4F3] text-[#41493B] hover:bg-[#EBECE9]"
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            {label}
          </button>
        );
      })}
    </div>
  );
};

export default QuestionTypeTabs;
