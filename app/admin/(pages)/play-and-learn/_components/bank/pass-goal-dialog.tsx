"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { CircleCheck, Flag, Info, Minus, Plus, X } from "lucide-react";

import Dialog from "@/components/UI/dialogs/dialog";
import { passGoalSchema } from "@/schema/play-and-learn/pass-goal.schema";

interface PassGoalDialogProps {
  open: boolean;
  subtitle: string;
  total: number;
  initialRequired: number;
  onClose: () => void;
  onSave: (required: number) => void;
}

const PRESETS = [0.6, 0.7, 0.8, 0.9];

const PassGoalDialog = ({ open, subtitle, total, initialRequired, onClose, onSave }: PassGoalDialogProps) => {
  const [required, setRequired] = useState(initialRequired);
  const percent = Math.round((required / total) * 100);

  const handleSave = () => {
    const result = passGoalSchema.safeParse({ total, required });
    if (!result.success) {
      toast.error(result.error.issues[0]?.message ?? "Check the pass mark.");
      return;
    }
    onSave(required);
  };

  return (
    <Dialog open={open} onClose={onClose} size="lg">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#202420] bg-[#F7D44C] text-[#202420]">
            <Flag className="h-4 w-4" />
          </span>
          <div>
            <h2 className="text-lg font-bold text-[#202420]">Configure Milestone Pass Goal</h2>
            <p className="text-xs text-[#657069]">{subtitle}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DDE3DD] hover:bg-[#F4F7F4]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-5 flex gap-2 rounded-2xl border border-[#F0DE8A] bg-[#FEF8DC] p-3 text-xs text-[#5C4A00]">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          <span className="font-bold">Draft-Lock Rule:</span> This milestone trail stays as Draft and cannot be published
          until a minimum pass mark is set. Adding, importing, or deleting questions requires re-confirming this goal.
        </p>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#E4E9E4] bg-[#F7F9F6] p-4">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-bold uppercase tracking-wide text-[#3A433C]">Total Questions in Trail</p>
            <span className="rounded-full border border-[#DDE3DD] bg-white px-2 py-0.5 text-[10px] font-semibold">
              Active Bank
            </span>
          </div>
          <p className="mt-2 text-3xl font-bold text-[#202420]">{total}</p>
        </div>
        <div className="rounded-2xl border-2 border-[#B5F27A] bg-[#EEFBE3] p-4">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-bold uppercase tracking-wide text-[#2E5A12]">Minimum to Pass</p>
            <span className="rounded-full bg-[#C8F5A0] px-2 py-0.5 text-[10px] font-bold text-[#2E5A12]">{percent}%</span>
          </div>
          <p className="mt-2 text-3xl font-bold text-[#202420]">
            {required}
            <span className="ml-1 text-sm font-normal text-[#657069]">of {total} questions</span>
          </p>
          <div className="mt-2 flex gap-1">
            {Array.from({ length: total }, (_, index) => (
              <span
                key={index}
                className={`h-2 flex-1 rounded-full ${index < required ? "bg-[#2E5A12]" : "bg-[#D5DBD6]"}`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <p className="text-xs font-bold text-[#202420]">Select Passing Threshold</p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Decrease"
            onClick={() => setRequired((value) => Math.max(1, value - 1))}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-[#DDE3DD] hover:bg-[#F4F7F4]"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="w-12 text-center text-sm font-bold text-[#202420]">
            {required} / {total}
          </span>
          <button
            type="button"
            aria-label="Increase"
            onClick={() => setRequired((value) => Math.min(total, value + 1))}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-[#DDE3DD] hover:bg-[#F4F7F4]"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {PRESETS.map((preset) => {
          const count = Math.round(total * preset);
          const isActive = count === required;

          return (
            <button
              key={preset}
              type="button"
              onClick={() => setRequired(count)}
              className={`h-9 rounded-full border text-xs font-semibold ${
                isActive ? "border-[#2E5A12] bg-[#C8F5A0] text-[#2E5A12]" : "border-[#DDE3DD] text-[#3A433C] hover:bg-[#F4F7F4]"
              }`}
            >
              {Math.round(preset * 100)}% ({count}/{total}){preset === 0.7 ? " · Recommended" : ""}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-2xl bg-[#F7F9F6] p-3 text-xs text-[#3A433C]">
        <CircleCheck className="h-4 w-4 shrink-0 text-[#2E5A12]" />
        <p>
          Learners must answer at least <span className="font-bold">{required} of {total}</span> questions correctly (
          <span className="font-bold">{percent}%</span>) to pass this milestone trail.
        </p>
      </div>

      <div className="mt-5 flex flex-wrap justify-end gap-2 border-t border-[#EEF1EE] pt-4">
        <button
          type="button"
          onClick={onClose}
          className="h-10 rounded-full border border-[#DDE3DD] px-5 text-sm font-semibold text-[#202420] hover:bg-[#F4F7F4]"
        >
          Keep as Draft
        </button>
        <button
          type="button"
          onClick={handleSave}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-[#2E5A12] px-5 text-sm font-semibold text-white hover:bg-[#244A0D]"
        >
          <CircleCheck className="h-4 w-4" />
          Save Pass Mark & Unlock Publish
        </button>
      </div>
    </Dialog>
  );
};

export default PassGoalDialog;
