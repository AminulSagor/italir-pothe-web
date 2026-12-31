import Link from "next/link";
import { BadgeCheck, Languages } from "lucide-react";

import type { ExamProgram } from "@/types/subscription-hub/subscription.type";

interface ProgramToggleProps {
  value: ExamProgram;
}

const options = [
  {
    value: "cefr",
    label: "CEFR",
    href: "/admin/subscription-hub/cefr",
    icon: Languages,
  },
  {
    value: "cils",
    label: "CILS",
    href: "/admin/subscription-hub/cils",
    icon: BadgeCheck,
  },
] as const;

const ProgramToggle = ({ value }: ProgramToggleProps) => {
  return (
    <div className="inline-flex rounded-full border border-[#DDE3DD] bg-[#F1F4F0] p-1">
      {options.map((option) => {
        const Icon = option.icon;
        const isActive = option.value === value;

        return (
          <Link
            key={option.value}
            href={option.href}
            aria-current={isActive ? "page" : undefined}
            className={`inline-flex h-9 items-center gap-1.5 rounded-full px-5 text-sm font-semibold transition ${
              isActive ? "bg-white text-[#2E5A12] shadow-sm" : "text-[#657069]"
            }`}
          >
            <Icon className="h-4 w-4" />
            {option.label}
          </Link>
        );
      })}
    </div>
  );
};

export default ProgramToggle;
