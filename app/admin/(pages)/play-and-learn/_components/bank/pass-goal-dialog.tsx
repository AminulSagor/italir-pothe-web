"use client";

import { useState } from "react";
import { CircleCheck, Flag, Info, Minus, Plus, X } from "lucide-react";

import Dialog from "@/components/UI/dialogs/dialog";
import type { SkillTrail } from "@/types/play-and-learn/question-bank.type";

import PlayBadge from "../shared/play-badge";
import { PillButton } from "../shared/pill-button";

interface PassGoalDialogProps {
  subtitle: string;
  trail: SkillTrail;
  isSaving: boolean;
  onClose: () => void;
  onSave: (passMark: number) => void;
}

const PRESETS = [60, 70, 80, 90];
/** More dots than this would be too thin to see. */
const MAX_DOTS = 20;

const STEP_CLASSES =
  "flex h-8 w-8 items-center justify-center rounded-full border border-[#C1C9B6] bg-[#EBECE9] hover:bg-[#D7DCD0]";

const PassGoalDialog = ({ subtitle, trail, isSaving, onClose, onSave }: PassGoalDialogProps) => {
  const total = trail.activeCount;
  const [required, setRequired] = useState(
    trail.passMarkConfirmed && trail.passMark ? trail.passMark : trail.suggestedPassMark,
  );
  const [clickedPreset, setClickedPreset] = useState<number | null>(null);
  const percent = Math.round((required / total) * 100);

  // In a small bank two presets can ask for the same count; only one is marked.
  const presets = PRESETS.map((preset) => ({ preset, count: Math.ceil((total * preset) / 100) }));
  const matching = presets.filter(({ count }) => count === required).map(({ preset }) => preset);
  const markedPreset = clickedPreset !== null && matching.includes(clickedPreset) ? clickedPreset : matching[0];

  return (
    <Dialog open onClose={onClose} size="lg">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#1A1C1C] bg-[#FDE047] text-[#1A1C1C]">
            <Flag className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg font-bold text-[#1A1C1C]">Configure Milestone Pass Goal</h2>
            <p className="text-xs text-[#41493B]">{subtitle}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D7DCD0] hover:bg-[#F3F4F3]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-5 flex gap-2 rounded-2xl border border-[#E6CF6B] bg-[#FEF9C3] p-3 text-xs text-[#1A1C1C]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#6B5500]" />
        <p>
          <span className="font-bold">Draft-Lock Rule:</span> This milestone trail stays as{" "}
          <span className="font-bold">Draft</span> and cannot be published until a minimum pass mark is set. Adding,
          importing, or deleting questions requires re-confirming this goal.
        </p>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#C1C9B6] bg-[#F3F4F3] p-4">
          <p className="text-[11px] font-bold uppercase tracking-wide text-[#41493B]">Total Questions in Trail</p>
          <div className="mt-1 flex items-center justify-between">
            <p className="text-3xl font-bold text-[#1A1C1C]">{total}</p>
            <span className="text-xs font-bold text-[#41493B]">Active Bank</span>
          </div>
        </div>
        <div className="rounded-2xl border border-[#2B6C00] bg-[#DDF9CD] p-4">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold uppercase tracking-wide text-[#1E4F00]">Minimum to Pass</p>
            <PlayBadge>{percent}%</PlayBadge>
          </div>
          <p className="mt-1 text-3xl font-bold text-[#1E4F00]">
            {required}
            <span className="ml-1.5 text-xs font-bold text-[#41493B]">of {total} questions</span>
          </p>
          {total <= MAX_DOTS ? (
            <div className="mt-2 flex gap-1">
              {Array.from({ length: total }, (_, index) => (
                <span
                  key={index}
                  className={`h-1.5 flex-1 rounded-full ${index < required ? "bg-[#1E4F00]" : "bg-white"}`}
                />
              ))}
            </div>
          ) : (
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white">
              <div className="h-full rounded-full bg-[#1E4F00]" style={{ width: `${percent}%` }} />
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <p className="text-xs font-bold text-[#1A1C1C]">Select Passing Threshold</p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Decrease"
            onClick={() => setRequired((value) => Math.max(1, value - 1))}
            className={STEP_CLASSES}
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="min-w-14 text-center text-sm font-bold text-[#1A1C1C]">
            {required} / {total}
          </span>
          <button
            type="button"
            aria-label="Increase"
            onClick={() => setRequired((value) => Math.min(total, value + 1))}
            className={STEP_CLASSES}
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {presets.map(({ preset, count }) => (
          <button
            key={preset}
            type="button"
            onClick={() => {
              setRequired(count);
              setClickedPreset(preset);
            }}
            className={`h-8 rounded-full border px-3 text-xs font-bold ${
              preset === markedPreset
                ? "border-[#1E4F00] bg-[#ADF683] text-[#1E4F00]"
                : "border-[#D7DCD0] bg-[#F3F4F3] text-[#41493B] hover:bg-[#EBECE9]"
            }`}
          >
            {preset}% {preset === 70 ? "· Recommended" : `(${count}/${total})`}
          </button>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-2xl border border-[#C1C9B6] bg-[#F3F4F3] p-3 text-xs text-[#41493B]">
        <CircleCheck className="h-4 w-4 shrink-0 text-[#1E4F00]" />
        <p>
          Learners must answer at least{" "}
          <span className="font-bold">
            {required} of {total}
          </span>{" "}
          questions correctly (<span className="font-bold">{percent}%</span>) to pass this milestone trail.
        </p>
      </div>

      <div className="mt-5 flex flex-wrap justify-end gap-2 border-t border-[#D7DCD0] pt-4">
        <PillButton tone="light" onClick={onClose}>
          Keep as Draft
        </PillButton>
        <PillButton disabled={isSaving} onClick={() => onSave(required)}>
          <CircleCheck className="h-4 w-4" />
          {isSaving ? "Saving..." : "Save Pass Mark & Unlock Publish"}
        </PillButton>
      </div>
    </Dialog>
  );
};

export default PassGoalDialog;
