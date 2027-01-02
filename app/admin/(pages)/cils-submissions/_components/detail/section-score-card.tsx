"use client";

import { useState } from "react";
import { ChevronDown, CircleCheck, Hourglass, TriangleAlert } from "lucide-react";

import { CILS_SKILL_META } from "@/constant/cils-exam.constant";
import type { SubmissionModule, SubmissionPart } from "@/types/cils-exam/submission.type";

import {
  formatMark,
  getMark,
  getModuleScore,
  getPartKey,
  MARK_STEP,
  type MarkInputs,
  MAX_MODULE_SCORE,
  MAX_PART_SCORE,
  readMark,
} from "../../_utils/marks.util";
import { PROVA_TITLES, SECTION_LABELS } from "../../_utils/section-labels.util";
import SectionPreview, { getPreviewBadge } from "./section-preview";

interface SectionScoreCardProps {
  module: SubmissionModule;
  passMark: number;
  inputs: MarkInputs;
  disabled: boolean;
  /** Undefined brings back the mark of the AI. */
  onMarkChange: (key: string, input: string | undefined) => void;
}

const SectionScoreCard = ({ module, passMark, inputs, disabled, onMarkChange }: SectionScoreCardProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const { skill, parts } = module;
  const Icon = CILS_SKILL_META[skill].icon;
  const score = getModuleScore(module, inputs);
  const isBelow = score !== null && score < passMark;

  const renderMark = (part: SubmissionPart): string => {
    const mark = getMark(skill, part, inputs);

    return mark === null ? "–" : formatMark(mark);
  };

  const renderStatus = () => {
    if (score === null) {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-[#FDE9D6] px-2.5 py-1 text-[10px] font-bold text-[#B45309]">
          <Hourglass className="h-3 w-3" />
          No mark yet
        </span>
      );
    }
    return isBelow ? (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#B42318] px-2.5 py-1 text-[10px] font-bold text-white">
        <TriangleAlert className="h-3 w-3" />
        Below {passMark}/{MAX_MODULE_SCORE} min
      </span>
    ) : (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#2E5A12] px-2.5 py-1 text-[10px] font-bold text-white">
        <CircleCheck className="h-3 w-3" />
        Passed
      </span>
    );
  };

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
            {SECTION_LABELS[skill]}
          </span>
          {renderStatus()}
        </div>
        <span className="rounded-full border border-[#DDE3DD] bg-white px-3 py-1 text-[11px] text-[#657069]">
          Combined Total ({parts.map(renderMark).join(" + ")}) ={" "}
          <span className={`text-sm font-bold ${isBelow ? "text-[#B42318]" : "text-[#2E5A12]"}`}>
            {score ?? "–"} / {MAX_MODULE_SCORE}
          </span>
        </span>
      </div>

      <div className="grid gap-3 px-4 md:grid-cols-2">
        {parts.map((part) => {
          const key = getPartKey(skill, part);
          const input = inputs[key];
          const isLow = part.aiScore !== null && part.aiScore < passMark / 2;
          const aiLabel = part.aiScore === null ? "AI is marking" : `AI ${formatMark(part.aiScore)}/${MAX_PART_SCORE}`;
          const title = `Prova ${part.part}: ${PROVA_TITLES[skill][part.part]}`;

          return (
            <div key={key} className="rounded-xl border border-[#E4E9E4] bg-white p-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-bold text-[#202420]">{title}</p>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    isLow ? "bg-[#FDE2E0] text-[#B42318]" : "bg-[#C8F5A0] text-[#2E5A12]"
                  }`}
                >
                  {aiLabel}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                <span className="text-[10px] font-bold uppercase text-[#657069]">Override</span>
                <input
                  type="number"
                  aria-label={`Mark for ${title}`}
                  aria-invalid={input !== undefined && readMark(input) === null}
                  min={0}
                  max={MAX_PART_SCORE}
                  step={MARK_STEP}
                  disabled={disabled || input === undefined}
                  value={input ?? (part.aiScore === null ? "" : formatMark(part.aiScore))}
                  onChange={(event) => onMarkChange(key, event.target.value)}
                  className="h-8 w-16 rounded-lg border border-[#DDE3DD] bg-[#F7F9F6] text-center font-bold outline-none focus:border-[#2E5A12] disabled:text-[#9AA39C] aria-invalid:border-[#B42318]"
                />
                <span className="text-[#657069]">/ {MAX_PART_SCORE}</span>
                <select
                  aria-label={`Who marks ${title}`}
                  disabled={disabled}
                  value={input === undefined ? "ai" : "manual"}
                  onChange={(event) =>
                    onMarkChange(
                      key,
                      event.target.value === "ai"
                        ? undefined
                        : String(Math.round((part.aiScore ?? 0) / MARK_STEP) * MARK_STEP),
                    )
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
            aria-expanded={isOpen}
            onClick={() => setIsOpen((value) => !value)}
            className="flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left"
          >
            <span className="text-xs font-semibold text-[#202420]">
              Preview Student Submissions · {SECTION_LABELS[skill].split(" · ")[0]} (Prova 1 & Prova 2)
            </span>
            <span className="flex items-center gap-2">
              <span className="rounded-full bg-[#C8F5A0] px-2 py-0.5 text-[10px] font-bold text-[#2E5A12]">
                {getPreviewBadge(skill, parts)}
              </span>
              <ChevronDown className={`h-4 w-4 transition ${isOpen ? "rotate-180" : ""}`} />
            </span>
          </button>
          {isOpen && <SectionPreview {...module} />}
        </div>
      </div>
    </div>
  );
};

export default SectionScoreCard;
