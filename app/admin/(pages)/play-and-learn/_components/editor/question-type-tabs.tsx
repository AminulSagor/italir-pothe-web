"use client";

import type { QuestionTypeConfig } from "@/types/play-and-learn/question-editor.type";

interface QuestionTypeTabsProps {
  types: QuestionTypeConfig[];
  activeId: string;
  disabled?: boolean;
  onChange: (id: string) => void;
}

const QuestionTypeTabs = ({ types, activeId, disabled = false, onChange }: QuestionTypeTabsProps) => {
  return (
    <div className="flex gap-1.5 overflow-x-auto rounded-full border border-[#EEF1EE] bg-white p-1.5 shadow-sm">
      {types.map((type) => {
        const Icon = type.icon;
        const isActive = type.id === activeId;

        return (
          <button
            key={type.id}
            type="button"
            disabled={disabled && !isActive}
            onClick={() => onChange(type.id)}
            className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${
              isActive ? "bg-[#2E5A12] text-white" : "text-[#3A433C] hover:bg-[#F4F7F4]"
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            {type.label}
          </button>
        );
      })}
    </div>
  );
};

export default QuestionTypeTabs;
