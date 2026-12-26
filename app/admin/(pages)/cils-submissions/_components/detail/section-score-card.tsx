"use client";

import { useState } from "react";
import { BookOpenText, ChevronDown, Headphones, Mic, PenLine, TriangleAlert, CircleCheck } from "lucide-react";

import type { CilsSkill } from "@/types/cils-exam/question-bank.type";
import type { SubmissionSection } from "@/types/cils-exam/submission.type";

import SectionPreview from "./section-preview";

export type ScoreMode = "ai" | "manual";

export interface ProvaOverride {
  mode: ScoreMode;
  value: number;
}

interface SectionScoreCardProps {
  section: SubmissionSection;
  overrides: Record<string, ProvaOverride>;
  defaultOpen?: boolean;
  onOverrideChange: (provaId: string, override: ProvaOverride) => void;
}

const skillIcons: Record<CilsSkill, typeof Headphones> = {
  listening: Headphones,
  reading: BookOpenText,
  writing: PenLine,
  speaking: Mic,
};

const MIN_SECTION_SCORE = 6;

const SectionScoreCard = ({
  section,
  overrides,
  defaultOpen = false,
  onOverrideChange,
}: SectionScoreCardProps) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const Icon = skillIcons[section.skill];

  const scores = section.provas.map((prova) => {
    const override = overrides[prova.id];
    return override?.mode === "manual" ? override.value : prova.aiScore;
  });
  const combined = scores.reduce((sum, value) => sum + value, 0) / (scores.length || 1);
  const isBelow = combined < MIN_SECTION_SCORE;

  return (
    <div
      className={`overflow-hidden rounded-2xl border ${
        isBelow ? "border-[#F5C2BD] bg-[#FFFAF9]" : "border-[#E4E9E4] bg-white"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${
              isBelow ? "bg-[#FDE2E0] text-[#B42318]" : "bg-[#C8F5A0] text-[#2E5A12]"
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            {section.label}
          </span>
          {isBelow ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#B42318] px-2.5 py-1 text-[10px] font-bold text-white">
              <TriangleAlert className="h-3 w-3" />
              Below {MIN_SECTION_SCORE}/12 min
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#2E5A12] px-2.5 py-1 text-[10px] font-bold text-white">
              <CircleCheck className="h-3 w-3" />
              Passed
            </span>
          )}
        </div>
        <span className="rounded-full border border-[#DDE3DD] bg-white px-3 py-1 text-[11px] text-[#657069]">
          Combined Avg ({scores.join(" + ")}) ÷ {scores.length} ={" "}
          <span className={`text-sm font-bold ${isBelow ? "text-[#B42318]" : "text-[#2E5A12]"}`}>
            {Number.isInteger(combined) ? combined : combined.toFixed(1)} / 12
          </span>
        </span>
      </div>

      <div className="grid gap-3 px-4 md:grid-cols-2">
        {section.provas.map((prova) => {
          const override = overrides[prova.id] ?? { mode: "ai", value: prova.aiScore };

          return (
            <div key={prova.id} className="rounded-xl border border-[#E4E9E4] bg-white p-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-bold text-[#202420]">{prova.title}</p>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    prova.resultTone === "red" ? "bg-[#FDE2E0] text-[#B42318]" : "bg-[#C8F5A0] text-[#2E5A12]"
                  }`}
                >
                  {prova.resultLabel}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                <span className="text-[10px] font-bold uppercase text-[#657069]">Override</span>
                <input
                  type="number"
                  min={0}
                  max={prova.max}
                  disabled={override.mode === "ai"}
                  value={override.mode === "ai" ? prova.aiScore : override.value}
                  onChange={(event) =>
                    onOverrideChange(prova.id, {
                      mode: "manual",
                      value: Math.min(prova.max, Math.max(0, Number(event.target.value) || 0)),
                    })
                  }
                  className="h-8 w-14 rounded-lg border border-[#DDE3DD] bg-[#F7F9F6] text-center font-bold outline-none disabled:text-[#9AA39C]"
                />
                <span className="text-[#657069]">/ {prova.max}</span>
                <select
                  value={override.mode}
                  onChange={(event) =>
                    onOverrideChange(prova.id, {
                      mode: event.target.value as ScoreMode,
                      value: override.value,
                    })
                  }
                  className="h-8 flex-1 rounded-lg border border-[#DDE3DD] bg-white px-2 text-xs outline-none"
                >
                  <option value="ai">Keep AI Score</option>
                  <option value="manual">Manual Override</option>
                </select>
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-4">
        <div className="overflow-hidden rounded-xl border border-[#E4E9E4] bg-[#F7F9F6]">
          <button
            type="button"
            onClick={() => setIsOpen((value) => !value)}
            className="flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left"
          >
            <span className="text-xs font-semibold text-[#202420]">{section.preview.title}</span>
            <span className="flex items-center gap-2">
              <span className="rounded-full bg-[#C8F5A0] px-2 py-0.5 text-[10px] font-bold text-[#2E5A12]">
                {section.preview.matchedLabel}
              </span>
              <ChevronDown className={`h-4 w-4 transition ${isOpen ? "rotate-180" : ""}`} />
            </span>
          </button>
          {isOpen && <SectionPreview preview={section.preview} />}
        </div>
      </div>
    </div>
  );
};

export default SectionScoreCard;
