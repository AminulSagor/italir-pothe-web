"use client";

import { CircleCheck, Languages } from "lucide-react";

import type { ExamProgram } from "@/types/subscription-hub/subscription.type";

interface ProgramToggleProps {
  value: ExamProgram;
  onChange: (value: ExamProgram) => void;
}

const options = [
  { value: "cefr", label: "CEFR", icon: Languages },
  { value: "cils", label: "CILS", icon: CircleCheck },
] as const;

const ProgramToggle = ({ value, onChange }: ProgramToggleProps) => {
  return (
    <div className="inline-flex rounded-full border border-[#DDE3DD] bg-[#F1F4F0] p-1">
      {options.map((option) => {
        const Icon = option.icon;
        const isActive = option.value === value;

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`inline-flex h-9 items-center gap-1.5 rounded-full px-5 text-sm font-semibold transition ${
              isActive ? "bg-white text-[#2E5A12] shadow-sm" : "text-[#657069]"
            }`}
          >
            <Icon className="h-4 w-4" />
            {option.label}
          </button>
        );
      })}
    </div>
  );
};

export default ProgramToggle;
